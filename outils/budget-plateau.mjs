// Counts what the free flight over the plateau draws, against the budget of a picture: node outils/budget-plateau.mjs (a few minutes).
// Three minutes of flight over the densest houses, one view a second, then 1,600 views all over the plateau; each on a phone and on a desktop.
// Calculated, nothing is drawn. It fails on nothing: the plateau goes over in places, see docs/passation.md.
// shortcut: `wanted` is the count of moteur/src/build/cost.fake.ts for another view; when one changes, change the other.
import { readFileSync } from 'node:fs';
import { Box3, Frustum, Matrix4, PerspectiveCamera, Sphere, Vector3 } from 'three';
import { decodeFar, decodeTile, tileKey } from '../commun/tile.ts';
import { BUDGET } from '../moteur/src/budget.ts';
import { FREELY, follow, frame, origin, rebase } from '../moteur/src/camera.ts';
import { farIndex, strideAt } from '../moteur/src/scene/far.ts';
import { DROPS } from '../moteur/src/scene/materials.ts';
import { SHADOW } from '../moteur/src/scene/sky.ts';
import { wantedTiles } from '../moteur/src/stream.ts';
import { rowShapes } from '../moteur/src/build/crops.ts';
import { boxOf, buildTile, buildTop, detailOf, meshShown } from '../moteur/src/build/index.ts';
import { treeShapes } from '../moteur/src/build/trees.ts';
import { joinTops } from '../moteur/src/build/top.ts';
import { startOf } from '../moteur/src/free/free.ts';
import { pilot, poseOf } from '../moteur/src/free/pilot.ts';

const home = new URL('../referentiel/', import.meta.url), read = (path) => JSON.parse(readFileSync(new URL(path, home), 'utf8'));
const index = read('lignes/lyon-valensole/carreaux.json');
const tiles = new Map(), built = new Map();
const tileOf = (key) => tiles.get(key) ?? tiles.set(key, decodeTile(read(`carreaux/${key}.json`))).get(key);
const builtOf = (key, level) => built.get(`${key}/${level}`) ?? built.set(`${key}/${level}`, buildTile(tileOf(key), level)).get(`${key}/${level}`);
const available = new Set(Object.keys(index.tiles)), far = Object.keys(index.far).map(key => decodeFar(read(`lointain/${key}.json`)));
const shapes = { ...treeShapes(), row: rowShapes() }, triangles = (shape, detail) => shapes[shape][detail].getAttribute('position').count / 3;
const LIFT = 0.09; // FREE_LIFT of moteur/src/scene/scene.ts
const BEE = 8100, SKY = 1280 + 7 * 80 * 26 + 2 * DROPS; // drawn in every view: her body and wings; dome, clouds, sleet

/** What one picture draws from `pose`: triangles and draw calls, with the same choices as the scene and the culling of three.js, shadows included. */
function wanted(pose, width, height) {
  const camera = new PerspectiveCamera(60, 1, 1, 90_000), frustum = new Frustum(), ball = new Sphere(), box = new Box3();
  rebase(pose.x, pose.y); frame(camera, width, height); follow(camera, pose, 0, FREELY, ({ x, y, z }) => top.height(x + origin.x, origin.y - z) + 1 - y || 0); camera.setViewOffset(width, height, 0, LIFT * height, width, height); camera.updateMatrixWorld();
  frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
  const look = camera.getWorldDirection(new Vector3()).setY(0).normalize().multiplyScalar(SHADOW.reach * SHADOW.ahead), focus = new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y).add(look);
  const sum = { triangles: 2 * BEE + SKY, calls: 10 };
  const draw = ([x, y, z, r], dx, dz, count, casts) => {
    ball.set(new Vector3(x + dx, y, z + dz), r);
    if (frustum.intersectsSphere(ball)) { sum.triangles += count; sum.calls++; }
    // the shadow map looks down from 69°: a square seen almost from above
    if (casts && Math.max(Math.abs(ball.center.x - focus.x), Math.abs(ball.center.z - focus.z)) < SHADOW.reach * 1.1 + r) { sum.triangles += count; sum.calls++; }
  };
  const tilesThere = wantedTiles(pose.x, pose.y, available), covered = new Set(tilesThere.map(w => w.key));
  for (const { key, level } of tilesThere) {
    const tile = builtOf(key, level), [kx, ky] = key.split('_').map(Number), dx = kx * 1000 - origin.x, dz = origin.y - ky * 1000, eye = { x: camera.position.x - dx, y: camera.position.y, z: camera.position.z - dz };
    for (const m of tile.meshes) if (meshShown(m, eye) && (m.layer === 'building' || frustum.intersectsBox(boxOf(m, new Vector3(dx, 0, dz), box)))) draw(m.sphere, dx, dz, m.position.length / 9, m.layer === 'building');
    for (const i of tile.instances) { const detail = detailOf(i, eye); if (detail >= 0) draw(i.sphere, dx, dz, triangles(i.shape, detail) * (i.matrices.length / 16), i.shape !== 'row'); }
  }
  for (const { x, y, z } of far) {
    const away = Math.hypot(Math.max(0, Math.abs(pose.x - x - 8000) - 8000), Math.max(0, Math.abs(pose.y - y - 8000) - 8000)), top = z.reduce((a, b) => Math.max(a, b));
    draw([8000, top / 2, -8000, Math.hypot(8000, 8000, top / 2)], x - origin.x, origin.y - y, farIndex(64, strideAt(away), (i, j) => covered.has(tileKey(Math.floor((x + i * 250) / 1000), Math.floor((y + (63 - j) * 250) / 1000)))).length / 3, false);
  }
  return sum;
}

const plateau = read('lignes/lyon-valensole/plateau.json'), west = plateau.x - 2500, south = plateau.y - 2500, keys = [];
for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) keys.push(tileKey(west / 1000 + i, south / 1000 + j));
const top = joinTops(west, south, 5000, 5000, keys.map(k => buildTop(tileOf(k))));

// The densest 200 m of houses.
const cells = new Map();
for (const k of keys) for (const b of tileOf(k).buildings) { const [x, y] = b.rings[0][0], c = `${Math.floor(x / 200)}_${Math.floor(y / 200)}`; cells.set(c, (cells.get(c) ?? 0) + 1); }
const [[best, houses]] = [...cells].sort((a, b) => b[1] - a[1]), [cx, cy] = best.split('_').map(v => Number(v) * 200 + 100);
console.log('village', cx, cy, houses, 'buildings in 200 m; start', plateau.start);
const below = { floor: (x, z) => top.height(plateau.x + x, plateau.y - z), w: 5000, d: 5000, speed: 9 };
let s = startOf(plateau); s = { ...s, x: cx - plateau.x, z: plateau.y - cy, y: top.height(cx, cy) + 5 };
let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
let goal = { x: s.x, y: s.y, z: s.z }; const views = [];
for (let i = 0; i < 180 * 60; i++) {
  if (i % 600 === 0) { const x = cx - plateau.x + (rnd() - 0.5) * 300, z = plateau.y - cy + (rnd() - 0.5) * 300; goal = { x, z, y: below.floor(x, z) + 3 + rnd() * 30 }; }
  s = pilot(s, { goal }, 1 / 60, below);
  if (i % 60 === 0) { const pose = poseOf(s, plateau); for (const [name, w, h] of [['phone', 390, 844], ['desktop', 1280, 800]]) views.push({ name, ...wanted(pose, w, h), at: [Math.round(pose.x), Math.round(pose.y), Math.round(pose.heading)] }); }
}

// All over the plateau: a grid every 250 m, 8 m above what stands there, four headings.
const all = [];
for (let x = -2375; x < 2500; x += 250) for (let z = -2375; z < 2500; z += 250) for (let h = 0; h < 4; h++) { const pose = { x: plateau.x + x, y: plateau.y - z, z: below.floor(x, z) + 8, heading: h * 90, pitch: 0, bank: 0 }; for (const [name, w, hh] of [['phone', 390, 844], ['desktop', 1280, 800]]) all.push({ name, at: [pose.x, pose.y, h * 90], ...wanted(pose, w, hh) }); }

for (const [title, list] of [['village', views], ['whole plateau', all]]) for (const screen of ['phone', 'desktop']) {
  const mine = list.filter(v => v.name === screen), count = (what, limit) => { const n = mine.map(v => v[what]).sort((a, b) => a - b); return `${what} median ${n[n.length >> 1]}, max ${n.at(-1)}, over ${n.filter(v => v > limit).length}`; };
  const { at } = mine.reduce((a, b) => (b.triangles > a.triangles ? b : a));
  console.log(`${title}, ${screen}, ${mine.length} views: ${count('triangles', BUDGET.triangles)}; ${count('calls', BUDGET.drawCalls)}; heaviest at ${at}`);
}
