import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import type { State } from '../../../commun/api.ts';
import { HOUR, MINUTE } from '../../../commun/sun.ts';
import { waitWords, windRuns } from './bulletin.ts';

const from = Date.parse('2026-06-21T07:00Z'), hours = (...along: number[]) => along.map((v, i) => ({ t: from + i * HOUR, along: v }));

test('the hours that push and those that brake, in runs', () => {
  assert.deepEqual(windRuns(hours(6, 12, 0.6, -3, -9, 0.2, -0.4, 5)), [
    { side: 'push', from, to: from + 3 * HOUR }, { side: 'brake', from: from + 3 * HOUR, to: from + 5 * HOUR },
    { side: 'none', from: from + 5 * HOUR, to: from + 7 * HOUR }, { side: 'push', from: from + 7 * HOUR, to: from + 8 * HOUR },
  ]);
  assert.deepEqual(windRuns([]), []);
});
test('what the wait has cost, since sunrise or since her birth', () => {
  const now = Date.parse('2026-06-21T09:00Z'), sunrise = now - 5 * HOUR, sunset = Date.parse('2026-06-21T19:34Z');
  const said = (stage: number, waitsSince: number) => waitWords(fr, 'fr', line, { now, sunrise, sunset, waitsSince, flight: { phase: 'resting', s: 0, t: now, stage } } as State).replaceAll('\u00a0', ' ');
  assert.equal(said(1, sunrise), 'Le soleil est levé depuis 5 h 00. 125 km de vol perdus.');
  assert.equal(said(0, sunrise), 'Le soleil est levé depuis 5 h 00. 125 km de vol perdus.');
  assert.equal(said(0, now - 2 * HOUR), 'Elle attend depuis 2 h 00. 50 km de vol perdus.');
  assert.equal(said(0, now - 59 * MINUTE), 'Son premier départ. Le soleil se couche à 21 h 34.'); // no reproach for the first hour
});
