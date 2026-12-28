// Counts what the pictures draw all around the bee, wherever a drag may take the view, against the budget: calculated, nothing is drawn.
//   node outils/budget-tour.mjs [--de 0] [--a 6] [--pas 250] [--recul 9]     from one kilometre to another, a place every so many metres
// --recul: metres from her, as a zoom puts the view; its usual distance when absent.
// For each kilometre and each screen: the worst of the usual view, then the worst of the 48 turned ones, in triangles / draw calls. It fails on nothing: see docs/passation.md.
// shortcut: `drawn` is the count of moteur/src/build/cost.fake.ts for a turned view, settled tiles only; that count can now be imported: keep only the loop below when this file is next changed.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { Box3, Frustum, Matrix4, PerspectiveCamera, Sphere, Vector3 } from 'three';
import { decodeFar, decodeTile, tileKey } from '../commun/tile.ts';
import { BUDGET } from '../moteur/src/budget.ts';
import { ALONG, createOrbit, follow, frame, origin, poseAt, rebase } from '../moteur/src/camera.ts';
import { rowShapes } from '../moteur/src/build/crops.ts';
import { boxOf, buildTile, detailOf, meshShown } from '../moteur/src/build/index.ts';
import { treeShapes } from '../moteur/src/build/trees.ts';
import { farIndex, strideAt } from '../moteur/src/scene/far.ts';
import { DROPS } from '../moteur/src/scene/materials.ts';
import { SHADOW } from '../moteur/src/scene/sky.ts';
import { wantedTiles } from '../moteur/src/stream.ts';

const { values } = parseArgs({ options: { de: { type: 'string', default: '0' }, a: { type: 'string', default: 'Infinity' }, pas: { type: 'string', default: '250' }, recul: { type: 'string' } } });
const SCREENS = { upright: [390, 844], 'on its side': [844, 390], desktop: [1280, 800] };
const TURNS = 12, HIGH = [-9e3, 0, 126, 9e3]; // directions; pixels of a drag upwards: as low as it goes, the usual height, half way up, as high as it goes
const BEE = 8100, SKY = 1280 + 7 * 80 * 26 + 2 * DROPS, KEPT = 60; // drawn in every view; tiles kept in memory

const read = (path) => JSON.parse(readFileSync(new URL(`../referentiel/${path}`, import.meta.url), 'utf8'));
const line = read('lignes/lyon-valensole/ligne.json'), index = read('lignes/lyon-valensole/carreaux.json'), built = new Map();
const builtOf = (key, level) => {
  const name = `${key}/${level}`, tile = built.get(name) ?? buildTile(decodeTile(read(`carreaux/${key}.json`)), level);
  built.delete(name); built.set(name, tile);
  if (built.size > KEPT) built.delete(built.keys().next().value);
  return tile;
};
const available = new Set(Object.keys(index.tiles)), far = Object.keys(index.far).map((key) => decodeFar(read(`lointain/${key}.json`)));
const shapes = { ...treeShapes(), row: rowShapes() }, triangles = (shape, detail) => shapes[shape][detail].getAttribute('position').count / 3;

/** Every view from one place of the line: the usual one first, for each screen. */
function drawn(s) {
  const pose = poseAt(line, s), ball = new Sphere(), box = new Box3(), views = [];
  rebase(pose.x, pose.y);
  const near = wantedTiles(pose.x, pose.y, available), covered = new Set(near.map((w) => w.key));
  const tiles = near.map(({ key, level }) => { const [x, y] = key.split('_').map(Number); return { ...builtOf(key, level), dx: x * 1000 - origin.x, dz: origin.y - y * 1000 }; });
  const relief = far.map(({ x, y, z }) => {
    const away = Math.hypot(Math.max(0, Math.abs(pose.x - x - 8000) - 8000), Math.max(0, Math.abs(pose.y - y - 8000) - 8000)), top = z.reduce((a, b) => Math.max(a, b));
    return [[8000, top / 2, -8000, Math.hypot(8000, 8000, top / 2)], x - origin.x, origin.y - y, farIndex(64, strideAt(away), (i, j) => covered.has(tileKey(Math.floor((x + i * 250) / 1000), Math.floor((y + (63 - j) * 250) / 1000)))).length / 3, false];
  });
  for (const [screen, [width, height]] of Object.entries(SCREENS)) for (let turn = -1; turn < TURNS * HIGH.length; turn++) {
    const camera = new PerspectiveCamera(60, 1, 1, 90_000), orbit = createOrbit(camera, true), frustum = new Frustum();
    if (turn >= 0) { orbit.drag((turn % TURNS) * 2 * Math.PI / TURNS / 0.0065, HIGH[Math.floor(turn / TURNS)]); delete camera.userData.aim; }
    frame(camera, width, height);
    if (values.recul) { orbit.zoom(Number(values.recul) / 5.2); delete camera.userData.back; }
    follow(camera, pose, 0, ALONG, undefined, orbit.aim, orbit.back); camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const look = camera.getWorldDirection(new Vector3()).setY(0).normalize().multiplyScalar(SHADOW.reach * SHADOW.ahead), focus = new Vector3(pose.x - origin.x, pose.z, origin.y - pose.y).add(look);
    const sum = { screen, turned: turn >= 0, triangles: 2 * BEE + SKY, calls: 10 };
    const draw = ([x, y, z, r], dx, dz, count, casts) => {
      ball.set(new Vector3(x + dx, y, z + dz), r);
      if (frustum.intersectsSphere(ball)) { sum.triangles += count; sum.calls++; }
      if (casts && Math.max(Math.abs(ball.center.x - focus.x), Math.abs(ball.center.z - focus.z)) < SHADOW.reach * 1.1 + r) { sum.triangles += count; sum.calls++; } // the shadow map, a square seen almost from above
    };
    for (const { meshes, instances, dx, dz } of tiles) {
      const eye = { x: camera.position.x - dx, y: camera.position.y, z: camera.position.z - dz };
      for (const m of meshes) if (meshShown(m, eye) && (m.layer === 'building' || frustum.intersectsBox(boxOf(m, new Vector3(dx, 0, dz), box)))) draw(m.sphere, dx, dz, m.position.length / 9, m.layer === 'building');
      for (const i of instances) { const detail = detailOf(i, eye); if (detail >= 0) draw(i.sphere, dx, dz, triangles(i.shape, detail) * (i.matrices.length / 16), i.shape !== 'row'); }
    }
    for (const part of relief) draw(...part);
    views.push(sum);
  }
  return views;
}

const step = Number(values.pas), from = Number(values.de) * 1000, to = Math.min(line.length, Number(values.a) * 1000), all = [];
if (!(from < to && step > 0)) throw new Error('--de comes before --a, on the line, and --pas is in metres');
const over = (view) => view.triangles > BUDGET.triangles || view.calls > BUDGET.drawCalls, worst = (views, what) => views.reduce((top, view) => (view[what] > top[what] ? view : top));
const perScreen = (views, tell) => Object.keys(SCREENS).map((screen) => { const mine = views.filter((view) => view.screen === screen); return tell(mine.filter((view) => !view.turned), mine.filter((view) => view.turned), screen); });
console.log(`kilometre: ${perScreen([], (usual, turned, screen) => `${screen}, usual → turned`).join(' | ')}`);
for (let km = Math.floor(from / 1000); km * 1000 < to; km++) {
  const here = [];
  for (let s = Math.max(from, km * 1000); s < Math.min(to, (km + 1) * 1000); s += step) here.push(...drawn(s).map((view) => ({ ...view, km: s / 1000 })));
  const tell = (views) => `${Math.round(worst(views, 'triangles').triangles / 1000)} k / ${worst(views, 'calls').calls}`;
  console.log(`${km}: ${perScreen(here, (usual, turned) => `${tell(usual)} → ${tell(turned)}`).join(' | ')}`);
  all.push(...here);
}
perScreen(all, (usual, turned, screen) => {
  const tell = (views) => { const heavy = worst(views, 'triangles'), many = worst(views, 'calls'); return `${views.filter(over).length} of ${views.length} views over, at most ${heavy.triangles} triangles (km ${heavy.km}) and ${many.calls} calls (km ${many.km})`; };
  const places = (views) => new Set(views.filter(over).map((view) => view.km));
  console.log(`${screen}. Usual: ${tell(usual)}. Turned: ${tell(turned)}. Places over in some turned view: ${places(turned).size}, in the usual one: ${places(usual).size}, of ${usual.length}.`);
});
