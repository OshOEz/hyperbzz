import assert from 'node:assert/strict';
import test from 'node:test';
import { Grid } from '../../../commun/tile.ts';
import { DECORS } from './decor.ts';
import { Ground, Sheet, mulberry32, type Local } from './ground.ts';
import { canopy, treeInstances, treeShapes, type Stand } from './trees.ts';

const flat = new Ground(new Grid(939_000, 6_309_000, 20, 51, new Float32Array(51 * 51).fill(300))), stand = (shape: Stand['shape'], x: number): Stand => ({ shape, x, z: -500.3, height: 9 });

test('each tree says what the season does to it, the same near and far: 0 for an evergreen, a share between for what loses its leaves', () => {
  for (const shape of ['conifer', 'broadleaf', 'fruit'] as const) for (const x of [410, 433.3, 471.7]) {
    const sheet = new Sheet('ground', 1000), [{ data }] = treeInstances(flat, [stand(shape, x)], () => 0.5);
    canopy(flat, { woods: [], hedges: [] } as unknown as Local, [stand(shape, x)], sheet, false);
    const far = new Set(sheet.meshes()[0].color.filter((_, i) => i % 4 === 3));
    assert.equal(far.size, 1);
    assert.ok(Math.abs([...far][0] / 255 - data[3]) < 1 / 255, `${shape}: ${data[3]} near, ${[...far][0] / 255} far`);
    if (shape === 'conifer') assert.equal(data[3], 0); else assert.ok(data[3] > 0.1 && data[3] < 0.9, `${shape}: ${data[3]}`);
  }
});
test('so do the closed woods and the hedges, seen from afar', () => {
  const ring = [[100, -400], [400, -400], [400, -100], [100, -100]], growths = (wood: string | null) => {
    const sheet = new Sheet('ground', 1000), woods = wood ? [{ kind: wood, rings: [ring], height: 12, trees: 2000 }] : [], hedges = wood ? [] : [{ line: ring, height: 6, trees: 0 }];
    canopy(flat, { woods, hedges } as unknown as Local, [], sheet, false);
    return [...sheet.meshes()[0].color.filter((_, i) => i % 4 === 3)].map(v => v / 255);
  };
  assert.ok(growths('Forêt fermée de conifères').every(v => v === 0));
  for (const kind of ['Verger', 'Forêt fermée de feuillus', null]) assert.ok(growths(kind).every(v => v > 0.1 && v < 0.9), String(kind));
  assert.equal(new Set(growths('Forêt fermée mixte').map(v => v === 0)).size, 2);
});
test('around Les Balcons de la Durance a dense group of trees is cut in four, and none of them moves, turns or changes its girth', () => {
  const { x, y, land } = DECORS.find(({ style }) => style === 'durance')!, many = land!.crowd! + 1, trees = Array.from({ length: many }, (_, i): Stand => ({ shape: 'conifer', x: 126 + (i * 37) % 122, z: -(126 + (i * 53) % 122), height: 9 }));
  const grown = (east: number) => treeInstances(new Ground(new Grid(x - 200 + east, y - 200, 20, 51, new Float32Array(51 * 51).fill(300))), trees, mulberry32(7)).filter(({ shape }) => shape === 'conifer');
  const looks = (groups: ReturnType<typeof grown>) => groups.flatMap(({ matrices }) => Array.from({ length: matrices.length / 16 }, (_, k) => matrices.subarray(k * 16, k * 16 + 16).join())).sort();
  const [here, away] = [grown(0), grown(5000)];
  assert.deepEqual([here.length, away.length], [4, 1]);
  assert.deepEqual(looks(here), looks(away));
});
test('around Les Pavillons de Zinc a dense group is cut in four as far as `crowdWithin` says, and is whole further on', () => {
  const { x, y, land } = DECORS.find(({ style }) => style === 'zinc')!, trees = Array.from({ length: land!.crowd! + 1 }, (_, i): Stand => ({ shape: 'conifer', x: 126 + (i * 37) % 122, z: -(126 + (i * 53) % 122), height: 9 }));
  const groups = (east: number) => treeInstances(new Ground(new Grid(x - 187.5 + east, y - 187.5, 20, 51, new Float32Array(51 * 51).fill(300))), trees, mulberry32(7)).filter(({ shape }) => shape === 'conifer').length;
  assert.deepEqual([0, land!.crowdWithin! - 1, land!.crowdWithin! + 1].map(groups), [4, 4, 1]);
});
test('every corner of a crown says where it is in its ball of leaves, near and far, and wood that it has none', () => {
  for (const [name, shapes] of Object.entries(treeShapes())) for (const shape of shapes) {
    const crown = shape.getAttribute('crown'), color = shape.getAttribute('color');
    assert.equal(crown.count, shape.getAttribute('position').count);
    for (let i = 0; i < crown.count; i++) {
      const out = Math.hypot(crown.getX(i), crown.getY(i), crown.getZ(i)), green = color.getY(i) > color.getX(i);
      assert.ok(green ? out > 0.79 && out < 1.21 : out === 0, `${name}: ${out}`); // the jitter of a blob
      assert.ok(crown.getW(i) > 0.3 && crown.getW(i) < 3, `${name}: ${crown.getW(i)}`);
    }
  }
});
