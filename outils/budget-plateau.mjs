// Counts what the free flight over the plateau draws, against the budget of a picture: node outils/budget-plateau.mjs (a few minutes).
// Three minutes of flight over the densest houses, one view a second, then 1,600 views all over the plateau; each on a phone and on a desktop.
// Calculated, nothing is drawn, at the heaviest hour, in the rain and with a whole outfit: there is no tube, terrace or object there. Fails when a view goes over.
// The count is that of the line, for another view: moteur/src/build/views.ts.
import { readFileSync } from 'node:fs';
import { tileKey } from '../commun/tile.ts';
import { BUDGET } from '../moteur/src/budget.ts';
import { FREELY, origin } from '../moteur/src/camera.ts';
import { buildTop } from '../moteur/src/build/index.ts';
import { joinTops } from '../moteur/src/build/top.ts';
import { OUTFIT, ZOOMS, openViews, overBudget, placed } from '../moteur/src/build/views.ts';
import { startOf } from '../moteur/src/free/free.ts';
import { pilot, poseOf } from '../moteur/src/free/pilot.ts';

const { tileOf, drawnFrom } = openViews('lyon-valensole');
const LIFT = 0.09; // FREE_LIFT of moteur/src/scene/scene.ts
/** The heaviest view, from as near and as far as a zoom goes. */
const wanted = (pose, width, height) => { const all = ZOOMS.map((by) => drawnFrom(pose, [width, height], { extras: OUTFIT, aim: (camera) => {
  placed(pose, undefined, by, FREELY, ({ x, y, z }) => top.height(x + origin.x, origin.y - z) + 1 - y || 0)(camera);
  camera.setViewOffset(width, height, 0, LIFT * height, width, height);
} })); return { triangles: Math.max(...all.map((v) => v.triangles)), calls: Math.max(...all.map((v) => v.calls)) }; };

const plateau = JSON.parse(readFileSync(new URL('../referentiel/lignes/lyon-valensole/plateau.json', import.meta.url), 'utf8')), west = plateau.x - 2500, south = plateau.y - 2500, keys = [];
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
const wrong = [...views, ...all].filter(overBudget).length;
if (wrong) { console.error(`budget: ${wrong} view(s) over ${BUDGET.triangles} triangles or ${BUDGET.drawCalls} draw calls`); process.exitCode = 1; } else console.log('budget: every view counted holds');
