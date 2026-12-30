// What budget.mjs and budget-tour.mjs share: every view of a line counted on all the cores, looked at metre by metre where little is left, and told against the budget.
// The count is that of the tests: moteur/src/build/views.ts. It holds the shadows of the heaviest hour, the rain, and all that she may wear and have around her.
import { readdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { tileKey } from '../commun/tile.ts';
import { BUDGET } from '../moteur/src/budget.ts';
import { TURNED, VIEWS, ZOOMS, openViews, overBudget } from '../moteur/src/build/views.ts';
import { poseAt } from '../moteur/src/camera.ts';
import { wantedTiles } from '../moteur/src/stream.ts';

/** Every line of referentiel/lignes/, which also holds noeuds.json. */
export const LINES = readdirSync(new URL('../referentiel/lignes/', import.meta.url), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map(({ name }) => name);
const LEFT = { triangles: 9000, calls: 6 }; // with less than that left, every metre on both sides is counted too (choix de l'agent)
const LINGERS = 100; // metres: a full tile stays that far, at most, after its level 1 is asked for (choix de l'agent)
const SWAPS = 'while a level takes the place of another', SETTLED = 'settled';
const SCREENS = Object.entries(VIEWS).flatMap(([format, screens]) => screens.map((size) => ({ screen: `${format} ${size.join(' × ')}`, size })));

/** The heaviest views from `from` to `to`, in metres: one for each place, screen and moment. `turned`: the worst of those turned around her. Each from as near and as far as a zoom goes, or from `zooms`. `beside`: a line that joins this one, whose tiles show with its own, once settled. */
function countStretch({ id, from, to, step, turned, zooms, beside }) {
  const { line, available, drawnZoomed, swapping } = openViews(id), both = beside && new Set([...available, ...openViews(beside).available]), views = [], aims = turned ? TURNED : undefined, screens = turned ? SCREENS.filter(({ size }) => ['390,844', '844,390', '1280,800'].includes(String(size))) : SCREENS;
  const at = (s) => {
    const pose = poseAt(line, s), tile = tileKey(Math.floor(pose.x / 1000), Math.floor(pose.y / 1000)), left = both ? null : swapping(s, LINGERS);
    return [[SETTLED, both && wantedTiles(pose.x, pose.y, both)], ...(left ? [[SWAPS, left]] : [])].flatMap(([when, held]) => screens.map(({ screen, size }) => {
      return { km: s / 1000, tile, screen, when, ...drawnZoomed(pose, size, { held, aims, zooms }) };
    }));
  };
  const near = turned ? 10 : 1, tight = (here) => here.some((view) => !overBudget(view) && (view.triangles > BUDGET.triangles - LEFT.triangles || view.calls > BUDGET.drawCalls - LEFT.calls));
  let before = false;
  for (let s = from; s < to; s += step) {
    const here = at(s), little = tight(here);
    views.push(...here);
    if (before || little) for (let d = near - step; d < 0; d += near) if (s + d > 0) views.push(...at(s + d));
    before = little;
  }
  return views;
}

/** Counts a line from `from` to `to`, a place every `step` metres, and prints what it finds. The number of views over the budget. */
export async function countLine({ id, from, to, step, turned = false, zooms = ZOOMS, beside }) {
  const LONG = Math.max(step, beside ? 100 : 2000), stretches = []; // metres for one worker at a time
  for (let s = Math.ceil(from / step) * step; s <= to; s += Math.ceil(LONG / step) * step) stretches.push({ id, from: s, to: Math.min(to + 1e-6, s + Math.ceil(LONG / step) * step), step, turned, zooms, beside });
  if (!stretches.length) throw new Error(`${id}: no view between metres ${from} and ${to}`);
  const views = [], hands = Math.max(1, Math.min(stretches.length, availableParallelism() - 2)), size = Math.ceil(stretches.length / hands);
  await Promise.all(Array.from({ length: hands }, (_, i) => stretches.slice(i * size, (i + 1) * size)).filter((mine) => mine.length).map((mine) => new Promise((done, fail) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { budget: mine } });
    worker.on('message', (found) => { for (const view of found) views.push(view); });
    worker.on('error', fail);
    worker.on('exit', (code) => (code ? fail(new Error(`a worker stopped with ${code}`)) : done()));
  })));
  views.sort((a, b) => a.km - b.km);
  let wrong = 0;
  for (const [name, all] of Object.entries(Object.groupBy(views, ({ screen, when }) => `${screen}${turned ? ', turned' : ''}, ${when}`))) {
    const most = (what) => all.reduce((top, view) => (view[what] > top[what] ? view : top)), heavy = most('triangles'), many = most('calls')
    const over = all.filter(overBudget), runs = [];
    console.log(`${id}${beside ? ` with the tiles of ${beside}` : ''}, ${name}: ${over.length} of ${all.length} places over budget; at most ${heavy.triangles} triangles (km ${heavy.km}, tile ${heavy.tile}) and ${many.calls} draw calls (km ${many.km}, tile ${many.tile})`);
    wrong += over.length;
    for (const view of over) if (view.km - runs.at(-1)?.at(-1).km < 1) runs.at(-1).push(view); else runs.push([view]);
    for (const run of runs) console.log(`  km ${run[0].km} to ${run.at(-1).km}: ${run.length} places, up to ${Math.max(...run.map((view) => view.triangles))} triangles and ${Math.max(...run.map((view) => view.calls))} draw calls`);
  }
  return wrong;
}

/** The last word, and the exit code. */
export function conclude(wrong) {
  if (wrong) { console.error(`budget: ${wrong} place(s) over ${BUDGET.triangles} triangles or ${BUDGET.drawCalls} draw calls`); process.exitCode = 1; }
  else console.log('budget: every view counted holds, from as near and as far as a zoom goes, at the heaviest hour, in the rain, with the tube, the terrace, an object by the road and a whole outfit');
}

if (!isMainThread && workerData?.budget) for (const stretch of workerData.budget) parentPort.postMessage(countStretch(stretch));
