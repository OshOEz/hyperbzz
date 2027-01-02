import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { PerspectiveCamera, Ray, Triangle, Vector3 } from 'three';
import { spotAt, tileOf, type Item, type Spot, type Stay } from '../../../commun/decor.ts';
import { decodeTile } from '../../../commun/tile.ts';
import { frame } from '../camera.ts';
import { createPilot, pilot, type Below } from '../free/pilot.ts';
import { LAMPS } from '../scene/materials.ts';
import haltes from '../../../referentiel/haltes.json' with { type: 'json' };
import regions from '../../../referentiel/regions.json' with { type: 'json' };
import { DECORS, PLANS, RADIUS, localAt, placed, raiseTops, settle } from './decor.ts';
import { dress } from './dressing.ts';
import { cropOf } from './crops.ts';
import { SIDE, localise, spans, type P } from './ground.ts';
import { buildTile, buildTop } from './index.ts';
import { groundOf, landed } from './land.ts';
import { BRICK, RUBBLE } from './shapes.ts';
import { STYLES, sharing, type Model } from './styles.ts';
import { joinTops } from './top.ts';
import { TRIED } from './tried.fake.ts';
import { modelOf } from './views.ts';

/** Every triangle of a model, in metres. */
function facesOf(file: string): Triangle[] {
  const bytes = readFileSync(new URL(`../../public/modeles/${file}`, import.meta.url)), size = bytes.readUInt32LE(12), { accessors, bufferViews, meshes: [{ primitives: [{ attributes, indices }] }] } = JSON.parse(bytes.toString('utf8', 20, 20 + size));
  const start = (n: number) => 28 + size + bufferViews[accessors[n].bufferView].byteOffset, at = start(attributes.POSITION), of = start(indices);
  const corner = (i: number) => { const k = at + bytes.readUInt16LE(of + i * 2) * 12; return new Vector3(bytes.readFloatLE(k), bytes.readFloatLE(k + 4), bytes.readFloatLE(k + 8)); };
  return Array.from({ length: accessors[indices].count / 3 }, (_, i) => new Triangle(corner(3 * i), corner(3 * i + 1), corner(3 * i + 2)));
}

for (const decor of TRIED) {
  const real = decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))), tile = landed(real), ground = groundOf(real), style = STYLES[decor.style];
  const pieces = placed(decor, ground, name => modelOf(style.pieces[name].file)), middle = localAt(decor, ground, [0, 0]), away = ([x, z]: P, [a, b]: P = middle) => Math.hypot(x - a, z - b);
  const { meshes, crowns } = dress(decor, ground, pieces);

  /** To the right and to the front of the middle, for who corrects decor.json. */
  const seen = ([x, z]: P) => { const a = decor.heading * Math.PI / 180, e = x - middle[0], n = middle[1] - z; return [n * Math.sin(a) - e * Math.cos(a), e * Math.sin(a) + n * Math.cos(a)].map(v => v.toFixed(1)).join('; '); };

  test(`${decor.style}: its buildings stand in their circle or on its own land, as what dresses it, on one tile unless it says its height, and in nobody's field, tree or house`, () => {
    if (!decor.land) for (const { name, foot } of pieces) for (const p of foot) assert.ok(away(p) < RADIUS.pieces, `${name}: ${away(p)} m`);
    const { instances } = buildTile(real, 0), local = localise({ ...tile, crops: tile.crops.slice(0, tile.crops.length - (decor.land?.crops.length ?? 0)) }), rows = local.crops.filter(({ code }) => cropOf(code).rows), own = decor.land?.line.map(spot => localAt(decor, ground, spot)), squares = new Map<string, P>(), wrong: string[] = []; // one place for each square of 0.5 m that something covers: the boulders of the fine ground, not that ground itself
    const near = dress({ ...decor, dressing: decor.dressing.filter(({ kind }) => kind !== 'firs' && !kind.endsWith('Buoy')) }, ground, pieces).meshes; // the firs of a far slope stand in the real woods, the buoys float far out: beyond its land
    for (const [name, { position: p, uv }] of Object.entries(near)) for (let i = 0; i < p.length; i += 3) if (name !== 'soil' || uv![i / 3 * 2] < 0) {
      const key = `${Math.round(p[i] * 2)}|${Math.round(p[i + 2] * 2)}`, lawn = Number(name === 'earth' && uv![i / 3 * 2 + 1] < -1 && squares.get(key)?.[2] !== 0); // the great lawn melts into the ground under the trees around: all else keeps off them
      squares.set(key, [p[i], p[i + 2], lawn]);
    }
    for (const [x, z] of [...pieces.flatMap(({ foot }) => foot), ...squares.values()]) {
      assert.ok(own ? spans([own], [1, 0], z).some(([a, b]) => x > a && x < b) : away([x, z]) < RADIUS.dressing, `not on its land, at ${seen([x, z])}`);
      for (const { rings } of [...local.buildings, ...rows]) if (spans(rings, [1, 0], z).some(([a, b]) => x > a && x < b)) wrong.push(`in a building or a field, at ${seen([x, z])}`);
    }
    const low = decor.dressing.filter(({ up, line = [] }) => up === undefined && line.every(spot => spot.length < 3)); // what stands on the ground of this tile, which knows no height beyond its edge: only what says its own may be there
    for (const [name, { position: p, uv }] of Object.entries(dress({ ...decor, dressing: low }, ground, pieces).meshes)) for (let i = 0; i < p.length; i += 3) if (name !== 'soil' || uv![i / 3 * 2] < 0) assert.ok(p[i] > 0 && p[i] < SIDE && p[i + 2] < 0 && p[i + 2] > -SIDE, `out of its tile, at ${seen([p[i], p[i + 2]])}`);
    for (const { foot } of pieces) for (const [x, z] of foot) assert.ok(x > 0 && x < SIDE && z < 0 && z > -SIDE, 'out of its tile');
    for (const { shape, matrices } of instances) if (shape !== 'shade' && shape !== 'row') for (let i = 0; i < matrices.length; i += 16) {
      const plant = [matrices[i + 12], matrices[i + 14]];
      for (const [x, z, lawn] of squares.values()) if (!lawn && away(plant, [x, z]) < 1) wrong.push(`on a ${shape}, at ${seen([x, z])}`);
    }
    assert.deepEqual(wrong, []);
  });

  if (ground.grid.finer) test(`${decor.style}: nothing is drawn of the bare earth and of the boulders where the cliff hides them`, () => {
    const corners = (name: 'earth' | 'soil', seen: (at: number, uv: Float32Array, p: Float32Array) => boolean) => { const { uv, position: p } = meshes[name]!; return Array.from({ length: p.length / 9 }, (_, t) => [0, 1, 2].some(k => seen(3 * t + k, uv!, p))); };
    const earth = corners('earth', (at, uv) => uv[2 * at] > 0.06), soil = corners('soil', (at, uv, p) => uv[2 * at] >= 0 || p[3 * at] < 0 || p[3 * at + 2] > 0 || p[3 * at + 1] > ground.height(p[3 * at], p[3 * at + 2]) - 0.06);
    assert.ok(earth.length > 100 && soil.length > 1000); assert.ok(earth.every(Boolean)); assert.ok(soil.every(Boolean));
  });

  test(`${decor.style}: no building meets another`, () => {
    const apart = ({ name }: typeof pieces[number]) => !!style.pieces[name].joins; // a rampart closes on its towers
    const joined = decor.style === 'confluence' ? [3, 4, 5, 6, 7, 8] : []; // the houses around the passage of Lyon stand wall against wall, as on the picture
    for (const [i, one] of pieces.entries()) for (const [k, other] of pieces.entries()) if (one !== other && !apart(one) && !apart(other) && !(joined.includes(i) && joined.includes(k)) && Math.abs(one.y - other.y) < 3) for (const p of one.foot) for (const q of other.foot) assert.ok(away(p, q) > 0.3, // between their boxes: that of the mill holds its balcony, ten metres up. One may stand on another: a tower on its rock
      `${one.name} and ${other.name}: ${away(p, q)} m`);
  });

  test(`${decor.style}: pieces that differ by their tint alone are drawn together, and no others`, () => {
    const names = sharing(decor.pieces, style), looks = names.map(([name]) => ({ ...style.pieces[name], tint: null }));
    for (const [i, group] of names.entries()) for (const name of group) assert.deepEqual({ ...style.pieces[name], tint: null }, looks[i], name);
    looks.forEach((look, i) => looks.slice(i + 1).forEach(other => assert.notDeepEqual(look, other)));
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
    const decks = decor.dressing.filter(({ kind, on, up }) => kind === 'terrace' && on === undefined && up !== undefined).map(({ line = [], up = 0, size = 1.4 }) => ({ line: line.map(([right, front]) => localAt(decor, ground, [right, front])), y: (decor.land?.z ?? 0) + up + size })); // what she stands on where a terrace is built over the water
    const stood = (p: { x: number; z: number }) => Math.max(floor(p), ...decks.filter(({ line }) => spans([line], [1, 0], p.z - SIDE / 2).some(([a, b]) => p.x + SIDE / 2 > a && p.x + SIDE / 2 < b)).map(({ y }) => y));
    const lands = (spot: Spot) => {
      const yard = at(spotAt(decor, spot)), goal = { ...yard, y: stood(yard) + 1.5 };
      let s = createPilot(from.x, floor(from) + 20, from.z, 0);
      for (let i = 0; i < 40 * 60; i++) s = pilot(s, { goal }, 1 / 60, below);
      return Math.hypot(s.x - yard.x, s.z - yard.z) < 2 && s.y - stood(s) < 4;
    };
    // A village on levels has its open places where its picture shows them: in the middle of a yard, paved or not, or of a level.
    const middleOf = ({ at: [right, front] = [0, 0], turn = 0, line = [] }: Pick<Item, 'at' | 'turn' | 'line'>): Spot => { const a = turn * Math.PI / 180, [u, v] = [0, 1].map(k => line.reduce((sum, p) => sum + p[k]!, 0) / line.length); return [right + u * Math.cos(a) + v * Math.sin(a), front - u * Math.sin(a) + v * Math.cos(a)]; };
    const levels = decor.land?.levels ?? [], open: Spot[] = levels.length ? [...decor.dressing.filter(({ kind, on }) => (kind === 'yard' || kind === 'setts') && on === undefined), ...levels.flatMap(level => ('line' in level ? [level] : []))].map(middleOf).filter(spot => Math.hypot(...spot) < RADIUS.pieces) : [[0, 10]];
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
    for (let i = 0; i < p.length; i += 3) { near([p[i + 1]], [ground.height(p[i], p[i + 2]) + 0.02 * (decor.size ?? 1)], 'the light on the ground'); far.push(away([p[i], p[i + 2]], [a, b])); }
    near([Math.max(...far)], [4], 'how far it goes', ground.grid.finer ? 0.3 : undefined); // on small squares, one that is covered but for a corner of 0.1 m² is drawn whole: see `fill`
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

test('the pillars of a cliff rise to the height their line says, and rows of vines climb with the ground without leaving their field', () => {
  const decor = DECORS.find(({ style }) => style === 'doubs')!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8')))), z = decor.land!.z;
  const drawn = (item: Item) => dress({ ...decor, dressing: [item] }, ground, []).meshes, own = ({ position: p, uv }: { position: ArrayLike<number>; uv?: ArrayLike<number> }, rock = false) => Array.from({ length: p.length / 3 }, (_, i) => i).filter(i => !rock || uv![2 * i] < 0).map(i => new Vector3(p[3 * i], p[3 * i + 1], p[3 * i + 2]));
  const tops = own(drawn({ kind: 'bluff', size: 2, line: [[30, 40, 10], [42, 40, 10]] }).soil!, true).map(({ y }) => y - z); // over the valley, 10 m above the yard
  assert.ok(Math.max(...tops) > 8.5 && Math.max(...tops) < 11.5, `${Math.max(...tops)} m`);
  const field: Spot[] = [[26, 22], [41, 22], [41, -20], [30, -20]], rows = own(drawn({ kind: 'vines', size: 3, rows: 2, line: field }).wood!), ring = field.map(spot => localAt(decor, ground, spot));
  assert.ok(rows.length > 300);
  for (const { x, y, z: v } of rows) { assert.ok(y > ground.height(x, v) - 1.2 && y < ground.height(x, v) + 3.2, `${y - ground.height(x, v)} m over the ground`); assert.ok(spans([ring], [1, 0], v).some(([a, b]) => x > a - 2 && x < b + 2) || ring.some(([a, b]) => Math.hypot(a - x, b - v) < 3), 'out of its field'); }
});

test('the bar of limestone keeps under the height its line says and hangs below it, a battlement stands as high as its size, and a clump costs under 15 triangles', () => {
  const decor = DECORS.find(({ style }) => style === 'doubs')!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8')))), z = decor.land!.z;
  const drawn = (item: Item) => dress({ ...decor, dressing: [item] }, ground, []).meshes, heights = (p: ArrayLike<number>, keep = (_: number) => true) => Array.from({ length: p.length / 3 }, (_, i) => i).filter(keep).map(i => p[3 * i + 1] - z);
  const { position, uv } = drawn({ kind: 'scarp', size: 20, line: [[30, 40, 30], [70, 40, 30]] }).soil!, bar = heights(position, i => uv![2 * i] < 0); // over the valley, 30 m above the yard
  assert.ok(Math.max(...bar) > 27 && Math.max(...bar) <= 30.5 && Math.min(...bar) < 14, `${Math.min(...bar)} to ${Math.max(...bar)} m`);
  const wall = heights(drawn({ kind: 'battlement', size: 1.2, line: [[0, 0, 30], [8, 0, 30]] }).solid!.position);
  assert.ok(Math.max(...wall) > 31 && Math.max(...wall) < 31.5, `${Math.max(...wall)} m`);
  assert.ok(drawn({ kind: 'clump', spots: [[0, 0, 12]] }).wood!.position.length / 9 < 15);
});

// `place`: the one of the page of the villages, as docs/villages/ says it. `of`: which piece each building of the sheet is; without it, the first of each model, which is the nearest.
for (const { title, style, sheet, place: [right, front, up, turn, down, fov], of, most } of [
  { title: 'Le Seuil des Blés', style: 'tuffeau', sheet: '08-tuffeau', place: [2, 45.8, 12, 2.5, 11.8], most: [8, 24] },
  { title: 'L’Écluse du Beffroi', style: 'beffroi', sheet: '10-beffroi', place: [0.3, 45.4, 11.4, 0.4, 12.2], most: [8, 24] },
  { title: 'Les Terrasses du Parfum', style: 'calanque', sheet: '19-calanque', place: [2.1, 47, 17.4, 2.6, 17.9, 41.8], of: { auberge: 0, tour: 1, distillerie: 2, atelier: 3, 'maison-carree': 4, 'maison-longue': 5 }, most: [22, 60] },
  { title: 'Le Départ des Cimes', style: 'alpes', sheet: '17-alpes', place: [-0.1, 45.8, 0.8, -0.1, -0.2, 41.8], of: { auberge: 0, tour: 1, hangar: 2, 'chalet-devant': 3, 'chalet-est': 4, 'chalet-haut': 5, 'chalet-droit': 6, 'chalet-gauche': 7 }, most: [22, 75] }, // the end of the ramp of its shed is the worst: longer on the picture
  { title: 'La Couronne de Basalte', style: 'volcan', sheet: '16-volcan', place: [5.4, 47.8, 19.8, 6.4, 16.1, 41.8], of: { auberge: 0, tour: 1, maison: 2, enclos: 3, 'maison-basse-1': 4, 'maison-basse-2': 5, 'maison-basse-3': 6, 'maison-basse-4': 7 }, most: [20, 60] },
  { title: 'La Boucle des Tuiles', style: 'doubs', sheet: '09-doubs', place: [3.6, 57.8, 15.8, 3.6, 16.9, 41.8], of: { auberge: 0, tour: 1, pont: 2, 'maison-devant': 4, 'hameau-milieu': 5, 'hameau-droite': 6, 'hameau-bas': 7 }, most: [20, 48] }, // its right house is behind a tree, and its bridge stands higher than measured, over a higher brook
  { title: 'Les Caves du Grès Rose', style: 'vosges', sheet: '14-vosges', place: [0.4, 53.7, 13.8, 0.4, 8, 41.8], of: { auberge: 0, manoir: 1, 'maison-haute': 2, 'maison-droite': 3, 'maison-gauche': 4, 'maison-fond': 5, tour: 6, 'cave-1': 7, 'cave-2': 8, 'cave-3': 9, 'cave-4': 10, 'cave-5': 11 }, most: [9, 24] }, // its left house stands aside of the one of the picture, on purpose
] as { title: string; style: string; sheet: string; place: number[]; of?: Record<string, number>; most: [number, number] }[]) test(`${title} lies over its picture: seen from where that was taken, each corner measured on it is where the picture has it`, () => {
  type Mark = { at: [number, number, number]; px: [number, number] };
  const { buildings } = JSON.parse(readFileSync(new URL(`../../../docs/villages/releves/${sheet}.json`, import.meta.url), 'utf8')) as { buildings: { name: string; model: string; points?: Mark[] }[] };
  const decor = DECORS.find(one => one.style === style)!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))));
  const pieces = placed(decor, ground, name => modelOf(STYLES[style].pieces[name].file)), camera = new PerspectiveCamera(), [x, z] = localAt(decor, ground, [right, front]), [a, b] = localAt(decor, ground, [0, 0]);
  frame(camera, 1536, 864); if (fov) camera.fov = fov; camera.updateProjectionMatrix();
  camera.position.set(x, decor.land!.z + up, z); camera.rotation.set(-down * Math.PI / 180, Math.atan2(x - a, z - b) - turn * Math.PI / 180, 0, 'YXZ'); camera.updateMatrixWorld();
  // The long house of the Beffroi has its foot hidden.
  const off = buildings.filter(({ model }, i) => of || (buildings.findIndex(one => one.model === model) === i && model !== 'village-beffroi-maison-longue')).flatMap(({ name, model, points = [] }) => {
    const piece = of ? pieces[of[name]] : pieces.find(one => STYLES[style].pieces[one.name].file === `${model}.glb`)!;
    return points.map(({ at, px: [u, v] }) => { const seen = new Vector3(...at).multiply(new Vector3(...piece.sides)).applyAxisAngle(new Vector3(0, 1, 0), piece.yaw).add(new Vector3(piece.x, piece.y, piece.z)).project(camera); return { name, away: Math.hypot((seen.x + 1) * 768 - u, (1 - seen.y) * 432 - v) }; });
  }), mean = off.reduce((sum, { away }) => sum + away, 0) / off.length, worst = off.reduce((one, other) => (other.away > one.away ? other : one));
  assert.ok(mean < most[0] && worst.away < most[1], `${mean} px off, and ${worst.away} for one of ${worst.name}: ${JSON.stringify(off)}`);
});

test('the quays of L’Écluse du Beffroi stand whole over their canals: water on three sides, no hole in the paving', () => {
  const decor = DECORS.find(({ style }) => style === 'beffroi')!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8')))), z0 = decor.land!.z;
  const { position: p, uv } = dress(decor, ground, placed(decor, ground, name => modelOf(STYLES.beffroi.pieces[name].file))).meshes.earth!;
  for (const spot of [[-8, 1], [-4, 4], [3, -12], [10.5, 16.5]] as Spot[]) { const [x, z] = localAt(decor, ground, spot); assert.ok(Array.from({ length: p.length / 3 }, (_, i) => i).some(i => Math.hypot(p[3 * i] - x, p[3 * i + 2] - z) < 0.6 && Math.abs(p[3 * i + 1] - z0 - 0.12) < 0.05 && uv![2 * i] === 1), `a hole at ${spot}`); }
  for (const spot of [[-9, 12], [2, 30], [14, -3], [22, -15], [17.6, 14.5]] as Spot[]) assert.ok(ground.height(...localAt(decor, ground, spot)) < z0 - 2, `no water at ${spot}`);
});

test('the stairs of Les Caves du Grès Rose climb from the foot of their line to its head, and its walls and rows stand on the ground', () => {
  const decor = DECORS.find(({ style }) => style === 'vosges')!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8')))), pieces = placed(decor, ground, name => modelOf(STYLES.vosges.pieces[name].file)), z = decor.land!.z;
  const span = (kind: string) => decor.dressing.filter(item => item.kind === kind).map(item => { const { low } = dress({ ...decor, dressing: [item] }, ground, pieces).meshes, ys = Array.from({ length: low!.position.length / 3 }, (_, i) => low!.position[3 * i + 1] - z); return { item, least: ys.reduce((a, b) => Math.min(a, b)), most: ys.reduce((a, b) => Math.max(a, b)) }; });
  for (const { item: { line = [] }, least, most } of span('steps')) { const ups = line.map(spot => spot[2]!); assert.ok(least > Math.min(...ups) - 1 && most < Math.max(...ups) + 1.2, `${JSON.stringify(line)}: from ${least} to ${most}`); }
  for (const { item: { line = [], size = 0 }, least, most } of span('vinerow')) { const ups = line.map(([right, front]) => ground.height(...localAt(decor, ground, [right, front])) - z); assert.ok(least > Math.min(...ups) - 6 && most < Math.max(...ups) + size * 1.4 + 6, `${JSON.stringify(line)}: from ${least} to ${most}`); }
});

test('the bells of L’Écluse du Beffroi leave her a level floor to come down on, a metre around them and open to the sides', () => {
  const faces = facesOf('village-beffroi-tour.glb'), at = new Vector3();
  for (const [x, z] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0.8, 0.8], [-0.8, 0.8], [0.8, -0.8], [-0.8, -0.8]]) {
    const ups = faces.flatMap(({ a, b, c }) => { const hit = new Ray(new Vector3(x, 30, z), new Vector3(0, -1, 0)).intersectTriangle(a, b, c, false, at); return hit ? [hit.y] : []; });
    assert.ok(ups.some(y => Math.abs(y - 13) < 0.15), `no floor at ${[x, z]}`); assert.ok(!ups.some(y => y > 13.2 && y < 15), `something stands at ${[x, z]}: ${ups}`);
  }
});

test('a great wall has the small stones of its style, drawn on faces that stand as high as it, and shaped ones along its top', () => {
  const decor = DECORS.find(({ style }) => style === 'alpes')!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))));
  const { position: p, uv } = dress({ ...decor, dressing: [{ kind: 'wall', size: 2.6, up: -3, line: [[-9.3, 16.9], [-3, 15.6], [1.1, 13]] }] }, ground, []).meshes.low!, drawn = Array.from({ length: p.length / 3 }, (_, i) => i).filter(i => uv![2 * i + 1] >= 1), up = drawn.map(i => p[3 * i + 1] - decor.land!.z);
  assert.ok(Math.abs(Math.min(...up) + 3) < 0.01 && Math.abs(Math.max(...up) + 0.4) < 0.01, `${Math.min(...up)} to ${Math.max(...up)} m`);
  assert.ok(drawn.every(i => Math.abs(Math.floor(uv![2 * i + 1]) / RUBBLE - STYLES.alpes.palette.rubble!) < 0.03)); assert.ok(drawn.length < p.length / 3 && p.length / 9 < 700);
});

test('a rampart has bricks up to its coping, its buttresses stand higher than it, and the bushes of a slope keep inside their outline', () => {
  const decor = DECORS.find(({ style }) => style === 'occitanie')!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))));
  const heightsOf = (spots: [number, number, number][]) => { const { low, solid } = dress({ ...decor, dressing: [{ kind: 'rampart', size: 3, line: [[0, 10], [8, 10]], spots }] }, ground, []).meshes, up = [low!, solid!].map(({ position: p }) => Array.from({ length: p.length / 3 }, (_, i) => p[3 * i + 1] - decor.land!.z)); return { brick: Math.max(...up[0].filter((_, i) => low!.uv![2 * i + 1] >= BRICK)), top: Math.max(...up.flat()) }; };
  const plain = heightsOf([]), held = heightsOf([[4, 10, 4]]);
  assert.ok(plain.brick > 2.4 && plain.brick < 3 && plain.top > 2.9 && plain.top < 3.3 && held.top > 3.8, JSON.stringify([plain, held]));
  const { position: p } = dress({ ...decor, dressing: [{ kind: 'brush', size: 1, line: [[0, 0], [30, 0], [30, 30], [0, 30]] }] }, ground, []).meshes.wood!, [x, z] = localAt(decor, ground, [15, 15]);
  assert.ok(p.length > 900 && p.every((v, i) => i % 3 !== 0 || Math.hypot(v - x, p[i + 2] - z) < 24));
});

test('the steps before the gate of Le Seuil des Blés are not under the ground', () => {
  const decor = DECORS.find(({ style }) => style === 'tuffeau')!, ground = groundOf(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8')))), [from, to] = decor.dressing.find(({ kind }) => kind === 'stairs')!.line!;
  const [right, front, up] = [0, 1, 2].map(k => (from[k]! + to[k]!) / 2), over = decor.land!.z + up - ground.height(...localAt(decor, ground, [right, front]));
  assert.ok(over > 0.1, `the middle of the flight is ${over} m over the ground`);
});
test('each halt of haltes.json is written once, in the style of its region, as large as the plan of that style says, and its smaller core keeps its inn and its tower', () => {
  assert.equal(new Set(haltes.map(({ halt }) => halt)).size, haltes.length);
  for (const stay of haltes as (Stay & { size?: number })[]) { const { halt, style, size } = stay; assert.equal(style, (regions as Record<string, string>)[halt!], halt!); assert.ok(size === undefined || size === PLANS[style].size, `${halt}: ${size}`); }
  for (const [style, { small, pieces }] of Object.entries(PLANS)) if (small) {
    const less = settle({ halt: null, style, x: 0, y: 0, heading: 0, z: 0, margin: [0, 0, 0, 0], small: true }), names = less.pieces.map(({ name }) => name);
    assert.ok(names.some(name => STYLES[style].pieces[name].ledge) && names.includes('auberge') && names.length <= pieces.length, `${style}: ${names}`);
    for (const { on, kind } of less.dressing) assert.ok(on === undefined || less.pieces[on], `${style}, ${kind}`);
  }
});
test('the water of a plan grows with its village, and stops at its margin', () => {
  const { land } = settle({ halt: 'x', style: 'doubs', x: 0, y: 0, heading: 0, z: 0, margin: [2, 2, 2, 2] } as unknown as Parameters<typeof settle>[0], { size: 2, core: [0, 10, 0, 10], pieces: [], dressing: [], land: { water: [{ up: 0.2, line: [[5, 5], [30, 5], [30, 8], [5, 8]] }] } } as unknown as Parameters<typeof settle>[1]), [{ up, line }] = land!.water!;
  assert.equal(up, 0.4); assert.deepEqual([Math.min(...line.map(([a]) => a)), Math.max(...line.map(([a]) => a))], [10, 22]);
});
test('a frayed lane fells all that the straight one does, and small bays along its edges, always the same', () => {
  const lane = [[-14, 50], [14, 50], [14, 350], [-14, 350]], felled = (more: object) => settle({ halt: 'x', style: 'doubs', x: 0, y: 0, heading: 0, z: 0, margin: [0, 0, 0, 0], felled: [lane], ...more } as unknown as Parameters<typeof settle>[0]).land!.felled!, [whole, ...bays] = felled({ frayed: true });
  assert.deepEqual([felled({}), whole, felled({ frayed: true })], [[lane], lane, [whole, ...bays]]);
  assert.ok(bays.length > 15 && bays.flat().every(([right]) => Math.abs(right) < 31), String(bays.length));
});
