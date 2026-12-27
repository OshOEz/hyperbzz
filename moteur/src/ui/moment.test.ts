import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import type { State } from '../../../commun/api.ts';
import type { Flight } from '../../../commun/flight.ts';
import { DAY, HOUR, MINUTE, sunTimes } from '../../../commun/sun.ts';
import { CALM } from '../../../commun/weather.ts';
import { emptyCups, momentAction, nextSunrise, phaseOf, restOf } from './moment.ts';

const { sunrise, sunset } = sunTimes(line.points[0].lon, line.points[0].lat, Date.parse('2026-06-21T12:00Z'));
const at = (now: number, flight: Partial<Flight> = {}): State => ({
  now, pseudo: 'Miellette', sister: 1, lineVersion: 1, pace: 1, tookOffAt: null, speed: 0, weather: CALM, sunrise, sunset, waitsSince: sunrise, lostKm: 0, outfit: [], halt: null, stops: [], coffee: false, plateau: null, wind48: [],
  flight: { phase: 'resting', s: 0, t: now, stage: 1, wokenAt: sunrise - DAY, landing: 'sunset', destination: null, free: false, energy: 100, ...flight },
  forecast: { landsAt: sunset, landsS: 200_000, stagesLeft: 1 },
});

test('the moment button follows the table of the rules, 5.4', () => {
  const day = sunrise + HOUR, night = sunset + HOUR, flying = { phase: 'flying', wokenAt: day, landing: null } as const;
  assert.equal(momentAction(at(day)), 'wake');
  assert.equal(momentAction(at(day, { stage: 0, wokenAt: null, landing: null })), 'wake'); // her first take-off
  assert.equal(momentAction(at(day, flying)), 'vision');
  assert.equal(momentAction(at(day, flying), { glimmer: true }), 'glimmer');
  assert.equal(momentAction(at(night), { sheet: true }), 'sheet');
  assert.equal(momentAction(at(night)), 'sleep');
  assert.equal(momentAction(at(sunrise - HOUR)), 'sleep');
  const plateau = { sister: 1, outAt: null, weather: CALM, elevation: 20 }, there = (now: number, plateau: State['plateau'], sister = 1) => ({ ...at(now, { phase: 'arrived' }), sister, plateau });
  for (const now of [day, night]) {
    assert.equal(momentAction(there(now, plateau), { sheet: true }), 'out');
    assert.equal(momentAction(there(now, { ...plateau, outAt: now })), 'sister');
    assert.equal(momentAction(there(now, null)), 'out'); // the page knows she has arrived before the server says so
    assert.equal(momentAction(there(now, { ...plateau, outAt: now }, 2)), 'sister'); // the one before her came out: the plateau is open for the hive
  }
});
test('a wake-up is offered from sunrise to sunset, both included', () => {
  assert.deepEqual([sunrise - 1, sunrise, sunset, sunset + 1].map(now => momentAction(at(now))), ['sleep', 'wake', 'wake', 'sleep']);
});
test('out of energy she sleeps until the next day, then waits like the others', () => {
  assert.equal(momentAction(at(sunrise + 5 * HOUR, { landing: 'energy', wokenAt: sunrise + HOUR })), 'sleep');
  assert.equal(momentAction(at(sunrise + 5 * HOUR, { landing: 'energy', wokenAt: sunrise - DAY + HOUR })), 'wake');
});
test('the hour of the next sunrise, before and after midnight', () => {
  assert.equal(nextSunrise(line, at(sunrise - HOUR)), sunrise);
  assert.ok(Math.abs(nextSunrise(line, at(sunset + HOUR)) - sunrise - DAY) < 2 * MINUTE);
});
test('an empty cup for each hour of waiting, five at most', () => {
  assert.deepEqual([-HOUR, 0, 59 * MINUTE, 60 * MINUTE, 119 * MINUTE, 5 * HOUR, 9 * HOUR].map(late => emptyCups(sunrise, sunrise + late)), [0, 0, 0, 1, 1, 5, 5]);
});
test('how she rests, and the cups on her table: the first morning is a morning like the others', () => {
  const born = { stage: 0, wokenAt: null, landing: null }, elevenish = sunrise + 5 * HOUR + 5 * MINUTE;
  assert.deepEqual(restOf(at(elevenish, born)), { rest: 'coffee', cups: 5 }); // born in the night
  assert.deepEqual(restOf({ ...at(elevenish, born), waitsSince: elevenish - 2 * HOUR }), { rest: 'coffee', cups: 2 }); // born in daylight, two hours ago
  assert.deepEqual(restOf({ ...at(elevenish, born), waitsSince: elevenish - 5 * MINUTE }), { rest: 'coffee', cups: 0 });
  assert.deepEqual(restOf(at(sunset + HOUR, born)), { rest: 'sleep', cups: 0 });
  assert.deepEqual(restOf(at(elevenish)), { rest: 'coffee', cups: 5 });
  assert.deepEqual(restOf(at(elevenish, { phase: 'flying' })), { rest: undefined, cups: 0 });
  assert.deepEqual(restOf(at(elevenish, { phase: 'arrived' })), { rest: 'arrived', cups: 0 });
  for (const phase of ['resting', 'flying', 'arrived'] as const) assert.equal(phaseOf(restOf(at(elevenish, { phase })).rest), phase);
});
