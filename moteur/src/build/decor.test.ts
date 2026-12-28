import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { Triangle, Vector3 } from 'three';
import { spotAt, tileOf } from '../../../commun/decor.ts';
import { decodeTile } from '../../../commun/tile.ts';
import { createPilot, pilot, type Below } from '../free/pilot.ts';
import { LAMPS } from '../scene/materials.ts';
import { DECORS, RADIUS, localAt, placed, raiseTops } from './decor.ts';
import { dress } from './dressing.ts';
import { Ground, SIDE, spans, type P } from './ground.ts';
import { buildTile, buildTop } from './index.ts';
import { STYLES, type Model } from './styles.ts';
import { joinTops } from './top.ts';
import { modelOf } from './views.ts';

/** Triangles of a piece, what spins on it included (conception of the villages, section 7). */
const MOST: Record<string, number> = { auberge: 8000, moulin: 6000, maison: 4000, sechoir: 5000 };

/** Every triangle of a model, in metres. */
function facesOf(file: string): Triangle[] {
  const bytes = readFileSync(new URL(`../../public/modeles/${file}`, import.meta.url)), size = bytes.readUInt32LE(12), { accessors, bufferViews, meshes: [{ primitives: [{ attributes, indices }] }] } = JSON.parse(bytes.toString('utf8', 20, 20 + size));
  const start = (n: number) => 28 + size + bufferViews[accessors[n].bufferView].byteOffset, at = start(attributes.POSITION), of = start(indices);
  const corner = (i: number) => { const k = at + bytes.readUInt16LE(of + i * 2) * 12; return new Vector3(bytes.readFloatLE(k), bytes.readFloatLE(k + 4), bytes.readFloatLE(k + 8)); };
  return Array.from({ length: accessors[indices].count / 3 }, (_, i) => new Triangle(corner(3 * i), corner(3 * i + 1), corner(3 * i + 2)));
}

for (const decor of DECORS) {
  const tile = decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8'))), ground = new Ground(tile.ground), style = STYLES[decor.style];
  const pieces = placed(decor, ground, name => modelOf(style.pieces[name].file)), middle = localAt(decor, ground, [0, 0]), away = ([x, z]: P, [a, b]: P = middle) => Math.hypot(x - a, z - b);
  const spots = decor.dressing.flatMap(({ at, turn = 0, line = [[0, 0]] }) => { const a = turn * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return line.map(([u, v]) => localAt(decor, ground, [at[0] + u * c + v * s, at[1] - u * s + v * c])); });

  test(`${decor.style}: its buildings stand in their circle, what dresses it a little further, on one tile and in nobody's field, tree or house`, () => {
    for (const { name, foot } of pieces) for (const p of foot) assert.ok(away(p) < RADIUS.pieces, `${name}: ${away(p)} m`);
    for (const p of spots) assert.ok(away(p) < RADIUS.dressing, `${away(p)} m`);
    const all = [...pieces.flatMap(({ foot }) => foot), ...spots], { instances } = buildTile(tile, 0);
    for (const [x, z] of all) {
      assert.ok(x > 0 && x < SIDE && z < 0 && z > -SIDE, 'out of its tile');
      for (const { rings } of tile.buildings) assert.ok(!spans(rings.map(ring => ring.map(([a, b]) => [a - ground.grid.x, ground.grid.y - b])), [1, 0], z).some(([a, b]) => x > a && x < b), `in a building, at ${x}, ${z}`);
    }
    for (const { shape, matrices } of instances) if (shape !== 'shade') for (let i = 0; i < matrices.length; i += 16) {
      const plant = [matrices[i + 12], matrices[i + 14]];
      if (away(plant) < RADIUS.dressing + 5) for (const p of all) assert.ok(away(plant, p) > 1.5, `on a ${shape}, at ${p}`);
    }
  });

  test(`${decor.style}: no building meets another`, () => {
    for (const one of pieces) for (const other of pieces) if (one !== other) for (const p of one.foot) for (const q of other.foot) assert.ok(away(p, q) > 0.8, `${one.name} and ${other.name}: ${away(p, q)} m`);
  });

  test(`${decor.style}: its models are light, stand on their feet, and their lamps are on them`, () => {
    for (const { name } of decor.pieces) {
      const piece = style.pieces[name], models: Model[] = piece.spins ? [piece, piece.spins] : [piece];
      assert.ok(models.reduce((sum, { file }) => sum + modelOf(file).triangles, 0) <= MOST[name], name);
      assert.ok(Math.abs(modelOf(piece.file).min.y) < 0.01, name);
      for (const { file, lamps } of models) {
        const faces = facesOf(file), near = new Vector3();
        assert.ok(lamps.length <= LAMPS, name);
        for (const [x, y, z, radius] of lamps) { const at = new Vector3(x, y, z), d = Math.min(...faces.map(face => face.closestPointToPoint(at, near).distanceTo(at))); assert.ok(d < radius * 0.6, `${name}, lamp at ${[x, y, z]}: ${d} m from its surface`); }
      }
    }
    assert.ok(dress(decor, ground).lamps.length <= LAMPS);
  });

  test(`${decor.style}: she comes down in the yard, and flies over the buildings`, () => {
    const top = raised(), { x: west, y: south } = ground.grid, below: Below = { floor: (x, z) => top.height(west + SIDE / 2 + x, south + SIDE / 2 - z), w: 5000, d: 5000, speed: 9 };
    const at = ([x, y]: number[]) => ({ x: x - west - SIDE / 2, z: south + SIDE / 2 - y }), floor = ({ x, z }: { x: number; z: number }) => ground.height(x + SIDE / 2, z - SIDE / 2), yard = at(spotAt(decor, [0, 3])), from = at(spotAt(decor, [6, 60]));
    let s = createPilot(from.x, floor(from) + 20, from.z, 0);
    const goal = { ...yard, y: floor(yard) + 1.5 };
    for (let i = 0; i < 40 * 60; i++) s = pilot(s, { goal }, 1 / 60, below);
    assert.ok(Math.hypot(s.x - yard.x, s.z - yard.z) < 2 && s.y - floor(s) < 4, `${s.y - floor(s)} m over the ground`);
    for (const { name, x, z, top: y } of pieces) assert.ok(top.height(west + x, south - z) >= y - 1e-3, name);
  });
  function raised() { const top = joinTops(ground.grid.x, ground.grid.y, SIDE, SIDE, [buildTop(tile)]); raiseTops(top, ground, pieces); return top; }
}
