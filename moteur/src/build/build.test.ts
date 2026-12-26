import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { decodeTile, type Tile } from '../../../commun/tile.ts';
import { Ground, SIDE } from './ground.ts';
import { ROW_STEP } from './crops.ts';
import { buildTile, type BuiltTile } from './index.ts';

const home = new URL('../../../referentiel/', import.meta.url), read = (path: string) => JSON.parse(readFileSync(new URL(path, home), 'utf8'));
const tiles = new Map<string, Tile>(), built = new Map<string, BuiltTile>();
const tileOf = (key: string) => tiles.get(key) ?? tiles.set(key, decodeTile(read(`carreaux/${key}.json`))).get(key)!;
const builtOf = (key: string, level: 0 | 1) => built.get(`${key}/${level}`) ?? built.set(`${key}/${level}`, buildTile(tileOf(key), level)).get(`${key}/${level}`)!;
const tile = tileOf('939_6309');

test('same tile, same scene', () => assert.deepEqual(buildTile(tile, 0), buildTile(tile, 0)));

test('the ground is the relief of the tile, with its two triangles per cell', () => {
  const ground = new Ground(tile.ground), corners = buildTile(tile, 0).meshes.filter(m => m.layer === 'ground' && m.from === 0).flatMap(m => [...m.position]);
  let above = 0;
  for (let i = 0; i < corners.length; i += 9) {
    const [x, y, z] = [0, 1, 2].map(k => (corners[i + k] + corners[i + 3 + k] + corners[i + 6 + k]) / 3), gap = ground.height(x, z) - y;
    assert.ok(gap > -0.02, `${x} ${z}: the ground is ${-gap} m too high`); // skirts hang below
    if (gap < 0.02) above++;
  }
  assert.equal(above, 2 * (SIDE / tile.ground.step) ** 2);
});

/** Sideways distance between the rows that reach the shared edge from the west, and the nearest ones that leave it to the east: the worst one. */
function rowGapAcross(west: BuiltTile, east: BuiltTile): number {
  const ends = (b: BuiltTile, edge: number) => b.instances.filter(i => i.shape === 'row').flatMap(({ matrices: m }) => {
    const out: { x: number; z: number; ux: number; uz: number }[] = [];
    for (let k = 0; k < m.length; k += 16) {
      const long = Math.hypot(m[k], m[k + 2]), side = Math.abs(m[k + 12] - edge) < Math.abs(m[k]) / 2 + 0.05 ? 1 : 0, [ux, uz] = [m[k] / long, m[k + 2] / long];
      if (side && Math.abs(ux) > 0.3) { const reach = (edge - m[k + 12]) / ux; out.push({ x: 0, z: m[k + 14] + uz * reach, ux, uz }); }
    }
    return out;
  });
  const a = ends(west, SIDE), b = ends(east, 0), gaps: number[] = [];
  for (const p of a) {
    const near = b.filter(q => Math.abs(q.z - p.z) < ROW_STEP && Math.abs(q.ux * p.uz - q.uz * p.ux) < 1e-3); // the same field: the same axis
    if (near.length) gaps.push(Math.min(...near.map(q => Math.abs(q.z - p.z) * Math.abs(p.ux))));
  }
  assert.ok(gaps.length > 20, `only ${gaps.length} rows cross this edge`);
  return Math.max(...gaps);
}
test('rows line up across an edge', () => assert.ok(rowGapAcross(builtOf('938_6309', 0), builtOf('939_6309', 0)) < 0.05));

test('objects stand on the ground at both steps of the relief', () => {
  for (const key of ['939_6308', '935_6310']) {
    const ground = new Ground(tileOf(key).ground);
    for (const { shape, matrices: m } of builtOf(key, 0).instances) for (let k = 0; k < m.length; k += 160) {
      assert.ok(Math.abs(m[k + 13] - ground.height(m[k + 12], m[k + 14])) < 0.15, `${key} ${shape}`);
    }
  }
});

test('level 1 is one mesh, a small share of the triangles, without rows', () => {
  for (const key of ['939_6308', '938_6309', '935_6310']) {
    const near = builtOf(key, 0), far = builtOf(key, 1);
    assert.deepEqual([far.meshes.length, far.instances.length], [1, 0]);
    assert.ok(far.meshes[0].position.length < 0.7 * near.meshes.reduce((sum, m) => sum + m.position.length, 0), key);
  }
});
