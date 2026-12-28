import assert from 'node:assert/strict';
import test from 'node:test';
import { addTallies, badgesOf, tallyOf, type Counts } from './badges.ts';
import type { Sample } from './flight.ts';
import type { Line } from './line.ts';
import { CALM, type Weather } from './weather.ts';

// A straight test line between Lyon and Valensole.
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const sample = (hour: string, s: number, weather: Partial<Weather> = {}): Sample => ({ t: Date.parse(`2026-06-21T${hour}Z`), s, speed: 25, weather: { ...CALM, ...weather } });
const behind = { windSpeed: 30, windFrom: 337 }, ahead = { windSpeed: 40, windFrom: 157 };
const samples = [sample('02:00', 0, behind), sample('03:00', 25_000, { precipitation: 1 }), sample('04:00', 50_000, { precipitation: 0.1, ...ahead }), sample('05:00', 75_000)];

test('a stage by night under the rain, with the wind in her back', () => {
  // 21 June 2026, near Lyon, 25 km between two samples: 02:00 and 03:00 UTC by night, 04:00 and 05:00 by day; rain on the second and the third
  assert.deepEqual(tallyOf(line, samples), { hours: 3, night: 50, rain: 2, tailwind: 30 });
  assert.deepEqual(tallyOf(line, samples.slice(0, 1)), { hours: 0, night: 0, rain: 0, tailwind: 0 });
  assert.deepEqual(tallyOf(line, []), { hours: 0, night: 0, rain: 0, tailwind: 0 });
  assert.deepEqual(addTallies([tallyOf(line, samples), tallyOf(line, samples)]), { hours: 6, night: 100, rain: 4, tailwind: 30 }); // two breezes are not a storm
  // caught up late, the samples are uneven: hours and kilometres are theirs; a wind against her is no tailwind
  assert.deepEqual(tallyOf(line, [sample('01:00', 0, { ...ahead, precipitation: 1 }), sample('01:30', 10_000), sample('03:30', 70_000)]), { hours: 2.5, night: 70, rain: 0.5, tailwind: 0 });
});

const NONE: Counts = { gatherer: 0, digger: 0, chatter: 0, regular: 0, nightowl: 0, soaked: 0, windswept: 0, tour: 0 };
test('the ranks: at the step, and « all » is what the game has today', () => {
  const of = (counts: Partial<Counts>, id: string) => badgesOf({ ...NONE, ...counts }, { gatherer: 35, tour: 12 }).find(x => x.id === id)!;
  assert.deepEqual([of({}, 'digger'), of({ digger: 10 }, 'digger'), of({ digger: 50 }, 'digger')].map(x => [x.rank, x.next]), [[0, 10], [1, 25], [3, null]]);
  assert.deepEqual([of({ gatherer: 34 }, 'gatherer').next, of({ gatherer: 35 }, 'gatherer').rank, of({ tour: 12 }, 'tour').rank], [35, 3, 3]);
  const few = (gatherer: number) => badgesOf({ ...NONE, gatherer }, { gatherer: 7, tour: 2 })[0];
  assert.deepEqual([few(1), few(5), few(7)].map(x => [x.rank, x.next]), [[0, 5], [1, 7], [3, null]]); // a game that has seven towns only
});
