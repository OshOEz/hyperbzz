import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { Frustum, Matrix4, PerspectiveCamera, Sphere, Vector3 } from 'three';
import { pointAt, type Line } from '../../../commun/line.ts';
import { decodeFar, decodeTile, tileKey, type Tile, type TileIndex } from '../../../commun/tile.ts';
import { BUDGET } from '../budget.ts';
import { follow, frame, origin, poseAt, rebase } from '../camera.ts';
import { farIndex, strideAt } from '../scene/far.ts';
import { DROPS } from '../scene/materials.ts';
import { SHADOW } from '../scene/sky.ts';
import { TileStream, wantedTiles, type Wanted } from '../stream.ts';
import { Ground, SIDE } from './ground.ts';
import { ROW_STEP, rowShapes } from './crops.ts';
import { buildTile, detailOf, meshShown, type BuiltTile, type Shape } from './index.ts';
import { treeShapes } from './trees.ts';

const home = new URL('../../../referentiel/', import.meta.url), read = (path: string) => JSON.parse(readFileSync(new URL(path, home), 'utf8'));
const line: Line = read('lignes/lyon-valensole/ligne.json'), index: TileIndex = read('lignes/lyon-valensole/carreaux.json');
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

test('the far relief leaves its place to the tiles, and walls the hole', () => {
  const area = (list: Uint16Array) => { let flat = 0, walls = 0; for (let i = 0; i < list.length; i += 3) list.slice(i, i + 3).every(v => v < 81) ? flat++ : walls++; return [flat, walls]; };
  assert.deepEqual(area(farIndex(8, 1, () => false)), [128, 64]);
  assert.deepEqual(area(farIndex(8, 4, () => false)), [8, 16]);
  assert.deepEqual(area(farIndex(8, 1, (i, j) => i >= 4 && j >= 4)), [96, 64]);
  assert.deepEqual(area(farIndex(8, 4, (i, j) => i >= 4 && j >= 4)), [6, 16]);
});

/* ---------- the budget ---------- */
const START = line.length - 6000, everyHundredMetres = () => Array.from({ length: 61 }, (_, i) => START + i * 100);
const available = new Set(Object.keys(index.tiles)), far = Object.keys(index.far).map(key => decodeFar(read(`lointain/${key}.json`)));
const shapes = { ...treeShapes(), row: rowShapes() }, triangles = (shape: Shape, detail: 0 | 1) => shapes[shape][detail].getAttribute('position').count / 3;
const BEE = 8100, SKY = 1280 + 7 * 80 * 26 + 2 * DROPS; // drawn in every view: her body and wings; dome, clouds, and sleet, which is heavier than the pollen it takes the place of

/** What one picture draws from `s`: triangles and draw calls, with the same choices as the scene and the culling of three.js, shadows included. `held`: the tiles on show, when not those wanted. */
function wanted(s: number, width: number, height: number, held?: Wanted[]): { triangles: number; calls: number } {
  const pose = poseAt(line, s), camera = new PerspectiveCamera(60, 1, 1, 90_000), frustum = new Frustum(), ball = new Sphere();
  rebase(pose.x, pose.y); frame(camera, width, height); follow(camera, pose, 0); camera.updateMatrixWorld();
  frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const look = camera.getWorldDirection(new Vector3()).setY(0).normalize().multiplyScalar(SHADOW.reach * SHADOW.ahead), focus = new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y).add(look);
  const sum = { triangles: 2 * BEE + SKY, calls: 10 };
  const draw = ([x, y, z, r]: [number, number, number, number], dx: number, dz: number, count: number, casts: boolean) => {
    ball.set(new Vector3(x + dx, y, z + dz), r);
    if (frustum.intersectsSphere(ball)) { sum.triangles += count; sum.calls++; }
    // the shadow map looks down from 69°: a square seen almost from above
    if (casts && Math.max(Math.abs(ball.center.x - focus.x), Math.abs(ball.center.z - focus.z)) < SHADOW.reach * 1.1 + r) { sum.triangles += count; sum.calls++; }
  };
  const tilesThere = held ?? wantedTiles(pose.x, pose.y, available), covered = new Set(tilesThere.map(w => w.key));
  for (const { key, level } of tilesThere) {
    const tile = builtOf(key, level), [kx, ky] = key.split('_').map(Number), dx = kx * 1000 - origin.x, dz = origin.y - ky * 1000, eye = { x: camera.position.x - dx, y: camera.position.y, z: camera.position.z - dz };
    for (const m of tile.meshes) if (meshShown(m, eye)) draw(m.sphere, dx, dz, m.position.length / 9, m.layer === 'building');
    for (const i of tile.instances) { const detail = detailOf(i, eye); if (detail >= 0) draw(i.sphere, dx, dz, triangles(i.shape, detail as 0 | 1) * (i.matrices.length / 16), i.shape !== 'row'); }
  }
  for (const { x, y, z } of far) {
    const away = Math.hypot(Math.max(0, Math.abs(pose.x - x - 8000) - 8000), Math.max(0, Math.abs(pose.y - y - 8000) - 8000)), top = z.reduce((a, b) => Math.max(a, b));
    draw([8000, top / 2, -8000, Math.hypot(8000, 8000, top / 2)], x - origin.x, origin.y - y, farIndex(64, strideAt(away), (i, j) => covered.has(tileKey(Math.floor((x + i * 250) / 1000), Math.floor((y + (63 - j) * 250) / 1000)))).length / 3, false);
  }
  return sum;
}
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
