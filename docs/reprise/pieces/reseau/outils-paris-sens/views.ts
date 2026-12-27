import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Frustum, Matrix4, PerspectiveCamera, Sphere, Vector3 } from 'three';
import type { Line } from '/data/Hyperbzz-reseau/moteur/src/build/../../../commun/line.ts';
import { decodeFar, decodeTile, tileKey, type Tile, type TileIndex } from '/data/Hyperbzz-reseau/moteur/src/build/../../../commun/tile.ts';
import { BUDGET } from '/data/Hyperbzz-reseau/moteur/src/build/../budget.ts';
import { follow, frame, origin, poseAt, rebase } from '/data/Hyperbzz-reseau/moteur/src/build/../camera.ts';
import { farIndex, strideAt } from '/data/Hyperbzz-reseau/moteur/src/build/../scene/far.ts';
import { SHADOW } from '/data/Hyperbzz-reseau/moteur/src/build/../scene/sky.ts';
import { wantedTiles } from '/data/Hyperbzz-reseau/moteur/src/build/../stream.ts';
import { Ground, SIDE } from '/data/Hyperbzz-reseau/moteur/src/build/ground.ts';
import { ROW_STEP, rowShapes } from '/data/Hyperbzz-reseau/moteur/src/build/crops.ts';
import { buildTile, detailOf, meshShown, type BuiltTile, type Shape } from '/data/Hyperbzz-reseau/moteur/src/build/index.ts';
import { treeShapes } from '/data/Hyperbzz-reseau/moteur/src/build/trees.ts';

const home = new URL('file:///data/Hyperbzz-reseau/referentiel/'), read = (path: string) => JSON.parse(readFileSync(new URL(path, home), 'utf8'));
const line: Line = read('lignes/paris-sens/ligne.json'), index: TileIndex = read('lignes/paris-sens/carreaux.json');
const tiles = new Map<string, Tile>(), built = new Map<string, BuiltTile>();
const tileOf = (key: string) => tiles.get(key) ?? tiles.set(key, decodeTile(read(`carreaux/${key}.json`))).get(key)!;
const builtOf = (key: string, level: 0 | 1) => built.get(`${key}/${level}`) ?? built.set(`${key}/${level}`, buildTile(tileOf(key), level)).get(`${key}/${level}`)!;


/* ---------- the budget ---------- */

const available = new Set(Object.keys(index.tiles)), far = Object.keys(index.far).map(key => decodeFar(read(`lointain/${key}.json`)));
const shapes = { ...treeShapes(), row: rowShapes() }, triangles = (shape: Shape, detail: 0 | 1) => shapes[shape][detail].getAttribute('position').count / 3;
const BEE = 8100, SKY = 1280 + 7 * 80 * 26 + 1000; // drawn in every view: her body and wings; dome, clouds, pollen

/** What one picture draws from `s`: triangles and draw calls, with the same choices as the scene and the culling of three.js, shadows included. */
function wanted(s: number, width: number, height: number): { triangles: number; calls: number } {
  const pose = poseAt(line, s), camera = new PerspectiveCamera(60, 1, 1, 90_000), frustum = new Frustum(), ball = new Sphere();
  rebase(pose.x, pose.y); frame(camera, width, height); follow(camera, pose, 0); camera.updateMatrixWorld();
  frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const look = camera.getWorldDirection(new Vector3()).setY(0).normalize().multiplyScalar(SHADOW.reach * SHADOW.ahead), focus = new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y).add(look);
  const sum = { triangles: 2 * BEE + SKY, calls: 9 };
  const draw = ([x, y, z, r]: [number, number, number, number], dx: number, dz: number, count: number, casts: boolean) => {
    ball.set(new Vector3(x + dx, y, z + dz), r);
    if (frustum.intersectsSphere(ball)) { sum.triangles += count; sum.calls++; }
    // the shadow map looks down from 69°: a square seen almost from above
    if (casts && Math.max(Math.abs(ball.center.x - focus.x), Math.abs(ball.center.z - focus.z)) < SHADOW.reach * 1.1 + r) { sum.triangles += count; sum.calls++; }
  };
  const tilesThere = wantedTiles(pose.x, pose.y, available), covered = new Set(tilesThere.map(w => w.key));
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
const PHONE = [390, 844] as const, DESKTOP = [1280, 800] as const;
const trianglesWanted = (s: number) => Math.max(...[PHONE, DESKTOP].map(([w, h]) => wanted(s, w, h).triangles));



const SIDE_PHONE = [844, 390] as const, STEP = Number(process.argv[2]);
const seen: Record<string, { km: number; triangles: number; calls: number }[]> = { desktop: [], upright: [], side: [] };
const FROM = Number(process.argv[3] ?? 0), TO = Number(process.argv[4] ?? line.length);
for (let s = FROM; s <= TO; s += STEP) {
  for (const [who, size] of [['desktop', DESKTOP], ['upright', PHONE], ['side', SIDE_PHONE]] as const) seen[who].push({ km: s / 1000, ...wanted(s, ...size) });
  if (built.size > 60) { for (const k of [...built.keys()].slice(0, 20)) built.delete(k); for (const k of [...tiles.keys()].slice(0, 20)) tiles.delete(k); }
}
for (const [who, all] of Object.entries(seen)) {
  const top = all.reduce((a, b) => b.triangles > a.triangles ? b : a), calls = all.reduce((a, b) => b.calls > a.calls ? b : a);
  console.log(who, 'triangles', Math.round(top.triangles), 'at km', top.km, 'over', all.filter(v => v.triangles > BUDGET.triangles).length, 'of', all.length, '| calls', calls.calls, 'at km', calls.km, 'over', all.filter(v => v.calls > BUDGET.drawCalls).length);
}
if (process.argv[5] === 'tiles') { // the heaviest tile, everything at its finest detail
  const weights = [...available].map(key => { const t = buildTile(decodeTile(read(`carreaux/${key}.json`)), 0); return [Math.round(t.meshes.reduce((n, m) => n + m.position.length / 9, 0) + t.instances.reduce((n, i) => n + triangles(i.shape, 0) * (i.matrices.length / 16), 0)), key] as const; }).sort((a, b) => b[0] - a[0]);
  console.log('heaviest tiles', weights.slice(0, 5));
}
console.log('views over, desktop, by 10 km:', Object.entries(seen.desktop.reduce((o, v) => { if (v.triangles > BUDGET.triangles) o[Math.floor(v.km / 10) * 10] = (o[Math.floor(v.km / 10) * 10] ?? 0) + 1; return o; }, {} as Record<number, number>)));
