// The views around the villages of ours, for outils/budget-plateau.mjs, on every core: a place every 10 m, 3 and 8 m above what stands there, a heading every 5 degrees, on a desktop, the heaviest of the screens.
import { availableParallelism } from 'node:os';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { tileKey } from '../commun/tile.ts';
import { tileOf } from '../commun/decor.ts';
import { BUDGET } from '../moteur/src/budget.ts';
import { NEAR } from '../moteur/src/build/decor.ts';
import { buildTop } from '../moteur/src/build/index.ts';
import { joinTops } from '../moteur/src/build/top.ts';
import { OUTFIT, ZOOMS, flown, openViews } from '../moteur/src/build/views.ts';

const STEP = 10, TURN = 5, UP = [3, 8], SCREEN = [1280, 800];
/** Under that, a view is only known to be under it: its shadows are not counted (choix de l'agent). */
const LEAST = { triangles: BUDGET.triangles - 15_000, calls: BUDGET.drawCalls - 15 };

/** One place out of `hands`, from the `hand`-th. */
function countPart({ id, hand, hands }) {
  const { hamlets, tileOf: read, available, raiseVillages, drawnFrom } = openViews(id), views = [];
  let n = 0;
  for (const { decor } of hamlets) {
    const [kx, ky] = tileOf(decor).split('_').map(Number), keys = [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => tileKey(kx + i, ky + j))).filter((key) => available.has(key));
    const top = raiseVillages(joinTops((kx - 1) * 1000, (ky - 1) * 1000, 3000, 3000, keys.map((key) => buildTop(read(key)))));
    for (let dx = -NEAR.earth; dx <= NEAR.earth; dx += STEP) for (let dy = -NEAR.earth; dy <= NEAR.earth; dy += STEP) {
      if (Math.hypot(dx, dy) > NEAR.earth || n++ % hands !== hand) continue;
      for (const up of UP) for (let heading = 0; heading < 360; heading += TURN) {
        const x = decor.x + dx, y = decor.y + dy, pose = { x, y, z: top.height(x, y) + up, heading, pitch: 0, bank: 0 };
        for (const by of ZOOMS) { const { triangles, calls } = drawnFrom(pose, SCREEN, { aim: flown(pose, SCREEN, top, by), extras: OUTFIT, past: LEAST }); views.push({ triangles, calls, at: [x, y, heading, up] }); }
      }
    }
  }
  return views;
}

/** Counts them, prints the heaviest, and gives them all. */
export async function countVillages(id) {
  const hands = Math.max(1, availableParallelism() - 2), views = [];
  await Promise.all(Array.from({ length: hands }, (_, hand) => new Promise((done, fail) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { villages: { id, hand, hands } } });
    worker.on('message', (found) => { for (const view of found) views.push(view); });
    worker.on('error', fail);
    worker.on('exit', (code) => (code ? fail(new Error(`a worker stopped with ${code}`)) : done()));
  })));
  if (!views.length) return views;
  const heavy = views.reduce((a, b) => (b.triangles > a.triangles ? b : a)), many = views.reduce((a, b) => (b.calls > a.calls ? b : a));
  const most = (name, value, at) => (value > LEAST[name] ? `at most ${value} ${name}, at ${at}` : `never over ${LEAST[name]} ${name}`);
  console.log(`around the villages, desktop, ${views.length} views: ${most('triangles', heavy.triangles, heavy.at)}; ${most('calls', many.calls, many.at)}`);
  return views;
}

if (!isMainThread && workerData?.villages) parentPort.postMessage(countPart(workerData.villages));
