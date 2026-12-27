import assert from 'node:assert/strict';
import test from 'node:test';
import { DAY } from '../../../commun/sun.ts';
import { floorOf } from '../build/crops.ts';
import { VIOLET } from './materials.ts';
import { seasonOf } from './season.ts';

const JAN_1 = Date.UTC(2026, 0, 1), on = (month: number, day: number, elevation = 200) => seasonOf(Date.UTC(2026, month - 1, day), elevation);

test('lavender is violet every day of the year', () => {
  for (let d = 0; d < 365; d++) assert.equal(seasonOf(JAN_1 + d * DAY, 500).lavender, 1);
});
test('the snow and the season know lavender by its colour, and take no other field for it', () => {
  const violet = (code: string) => { const { g, b } = floorOf(code); return b > VIOLET * g; };
  for (const code of ['LAV', 'PRF', 'LAV/002']) assert.ok(violet(code), code);
  for (const code of ['BTH', 'PME', 'TRN', 'SAI', 'OLI', 'JAC', 'PPH']) assert.ok(!violet(code), code);
});
test('leaves: none in January, all of them and green in July, turning in November', () => {
  assert.equal(on(1, 10).leaves, 0);
  assert.deepEqual([on(7, 1).leaves, on(7, 1).green], [1, 1]); // the colours of the tiles are those of July
  const { leaves, green } = on(11, 5);
  assert.ok(leaves > 0.3 && leaves < 0.95 && green < 0.3, `${leaves} ${green}`);
});
test('higher up, spring comes later and autumn sooner', () => {
  assert.ok(on(4, 15, 600).leaves < on(4, 15, 0).leaves);
  assert.ok(on(11, 10, 600).leaves < on(11, 10, 0).leaves);
});
test('the season never jumps, not even at midnight on New Year’s Eve', () => {
  for (const elevation of [0, 500, 4000]) for (let d = 0; d < 730; d++) {
    const a = seasonOf(JAN_1 + d * DAY, elevation), b = seasonOf(JAN_1 + (d + 1) * DAY, elevation);
    for (const key of ['leaves', 'green'] as const) {
      assert.ok(Math.abs(a[key] - b[key]) < 0.06, `${key}, day ${d}, ${elevation} m`);
      assert.ok(a[key] >= 0 && a[key] <= 1);
    }
  }
});
