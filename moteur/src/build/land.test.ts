import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { ShapeUtils, Vector2 } from 'three';
import { spotAt, tileOf, type Decor, type Spot } from '../../../commun/decor.ts';
import { Grid, decodeTile, type Point, type Tile } from '../../../commun/tile.ts';
import { DECORS, NEAR, localAt, placed } from './decor.ts';
import { dress } from './dressing.ts';
import { DURANCE } from './durance.fake.ts';
import { Cover, EVEN, Ground, SIDE, Sheet, area, decks, localise, pen, soil, spans, strip, type P } from './ground.ts';
import { buildTile, buildTop } from './index.ts';
import { groundOf, landed } from './land.ts';
import { FIR_WOOD } from './trees.ts';
import { TRIED } from './tried.fake.ts';

const sizeOf = ([outer, ...holes]: Point[][]) => area(outer) - holes.reduce((sum, hole) => sum + area(hole), 0);
const drawn = (rings: Point[][]) => { const [outer, ...holes] = rings.map(ring => ring.map(([x, y]) => new Vector2(x, y))), all = [outer, ...holes].flat(); return ShapeUtils.triangulateShape(outer, holes).reduce((sum, [a, b, c]) => sum + Math.abs((all[b].x - all[a].x) * (all[c].y - all[a].y) - (all[c].x - all[a].x) * (all[b].y - all[a].y)) / 2, 0); };

for (const decor of TRIED) if (decor.land) {
  const { z: level, line, crops, levels, cleared = [] } = decor.land, tile = decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))), mine = landed(tile), own = line.map(spot => spotAt(decor, spot) as Point);
  const inside = ([x, y]: Point | P, rings: Point[][] = [own], edge = 0.05) => spans(rings as P[][], [1, 0], y).some(([a, b]) => x > a + edge && x < b - edge);
  const { x, y } = tile.ground, spots: Point[] = [];
  for (let i = 5; i < SIDE; i += 10) for (let k = 5; k < SIDE; k += 10) spots.push([x + i, y + k]);

  test(`${decor.style}: its land is level, or shaped by its levels, and nothing real is left on it`, () => {
    const { woods } = landed(tile, [{ ...decor, land: { ...decor.land!, woods: [] } }]); // what is left of the real ones: its own may lose any corner at the edge of the tile
    const ground = new Ground(mine.ground), real = mine.crops.slice(0, mine.crops.length - crops.length);
    for (const p of spots.filter(p => inside(p))) {
      if (!levels) assert.ok(Math.abs(ground.height(p[0] - x, y - p[1]) - level) < 1.5, `${p}: ${ground.height(p[0] - x, y - p[1])} m`); // the readings are 5 m apart or more: its edge leans a little
      for (const { rings } of [...real, ...woods, ...mine.buildings]) assert.ok(!inside(p, rings), `${p}`);
    }
    assert.ok(mine.trees.every(({ x, y }) => !inside([x, y])));
    for (const { line } of [...mine.roads, ...mine.hedges]) for (let i = 1; i < line.length; i++) assert.ok(!inside([(line[i - 1][0] + line[i][0]) / 2, (line[i - 1][1] + line[i][1]) / 2]));
  });
  test(`${decor.style}: around its land each field, wood and height is the real one`, () => {
    for (const kind of ['crops', 'woods'] as const) {
      const covers = (list: { rings: Point[][] }[], p: Point, edge?: number) => list.some(({ rings }) => inside(p, rings, edge));
      const outlines = [own, ...(kind === 'woods' ? cleared.map(line => line.map(spot => spotAt(decor, spot) as Point)) : [])];
      for (const p of spots) if (![-2, 0, 2].some(e => [-2, 0, 2].some(n => outlines.some(one => inside([p[0] + e, p[1] + n], [one]))))) {
        const left = kind === 'crops' ? mine.crops.slice(0, mine.crops.length - crops.length) : mine.woods;
        assert.ok((!covers(tile[kind], p) || covers(left, p, -0.05)) && (!covers(left, p) || covers(tile[kind], p, -0.05)), `${kind} at ${p}`); // within 5 cm of a cut it is on both sides
      }
      for (const { rings } of mine[kind]) if (!tile[kind].some(one => one.rings === rings)) assert.ok(Math.abs(drawn(rings) - sizeOf(rings)) < 0.02 * sizeOf(rings) + 2, `${kind}: ${drawn(rings)} m² drawn for ${sizeOf(rings)}`);
    }
    if (!levels && !crops.length) for (const kind of ['crops', 'woods'] as const) for (const p of spots.filter(p => inside(p))) { // the colour of their ground stays on that land
      const under = (list: { rings: Point[][] }[], edge: number) => list.some(({ rings }) => inside(p, rings, edge));
      assert.ok(under(mine.cleared![kind], -0.05) || !under(tile[kind], 0.05), `cleared ${kind} at ${p}`);
    }
    assert.ok(mine.ground.z.some((v, i) => v === tile.ground.z[i]));
  });
}
test('a wood that a village cuts in several pieces, or through its clearing, is drawn as large as it is', () => {
  const ring = (...spots: Spot[]): Point[] => spots.map(([a, b]) => [500_503.3 + a, 6_500_497.1 + b]), comb = ring([-150, 90], [150, 90], [150, 130], [60, 130], [60, 110], [20, 110], [20, 140], [-20, 140], [-20, 95], [-60, 95], [-60, 130], [-150, 130]);
  const wood = (...rings: Point[][]) => ({ kind: 'Bois', height: 9, trees: 100, rings }), frame = [ring([-200, 50], [200, 50], [200, -250], [-200, -250]), ring([-30, 30], [30, 30], [30, -130], [-30, -130])];
  for (const [rings, left] of [[[comb], 8400], [frame, 88_200]] as const) {
    const { woods } = landed({ ...plain(), woods: [wood(...rings)] }, [village({})]);
    assert.ok(Math.abs(woods.reduce((sum, { rings }) => sum + sizeOf(rings), 0) - left) < 1);
    for (const { rings } of woods) assert.ok(Math.abs(drawn(rings) - sizeOf(rings)) < 1, `${drawn(rings)} m² drawn for ${sizeOf(rings)}`);
  }
});
test('a tile away from every village stays as it is', () => {
  const tile = decodeTile(JSON.parse(readFileSync(new URL('../../../referentiel/carreaux/935_6305.json', import.meta.url), 'utf8')));
  assert.equal(landed(tile), tile);
});

/* ---------- levels ---------- */
/** A bare tile, that climbs by `slope` towards the east. */
const plain = (slope = 0, west = 500_000, step = 10): Tile => ({ sources: [], buildings: [], streams: [], basins: [], crops: [], woods: [], hedges: [], roads: [], trees: [], ground: new Grid(west, 6_500_000, step, SIDE / step + 1, Float32Array.from({ length: (SIDE / step + 1) ** 2 }, (_, k) => 100 + slope * (west - 500_000 + k % (SIDE / step + 1) * step))) });
const box = (right: number, front: number, wide: number, deep: number): Spot[] => [[right - wide / 2, front - deep / 2], [right + wide / 2, front - deep / 2], [right + wide / 2, front + deep / 2], [right - wide / 2, front + deep / 2]];
/** A village in the middle of that tile, its front to the south, so that its right is the east. */
const village = (land: Partial<NonNullable<Decor['land']>>, more: Partial<Decor> = {}): Decor => ({ style: 'valensole', x: 500_503.3, y: 6_500_497.1, heading: 180, pieces: [], dressing: [], land: { z: 100, line: box(0, 0, 200, 200), crops: [], levels: [], ...land }, ...more });
/** How high the ground is over the 0 of the plan. */
const heights = (decor: Decor, tile = plain()) => { const ground = groundOf(tile, [decor]); return (right: number, front: number) => ground.height(...localAt(decor, ground, [right, front])) - decor.land!.z; };
const near = (a: number, b: number, most = 0.1, what = '') => assert.ok(Math.abs(a - b) < most, `${what} ${a}, not ${b}`);
const drapes = (decor: Decor, tile = plain()) => { const sheet = new Sheet('ground', SIDE); soil(groundOf(tile, [decor]), sheet); return sheet.meshes()[0]; };
const durance = () => decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(DURANCE)}.json`, import.meta.url), 'utf8')));

test('levels: each one is flat, the last of the list wins, and its fade makes a cliff, a bank or a hill', () => {
  const at = heights(village({ levels: [{ up: 6, line: box(0, 0, 40, 20), fade: 20 }, { up: 2, line: box(0, 0, 10, 10), fade: 0.3 }, { up: 1, line: box(-10, 0, 6, 6), fade: 4 }] }));
  near(at(0, 0), 2); near(at(15, 0), 6); near(at(6, 0), 6); near(at(-10, 0), 1); // a hollow in a hill
  near(at(-15, 0), 3.5, 0.15); // half way up a bank of 4 m, a straight one
  near(at(0, 20), 3, 0.15); near(at(0, 15), 6 * 0.84375, 0.15); // a hill is round
  near(at(0, 31), 0); near(at(60, 60), 0);
});
test('`crags`: the edge of a level is cut in upright blocks, that go no further than they say, and the level itself stays flat', () => {
  const level = { up: 8, line: box(0, 0, 40, 40), fade: 2 }, at = heights(village({ levels: [{ ...level, crags: 2 }] })), plainly = heights(village({ levels: [level] })), along = Array.from({ length: 60 }, (_, i) => i / 2 - 15);
  for (const v of along) { near(at(v, 0), 8); near(at(24.6, v), 0); } // 1.8 times what they stand back from the line, then at most their own 2 m and the fade before it
  const face = along.map(v => at(21, v)); assert.ok(along.every(v => Math.abs(plainly(21, v) - plainly(21, 0)) < 0.6)); assert.ok(Math.max(...face) - Math.min(...face) > 5, `${face}`);
});
test('a way climbs from point to point, as wide as it is said to be', () => {
  const at = heights(village({ levels: [{ way: [[0, 10, 0], [0, 0, 4], [10, 0, 4]], size: 3, fade: 0.5 }] }));
  near(at(0, 5), 2); near(at(1.2, 5), 2); near(at(0, 0), 4); near(at(8, 1), 4); near(at(3, 5), 0); near(at(8, -3), 0);
});
test('the tile never comes through the fine ground, near nor far, with the thirteen terraces of the Durance too', () => {
  for (const [name, tile, decor] of [['Durance', durance(), DURANCE], ['a slope', plain(0.2), village({ z: 200, levels: [{ up: 0, line: box(0, 0, 30, 30), fade: 0.3 }, { up: -6, line: box(12, 0, 8, 8), fade: 0.3 }] })]] as [string, Tile, Decor][]) {
    const { ground } = landed(tile, [decor]), { finer, ...raw } = ground, bare = new Ground(ground), far = bare.coarser(20, new Cover()), real = new Ground(tile.ground).grid;
    const { grid: fine, sizes } = finer!; let hidden = 0;
    for (const { grid: { step, cols, z } } of [bare, far]) {
      const drawn = new Grid(raw.x, raw.y, step, cols, z);
      sizes.forEach((size, k) => {
        if (!size) return;
        const x = fine.x + (k % (fine.cols - 1)) * fine.step + 0.25, y = fine.y + (fine.rows - 1 - Math.floor(k / (fine.cols - 1))) * fine.step - 0.25, over = fine.height(x, y) - drawn.height(x, y);
        if (step < 20 || Math.abs(real.height(x, y) - fine.height(x, y)) > 0.05) assert.ok(over > -0.021, `${name}, ${step} m: the tile is ${-over} m over it at ${x}, ${y}`); // from afar, the plainer relief is as far from the real ground here as anywhere else
        if (over > 0.4) hidden++;
      });
    }
    assert.ok(hidden > 5000, `${hidden}`);
  }
});
test('the terraces of the Durance are flat, but for their edges', () => {
  const at = heights(DURANCE, durance()), levels = DURANCE.land!.levels!.slice(4) as { up: number; line: Spot[] }[], inside = ({ line }: { line: Spot[] }, p: P) => spans([line], [1, 0], p[1]).some(([a, b]) => p[0] > a && p[0] < b);
  let flat = 0, all = 0;
  for (let right = -20; right < 30; right += 0.5) for (let front = -30; front < 20; front += 0.5) { const last = levels.findLast(level => inside(level, [right, front])); if (last) { all++; if (Math.abs(at(right, front) - last.up) < 0.15) flat++; } }
  assert.ok(flat / all > 0.75, `${flat / all}`);
});
test('La Cour du Nougat: the yard is level, its terrace half a metre lower, and the valley its picture looks at stays open behind it', () => {
  const nougat = DECORS.find(({ style }) => style === 'montelimar')!, at = heights(nougat, decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(nougat)}.json`, import.meta.url), 'utf8'))));
  for (const spot of [[0, -4], [2, 2], [3, 7]] as Spot[]) assert.ok(Math.abs(at(...spot)) < 0.05, `yard: ${at(...spot)}`);
  for (const spot of [[7, 11], [9, 14]] as Spot[]) assert.ok(Math.abs(at(...spot) + 0.5) < 0.05, `terrace: ${at(...spot)}`);
  for (const spot of [[28, -112], [38, -200], [36, -160]] as Spot[]) assert.ok(at(...spot) < -2, `valley: ${at(...spot)}`); // the real hill rises there: 16 m over the yard
});
test('the fine ground has no crack between its squares of 0.5, 1, 2 and 4 m, and ends on the ground of the tile', () => {
  const tile = durance(), { position: p, count } = drapes(DURANCE, tile), edges = new Map<string, { n: number; at: number[][] }>(), real = new Ground(tile.ground), sizes = new Set(landed(tile, [DURANCE]).ground.finer!.sizes);
  for (const size of [1, 2, 4, 8]) assert.ok(sizes.has(size), `${size}`);
  for (let i = 0; i < p.length; i += 9) {
    const corners = [0, 3, 6].map(k => [...p.subarray(i + k, i + k + 3)]), [a, b, c] = corners;
    assert.ok((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 1e-3, 'a facet turned down, or flat as a thread');
    corners.forEach((from, k) => { const at = [from, corners[(k + 1) % 3]], name = at.map(q => q.join(' ')).sort().join(' | '), edge = edges.get(name) ?? { n: 0, at }; edge.n++; edges.set(name, edge); });
  }
  for (const { n, at } of edges.values()) if (n === 1) for (const [x, y, z] of at) near(y, real.height(x, z), 0.03, `an edge without its second triangle, at ${x} ${z}:`); else assert.equal(n, 2);
  assert.ok(count / 3 < 20_000, `${count / 3} triangles`);
});
test('the fine ground knows how far its rock is: none on a gentle bank, 0 on a cliff, metre by metre around it, and darker at its foot', () => {
  const [bank, cliff] = [40, 0.4].map(fade => drapes(village({ levels: [{ up: 6, line: box(0, 0, 20, 20), fade }] }))), spots = Array.from({ length: cliff.count }, (_, i) => { const [x, , z] = cliff.position.subarray(3 * i, 3 * i + 3), [far, sky] = cliff.uv!.subarray(2 * i, 2 * i + 2), [a, b] = [Math.abs(x - 503.3), Math.abs(z + 497.1)]; return { out: Math.max(a, b) - 10, aside: Math.min(a, b), far, sky, up: cliff.flow![4 * i + 1] }; });
  assert.ok(bank.uv!.every((v, i) => i % 2 || v > 1.9), 'rock on a gentle bank');
  for (const { out, far, aside, up } of spots) {
    if (Math.abs(out) < 0.2 && aside < 8) assert.ok(far < 0.05 && up < 0.7, `${far} m from the rock, on it`);
    if (out > 1 && out < 2 && aside < 8) near(far, out - 0.5, 0.6, 'how far the rock is:');
    if (out > 4 || out < -4) near(far, 2, 1e-3);
  }
  const mean = (list: typeof spots) => list.reduce((sum, { sky }) => sum + sky, 0) / list.length;
  assert.ok(mean(spots.filter(({ out }) => out > 0.6 && out < 1.1)) < 0.9 && mean(spots.filter(({ out }) => out > 4)) > 0.99);
});
test('the bare earth of a yard stops where the ground falls, and is whole elsewhere', () => {
  const decor = village({ levels: [{ up: 6, line: box(0, 0, 20, 20), fade: 0.4 }] }, { dressing: [{ kind: 'yard', line: box(0, 0, 30, 10) }] }), { position: p, uv } = dress(decor, groundOf(plain(), [decor]), []).meshes.earth!;
  const thick = (from: number, to: number) => Array.from({ length: p.length / 3 }, (_, i) => i).filter(i => { const out = Math.abs(p[3 * i] - 503.3); return out > from && out < to && Math.abs(p[3 * i + 2] + 497.1) < 3; }).map(i => uv![2 * i]);
  assert.ok(thick(9.95, 10.05).every(v => v === 0) && thick(0, 9).every(v => v === 1) && thick(11.2, 13).every(v => v === 1));
});
test('`drained` takes the real water from inside the outline, and only there', () => {
  const pond = (x: number): Tile['basins'][number] => ({ kind: 'Lac', permanent: true, rings: [[[x, 6_500_480], [x + 10, 6_500_480], [x + 10, 6_500_490]]] }), tile: Tile = { ...plain(), streams: [{ line: [[500_300, 6_500_500], [500_700, 6_500_500]] } as Tile['streams'][number]], basins: [pond(500_500), pond(500_800)] };
  const [kept, gone] = [undefined, true as const].map(drained => landed(tile, [village({ drained })])), long = ({ streams }: Tile) => streams.reduce((sum, { line }) => sum + Math.hypot(line.at(-1)![0] - line[0][0], line.at(-1)![1] - line[0][1]), 0);
  assert.equal(kept.streams, tile.streams); assert.equal(kept.basins.length, 2);
  near(long(gone), 200, 1); assert.deepEqual(gone.basins.map(({ rings }) => rings[0][0][0]), [500_800]);
});
test('a flight climbs step by step from its foot to its head, a boulder is as high as it says and shares the mesh of the ground, and both take the light of the lamps', () => {
  const decor = village({ levels: undefined }), ground = groundOf(plain(), [decor]), of = (...dressing: Decor['dressing']) => dress({ ...decor, dressing }, ground, []).meshes, ups = (p: Float32Array) => [...p].filter((_, i) => i % 3 === 1);
  const line: Decor['dressing'][number]['line'] = [[0, 0, 0], [6, 0, 3]], [dark, lit] = ['stairs', 'litStairs'].map(kind => of({ kind, size: 2, line }));
  near(Math.max(...ups(dark.low!.position)), 103, 0.1); assert.equal(dark.low!.count / 3, 15 * 2 * 10); assert.equal(dark.glow, undefined);
  const light = ({ flow }: { flow?: Float32Array }) => flow!.filter((_, i) => i % 4 === 3).reduce((sum, v) => sum + v, 0);
  assert.ok(light(lit.low!) > 0 && light(dark.low!) === 0);
  const alone = of({ kind: 'rock', spots: [[0, 0, 3]] }), beside = of({ kind: 'rock', spots: [[0, 0, 3]] }, { kind: 'lantern', spots: [[2.6, 0, 1]] });
  near(Math.max(...ups(alone.soil!.position)), 103, 0.35); assert.ok(alone.soil!.uv!.every((v, i) => i % 2 || v === -1));
  const sunk = of({ kind: 'rock', size: 1.5, spots: [[0, 0, 3]] }), wide = (p: Float32Array) => { const xs = [...p].filter((_, i) => i % 3 === 0); return Math.max(...xs) - Math.min(...xs); }; // with a `size`: wider, as high, and deep enough for a slope
  near(Math.max(...ups(sunk.soil!.position)), 103, 0.45); assert.ok(Math.min(...ups(sunk.soil!.position)) < 99); assert.ok(wide(sunk.soil!.position) > 1.3 * wide(alone.soil!.position));
  assert.ok(light(beside.soil!) > 0 && light(alone.soil!) === 0);
});
test('water lies flat over its bed, around its islands, cut at the edge of each tile, and none of the real one goes', () => {
  const decor = village({ levels: [{ up: -7, line: box(400, 0, 700, 60), fade: 4 }], water: [{ up: -5.6, line: box(400, 0, 706, 66), dry: [box(200, 0, 40, 20)] }] }), real = { kind: 'Lac', permanent: true, rings: [[[500_010, 6_500_010], [500_020, 6_500_010], [500_020, 6_500_020]] as Point[]] };
  let size = 0;
  for (const west of [500_000, 501_000]) {
    const tile = { ...plain(0, west), basins: [real] }, { basins: [kept, mine], ground } = landed(tile, [decor]);
    assert.equal(kept, real); near(mine.up!, 94.4, 1e-6);
    size += sizeOf(mine.rings); near(ground.height(west ? 501_000 : 0, 6_500_497), 93, 0.01); // the same bed on both sides
    const { position: p } = buildTile({ ...landed(tile, [decor]), basins: [mine] }, 0).meshes.find(({ layer }) => layer === 'water')!;
    for (let i = 1; i < p.length; i += 3) near(p[i], 94.4, 1e-3);
  }
  near(size, 706 * 66 - 40 * 20, 1);
});
test('still water is a few flat triangles on a level bed, and follows a slope; what flows into it stops at its edge', () => {
  const pond = { kind: 'Lac', permanent: true, rings: [[[500_200, 6_500_200], [500_600, 6_500_200], [500_600, 6_500_600], [500_200, 6_500_600]]] as Point[][] }, stream = { permanent: true, line: [[500_100, 6_500_400], [500_300, 6_500_410], [500_500, 6_500_390], [500_700, 6_500_400]] as Point[] };
  const wet = (slope: number, more: Partial<Tile>) => buildTile({ ...plain(slope), ...more } as Tile, 0).meshes.filter(({ layer }) => layer === 'water').flatMap(({ position }) => Array.from({ length: position.length / 9 }, (_, i) => position.subarray(i * 9, i * 9 + 9)));
  const flat = wet(0, { basins: [pond] }), both = wet(0, { basins: [pond], streams: [stream as Tile['streams'][number]] });
  assert.equal(flat.length, 2); for (const t of flat) for (const i of [1, 4, 7]) near(t[i], 100.2, 1e-3);
  assert.ok(wet(0.05, { basins: [pond] }).length > 1000);
  const middles = both.slice().map(t => (t[0] + t[3] + t[6]) / 3).filter(x => x > 202 && x < 598);
  assert.equal(middles.length, 2); assert.ok(both.length > 5); // the pond alone is left there, with a bank of stream on each side
});
test('a path is laid from end to end on even ground, and follows the relief where it bends', () => {
  const count = (ground: Ground) => { const sheet = new Sheet('sheet', SIDE); strip(ground, [[100, -500], [400, -480]], [-1, 1], 0, () => [0], 0.12, pen(sheet, '#ffffff', 0), EVEN); return sheet; };
  const flat = count(new Ground(plain(0.05).ground)), bumps = new Ground(plain().ground), over = ([...bumps.grid.z.keys()].forEach(k => { bumps.grid.z[k] += k % 3 ? 0 : 2; }), count(bumps));
  assert.ok(flat.triangles <= 2 * 64, `${flat.triangles}`); assert.ok(over.triangles > 2 * flat.triangles);
  for (const { position: p } of over.meshes()) for (let i = 0; i < p.length; i += 9) for (const t of [0.25, 0.5, 0.75]) { const at = (c: number) => p[i + c] * t + p[i + 3 + c] * (1 - t); assert.ok(at(1) > bumps.height(at(0), at(2)) + 0.1); } // over the fields, that lie at 0.1
});
test('at Lyon the water of the Rhône covers its banks up to its real edge', () => {
  const tile = decodeTile(JSON.parse(readFileSync(new URL('../../../referentiel/carreaux/842_6518.json', import.meta.url), 'utf8'))), ground = groundOf(tile), rhone = tile.basins.reduce((a, b) => (sizeOf(a.rings) > sizeOf(b.rings) ? a : b));
  const wet = buildTile(tile, 0).meshes.filter(({ layer }) => layer === 'water').flatMap(({ position: p }) => Array.from({ length: p.length / 9 }, (_, i) => [0, 3, 6].map(k => [p[i * 9 + k], p[i * 9 + k + 2], p[i * 9 + k + 1]] as P)));
  let banks = 0;
  for (let x = 2; x < SIDE; x += 10) for (let z = -SIDE + 2; z < 0; z += 10) if (ground.height(x, z) > 162.5 && spans(rhone.rings as P[][], [1, 0], tile.ground.y - z).some(([a, b]) => tile.ground.x + x > a + 0.1 && tile.ground.x + x < b - 0.1)) {
    banks++;
    assert.ok(wet.some(t => spans([t], [1, 0], z).some(([a, b]) => x > a - 0.01 && x < b + 0.01) && Math.max(...t.map(p => p[2])) > ground.height(x, z)), `dry at ${x}, ${z}`);
  }
  assert.ok(banks > 50, `${banks}`);
});
test('woods are planted where the picture shows them, shared between the tiles, and nothing real is left in the outline', () => {
  const decor = village({ woods: [{ line: box(450, 0, 200, 100), height: 12, trees: 300 }] }), mine = [500_000, 501_000].map(west => landed({ ...plain(0, west), trees: [{ x: 500_503, y: 6_500_497, height: 5 }, { x: west + 900, y: 6_500_900, height: 5 }] }, [decor]));
  assert.equal(mine.reduce((sum, { woods }) => sum + woods[0].trees, 0), 300);
  assert.deepEqual(mine.map(({ trees }) => trees.length), [1, 1]);
  assert.ok(buildTile(mine[0], 0).instances.length > 0);
});
test('`conifers`: the woods of a village and the real ones of its tile are of firs, as many and at the same place', () => {
  const rings = [[[500_700, 6_500_700], [500_900, 6_500_700], [500_900, 6_500_900], [500_700, 6_500_900]] as Point[]], tile = { ...plain(), woods: [{ kind: 'Bois', height: 10, trees: 100, rings }] }, land = { woods: [{ line: box(0, 0, 40, 40), height: 9, trees: 20 }] };
  const [leafy, firs] = [land, { ...land, conifers: true as const }].map(more => landed(tile, [village(more)]).woods);
  assert.deepEqual(firs, leafy.map(wood => ({ ...wood, kind: FIR_WOOD }))); assert.equal(firs.length, 2);
});
test('along its `shore` the water of a village is shallow, deep 7 metres further, and it covers as much', () => {
  const line = box(0, 0, 40, 30), shapeOf = (shore?: Spot[]) => { const { position: p, flow } = buildTile({ ...landed(plain(), [village({ levels: [{ up: -2, line, fade: 1 }], water: [{ up: -1, line, shore }] })]) }, 0).meshes.find(({ layer }) => layer === 'water')!; let size = 0; for (let i = 0; i < p.length; i += 9) size += Math.abs((p[i + 3] - p[i]) * (p[i + 8] - p[i + 2]) - (p[i + 6] - p[i]) * (p[i + 5] - p[i + 2])) / 2; return { size, deep: Array.from({ length: p.length / 3 }, (_, i) => flow![4 * i + 2]) }; };
  const plainly = shapeOf(), clear = shapeOf([[-20, 15], [20, 15]]);
  near(clear.size, plainly.size, 1); assert.ok(plainly.deep.every(d => d === 1));
  near(Math.min(...clear.deep), 0.3, 0.01); near(Math.max(...clear.deep), 1, 1e-6);
});
test('a wood cut by the outline keeps as many trees to the hectare', () => {
  const rings = [[[500_400, 6_500_300], [500_800, 6_500_300], [500_800, 6_500_700], [500_400, 6_500_700]] as Point[]], { woods } = landed({ ...plain(), woods: [{ kind: 'Bois', height: 10, trees: 1600, rings }] }, [village({})]);
  assert.ok(woods.length > 1); near(woods.reduce((sum, { trees }) => sum + trees, 0), 1600 * (1 - 200 * 200 / 400 ** 2), 5); // 200 m of its 400, both ways
});
test('far from the village the levels shape the relief of the tiles themselves, the same on both sides of an edge', () => {
  const decor = village({ levels: [{ up: 30, line: box(480, 0, 60, 60), fade: 100 }] }), [west, east] = [500_000, 501_000].map(x => landed(plain(0, x), [decor]).ground);
  assert.equal(east.finer, undefined); near(west.height(500_983, 6_500_497), 130, 0.5);
  for (let y = 6_500_000; y <= 6_501_000; y += 10) assert.equal(west.height(501_000, y), east.height(501_000, y));
});
test('near the edge of its tile the fine ground stops, and the edge stays where the next tile has it', () => {
  const { ground } = landed(plain(0), [village({ levels: [{ up: 5, line: box(0, 0, 30, 30), fade: 1 }] }, { y: 6_500_030 })]), last = ground.z.subarray(-ground.cols);
  assert.ok(ground.finer); assert.ok(last.every(z => z === 100 || z === 105) && ground.height(500_503, 6_500_030) > 104);
});
test('`up` is counted from the 0 of the plan, for a piece as for what dresses it, and a line may carry its own heights', () => {
  const levels = [{ up: 3, line: box(0, 0, 40, 40), fade: 0.3 }], pieces = [{ name: 'a', at: [0, 0] as Spot, turn: 0, up: 1.5 }, { name: 'a', at: [5, 0] as Spot, turn: 0 }], decor = village({ levels }, { pieces }), ground = groundOf(plain(), [decor]);
  const cube = { min: { x: -1, y: 0, z: -1 }, max: { x: 1, y: 2, z: 1 } }, [raised, laid] = placed(decor, ground, () => cube); near(raised.y, 101.5, 1e-4); near(laid.y, 103, 1e-4);
  const stands = (item: Decor['dressing'][number], dressing = [item]) => { const { position: p } = dress({ ...decor, dressing }, ground, []).meshes.solid!; const ys = Array.from({ length: p.length / 3 }, (_, i) => [p[3 * i], p[3 * i + 1]]); return (from: number, to: number) => Math.min(...ys.filter(([x]) => x - localAt(decor, ground, [0, 0])[0] >= from && x - localAt(decor, ground, [0, 0])[0] <= to).map(([, y]) => y)); };
  near(stands({ kind: 'menhir', spots: [[0, 0, 1]] })(-9, 9), 102.9, 0.02); near(stands({ kind: 'menhir', up: 7, spots: [[0, 0, 1]] })(-9, 9), 106.9, 0.02);
  const climbs = stands({ kind: 'fence', line: [[-6, 0, 4], [6, 0, 10]] }); near(climbs(-6.2, -5.8), 103.8, 0.2); near(climbs(5.8, 6.2), 109.8, 0.2);
  const yard = dress({ ...decor, dressing: [{ kind: 'yard', up: 8, line: box(0, 0, 10, 10) }] }, ground, []).meshes.earth!.position; for (let i = 1; i < yard.length; i += 3) near(yard[i], 108.12, 1e-3);
});
test('the fine ground is one more mesh of what dresses a village, so the budgets count it, and there is none without levels', () => {
  const { meshes } = dress(DURANCE, groundOf(durance(), [DURANCE]), []);
  assert.deepEqual(Object.keys(meshes), ['soil']); assert.ok(NEAR.soil > 0 && meshes.soil!.count > 0);
  assert.equal(landed(plain(), [village({ levels: undefined })]).ground.finer, undefined);
});
test('she flies over the cliffs of a village and over its water', () => {
  const decor = village({ levels: [{ up: 6, line: box(0, 0, 21, 21), fade: 0.3 }, { up: -9, line: box(25, 0, 20, 20), fade: 1 }], water: [{ up: -2, line: box(25, 0, 20, 20) }] }), tile = landed(plain(), [decor]), top = buildTop(tile);
  for (let right = -40; right < 40; right += 0.7) for (let front = -30; front < 30; front += 0.7) { const [x, y] = spotAt(decor, [right, front]), water = Math.abs(right - 25) < 10 && Math.abs(front) < 10 ? 98 : 0; assert.ok(top.height(x, y) > Math.max(water, tile.ground.height(x, y)) - 0.1, `${right}, ${front}`); }
});
test('`cleared` takes the real woods from inside its outlines, however far from the village, and those trees alone', () => {
  const wood: P[] = [[0, 0], [1000, 0], [1000, 1000], [0, 1000]].map(([x, y]) => [500_000 + x, 6_500_000 + y]), tile: Tile = { ...plain(), woods: [{ kind: 'Forêt', rings: [wood], trees: 1000 }] as unknown as Tile['woods'] };
  const size = (land: Partial<NonNullable<Decor['land']>>) => landed(tile, [village({ line: box(0, 0, 20, 20), ...land })]).woods.reduce((sum, { rings }) => sum + rings.reduce((all, ring) => all + Math.abs(ShapeUtils.area(ring.map(([x, y]) => new Vector2(x, y)))), 0), 0);
  near(size({}) - size({ cleared: [box(200, 200, 100, 50)] }), 5000, 1); near(size({ cleared: [] }), size({}), 1);
});
test('foam runs where the ground of a village comes out of its water, on the water and nowhere else', () => {
  const decor = village({ levels: [{ up: -3, line: box(0, 0, 40, 40), fade: 2 }] }, { dressing: [{ kind: 'foam', up: -1, size: 1, line: box(0, 0, 60, 60) }] }), ground = groundOf(plain(), [decor]), { position: p, uv } = dress(decor, ground, []).meshes.earth!, [x0, z0] = localAt(decor, ground, [0, 0]);
  assert.ok(p.length / 9 > 200);
  for (let i = 0; i < p.length / 3; i++) { near(p[3 * i + 1], 99.05, 0.01); const far = Math.max(Math.abs(p[3 * i] - x0), Math.abs(p[3 * i + 2] - z0)); assert.ok(far > 19.5 && far < 22, `${far} m`); if (uv![2 * i]) assert.ok(far > 21, `${far} m, on the rock side`); } // the water meets the bank 21.3 m from the middle
  for (let i = 0; i < p.length; i += 9) assert.ok((p[i + 5] - p[i + 2]) * (p[i + 6] - p[i]) - (p[i + 3] - p[i]) * (p[i + 8] - p[i + 2]) > 0, 'seen from above');
});
test('an upright block stands as high as it says, about as wide as its `size`, and goes down into the water', () => {
  const decor = village({ levels: [{ up: -4, line: box(0, 0, 40, 40), fade: 1 }] }, { dressing: [{ kind: 'crag', up: -1, size: 3, spots: [[0, 0, 6]] }] }), ground = groundOf(plain(), [decor]), { position: p, uv } = dress(decor, ground, []).meshes.soil!, rock = Array.from({ length: p.length / 3 }, (_, i) => i).filter(i => uv![2 * i] < 0);
  const range = (k: number) => { const all = rock.map(i => p[3 * i + k]); return [Math.min(...all), Math.max(...all)]; }, [low, high] = range(1);
  near(high, 105, 0.8); assert.ok(low < 96, `${low} m`); for (const k of [0, 2]) { const [a, b] = range(k); assert.ok(b - a > 1.8 && b - a < 5, `${b - a} m`); }
});

test('`moor`: inside its outline the bare relief has the colours of its village, on whatever tile, and outside those of the land', () => {
  const colours = (moor?: Spot[]) => { const { meshes } = buildTile(landed(plain(), [village({ moor }, { style: 'volcan' })]), 1); return meshes.filter(({ layer }) => layer === 'ground').flatMap(({ position: p, color }) => Array.from({ length: p.length / 3 }, (_, i) => ({ x: p[3 * i], z: p[3 * i + 2], y: p[3 * i + 1], c: [...color!.slice(4 * i, 4 * i + 3)].join() }))).filter(({ y }) => y > 99); };
  const [bare, wild] = [colours(), colours(box(0, 0, 400, 400))], within = ({ x, z }: { x: number; z: number }, half: number) => Math.abs(x - 503.3) < half && Math.abs(z + 502.9) < half;
  assert.equal(wild.length, bare.length);
  assert.ok(wild.filter((p, i) => within(p, 150) && p.c === bare[i].c).length === 0); assert.ok(wild.every((p, i) => within(p, 250) || p.c === bare[i].c));
});

test('a bridge cut in two over its river goes on from bank to bank, out of the water, and the two tiles that share one agree', () => {
  const read = (key: string) => { const tile = decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${key}.json`, import.meta.url), 'utf8'))), ground = new Ground(tile.ground), high = decks(ground, localise(tile)); return (x: number, y: number) => { const at: P = [x - tile.ground.x, tile.ground.y - y]; return { deck: high.get(at.join('|'))!, ground: ground.height(at[0], at[1]) }; }; };
  const andelys = read('583_6905'), [left, middle, right] = [andelys(583296.5, 6905264), andelys(583387.5, 6905283.5), andelys(583472, 6905302)];
  assert.deepEqual([left.deck, right.deck], [left.ground, right.ground]);
  assert.ok(middle.ground < 9 && middle.deck > 12.5, `${middle.deck} m over a river at ${middle.ground} m`);
  const [north, south] = ['449_6390', '449_6389'].map(key => read(key)(449236, 6390000)); // Castets: the edge of the tile runs along the Garonne
  assert.equal(north.deck, south.deck); assert.ok(north.deck > north.ground + 4);
  const ditch = read('636_6242')(637000, 6242116); // Moussoulens: banks 2 m above a narrow river, not a hump of 5 m
  assert.ok(ditch.deck > ditch.ground + 1 && ditch.deck < ditch.ground + 2.5, `${ditch.deck} m over ${ditch.ground} m`);
  for (const [one, other, x, y] of [['570_6281', '571_6281', 571000, 6281623.5], ['632_6926', '633_6926', 633000, 6926920], ['652_6740', '652_6741', 652792, 6741000], ['989_6732', '990_6732', 990000, 6732448], ['353_6687', '354_6687', 354000, 6687667]] as const) // the bank is right there, or two basins meet
    assert.ok(Math.abs(read(one)(x, y).deck - read(other)(x, y).deck) < 0.01, one);
});
