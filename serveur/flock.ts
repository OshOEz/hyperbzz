// The bees of every player, for the map of France: read once for all those who ask within the same half minute.
import type { FlockMap, MapBee } from '../commun/api.ts';
import { HERE } from '../commun/bees.ts';
import type { Journey } from '../commun/journey.ts';
import { pointAt } from '../commun/line.ts';
import { HOUR } from '../commun/sun.ts';
import { CALM, groundSpeed } from '../commun/weather.ts';
import { BEES } from './admin.ts';
import type { Store } from './store.ts';
import type { World } from './world.ts';

export const FRESH = 30_000; // milliseconds, real ones whatever the speed of a trial, choix de l'agent
const round = (degrees: number) => Math.round(degrees * 1000) / 1000; // a hundred metres: nearer than the widest zoom can show

type Seen = Omit<FlockMap, 'bees'> & { bees: { hive: number; bee: Omit<MapBee, 'mine'> }[] };
export type Flock = ReturnType<typeof createFlock>;
/** `clock`: real time, for the cache and the visits: in a trial the other one runs too fast for both. */
export function createFlock({ now, store, world, journeys, clock = Date.now }: { now: () => number; store: Store; world: World; journeys: Map<string, Journey>; clock?: () => number }) {
  const visits = new Map<number, number>(); // hive → the last request of its player. shortcut: in memory, as in admin.ts, whose own goes with the panel; a restart forgets all but the signals of a flight
  let kept: { at: number; seen: Promise<Seen> } | null = null;

  // shortcut: reads every bee, twice a minute at most; count in SQL past ten thousand bees or so.
  async function read(): Promise<Seen> {
    const t = now(), [all, flown] = await Promise.all([store.flock(), store.hoursFlown()]), bees: (Seen['bees'][number] & { last: number })[] = [];
    let metres = 0, hours = flown, flying = 0, arrived = 0;
    for (const { hive, pseudo, town, lastSeen, flight } of all) {
      const { phase, stage, destination, wokenAt } = flight, line = journeys.get(town)?.line; // none: she arrived before her journey was taken away
      let { s } = flight;
      if (phase === 'flying') {
        flying++; hours += Math.max(0, t - wokenAt!) / HOUR;
        if (line) s = Math.min(destination ?? line.length, s + groundSpeed(world.sky(town, s, t) ?? CALM, pointAt(line, s).heading) * Math.max(0, t - flight.t) / HOUR * 1000); // the database has her up to a minute late
      }
      metres += s;
      if (phase === 'arrived') arrived++;
      if (phase === 'arrived' || !stage || !line) continue; // never left: she is on no road
      const { lon, lat } = pointAt(line, s), signal = lastSeen ?? 0;
      bees.push({ hive, last: Math.max(signal, wokenAt ?? 0), bee: { pseudo, town, phase, at: [round(lon), round(lat)], here: t - signal < HERE || clock() - (visits.get(hive) ?? 0) < HERE } });
    }
    bees.sort((a, b) => Number(b.bee.here) - Number(a.bee.here) || b.last - a.last); // the last active first: they stay when there are too many
    return { now: t, km: Math.round(metres / 1000), hours: Math.round(hours), flying, arrived, bees: bees.map(({ hive, bee }) => ({ hive, bee })) };
  }

  return {
    /** Her player has just asked for something. */
    saw(hive: number): void { visits.set(hive, clock()); },
    /** As this hive sees it. */
    async map(hive: number): Promise<FlockMap> {
      if (!kept || clock() - kept.at >= FRESH) {
        const mine = kept = { at: clock(), seen: read() };
        mine.seen.catch(() => { if (kept === mine) kept = null; }); // the next one asks again
      }
      const { bees, ...counts } = await kept.seen, own = bees.filter(one => one.hive === hive), others = bees.filter(one => one.hive !== hive);
      return { ...counts, bees: [...own, ...others].slice(0, BEES).map(one => ({ ...one.bee, mine: one.hive === hive })) };
    },
  };
}
