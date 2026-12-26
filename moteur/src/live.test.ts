import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import type { Flight } from '../../commun/flight.ts';
import { HOUR } from '../../commun/sun.ts';
import { liveS, type Reading } from './live.ts';

const serverNow = Date.parse('2026-06-21T12:00:30Z');
// As `advance` leaves it: the last whole minute, half a minute before the server answered.
const flight: Flight = { phase: 'flying', s: 100_000, t: serverNow - 30_000, stage: 1, wokenAt: serverNow - 4 * HOUR, landing: null, energy: 100 };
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
