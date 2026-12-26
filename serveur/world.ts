// The journeys: brings a bee up to the present from the weather of her cells, and wakes her.
import type { State } from '../commun/api.ts';
import { advance, forecast, lostKm, wake, type Flight, type WeatherLookup } from '../commun/flight.ts';
import { pointAt, type Line } from '../commun/line.ts';
import { HOUR, sunTimes } from '../commun/sun.ts';
import { CALM, cellOf, groundSpeed, headwind } from '../commun/weather.ts';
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
}

const STEP = 10; // metres between two looks at the cell
const WIND_HOURS = 48;
const newborn = (t: number): Flight => ({ phase: 'resting', s: 0, t, stage: 0, wokenAt: null, landing: null, energy: 100 });

/** `random` serves the draws of the next lots. `pace`: how many times faster than real `now` runs. */
export function createWorld({ store, source, now, pace = 1, line }: { store: Store; source: WeatherSource; now: () => number; pace?: number; random: () => number; line: Line }): World {
  const weather = weatherCache({ store, source, now });
  const lookup: WeatherLookup = (cell, t) => weather.at(cell, t) ?? CALM; // the last forecast, then calm: never a stop

  // Every cell of the line, with the last metre where she is in it.
  const lastMetre = new Map<string, number>();
  for (let s = 0; s <= line.length + STEP; s += STEP) { const { lon, lat } = pointAt(line, s); lastMetre.set(cellOf(lon, lat), s + STEP); }
  // Up to the end of the line: with the wind in her back she can reach it in a day, and `forecast` looks further than the stage.
  const load = (hive: number) => { const { s } = store.bee(hive).flight; return weather.load([...lastMetre].filter(([, last]) => last >= s).map(([cell]) => cell)); };

  // Below, nothing waits: two requests on the same hive never mix.
  function catchUp(hive: number, t: number): Bee {
    const bee = store.bee(hive), step = advance(line, bee.flight, t, lookup);
    if (bee.flight.phase === 'flying') store.save(bee.id, step);
    return { ...bee, flight: step.flight };
  }
  function describe(hive: number, t: number): State {
    const { flight: { t: bornAt } } = store.bee(hive), { id, pseudo, sister, flight } = catchUp(hive, t), { lon, lat, heading } = pointAt(line, flight.s), cell = cellOf(lon, lat);
    const flying = flight.phase === 'flying', sky = lookup(cell, flying ? flight.t : t), { sunrise, sunset } = sunTimes(lon, lat, t);
    const waitsSince = flight.stage ? sunrise : Math.max(sunrise, bornAt); // before her first take-off, the row still has the instant of her birth
    const hours = Array.from({ length: WIND_HOURS }, (_, i) => (Math.floor(t / HOUR) + i) * HOUR);
    return {
      now: t, pseudo, sister, lineVersion: line.version, pace, tookOffAt: store.tookOffAt(id) ?? flight.wokenAt, // the first step has yet to write the event
      flight, speed: flying ? groundSpeed(sky, heading) : 0, weather: sky, sunrise, sunset, waitsSince, lostKm: lostKm(line, flight, waitsSince, t),
      forecast: forecast(line, flight, lookup, t + WIND_HOURS * HOUR),
      wind48: hours.flatMap(hour => { const wind = weather.at(cell, hour); return wind ? { t: hour, along: -headwind(wind, heading) } : []; }),
    };
  }

  return {
    create: (secretHash, pseudo) => store.addHive(secretHash, pseudo, line.version, newborn(now())),
    async tick() {
      for (const hive of store.flying()) {
        try {
          await load(hive);
          catchUp(hive, now());
        } catch (error) { console.error(`tick, hive ${hive}: ${(error as Error).stack}`); } // the others fly on
      }
    },
    async state(hive) {
      await load(hive);
      return describe(hive, now());
    },
    async wake(hive) {
      await load(hive);
      const t = now(), bee = catchUp(hive, t), woken = wake(line, bee.flight, t);
      if ('flight' in woken) store.save(bee.id, { flight: woken.flight, samples: [], events: [] });
      return describe(hive, t);
    },
    async sister(hive) {
      await load(hive);
      const t = now(), { sister, flight } = catchUp(hive, t), sent = flight.phase === 'arrived';
      if (sent) store.addBee(hive, sister + 1, line.version, newborn(t));
      await load(hive); // the new one is back at the start: the cells of the whole line
      return { sent, state: describe(hive, now()) };
    },
  };
}
