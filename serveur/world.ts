// The journeys: brings a bee up to the present from the weather of her cells, and sends her from village to village.
import type { Accessory, Find, Glimmer, LogLine, StageSheet, State } from '../commun/api.ts';
import { FIND, GAUGE } from '../commun/dosage.ts';
import { FRESH, LATE, canTouch, draw, passesAt, pickSpot } from '../commun/draws.ts';
import { advance, depart, forecast, hasCoffee, lostKm, wake, type Flight, type WeatherLookup } from '../commun/flight.ts';
import { pointAt, type Line, type Place, type Spot, type Village } from '../commun/line.ts';
import { communeOver } from '../commun/moments.ts';
import { canGoOut } from '../commun/plateau.ts';
import { HOUR, sunAt, sunTimes } from '../commun/sun.ts';
import { stopsFrom, villageAt, villagesAhead } from '../commun/villages.ts';
import { CALM, cellOf, groundSpeed, headwind, type Weather } from '../commun/weather.ts';
import { createLog } from './log.ts';
import { stagesOf, writeLog, writeSheet } from './stage.ts';
import type { Bee, Encounter, Held, Store } from './store.ts';
import { weatherCache, type WeatherSource } from './weather.ts';

export interface World {
  /** A new hive, and its first bee at the start of the line. Gives the number of the hive. */
  create(secretHash: string, pseudo: string): Promise<number>;
  /** Brings every flying bee up to the present. Nothing depends on how often: `state` and `depart` catch up too. */
  tick(): Promise<void>;
  state(hiveId: number): Promise<State>;
  /** Sends her to a village. Anything can come in `village`: null when none has this id. `left`: she flies there, sent now or before; otherwise nothing changes, and the state says why. */
  depart(hiveId: number, village: unknown): Promise<{ left: boolean; state: State } | null>;
  /** shortcut: for the page of before, until it calls `depart`. She takes off for the next village, for free, unless she already flies, has arrived, or it is night. */
  wake(hiveId: number): Promise<State>;
  /** The next bee of the hive, at the start of the line. `sent` is false, and nothing changes, unless the last one has arrived. */
  sister(hiveId: number): Promise<{ sent: boolean; state: State }>;
  /** The last bee that arrived comes out of the tube. `out` is false, and nothing changes, before an arrival, or as long as no bee of the hive has come out and the sky holds her back, or is not known. */
  out(hiveId: number): Promise<{ out: boolean; state: State }>;
  /** The logbook of the bee that travels, or of the last one that did, the first line first. */
  log(hiveId: number): Promise<LogLine[]>;
  /** The sheet of one of her stages, null when there is none, or when she has not landed yet. */
  sheet(hiveId: number, stage: number): Promise<StageSheet | null>;
  /** Her player looks at the page, `gestureAgo` milliseconds after the last gesture. What waits for her, null when nothing does or when she does not fly. */
  presence(hiveId: number, gestureAgo: number): Promise<Glimmer | null>;
  /** Takes what waits for her. `given` is false when the hive had it already. Null when it is out of reach, whatever the reason. */
  touch(hiveId: number, id: number): Promise<{ given: boolean; find: Find } | null>;
  /** All that the hive found, the first one first. */
  finds(hiveId: number): Promise<Find[]>;
  /** Dresses the bees of the hive, all of them. Anything can come in `items`: gives the code of the refusal, and then nothing changes. */
  wear(hiveId: number, items: unknown): Promise<'bad-outfit' | 'not-owned' | null>;
  /** The air at a point of the line, null when it was not read: asks for nothing. */
  sky(s: number, t: number): Weather | null;
  /** When the weather was last read, and since when it cannot be. */
  weather(): { readAt: number | null; failingSince: number | null };
}

const STEP = 10; // metres between two looks at the cell
const NEAR = 1000; // metres: she landed at this village, even if it has moved a little since
const WIND_HOURS = 48;
const PATIENCE = 6000, STOPPED = HOUR; // milliseconds, choix de l'agent: one group of calls that gives no answer, and a little more; a bee this late: the server was stopped
const newborn = (t: number): Flight => ({ phase: 'resting', s: 0, t, stage: 0, wokenAt: null, landing: null, destination: null, free: false, energy: GAUGE });

/** Since when a bee at rest waits: today's sunrise where she is, or her birth when it came later. `bornAt` only counts before her first take-off. */
export function waitsSince(line: Line, { s, stage }: Flight, bornAt: number, t: number): number {
  const { lon, lat } = pointAt(line, s), { sunrise } = sunTimes(lon, lat, t);
  return stage ? sunrise : Math.max(sunrise, bornAt);
}

type Parts = { store: Store; source: WeatherSource; now: () => number; pace?: number; random: () => number; line: Line; places: Place[]; villages: Village[]; spots?: Spot[]; accessories?: Accessory[] };
/** `random` serves the draws. `pace`: how many times faster than real `now` runs. Without `spots` or `accessories`, nothing ever waits by the road. */
export async function createWorld({ store, source, now, pace = 1, random, line, places, villages, spots = [], accessories = [] }: Parts): Promise<World> {
  const weather = await weatherCache({ store, source, now }), log = createLog();
  const lookup: WeatherLookup = (cell, t) => weather.at(cell, t) ?? CALM; // the last forecast, then calm: never a stop

  // Every cell of the line, with the last metre where she is in it.
  const lastMetre = new Map<string, number>();
  for (let s = 0; s <= line.length + STEP; s += STEP) { const { lon, lat } = pointAt(line, s); lastMetre.set(cellOf(lon, lat), s + STEP); }
  // Up to the end of the line: with the wind in her back she can reach it in a day, and `forecast` looks further than the stage.
  const ahead = (s: number) => [...lastMetre].filter(([, last]) => last >= s).map(([cell]) => cell);
  /** For a player: whoever has a forecast has it at once, and the next one comes behind. */
  async function ready(hive: number): Promise<void> {
    const { flight } = await store.bee(hive), cells = ahead(flight.s), t = now(), loading = weather.load(cells), known = cells.every(cell => weather.at(cell, t));
    if (flight.phase === 'flying') { if (!known || t - flight.t > STOPPED) await loading; return; } // her journey is about to be written for good
    if (known) return;
    let timer: ReturnType<typeof setTimeout>;
    await Promise.race([loading, new Promise<void>(done => { timer = setTimeout(done, PATIENCE); })]);
    clearTimeout(timer!);
  }

  // Below, everything takes the hive that `withHive` holds, and nothing waits for the weather: two requests on the same hive never mix.
  async function catchUp(held: Held, hive: number, t: number): Promise<Bee & { bornAt: number }> {
    const bee = await held.bee(hive);
    if (bee.flight.phase === 'flying' && bee.flight.destination === null) { // from before the villages, or sent by `wake`
      bee.flight = { ...bee.flight, destination: villagesAhead(villages, bee.flight.s)[0]?.s ?? line.length, free: true, energy: GAUGE };
    }
    const step = advance(line, bee.flight, t, lookup);
    const caught = { ...bee, bornAt: bee.flight.t, flight: step.flight }; // before her first take-off, the row still has the instant of her birth
    if (bee.flight.phase !== 'flying') return caught;
    await held.save(bee.id, step);
    if (step.flight.phase !== 'flying') {
      try { await held.attempt(() => sheetOf(held, hive, bee, bee.flight.stage)); } catch (error) { log(`sheet: ${(error as Error).message}`, `sheet, hive ${hive}: ${(error as Error).stack}`); } // she has landed all the same, and it is written when someone asks for it
    }
    return caught;
  }
  /** The sheet of a stage that is over. Written at the landing, while the ten days before it are known; or here, for one flown before the server knew sheets. */
  async function sheetOf(held: Held, hive: number, { id, lineVersion }: Bee, n: number): Promise<StageSheet | null> {
    const written = await held.sheet(id, n);
    if (written || lineVersion !== line.version) return written; // her metres are those of another line
    const stage = stagesOf({ ...await held.journey(id), finds: await held.finds(hive, id) })[n - 1];
    if (!stage?.end) return null;
    const { t } = stage.end, sheet = writeSheet(line, places, villages, n, stage.samples, stage.finds, cell => weather.before(cell, t));
    await held.saveSheet(id, sheet);
    return sheet;
  }
  /** To read once the bee is caught up: she may have just arrived. Null too while nobody has come out and the sky there is unknown: calm air stands in for the journey, never for the first way out. */
  async function plateauOf(held: Held, hive: number, t: number): Promise<State['plateau']> {
    const last = await held.arrived(hive), { lon, lat } = line.points.at(-1)!;
    const cell = cellOf(lon, lat);
    if (!last || (last.outAt === null && !weather.at(cell, t))) return null;
    return { sister: last.sister, outAt: last.outAt, weather: lookup(cell, t), elevation: sunAt(lon, lat, t).elevation };
  }
  async function describe(held: Held, hive: number, t: number): Promise<State> {
    const { id, pseudo, outfit, sister, bornAt, flight } = await catchUp(held, hive, t), plateau = await plateauOf(held, hive, t), tookOffAt = await held.tookOffAt(id);
    const { lon, lat, heading } = pointAt(line, flight.s), cell = cellOf(lon, lat);
    const flying = flight.phase === 'flying', sky = lookup(cell, flying ? flight.t : t), { sunrise, sunset } = sunTimes(lon, lat, t);
    const since = waitsSince(line, flight, bornAt, t), horizon = t + WIND_HOURS * HOUR, landings = (await held.events(hive)).filter(e => e.kind !== 'wake');
    const hours = Array.from({ length: WIND_HOURS }, (_, i) => (Math.floor(t / HOUR) + i) * HOUR);
    return {
      now: t, pseudo, sister, lineVersion: line.version, pace, tookOffAt: tookOffAt ?? flight.wokenAt, // the first step has yet to write the event
      flight, halt: villageAt(villages, flight.destination ?? flight.s), coffee: flight.phase === 'resting' && hasCoffee(line, flight, t),
      stops: stopsFrom(line, villages, flight, t, lookup, horizon).map(stop => ({ ...stop, visited: landings.some(({ s }) => Math.abs(s - stop.s) < NEAR) })),
      speed: flying ? groundSpeed(sky, heading) : 0, weather: sky, sunrise, sunset, waitsSince: since, lostKm: lostKm(line, flight, since, t), outfit,
      forecast: forecast(line, flight.phase === 'resting' ? { ...flight, t } : flight, lookup, horizon), // at rest it counts from `flight.t`
      plateau,
      wind48: hours.flatMap(hour => { const wind = weather.at(cell, hour); return wind ? { t: hour, along: -headwind(wind, heading) } : []; }),
    };
  }

  const speedOf = ({ s, t }: Flight): number => { const { lon, lat, heading } = pointAt(line, s); return groundSpeed(lookup(cellOf(lon, lat), t), heading); };
  /** What waits for her with this number, or the last thing that did: null once it is behind her, or when she landed since. Its instant follows the wind. */
  function glimmerOf(encounters: Encounter[], { flight }: Bee, t: number, wanted?: number): Glimmer | null {
    const met = encounters.findLast(x => x.kind === 'object' && (wanted === undefined || x.id === wanted)), spot = met && spots.find(x => x.id === met.spot);
    if (!met || !spot || flight.phase !== 'flying' || met.t < flight.wokenAt!) return null;
    const passes = passesAt(spot.s, flight.s, speedOf(flight), flight.t);
    return t <= passes + LATE ? { id: met.id, spot, item: met.item!, passesAt: passes } : null;
  }

  return {
    create: (secretHash, pseudo) => store.addHive(secretHash, pseudo, line.version, newborn(now())),
    async tick() {
      for (const hive of await store.flying()) {
        try {
          await weather.load(ahead((await store.bee(hive)).flight.s));
          await store.withHive(hive, held => catchUp(held, hive, now()));
        } catch (error) { log(`tick: ${(error as Error).message}`, `tick, hive ${hive}: ${(error as Error).stack}`); } // the others fly on
      }
    },
    async state(hive) {
      await ready(hive);
      return store.withHive(hive, held => describe(held, hive, now()));
    },
    async depart(hive, id) {
      const village = villages.find(v => v.id === id);
      if (!village) return null;
      await ready(hive);
      return store.withHive(hive, async held => {
        const t = now(), bee = await catchUp(held, hive, t), sent = depart(line, bee.flight, village.s, t);
        if ('flight' in sent) await held.save(bee.id, { flight: sent.flight, samples: [], events: [] });
        const state = await describe(held, hive, t);
        return { left: state.flight.destination === village.s, state };
      });
    },
    async wake(hive) {
      await ready(hive);
      return store.withHive(hive, async held => {
        const t = now(), bee = await catchUp(held, hive, t), woken = wake(line, bee.flight, t);
        if ('flight' in woken) await held.save(bee.id, { flight: woken.flight, samples: [], events: [] });
        return describe(held, hive, t);
      });
    },
    async sister(hive) {
      await ready(hive);
      const sent = await store.withHive(hive, async held => {
        const t = now(), { sister, flight, draws: { day, today } } = await catchUp(held, hive, t), over = flight.phase === 'arrived';
        if (over) await held.addBee(hive, sister + 1, line.version, newborn(t), { ...FRESH, day, today }); // three objects a day are for the hive
        return over;
      });
      await ready(hive); // the new one is back at the start: the cells of the whole line
      return { sent, state: await store.withHive(hive, held => describe(held, hive, now())) };
    },
    async out(hive) {
      await ready(hive);
      return store.withHive(hive, async held => {
        const t = now();
        await catchUp(held, hive, t);
        const there = await plateauOf(held, hive, t), out = !!there && (there.outAt !== null || canGoOut(there.weather, there.elevation));
        if (out) await held.goOut((await held.arrived(hive))!.id, t);
        return { out, state: await describe(held, hive, t) };
      });
    },
    async log(hive) {
      await ready(hive);
      return store.withHive(hive, async held => {
        const t = now(), { id: bee } = await catchUp(held, hive, t);
        return writeLog(places, villages, stagesOf({ ...await held.journey(bee), finds: await held.finds(hive, bee) }), t); // shortcut: read again from every sample, and named on the line of today; store the days once a line can change under an arrived bee
      });
    },
    async sheet(hive, stage) {
      await ready(hive);
      return store.withHive(hive, async held => sheetOf(held, hive, await catchUp(held, hive, now()), stage));
    },
    async presence(hive, gestureAgo) {
      await ready(hive);
      return store.withHive(hive, async held => {
        const t = now(), bee = await catchUp(held, hive, t), { id, flight, draws } = bee;
        if (flight.phase !== 'flying') return null; // not a signal either: her take-off is an opening
        const { state, drawn, delay } = draw(draws, t, gestureAgo, random), found = new Set((await held.finds(hive)).map(find => find.item));
        if (drawn !== 'object') await held.saveDraws(id, state);
        else {
          const left = accessories.filter(x => x.model && !x.given && !found.has(x.id));
          const item = left[Math.floor(random() * left.length)]?.id, { landsAt } = forecast(line, flight, lookup, t + WIND_HOURS * HOUR);
          const met = item === undefined ? null : pickSpot(spots, flight.s, speedOf(flight), flight.t, t - flight.t + delay, landsAt - LATE); // she is still in the air when it leaves her reach
          if (met) await held.saveDraws(id, state, { t, kind: 'object', item, spot: met.spot.id });
          else await held.saveDraws(id, { ...state, empty: draws.empty + 1, today: state.today - 1, lastDraw: item && draws.lastDraw === null ? null : t }); // the first object waits for the first spot (choix de l'agent)
        }
        const glimmer = glimmerOf(await held.encounters(id), bee, t);
        return glimmer && !found.has(glimmer.item) ? glimmer : null;
      });
    },
    async touch(hive, id) {
      const t = now(); // when it was asked, however long the weather takes
      await ready(hive);
      return store.withHive(hive, async held => {
        const bee = await catchUp(held, hive, now()), encounters = await held.encounters(bee.id), met = encounters.find(x => x.id === id), had = met && (await held.finds(hive)).find(find => find.item === met.item);
        if (had) return { given: false, find: had }; // before the reach: a phone that lost the first answer asks again too late
        const glimmer = glimmerOf(encounters, bee, t, id);
        if (!glimmer || !canTouch(glimmer.passesAt, t)) return null;
        const { flight } = bee, { lon, lat } = pointAt(line, flight.s), { item, spot } = glimmer;
        const speed = speedOf(flight), find: Find = { t, s: flight.s + (t - flight.t) * speed / 3600, speed, weather: lookup(cellOf(lon, lat), flight.t), item, place: communeOver(places, spot.s) };
        await held.addFind(hive, bee.id, find, FIND);
        return { given: true, find };
      });
    },
    finds: hive => store.finds(hive),
    async wear(hive, items) {
      const worn = Array.isArray(items) && items.length <= accessories.length ? items.map(id => accessories.find(x => x.id === id)) : [undefined];
      if (!worn.every(x => x !== undefined) || new Set(worn.map(x => x.anchor)).size < worn.length) return 'bad-outfit';
      const found = new Set((await store.finds(hive)).map(find => find.item)); // what is found is never lost: nobody needs to hold the hive
      if (!worn.every(x => x.given || found.has(x.id))) return 'not-owned';
      await store.wear(hive, worn.map(x => x.id));
      return null;
    },
    sky(s, t) { const { lon, lat } = pointAt(line, s); return weather.at(cellOf(lon, lat), t); },
    weather: weather.health,
  };
}
