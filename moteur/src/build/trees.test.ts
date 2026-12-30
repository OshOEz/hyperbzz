import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Vector3 } from 'three';
import { Grid, decodeTile, type Tile } from '../../../commun/tile.ts';
import { DECORS } from './decor.ts';
import { Ground, SIDE, Sheet, localise, mulberry32, type Local } from './ground.ts';
import { buildTile, buildTop } from './index.ts';
import { fir } from './shapes.ts';
import { canopy, realTrees, treeInstances, treeShapes, type Stand } from './trees.ts';

const flat = new Ground(new Grid(939_000, 6_309_000, 20, 51, new Float32Array(51 * 51).fill(300))), stand = (shape: Stand['shape'], x: number): Stand => ({ shape, x, z: -500.3, height: 9 });

test('each tree says what the season does to it, the same near and far: 0 for an evergreen, a share between for what loses its leaves', () => {
  for (const shape of ['conifer', 'fir', 'broadleaf', 'fruit'] as const) for (const x of [410, 433.3, 471.7]) {
    const sheet = new Sheet('ground', 1000), [{ data }] = treeInstances(flat, [stand(shape, x)], () => 0.5);
    canopy(flat, { woods: [], hedges: [] } as unknown as Local, [stand(shape, x)], sheet, false);
    const far = new Set(sheet.meshes()[0].color.filter((_, i) => i % 4 === 3));
    assert.equal(far.size, 1);
    assert.ok(Math.abs([...far][0] / 255 - data[3]) < 1 / 255, `${shape}: ${data[3]} near, ${[...far][0] / 255} far`);
    if (shape === 'conifer' || shape === 'fir') assert.equal(data[3], 0); else assert.ok(data[3] > 0.1 && data[3] < 0.9, `${shape}: ${data[3]}`);
  }
});
test('so do the closed woods and the hedges, seen from afar', () => {
  const ring = [[100, -400], [400, -400], [400, -100], [100, -100]], growths = (wood: string | null) => {
    const sheet = new Sheet('ground', 1000), woods = wood ? [{ kind: wood, rings: [ring], height: 12, trees: 2000 }] : [], hedges = wood ? [] : [{ line: ring, height: 6, trees: 0 }];
    canopy(flat, { woods, hedges } as unknown as Local, [], sheet, false);
    return [...sheet.meshes()[0].color.filter((_, i) => i % 4 === 3)].map(v => v / 255);
  };
  assert.ok(growths('Forêt fermée de conifères').every(v => v === 0));
  for (const kind of ['Verger', 'Forêt fermée de feuillus', null]) assert.ok(growths(kind).every(v => v > 0.1 && v < 0.9), String(kind));
  assert.equal(new Set(growths('Forêt fermée mixte').map(v => v === 0)).size, 2);
});
/** So many conifers, close together, and what they become `east` metres from the first corner of a tile set down there. */
const dense = (many: number): Stand[] => Array.from({ length: many }, (_, i) => ({ shape: 'conifer', x: 126 + (i * 37) % 122, z: -(126 + (i * 53) % 122), height: 9 })), grown = (trees: Stand[], x = 939_000, y = 6_309_000) => treeInstances(new Ground(new Grid(x, y, 20, 51, new Float32Array(51 * 51).fill(300))), trees, mulberry32(7));
const count = (list: ReturnType<typeof grown>, what: string) => list.filter(({ shape }) => shape === what).length;
test('over 125 trees of one shape a cell is cut in four, wherever it is, and their shades stay together, up to the whole cell of 250 m', () => {
  assert.deepEqual([125, 126, 400].map(many => count(grown(dense(many)), 'conifer')), [1, 4, 4]);
  assert.deepEqual([125, 126, 400].map(many => count(grown(dense(many)), 'shade')), [1, 1, 1]);
});
test('around Les Pavillons de Zinc a dense group is cut in four as far as `crowdWithin` says, and is whole further on; none of its trees moves, turns or changes its girth', () => {
  const { x, y, land } = DECORS.find(({ style }) => style === 'zinc')!, at = (east: number) => grown(dense(land!.crowd! + 1), x - 187.5 + east, y - 187.5);
  assert.deepEqual([0, land!.crowdWithin! - 1, land!.crowdWithin! + 1].map(east => count(at(east), 'conifer')), [4, 4, 1]);
  const looks = (east: number) => at(east).filter(({ shape }) => shape === 'conifer').flatMap(({ matrices }) => Array.from({ length: matrices.length / 16 }, (_, k) => matrices.subarray(k * 16, k * 16 + 16).join())).sort();
  assert.deepEqual(looks(0), looks(land!.crowdWithin! + 1));
});
test('every corner of a crown says where it is in its ball of leaves, near and far, and wood that it has none', () => {
  for (const [name, shapes] of Object.entries(treeShapes())) for (const shape of shapes) {
    const crown = shape.getAttribute('crown'), color = shape.getAttribute('color');
    assert.equal(crown.count, shape.getAttribute('position').count);
    for (let i = 0; i < crown.count; i++) {
      const out = Math.hypot(crown.getX(i), crown.getY(i), crown.getZ(i)), green = color.getY(i) > color.getX(i);
      assert.ok(green ? out > 0.79 && out < 1.21 : out === 0, `${name}: ${out}`); // the jitter of a blob
      assert.ok(crown.getW(i) > 0.3 && crown.getW(i) < 3, `${name}: ${crown.getW(i)}`);
    }
  }
});
/* ---------- the false trees ---------- */
test('no lone tree in the water, more than 4 m from the bank, nor on a bridge, nor above 42 m; an island keeps its own', () => {
  const box = (a: number, b: number, r: number) => [[a - r, b - r], [a + r, b - r], [a + r, b + r], [a - r, b + r]], lake = { kind: '', permanent: false, rings: [box(300, -500, 100), box(300, -500, 20)] };
  const bridge = { kind: 'Route à 1 chaussée', width: 6, level: 1, line: [[500, -500], [600, -500]] }, trees = (...at: number[][]) => at.map(([x, z, height = 9]) => ({ x, z, height }));
  const kept = (...at: number[][]) => realTrees({ basins: [lake], roads: [bridge, { ...bridge, level: 0, line: [[700, -500], [800, -500]] }], trees: trees(...at) } as unknown as Local);
  assert.deepEqual(kept([250, -500], [207, -500], [203, -500], [190, -500], [300, -500], [283, -500], [277, -500], [270, -500]), [false, false, true, true, true, true, true, false]);
  assert.deepEqual(kept([550, -500], [550, -505.5], [550, -507.5], [610, -500], [750, -500], [900, -500, 42], [900, -500, 42.5]), [false, false, true, true, true, true, false]);
});
const REAL = ['652_6861', '657_6853', '690_6807', '845_6418'], tileOf = (key: string) => decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${key}.json`, import.meta.url), 'utf8')));
test('the fabrique keeps the same lone trees as the game, to the last one, on real tiles: islands, bridges and pylons', () => {
  const said = JSON.parse(execFileSync('python3', ['-B', '-c', `import json, sys
from fabrique.line import real_trees
from fabrique.tile import decode
print(json.dumps([real_trees(decode(json.load(open(f"referentiel/carreaux/{key}.json")))) for key in sys.argv[1:]]))`, ...REAL], { cwd: fileURLToPath(new URL('../../..', import.meta.url)), encoding: 'utf8' }));
  REAL.forEach((key, i) => {
    const local = localise(tileOf(key)), real = realTrees(local), kept = local.trees.filter((_, k) => real[k]);
    assert.deepEqual(said[i], kept.map(({ x, z, height }) => [x, 0 - z, height]), key); assert.ok(kept.length < local.trees.length - 50 && kept.length > 100, key);
  });
});
test('a tree of a wood or of a hedge keeps out of the water and off the bridges too, in the picture and in the tops', () => {
  const box = (a: number, b: number, c: number, d: number) => [[a, b], [c, b], [c, d], [a, d]].map(([x, y]) => [939_000 + x, 6_309_000 + y] as [number, number]), wood = { kind: 'Forêt fermée de feuillus', height: 10, rings: [box(100, 400, 500, 600)] };
  const bridge = { kind: 'Route à 1 chaussée', width: 6, level: 1, line: [[420, 300], [420, 700]].map(([x, y]) => [939_000 + x, 6_309_000 + y] as [number, number]) };
  const tile: Tile = { sources: [], ground: flat.grid, buildings: [], streams: [], crops: [], trees: [], roads: [bridge], basins: [{ kind: '', permanent: false, rings: [box(200, 250, 300, 750)] }], hedges: [{ height: 8, trees: 40, line: [[939_100, 6_309_650], [939_500, 6_309_650]] }], woods: [{ ...wood, trees: 1600 }, { ...wood, rings: [box(100, 300, 500, 390)], trees: 60 }] };
  const plants = buildTile(tile, 0).instances.filter(({ shape }) => shape !== 'shade').flatMap(({ matrices: m }) => Array.from({ length: m.length / 16 }, (_, i) => m[i * 16 + 12])), top = buildTop(tile);
  assert.ok(plants.length > 1000 && plants.some(x => x > 200 && x < 204) && plants.every(x => !(x > 206 && x < 294) && !(x > 415 && x < 425)), String(plants.length));
  for (const y of [350, 500, 650]) assert.ok(top.height(939_250, 6_309_000 + y) < 301 && top.height(939_150, 6_309_500) > 305);
});
test('a false tree is planted nowhere, and all the others stand as they did with it, crown for crown', () => {
  const tile = tileOf('690_6807'), dry = { ...tile, basins: [] }, planted = (of: typeof tile) => buildTile(of, 0).instances.filter(({ shape }) => shape !== 'row' && shape !== 'shade').flatMap(({ shape, matrices: m }) => Array.from({ length: m.length / 16 }, (_, i) => [shape, ...m.subarray(i * 16, i * 16 + 16)].join()));
  const count = (of: typeof tile) => realTrees(localise(of)).filter(Boolean).length, there = planted(tile), all = new Set(planted(dry)), lone = count(dry) - count(tile);
  assert.ok(there.every(one => all.has(one))); assert.ok(lone > 100 && all.size - there.length > lone); // and those of its woods
});

test('a fir is light, as high as it is said to be, broad at its foot and pointed at its tip', () => {
  for (const h of [1.6, 12]) {
    const heap = new Sheet('sheet', SIDE).at(500, -500); fir(heap, new Vector3(500, 100, -500), h, ['#2c3a1c', '#8f9c4c'], mulberry32(3));
    const { position: p } = heap, wide = (from: number, to: number) => { let most = 0; for (let i = 0; i < p.length; i += 3) if (p[i + 1] - 100 >= from * h && p[i + 1] - 100 <= to * h) most = Math.max(most, Math.hypot(p[i] - 500, p[i + 2] + 500)); return most / h; }, tops = p.filter((_, i) => i % 3 === 1);
    assert.ok(p.length / 9 < 260, `${p.length / 9} triangles`); assert.ok(Math.abs(Math.max(...tops) - 100 - 1.02 * h) < 0.05 * h);
    assert.ok(wide(0, 0.3) > 0.18 && wide(0, 0.3) < 0.4 && wide(0.9, 1.1) < 0.1, `${wide(0, 0.3)}, then ${wide(0.9, 1.1)}`);
  }
});

test('a fir is one from its foot to its tip, near and far: no tier floats over the one below', () => {
  for (const shape of treeShapes().fir) {
    const p = shape.getAttribute('position'), crown = shape.getAttribute('crown'), tiers = Array.from({ length: p.count / 3 }, (_, t) => [3 * t, 3 * t + 1, 3 * t + 2]).filter(t => t.some(k => crown.getX(k) || crown.getZ(k))).map(t => t.map(k => p.getY(k))).map(ys => [Math.min(...ys), Math.max(...ys)]).sort((a, b) => a[0] - b[0]);
    let up = tiers[0][0]; assert.ok(up < 0.15, `a bare trunk up to ${up}`);
    for (const [low, high] of tiers) { assert.ok(low < up + 0.01, `nothing between ${up} and ${low}`); up = Math.max(up, high); }
    assert.ok(Math.abs(up - 1) < 0.01);
  }
});
