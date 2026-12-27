import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import type { State } from '../../commun/api.ts';
import type { Flight } from '../../commun/flight.ts';
import { HOUR } from '../../commun/sun.ts';
import { CALM } from '../../commun/weather.ts';
import { liveS, stateAt, type Reading } from './live.ts';

const serverNow = Date.parse('2026-06-21T12:00:30Z');
// As `advance` leaves it: the last whole minute, half a minute before the server answered.
const flight: Flight = { phase: 'flying', s: 100_000, t: serverNow - 30_000, stage: 1, wokenAt: serverNow - 4 * HOUR, landing: null, destination: null, free: false, energy: 100 };
const reading: Reading = { serverNow, receivedAt: serverNow, flight, speed: 36, landsAt: serverNow + 2 * HOUR };

test('a phone clock two hours off does not move the bee', () => {
  const r = { ...reading, receivedAt: reading.serverNow + 2 * HOUR };
  assert.equal(liveS(r, r.receivedAt + 60_000, line), liveS(reading, reading.serverNow + 60_000, line));
});
test('she never flies past sunset', () => {
  // Two hours and half a minute at 10 m/s, well before the end of the line: the sunset stops her, not the line.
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
  now: serverNow, pseudo: 'Miellette', sister: 1, lineVersion: 1, pace: 1, tookOffAt: serverNow - 4 * HOUR, flight, speed: 36, weather: CALM,
  sunrise: serverNow - 8 * HOUR, sunset: landsAt, waitsSince: serverNow - 8 * HOUR, lostKm: 0, outfit: [], halt: null, stops: [], coffee: false, forecast: { landsAt, landsS: 170_000, stagesLeft: 1 }, plateau: null, wind48: [],
};
test('between two answers the state only grows older, by the time the phone has measured', () => {
  assert.deepEqual(stateAt(state, receivedAt, receivedAt + HOUR, line), { ...state, now: serverNow + HOUR });
  assert.equal(stateAt(state, receivedAt, receivedAt - HOUR, line).now, serverNow); // the phone's clock was set back
  assert.equal(stateAt({ ...state, pace: 600 }, receivedAt, receivedAt + 1000, line).now, serverNow + 600_000); // a server in a trial
});
test('at sunset she has landed, without waiting for the server to say so', () => {
  const evening = stateAt(state, receivedAt, receivedAt + 2 * HOUR, line);
  assert.deepEqual([evening.speed, evening.flight], [0, { ...flight, phase: 'resting', s: 170_000, t: landsAt, landing: 'sunset' }]);
  assert.equal(evening.forecast.stagesLeft, 0); // the deck adds the one she will start: still one stage to Valensole
});
test('at the end of the line she has arrived, at the hour that was forecast', () => {
  const there = stateAt({ ...state, forecast: { landsAt, landsS: line.length, stagesLeft: 0 } }, receivedAt, receivedAt + 9 * HOUR, line);
  assert.deepEqual([there.speed, there.flight], [0, { ...flight, phase: 'arrived', s: line.length, t: landsAt }]);
  assert.equal(there.forecast.stagesLeft, 0);
});
