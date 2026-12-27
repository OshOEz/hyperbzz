// The journeys: brings a bee up to the present from the weather of her cells, and wakes her.
import type { LogLine, StageSheet, State } from '../commun/api.ts';
import { advance, forecast, lostKm, wake, type Flight, type WeatherLookup } from '../commun/flight.ts';
import { pointAt, type Line, type Place } from '../commun/line.ts';
import { canGoOut } from '../commun/plateau.ts';
import { HOUR, sunAt, sunTimes } from '../commun/sun.ts';
import { CALM, cellOf, groundSpeed, headwind } from '../commun/weather.ts';
import { createLog } from './log.ts';
import { stagesOf, writeLog, writeSheet } from './stage.ts';
import type { Bee, Store } from './store.ts';
import { weatherCache, type WeatherSource } from './weather.ts';

export interface World {
  /** A new hive, and its first bee at the start of the line. Gives the number of the hive. */
  create(secretHash: string, pseudo: string): number;
  /** Brings every flying bee up to the present. Nothing depends on how often: `state` and `wake` catch up too. */
  tick(): Promise<void>;
  state(hiveId: number): Promise<State>;
  /** She takes off, unless she already flies, has arrived, or it is night: then nothing changes, and the state says why. */
  wake(hiveId: number): Promise<State>;
  /** The next bee of the hive, at the start of the line. `sent` is false, and nothing changes, unless the last one has arrived. */
  sister(hiveId: number): Promise<{ sent: boolean; state: State }>;
  /** The last bee that arrived comes out of the tube. `out` is false, and nothing changes, before an arrival, or as long as no bee of the hive has come out and the sky holds her back, or is not known. */
  out(hiveId: number): Promise<{ out: boolean; state: State }>;
  /** The logbook of the bee that travels, or of the last one that did, the first line first. */
  log(hiveId: number): Promise<LogLine[]>;
  /** The sheet of one of her stages, null when there is none, or when she has not landed yet. */
  sheet(hiveId: number, stage: number): Promise<StageSheet | null>;
  /** When the weather was last read, and since when it cannot be. */
  weather(): { readAt: number | null; failingSince: number | null };
}

const STEP = 10; // metres between two looks at the cell
const WIND_HOURS = 48;
const PATIENCE = 6000, STOPPED = HOUR; // milliseconds, choix de l'agent: one group of calls that gives no answer, and a little more; a bee this late: the server was stopped
const newborn = (t: number): Flight => ({ phase: 'resting', s: 0, t, stage: 0, wokenAt: null, landing: null, energy: 100 });

/** Since when a bee at rest waits: today's sunrise where she is, or her birth when it came later. `bornAt` only counts before her first take-off. */
export function waitsSince(line: Line, { s, stage }: Flight, bornAt: number, t: number): number {
  const { lon, lat } = pointAt(line, s), { sunrise } = sunTimes(lon, lat, t);
  return stage ? sunrise : Math.max(sunrise, bornAt);
}

/** `random` serves the draws of the next lots. `pace`: how many times faster than real `now` runs. */
export function createWorld({ store, source, now, pace = 1, line, places }: { store: Store; source: WeatherSource; now: () => number; pace?: number; random: () => number; line: Line; places: Place[] }): World {
  const weather = weatherCache({ store, source, now }), log = createLog();
  const lookup: WeatherLookup = (cell, t) => weather.at(cell, t) ?? CALM; // the last forecast, then calm: never a stop

  // Every cell of the line, with the last metre where she is in it.
  const lastMetre = new Map<string, number>();
  for (let s = 0; s <= line.length + STEP; s += STEP) { const { lon, lat } = pointAt(line, s); lastMetre.set(cellOf(lon, lat), s + STEP); }
  // Up to the end of the line: with the wind in her back she can reach it in a day, and `forecast` looks further than the stage.
  const ahead = (s: number) => [...lastMetre].filter(([, last]) => last >= s).map(([cell]) => cell);
  /** For a player: whoever has a forecast has it at once, and the next one comes behind. */
  async function ready(hive: number): Promise<void> {
    const { flight } = store.bee(hive), cells = ahead(flight.s), t = now(), loading = weather.load(cells), known = cells.every(cell => weather.at(cell, t));
    if (flight.phase === 'flying') { if (!known || t - flight.t > STOPPED) await loading; return; } // her journey is about to be written for good
    if (known) return;
    let timer: ReturnType<typeof setTimeout>;
    await Promise.race([loading, new Promise<void>(done => { timer = setTimeout(done, PATIENCE); })]);
    clearTimeout(timer!);
  }

  // Below, nothing waits: two requests on the same hive never mix.
  function catchUp(hive: number, t: number): Bee {
    const bee = store.bee(hive), step = advance(line, bee.flight, t, lookup);
    if (bee.flight.phase !== 'flying') return { ...bee, flight: step.flight };
    store.save(bee.id, step);
    if (step.flight.phase !== 'flying') {
      try { sheetOf(bee, bee.flight.stage); } catch (error) { log(`sheet: ${(error as Error).message}`, `sheet, hive ${hive}: ${(error as Error).stack}`); } // she has landed all the same, and it is written when someone asks for it
    }
    return { ...bee, flight: step.flight };
  }
  /** The sheet of a stage that is over. Written at the landing, while the ten days before it are known; or here, for one flown before the server knew sheets. */
  function sheetOf({ id, lineVersion }: Bee, n: number): StageSheet | null {
    const written = store.sheet(id, n);
    if (written || lineVersion !== line.version) return written; // her metres are those of another line
    const stage = stagesOf(store.journey(id))[n - 1];
    if (!stage?.end) return null;
    const { t } = stage.end, sheet = writeSheet(line, places, n, stage.samples, cell => weather.before(cell, t));
    store.saveSheet(id, sheet);
    return sheet;
  }
  /** To read once the bee is caught up: she may have just arrived. Null too while nobody has come out and the sky there is unknown: calm air stands in for the journey, never for the first way out. */
  function plateauOf(hive: number, t: number): State['plateau'] {
    const last = store.arrived(hive), { lon, lat } = line.points.at(-1)!;
    const cell = cellOf(lon, lat);
    if (!last || (last.outAt === null && !weather.at(cell, t))) return null;
    return { sister: last.sister, outAt: last.outAt, weather: lookup(cell, t), elevation: sunAt(lon, lat, t).elevation };
  }
  function describe(hive: number, t: number): State {
    const { flight: { t: bornAt } } = store.bee(hive), { id, pseudo, sister, flight } = catchUp(hive, t), { lon, lat, heading } = pointAt(line, flight.s), cell = cellOf(lon, lat);
    const flying = flight.phase === 'flying', sky = lookup(cell, flying ? flight.t : t), { sunrise, sunset } = sunTimes(lon, lat, t);
    const since = waitsSince(line, flight, bornAt, t); // before her first take-off, the row still has the instant of her birth
    const hours = Array.from({ length: WIND_HOURS }, (_, i) => (Math.floor(t / HOUR) + i) * HOUR);
    return {
      now: t, pseudo, sister, lineVersion: line.version, pace, tookOffAt: store.tookOffAt(id) ?? flight.wokenAt, // the first step has yet to write the event
      flight, speed: flying ? groundSpeed(sky, heading) : 0, weather: sky, sunrise, sunset, waitsSince: since, lostKm: lostKm(line, flight, since, t),
      forecast: forecast(line, flight, lookup, t + WIND_HOURS * HOUR),
      plateau: plateauOf(hive, t),
      wind48: hours.flatMap(hour => { const wind = weather.at(cell, hour); return wind ? { t: hour, along: -headwind(wind, heading) } : []; }),
    };
  }

  return {
    create: (secretHash, pseudo) => store.addHive(secretHash, pseudo, line.version, newborn(now())),
    async tick() {
      for (const hive of store.flying()) {
        try {
          await weather.load(ahead(store.bee(hive).flight.s));
          catchUp(hive, now());
        } catch (error) { log(`tick: ${(error as Error).message}`, `tick, hive ${hive}: ${(error as Error).stack}`); } // the others fly on
      }
    },
    async state(hive) {
      await ready(hive);
      return describe(hive, now());
    },
    async wake(hive) {
      await ready(hive);
      const t = now(), bee = catchUp(hive, t), woken = wake(line, bee.flight, t);
      if ('flight' in woken) store.save(bee.id, { flight: woken.flight, samples: [], events: [] });
      return describe(hive, t);
    },
    async sister(hive) {
      await ready(hive);
      const t = now(), { sister, flight } = catchUp(hive, t), sent = flight.phase === 'arrived';
      if (sent) store.addBee(hive, sister + 1, line.version, newborn(t));
      await ready(hive); // the new one is back at the start: the cells of the whole line
      return { sent, state: describe(hive, now()) };
    },
    async out(hive) {
      await ready(hive);
      const t = now();
      catchUp(hive, t);
      const there = plateauOf(hive, t), out = !!there && (there.outAt !== null || canGoOut(there.weather, there.elevation));
      if (out) store.goOut(store.arrived(hive)!.id, t);
      return { out, state: describe(hive, t) };
    },
    async log(hive) {
      await ready(hive);
      const t = now();
      return writeLog(places, stagesOf(store.journey(catchUp(hive, t).id)), t); // shortcut: read again from every sample, and named on the line of today; store the days once a line can change under an arrived bee
    },
    async sheet(hive, stage) {
      await ready(hive);
      return sheetOf(catchUp(hive, now()), stage);
    },
    weather: weather.health,
  };
}
