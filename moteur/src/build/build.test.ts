import assert from 'node:assert/strict';
import test from 'node:test';
import { Vector3 } from 'three';
import { pointAt } from '../../../commun/line.ts';
import { BUDGET } from '../budget.ts';
import { poseAt } from '../camera.ts';
import { farIndex } from '../scene/far.ts';
import { TileStream, wantedTiles, type Wanted } from '../stream.ts';
import { Ground, SIDE } from './ground.ts';
import { available, builtOf, line, pictureCost, tileOf } from './cost.fake.ts';
import { ROW_STEP } from './crops.ts';
import { buildTile, type BuiltTile } from './index.ts';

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

test('level 1 is one mesh, and one more for its water, a small share of the triangles, without rows', () => {
  for (const key of ['939_6308', '938_6309', '935_6310']) {
    const near = builtOf(key, 0), far = builtOf(key, 1);
    assert.deepEqual([far.meshes.map(m => m.layer), far.instances.length], [near.meshes.some(m => m.layer === 'water') && tileOf(key).basins.length ? ['ground', 'water'] : ['ground'], 0]);
    assert.ok(far.meshes[0].position.length < 0.7 * near.meshes.reduce((sum, m) => sum + m.position.length, 0), key);
  }
});

test('from afar a river is as wide as from near', () => {
  const key = '878_6296', wide = (level: 0 | 1) => builtOf(key, level).meshes.filter(m => m.layer === 'water').reduce((sum, { position: p }) => { for (let i = 0; i < p.length; i += 9) sum += Math.abs((p[i + 3] - p[i]) * (p[i + 8] - p[i + 2]) - (p[i + 6] - p[i]) * (p[i + 5] - p[i + 2])) / 2; return sum; }, 0);
  assert.ok(wide(1) > 0.95 * wide(0) && wide(1) <= wide(0), `${wide(1)} m² for ${wide(0)}`); // the streams are missing
});
test('the far relief leaves its place to the tiles, and walls the hole', () => {
  const area = (list: Uint16Array) => { let flat = 0, walls = 0; for (let i = 0; i < list.length; i += 3) list.slice(i, i + 3).every(v => v < 81) ? flat++ : walls++; return [flat, walls]; };
  assert.deepEqual(area(farIndex(8, 1, () => false)), [128, 64]);
  assert.deepEqual(area(farIndex(8, 4, () => false)), [8, 16]);
  assert.deepEqual(area(farIndex(8, 1, (i, j) => i >= 4 && j >= 4)), [96, 64]);
  assert.deepEqual(area(farIndex(8, 4, (i, j) => i >= 4 && j >= 4)), [6, 16]);
});

/* ---------- the budget ---------- */
const START = line.length - 6000, everyHundredMetres = () => Array.from({ length: 61 }, (_, i) => START + i * 100);
/** What the usual view draws from `s`. `held`: the tiles on show, when not those wanted. */
const wanted = (s: number, width: number, height: number, held?: Wanted[]) => { const pose = poseAt(line, s); return pictureCost(pose, [width, height], {}, held ?? wantedTiles(pose.x, pose.y, available)); };
// Phones upright, then on their side, as tall as the bars of the browser leave them, and a desktop.
const VIEWS = [[390, 844], [390, 651], [844, 390], [844, 340], [1280, 800]];
const heaviest = (count: 'triangles' | 'calls') => everyHundredMetres().map(s => Math.max(...VIEWS.map(([w, h]) => wanted(s, w, h)[count])));

test('the heaviest view of the six kilometres stays in budget', () => {
  const views = heaviest('triangles'); // instances count for what they draw
  assert.ok(Math.min(...views) > 0 && Math.max(...views) <= BUDGET.triangles, String(Math.max(...views)));
});
test('and so do its draw calls', () => {
  const views = heaviest('calls');
  assert.ok(Math.max(...views) <= BUDGET.drawCalls, String(Math.max(...views)));
});
test('every view stays in budget at 25 km/h with the tiles really on show, while one level takes the place of another', async () => {
  const PREPARED = 2000; // milliseconds from an order to its tile
  const ordered: { at: number; tile: Wanted }[] = [], stream = new TileStream<Wanted, { wanted: Wanted }>({ order: tile => ordered.push({ at: clock, tile }), raise: tile => ({ wanted: tile }), compile: async () => {}, show() {}, free() {} });
  const most = VIEWS.map(([w, h]) => ({ view: `${w} × ${h}`, triangles: 0, calls: 0 }));
  let clock = 0, full = 0;
  for (let s = START - 200; s < line.length; s += 3.5) {
    const { x, y } = pointAt(line, Math.max(s, START)), before = [...stream.held.values()];
    clock += 500; // 3.5 m at 25 km/h
    while (ordered.length && ordered[0].at + PREPARED <= clock) stream.answer(ordered.shift()!.tile);
    stream.update(wantedTiles(x, y, available), clock);
    await new Promise(done => setImmediate(done));
    if (s < START) continue;
    const held = [...stream.held.values()].map(tile => tile.wanted);
    full = Math.max(full, held.filter(tile => tile.level === 0).length);
    if (Math.round((s - START) / 3.5) % 6 === 0 || before.length !== held.length || before.some((tile, i) => tile.wanted !== held[i])) VIEWS.forEach(([w, h], i) => {
      const { triangles, calls } = wanted(s, w, h, held);
      most[i].triangles = Math.max(most[i].triangles, triangles); most[i].calls = Math.max(most[i].calls, calls);
    });
  }
  assert.equal(full, BUDGET.fullTiles + 1); // an old level leaves after the new one came: the case this test is for
  assert.deepEqual(most.filter(({ triangles, calls }) => !(triangles > 300_000 && triangles <= BUDGET.triangles && calls <= BUDGET.drawCalls)), []);
});

test('a roof carries its own metres: along its ridge and down its slope, as long as the edges of its triangles, and never far from zero', () => {
  let roofs = 0, down = 0;
  for (const { position, uv } of buildTile(tileOf('940_6308'), 0).meshes.filter(m => m.layer === 'building')) for (let i = 0; i < position.length / 3; i += 3) {
    const corner = [i, i + 1, i + 2].map(k => ({ at: new Vector3().fromArray(position, 3 * k), u: uv![2 * k], v: uv![2 * k + 1] }));
    if (Math.max(...corner.map(({ v }) => v)) > -75) continue;
    roofs++;
    corner.forEach(({ at, u, v }, k) => {
      const next = corner[(k + 1) % 3];
      assert.ok(Math.abs(Math.hypot(next.u - u, next.v - v) - at.distanceTo(next.at)) < 0.01, `${at.toArray()}: ${Math.hypot(next.u - u, next.v - v)} m for ${at.distanceTo(next.at)}`);
      assert.ok(Math.max(Math.abs(u), -100 - v) < 200, `${u} ${v}`);
      if (at.y - next.at.y > 0.1) { down++; assert.ok(next.v < v); }
    });
  }
  assert.ok(roofs > 200 && down > 200, `${roofs} triangles of roof`);
});
