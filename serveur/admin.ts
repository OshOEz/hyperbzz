// The maintainer's panel: its key, its sessions, and what it reads. Nothing here answers unless HYPERBZZ_ADMIN holds a key.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import type { AdminReport, BeeDetail, Coverage, DayCount, PanelBee } from '../commun/api.ts';
import { FILTERS, type Filter } from '../commun/bees.ts';
import { energyAt } from '../commun/flight.ts';
import type { Journey } from '../commun/journey.ts';
import { pointAt } from '../commun/line.ts';
import { DAY, HOUR, MINUTE, dayOf } from '../commun/sun.ts';
import { villageAt } from '../commun/villages.ts';
import { CALM, groundSpeed } from '../commun/weather.ts';
import { coverageOf } from './coverage.ts';
import { lastLines, note } from './log.ts';
import type { Store } from './store.ts';
import type { World } from './world.ts';

const SHORTEST = 24; // characters of the key
export const SESSION = 12 * HOUR;
export const BEES = 2000;
const DAYS = 30, TRACE = 2 * DAY;

/** How many of `times` fall on each of the last days in France, today the last. */
export function perDay(times: number[], t: number): DayCount[] {
  const today = Date.parse(dayOf(t)), days = Array.from({ length: DAYS }, (_, i) => ({ day: new Date(today - (DAYS - 1 - i) * DAY).toISOString().slice(0, 10), count: 0 })), of = new Map(days.map(one => [one.day, one])); // dates alone: a day here can have 23 or 25 hours
  for (const time of times) { const one = of.get(dayOf(time)); if (one) one.count++; }
  return days;
}

/** Adds `more`, and gives the count of the last sixty minutes. `minutes`: how many in each one; the old ones go at each call, so a flood takes no room. */
export function countInHour(minutes: Map<number, number>, t: number, more = 0): number {
  const minute = Math.floor(t / MINUTE);
  for (const old of minutes.keys()) if (old <= minute - 60) minutes.delete(old);
  if (more) minutes.set(minute, (minutes.get(minute) ?? 0) + more);
  return [...minutes.values()].reduce((sum, count) => sum + count, 0);
}

const digest = (key: string): Buffer => createHash('sha256').update(key).digest();

export type Admin = NonNullable<ReturnType<typeof createAdmin>>;
/** Null, so no panel at all, without a key of 24 characters. `build`: the version in service, null when nobody told it. */
export function createAdmin({ key, now, store, world, journeys, build }: { key: string; now: () => number; store: Store; world: World; journeys: Map<string, Journey>; build: string | null }) {
  if (key.length < SHORTEST) return null;
  const expected = digest(key), startedAt = now();
  const sessions = new Map<string, number>(); // token → its end. shortcut: in memory, a restart closes them all; move them to the store if that becomes a nuisance

  const wrongKeys = new Map<number, number>();

  const visits = new Map<number, number>(); // hive → the last request of its player. shortcut: in memory, a restart forgets all but the signals of a flight; keep them in the database if that is missed
  let coverage: Coverage | undefined; // the files only change with the version

  // shortcut: reads every bee at each report, once a minute for each open panel; count in SQL past ten thousand bees or so.
  const read = async (only?: number): Promise<PanelBee[]> => (await store.flock(only)).map(({ id, hive, town, pseudo, sister, seenAt, lastSeen, flight }) => {
    const visit = Math.max(visits.get(hive) ?? 0, lastSeen ?? 0), villages = journeys.get(town)?.villages ?? []; // none: she arrived before her journey was taken away
    return { id, hive, town, pseudo, sister, phase: flight.phase, halt: villageAt(villages, flight.destination ?? flight.s)?.name ?? null, s: flight.s, since: flight.phase === 'flying' ? flight.wokenAt! : flight.t, seenAt, flown: flight.stage > 0, visitAt: visit || null };
  });
  const activity = ({ since, visitAt }: PanelBee) => Math.max(since, visitAt ?? 0);

  return {
    /** The token of a new session, null when the key is wrong. */
    signIn(typed: unknown): string | null {
      if (!timingSafeEqual(digest(typeof typed === 'string' ? typed : ''), expected)) {
        console.error('admin: a wrong key'); // not `note`: whoever has no key could push all the other lines out of the panel
        countInHour(wrongKeys, now(), 1);
        return null;
      }
      for (const [token, end] of sessions) if (end <= now()) sessions.delete(token);
      const token = randomBytes(32).toString('base64url');
      sessions.set(token, now() + SESSION);
      note('admin: a session is open');
      return token;
    },
    knows: (token: string): boolean => (sessions.get(token) ?? 0) > now(),
    signOut(token: string): void { sessions.delete(token); },
    /** Her player has just asked for something. */
    saw(hive: number): void { visits.set(hive, now()); },
    coverage: (): Coverage => (coverage ??= coverageOf()),
    async report(): Promise<AdminReport> {
      const t = now(), all = await read(), size = await store.size(), arrivals = await store.arrivals(t - (DAYS + 1) * DAY), hives = new Map<number, number>();
      for (const { hive, seenAt } of all) hives.set(hive, Math.min(hives.get(hive) ?? Infinity, seenAt));
      return {
        now: t, bees: all.sort((a, b) => activity(b) - activity(a)).slice(0, BEES),
        counts: Object.fromEntries(Object.entries(FILTERS).map(([name, test]) => [name, all.filter(bee => test(bee, t)).length])) as Record<Filter, number>,
        births: perDay([...hives.values()], t), arrivals: perDay(arrivals, t),
        server: {
          build, startedAt, size, weather: world.weather(),
          wrongKeys: countInHour(wrongKeys, t), log: [...lastLines()],
        },
      };
    },
    /** One bee by her number, null when there is none. Read as the database has her, up to a minute late in flight. */
    async bee(id: number): Promise<BeeDetail | null> {
      const t = now(), [told] = await read(id);
      if (!told) return null;
      const { town, flight, outfit } = (await store.bee(told.hive, told.sister))!, line = journeys.get(town)?.line, weather = line ? world.sky(town, told.s, t) : null;
      return {
        ...told, now: t, stage: flight.stage, energy: energyAt(flight, t), outfit, weather, speed: line && told.phase === 'flying' ? groundSpeed(weather ?? CALM, pointAt(line, told.s).heading) : 0,
        finds: (await store.finds(told.hive, id)).map(find => ({ t: find.t, item: find.item, place: find.place })),
        trace: (await store.samples(id)).filter(sample => sample.t >= t - TRACE).map(sample => ({ t: sample.t, s: sample.s, speed: sample.speed })),
      };
    },
  };
}
