import assert from 'node:assert/strict';
import test from 'node:test';
import type { Village } from '../../../commun/line.ts';
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { BLOCKED } from './blocked.ts';
import { CLEARED } from './cleared.ts';
import { airAtRest, cleared, stretches } from './room.fake.ts';
import { clearAt } from './station.ts';

/** Every 500 m, and never on a multiple of 5 m, where the stretches were looked for. */
const HALTS = Array.from({ length: Math.floor(line.length / 500) }, (_, i) => i * 500 + 1 + (i * 7) % 4), touches = (places: number[]) => places.map(s => ({ s, ...airAtRest(s) })).filter(({ floor, view }) => Math.min(floor, view) < 0);

test('at rest neither the inn nor the view, turned and zoomed, touches a roof or a tree, wherever an inn hangs', () => {
  assert.ok(touches(HALTS).length > 10); // where she halts for good, some would
  assert.deepEqual(touches([...(villages as Village[]).filter(({ kind }) => kind === 'air').map(({ s }) => s), ...HALTS.map(clearAt)]), []);
});
test('the tables are those of the line, its tiles and the inn as they are: outils/auberges.mjs writes them', () => { assert.deepEqual(BLOCKED, stretches()); assert.deepEqual(CLEARED, cleared()); });
test('the station of a village stays where it is; that of an inn of fortune stands behind where she halts, never far', () => {
  for (const { s } of villages.slice(0, -1)) assert.equal(clearAt(s), s);
  for (let s = 0; s < line.length; s += 7) assert.ok(clearAt(s) <= s && s - clearAt(s) <= 280, `${s}: ${clearAt(s)}`); // the tube takes her back over 300 m at most
});
