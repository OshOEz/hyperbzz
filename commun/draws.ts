// When something waits by the road, and where (rules of the game, section 7.1). Pure: the server draws, the phone only shows.
import { OBJECTS_A_DAY } from './dosage.ts';
import type { Spot } from './line.ts';
import { HOUR, MINUTE, dayOf } from './sun.ts';

/** Kept for each hive. `lastSeen`: the last signal of her player. `active`: milliseconds played since the last draw. `empty`: draws in a row without an object. `today`: objects that the hive caught on `day`, the French one; one that was missed does not count. */
export type DrawState = { lastDraw: number | null; lastSeen: number | null; active: number; empty: number; today: number; day: string };
export type Drawn = 'object' | 'nothing';
export const FRESH: DrawState = { lastDraw: null, lastSeen: null, active: 0, empty: 0, today: 0, day: '' };

const APART = 30 * MINUTE, AWAY = 2 * MINUTE, IDLE = 5 * MINUTE; // milliseconds
const EMPTY = 3;                                                  // draws in a row without an object
const SOONEST = 20_000, LATEST = 3 * MINUTE;                      // from the draw to the first spot that may serve
export const EARLY = 30_000, LATE = 20_000;                       // around the instant she passes

/** Called at each signal of a player whose bee flies. `drawn` is null when no draw is due; `delay` only counts for an object. */
export function draw(d: DrawState, now: number, gestureAgo: number, random: () => number): { state: DrawState; drawn: Drawn | null; delay: number } {
  const day = dayOf(now), since = d.lastSeen === null ? Infinity : now - d.lastSeen, opening = since >= AWAY;
  const state = { ...d, lastSeen: now, day, today: d.day === day ? d.today : 0, active: d.active + (!opening && gestureAgo < IDLE ? since : 0) };
  const due = gestureAgo < IDLE && (d.lastDraw === null || state.active >= APART || (opening && now - d.lastDraw >= APART)); // two signals lost look like an opening: nobody is there all the same
  if (!due) return { state, drawn: null, delay: 0 };
  const chance = random(), drawn: Drawn = state.today >= OBJECTS_A_DAY ? 'nothing' : d.lastDraw === null || d.empty >= EMPTY || chance < 1 / 3 ? 'object' : 'nothing';
  return {
    state: { ...state, lastDraw: now, active: 0, ...(drawn === 'object' ? { empty: 0 } : { empty: d.empty + 1 }) },
    drawn, delay: SOONEST + random() * (LATEST - SOONEST),
  };
}

/** Once an object is caught, at the instant `t`: it counts for that French day, whenever it was drawn. */
export function caught(d: DrawState, t: number): DrawState { const day = dayOf(t); return { ...d, day, today: d.day === day ? d.today + 1 : 1 }; }

/** When a bee who is at `s` at the instant `now` passes `at`, both in metres; in the past for a place behind her. `speed`: km/h. */
export const passesAt = (at: number, s: number, speed: number, now: number): number => Math.round(now + (at - s) / 1000 / speed * HOUR);

/** The first spot she passes once `delay` is over. `spots`: along the line. Null when she lands first. */
export function pickSpot(spots: Spot[], s: number, speed: number, now: number, delay: number, landsAt: number): { spot: Spot; passesAt: number } | null {
  const spot = spots.find(x => x.s >= s && passesAt(x.s, s, speed, now) >= now + delay);
  if (!spot) return null;
  const at = passesAt(spot.s, s, speed, now);
  return at < landsAt ? { spot, passesAt: at } : null;
}

export const canTouch = (passes: number, now: number): boolean => now >= passes - EARLY && now <= passes + LATE;
