// Alone, the views of the whole free flight of one place, a village of ours or a halt, by its style or its id: node outils/budget-villages.mjs --village orange [--ligne lyon-valensole] [--coeurs 2] [--autour 500]
// About a quarter of an hour on a core. `--autour`: only so many metres around it, in a few minutes: beyond, a village changes little. Fails when a view goes over. And the views close to the villages of ours, for outils/budget-plateau.mjs, on every core: a place every 10 m, 3 and 8 m above what stands there, a heading every 5 degrees, on a desktop, the heaviest of the screens.
import { availableParallelism } from 'node:os';
import { parseArgs } from 'node:util';
import { readFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { tileKey } from '../commun/tile.ts';
import { tileOf } from '../commun/decor.ts';
import { pointAt } from '../commun/line.ts';
import { BUDGET } from '../moteur/src/budget.ts';
import { DECORS, NEAR } from '../moteur/src/build/decor.ts';
import { buildTop } from '../moteur/src/build/index.ts';
import { joinTops } from '../moteur/src/build/top.ts';
import { OUTFIT, STATION, TERRACE, VIEWS, ZOOMS, costAfar, costOf, flown, openViews, overBudget, placed } from '../moteur/src/build/views.ts';
import { aroundHalt, aroundPerch, ceilingOf } from '../moteur/src/free/around.ts';
import { perchOf } from '../moteur/src/scene/perch.ts';
import { LIFT } from '../moteur/src/camera.ts';
import { CEILING } from '../moteur/src/free/pilot.ts';
import { haltOf } from '../moteur/src/scene/station.ts';
import { BESIDE } from '../moteur/src/scene/village.ts';
import { leanLimits, lighten, wantedTiles, weightOf } from '../moteur/src/stream.ts';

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
  const views = await onCores(Math.max(1, availableParallelism() - 2), { part: 'villages', id });
  if (!views.length) return views;
  const heavy = views.reduce((a, b) => (b.triangles > a.triangles ? b : a)), many = views.reduce((a, b) => (b.calls > a.calls ? b : a));
  const most = (name, value, at) => (value > LEAST[name] ? `at most ${value} ${name}, at ${at}` : `never over ${LEAST[name]} ${name}`);
  console.log(`around the villages, desktop, ${views.length} views: ${most('triangles', heavy.triangles, heavy.at)}; ${most('calls', many.calls, many.at)}`);
  return views;
}

/** What shows in every view of a free flight around a halt, whichever way she looks (choix de l'agent): her outfit, the ring and the column of the place to come back to, the station, the inn and its village. */
const BEACON = { triangles: 200, calls: 2 }, sum = (...all) => ({ triangles: all.reduce((n, { triangles }) => n + triangles, 0), calls: all.reduce((n, { calls }) => n + calls, 0) });
const LITTLE = { triangles: 60_000, calls: 12 }; // with less than that left at a place, every 50 m around it is counted too: as much can hide between two places of the grid
const SCREENS = [[390, 651], [1280, 800]], NEARBY = 8; // metres above what stands there: near it, then at 70 m and at the ceiling of the place
function placeOf(id, village) {
  const read = (file, none) => { try { return JSON.parse(readFileSync(new URL(`../referentiel/lignes/${id}/${file}`, import.meta.url), 'utf8')); } catch (error) { if (none && error.code === 'ENOENT') return none; throw error; } };
  const line = read('ligne.json'), tiles = new Set(Object.keys(read('carreaux.json').tiles)), decor = DECORS.find((one) => tiles.has(tileOf(one)) && (village === one.style || village === one.halt)), halt = read('villages.json', []).find(({ id }) => id === (decor?.halt ?? village));
  const station = halt && haltOf(halt, read('sites.json', {})), perch = decor && perchOf(decor), around = perch ? aroundPerch(tiles, perch) : station && aroundHalt(line, tiles, station);
  if (!around) throw new Error(`${village}: no such place on ${id}, or no zone around it`);
  const at = station && pointAt(line, station.s), more = (cost) => sum(OUTFIT, BEACON, ...(station ? [cost, ...(perch ? [] : [TERRACE])] : [])), beside = station && more(sum(STATION, costOf(station, undefined, true))), afar = station ? more(costAfar(station)) : more();
  return { around, perch, plain: !!station && (!station.modelled || !!station.set), extrasAt: (x, y) => (at && Math.hypot(at.x - x, at.y - y) < BESIDE ? beside : afar) };
}
/** One place out of `hands`, from the `hand`-th, over the whole zone: every 250 m, every 15 degrees. The first hand counts how she is seen on her ledge too. */
function countZone({ id, village, autour, hand, hands }) {
  const { around, perch, plain, extrasAt } = placeOf(id, village), { available, tileOf: read, builtOf, raiseVillages, heaviest } = openViews(id), { x, y, w, d } = around, west = x - w / 2, south = y - d / 2, keys = [], views = [];
  for (let i = 0; i < w / 1000; i++) for (let j = 0; j < d / 1000; j++) keys.push(tileKey(west / 1000 + i, south / 1000 + j));
  const top = raiseVillages(joinTops(west, south, w, d, keys.filter((key) => available.has(key)).map((key) => buildTop(read(key)))));
  const heights = [...new Set([NEARBY, CEILING, ceilingOf(around, (ax, ay) => top.height(ax, ay))])];
  const heldAt = (px, py, [width, height]) => plain && { held: lighten(wantedTiles(px, py, available, leanLimits(false, width < height)), (key, level) => weightOf(builtOf(key, level))) }; // as the scene
  const look = (px, py) => {
    let little = false;
    for (const up of heights) for (let heading = 0; heading < 360; heading += 15) {
      const pose = { x: px, y: py, z: top.height(px, py) + up, heading, pitch: 0, bank: 0 };
      for (const size of SCREENS) {
        const { triangles, calls } = heaviest(pose, size, ZOOMS.map((by) => flown(pose, size, top, by)), { extras: extrasAt(px, py), ...heldAt(px, py, size) });
        views.push({ triangles, calls, at: [px, py, heading, up, size.join(' × ')] });
        little ||= triangles > BUDGET.triangles - LITTLE.triangles || calls > BUDGET.drawCalls - LITTLE.calls;
      }
    }
    return little;
  };
  // an upright screen is lifted on the ledge, as in the scene
  if (!hand && perch) for (const size of Object.values(VIEWS).flat()) { const [width, height] = size, { triangles, calls } = heaviest(perch.pose, size, ZOOMS.map((by) => (camera) => { placed(perch.pose, perch.view, by)(camera); camera.setViewOffset(width, height, 0, (height > width ? LIFT : 0) * height, width, height); }), { extras: extrasAt(perch.pose.x, perch.pose.y), ...heldAt(perch.pose.x, perch.pose.y, size) }); views.push({ triangles, calls, at: ['on the ledge', size.join(' × ')] }); }
  let n = 0;
  for (let px = west + 125; px < west + w; px += 250) for (let py = south + 125; py < south + d; py += 250) {
    if (Math.hypot(px - around.start.x, py - around.start.y) <= autour && n++ % hands === hand && look(px, py)) for (let a = -100; a <= 100; a += 50) for (let b = -100; b <= 100; b += 50) if (a || b) look(px + a, py + b);
  }
  return views;
}
/** Runs a part on each of `hands` cores, and gives all their views. */
async function onCores(hands, data) {
  const views = [];
  await Promise.all(Array.from({ length: hands }, (_, hand) => new Promise((done, fail) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { ...data, hand, hands } });
    worker.on('message', (found) => { for (const view of found) views.push(view); });
    worker.on('error', fail);
    worker.on('exit', (code) => (code ? fail(new Error(`a worker stopped with ${code}`)) : done()));
  })));
  return views;
}

if (!isMainThread) { if (workerData?.part) parentPort.postMessage(workerData.part === 'zone' ? countZone(workerData) : countPart(workerData)); }
else if (process.argv[1] === import.meta.filename) {
  const { values: { village, ligne, coeurs, autour } } = parseArgs({ options: { autour: { type: 'string', default: 'Infinity' }, village: { type: 'string' }, ligne: { type: 'string', default: 'lyon-valensole' }, coeurs: { type: 'string', default: '1' } } });
  if (!village || !Number.isInteger(Number(coeurs)) || Number(coeurs) < 1 || !(Number(autour) > 0)) throw new Error('--village wants a style or the id of a halt, --coeurs a whole number, --autour metres of cores');
  const views = await onCores(Number(coeurs), { part: 'zone', id: ligne, village, autour: Number(autour) }), over = views.filter(overBudget), most = (what) => views.reduce((a, b) => (b[what] > a[what] ? b : a));
  for (const what of ['triangles', 'calls']) console.log(`${village}: at most ${most(what)[what]} ${what}, at ${most(what).at}`);
  for (const { triangles, calls, at } of over.sort((a, b) => b.triangles - a.triangles).slice(0, 20)) console.log(`  over: ${triangles} triangles, ${calls} calls, at ${at}`);
  console.log(`${village}: ${views.length} views, ${over.length} over ${BUDGET.triangles} triangles or ${BUDGET.drawCalls} draw calls`);
  if (over.length) process.exitCode = 1;
}
