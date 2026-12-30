import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { PerspectiveCamera, Triangle, Vector3 } from 'three';
import { spotAt, tileOf, type Item, type Spot } from '../../../commun/decor.ts';
import { decodeTile } from '../../../commun/tile.ts';
import { frame } from '../camera.ts';
import { createPilot, pilot, type Below } from '../free/pilot.ts';
import { LAMPS } from '../scene/materials.ts';
import { DECORS, RADIUS, localAt, nearArrival, placed, raiseTops } from './decor.ts';
import { dress } from './dressing.ts';
import { cropOf } from './crops.ts';
import { SIDE, localise, spans, type P } from './ground.ts';
import { buildTile, buildTop } from './index.ts';
import { groundOf, landed } from './land.ts';
import { STYLES, type Model } from './styles.ts';
import { joinTops } from './top.ts';
import { modelOf } from './views.ts';

/** Every triangle of a model, in metres. */
function facesOf(file: string): Triangle[] {
  const bytes = readFileSync(new URL(`../../public/modeles/${file}`, import.meta.url)), size = bytes.readUInt32LE(12), { accessors, bufferViews, meshes: [{ primitives: [{ attributes, indices }] }] } = JSON.parse(bytes.toString('utf8', 20, 20 + size));
  const start = (n: number) => 28 + size + bufferViews[accessors[n].bufferView].byteOffset, at = start(attributes.POSITION), of = start(indices);
  const corner = (i: number) => { const k = at + bytes.readUInt16LE(of + i * 2) * 12; return new Vector3(bytes.readFloatLE(k), bytes.readFloatLE(k + 4), bytes.readFloatLE(k + 8)); };
  return Array.from({ length: accessors[indices].count / 3 }, (_, i) => new Triangle(corner(3 * i), corner(3 * i + 1), corner(3 * i + 2)));
}

for (const decor of DECORS) {
  const real = decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))), tile = landed(real), ground = groundOf(real), style = STYLES[decor.style];
  const pieces = placed(decor, ground, name => modelOf(style.pieces[name].file)), middle = localAt(decor, ground, [0, 0]), away = ([x, z]: P, [a, b]: P = middle) => Math.hypot(x - a, z - b);
  const { meshes, crowns } = dress(decor, ground, pieces);

  /** To the right and to the front of the middle, for who corrects decor.json. */
  const seen = ([x, z]: P) => { const a = decor.heading * Math.PI / 180, e = x - middle[0], n = middle[1] - z; return [n * Math.sin(a) - e * Math.cos(a), e * Math.sin(a) + n * Math.cos(a)].map(v => v.toFixed(1)).join('; '); };

  test(`${decor.style}: its buildings stand in their circle or on its own land, as what dresses it, on one tile and in nobody's field, tree or house`, () => {
    if (!decor.land) for (const { name, foot } of pieces) for (const p of foot) assert.ok(away(p) < RADIUS.pieces, `${name}: ${away(p)} m`);
    const { instances } = buildTile(real, 0), local = localise({ ...tile, crops: tile.crops.slice(0, tile.crops.length - (decor.land?.crops.length ?? 0)) }), rows = local.crops.filter(({ code }) => cropOf(code).rows), own = decor.land?.line.map(spot => localAt(decor, ground, spot)), squares = new Map<string, P>(), wrong: string[] = []; // one place for each square of 0.5 m that something covers: the boulders of the fine ground, not that ground itself
    for (const [name, { position: p, uv }] of Object.entries(meshes)) for (let i = 0; i < p.length; i += 3) if (name !== 'soil' || uv![i / 3 * 2] < 0) squares.set(`${Math.round(p[i] * 2)}|${Math.round(p[i + 2] * 2)}`, [p[i], p[i + 2]]);
    for (const [x, z] of [...pieces.flatMap(({ foot }) => foot), ...squares.values()]) {
      assert.ok(own ? spans([own], [1, 0], z).some(([a, b]) => x > a && x < b) : away([x, z]) < RADIUS.dressing, `not on its land, at ${seen([x, z])}`);
      assert.ok(x > 0 && x < SIDE && z < 0 && z > -SIDE, 'out of its tile');
      for (const { rings } of [...local.buildings, ...rows]) if (spans(rings, [1, 0], z).some(([a, b]) => x > a && x < b)) wrong.push(`in a building or a field, at ${seen([x, z])}`);
    }
    for (const { shape, matrices } of instances) if (shape !== 'shade' && shape !== 'row') for (let i = 0; i < matrices.length; i += 16) {
      const plant = [matrices[i + 12], matrices[i + 14]];
      for (const p of squares.values()) if (away(plant, p) < 1) wrong.push(`on a ${shape}, at ${seen(p)}`);
    }
    assert.deepEqual(wrong, []);
  });

  if (ground.grid.finer) test(`${decor.style}: nothing is drawn of the bare earth and of the boulders where the cliff hides them`, () => {
    const corners = (name: 'earth' | 'soil', seen: (at: number, uv: Float32Array, p: Float32Array) => boolean) => { const { uv, position: p } = meshes[name]!; return Array.from({ length: p.length / 9 }, (_, t) => [0, 1, 2].some(k => seen(3 * t + k, uv!, p))); };
    const earth = corners('earth', (at, uv) => uv[2 * at] > 0.06), soil = corners('soil', (at, uv, p) => uv[2 * at] >= 0 || p[3 * at + 1] > ground.height(p[3 * at], p[3 * at + 2]) - 0.06);
    assert.ok(earth.length > 100 && soil.length > 1000); assert.ok(earth.every(Boolean)); assert.ok(soil.every(Boolean));
  });

  test(`${decor.style}: no building meets another`, () => {
    const apart = ({ name }: typeof pieces[number]) => !!style.pieces[name].joins; // a rampart closes on its towers
    const joined = decor.style === 'confluence' ? [3, 4, 5, 6, 7, 8] : []; // the houses around the passage of Lyon stand wall against wall, as on the picture
    for (const [i, one] of pieces.entries()) for (const [k, other] of pieces.entries()) if (one !== other && !apart(one) && !apart(other) && !(joined.includes(i) && joined.includes(k)) && Math.abs(one.y - other.y) < 3) for (const p of one.foot) for (const q of other.foot) assert.ok(away(p, q) > 0.3, // between their boxes: that of the mill holds its balcony, ten metres up. One may stand on another: a tower on its rock
      `${one.name} and ${other.name}: ${away(p, q)} m`);
  });

  test(`${decor.style}: its models are light, stand on their feet, and their lamps are on them`, () => {
    for (const { name } of decor.pieces) {
      const piece = style.pieces[name], models: Model[] = piece.spins ? [piece, piece.spins] : [piece];
      assert.ok(models.reduce((sum, { file }) => sum + modelOf(file).triangles, 0) <= piece.most, name);
      assert.ok(Math.abs(modelOf(piece.file).min.y) < 0.01, name);
      for (const { file, lamps } of models) {
        const faces = facesOf(file), near = new Vector3();
        assert.ok(lamps.length <= LAMPS, name);
        for (const [x, y, z, radius] of lamps) { const at = new Vector3(x, y, z), d = Math.min(...faces.map(face => face.closestPointToPoint(at, near).distanceTo(at))); assert.ok(d < radius * 0.6, `${name}, lamp at ${[x, y, z]}: ${d} m from its surface`); }
      }
    }
  });

  test(`${decor.style}: ${decor.halt === undefined ? 'she comes down in the yard, or on one of its levels, and ' : ''}she flies over the buildings`, () => {
    const top = raised(), { x: west, y: south } = ground.grid, below: Below = { floor: (x, z) => top.height(west + SIDE / 2 + x, south + SIDE / 2 - z), w: 5000, d: 5000, speed: 9 };
    const at = ([x, y]: number[]) => ({ x: x - west - SIDE / 2, z: south + SIDE / 2 - y }), floor = ({ x, z }: { x: number; z: number }) => ground.height(x + SIDE / 2, z - SIDE / 2), from = at(spotAt(decor, [6, 60]));
    const lands = (spot: Spot) => {
      const yard = at(spotAt(decor, spot)), goal = { ...yard, y: floor(yard) + 1.5 };
      let s = createPilot(from.x, floor(from) + 20, from.z, 0);
      for (let i = 0; i < 40 * 60; i++) s = pilot(s, { goal }, 1 / 60, below);
      return Math.hypot(s.x - yard.x, s.z - yard.z) < 2 && s.y - floor(s) < 4;
    };
    // A village on levels has its open places where its picture shows them: in the middle of a yard, or of a level.
    const middleOf = ({ at: [right, front] = [0, 0], turn = 0, line = [] }: Pick<Item, 'at' | 'turn' | 'line'>): Spot => { const a = turn * Math.PI / 180, [u, v] = [0, 1].map(k => line.reduce((sum, p) => sum + p[k]!, 0) / line.length); return [right + u * Math.cos(a) + v * Math.sin(a), front - u * Math.sin(a) + v * Math.cos(a)]; };
    const levels = decor.land?.levels ?? [], open: Spot[] = levels.length ? [...decor.dressing.filter(({ kind, on }) => kind === 'yard' && on === undefined), ...levels.flatMap(level => ('line' in level ? [level] : []))].map(middleOf).filter(spot => Math.hypot(...spot) < RADIUS.pieces) : [[0, 10]];
    // Only the village of the arrival is flown over freely: at a halt, she comes down by the carrier.
    assert.ok(decor.halt !== undefined || open.some(lands), `nowhere to come down, among ${open.length} places`);
    for (const { name, x, z, top: y } of pieces) assert.ok(top.height(west + x, south - z) >= y - 1e-3, name);
  });

  test(`${decor.style}: a piece twice as large covers twice as much, is twice as tall, and what stands against it grows with it`, () => {
    /** The first piece alone, with one thing against it. `stands`: the corners of that thing from the foot of the piece, in the metres of its model. */
    const grown = (scale: number, thing: Item) => {
      const one = { ...decor, pieces: [{ ...decor.pieces[0], scale }], dressing: [{ ...thing, on: 0 }] }, [piece] = placed(one, ground, name => modelOf(style.pieces[name].file)), { meshes, crowns } = dress(one, ground, [piece]);
      const { x, y, z, foot, top } = piece, corners = Object.entries(meshes).flatMap(([name, { position: p }]) => name === 'soil' ? [] : Array.from({ length: p.length / 3 }, (_, i) => new Vector3(p[3 * i], p[3 * i + 1], p[3 * i + 2])));
      const wide = [0, 1].map(k => (Math.max(...foot.map(p => p[k])) - Math.min(...foot.map(p => p[k]))) / scale);
      return { piece, meshes, crowns, size: [...wide, (top - y) / scale], stands: corners.flatMap(p => p.sub(new Vector3(x, y, z)).divideScalar(scale).toArray()) };
    };
    const near = (a: ArrayLike<number>, b: ArrayLike<number>, what: string, most = 2e-3) => { assert.equal(a.length, b.length, what); for (let i = 0; i < a.length; i++) assert.ok(Math.abs(a[i] - b[i]) < most, `${what}: ${a[i]}, not ${b[i]}`); };
    for (const [thing, sort] of [[{ kind: 'window', at: [1, 4] }, 'low'], [{ kind: 'bulbs', spots: [[1, 4, 2]] }, 'glow']] as [Item, 'low' | 'glow'][]) {
      const [one, two] = [1, 2].map(scale => grown(scale, thing)), flow = (all: typeof one) => all.meshes[sort]!.flow!;
      near(two.size, one.size, 'the piece'); near(two.stands, one.stands, thing.kind);
      near(flow(two), flow(one).map(v => (sort === 'glow' ? 2 * v : v)), sort === 'glow' ? 'a halo' : 'its sides and their light');
    }
    // on the real relief: a tree of 3 m, and the light that a door throws 2 m far
    const { piece: { x, z, yaw }, crowns: [crown] } = grown(2, { kind: 'cypress', spots: [[2, 6, 3]] }), [a, b] = [x + 4 * Math.cos(yaw) + 12 * Math.sin(yaw), z + 12 * Math.cos(yaw) - 4 * Math.sin(yaw)];
    near([...crown.foot[0], crown.top], [a, b, ground.height(a, b) + 6], 'a tree');
    const { position: p } = grown(2, { kind: 'spill', at: [2, 6], size: 2 }).meshes.glow!, far: number[] = [];
    for (let i = 0; i < p.length; i += 3) { near([p[i + 1]], [ground.height(p[i], p[i + 2]) + 0.02], 'the light on the ground'); far.push(away([p[i], p[i + 2]], [a, b])); }
    near([Math.max(...far)], [4], 'how far it goes', ground.grid.finer ? 0.15 : undefined); // on small squares, one that is nearly covered is drawn whole: see `fill`
  });
  function raised() { const top = joinTops(ground.grid.x, ground.grid.y, SIDE, SIDE, [buildTop(real)]); raiseTops(top, ground, [...pieces, ...crowns]); return top; }
}

test('a wall of cut stone climbs with its line: its foot and its coping keep to it, and its stones are sawn', () => {
  const decor = DECORS.find(({ style }) => style === 'tuffeau')!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))));
  const { position: p, uv } = dress({ ...decor, dressing: [{ kind: 'ashlar', size: 1, line: [[0, 0, 0], [6, 0, 3]] }] }, ground, []).meshes.solid!, [from, to] = [[0, 0], [6, 0]].map(at => localAt(decor, ground, at as [number, number]));
  const over = Array.from({ length: p.length / 3 }, (_, i) => p[3 * i + 1] - decor.land!.z - ((p[3 * i] - from[0]) * (to[0] - from[0]) + (p[3 * i + 2] - from[1]) * (to[1] - from[1])) / 36 * 3);
  assert.ok(Math.min(...over) > -0.4 && Math.max(...over) < 1.4 && Math.max(...over) > 0.95, `${Math.min(...over)} to ${Math.max(...over)} m`);
  assert.ok(uv!.every((v, i) => i % 2 || v >= 1));
});

// `place`: the one of the page of the villages, as docs/villages/ says it. `of`: which piece is meant, for a name of the sheet that is not one of its models.
for (const { title, style, sheet, place: [right, front, up, turn, down, fov], of, most } of [
  { title: 'Le Seuil des Blés', style: 'tuffeau', sheet: '08-tuffeau', place: [2, 45.8, 12, 2.5, 11.8], of: {}, most: [8, 24] },
  { title: 'Le Départ des Cimes', style: 'alpes', sheet: '17-alpes', place: [-0.1, 45.8, 0.8, -0.1, -0.2, 41.8], of: { 'chalet-devant': 3, 'chalet-est': 4, 'chalet-haut': 5, 'chalet-droit': 6, 'chalet-gauche': 7 }, most: [22, 75] }, // the end of the ramp of its shed is the worst: longer on the picture
] as { title: string; style: string; sheet: string; place: number[]; of: Record<string, number>; most: [number, number] }[]) test(`${title} lies over its picture: seen from where that was taken, each corner measured on it is where the picture has it`, () => {
  type Mark = { at: [number, number, number]; px: [number, number] };
  const { buildings } = JSON.parse(readFileSync(new URL(`../../../docs/villages/releves/${sheet}.json`, import.meta.url), 'utf8')) as { buildings: { name: string; points: Mark[] }[] };
  const decor = DECORS.find(one => one.style === style)!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))));
  const pieces = placed(decor, ground, name => modelOf(STYLES[style].pieces[name].file)), camera = new PerspectiveCamera(), [x, z] = localAt(decor, ground, [right, front]), [a, b] = localAt(decor, ground, [0, 0]);
  frame(camera, 1536, 864); if (fov) camera.fov = fov; camera.updateProjectionMatrix();
  camera.position.set(x, decor.land!.z + up, z); camera.rotation.set(-down * Math.PI / 180, Math.atan2(x - a, z - b) - turn * Math.PI / 180, 0, 'YXZ'); camera.updateMatrixWorld();
  const off = buildings.flatMap(({ name, points }) => {
    const piece = pieces[of[name] ?? decor.pieces.findIndex(one => one.name === name)];
    return points.map(({ at, px: [u, v] }) => { const seen = new Vector3(...at).multiply(new Vector3(...piece.sides)).applyAxisAngle(new Vector3(0, 1, 0), piece.yaw).add(new Vector3(piece.x, piece.y, piece.z)).project(camera); return { name, away: Math.hypot((seen.x + 1) * 768 - u, (1 - seen.y) * 432 - v) }; });
  }), mean = off.reduce((sum, { away }) => sum + away, 0) / off.length, worst = off.reduce((one, other) => (other.away > one.away ? other : one));
  assert.ok(mean < most[0] && worst.away < most[1], `${mean} px off, and ${worst.away} for one of ${worst.name}: ${JSON.stringify(off)}`);
});

test('the steps before the gate of Le Seuil des Blés are not under the ground', () => {
  const decor = DECORS.find(({ style }) => style === 'tuffeau')!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8')))), [from, to] = decor.dressing.find(({ kind }) => kind === 'stairs')!.line!;
  const [right, front, up] = [0, 1, 2].map(k => (from[k]! + to[k]!) / 2), over = decor.land!.z + up - ground.height(...localAt(decor, ground, [right, front]));
  assert.ok(over > 0.1, `the middle of the flight is ${over} m over the ground`);
});

test('the rows stay in fine cells around Le Seuil des Blés, which costs 45 000 triangles less from its yard, and not around a village in a forest, where draw calls are short', () => {
  const at = (style: string, further = 0, rows = true) => { const { x, y } = DECORS.find(one => one.style === style)!; return nearArrival({ x: x + further, y }, { x: 0, z: 0 }, rows); };
  assert.deepEqual([at('tuffeau'), at('tuffeau', 700), at('tuffeau', 0, false), at('zinc')], [true, false, false, false]);
});
