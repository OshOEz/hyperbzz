// Sets the whole village of its region down beside each halt, among the real tiles. The same tiles and the same plans always give the same places.
//   node outils/places.mjs --style zinc,tuffeau [--coeurs 3]   writes the entries of all the halts of these styles in referentiel/haltes.json, and says which ones have no place, and why
//   node outils/places.mjs --refaire metz,roanne [--coeurs 3]  the same for these halts alone: one without a place any more loses its entry
//   node outils/places.mjs --bois dijon,nice [--coeurs 3]      keeps the place of these halts, and only finds again the trees that go for her way
//   node outils/places.mjs --halte moret [--garde 5]           writes nothing: the best places of one halt, each with its entry
//   node outils/places.mjs --verifie [--coeurs 3]              walks her way again at every halt of haltes.json, and writes nothing
// After the first: node outils/villages.mjs <line> for every line that has one of them, then node outils/auberges.mjs.
// Refused: water under the buildings or the gardens, a tube over the village or within CLEAR metres of it, land on two tiles or on none, a tall church or castle that would go, land too steep, a zone too small to fly in, a village that the station does not see, a station whose kind has no room any more, and anything that she or the view would meet between the station and the tower (scene/way.fake.ts).
// Then points: near enough, its front to the station, level, room around it. Under 0, or from another trial than the first, a place is said to be with a reserve. A halt without a place is tried again with less room, then further away, then with the smaller core of its plan: never with a smaller village.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { spotAt } from '../commun/decor.ts';
import { decodeTile, tileKey } from '../commun/tile.ts';
import { edgeAround } from '../commun/zone.ts';
import { AXIS } from '../moteur/src/acts/act.ts';
import { DECORS, PLANS, placed, settle } from '../moteur/src/build/decor.ts';
import { clip, spans } from '../moteur/src/build/ground.ts';
import { buildTop } from '../moteur/src/build/index.ts';
import { groundOf } from '../moteur/src/build/land.ts';
import { STYLES } from '../moteur/src/build/styles.ts';
import { hamletOf, modelOf } from '../moteur/src/build/views.ts';
import { perchOf } from '../moteur/src/scene/perch.ts';
import { haltOf, perchOn, placeAt } from '../moteur/src/scene/station.ts';
import { topAround, wrongOnWay } from '../moteur/src/scene/way.fake.ts';
import { VOID, checksAt, openLine, siteAt } from './villages.mjs';

/** The halts whose place OshOEz has validated: they are never moved. */
const KEPT = ['paris'];
/** The halts where the whole village passes the budget of the free flight, measured by outils/budget-villages.mjs: its smaller core at once. */
const HEAVY = ['lafrancaise', 'lagrasse', 'narbonne'];
/** The `crowd` of the halts among woods that pass it otherwise: more trees together where the draw calls run short, fewer where the triangles do. */
const CROWD = { aigremont: 170, auvillar: 170, castellane: 145, 'la-boulaye': 170, 'mont-sainte-odile': 170, grimbosq: 110, lafrancaise: 110, lagrasse: 100 };
const STEP = 10, TURN = 10, CELL = 5; // metres between two trials, degrees between two of them, metres of a cell of the maps
const CLEAR = 4, BANK = 8, WAY = 14, RIDGE = 5, EDGE = 700; // metres: from the tube to the core; that the land keeps to the water, for its slope; to each side of her way to the tower, where no tree stands, nor between the station and the front of the village; of the highest ridge over its eave; from the tower to the edge of the zone of the free flight, see free/around.test.ts
const EYE = [-9, 5, 0], SEEN = 0.5; // in the axes of the station, the view behind her on the platform; the least share of the buildings that show from there (choix de l'agent, on pictures)
/** What must show of its walls from there, in square degrees: behind trees, houses and hills, and from far away, it is less. Dark stone is lost among trees sooner; two halts have a better place than the first that passes (choix de l'agent, on the pictures of 76 halts). */
const SHOWN = { granit: 21, volcan: 13, abime: 15, castellane: 17, etroits: 12, olliergues: 20 }, LEAST_SHOWN = 5;
/** The halts whose way is cut through a wood, as a straight lane from the platform: its edges are made uneven. */
const FRAYED = ['abime', 'etroits', 'ponsonnas', 'saint-nicolas'];
const STEEP = 0.5, DEEP = 12; // of the slope around its land, and metres that this land is cut or raised at its edge, at most (choix de l'agent)
/** What is tried in turn, choix de l'agent. `room`: metres of land around the core, at most and at least. `reach`: metres from the station to the middle of the village. `small`: the smaller core. */
const TRIALS = [
  { name: 'pleine marge', room: [40, 10], reach: 320 },
  { name: 'marge réduite', room: [15, 5], reach: 320 },
  { name: 'plus loin', room: [40, 5], reach: 480 },
  { name: 'noyau réduit', room: [40, 5], reach: 320, small: true },
  { name: 'noyau réduit, marge réduite', room: [15, 5], reach: 320, small: true },
  { name: 'noyau réduit, plus loin', room: [40, 5], reach: 480, small: true },
];
const SMALL = 'zone de vol trop petite', UNSEEN = 'village caché, du quai', BARRED = ['des toits sur le trajet', 'une colline sur le trajet', 'une colline devant le village'];
const WALKED = 3, SECTOR = 15, ASIDE = 6; // places tried in each trial, the best ones first, for each SECTOR degrees around the village that she comes from, and around the station for those that do not show from there: one behind real roofs or a real hill is refused before that; degrees around the station: she leaves it alike for two places nearer than that
/** Points lost: for each metre from the station to its nearest wall over GOOD, for each degree its front looks away from the station, for each metre between its highest and its lowest ground, for each metre of margin that lacks. */
const LOST = { far: 0.25, aside: 0.8, uneven: 4, narrow: 0.25 }, GOOD = 60;

const LINES = new URL('../referentiel/lignes/', import.meta.url), HALTES = new URL('../referentiel/haltes.json', import.meta.url), read = (path) => JSON.parse(readFileSync(new URL(path, LINES), 'utf8'));
const regions = read('../regions.json');

/* ---------- the lines, read once */
const once = (make) => { const known = new Map(); return (key) => { if (!known.has(key)) known.set(key, make(key)); return known.get(key); }; };
const lines = once(() => readdirSync(LINES).filter((id) => existsSync(new URL(`${id}/villages.json`, LINES))).map((id) => ({ id, line: read(`${id}/ligne.json`), villages: read(`${id}/villages.json`), sites: read(`${id}/sites.json`), available: new Set(Object.keys(read(`${id}/carreaux.json`).tiles)) })));
/** The outline around points, without a hollow (Andrew's monotone chain). */
const hull = (points) => { const half = (list) => { const out = []; for (const p of list) { while (out.length > 1 && (out.at(-1)[0] - out.at(-2)[0]) * (p[1] - out.at(-2)[1]) <= (out.at(-1)[1] - out.at(-2)[1]) * (p[0] - out.at(-2)[0])) out.pop(); out.push(p); } return out.slice(0, -1); }, all = points.toSorted((a, b) => a[0] - b[0] || a[1] - b[1]); return [...half(all), ...half(all.toReversed())]; };
const MONUMENT = /^(Eglise|Chapelle|Château|Tour, donjon|Arène|Monument|Arc)/, TALL = 15;

/** All that is known around the station of a halt, as far as the furthest trial needs. */
function around(halt) {
  const on = lines().filter(({ villages }) => villages.some(({ id }) => id === halt)), { id, line, villages, sites } = on.find(({ sites }) => sites[halt]) ?? {};
  if (!id) throw new Error(`${halt}: no line stops there`);
  const village = villages.find((one) => one.id === halt), station = placeAt(line, village.s, AXIS), available = on.map((one) => one.available).reduce((a, b) => a.intersection(b)); // whichever line she comes by, the village is there
  const half = Math.max(...TRIALS.map(({ reach }) => reach)) + 300, n = 2 * half / CELL, west = station.x - half, south = station.y - half, tiles = new Map();
  for (let i = Math.floor(west / 1000); i <= Math.floor((west + 2 * half) / 1000); i++) for (let j = Math.floor(south / 1000); j <= Math.floor((south + 2 * half) / 1000); j++) { const key = tileKey(i, j); if (available.has(key)) tiles.set(key, decodeTile(read(`../carreaux/${key}.json`))); }
  /* the maps: metres to the nearest water, the height, the top of the roofs */
  const dry = new Float32Array(n * n).fill(Infinity), high = new Float32Array(n * n).fill(NaN), roofs = new Float32Array(n * n).fill(-Infinity), cell = (x, y) => { const i = Math.floor((x - west) / CELL), j = Math.floor((y - south) / CELL); return i >= 0 && j >= 0 && i < n && j < n ? j * n + i : -1; };
  for (const [key, tile] of tiles) {
    const [x0, y0] = key.split('_').map((km) => km * 1000), rows = function* () { for (let y = Math.max(y0, south) + CELL / 2; y < Math.min(y0 + 1000, south + 2 * half); y += CELL) yield y; };
    const each = (rings, use) => { for (const y of rows()) for (const [a, b] of spans(rings, [1, 0], y)) for (let x = a; x <= b; x += CELL / 2) { const at = cell(x, y); if (at >= 0) use(at, x, y); } };
    for (const y of rows()) for (let x = Math.max(x0, west) + CELL / 2; x < Math.min(x0 + 1000, west + 2 * half); x += CELL) high[cell(x, y)] = tile.ground.height(x, y);
    for (const { rings, height } of tile.buildings) each(rings, (at, x, y) => { roofs[at] = Math.max(roofs[at], tile.ground.height(x, y) + height + RIDGE); });
    for (const { rings } of tile.basins) each(rings, (at) => { dry[at] = 0; });
    for (const { line: way } of tile.streams) for (let i = 1; i < way.length; i++) { const [[a, b], [c, d]] = [way[i - 1], way[i]], steps = Math.ceil(Math.hypot(c - a, d - b) / 2) || 1; for (let k = 0; k <= steps; k++) { const at = cell(a + (c - a) * k / steps, b + (d - b) * k / steps); if (at >= 0) dry[at] = 0; } }
  }
  for (const [from, to, by] of [[0, n * n, 1], [n * n - 1, -1, -1]]) for (let k = from; k !== to; k += by) { const i = k % n; for (const [di, dj, far] of [[1, 0, 1], [-1, 1, Math.SQRT2], [0, 1, 1], [1, 1, Math.SQRT2]]) { const a = i - by * di, at = k - by * (di + dj * n); if (a >= 0 && a < n && at >= 0 && at < n * n) dry[k] = Math.min(dry[k], dry[at] + far * CELL); } }
  const proud = [...tiles.values()].flatMap(({ buildings }) => buildings).filter(({ kind, height }) => MONUMENT.test(kind) && height >= TALL).map(({ rings }) => rings[0]);
  /* every line that comes near, every 5 m */
  const tube = lines().flatMap(({ line: { points } }) => points.flatMap((p, i) => { const q = points[i + 1]; return !q || Math.hypot(p.x - station.x, p.y - station.y) > half * 1.5 ? [] : Array.from({ length: 20 }, (_, k) => [p.x + (q.x - p.x) * k / 20, p.y + (q.y - p.y) * k / 20]); }));
  return { id, halt, line, village, station, available, dry, high, roofs, cell, proud, tube, tiles, topOf: once((key) => buildTop(tiles.get(key))) };
}

/** The places that hold in one trial, the best ones first, before her way is walked; `lost`: how many are refused, by cause. */
function search({ halt, station, dry, high, cell, proud, tube }, { room: [most, least], reach, small }) {
  const style = regions[halt], plan = PLANS[style], { size } = plan, core = small ? plan.small : plan.core, cards = STYLES[style].pieces, found = [], lost = {};
  const [left, right, back, front] = core.map((v) => v * size), wide = Math.hypot(Math.max(-left, right), Math.max(-back, front)) + most;
  const walls = placed(settle({ style, x: 0, y: 0, heading: 180, z: 0, margin: [0, 0, 0, 0], ...(small && { small }) }), { grid: { x: 0, y: 0 }, height: () => 0 }, (name) => modelOf(cards[name].file)).flatMap(({ foot }) => foot); // in its own axes
  const near = (points) => points.filter(([x, y]) => Math.hypot(x - station.x, y - station.y) < reach * Math.SQRT2 + wide + CLEAR), pipes = near(tube), monuments = proud.filter((ring) => near(ring).length);
  for (let dx = -reach; dx <= reach; dx += STEP) for (let dy = -reach; dy <= reach; dy += STEP) for (let heading = 0; heading < 360; heading += TURN) {
    const no = (why) => { lost[why] = (lost[why] ?? 0) + 1; }, x = Math.round(station.x + dx), y = Math.round(station.y + dy), stay = { halt, style, x, y, heading, ...(small && { small }), ...(CROWD[halt] && { crowd: CROWD[halt] }) }, a = heading * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), at = (u, v) => [x + v * s - u * c, y + v * c + u * s]; // spotAt, of commun/decor.ts, with its sine kept
    /** The least of a map over a rectangle of its axes, NaN out of the tiles. */
    const over = (map, [a, b, c, d], pick) => { let out = null; for (let u = a; u < b + 9.9; u += 10) for (let v = c; v < d + 9.9; v += 10) { const k = cell(...at(Math.min(u, b), Math.min(v, d))), value = k < 0 ? NaN : map[k]; if (Number.isNaN(value)) return NaN; out = out === null ? value : pick(out, value); } return out; };
    const cornersOf = ([a, b, c, d]) => [[a, c], [b, c], [b, d], [a, d]].map(([u, v]) => at(u, v)), onOne = (land) => new Set(cornersOf(land).map(([a, b]) => tileKey(Math.floor(a / 1000), Math.floor(b / 1000)))).size === 1;
    const inner = [left - least, right + least, back - least, front + least];
    if (!onOne(inner)) { no('à cheval sur deux carreaux'); continue; }
    if (!(over(dry, [left, right, back, front], Math.min) >= least + BANK)) { no('eau'); continue; }
    const axes = (p, q) => [(q - y) * s - (p - x) * c, (p - x) * s + (q - y) * c];
    if (pipes.some(([p, q]) => { const [u, v] = axes(p, q); return u > left - CLEAR && u < right + CLEAR && v > back - CLEAR && v < front + CLEAR; })) { no('tube'); continue; }
    const margin = [[-1, 0, 0, 0], [0, 1, 0, 0], [0, 0, -1, 0], [0, 0, 0, 1]].map((way) => { let m = most; while (m > least && !(over(dry, [left, right, back, front].map((v, i) => v + way[i] * m), Math.min) >= BANK)) m -= 5; return m; });
    let land = [left - margin[0], right + margin[1], back - margin[2], front + margin[3]];
    if (!onOne(land)) { margin.fill(least); land = inner; }
    const wet = over(dry, land, Math.min);
    if (!(wet > 0)) { no('eau'); continue; } // a corner in the water
    if (monuments.some((ring) => { const own = ring.map(([p, q]) => axes(p, q)); return [(p) => p[0] - land[0], (p) => land[1] - p[0], (p) => p[1] - land[2], (p) => land[3] - p[1]].reduce(clip, own).length; })) { no('monument'); continue; }
    const heights = []; for (let u = left; u <= right; u += 10) for (let v = back; v <= front; v += 10) heights.push(high[cell(...at(u, v))]);
    const z = Math.round(heights.sort((a, b) => a - b)[heights.length >> 1] * 10) / 10, slope = Math.round(Math.min(60, Math.max(BANK, wet))), top = over(high, land, Math.max), low = over(high, land, Math.min), deep = Math.max(top - z, z - low);
    if (!(deep <= DEEP && deep <= STEEP * slope)) { no('relief'); continue; }
    const from = axes(station.x, station.y), far = Math.min(...walls.map(([a, b]) => Math.hypot(a - from[0], b - from[1]))), side = Math.atan2(from[0], from[1]) * 180 / Math.PI, aside = Math.abs(side);
    const points = 100 - LOST.far * Math.max(0, far - GOOD) - LOST.aside * aside - LOST.uneven * Math.max(0, top - low - 2) - LOST.narrow * margin.reduce((sum, m) => sum + 40 - m, 0);
    found.push({ points, far, side, aside, uneven: top - low, entry: { ...stay, z, margin, slope } });
  }
  return { found: found.sort((a, b) => b.points - a.points), lost };
}
/** The entry with the lone trees that go for her way to its tower, or what real thing stands on that way, of BARRED. */
function openedWay({ line, village, high, roofs, cell }, entry) {
  const decor = settle(entry), { x, y, heading, land: { line: land } } = decor, a = heading * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), axes = (p, q) => [(q - y) * s - (p - x) * c, (p - x) * s + (q - y) * c], [left, back] = land[0], [right, front] = land[2], { size } = decor;
  const ledge = perchOn(line, village.s, perchOf(decor)).place, way = Array.from({ length: 41 }, (_, k) => placeAt(line, village.s, ledge.map((v) => v * k / 40))); // as the acts go, in the axes of the station: the line turns, and so does she
  if (way.some(({ x: p, y: q, z: up }, k) => { const [u, v] = axes(p, q); return k > 3 && !(u > left && u < right && v > back && v < front) && [[0, 0], [-CELL, 0], [CELL, 0], [0, -CELL], [0, CELL]].some(([e, f]) => roofs[cell(p + e, q + f)] > up - 3); })) return BARRED[0];
  if (way.some(({ x: p, y: q, z: up }) => { const [u, v] = axes(p, q), { slope } = entry; return !(u > left - slope && u < right + slope && v > back - slope && v < front + slope) && high[cell(p, q)] > up; })) return BARRED[1];
  const eye = placeAt(line, village.s, EYE), hidden = decor.pieces.filter(({ at, up: on = 0 }) => { // over the bare hills alone, and 8 m high: seenShare looks closer
    const [p, q] = spotAt(decor, at), steps = Math.ceil(Math.hypot(p - eye.x, q - eye.y) / CELL);
    for (let k = 3; k < steps; k++) { const to = k / steps, e = eye.x + (p - eye.x) * to, f = eye.y + (q - eye.y) * to, [u, v] = axes(e, f), { slope } = entry; if (u > left - slope && u < right + slope && v > back - slope && v < front + slope) return false; if (high[cell(e, f)] > eye.z + (entry.z + on + 8 - eye.z) * to) return true; }
    return false;
  });
  if (hidden.length > (1 - SEEN) * decor.pieces.length) return BARRED[2];
  const beside = way.filter((_, k) => k % 5 === 0).flatMap(({ x: p, y: q }) => [[-WAY, 0], [WAY, 0], [0, -WAY], [0, WAY]].map(([e, f]) => axes(p + e, q + f))), [west, east, , ahead] = PLANS[entry.style][entry.small ? 'small' : 'core'].map((v) => v * size);
  return { ...entry, ...(FRAYED.includes(entry.halt) && { frayed: true }), felled: [hull([...beside, [west, ahead], [east, ahead]]).map((spot) => spot.map(Math.round))] };
}
/** The share of its buildings that show from the platform, over the hills, the real roofs and the trees between them: one shows when 60 % of its height does. */
function seenShare({ line, village }, { land: { line: outline } }, { decor, ground: { grid }, all }, top) {
  const eye = placeAt(line, village.s, EYE), a = decor.heading * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), [left, back] = outline[0], [right, front] = outline[2], walls = all.filter((one) => 'name' in one);
  return walls.filter(({ x, y, z, top: roof }) => {
    const to = { x: grid.x + x, y: grid.y - z, z: y + 0.6 * (roof - y) }, steps = Math.ceil(Math.hypot(to.x - eye.x, to.y - eye.y) / 3);
    for (let k = 4; k < steps; k++) { // from 12 m on: the station itself is no wall
      const p = eye.x + (to.x - eye.x) * k / steps, q = eye.y + (to.y - eye.y) * k / steps, u = (q - decor.y) * s - (p - decor.x) * c, v = (p - decor.x) * s + (q - decor.y) * c;
      if (u > left && u < right && v > back && v < front) return true;
      if (top.height(p, q) > eye.z + (to.z - eye.z) * k / steps) return false;
    }
    return true;
  }).length / walls.length;
}
/** The square degrees of its walls that show from there, the trees of the village itself counted too: each wall is looked at in 25 places. */
function shownOf({ line, village }, { ground: { grid }, all }, top) {
  const eye = placeAt(line, village.s, EYE), parts = [0.1, 0.3, 0.5, 0.7, 0.9];
  return all.filter((one) => 'name' in one).reduce((sum, { x, y, z, top: roof, foot }) => {
    const [e, n] = [grid.x + x - eye.x, grid.y - z - eye.y], far = Math.hypot(e, n), off = foot.map(([a, b]) => ((b - z) * e + (a - x) * n) / far), [low, high] = [Math.min(...off), Math.max(...off)], steps = Math.ceil(far / 3);
    const seen = parts.flatMap((f) => parts.map((g) => [low + (high - low) * f, y + (roof - y) * g])).filter(([side, up]) => {
      for (let k = 4; k < steps - 2 - (high - low) / 6; k++) { const to = k / steps; if (top.height(eye.x + (e + side * n / far) * to, eye.y + (n - side * e / far) * to) > eye.z + (up - eye.z) * to) return false; } // not up to the wall itself
      return true;
    }).length;
    return sum + seen / 25 * (high - low) * (roof - y) * (180 / Math.PI / far) ** 2;
  }, 0);
}
/** Whether she can fly from there, and what she meets first between the station and that place. */
function wrongAt({ id, line, village, available, tiles, topOf }, entry) {
  const decor = settle(entry), perch = perchOf(decor), key = tileKey(Math.floor(entry.x / 1000), Math.floor(entry.y / 1000));
  if (edgeAround(available, perch.pose.x, perch.pose.y) < EDGE) return SMALL;
  const known = DECORS.findIndex(({ halt }) => halt === entry.halt), old = known < 0 ? [] : DECORS.splice(known, 1);
  DECORS.push(decor); // what reads the land asks there
  try {
    const open = openLine(id); // on the land and the houses that are left
    let site; try { site = siteAt(open, village.s, village.kind); } catch { return 'plus de place sous la station'; }
    if (!(checksAt(open, village.s).clear >= VOID)) return 'plus de vide sous la station';
    const hamlet = hamletOf(decor, groundOf(tiles.get(key))), spots = [...decor.land.line, ...(decor.land.felled ?? []).flat()].map((spot) => spotAt(decor, spot)), [west, south] = [0, 1].map((k) => Math.min(...spots.map((p) => p[k])) - 60), [east, north] = [0, 1].map((k) => Math.max(...spots.map((p) => p[k])) + 60); // 60: the slope around its land
    const top = topAround(hamlet, (key) => { const [i, j] = key.split('_').map((km) => km * 1000); return i > east || i + 1000 < west || j > north || j + 1000 < south ? topOf(key) : buildTop(tiles.get(key)); }, new Set(tiles.keys()));
    if (seenShare({ line, village }, decor, hamlet, top) < SEEN || shownOf({ line, village }, hamlet, top) < (SHOWN[entry.halt] ?? SHOWN[entry.style] ?? LEAST_SHOWN)) return UNSEEN;
    return wrongOnWay({ ...haltOf(village, { [entry.halt]: site }), perch, line }, decor, top).next().value;
  } finally { DECORS.pop(); if (known >= 0) DECORS.splice(known, 0, ...old); }
}
/** The first trial that gives a place, and why the others gave none. */
function settleHalt(halt) {
  const all = around(halt), whys = [], towards = ({ x, y }) => Math.atan2(x - all.station.x, y - all.station.y) * 180 / Math.PI, turned = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);
  for (const trial of TRIALS) {
    if (trial.small ? !PLANS[regions[halt]].small : HEAVY.includes(halt)) continue;
    const { found, lost } = search(all, trial), walked = [], failed = {};
    for (const one of found) {
      const sectors = [`de ${Math.round(one.side / SECTOR)}`, `vers ${Math.round(towards(one.entry) / SECTOR)}`];
      if (sectors.some((sector) => failed[sector] >= WALKED) || walked.some(({ entry, wrong }) => (Math.hypot(entry.x - one.entry.x, entry.y - one.entry.y) < 35 && turned(entry.heading, one.entry.heading) < 40) || (/station|tube/.test(wrong) && turned(towards(entry), towards(one.entry)) < ASIDE))) continue; // the same place, or nearly: it would fail alike
      const entry = openedWay(all, one.entry), wrong = typeof entry === 'string' ? entry : wrongAt(all, entry);
      if (!wrong) return { halt, trial: trial.name, ...one, entry, whys };
      walked.push({ ...one, wrong });
      if (!BARRED.includes(wrong) && wrong !== SMALL) { const sector = sectors[wrong === UNSEEN ? 1 : 0]; failed[sector] = (failed[sector] ?? 0) + 1; }
    }
    const total = Object.values(lost).reduce((a, b) => a + b, 0) + found.length;
    whys.push(`${trial.name} : ${found.length ? `${found.length} places tiennent, mais ${walked.length} trajets essayés et aucun libre : ${causesOf(walked)}` : Object.entries(lost).sort((a, b) => b[1] - a[1]).map(([why, n]) => `${why} ${Math.round(100 * n / total)} %`).join(', ')}`);
  }
  return { halt, whys };
}

/** The same place, with the trees that go for her way as it is now. */
function thinned(entry) { const all = around(entry.halt), again = openedWay(all, entry); return typeof again === 'string' ? { halt: entry.halt, wrong: again } : { halt: entry.halt, entry: again, wrong: wrongAt(all, again) }; }

/** What stops her, in a word, from what wrongOnWay says. */
const CAUSES = [[/^village/, UNSEEN], [/^plus/, 'plus de place sous la station'], [/station/, 'la station'], [/tube/, 'le tube'], [/tree|land/, 'un arbre ou le sol'], [/hidden/, 'cachée par un bâtiment'], [/roof|wall/, 'un bâtiment du village']];
const causesOf = (walked) => { const count = {}; for (const { wrong } of walked) { const cause = CAUSES.find(([test]) => test.test(wrong))?.[1] ?? wrong; count[cause] = (count[cause] ?? 0) + 1; } return Object.entries(count).sort((a, b) => b[1] - a[1]).map(([cause, n]) => `${cause} ${n}`).join(', '); };
const said = ({ points, far, aside, uneven }) => `${points.toFixed(0)} points, à ${far.toFixed(0)} m de la station, façade à ${aside.toFixed(0)}° d'elle, ${uneven.toFixed(1)} m de relief`;
/** What a worker finds for each of the halts, `hands` at a time. */
const onHands = (halts, hands, more, use) => Promise.all(Array.from({ length: Math.min(hands, halts.length) }, () => new Promise((end, fail) => {
  const worker = new Worker(new URL(import.meta.url), { workerData: more }), next = () => { const halt = halts.shift(); if (halt) worker.postMessage(halt); else { worker.terminate(); end(); } };
  worker.on('message', (one) => { use(one); next(); }); worker.on('error', fail); next();
})));
if (!isMainThread) parentPort.on('message', (one) => parentPort.postMessage(workerData.verifie ? { halt: one.halt, wrong: wrongAt(around(one.halt), one) } : workerData.bois ? thinned(one) : settleHalt(one)));
else {
  const { values: { style, halte, garde, coeurs, verifie, refaire, bois } } = parseArgs({ options: { verifie: { type: 'boolean' }, refaire: { type: 'string' }, bois: { type: 'string' }, style: { type: 'string' }, halte: { type: 'string' }, garde: { type: 'string', default: '5' }, coeurs: { type: 'string', default: '3' } } });
  if (!(Number(coeurs) >= 1)) throw new Error('--coeurs wants a whole number');
  const order = ({ halt, style }) => `${KEPT.includes(halt) ? 0 : 1} ${style} ${halt}`, write = (stays) => writeFileSync(HALTES, `[\n${stays.sort((a, b) => (order(a) < order(b) ? -1 : 1)).map((one) => JSON.stringify(one)).join(',\n')}\n]\n`);
  if (bois) {
    const stays = JSON.parse(readFileSync(HALTES, 'utf8')), asked = bois.split(','), again = new Map();
    await onHands(stays.filter(({ halt }) => asked.includes(halt)), Number(coeurs), { bois }, (one) => { again.set(one.halt, one.entry); console.log(`${one.halt} : ${one.wrong ?? 'le trajet est libre'}`); });
    write(stays.map((one) => again.get(one.halt) ?? one));
  } else if (verifie) {
    const stays = JSON.parse(readFileSync(HALTES, 'utf8')), wrong = [];
    await onHands([...stays], Number(coeurs), { verifie }, (one) => { if (one.wrong) wrong.push(`  ${one.halt} : ${one.wrong}`); });
    console.log([`${stays.length} haltes, ${wrong.length} trajets qui touchent quelque chose`, ...wrong.sort()].join('\n'));
    if (wrong.length) process.exitCode = 1;
  } else if (halte) {
    if (!PLANS[regions[halte]]) throw new Error(`${halte}: ${regions[halte] ? `no plan for ${regions[halte]} yet` : 'no such halt in regions.json'}`);
    const all = around(halte), kept = [], { found } = search(all, TRIALS[0]);
    for (const one of found) if (kept.length < Number(garde) && kept.every(({ entry }) => Math.hypot(entry.x - one.entry.x, entry.y - one.entry.y) > 60)) { const entry = openedWay(all, one.entry); if (!BARRED.includes(entry)) kept.push({ ...one, entry }); }
    console.log(`${halte}: ${found.length} places`);
    for (const one of kept) console.log(`${said(one)}; ${wrongAt(all, one.entry) ?? 'le trajet est libre'}\n  ${JSON.stringify(one.entry)}`);
  } else {
    const only = refaire?.split(','), strange = only?.filter((halt) => !regions[halt]) ?? [], styles = only ? Object.keys(PLANS) : style?.split(',') ?? [], missing = styles.filter((one) => !PLANS[one]?.size);
    if (strange.length) throw new Error(`${strange}: no such halt in regions.json`);
    if (!styles.length || missing.length) throw new Error(`--style wants some of ${Object.keys(PLANS)}, whose plans say their « size »${missing.length ? `, not ${missing}` : ''}`);
    const before = JSON.parse(readFileSync(HALTES, 'utf8')), own = new Set(DECORS.filter(({ halt, set }) => halt && !set).map(({ halt }) => halt)), asked = (only ?? Object.keys(regions).filter((halt) => styles.includes(regions[halt]))).sort(), left = asked.filter((halt) => !own.has(halt) && !KEPT.includes(halt)), done = [];
    await onHands(left, Number(coeurs), {}, (one) => { done.push(one); console.log(`${one.halt}: ${one.trial ? `${one.trial}, ${said(one)}` : 'SANS PLACE'}`); });
    const stays = [...before.filter(({ halt, style }) => KEPT.includes(halt) || (only ? !only.includes(halt) : !styles.includes(style))), ...done.filter(({ entry }) => entry).map(({ entry }) => entry)];
    write(stays);
    const reserved = done.filter(({ trial, points }) => trial && (trial !== TRIALS[0].name || points < 0)), none = done.filter(({ trial }) => !trial), sort = (list) => list.sort((a, b) => (a.halt < b.halt ? -1 : 1));
    console.log(`\n${asked.length} haltes : ${done.length - reserved.length - none.length} placées, ${reserved.length} avec réserve, ${none.length} sans place ; ${asked.filter((halt) => KEPT.includes(halt)).length} déjà validée(s), ${asked.filter((halt) => own.has(halt)).length} avec un village à elle(s).`);
    for (const one of sort(reserved)) console.log(`  réserve, ${one.halt} : ${one.trial}, ${said(one)}`);
    for (const { halt, whys } of sort(none)) console.log(`  sans place, ${halt} :\n    ${whys.join('\n    ')}`);
  }
}
