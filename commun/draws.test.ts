import assert from 'node:assert/strict';
import test from 'node:test';
import realLine from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import realSpots from '../referentiel/lignes/lyon-valensole/emplacements.json' with { type: 'json' };
import { FRESH as fresh, canTouch, caught, draw, pickSpot, type DrawState } from './draws.ts';
import type { Spot } from './line.ts';
import { DAY, HOUR, MINUTE } from './sun.ts';

const T0 = Date.parse('2026-06-21T08:00Z'), T1 = T0 + 31 * MINUTE;
/** The last draw is old enough, and nobody has been seen since. */
const due: DrawState = { lastDraw: T0, lastSeen: T0, active: 0, empty: 0, today: 0, day: '2026-06-21' };

type Signal = { at: number; gestureAgo: number };
const openings = (count: number, during: number): Signal[] => Array.from({ length: count }, (_, i) => ({ at: T0 + during * i / (count - 1), gestureAgo: 0 }));
const pings = (count: number, { gestureAgo }: { gestureAgo: number }): Signal[] => Array.from({ length: count }, (_, i) => ({ at: T0 + i * MINUTE, gestureAgo }));
function drawsOf(signals: Signal[], state = fresh): number {
  let count = 0;
  for (const { at, gestureAgo } of signals) { const d = draw(state, at, gestureAgo, () => 0.99); state = d.state; if (d.drawn) count++; }
  return count;
}

test('the very first draw is an object', () => assert.equal(draw(fresh, T0, 0, () => 0.99).drawn, 'object'));
test('fifty openings in 29 minutes make one draw', () => assert.equal(drawsOf(openings(50, 29 * MINUTE)), 1));
test('ten openings three minutes apart make one draw too, and the eleventh another', () => {
  assert.equal(drawsOf(openings(10, 27 * MINUTE)), 1); assert.equal(drawsOf(openings(11, 30 * MINUTE)), 2);
});
test('a page left open draws after 30 active minutes, not 30 idle ones', () => {
  assert.equal(drawsOf(pings(31, { gestureAgo: 0 })), 2); assert.equal(drawsOf([{ at: T0, gestureAgo: 0 }, ...pings(31, { gestureAgo: 6 * MINUTE }).slice(1)]), 1);
  assert.equal(drawsOf(pings(30, { gestureAgo: 0 })), 1); assert.equal(drawsOf(pings(61, { gestureAgo: 0 })), 3);
});
test('a page nobody is at draws nothing, even when signals get lost', () => {
  const idle = pings(12 * 60, { gestureAgo: 0 }).map(({ at }) => ({ at, gestureAgo: at - T0 }));
  assert.deepEqual([drawsOf(idle), drawsOf(idle.filter((_, i) => i % 20 !== 19))], [1, 1]);
  assert.equal(draw(fresh, T0, 5 * MINUTE, () => 0.99).drawn, null); // nor the first one
  assert.equal(draw(due, T1, 5 * MINUTE - 1, () => 0.99).drawn, 'nothing');
});
test('the time away is not time played', () => {
  const back = [{ at: T0, gestureAgo: 0 }, ...pings(41, { gestureAgo: 0 }).slice(10)]; // away for ten minutes
  assert.deepEqual([drawsOf(back.slice(0, -1)), drawsOf(back)], [1, 2]);
});
test('three empty draws, then an object', () => {
  assert.equal(draw({ ...due, empty: 3 }, T1, 0, () => 0.99).drawn, 'object');
  assert.equal(draw({ ...due, empty: 2 }, T1, 0, () => 0.99).drawn, 'nothing');
  assert.deepEqual([draw({ ...due, empty: 3 }, T1, 0, () => 0.99).state.empty, draw({ ...due, empty: 1 }, T1, 0, () => 0.99).state.empty], [0, 2]);
});
test('an object one time in three, as before, and nothing else', () => {
  const kinds = Array.from({ length: 300 }, (_, i) => draw(due, T1, 0, () => (i + 0.5) / 300).drawn);
  assert.deepEqual([kinds.filter(k => k === 'object').length, kinds.filter(k => k === 'nothing').length], [100, 200]);
});
test('an object that was missed does not count: others come the same day, at the same pace', () => {
  let { state, drawn } = draw(due, T1, 0, () => 0.2);
  assert.deepEqual([drawn, state.today], ['object', 0]);
  assert.equal(draw(state, T1 + 29 * MINUTE, 0, () => 0.2).drawn, null);
  assert.equal(draw(state, T1 + 30 * MINUTE, 0, () => 0.99).drawn, 'nothing');
  ({ state, drawn } = draw(state, T1 + 30 * MINUTE, 0, () => 0.2));
  assert.deepEqual([drawn, state.today], ['object', 0]);
});
test('one object caught a day at most', () => {
  let { state, drawn } = draw(due, T1, 0, () => 0.2);
  assert.equal(drawn, 'object');
  state = caught(state, T1 + MINUTE);
  for (let i = 1; i <= 6; i++) { // every draw left on that French day, even after three empty ones
    ({ state, drawn } = draw(state, T1 + i * HOUR, 0, () => 0.2));
    assert.equal(drawn, 'nothing', `draw ${i}`);
  }
  assert.equal(draw(state, T1 + DAY, 0, () => 0.2).drawn, 'object');
});
test('the day is the one of the French calendar, and the next one starts from zero', () => {
  assert.deepEqual([caught(due, T1).today, draw({ ...due, today: 1, empty: 3 }, T1, 0, () => 0.2).drawn], [1, 'nothing']); // even after three empty draws
  const { drawn, state } = draw({ ...due, today: 1 }, T1 + DAY, 0, () => 0.2);
  assert.deepEqual([drawn, state.today, state.day], ['object', 0, '2026-06-22']);
  assert.equal(draw({ ...due, today: 1 }, Date.parse('2026-06-21T22:30Z'), 0, () => 0.2).state.day, '2026-06-22'); // half past midnight in France
  assert.deepEqual(caught({ ...due, today: 1 }, Date.parse('2026-06-21T22:00Z')), { ...due, today: 1, day: '2026-06-22' }); // drawn before midnight, caught after
});
test('the wait goes from 20 seconds to 3 minutes', () => {
  const delay = (r: number) => draw(due, T1, 0, () => r).delay;
  assert.deepEqual([delay(0), delay(1)], [20_000, 3 * MINUTE]);
});

const S = 50_000, spots: Spot[] = [40_000, 50_100, 50_500, 51_200].map(s => ({ id: `tree-${s}`, s, x: 0, y: 0, z: 0, kind: 'tree' }));
test('the first spot she passes once the wait is over', () => {
  assert.deepEqual(pickSpot(spots, S, 25, T0, 60_000, T0 + HOUR), { spot: spots[2], passesAt: T0 + 72_000 });
  assert.equal(pickSpot(spots, S, 25, T0, 10_000, T0 + HOUR)!.spot, spots[1]);
  assert.equal(pickSpot(spots, S, 25, T0, 3 * MINUTE, T0 + HOUR), null); // the last one is behind her by then
});
test('no spot before she lands: nothing appears', () => assert.equal(pickSpot(spots, S, 25, T0, 60_000, T0 + 30_000), null));
test('it can be touched from 30 seconds before she passes to 20 seconds after', () => {
  const at = (seconds: number) => canTouch(T0, T0 + seconds * 1000);
  assert.deepEqual([-31, -30, 0, 20, 21].map(at), [false, true, true, true, false]);
});

test('on the real line there is always a spot ahead, close behind the wait, at any speed', () => {
  const SPOTS = realSpots as Spot[], last = SPOTS.at(-1)!.s, { length } = realLine;
  assert.ok(length - last < 2000, `${length - last} m without a spot at the end`);
  for (const speed of [5, 25, 60]) {
    const metres = (ms: number) => ms * speed / 3600, time = (m: number) => m * 3600 / speed;
    for (const delay of [20_000, 3 * MINUTE]) for (let s = 0; s < length; s += 250) {
      const landsAt = T0 + time(length - s), found = pickSpot(SPOTS, s, speed, T0, delay, landsAt), first = s + metres(delay);
      if (!found) { assert.ok(first > last, `${speed} km/h, ${s} m: nothing`); continue; }
      const { spot, passesAt } = found;
      assert.ok(spot.s >= first && spot.s - first <= 2272, `${speed} km/h, ${s} m: ${spot.s}`); // the widest gap, at kilometre 309.7
      assert.ok(Math.abs(passesAt - T0 - time(spot.s - s)) < 1 && passesAt < landsAt);
    }
  }
});
