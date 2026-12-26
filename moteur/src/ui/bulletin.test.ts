import assert from 'node:assert/strict';
import test from 'node:test';
import { HOUR } from '../../../commun/sun.ts';
import { windRuns } from './bulletin.ts';

const from = Date.parse('2026-06-21T07:00Z'), hours = (...along: number[]) => along.map((v, i) => ({ t: from + i * HOUR, along: v }));

test('the hours that push and those that brake, in runs', () => {
  assert.deepEqual(windRuns(hours(6, 12, 0.6, -3, -9, 0.2, -0.4, 5)), [
    { side: 'push', from, to: from + 3 * HOUR }, { side: 'brake', from: from + 3 * HOUR, to: from + 5 * HOUR },
    { side: 'none', from: from + 5 * HOUR, to: from + 7 * HOUR }, { side: 'push', from: from + 7 * HOUR, to: from + 8 * HOUR },
  ]);
  assert.deepEqual(windRuns([]), []);
});
