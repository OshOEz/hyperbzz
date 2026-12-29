import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { journeyOf, type Route } from '../../../commun/journey.ts';
import { partsOf, type Village } from '../../../commun/line.ts';
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { BLOCKED } from './blocked.ts';
import { CLEARED } from './cleared.ts';
import { FLOWN, airAtRest, cleared, stretches } from './room.fake.ts';
import { clearAt } from './station.ts';

/** Every 500 m, and never on a multiple of 5 m, where the stretches were looked for. */
const HALTS = Array.from({ length: Math.floor(line.length / 500) }, (_, i) => i * 500 + 1 + (i * 7) % 4), touches = (places: number[]) => places.map(s => ({ s, ...airAtRest(line, s) })).filter(({ floor, view }) => Math.min(floor, view) < 0);

test('at rest neither the inn nor the view, turned and zoomed, touches a roof or a tree, wherever an inn hangs', () => {
  assert.ok(touches(HALTS).length > 10); // where she halts for good, some would
  assert.deepEqual(touches([...(villages as Village[]).filter(({ kind }) => kind === 'air').map(({ s }) => s), ...HALTS.map(s => clearAt(line, s))]), []);
});
test('the tables are those of the lines, their tiles and the inn as they are: outils/auberges.mjs writes them', () => { assert.deepEqual(BLOCKED, Object.fromEntries(FLOWN.map(({ views }) => [views.line.id, stretches(views.line)]))); assert.deepEqual(CLEARED, cleared()); });
test('the station of a village stays where it is; that of an inn of fortune stands behind where she halts, never far', () => {
  for (const { s } of villages.slice(0, -1)) assert.equal(clearAt(line, s), s);
  for (let s = 0; s < line.length; s += 7) assert.ok(clearAt(line, s) <= s && s - clearAt(line, s) <= 280, `${s}: ${clearAt(line, s)}`); // the tube takes her back over 300 m at most
});
test('on a journey each table counts along its own line, on both sides of the join', () => {
  const routes = JSON.parse(readFileSync(new URL('../../../referentiel/trajets.json', import.meta.url), 'utf8')) as Route[], route = routes.find(({ id }) => id === 'saint-etienne')!, { line: joined } = journeyOf(route, route.parts.map(({ line }) => FLOWN.find(({ views }) => views.line.id === line)!).map(({ views, villages }) => ({ line: views.line, places: [{ s: 0, at: 0, kind: 'commune', name: 'a' }], spots: [], villages })));
  const [, second] = partsOf(joined), [mine] = BLOCKED['saint-etienne-vienne'], hers = BLOCKED['lyon-valensole'].find(([from]) => from > second.from)!;
  assert.equal(clearAt(joined, mine[1] - 1), mine[0]);
  assert.equal(clearAt(joined, hers[1] - 1 - second.from + second.s), hers[0] - second.from + second.s);
});
