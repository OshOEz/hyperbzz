// Looks for the place of the whole village of a style beside a halt, among the real tiles: the best ones first, each with the entry that referentiel/haltes.json wants.
//   node outils/places.mjs paris-sens paris --style zinc --size 1.5 [--garde 5]
// Refused: water under the buildings or the gardens, the tube over the village or within CLEAR metres of it, a tile that the line does not have, a tall church or castle that would go, a roof on the way from the station to the tower. Then points: near enough, its front to the station, level, room around it, on one tile.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { spotAt } from '../commun/decor.ts';
import { pointAt } from '../commun/line.ts';
import { decodeTile, tileKey } from '../commun/tile.ts';
import { PLANS, placed, settle } from '../moteur/src/build/decor.ts';
import { spans } from '../moteur/src/build/ground.ts';
import { STYLES } from '../moteur/src/build/styles.ts';
import { modelOf } from '../moteur/src/build/views.ts';
import { AXIS } from '../moteur/src/acts/act.ts';
import { perchOf } from '../moteur/src/scene/perch.ts';
import { perchOn, placeAt } from '../moteur/src/scene/station.ts';

const REACH = 320, STEP = 10, TURN = 10, CELL = 5; // metres from the station to the middle of the village, between two trials, degrees between two of them, metres of a cell of the maps
const CLEAR = 4, MARGIN = 40, LEAST = 10, BANK = 8, WAY = 14, RIDGE = 5; // metres: from the tube to the core; of land around the core at most and at least; that the land keeps to the water, for its slope; to each side of her way to the tower, where no tree stands, nor between the station and the front of the village; of the highest ridge over its eave
/** Points lost: for each metre from the station to its nearest wall over GOOD, for each degree its front looks away from the station, for each metre between its highest and its lowest ground, for each metre of margin that lacks, for a second tile. */
const LOST = { far: 0.25, aside: 0.8, uneven: 4, narrow: 0.25, edge: 6 }, GOOD = 60;

const { positionals: [id, halt], values: { style, size, garde } } = parseArgs({ allowPositionals: true, options: { style: { type: 'string' }, size: { type: 'string', default: '1' }, garde: { type: 'string', default: '5' } } });
if (!halt || !PLANS[style] || !(Number(size) > 0)) throw new Error(`node outils/places.mjs <line> <halt> --style ${Object.keys(PLANS).join(' | ')} [--size 1.5]`);
const LINES = new URL('../referentiel/lignes/', import.meta.url), read = (path) => JSON.parse(readFileSync(new URL(path, LINES), 'utf8'));
const line = read(`${id}/ligne.json`), village = read(`${id}/villages.json`).find((one) => one.id === halt), station = placeAt(line, village.s, AXIS), available = read(`${id}/carreaux.json`).tiles;

/* ---------- the maps around the station: the height, the metres to the nearest water */
const HALF = REACH + 300, n = 2 * HALF / CELL, west = station.x - HALF, south = station.y - HALF, tiles = new Map();
for (let i = Math.floor(west / 1000); i <= Math.floor((west + 2 * HALF) / 1000); i++) for (let j = Math.floor(south / 1000); j <= Math.floor((south + 2 * HALF) / 1000); j++) { const key = tileKey(i, j); if (available[key]) tiles.set(key, decodeTile(read(`../carreaux/${key}.json`))); }
const dry = new Float32Array(n * n).fill(Infinity), high = new Float32Array(n * n).fill(NaN), roofs = new Float32Array(n * n).fill(-Infinity), cell = (x, y) => { const i = Math.floor((x - west) / CELL), j = Math.floor((y - south) / CELL); return i >= 0 && j >= 0 && i < n && j < n ? j * n + i : -1; };
for (const [key, tile] of tiles) {
  const [x0, y0] = key.split('_').map((km) => km * 1000);
  for (let x = Math.max(x0, west) + CELL / 2; x < Math.min(x0 + 1000, west + 2 * HALF); x += CELL) for (let y = Math.max(y0, south) + CELL / 2; y < Math.min(y0 + 1000, south + 2 * HALF); y += CELL) high[cell(x, y)] = tile.ground.height(x, y);
  for (const { rings, height } of tile.buildings) for (let y = Math.max(y0, south) + CELL / 2; y < Math.min(y0 + 1000, south + 2 * HALF); y += CELL) for (const [a, b] of spans(rings, [1, 0], y)) for (let x = a; x <= b; x += CELL / 2) { const at = cell(x, y); if (at >= 0) roofs[at] = Math.max(roofs[at], tile.ground.height(x, y) + height + RIDGE); }
  for (const { rings } of tile.basins) for (let y = Math.max(y0, south) + CELL / 2; y < Math.min(y0 + 1000, south + 2 * HALF); y += CELL) for (const [a, b] of spans(rings, [1, 0], y)) for (let x = a; x <= b; x += CELL / 2) { const at = cell(x, y); if (at >= 0) dry[at] = 0; }
  for (const { line: way } of tile.streams) for (let i = 1; i < way.length; i++) { const [[a, b], [c, d]] = [way[i - 1], way[i]], steps = Math.ceil(Math.hypot(c - a, d - b) / 2) || 1; for (let k = 0; k <= steps; k++) { const at = cell(a + (c - a) * k / steps, b + (d - b) * k / steps); if (at >= 0) dry[at] = 0; } }
}
for (const [from, to, by] of [[0, n * n, 1], [n * n - 1, -1, -1]]) for (let k = from; k !== to; k += by) { const i = k % n; for (const [di, dj, far] of [[1, 0, 1], [-1, 1, Math.SQRT2], [0, 1, 1], [1, 1, Math.SQRT2]]) { const a = i - by * di, at = k - by * (di + dj * n); if (a >= 0 && a < n && at >= 0 && at < n * n) dry[k] = Math.min(dry[k], dry[at] + far * CELL); } }
const MONUMENT = /^(Eglise|Chapelle|Château|Tour, donjon|Arène|Monument|Arc)/, TALL = 15, proud = [...tiles.values()].flatMap(({ buildings }) => buildings).filter(({ kind, height }) => MONUMENT.test(kind) && height >= TALL).flatMap(({ rings }) => rings[0]);

/** The outline around points, without a hollow (Andrew's monotone chain). */
const hull = (points) => { const half = (list) => { const out = []; for (const p of list) { while (out.length > 1 && (out.at(-1)[0] - out.at(-2)[0]) * (p[1] - out.at(-2)[1]) <= (out.at(-1)[1] - out.at(-2)[1]) * (p[0] - out.at(-2)[0])) out.pop(); out.push(p); } return out.slice(0, -1); }, all = points.toSorted((a, b) => a[0] - b[0] || a[1] - b[1]); return [...half(all), ...half(all.toReversed())]; };

/* ---------- every line that comes near, every 5 m */
const tube = readdirSync(LINES).filter((one) => existsSync(new URL(`${one}/ligne.json`, LINES))).flatMap((one) => {
  const { points } = read(`${one}/ligne.json`);
  return points.flatMap((p, i) => { const q = points[i + 1]; return !q || Math.hypot(p.x - station.x, p.y - station.y) > HALF * 1.5 ? [] : Array.from({ length: 20 }, (_, k) => [p.x + (q.x - p.x) * k / 20, p.y + (q.y - p.y) * k / 20]); });
});

const { core } = PLANS[style], cards = STYLES[style].pieces, times = Number(size), found = [], flat = { grid: { x: 0, y: 0 }, height: () => 0 };
for (let dx = -REACH; dx <= REACH; dx += STEP) for (let dy = -REACH; dy <= REACH; dy += STEP) for (let heading = 0; heading < 360; heading += TURN) {
  const x = Math.round(station.x + dx), y = Math.round(station.y + dy), stay = { halt, style, x, y, heading, size: times }, [left, right, back, front] = core.map((v) => v * times), at = (a, b) => spotAt(stay, [a, b]);
  /** The least of a map over a rectangle of its axes, NaN out of the tiles. */
  const over = (map, [a, b, c, d], pick) => { let out = null; for (let u = a; u < b + 9.9; u += 10) for (let v = c; v < d + 9.9; v += 10) { const k = cell(...at(Math.min(u, b), Math.min(v, d))), value = k < 0 ? NaN : map[k]; if (Number.isNaN(value)) return NaN; out = out === null ? value : pick(out, value); } return out; };
  const shore = over(dry, [left, right, back, front], Math.min);
  if (!(shore >= LEAST + BANK)) continue;
  const a = heading * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), axes = (p, q) => [(q - y) * s - (p - x) * c, (p - x) * s + (q - y) * c], within = (points, [a, b, d, e]) => points.some(([p, q]) => { const [u, v] = axes(p, q); return u > a && u < b && v > d && v < e; });
  if (within(tube, [left - CLEAR, right + CLEAR, back - CLEAR, front + CLEAR])) continue;
  const margin = [[-1, 0, 0, 0], [0, 1, 0, 0], [0, 0, -1, 0], [0, 0, 0, 1]].map((way) => { let m = MARGIN; while (m > LEAST && !(over(dry, [left, right, back, front].map((v, i) => v + way[i] * m), Math.min) >= BANK)) m -= 5; return m; });
  const land = [left - margin[0], right + margin[1], back - margin[2], front + margin[3]], wet = over(dry, land, Math.min);
  if (!(wet > 0) || within(proud, land)) continue; // a corner in the water
  const walls = placed(settle({ ...stay, z: 0, margin }), flat, (name) => modelOf(cards[name].file)).flatMap(({ foot }) => foot.map(([a, b]) => [a, -b])), least = (points) => { let far = Infinity; for (const [a, b] of points) for (const [c, d] of walls) far = Math.min(far, Math.hypot(a - c, b - d)); return far; };
  const heights = []; for (let u = left; u <= right; u += 10) for (let v = back; v <= front; v += 10) heights.push(high[cell(...at(u, v))]);
  const z = Math.round(heights.sort((a, b) => a - b)[heights.length >> 1] * 10) / 10, ledge = perchOn(line, village.s, perchOf(settle({ ...stay, z, margin }))).place;
  const way = Array.from({ length: 41 }, (_, k) => placeAt(line, village.s, ledge.map((v) => v * k / 40))), beside = way.filter((_, k) => k % 5 === 0).flatMap(({ x: p, y: q }) => [[-WAY, 0], [WAY, 0], [0, -WAY], [0, WAY]].map(([e, f]) => axes(p + e, q + f))); // as the acts go, in the axes of the station: the line turns, and so does she
  if (way.some(({ x: p, y: q, z: up }, k) => { const [u, v] = axes(p, q); return k > 3 && !(u > land[0] && u < land[1] && v > land[2] && v < land[3]) && [[0, 0], [-CELL, 0], [CELL, 0], [0, -CELL], [0, CELL]].some(([e, f]) => roofs[cell(p + e, q + f)] > up - 3); })) continue;
  const felled = [hull([...beside, [left, front], [right, front]]).map((spot) => spot.map(Math.round))];
  const far = least([[station.x, station.y]]), to = Math.atan2(station.x - x, station.y - y) * 180 / Math.PI, aside = Math.abs(((to - heading) % 360 + 540) % 360 - 180), uneven = over(high, land, Math.max) - over(high, land, Math.min);
  const corners = [[land[0], land[2]], [land[1], land[2]], [land[1], land[3]], [land[0], land[3]]].map(([a, b]) => at(a, b)), across = new Set(corners.map(([a, b]) => tileKey(Math.floor(a / 1000), Math.floor(b / 1000)))).size > 1;
  const points = 100 - LOST.far * Math.max(0, far - GOOD) - LOST.aside * aside - LOST.uneven * Math.max(0, uneven - 2) - LOST.narrow * margin.reduce((sum, m) => sum + MARGIN - m, 0) - (across ? LOST.edge : 0);
  found.push({ points, far, aside, uneven, across, entry: { ...stay, z, margin, slope: Math.round(Math.min(60, Math.max(BANK, wet))), felled } });
}
found.sort((a, b) => b.points - a.points);
const kept = []; for (const one of found) if (kept.length < Number(garde) && kept.every(({ entry }) => Math.hypot(entry.x - one.entry.x, entry.y - one.entry.y) > 60)) kept.push(one);
console.log(`${halt}: ${found.length} places hold, the ground under the station is at ${high[cell(station.x, station.y)].toFixed(1)} m, the tube at ${pointAt(line, village.s).z} m`);
for (const { points, far, aside, uneven, across, entry } of kept) console.log(`${points.toFixed(0)} points: ${far.toFixed(0)} m from the station, front ${aside.toFixed(0)}° away from it, ${uneven.toFixed(1)} m of relief${across ? ', over the edge of a tile' : ''}\n  ${JSON.stringify(entry)}`);
if (!kept.length) process.exitCode = 1;
