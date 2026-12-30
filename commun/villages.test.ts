import assert from 'node:assert/strict';
import test from 'node:test';
import places from '../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import line from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import known from '../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import { depart, type Flight } from './flight.ts';
import type { Line, Village } from './line.ts';
import { HOUR, MINUTE, sunTimes } from './sun.ts';
import { villagesEvery } from './villages.fake.ts';
import { canLeave, stopsFrom, villageAt, villagesAhead } from './villages.ts';
import { CALM } from './weather.ts';

const villages = known as Village[]; // JSON gives plain strings: kinds.test.ts holds them
test('the villages of the real line: in order, from Lyon to its very end, 15 to 25 km apart', () => {
  assert.deepEqual([villages[0].s, villages[0].place, villages.at(-1)!.id, villages.at(-1)!.s], [0, 'Lyon', 'valensole', line.length]);
  villages.slice(1).forEach(({ s, id }, i) => { const gap = s - villages[i].s; assert.ok(gap >= 15_000 && gap <= 25_000, `${id}: ${gap} m`); });
});

test('each one has a name of its own, and stands on a commune of the line, less than 3 km away', () => {
  assert.equal(new Set(villages.map(v => v.id)).size, villages.length); assert.equal(new Set(villages.map(v => v.name)).size, villages.length);
  for (const { id, s, name, place } of villages) {
    assert.match(id, /^[a-z-]+$/); assert.doesNotMatch(name, /^Les? /); // « au », « aux »: the sentences do not know them
    assert.ok(places.some(p => p.kind === 'commune' && p.name === place && Math.abs(p.at - s) < 3000), id);
  }
});

test('where she is, and what is ahead', () => {
  assert.equal(villageAt(villages, 186_400)!.id, 'orange'); assert.equal(villageAt(villages, 186_401), null);
  assert.deepEqual(villagesAhead(villages, 282_901).map(v => v.id), ['manosque', 'valensole']); // not the one she is at
  assert.deepEqual(villagesAhead(villages, line.length), []);
});

test('made-up villages: one every so many metres, and one at the very end', () => {
  const made = villagesEvery({ id: 'small', version: 1, length: 200, points: [] }, 100);
  assert.deepEqual(made, [
    { id: 'v0', s: 0, name: 'Village 0', place: 'Place 0' },
    { id: 'v1', s: 100, name: 'Village 1', place: 'Place 1' },
    { id: 'end', s: 200, name: 'End', place: 'End' },
  ]);
});

// She rests at kilometre 40 of a straight line, without wind. Her sun rises a little before four, in UTC.
const T = Date.parse('2026-06-21T08:00Z'), end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const straight: Line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] }, made = villagesEvery(straight, 20_000);
const inn = (facts: Partial<Flight> = {}): Flight => ({ phase: 'resting', s: 40_000, t: T, stage: 1, wokenAt: T - 2 * HOUR, destination: null, free: false, energy: 50, ...facts });
const stopsAt = (f: Flight, t = T) => stopsFrom(straight, made, f, t, () => CALM, Infinity);
const YESTERDAY = T - 24 * HOUR;

test('the halts ahead: how far, how dear, how long, and when the rest brings them in reach', () => {
  const stops = stopsAt(inn());
  assert.deepEqual(stops.slice(0, 6).map(v => [v.id, v.km, v.cost, v.inReach, v.readyAt]), [
    ['v3', 20, 20, true, null], ['v4', 40, 40, true, null], ['v5', 60, 60, false, T + HOUR], ['v6', 80, 80, false, T + 3 * HOUR], ['v7', 100, 100, false, T + 5 * HOUR], ['v8', 120, 120, false, null]]);
  assert.deepEqual([stops.length, stops.at(-1)!.id, stops[0].name], [10, 'end', 'Village 3']);
  assert.ok(Math.abs(stops[0].lasts - 48 * MINUTE) < MINUTE && Math.abs(stops[1].lasts - 96 * MINUTE) < MINUTE);
  assert.deepEqual(stopsAt(inn(), T + HOUR).slice(2, 4).map(v => [v.inReach, v.readyAt]), [[true, null], [false, T + 3 * HOUR]]); // an hour later, the same instants
});
test('the coffee of the morning counts: a halt more, and the next one an hour sooner', () => {
  const stops = stopsAt(inn({ wokenAt: YESTERDAY }));
  assert.deepEqual(stops.slice(2, 5).map(v => [v.id, v.inReach, v.readyAt]), [['v5', true, null], ['v6', false, T + 2 * HOUR], ['v7', false, T + 4 * HOUR]]);
});
test('the coffee comes with the sun, and goes at midnight in France', () => {
  const { lon, lat } = { lon: 4.832 + 1.148 * 40 / 232, lat: 45.7578 - 1.9178 * 40 / 232 }, { sunrise } = sunTimes(lon, lat, T), near = (a: number | null, b: number) => assert.ok(a !== null && Math.abs(a - b) <= 1, `${a}, expected ${b}`);
  const night = sunrise - HOUR / 2, late = Date.parse('2026-06-21T21:30Z'); // half past eleven in the evening
  near(stopsAt(inn({ t: night, wokenAt: YESTERDAY }), night)[2].readyAt, sunrise); // ten points short, and half an hour of night left
  near(stopsAt(inn({ t: late, wokenAt: YESTERDAY, energy: 45 }), late)[3].readyAt, late + 3.5 * HOUR); // not two hours and a half: by then no coffee is left
});
test('a halt in reach is one she can leave for, and the instant it says is the first one', () => {
  for (const wokenAt of [T - 2 * HOUR, YESTERDAY]) for (const energy of [0, 19.9, 20, 50, 100]) for (const stop of stopsAt(inn({ energy, wokenAt }))) {
    const leaves = (t: number) => 'flight' in depart(straight, inn({ energy, wokenAt }), stop.s, t), said = `${stop.id} with ${energy}`;
    assert.equal(leaves(T), stop.inReach, said);
    assert.equal(canLeave(straight, [stop], inn({ energy, wokenAt }), T), stop.inReach, said);
    if (stop.readyAt !== null) assert.deepEqual([leaves(stop.readyAt - 1000), leaves(stop.readyAt + 1)], [false, true], said);
  }
});
test('in flight, or at the end, no halt is offered', () => {
  assert.ok(!canLeave(straight, made, inn({ phase: 'flying', destination: 60_000 }), T) && !canLeave(straight, made, inn({ phase: 'arrived', s: straight.length }), T));
  assert.deepEqual([stopsAt(inn({ phase: 'flying', destination: 60_000 })), stopsAt(inn({ phase: 'arrived', s: straight.length }))], [[], []]);
});
