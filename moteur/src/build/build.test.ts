import assert from 'node:assert/strict';
import test from 'node:test';
import { DoubleSide, Frustum, Mesh, MeshBasicMaterial, PerspectiveCamera, Raycaster, Sphere, Triangle, Vector3 } from 'three';
import { pointAt } from '../../../commun/line.ts';
import type { Accessory } from '../../../commun/api.ts';
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import accessories from '../../../referentiel/accessoires.json' with { type: 'json' };
import { openBee } from '../bee/bee.fake.ts';
import { FARTHEST, origin, poseAt } from '../camera.ts';
import { BUDGET } from '../budget.ts';
import { createFind } from '../scene/find.ts';
import { createTerrace } from '../scene/terrace.ts';
import { BEFORE } from '../scene/station.ts';
import { createTunnel } from '../scene/tunnel.ts';
import { farBlock, farIndex, strideOf } from '../scene/far.ts';
import { TileStream, wantedTiles, type Wanted } from '../stream.ts';
import { Grid, type Point } from '../../../commun/tile.ts';
import { buildings, shapeOf } from './buildings.ts';
import { COVER } from './houses.ts';
import { Ground, SIDE, Sheet, alongHilbert, area, localise } from './ground.ts';
import { ROW_STEP } from './crops.ts';
import { LOD, buildTile, buildTop, detailOf, inView, rangeInView, meshShown, plantCasts, type BuiltTile, type InstanceData } from './index.ts';
import { groundOf, landed } from './land.ts';
import { joinTops } from './top.ts';
import { cloudShape, treeShapes } from './trees.ts';
import { EXTRAS, LEFT_BEHIND, OUTFIT, TERRACE, TURNED, VIEWS, ZOOMS, openViews, flown, overBudget, placed } from './views.ts';

const { line, available, far, tileOf, builtOf, drawn, drawnFrom, drawnZoomed, heaviest, swapping, raiseVillages } = openViews('lyon-valensole');
const tile = tileOf('939_6309');
const TOWNS = ['849_6427', '849_6428', '844_6339', '842_6519', '901_6291', '923_6307']; // the heaviest: Valence, Orange, Lyon, Pertuis, Manosque

const weight = (meshes: BuiltTile['meshes']) => meshes.reduce((sum, m) => sum + m.count / 3, 0); // triangles
const cornersOf = ({ position, first, count }: BuiltTile['meshes'][number]) => position.subarray(3 * first, 3 * (first + count));
const nearest = (meshes: BuiltTile['meshes']) => meshes.filter(m => m.from === 0 && m.only !== 'shadow'); // each thing once, as she sees it from close by
const seenFrom = (meshes: BuiltTile['meshes'], x: number) => meshes.filter(m => m.only !== 'shadow' && meshShown(m, { x, y: 100, z: -500 })); // from west of the tile, x below 0

test('same tile, same scene', () => assert.deepEqual(buildTile(tile, 0), buildTile(tile, 0)));

test('the ground is the relief of the tile, with its two triangles per cell', () => {
  const ground = new Ground(tile.ground), corners = nearest(buildTile(tile, 0).meshes).filter(m => m.layer === 'ground').flatMap(m => [...cornersOf(m)]);
  let above = 0;
  for (let i = 0; i < corners.length; i += 9) {
    const [x, y, z] = [0, 1, 2].map(k => (corners[i + k] + corners[i + 3 + k] + corners[i + 6 + k]) / 3), gap = ground.height(x, z) - y;
    assert.ok(gap > -0.02, `${x} ${z}: the ground is ${-gap} m too high`); // skirts hang below
    if (gap < 0.02) above++;
  }
  assert.equal(above, 2 * (SIDE / tile.ground.step) ** 2);
});

test('in a 5 m tile, flat squares are joined two by two: the relief stays within a metre, without a crack, for half the triangles', () => {
  for (const key of TOWNS.filter(key => tileOf(key).ground.step === 5)) {
    const { ground } = landed(tileOf(key)), edges = new Map<string, number>(), meshes = nearest(builtOf(key, 0).meshes).filter(m => m.layer === 'ground');
    assert.ok(weight(meshes) < 40_000, `${key}: ${weight(meshes)}`);
    let worst = 0;
    for (const p of meshes.map(cornersOf)) for (let i = 0; i < p.length; i += 9) {
      const corners = [0, 3, 6].map(k => [p[i + k], p[i + k + 1], p[i + k + 2]]);
      if (new Set(corners.map(([x, , z]) => `${x} ${z}`)).size < 3) continue; // a skirt
      const [x, y, z] = [0, 1, 2].map(k => corners.reduce((sum, c) => sum + c[k], 0) / 3);
      worst = Math.max(worst, Math.abs(ground.height(ground.x + x, ground.y - z) - y));
      corners.forEach((a, k) => { const b = corners[(k + 1) % 3], name = [a, b].map(c => c.join(' ')).sort().join(' | '); if (!(a[0] === b[0] && a[0] % SIDE === 0) && !(a[2] === b[2] && a[2] % SIDE === 0)) edges.set(name, (edges.get(name) ?? 0) + 1); });
    }
    assert.ok(worst < 1, `${key}: ${worst} m`);
    assert.equal([...edges.values()].filter(n => n === 1).length, 0, `${key}: an edge without its second triangle`);
  }
});

/** Sideways distance between the rows that reach the shared edge from the west, and the nearest ones that leave it to the east: the worst one. */
function rowGapAcross(west: BuiltTile, east: BuiltTile): number {
  const ends = (b: BuiltTile, edge: number) => b.instances.filter(i => i.shape === 'row').flatMap(({ matrices: m }) => {
    const out: { x: number; z: number; ux: number; uz: number }[] = [];
    for (let k = 0; k < m.length; k += 16) {
      const long = Math.hypot(m[k], m[k + 2]), side = Math.abs(m[k + 12] - edge) < Math.abs(m[k]) / 2 + 0.05 ? 1 : 0, [ux, uz] = [m[k] / long, m[k + 2] / long];
      if (side && Math.abs(ux) > 0.3) { const reach = (edge - m[k + 12]) / ux; out.push({ x: 0, z: m[k + 14] + uz * reach, ux, uz }); }
    }
    return out;
  });
  const a = ends(west, SIDE), b = ends(east, 0), gaps: number[] = [];
  for (const p of a) {
    const near = b.filter(q => Math.abs(q.z - p.z) < ROW_STEP && Math.abs(q.ux * p.uz - q.uz * p.ux) < 1e-3); // the same field: the same axis
    if (near.length) gaps.push(Math.min(...near.map(q => Math.abs(q.z - p.z) * Math.abs(p.ux))));
  }
  assert.ok(gaps.length > 20, `only ${gaps.length} rows cross this edge`);
  return Math.max(...gaps);
}
test('rows line up across an edge', () => assert.ok(rowGapAcross(builtOf('938_6309', 0), builtOf('939_6309', 0)) < 0.05));

test('objects stand on the ground at both steps of the relief', () => {
  for (const key of ['939_6308', '935_6310']) {
    const ground = groundOf(tileOf(key));
    for (const { shape, matrices: m } of builtOf(key, 0).instances) if (shape !== 'shade') for (let k = 0; k < m.length; k += 160) {
      assert.ok(Math.abs(m[k + 13] - ground.height(m[k + 12], m[k + 14])) < 0.15, `${key} ${shape}`);
    }
  }
});

test('level 1 is one mesh, and one more for its water, a small share of the triangles, without rows', () => {
  for (const key of ['939_6308', '938_6309', '935_6310', ...TOWNS]) {
    const near = builtOf(key, 0), far = builtOf(key, 1);
    assert.deepEqual([far.meshes.map(m => m.layer), far.instances.length], [near.meshes.some(m => m.layer === 'water') && tileOf(key).basins.length ? ['ground', 'water'] : ['ground'], 0]);
    assert.ok(weight(far.meshes) < 0.7 * weight(nearest(near.meshes)), key);
  }
});

test('of a mesh of several cells the picture draws one stretch, that holds every corner in view, and far less than the whole', () => {
  const camera = new PerspectiveCamera(46, 1.6, 1, 90_000), view = new Frustum(), point = new Vector3();
  let drawn = 0, whole = 0;
  for (const mesh of [...builtOf('844_6339', 1).meshes, ...builtOf('844_6339', 0).meshes].filter(({ parts }) => parts)) for (let turn = 0; turn < 12; turn++) {
    camera.position.set(500, 90, -500); camera.rotation.set(-0.2, turn * Math.PI / 6, 0, 'YXZ'); camera.updateMatrixWorld();
    view.setFromProjectionMatrix(camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse));
    const range = rangeInView(view, mesh.parts!, 0, 0) ?? { first: 0, count: 0 }, { position: p } = mesh;
    assert.equal(mesh.parts!.reduce((sum, { first, count }) => { assert.equal(first, sum); return sum + count; }, 0), mesh.count);
    for (let v = 0; v < mesh.count; v++) if ((v < range.first || v >= range.first + range.count) && view.containsPoint(point.fromArray(p, 3 * v))) assert.fail(`turn ${turn}: a corner of the ${mesh.layer} is in view and left out`);
    drawn += range.count; whole += mesh.count;
  }
  assert.ok(drawn < 0.65 * whole, `${drawn} of ${whole}`);
});
test('any quarter of a square is one stretch of its curve', () => {
  const at = Array.from({ length: 256 }, (_, k) => alongHilbert((k % 16 + 0.5) / 16, (Math.floor(k / 16) + 0.5) / 16));
  assert.equal(new Set(at).size, 256);
  for (const size of [8, 4, 2]) for (let j = 0; j < 16; j += size) for (let i = 0; i < 16; i += size) {
    const mine = Array.from({ length: size * size }, (_, k) => at[(j + Math.floor(k / size)) * 16 + i + k % size]);
    assert.equal(Math.max(...mine) - Math.min(...mine), size * size - 1);
  }
});

test('a town at level 1 keeps its large buildings and its tall ones, for less than 60,000 triangles', () => {
  for (const key of TOWNS) {
    const far = seenFrom(builtOf(key, 1).meshes, -5000);
    assert.ok(weight(far) < 60_000, `${key}: ${weight(far)}`);
    const { buildings, ground } = landed(tileOf(key)), tops = new Set<number>(), p = far.flatMap(m => [...cornersOf(m)]); // a 10 m square of the tile where something stands above the ground
    for (let i = 0; i < p.length; i += 3) if (p[i + 1] > ground.height(ground.x + p[i], ground.y - p[i + 2]) + 2.4) tops.add(Math.floor(p[i] / 10) * 1000 + Math.floor(-p[i + 2] / 10));
    const lost = buildings.filter(({ height, rings: [ring] }) => (area(ring) >= 100 || height >= 12) && !ring.some(([x, y]) => [-1, 0, 1].some(i => [-1, 0, 1].some(j => tops.has((Math.floor((x - ground.x) / 10) + i) * 1000 + Math.floor((y - ground.y) / 10) + j)))));
    assert.equal(lost.length, 0, `${key}: ${lost.length} large buildings are not drawn`);
  }
});

test('400 m away a quarter of a town draws its buildings once, plainer, with their windows and their sloping roofs, and its bridges whole', () => {
  for (const key of TOWNS) {
    const { meshes } = builtOf(key, 0), solid = meshes.filter(m => m.layer === 'building'), near = nearest(solid), far = seenFrom(solid, -LOD.building), quarters = (list: typeof near) => new Set(list.map(({ cell }) => `${cell.x} ${cell.z}`));
    assert.deepEqual([[...quarters(near)].sort(), far.length], [[...quarters(far)].sort(), quarters(far).size], key); // far away, one draw call a quarter
    assert.ok(weight(far) < 0.7 * weight(near), `${key}: ${weight(far)} for ${weight(near)}`);
    const bridges = buildTile({ ...tileOf(key), buildings: [] }, 0).meshes.filter(m => m.layer === 'building');
    assert.equal(weight(seenFrom(bridges, -LOD.building)), weight(nearest(bridges)), key);
    const uv = (list: typeof near) => list.flatMap(m => [...m.uv!.subarray(2 * m.first, 2 * (m.first + m.count))]), openings = (list: typeof near) => uv(list).filter((v, i) => i % 2 === 0 && v > 0).length;
    assert.ok(openings(far) > 0.4 * openings(near) && uv(far).some((v, i) => i % 2 && v > 1), `${key}: ${openings(far)} corners of windowed walls for ${openings(near)}`);
  }
});
test('from afar every building has a sloping roof, whatever its footprint, but for the terraces and the grey roofs of a town: flat tiles do not show from her height, and only the walls would', () => {
  let terraces = 0;
  for (const plain of [undefined, { off: 1.5, full: 0.85 }, { off: 3, full: 0.65 }]) {
    const { ground: grid, ...rest } = tileOf('849_6428'), ground = new Ground(grid), local = localise({ ground: grid, ...rest });
    for (const building of local.buildings.filter(({ kind, rings: [ring] }) => ring.length > 4 && area(ring) > 200 && !/^(Serre|Silo|Industriel)/.test(kind)).slice(0, 80)) {
      const sheet = new Sheet('building', SIDE), flat: number[] = [];
      buildings(ground, [building], sheet, plain);
      const [{ position: p, uv, color }] = sheet.meshes(), grey: number[] = [COVER.terrace, COVER.zinc, COVER.slate];
      for (let i = 0; i < p.length; i += 9) if (uv![(i / 9) * 6 + 1] <= -75) if (p[i + 1] === p[i + 4] && p[i + 1] === p[i + 7] && grey.includes(color[(i / 9) * 12 + 3] % 8)) terraces++; else flat.push(new Triangle(...[0, 3, 6].map(k => new Vector3().fromArray(p, i + k)) as [Vector3, Vector3, Vector3]).getNormal(new Vector3()).y);
      assert.ok(flat.every(up => up >= 0 && up < 0.9999), `${plain?.off ?? 'near'}: ${flat}`);
    }
  }
  assert.ok(terraces > 10, `${terraces}`);
});
test('the ridge of a wide building stays 5 m above its eaves at most, whatever its kind, and that of a house keeps its slope', () => {
  const ground = new Ground(tile.ground), risen = (width: number, kind: string) => {
    const ring: Point[] = [[100, 100], [100 + 3 * width, 100], [100 + 3 * width, 100 + width], [100, 100 + width]], { eave, roof } = shapeOf(ground, { kind, height: 12, rings: [ring] });
    return roof([100 + width, 100 + width / 2]) - eave;
  };
  for (const kind of ['Indifférenciée/Commercial et services', 'Industriel, agricole ou commercial/Industriel', 'Serre/Agricole']) assert.ok(Math.abs(risen(120, kind) - 5) < 1e-6, `${kind}: ${risen(120, kind)}`);
  assert.ok(Math.abs(risen(10, 'Indifférenciée/Résidentiel') - 1.6) < 1e-6, `${risen(10, 'Indifférenciée/Résidentiel')}`);
});

test('a wall that a neighbour hides is not drawn, one that shows is', () => {
  const ground = new Ground(new Grid(0, 0, 20, 51, new Float32Array(51 * 51))), house = (x: number, height: number) => ({ kind: 'Indifférenciée/Résidentiel', height, rings: [[[x, -110], [x + 10, -110], [x + 10, -100], [x, -100]] as Point[]] });
  const count = (...list: ReturnType<typeof house>[]) => { const sheet = new Sheet('building', SIDE); buildings(ground, list, sheet); return sheet.triangles; };
  const alone = count(house(100, 6)), apart = count(house(100, 6), house(120, 6)), row = count(house(100, 6), house(100.5, 6)), step = count(house(100, 6), house(110, 20)), tall = count(house(110, 20));
  assert.equal(apart, alone + count(house(120, 6)));
  assert.ok(row < 2 * alone - 1 && step < alone + tall, `${alone} alone, ${row} one in the other, ${step} beside a taller one of ${tall}`);
});
test('250 m away the roads of a tile full of them are a third lighter still, and lie on the ground', () => {
  for (const key of TOWNS) {
    const { ground: grid, ...tile } = tileOf(key), ground = new Ground(grid), sheets = buildTile({ ...tile, ground: grid, crops: [], streams: [] }, 0).meshes.filter(m => m.layer === 'sheet'), [near, far] = [nearest(sheets), seenFrom(sheets, -250)];
    assert.ok(near.length && far.length && weight(far) < weight(near) / 1.5, `${key}: ${weight(far)} for ${weight(near)}`);
    let off = 0;
    for (const p of far.map(cornersOf)) for (let i = 0; i < p.length; i += 9) {
      const [x, y, z] = [0, 1, 2].map(k => (p[i + k] + p[i + 3 + k] + p[i + 6 + k]) / 3), above = y - ground.height(x, z);
      if (above < 0 || above > 2) off++; // a quay, an underpass
    }
    assert.ok(off / weight(far) < 0.03, `${key}: ${off} of ${weight(far)} under the ground, or over 2 m above`);
  }
});
test('a tile with few roads keeps them whole from near to far, in one piece with its fields', () => {
  const sheets = builtOf('870_6298', 0).meshes.filter(m => m.layer === 'sheet');
  assert.equal(weight(seenFrom(sheets, -5000)), weight(nearest(sheets)));
});

test('from afar a square metre of the ground is drawn once, whatever the distance: large meshes take the place of small ones, on the same arrays', () => {
  for (const key of [...TOWNS, '939_6309']) {
    const { meshes } = builtOf(key, 0), ground = meshes.filter(m => m.layer === 'ground'), calls = [-1, -260, -600, -2000].map(x => seenFrom(ground, x));
    const flat = (list: typeof ground) => list.reduce((sum, m) => { const p = cornersOf(m); let up = 0; for (let i = 0; i < p.length; i += 9) up += Math.max(0, (p[i + 5] - p[i + 2]) * (p[i + 6] - p[i]) - (p[i + 3] - p[i]) * (p[i + 8] - p[i + 2])) / 2; return sum + up; }, 0);
    const bare = flat(nearest(ground));
    assert.ok(Math.abs(bare - SIDE ** 2) < 1, `${key}: ${bare}`);
    for (const list of calls) assert.ok(flat(list) > SIDE ** 2 - 1, key);
    assert.ok(calls[3].length === 4 && calls[0].length > 6, `${key}: ${calls.map(list => list.length)}`);
    assert.ok(new Set(ground.map(m => m.position)).size <= 4);
  }
});
test('a single tree is three triangles at level 1, as high as the tree, and trees that touch are one crown', () => {
  const alone = { ...tileOf('849_6428'), woods: [], hedges: [], basins: [], roads: [] }, [bare, planted] = [{ ...alone, trees: [] }, alone].map(tile => buildTile(tile, 1).meshes);
  const [more, squares] = [weight(seenFrom(planted, -5000)) - weight(seenFrom(bare, -5000)), new Set(alone.trees.map(({ x, y }) => `${Math.floor((x - alone.ground.x) / 12)}|${Math.floor((alone.ground.y - y) / 12)}`)).size];
  assert.equal(more, 3 * squares);
  assert.ok(squares < alone.trees.length);
  const { ground, trees } = alone, lone = trees.find(a => trees.every(b => a === b || Math.hypot(a.x - b.x, a.y - b.y) > 20))!, { x, y, height } = lone, tops = planted.flatMap(({ position: p }) => Array.from({ length: p.length / 3 }, (_, i) => p.slice(3 * i, 3 * i + 3)));
  assert.ok(tops.some(([a, b, c]) => Math.hypot(a - x + ground.x, c - ground.y + y) < 0.01 && Math.abs(b - ground.height(x, y) - height) < 0.5));
});

test('a near tree has its branches, a far one is a crown on a trunk, and what casts for both is plainer still', () => {
  const { shade, shrub: _, ...trees } = treeShapes(), size = (shape: { getAttribute(name: string): { count: number } }) => shape.getAttribute('position').count / 3;
  for (const [shape, [near, far]] of Object.entries(trees)) assert.ok(size(near) > (shape === 'fir' ? 80 : 130) && size(near) <= 200 && size(far) < 30 && size(shade[0]) < size(far), shape);
});
test('the trees of a crowded cell lose their branches 24 m away, the others 40 m away', () => {
  const cell = { x: 0, z: -500, half: 62.5, top: 0 }, of = (trees: number, d: number) => detailOf({ shape: 'broadleaf', cell, matrices: { length: trees * 16 } } as InstanceData, { x: 62.5 + d, y: 0, z: -500 });
  assert.deepEqual([of(20, 31), of(20, 39), of(20, 41), of(120, 23), of(120, 31)], [0, 0, 1, 0, 1]);
});
test('nothing is missing from a tree or a cloud whose hidden facets are left out: from outside, one always meets the front of a facet', () => {
  const ray = new Raycaster(), from = new Vector3(), middle = new Vector3();
  for (const [name, shape, triangles] of [['cloud', cloudShape(), 560], ['broadleaf', treeShapes().broadleaf[0], 180], ['fruit', treeShapes().fruit[0], 160]] as const) {
    const mesh = new Mesh(shape, new MeshBasicMaterial({ side: DoubleSide })), count = shape.getAttribute('position').count / 3;
    shape.computeBoundingBox(); shape.boundingBox!.getCenter(middle);
    assert.ok(count < triangles, `${name}: ${count}`);
    for (let i = 0; i < 1500; i++) {
      const y = 1 - (2 * i + 1) / 1500, a = i * 2.399963, r = Math.sqrt(1 - y * y), way = new Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
      from.set(Math.sin(i), Math.sin(i * 1.7) * 0.5, Math.cos(i * 2.3)).multiplyScalar(name === 'cloud' ? 0.8 : 0.15).add(middle).addScaledVector(way, 6);
      const [first] = (ray.set(from, way.clone().negate()), ray.intersectObject(mesh));
      if (first && first.point.y > 0.35 * (name === 'cloud' ? -9 : 1)) assert.ok(first.face!.normal.dot(way) > -1e-3, `${name}, ray ${i}`);
    }
  }
});
test('a shade casts for the trees, wherever they are drawn one by one, and a shrub for itself, when it is near', () => {
  assert.deepEqual((['broadleaf', 'shrub', 'row', 'shade'] as const).map(shape => [plantCasts(shape, 0), plantCasts(shape, 1)]), [[false, false], [true, false], [false, false], [true, true]]);
  const { instances } = builtOf('862_6309', 0), of = (test: (shape: string) => boolean) => instances.filter(({ shape }) => test(shape)).flatMap(({ matrices: m }) => Array.from({ length: m.length / 16 }, (_, k) => `${m[16 * k + 12].toFixed(2)} ${m[16 * k + 14].toFixed(2)}`)).sort();
  assert.deepEqual(of(shape => shape === 'shade'), of(shape => !['row', 'shrub', 'shade'].includes(shape)));
});

test('from afar the walls keep their windows: at night they are lit one by one, as near', () => {
  const lit = (from: number) => builtOf('849_6428', 0).meshes.filter(m => m.layer === 'building' && m.from === from && m.only !== 'shadow').reduce((sum, { uv }) => sum + uv!.filter((v, i) => i % 2 === 1 && v > 0).length, 0);
  assert.ok(lit(0) > 1000 && lit(LOD.building) > 1000, `${lit(0)} near, ${lit(LOD.building)} from afar`);
});

test('a cell with fewer than thirty trees of one shape gives them to a cell twice as wide', () => {
  for (const key of ['869_6299', '862_6309']) {
    const trees = builtOf(key, 0).instances.filter(({ shape }) => shape !== 'row' && shape !== 'shrub' && shape !== 'shade'), few = trees.filter(({ cell, matrices }) => cell.half < 125 && matrices.length < 30 * 16);
    assert.deepEqual([trees.length > 0, few.length], [true, 0], key);
  }
});

test('from afar a river is as wide as from near, and goes as far as its tile', () => {
  const key = '878_6296', wide = (level: 0 | 1) => builtOf(key, level).meshes.filter(m => m.layer === 'water').reduce((sum, { position: p }) => { for (let i = 0; i < p.length; i += 9) sum += Math.abs((p[i + 3] - p[i]) * (p[i + 8] - p[i + 2]) - (p[i + 6] - p[i]) * (p[i + 5] - p[i + 2])) / 2; return sum; }, 0);
  assert.ok(wide(1) > 0.95 * wide(0) && wide(1) <= wide(0), `${wide(1)} m² for ${wide(0)}`); // the streams are missing
  const [river] = builtOf(key, 1).meshes.filter(m => m.layer === 'water');
  assert.equal(meshShown(river, { x: -3000, y: 100, z: -500 }), true); // as far as its tile: a river that stops in a field is seen
});
test('the far relief leaves its place to the tiles, and walls the hole', () => {
  const area = (list: Uint16Array) => { let flat = 0, walls = 0; for (let i = 0; i < list.length; i += 3) list.slice(i, i + 3).every(v => v < 81) ? flat++ : walls++; return [flat, walls]; };
  assert.deepEqual(area(farIndex(8, 1, () => false)), [128, 64]);
  assert.deepEqual(area(farIndex(8, 4, () => false)), [8, 16]);
  assert.deepEqual(area(farIndex(8, 1, (i, j) => i >= 4 && j >= 4)), [96, 64]);
  assert.deepEqual(area(farIndex(8, 4, (i, j) => i >= 4 && j >= 4)), [6, 16]);
});

test('the far relief draws each of its squares once, and those of the horizon four by four', () => {
  const at = pointAt(line, 185_300), blocks = far.map(grids => farBlock(grids, new MeshBasicMaterial())), squares = far.flat(), strides = squares.map(grid => strideOf(grid, at)), point = new Vector3();
  blocks.forEach(block => block.dress(at, new Map()));
  const meshes = blocks.flatMap(({ group }) => group.children as Mesh[]).filter(mesh => mesh.geometry.drawRange.count > 0);
  assert.ok(meshes.length - strides.filter(stride => stride !== 4).length <= far.length && far.length < squares.length / 2.5, `${meshes.length} meshes for ${squares.length} squares`);
  let flat = 0;
  for (const { geometry } of meshes) {
    const { drawRange: { count }, attributes: { position }, boundingSphere } = geometry, corners = Array.from({ length: count }, (_, i) => geometry.index!.getX(i));
    for (const corner of new Set(corners)) assert.ok(boundingSphere!.distanceToPoint(point.fromBufferAttribute(position, corner)) < 0.01);
    for (let i = 0; i < count; i += 3) { // counted from above: a wall has no surface there
      const [a, b, c] = [0, 1, 2].map(k => point.fromBufferAttribute(position, corners[i + k]).toArray());
      flat += ((b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])) / 2;
    }
  }
  assert.equal(flat, squares.length * 16_000 ** 2);
});

test('a mesh is left out by its box, more often than by its sphere, and never while a corner of it is in view', () => {
  const camera = new PerspectiveCamera(60, 0.46, 1, 90_000), view = new Frustum(), ball = new Sphere(), point = new Vector3(), meshes = builtOf('844_6339', 0).meshes;
  let boxes = 0, spheres = 0;
  for (let turn = 0; turn < 12; turn++) {
    camera.position.set(500, 90, -500); camera.rotation.set(-0.2, turn * Math.PI / 6, 0, 'YXZ'); camera.updateMatrixWorld();
    view.setFromProjectionMatrix(camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse));
    for (const mesh of meshes) {
      const [x, y, z, r] = mesh.sphere, p = cornersOf(mesh), kept = inView(view, mesh, 0, 0);
      boxes += +kept; spheres += +view.intersectsSphere(ball.set(point.set(x, y, z), r));
      if (!kept) for (let i = 0; i < p.length; i += 3) if (view.containsPoint(point.set(p[i], p[i + 1], p[i + 2]))) assert.fail(`turn ${turn}: a ${mesh.layer} mesh is in view and left out`);
    }
  }
  assert.ok(boxes < 0.9 * spheres, `${boxes} by the box, ${spheres} by the sphere`);
});

/* ---------- the budget ---------- */
const START = line.length - 6000, everyHundredMetres = () => Array.from({ length: 61 }, (_, i) => START + i * 100);
const SCREENS = [...VIEWS.phone, ...VIEWS.desktop];
// Towns, and dense woods (km 25.2, 71.94, 138.88, 232.662), for their triangles; km 148.16, 221.762, 234.062, 235.462 and 286.92 for their draw calls; orchards and pines (km 219.072, 221.722, 232.652), heavier between two hundreds of metres than on them.
// Km 234.018, and 235.473 to 235.476 while a level leaves: one metre and four of the line, that no even step finds.
const HEAVIEST = [0, 5.9, 25.2, 71.94, 93.984, 94.384, 138.88, 148.16, 186.497, 219.072, 221.722, 221.762, 224.862, 232.652, 232.662, 234.018, 234.062, 235.462, 235.473, 235.474, 235.476, 267.262, 286.92, 301.778];
test('the heaviest places of the line stay in budget, on a phone and on a desktop, as near and as far as a zoom goes, also while a level takes the place of another', () => {
  const over = HEAVIEST.flatMap(km => { const held = swapping(km * 1000, 100); return SCREENS.flatMap(screen => [drawn(km * 1000, screen), ...(held ? [drawn(km * 1000, screen, held)] : [])].map(view => ({ km, screen: screen.join(' × '), ...view }))); }).filter(overBudget);
  assert.deepEqual(over, []);
});
test('and where she leaves a village, with its station still in the picture', () => {
  const left = villages.slice(0, -1).flatMap(({ id, s }) => [BEFORE, 39, LEFT_BEHIND].flatMap(d => SCREENS.map(screen => ({ id, d, screen: screen.join(' × '), ...drawn(s + d, screen) }))));
  assert.deepEqual(left.filter(overBudget), []);
});
const AROUND = [...TURNED, { turn: 175 * Math.PI / 180, tilt: 0 }];
test('and when the view is turned around her, where it is the heaviest', () => {
  const over = [96.384, 168.697, 170.247, 170.447, 170.647, 186.497, 188.697, 219.362, 219.462, 235.462, 268.977, 224.842, 236.392, 303.878, 304.078, 304.218, 304.238, 304.758].flatMap(km => [undefined, swapping(km * 1000, 100)].flatMap(held => (held === null ? [] :
    [VIEWS.desktop[0], VIEWS.phone[2]].map(screen => ({ km, screen: screen.join(' × '), ...drawnZoomed(poseAt(line, km * 1000), screen, { held, aims: AROUND }) }))))).filter(overBudget);
  assert.deepEqual(over, []);
});
test('and in the free flight, over the heaviest places of the plateau', () => {
  const top = joinTops(936_000, 6_309_000, 1000, 2000, [0, 1].map(j => buildTop(tileOf(`936_${6309 + j}`)))), screen = VIEWS.desktop[0];
  const over = [[936_875, 6_309_875, 300], [936_875, 6_310_125, 285]].map(([x, y, heading]) => { const pose = { x, y, z: top.height(x, y) + 8, heading, pitch: 0, bank: 0 }; return { x, y, ...heaviest(pose, screen, ZOOMS.map(by => flown(pose, screen, top, by)), { extras: OUTFIT }) }; }).filter(overBudget);
  assert.deepEqual(over, []);
});
test('the count looks from as near and as far as a zoom goes', () => {
  const pose = poseAt(line, 185_300), metres = ZOOMS.map(by => { const camera = new PerspectiveCamera(60, 390 / 844); placed(pose, undefined, by)(camera); return Math.hypot(camera.position.x - pose.x + origin.x, camera.position.y - pose.z, camera.position.z - origin.y + pose.y); });
  assert.deepEqual(metres.map(m => m.toFixed(1)), ['5.2', '2.6', FARTHEST.toFixed(1)]);
});
test('the count follows the light: a low sun, or the moon, draws more shadows than noon', () => {
  const count = (elevation: number) => drawnFrom(poseAt(line, 185_300), VIEWS.desktop[0], { suns: [{ elevation, azimuth: 92 }] }), whole = drawn(185_300, VIEWS.desktop[0]);
  assert.ok(count(5).triangles > count(69).triangles + 5000 && count(-20).triangles > count(69).triangles, `${count(5).triangles} ${count(-20).triangles} ${count(69).triangles}`);
  assert.ok([5, 69, -20].every(elevation => count(elevation).triangles <= whole.triangles * 1.005), 'the suns of the count hold the heaviest');
});
test('what the count adds to the landscape is what the scene may add: her outfit, the tube, the terrace, the object by the road', async () => {
  const size = (mesh: Mesh) => (mesh.geometry.index ?? mesh.geometry.attributes.position).count / 3 * ((mesh as { count?: number }).count ?? 1);
  const sum = (meshes: Mesh[], casts = (mesh: Mesh) => mesh.castShadow) => meshes.reduce(({ calls, triangles }, mesh) => { const passes = casts(mesh) ? 2 : 1; return { calls: calls + passes, triangles: triangles + passes * size(mesh) }; }, { calls: 0, triangles: 0 });
  const { bee, dress, pose, worn } = await openBee(), body: Mesh[] = [], items = new Map<string, { calls: number; triangles: number }>();
  bee.group.traverse(o => { if (o instanceof Mesh) body.push(o); });
  assert.deepEqual([sum(body).calls, sum(body).triangles <= 2 * 8100], [4, true]);
  let heaviest = 0;
  for (const { id, anchor } of (accessories as Accessory[]).filter(item => item.model)) {
    await dress([id]); pose();
    const meshes = worn(), mine = sum(meshes);
    heaviest = Math.max(heaviest, 2 * size(meshes[0]));
    if (mine.triangles > (items.get(anchor)?.triangles ?? 0)) items.set(anchor, mine);
  }
  const all = (list: { calls: number; triangles: number }[]) => list.reduce((a, b) => ({ calls: a.calls + b.calls, triangles: a.triangles + b.triangles }));
  assert.deepEqual(all([...items.values()]), OUTFIT);
  const tunnel = createTunnel(false), terrace = createTerrace(false), find = createFind(async () => {}, false), tube = sum(tunnel.group.children as Mesh[]), left = sum(terrace.group.children as Mesh[]), held = sum([terrace.cup]), ring = find.group.children.at(-1) as Mesh & { count: number };
  const resting = all([OUTFIT, tube, left, held, { calls: 1, triangles: 2 * terrace.steam.count }]), flying = all([OUTFIT, tube, left, { calls: 3, triangles: heaviest + 2 * ring.count }]); // she finds nothing while she rests, and drinks nothing while she flies
  assert.deepEqual([Math.max(resting.calls, flying.calls), Math.max(resting.triangles, flying.triangles)], [EXTRAS.calls, EXTRAS.triangles]);
  terrace.show({ x: 0, y: 0, z: 0, heading: 0, pitch: 0, bank: 0 }, false, 0, 0, true, true, true); // in the free flight around a halt
  assert.deepEqual(sum((terrace.group.children as Mesh[]).filter(mesh => mesh.visible)), TERRACE);
});

const mostOf = (count: 'triangles' | 'calls') => everyHundredMetres().map(s => Math.max(...SCREENS.map(screen => drawn(s, screen)[count])));

test('the heaviest view of the six kilometres stays in budget', () => {
  const views = mostOf('triangles'); // instances count for what they draw
  assert.ok(Math.min(...views) > 0 && Math.max(...views) <= BUDGET.triangles, String(Math.max(...views)));
});
test('and so do its draw calls', () => {
  const views = mostOf('calls');
  assert.ok(Math.max(...views) <= BUDGET.drawCalls, String(Math.max(...views)));
});
test('and so do the heaviest views around the village, found by outils/budget-villages.mjs: triangles, then draw calls', () => {
  const west = 935_000, south = 6_309_000, keys = [0, 1, 2].flatMap(i => [0, 1, 2].map(j => `${935 + i}_${6309 + j}`)), top = raiseVillages(joinTops(west, south, 3000, 3000, keys.map(key => buildTop(tileOf(key)))));
  const views = [[936_989, 6_310_486, 240, 3], [936_509, 6_310_246, 80, 3], [936_619, 6_310_006, 60, 3], [936_499, 6_310_496, 170, 3], [936_985, 6_310_440, 258, 3], [936_739, 6_310_496, 260, 3]].map(([x, y, heading, up]) => {
    const pose = { x, y, z: top.height(x, y) + up, heading, pitch: 0, bank: 0 }, screen = [1280, 800];
    return heaviest(pose, screen, ZOOMS.map(by => flown(pose, screen, top, by)), { extras: OUTFIT });
  });
  assert.ok(Math.max(...views.map(({ triangles }) => triangles)) > 420_000, 'the village is counted');
  assert.deepEqual(views.filter(overBudget), []);
});
test('every view stays in budget at 25 km/h with the tiles really on show, while one level takes the place of another', async () => {
  const PREPARED = 2000; // milliseconds from an order to its tile
  const ordered: { at: number; tile: Wanted }[] = [], stream = new TileStream<Wanted, { wanted: Wanted }>({ order: tile => ordered.push({ at: clock, tile }), raise: tile => ({ wanted: tile }), compile: async () => {}, show() {}, free() {} });
  const most = SCREENS.map(([w, h]) => ({ view: `${w} × ${h}`, triangles: 0, calls: 0 }));
  let clock = 0, full = 0;
  for (let s = START - 200; s < line.length; s += 3.5) {
    const { x, y } = pointAt(line, Math.max(s, START)), before = [...stream.held.values()];
    clock += 500; // 3.5 m at 25 km/h
    while (ordered.length && ordered[0].at + PREPARED <= clock) stream.answer(ordered.shift()!.tile);
    stream.update(wantedTiles(x, y, available), clock);
    await new Promise(done => setImmediate(done));
    if (s < START) continue;
    const held = [...stream.held.values()].map(tile => tile.wanted);
    full = Math.max(full, held.filter(tile => tile.level === 0).length);
    if (Math.round((s - START) / 3.5) % 6 === 0 || before.length !== held.length || before.some((tile, i) => tile.wanted !== held[i])) SCREENS.forEach((screen, i) => {
      const { triangles, calls } = drawn(s, screen, held);
      most[i].triangles = Math.max(most[i].triangles, triangles); most[i].calls = Math.max(most[i].calls, calls);
    });
  }
  assert.equal(full, BUDGET.fullTiles); // a full tile leaves before another comes
  assert.deepEqual(most.filter(({ triangles, calls }) => !(triangles > 200_000 && triangles <= BUDGET.triangles && calls <= BUDGET.drawCalls)), []);
});

test('a roof carries its own metres: along its ridge and down its slope, as long as the edges of its triangles, and never far from zero', () => {
  let roofs = 0, down = 0, afar = 0;
  for (const { position, uv, from } of buildTile(tileOf('940_6308'), 0).meshes.filter(m => m.layer === 'building' && m.only !== 'shadow')) for (let i = 0; i < position.length / 3; i += 3) {
    const corner = [i, i + 1, i + 2].map(k => ({ at: new Vector3().fromArray(position, 3 * k), u: uv![2 * k], v: uv![2 * k + 1] }));
    if (Math.max(...corner.map(({ v }) => v)) > -75) continue;
    if (from) afar++; else roofs++;
    corner.forEach(({ at, u, v }, k) => {
      const next = corner[(k + 1) % 3];
      assert.ok(Math.abs(Math.hypot(next.u - u, next.v - v) - at.distanceTo(next.at)) < 0.01, `${at.toArray()}: ${Math.hypot(next.u - u, next.v - v)} m for ${at.distanceTo(next.at)}`);
      assert.ok(Math.max(Math.abs(u), -100 - v) < 200, `${u} ${v}`);
      if (at.y - next.at.y > 0.1) { down++; assert.ok(next.v < v); }
    });
  }
  assert.ok(roofs > 200 && down > 200 && afar > 100, `${roofs} triangles of roof near, ${afar} from afar`);
});
