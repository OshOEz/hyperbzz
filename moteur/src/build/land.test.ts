import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ShapeUtils, Vector2 } from 'three';
import { spotAt, tileOf } from '../../../commun/decor.ts';
import { decodeTile, type Point } from '../../../commun/tile.ts';
import { DECORS } from './decor.ts';
import { Ground, SIDE, area, spans, type P } from './ground.ts';
import { landed } from './land.ts';

const sizeOf = ([outer, ...holes]: Point[][]) => area(outer) - holes.reduce((sum, hole) => sum + area(hole), 0);
const drawn = (rings: Point[][]) => { const [outer, ...holes] = rings.map(ring => ring.map(([x, y]) => new Vector2(x, y))), all = [outer, ...holes].flat(); return ShapeUtils.triangulateShape(outer, holes).reduce((sum, [a, b, c]) => sum + Math.abs((all[b].x - all[a].x) * (all[c].y - all[a].y) - (all[c].x - all[a].x) * (all[b].y - all[a].y)) / 2, 0); };

for (const decor of DECORS) if (decor.land) {
  const { z: level, line, crops } = decor.land, tile = decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))), mine = landed(tile), own = line.map(spot => spotAt(decor, spot) as Point);
  const inside = ([x, y]: Point | P, rings: Point[][] = [own]) => spans(rings as P[][], [1, 0], y).some(([a, b]) => x > a + 0.05 && x < b - 0.05);
  const { x, y } = tile.ground, spots: Point[] = [];
  for (let i = 5; i < SIDE; i += 10) for (let k = 5; k < SIDE; k += 10) spots.push([x + i, y + k]);

  test(`${decor.style}: its land is level, and nothing real is left on it`, () => {
    const ground = new Ground(mine.ground), real = mine.crops.slice(0, mine.crops.length - crops.length);
    for (const p of spots.filter(p => inside(p))) {
      assert.ok(Math.abs(ground.height(p[0] - x, y - p[1]) - level) < 1.5, `${p}: ${ground.height(p[0] - x, y - p[1])} m`); // the readings are 5 m apart or more: its edge leans a little
      for (const { rings } of [...real, ...mine.woods, ...mine.buildings]) assert.ok(!inside(p, rings), `${p}`);
    }
    assert.ok(mine.trees.every(({ x, y }) => !inside([x, y])));
    for (const { line } of [...mine.roads, ...mine.hedges]) for (let i = 1; i < line.length; i++) assert.ok(!inside([(line[i - 1][0] + line[i][0]) / 2, (line[i - 1][1] + line[i][1]) / 2]));
  });
  test(`${decor.style}: around its land each field, wood and height is the real one`, () => {
    for (const kind of ['crops', 'woods'] as const) {
      const codes = (list: { rings: Point[][] }[], p: Point) => list.filter(({ rings }) => inside(p, rings)).length;
      for (const p of spots) if (![-2, 0, 2].some(e => [-2, 0, 2].some(n => inside([p[0] + e, p[1] + n])))) assert.equal(codes(kind === 'crops' ? mine.crops.slice(0, mine.crops.length - crops.length) : mine.woods, p) > 0, codes(tile[kind], p) > 0, `${kind} at ${p}`);
      for (const { rings } of mine[kind]) if (!tile[kind].some(one => one.rings === rings)) assert.ok(Math.abs(drawn(rings) - sizeOf(rings)) < 0.02 * sizeOf(rings) + 2, `${kind}: ${drawn(rings)} m² drawn for ${sizeOf(rings)}`);
    }
    assert.ok(mine.ground.z.some((v, i) => v === tile.ground.z[i]));
  });
}
test('a tile away from every village stays as it is', () => {
  const tile = decodeTile(JSON.parse(readFileSync(new URL('../../../referentiel/carreaux/935_6305.json', import.meta.url), 'utf8')));
  assert.equal(landed(tile), tile);
});
