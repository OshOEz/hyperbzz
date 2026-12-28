import assert from 'node:assert/strict';
import test from 'node:test';
import { placeAt } from '../moteur/src/scene/station.ts';
import line from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import type { Kind } from './kinds.ts';
import { gridConvergence, type Line } from './line.ts';
import { dropAround, optionsAt, terrain, type Option, type Tree } from './sites.ts';
import { Grid, type Point, type Tile } from './tile.ts';

/* ---------- a ground made by hand: one tile, and a straight line over the middle of it, due north ---------- */
const X = 700_000, Y = 6_600_000, MID = 500, S = MID - 9; // the axis of the station of a halt at S is 500 m north of the corner
type Made = { ground?: (x: number, y: number) => number; up?: number; buildings?: Tile['buildings']; basins?: Point[][]; roads?: Tile['roads']; crops?: Tile['crops']; trees?: Tree[] };
/** `ground`: metres from the axis, right and ahead, to an altitude: 100 all over without it. `up`: of the line. Rings, lines and trees: metres from the axis too. */
function made({ ground = () => 100, up = 140, buildings = [], basins = [], roads = [], crops = [], trees = [] }: Made) {
  const cols = 201, step = 5, z = Float32Array.from({ length: cols * cols }, (_, k) => ground(k % cols * step - MID, 1000 - Math.floor(k / cols) * step - MID));
  const move = (points: Point[]): Point[] => points.map(([x, y]) => [X + MID + x, Y + MID + y]);
  const tile: Tile = {
    sources: [], ground: new Grid(X, Y, step, cols, z), streams: [], woods: [], hedges: [], trees: [],
    buildings: buildings.map(b => ({ ...b, rings: b.rings.map(move) })), basins: basins.map(ring => ({ kind: 'Plan d’eau', permanent: true, rings: [move(ring)] })),
    roads: roads.map(r => ({ ...r, line: move(r.line) })), crops: crops.map(c => ({ ...c, rings: c.rings.map(move) })),
  };
  const straight: Line = { id: 'made', version: 1, length: 1000, points: [0, 1000].map(s => ({ s, x: X + MID, y: Y + s, z: up, lon: 0, lat: 0, heading: gridConvergence(X + MID, Y + MID) })) };
  return terrain(straight, key => (key === '700_6600' ? tile : null), () => trees.map(tree => ({ ...tree, x: X + MID + tree.x, y: Y + MID + tree.y })));
}
const box = (west: number, east: number, south = -400, north = 400): Point[] => [[west, south], [east, south], [east, north], [west, north]];
const options = (ground: Made): Partial<Record<Kind, Option>> => Object.fromEntries(optionsAt(made(ground), S).map(o => [o.kind, o]));
const kinds = (ground: Made) => Object.keys(options(ground));
/** Every square metre around that `where` takes: the share that is covered is the same under any floor. */
const metres = (where: (i: number, j: number) => boolean) => { const out: Point[] = []; for (let i = -60; i < 60; i++) for (let j = -60; j < 60; j++) if (where(i, j)) out.push([i, j]); return out; };
const share = (tenths: number) => (i: number, j: number) => ((i * 3 + j * 7) % 10 + 10) % 10 < tenths;
const near = (a: number, b: number, what?: string) => assert.ok(Math.abs(a - b) < 0.02, `${what}: ${a}, not ${b}`);

test('clearing: a flat dry ground, its floors 15 cm over it, right under the quay', () => {
  const { clearing } = options({}); assert.deepEqual(kinds({}), ['clearing']);
  assert.equal(clearing!.gangway, 0); near(clearing!.ride, 38.95); near(clearing!.inn[1], 100.15);
  assert.ok(clearing!.homes.length > 10);
});
test('clearing: 1.1 m of slope under the inn, not 1.4', () => {
  const slope = (rise: number): Made => ({ ground: (_, ahead) => 100 - ahead * rise / 5.7 });
  assert.deepEqual(kinds(slope(1.1)), ['clearing']); assert.deepEqual(kinds(slope(1.4)), []);
});
test('clearing: a road that has a width closes it, a path does not; lavender in rows does, a vine does not; nor may it stand on water', () => {
  const roads = (width: number): Made => ({ roads: Array.from({ length: 60 }, (_, i) => ({ kind: 'Route', width, level: 0, line: [[-90 + i * 3, -100], [-90 + i * 3, 100]] })) });
  assert.deepEqual(kinds(roads(3)), []); assert.deepEqual(kinds(roads(0)), ['clearing']);
  const crop = (code: string): Made => ({ crops: [{ code, axis: 0, rings: [box(-100, 100)] }] });
  assert.deepEqual(kinds(crop('LAV')), []); assert.deepEqual(kinds(crop('VRC')), ['clearing']);
  assert.ok(!kinds({ basins: [box(-100, 100)] }).includes('clearing'));
});
test('mast: a clearing more than 60 m down', () => {
  assert.deepEqual(kinds({ up: 161 }), ['clearing']); assert.deepEqual(kinds({ up: 161.1 }), ['mast']);
  assert.deepEqual(kinds({ up: 175, basins: [box(-100, 100)] }), []); // every other ride is of 60 m at most
});
test('stilts: 2.2 m over the water; barge: 60 m of it at the narrowest, and a deck 1.6 m lower', () => {
  const water = (wide: number): Made => ({ basins: [box(-60, -60 + wide)] });
  assert.deepEqual(kinds(water(59)).filter(kind => kind !== 'clearing'), ['stilts']); assert.deepEqual(kinds(water(61)).filter(kind => kind !== 'clearing'), ['stilts', 'barge']);
  const { stilts, barge } = options(water(80)); near(stilts!.inn[1], 102.2); near(barge!.inn[1], 100.6); near(barge!.ride - stilts!.ride, 1.6);
  assert.ok(!kinds({ basins: [box(-60, 40)], up: 162.5 }).includes('barge')); assert.ok(kinds({ basins: [box(-60, 40)], up: 162.5 }).includes('stilts')); // 59.4 m, and 61 for the deck
});
test('roofs: 60 % of the floor over them; 6 m between two of them under the inn, not 7; 3 m high when it is not known', () => {
  const some = (tenths: number): Made => ({ buildings: metres(share(tenths)).map(([i, j]) => ({ kind: 'Indifférenciée', height: 5, rings: [box(i, i + 1, j, j + 1)] })) });
  assert.ok(kinds(some(7)).includes('roofs')); assert.ok(!kinds(some(5)).includes('roofs'));
  const strips = (more: number): Made => ({ buildings: Array.from({ length: 60 }, (_, i) => ({ kind: 'Indifférenciée', height: i % 2 ? 5 : 5 + more, rings: [box(-90 + i * 2, -88 + i * 2)] })) });
  assert.ok(kinds(strips(6)).includes('roofs')); assert.ok(!kinds(strips(7)).includes('roofs'));
  near(options({ buildings: [{ kind: 'Indifférenciée', height: 0, rings: [box(-90, 90)] }] }).roofs!.inn[1], 104.8);
});
test('canopy: half of the floor in the crowns; 14 m between two tops under the inn, not 15', () => {
  const trees = (where: (i: number, j: number) => boolean, height: (i: number) => number): Made => ({ trees: metres(where).map(([i, j]) => ({ x: i + 0.5, y: j + 0.5, r: 0.5, height: height(i) })) });
  assert.ok(kinds(trees(share(6), () => 10)).includes('canopy')); assert.ok(!kinds(trees(share(4), () => 10)).includes('canopy'));
  const two = (more: number) => trees(() => true, i => (i % 2 ? 5 : 5 + more));
  assert.ok(kinds(two(14)).includes('canopy')); assert.ok(!kinds(two(15)).includes('canopy'));
  near(options(trees(() => true, () => 10)).canopy!.inn[1], 110.3);
});
test('ledge: 2.7 m of slope under the inn, not 2.5', () => {
  const slope = (rise: number): Made => ({ ground: (_, ahead) => 100 - ahead * rise / 5.7 });
  assert.deepEqual(kinds(slope(2.7)), ['ledge']); assert.deepEqual(kinds(slope(2.5)), []);
});

test('the gangway: a landing 34 m away is found, not one at 38; it goes 1.5 m over all it crosses', () => {
  const beyond = (metres: number, trees: Tree[] = []): Made => ({ basins: [box(-7.4 - metres + 2.7, 200)], trees }); // dry on the left only
  near(options(beyond(34)).clearing!.gangway, 34); assert.equal(options(beyond(38)).clearing, undefined);
  const hedge = (top: number): Tree[] => Array.from({ length: 80 }, (_, j) => ({ x: -20, y: (j - 40) * 2, r: 3, height: top - 100 })); // the quay is at 139.1
  near(options(beyond(34, hedge(137.5))).clearing!.gangway, 34); assert.equal(options(beyond(34, hedge(137.7))).clearing, undefined);
});
test('the inn is 3.6 m under the quay at least', () => {
  assert.deepEqual(kinds({ up: 104.7 }), ['clearing']); assert.deepEqual(kinds({ up: 104.6 }), []);
});
test('four homes: three places are not enough', () => {
  const places: Point[] = [[-20, 8], [-12, 8], [-4, 8], [-12, 17]]; // each one holds one home, not two
  const dry = (homes: Point[]) => (x: number, y: number) => (x > -12 && x < -6 && y > -9 && y < -2) || (x > -9 && x < -5 && y > -2 && y < 3) || homes.some(([a, b]) => Math.max(Math.abs(x - a), Math.abs(y - b)) < 3);
  const island = (homes: Point[]): Made => ({ roads: metres((i, j) => !dry(homes)(i + 0.5, j + 0.5)).map(([i, j]) => ({ kind: 'Route', width: 0.1, level: 0, line: [[i + 0.5, j + 0.4], [i + 0.5, j + 0.6]] })), basins: [box(-400, -60), box(60, 400), box(-60, 60, -400, -60), box(-60, 60, 60, 400)] });
  assert.equal(options(island(places)).clearing?.homes.length, 4); assert.equal(options(island(places.slice(0, 3))).clearing, undefined);
});
test('off the tiles nothing holds, and nothing throws', () => {
  assert.deepEqual(optionsAt(terrain(made({}) && { id: 'off', version: 1, length: 1000, points: [0, 1000].map(s => ({ s, x: X, y: Y + s, z: 140, lon: 0, lat: 0, heading: 0 })) }, () => null, () => []), S), []);
});
test('how far the ground falls around', () => {
  near(dropAround(made({ ground: x => 100 + x / 5 }), S), 60); near(dropAround(made({}), S), 0);
});

test('a place of a site is a place of the game', () => {
  const real = terrain(line, () => null, () => []);
  for (const s of [0, 25_000, 114_100, 242_000, 301_600]) for (const [right, ahead] of [[0, 0], [-7.4, 1.4], [-35, -20], [12, 28]]) {
    const ours = real.map(s, right, ahead), pose = placeAt(line, s, [right, 0, ahead]);
    assert.ok(Math.hypot(ours.x - pose.x, ours.y - pose.y, ours.z - pose.z) < 0.001, `${s} m, ${right} right, ${ahead} ahead`);
  }
});
