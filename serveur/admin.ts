// The maintainer's panel: its key, its sessions, and what it reads. Nothing here answers unless HYPERBZZ_ADMIN holds a key.
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import type { AdminReport, BeeStatus } from '../commun/api.ts';
import { wake } from '../commun/flight.ts';
import type { Line } from '../commun/line.ts';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import { copiesIn, saveNow } from './backup.ts';
import { lastLines, note } from './log.ts';
import type { Store } from './store.ts';
import { waitsSince, type World } from './world.ts';

const SHORTEST = 24; // characters of the key
export const SESSION = 12 * HOUR;
const RECENT = 20, TEN_KM = 10_000;
const PAUSE = MINUTE; // between two copies on demand: the server answers nobody while it makes one

/** How many bees in each ten kilometres of the line; its end belongs to the last ones. */
export function perTenKm(places: number[], length: number): number[] {
  const counts: number[] = Array(Math.ceil(length / TEN_KM)).fill(0);
  for (const s of places) counts[Math.min(counts.length - 1, Math.floor(s / TEN_KM))]++;
  return counts;
}

/** Adds `more`, and gives the count of the last sixty minutes. `minutes`: how many in each one; the old ones go at each call, so a flood takes no room. */
export function countInHour(minutes: Map<number, number>, t: number, more = 0): number {
  const minute = Math.floor(t / MINUTE);
  for (const old of minutes.keys()) if (old <= minute - 60) minutes.delete(old);
  if (more) minutes.set(minute, (minutes.get(minute) ?? 0) + more);
  return [...minutes.values()].reduce((sum, count) => sum + count, 0);
}

const calendar = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' });
const digest = (key: string): Buffer => createHash('sha256').update(key).digest();

export type Admin = NonNullable<ReturnType<typeof createAdmin>>;
/** Null, so no panel at all, without a key of 24 characters. `copies`: the folder of the backups. `build`: the version in service, null when the deploy tool did not put it there. */
export function createAdmin({ key, now, store, world, line, copies, build }: { key: string; now: () => number; store: Store; world: World; line: Line; copies: string; build: string | null }) {
  if (key.length < SHORTEST) return null;
  const expected = digest(key), startedAt = now();
  const sessions = new Map<string, number>(); // token → its end. shortcut: in memory, a restart closes them all; move them to the store if that becomes a nuisance

  const wrongKeys = new Map<number, number>();
  let notBefore = 0; // when the next copy may be asked for

  // shortcut: reads every hive at each report, once a minute for each open panel; count in SQL past ten thousand hives or so.
  function hives(t: number) {
    const all = store.hives().map(({ flight, seenAt, pseudo, sister }) => {
      const woken = wake(line, flight, t), status: BeeStatus = 'flight' in woken ? 'waiting' : woken.refused;
      return { pseudo, sister, status, s: flight.s, seenAt, flown: sister > 1 || flight.stage > 0, waitsSince: status === 'waiting' ? waitsSince(line, flight, flight.t, t) : null, lastAt: flight.phase === 'flying' ? flight.wokenAt! : flight.t };
    });
    const count = (test: (hive: (typeof all)[number]) => boolean) => all.filter(test).length, status = (which: BeeStatus) => count(hive => hive.status === which), today = calendar.format(t);
    return {
      places: all.map(({ s }) => s),
      told: {
        total: all.length, today: count(({ seenAt }) => t - seenAt < DAY + HOUR && calendar.format(seenAt) === today), week: count(({ seenAt }) => t - seenAt < 7 * DAY), // an autumn day has 25 hours
        lastActivity: all.reduce<number | null>((last, { lastAt }) => Math.max(last ?? 0, lastAt), null),
        phases: { waiting: status('waiting'), flying: status('flying'), night: status('night'), arrived: status('arrived') },
        recent: all.slice(0, RECENT).map(({ lastAt, ...hive }) => hive),
      },
    };
  }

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
    /** Null when the last one, made or failed, ended less than a minute ago. */
    backup(): AdminReport['server']['backup'] | null {
      if (now() < notBefore) return null;
      try { saveNow(store, copies); } finally { notBefore = now() + PAUSE; }
      return copiesIn(copies);
    },
    report(): AdminReport {
      const t = now(), { places, told } = hives(t);
      return {
        now: t, hives: told, line: { length: line.length, counts: perTenKm(places, line.length) },
        server: {
          build, lineVersion: line.version, startedAt, size: store.size(), backup: copiesIn(copies), weather: world.weather(),
          wrongKeys: countInHour(wrongKeys, t), log: [...lastLines()],
        },
      };
    },
  };
}
