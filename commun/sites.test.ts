import assert from 'node:assert/strict';
import test from 'node:test';
import { placeAt } from '../moteur/src/scene/station.ts';
import line from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import type { Kind } from './kinds.ts';
import { gridConvergence, type Line } from './line.ts';
import { balance, balanceOfNetwork, choose, dropAround, HOME, INN, LANDING, optionsAt, siteOf, terrain, type Option, type Station, type Tree } from './sites.ts';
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
  const slope = (rise: number): Made => ({ ground: (_, ahead) => 100 + ahead * rise / 5.7 }); // down behind her: the other way the view would be in the slope
  assert.deepEqual(kinds(slope(-2.7)), []); assert.deepEqual(kinds(slope(2.7)), ['ledge']); assert.deepEqual(kinds(slope(2.5)), []);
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
test('the inn never stands where the carrier lands, even with no room behind', () => {
  for (const back of [-12, -8, -6, -5, -4, -3]) for (const { inn, foot } of optionsAt(made({ basins: [box(-400, 400, -400, back)] }), S)) {
    assert.ok(inn[0] + INN[1] <= foot[0] + LANDING[0] || inn[0] + INN[0] >= foot[0] + LANDING[1] || inn[2] + INN[3] <= foot[2] + LANDING[2], `${back}: ${inn}, ${foot}`);
  }
});
/** Roads everywhere but under the carrier, the inn and some places: `ground`, `trees` and `more` of them if asked. */
const places: Point[] = [[-20, 8], [-12, 8], [-4, 8], [-12, 17]]; // each one holds one home, not two
const dry = (homes: Point[]) => (x: number, y: number) => (x > -12 && x < -6 && y > -9 && y < -2) || (x > -9 && x < -5 && y > -2 && y < 3) || homes.some(([a, b]) => Math.max(Math.abs(x - a), Math.abs(y - b)) < 3);
const island = (homes: Point[], { more = () => false, ...made }: Made & { more?: (x: number, y: number) => boolean } = {}): Made => ({ ...made, roads: metres((i, j) => !dry(homes)(i + 0.5, j + 0.5) && !more(i + 0.5, j + 0.5)).map(([i, j]) => ({ kind: 'Route', width: 0.1, level: 0, line: [[i + 0.5, j + 0.4], [i + 0.5, j + 0.6]] })), basins: [box(-400, -60), box(60, 400), box(-60, 60, -400, -60), box(-60, 60, 60, 400)] });
test('four homes: three places are not enough', () => {
  assert.equal(options(island(places)).clearing?.homes.length, 4); assert.equal(options(island(places.slice(0, 3))).clearing, undefined);
  const strip = (x: number, y: number) => x > -4 && x < -1 && y > 12 && y < 26; // 3 m wide: an emblem holds there, a home does not
  assert.equal(options(island(places.slice(0, 3), { more: strip })).clearing, undefined); assert.equal(options(island(places, { more: strip })).clearing?.homes.length, 4);
});
test('the homes are 14 m above or below the inn at most', () => {
  const far: Point[] = [[-20, 14], [-12, 14], [-4, 14], [-12, 22]], below = (metres: number) => options(island(far, { ground: (_, ahead) => (ahead >= 10 ? 100 - metres : 100) }));
  assert.equal(below(13.9).clearing?.homes.length, 4); assert.equal(below(14.1).clearing, undefined);
});
test('the view at rest is over all that is under it, 0.3 m over the chair at least', () => {
  const behind = (height: number) => options(island(places, { trees: metres((i, j) => i > -16 && i < 0 && j > -16 && j < -10).map(([x, y]) => ({ x: x + 0.5, y: y + 0.5, r: 0.5, height })) }));
  assert.ok(behind(1.65).clearing); assert.equal(behind(1.75).clearing, undefined); // the floor is at 0.15, and nothing may reach 1.55 over it
});
/** One tree, `away` metres from the chair of the inn that stands right behind the carrier, where the view is once it has turned by some degrees. */
const inn: Point = [-9.4, -6.6], pole = (degrees: number, away: number): Tree => { const way = 0.5 + degrees * Math.PI / 180; return { x: inn[0] + away * Math.sin(way), y: inn[1] - away * Math.cos(way), r: 1, height: 9 }; };
const alone = (trees: Tree[]) => { const t = made({ trees, basins: [box(-400, -12.5), box(-6.3, 400, -400, -1), box(-400, 400, -400, -8.6)] }), option = optionsAt(t, S).find(o => o.kind === 'clearing'); return { option, site: option && siteOf(t, S, option) }; }; // dry under that inn, and ahead
test('an inn whose view is free straight ahead but shut 20 or 40 degrees aside is refused, not one that is shut at 90', () => {
  const at = (option?: Option) => option && option.inn.filter((_, axis) => axis !== 1).map(v => Math.round(v * 10) / 10);
  const [here, ...others] = [[pole(90, 6)], [], ...[-40, -20, 20, 40].map(degrees => [pole(degrees, 5.2)])].map(trees => at(alone(trees).option));
  assert.deepEqual([here, others[0]], [inn, inn]); for (const other of others.slice(1)) assert.notDeepEqual(other, inn);
});
test('the view turns until a tree, and all around on bare ground', () => {
  const turn = (...trees: Tree[]) => alone(trees).site!.turn;
  assert.equal(turn(), undefined); assert.ok(!('turn' in alone([]).site!));
  assert.deepEqual(turn(pole(150, 6)), [-180, 130]); assert.deepEqual(turn(pole(-100, 6), pole(150, 6)), [-80, 130]); assert.deepEqual(turn(pole(180, 6)), [-160, 160]);
});
test('under the tube, no floor is less than 7.9 m down; beside it, 3.2 m under the quay is enough', () => {
  const under = (up: number) => { const t = made({ basins: [box(-400, 400)], up }), option = optionsAt(t, S).find(o => o.kind === 'stilts')!; return siteOf(t, S, option)!.homes.filter(({ at: [right] }) => right + HOME[1] > -3.3); };
  assert.ok(under(110.2).length); assert.equal(under(110).length, 0); // 8.0 m over a floor on stilts, and 7.8
});
test('on roofs and in the crowns, 6 m and 14 m between two tops under a home too', () => {
  const steps = (more: number): Made => ({ buildings: [{ kind: 'Indifférenciée', height: 5, rings: [box(-90, 90, -90, 3)] }, ...Array.from({ length: 60 }, (_, i) => ({ kind: 'Indifférenciée', height: i % 2 ? 5 : 5 + more, rings: [box(-90 + i * 2, -88 + i * 2, 3, 90)] })), ...[box(-400, -90), box(90, 400)].map(ring => ({ kind: 'Indifférenciée', height: 60, rings: [ring] }))] });
  const ahead = (more: number) => options(steps(more)).roofs?.homes.filter(([, , y]) => y > 6).length ?? 0;
  assert.ok(ahead(6)); assert.equal(ahead(7), 0);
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

/* ---------- the choice, and the balance ---------- */
/** A station, from what it allows: kinds, with metres of gangway when there are some. A mast has 80 m of ride. */
const station = (id: string, allows: Partial<Record<Kind, number>>, drop = 0, mast = 80): Station => ({ id, drop, air: true, options: Object.entries(allows).map(([kind, gangway]) => ({ kind: kind as Kind, gangway, ride: kind === 'mast' ? mast : 20 })) });
const chosen = (...args: Parameters<typeof choose>) => choose(...args).kinds;

test('the great mast goes to the longest ride, and there is one', () => {
  assert.deepEqual(chosen([station('a', { mast: 0, clearing: 0 }, 0, 70), station('b', { mast: 0 }, 0, 90), station('c', { roofs: 0 })]), ['clearing', 'mast', 'roofs']);
  assert.deepEqual(chosen([station('a', { mast: 0, clearing: 0 })], { mast: 10 }), ['clearing']); // ten on the network
});
test('in the air: where nothing else holds first, then where the ground falls the most and two kinds hold, never two in a row; one village in eight', () => {
  const four = (a: Station, b: Station) => [a, b, station('c', { clearing: 0, stilts: 0 }, 5), station('d', { canopy: 0, roofs: 0 }, 4)];
  assert.deepEqual(chosen(four(station('a', { roofs: 0, ledge: 0 }, 90), station('b', {})))[1], 'air');
  assert.equal(chosen(four(station('a', { roofs: 0, ledge: 0 }, 90), station('b', {}))).filter(kind => kind === 'air').length, 1);
  assert.deepEqual(chosen(four(station('a', { roofs: 0 }, 90), station('b', { ledge: 0, canopy: 0 }, 50)))[1], 'air'); // a allows one kind alone
  const all = Array.from({ length: 16 }, (_, i) => station(`v${i}`, { clearing: 0, roofs: 0, canopy: 0, stilts: 0 }, 100 - i)), kinds = chosen(all);
  assert.deepEqual(kinds.flatMap((kind, i) => (kind === 'air' ? [i] : [])), [0, 2]);
  assert.ok(!chosen(all, {}, ['air']).slice(0, 1).includes('air'));
});
test('in the air: only where it has room, and never over the range', () => {
  const both = { clearing: 0, canopy: 0 }, four = [{ ...station('a', both, 90), air: false }, station('b', both, 50), station('c', { roofs: 0 }), station('d', both, 10)];
  assert.deepEqual(chosen(four).indexOf('air'), 1); assert.deepEqual(choose([{ ...station('a', {}), air: false }]), { kinds: ['air'], told: ['a: nothing holds there, not even in the air'] });
  const airs = (n: number) => chosen(Array.from({ length: n }, (_, i) => station(`v${i}`, { ...both, roofs: 0, stilts: 0 }, i % 7))).filter(kind => kind === 'air').length;
  assert.deepEqual([3, 4, 8, 12, 13, 14, 16, 20].map(airs), [0, 1, 1, 1, 1, 2, 2, 3]);
});
test('neither the kind of the one before, nor that of the one after when it allows no other; the lines around count', () => {
  const both = { clearing: 0, canopy: 0 };
  assert.deepEqual(chosen([station('a', both), station('b', { canopy: 0 })]), ['clearing', 'canopy']);
  assert.deepEqual(chosen([station('a', both), station('b', both)]), ['canopy', 'clearing']);
  assert.deepEqual(chosen([station('a', both)], {}, ['canopy']), ['clearing']); assert.deepEqual(chosen([station('a', both)], {}, [], ['canopy']), ['clearing']);
  assert.deepEqual(chosen([station('a', { ...both, roofs: 0 })], {}, ['canopy', 'roofs']), ['clearing']); // two lines end here
});
test('the note: 24 m of gangway weigh as much as a village of the same kind; the network weighs too; then the rarest', () => {
  assert.deepEqual(chosen([station('a', { canopy: 20, clearing: 0 })]), ['clearing']);
  assert.deepEqual(chosen([station('a', { canopy: 0 }), station('b', { roofs: 0 }), station('c', { canopy: 0, clearing: 23 })]), ['canopy', 'roofs', 'clearing']);
  assert.deepEqual(chosen([station('a', { canopy: 0, clearing: 0 })], { canopy: 5, roofs: 5 }), ['clearing']);
  assert.deepEqual(chosen([station('a', { clearing: 0, roofs: 0, canopy: 0, stilts: 0, barge: 0, ledge: 0 })]), ['ledge']);
});
test('no kind over its cap: a third of eight villages or more, two of four to seven, one otherwise; when nothing is left, it says so', () => {
  const pair = (near: Kind, far: Kind) => station('x', { [near]: 0, [far]: 36 });
  assert.deepEqual(chosen([pair('clearing', 'roofs'), station('x', { canopy: 0 }), pair('clearing', 'roofs')]), ['clearing', 'canopy', 'roofs']); // 3 villages, one of each
  const line = Array.from({ length: 10 }, (_, i) => (i % 2 ? station(`v${i}`, { canopy: 0, ledge: 1, stilts: 2 }) : station(`v${i}`, { clearing: 0, roofs: 36 })));
  const { kinds, told } = choose(line); assert.ok(kinds.filter(kind => kind === 'clearing').length <= 3); assert.deepEqual(told, []);
  assert.deepEqual(choose([station('a', { clearing: 0 }), station('b', { clearing: 0 })]), { kinds: ['clearing', 'clearing'], told: ['a: as the next one, which allows no other', 'b: the same as its neighbour'] });
  const full = choose([station('a', { clearing: 0 }), station('b', { clearing: 0, roofs: 0 }), station('c', { roofs: 0 })]); // three villages, one of each at most
  assert.deepEqual(full, { kinds: ['clearing', 'roofs', 'roofs'], told: ['b: as the next one, which allows no other', 'c: the same as its neighbour'] });
  const capped = choose([station('a', { clearing: 0 }), station('x', { canopy: 0 }), station('b', { clearing: 0, roofs: 0 })], {}, [], ['roofs']);
  assert.deepEqual(capped, { kinds: ['clearing', 'canopy', 'clearing'], told: ['b: over the cap'] });
});
test('the same stations always give the same kinds, and none gives none', () => {
  const some = [station('a', { clearing: 0, canopy: 3 }, 4), station('b', { roofs: 1, stilts: 2 }, 4), station('c', { barge: 0, stilts: 0 }, 4), station('d', {}, 4)];
  assert.deepEqual(choose(some), choose(structuredClone(some))); assert.deepEqual(choose([]), { kinds: [], told: [] });
});

/** The sixteen of the conception. */
const line16: Kind[] = ['clearing', 'air', 'canopy', 'barge', 'roofs', 'canopy', 'stilts', 'roofs', 'clearing', 'roofs', 'clearing', 'air', 'ledge', 'clearing', 'mast', 'roofs'];
const instead = (changes: Record<number, Kind>) => line16.map((kind, i) => changes[i] ?? kind);
test('balance: sixteen villages in range have nothing to say', () => {
  assert.deepEqual(balance(line16), { levels: { low: 44, middle: 44, high: 13 }, wrong: [], told: [] });
});
test('balance: over the range a sentence is due, over the limit a station moves', () => {
  const nine = balance(instead({ 5: 'stilts', 6: 'canopy', 7: 'barge', 11: 'stilts' })); assert.equal(nine.levels.low, 56); assert.deepEqual([nine.wrong, nine.told.map(said => said.split(':')[0])], [[], ['low']]);
  const eleven = balance(instead({ 1: 'stilts', 2: 'barge', 3: 'stilts', 5: 'stilts', 7: 'barge' })); assert.equal(eleven.levels.low, 69); assert.ok(eleven.wrong.some(said => said.startsWith('low:')));
  const few = balance(['clearing', 'stilts', 'barge', 'stilts', 'clearing', 'canopy', 'barge', 'air']); assert.ok(few.wrong.some(said => said.startsWith('middle:'))); // 13 %, under 25
});
test('balance: shorter lines', () => {
  assert.ok(balance(['clearing', 'stilts', 'barge', 'stilts', 'clearing']).wrong.some(said => said.startsWith('middle:')));
  assert.deepEqual(balance(['clearing', 'roofs', 'barge', 'canopy', 'air']), { levels: { low: 40, middle: 40, high: 20 }, wrong: [], told: [] });
  assert.ok(balance(['clearing', 'air', 'roofs', 'air']).wrong.some(said => said.startsWith('high:')));
  assert.deepEqual(balance(['clearing', 'roofs', 'clearing', 'canopy', 'clearing', 'roofs']).told.map(said => said.split(':')[0]), ['clearing']);
  assert.ok(balance(['roofs', 'roofs']).wrong.some(said => said.startsWith('roofs:')));
  assert.deepEqual(balance(['clearing', 'roofs', 'clearing']).told.map(said => said.split(':')[0]), ['clearing', 'kinds']);
  assert.deepEqual([balance(['roofs']).wrong, balance(['roofs']).told, balance(['air']).told.length], [[], [], 1]);
});
test('balance: two masts on a line, or the same kind on both sides of a node', () => {
  assert.ok(balance(['mast', 'roofs', 'mast', 'canopy']).wrong.some(said => said.startsWith('mast:')));
  assert.ok(balance(['clearing', 'roofs'], ['clearing']).wrong.length); assert.ok(balance(['clearing', 'roofs'], [], ['roofs']).wrong.length); assert.equal(balance(['clearing', 'roofs'], ['roofs'], ['clearing']).wrong.length, 0);
});
test('a quarter: of a line between, at least; of the network, one kind at most', () => {
  const of = (middle: number) => balance(Array.from({ length: 8 }, (_, i) => (i < middle ? (['roofs', 'canopy'] as const)[i % 2] : (['clearing', 'stilts', 'barge', 'air'] as const)[i % 4]))).wrong.some(said => said.startsWith('middle:'));
  assert.deepEqual([of(2), of(1)], [false, true]);
  const net = (times: number) => balanceOfNetwork([[...Array<Kind>(times).fill('clearing'), ...Array<Kind>(12 - times).fill('roofs')]]).told.some(said => said.startsWith('clearing:'));
  assert.deepEqual([net(3), net(4)], [false, true]);
});
test('balance of the network: the sixteen alone are in range; a small one is only told, one of forty villages is held', () => {
  assert.deepEqual(balanceOfNetwork([line16]), { levels: { low: 44, middle: 44, high: 13 }, wrong: [], told: [] });
  const wet: Kind[] = Array.from({ length: 10 }, (_, i) => (i % 2 ? 'stilts' : 'clearing'));
  assert.equal(balanceOfNetwork([wet]).wrong.length, 0); assert.ok(balanceOfNetwork([wet]).told.length);
  assert.ok(balanceOfNetwork([wet, wet, wet, wet]).wrong.some(said => said.startsWith('low:')));
});
