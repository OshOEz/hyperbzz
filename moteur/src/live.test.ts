import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import type { State } from '../../commun/api.ts';
import { energyAt, type Flight } from '../../commun/flight.ts';
import { HOUR } from '../../commun/sun.ts';
import { CALM } from '../../commun/weather.ts';
import { airAt, liveS, stateAt, type Reading } from './live.ts';

const serverNow = Date.parse('2026-06-21T12:00:30Z');
// As `advance` leaves it: the last whole minute, half a minute before the server answered.
const flight: Flight = { phase: 'flying', s: 100_000, t: serverNow - 30_000, stage: 1, wokenAt: serverNow - 4 * HOUR, destination: null, free: false, energy: 100 };
const reading: Reading = { serverNow, receivedAt: serverNow, flight, speed: 36, landsAt: serverNow + 2 * HOUR };

test('a phone clock two hours off does not move the bee', () => {
  const r = { ...reading, receivedAt: reading.serverNow + 2 * HOUR };
  assert.equal(liveS(r, r.receivedAt + 60_000, line), liveS(reading, reading.serverNow + 60_000, line));
});
test('she never flies past the hour of her landing', () => {
  // Two hours and half a minute at 10 m/s, well before the end of the line: `landsAt` stops her, not the line.
  for (const late of [0, HOUR]) assert.equal(liveS(reading, reading.landsAt + late, line), 172_300);
});
test('she goes on from the minute of her flight, not from the answer', () => {
  assert.equal(liveS(reading, serverNow, line), 100_300); // 36 km/h is 10 m/s
  assert.equal(liveS(reading, serverNow + 60_000, line), 100_900);
});
test('she stops at the end of the line, does not move at rest, and never flies backwards', () => {
  assert.equal(liveS({ ...reading, flight: { ...flight, s: line.length - 50 } }, serverNow, line), line.length);
  for (const phase of ['resting', 'arrived'] as const) assert.equal(liveS({ ...reading, flight: { ...flight, phase } }, serverNow + HOUR, line), 100_000);
  assert.equal(liveS(reading, serverNow - HOUR, line), 100_000); // the phone's clock was set back since the answer
});

const landsAt = serverNow + 2 * HOUR, receivedAt = serverNow - 5 * HOUR; // the phone is five hours late
const state: State = {
  now: serverNow, pseudo: 'Miellette', sister: 1, town: 'lyon', talk: null, lineVersion: 1, pace: 1, tookOffAt: serverNow - 4 * HOUR, flight, speed: 36, weather: CALM, skyKnown: true,
  sunrise: serverNow - 8 * HOUR, sunset: landsAt, outfit: [], halt: null, stops: [], coffee: false, forecast: { landsAt, landsS: 170_000 }, plateau: null, wind48: [],
};
test('between two answers the state only grows older, by the time the phone has measured', () => {
  assert.deepEqual(stateAt(state, receivedAt, receivedAt + HOUR, line), { ...state, now: serverNow + HOUR });
  assert.equal(stateAt(state, receivedAt, receivedAt - HOUR, line).now, serverNow); // the phone's clock was set back
  assert.equal(stateAt({ ...state, pace: 600 }, receivedAt, receivedAt + 1000, line).now, serverNow + 600_000); // a server in a trial
});
const flying: State = { ...state, flight: { ...flight, destination: 170_000, energy: 90 } };
test('landed without the server: at rest where she went, the gauge down by the kilometres, no halt offered yet', () => {
  const there = stateAt(flying, receivedAt, receivedAt + 9 * HOUR, line); // from 100 km, 90 points, to 170 km
  assert.deepEqual([there.flight.phase, there.flight.s, there.flight.t, there.flight.destination, there.flight.free, there.stops], ['resting', 170_000, landsAt, null, false, []]);
  assert.ok(Math.abs(there.flight.energy - 20) < 1e-6 && energyAt(there.flight, landsAt + HOUR) > 29.9);
  assert.equal(there.speed, 0);
});
test('while the server can be asked, she is about to land until it says that she has: the hour that was forecast may move', () => {
  const there = stateAt(flying, receivedAt, receivedAt + 9 * HOUR, line, false);
  assert.deepEqual([there.now, there.speed, there.flight.phase, there.flight.destination, there.flight.s, Math.round(there.flight.energy)], [landsAt - 1, 0, 'flying', 170_000, 170_000, 20]); // she hovers there, and the deck says so
  assert.equal(liveS({ serverNow: there.now, receivedAt: 0, flight: there.flight, speed: there.speed, landsAt }, 0, line), 170_000);
  const later = stateAt({ ...flying, forecast: { landsAt: landsAt + HOUR, landsS: 170_000 } }, receivedAt, receivedAt + landsAt - serverNow, line, false);
  assert.deepEqual([later.flight.phase, later.now], ['flying', landsAt]);
});
test('the air goes on while the page waits for the server, so her wings beat; until then it is that of the hour', () => {
  const air = (later: number) => airAt(flying, receivedAt, receivedAt + later), wait = 9 * HOUR;
  assert.equal(air(HOUR), stateAt(flying, receivedAt, receivedAt + HOUR, line, false).now);
  assert.equal(stateAt(flying, receivedAt, receivedAt + wait + 2000, line, false).now, stateAt(flying, receivedAt, receivedAt + wait, line, false).now);
  assert.equal(air(wait + 2000) - air(wait), 2000);
  assert.equal(airAt({ ...flying, pace: 600 }, receivedAt, receivedAt + 5), receivedAt + 5); // in a trial the clouds would race
});
test('a flight that costs nothing still costs nothing when she lands without the server', () => {
  const there = stateAt({ ...flying, flight: { ...flying.flight, free: true } }, receivedAt, receivedAt + 9 * HOUR, line);
  assert.deepEqual([there.flight.energy, there.flight.free], [90, false]);
});
test('at the end of the line she has arrived, at the hour that was forecast', () => {
  const there = stateAt({ ...flying, flight: { ...flying.flight, s: line.length - 50_000, destination: line.length }, forecast: { landsAt, landsS: line.length } }, receivedAt, receivedAt + 9 * HOUR, line);
  assert.deepEqual([there.speed, there.flight.phase, there.flight.s, there.flight.t, there.flight.destination], [0, 'arrived', line.length, landsAt, null]);
});
