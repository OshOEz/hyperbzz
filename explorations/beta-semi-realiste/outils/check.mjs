// Self-check of the tile maths and of the control map: node outils/check.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { area, decode, drape, inside, longAxis, resample, spans, REF_ALTITUDE } from '../site/js/tile.js';
import { landCover, pack } from '../site/js/cover.js';
const load = (f) => JSON.parse(readFileSync(new URL(`../site/data/${f}.json`, import.meta.url)));
const doc = load('troncon-valensole'), tile = decode(doc), { ground } = tile;

// Same totals as docs/explorations/e3-poids-troncon.md and generator.py.
assert.deepEqual([ground.cols, ground.rows, tile.w, tile.d], [201, 101, 2000, 1000]);
assert.ok(Math.abs(Math.min(...ground.y) + REF_ALTITUDE - 526.9) < 0.05 && Math.abs(Math.max(...ground.y) + REF_ALTITUDE - 610.2) < 0.05, 'relief range');
assert.equal(tile.trees.length, 2286); assert.equal(tile.buildings.length, 895);
const lavender = tile.crops.filter((c) => c.code === 'LAV'), ha = lavender.reduce((s, c) => s + area(c.rings[0]) - c.rings.slice(1).reduce((t, r) => t + area(r), 0), 0) / 1e4;
assert.ok(Math.abs(ha - 19.2) < 0.2, `lavender ${ha} ha`);
for (const list of [tile.trees.map((t) => [t.x, t.z]), ...tile.crops.map((c) => c.rings[0])]) for (const [x, z] of list) assert.ok(Math.abs(x) <= 1000 && Math.abs(z) <= 500);

// Rows stay inside their field; a draped triangle keeps its area and covers no facet twice.
for (const { rings } of lavender) { const axis = longAxis(rings[0]), [ux, uz] = axis, side = rings[0].map(([x, z]) => z * ux - x * uz); for (let v = Math.min(...side) + 1.4; v < Math.max(...side); v += 2.3) for (const [a, b] of spans(rings, axis, v)) { const u = (a + b) / 2; assert.ok(inside(rings, u * ux - v * uz, u * uz + v * ux)); } }
const tri = [[-31, 12, 0], [57, -8, 10], [4, 63, 20]]; let sum = 0; drape(ground, tri, (part) => { sum += area(part); });
assert.ok(Math.abs(sum - area(tri)) < 0.5, `draped area ${sum}`);

// The horizon of E1 and the tile describe the same ground.
const plateau = resample(load('plateau'), { e: -1005, n: -1629, convergence: 0.03798 }, 12000, 125); let gap = 0, n = 0;
for (let j = 0; j < plateau.rows; j++) for (let i = 0; i < plateau.cols; i++) { const x = plateau.x(i), z = plateau.z(j); if (Math.abs(x) <= 1000 && Math.abs(z) <= 500) { gap += Math.abs(plateau.y[j * plateau.cols + i] - ground.height(x, z)); n++; } }
console.log('ok', { lavandeHa: +ha.toFixed(1), plateauGap: +(gap / n).toFixed(2), n });
assert.ok(gap / n < 4, 'the plateau must line up with the tile');
for (const s of tile.streams) { const drop = ground.height(...s.line[0]) - ground.height(...s.line.at(-1)); console.log(s.permanent ? 'permanent' : 'intermittent', drop.toFixed(1)); if (s.permanent) assert.ok(drop >= 0, 'a permanent river must go down'); }

// The dressing may not add anything to the tile: the page serves the very file of E3.
assert.ok(readFileSync(new URL('../site/data/troncon-valensole.json', import.meta.url)).equals(readFileSync(new URL('../../e3-troncon/troncon-valensole.json', import.meta.url))), 'the tile must stay untouched');

// Control map: right field under every texel well inside, right signs, right areas.
const map = landCover(tile, tile.crops), at = (x, z) => Math.floor(z + 500) * 2000 + Math.floor(x + 1000); let texels = 0;
for (let i = 0; i < map.id.length; i++) if (map.id[i] && tile.crops[map.id[i] - 1].code === 'LAV') texels++;
assert.ok(Math.abs(texels / 1e4 - ha) < 0.1, `lavender on the map ${texels / 1e4} ha, in the tile ${ha} ha`);
for (let k = 0; k < 4000; k++) { const x = ((k * 7919) % 19990) / 10 - 999.5 + 0.001, z = ((k * 104729) % 9990) / 10 - 499.5 + 0.001, i = at(x, z), n = tile.crops.findIndex((c) => inside(c.rings, x, z)) + 1; if (Math.abs(map.field[i]) > 1) assert.equal(map.field[i] > 0, n > 0, `field sign at ${x}, ${z}`); if (map.field[i] > 1) assert.equal(map.id[i], n, `field at ${x}, ${z}`); }
for (const { level, width, line } of tile.roads) if (level < 1 && width > 2) for (const [x, z] of line) if (Math.abs(x) < 999 && Math.abs(z) < 499) assert.ok(map.paved[at(x, z)] > 0, `road at ${x}, ${z}`);
assert.deepEqual([...pack([Object.assign(new Float32Array([-4, 0, 9]), { reach: 4 })])], [0, 128, 255]);
console.log('ok', { champs: tile.crops.length, lavandeHaSurLaCarte: +(texels / 1e4).toFixed(1) });
