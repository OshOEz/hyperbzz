import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { Ray, Vector3 } from 'three';
import { tileOf } from '../../../commun/decor.ts';
import type { Sites } from '../../../commun/kinds.ts';
import type { Village } from '../../../commun/line.ts';
import { decodeTile } from '../../../commun/tile.ts';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import sites from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import { innOf } from '../acts/act.ts';
import { haltOf, placeAt } from '../scene/station.ts';
import { DECORS, localAt, placed } from './decor.ts';
import { dress } from './dressing.ts';
import { Ground } from './ground.ts';
import { landed } from './land.ts';
import { STYLES } from './styles.ts';
import { modelOf } from './views.ts';

const decor = DECORS.find(({ style }) => style === 'coteaux')!, ground = new Ground(landed(decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${tileOf(decor)}.json`, import.meta.url), 'utf8')))).ground);
const pieces = placed(decor, ground, name => modelOf(STYLES[decor.style].pieces[name].file)), { meshes } = dress(decor, ground, pieces);

test('Les Trois Restanques: from the place of its photograph, nothing stands in front of the inn, its loggia, its arches and its gate', () => {
  const [x, z] = localAt(decor, ground, [3.2, 39.9]), eye = new Vector3(x, decor.land!.z + 10, z), [inn] = pieces, [wide, high, deep] = inn.sides, c = Math.cos(inn.yaw), s = Math.sin(inn.yaw), hidden: string[] = [];
  // in the metres of the model: to its right, up, and just before its walls
  for (const [name, right, up, front] of [['the gate', -0.55, 1.8, 3.9], ['the arches', -0.1, 3.8, 3.9], ['the windows', 4.2, 3.6, 4.1], ['the loggia', -6.6, 2.4, 4.1], ['its roof', 0, 5.9, 1.6]] as [string, number, number, number][]) {
    const goal = new Vector3(inn.x + right * wide * c + front * deep * s, inn.y + up * high, inn.z + front * deep * c - right * wide * s), far = goal.distanceTo(eye), ray = new Ray(eye, goal.clone().sub(eye).normalize()), at = new Vector3();
    for (let d = 1; d < far - 1; d += 0.5) { ray.at(d, at); if (ground.height(at.x, at.z) > at.y) hidden.push(`${name}: the ground, ${d} m away`); }
    for (const sort of ['solid', 'wood', 'soil'] as const) { const p = meshes[sort]?.position ?? []; for (let i = 0; i < p.length; i += 9) { const met = ray.intersectTriangle(new Vector3(p[i], p[i + 1], p[i + 2]), new Vector3(p[i + 3], p[i + 4], p[i + 5]), new Vector3(p[i + 6], p[i + 7], p[i + 8]), false, at); if (met && met.distanceTo(eye) < far - 0.3) hidden.push(`${name}: ${sort}, ${met.distanceTo(eye).toFixed(1)} m away`); } }
  }
  assert.deepEqual(hidden, []);
});

test('Les Trois Restanques: nothing is higher than her chair within 6.5 m of it, where the view turns around her', () => {
  const halt = haltOf((villages as Village[]).find(({ id }) => id === decor.halt)!, sites as unknown as Sites), chair = placeAt(line, halt.s, innOf(halt.site)), away = (x: number, z: number) => Math.hypot(x + ground.grid.x - chair.x, ground.grid.y - z - chair.y), near = new Set<string>();
  for (const [name, { position: p }] of Object.entries(meshes)) for (let i = 0; i < p.length; i += 3) if (p[i + 1] > chair.z && away(p[i], p[i + 2]) < 6.5) near.add(`${name}, ${away(p[i], p[i + 2]).toFixed(1)} m away, ${(p[i + 1] - chair.z).toFixed(1)} m over it`);
  assert.deepEqual([...near], []);
});

test('Les Trois Restanques: the heath only changes the colour of the fine ground, and only inside its outline', () => {
  const bare = dress({ ...decor, dressing: [] }, ground, pieces).meshes.soil!, { line } = decor.dressing.find(({ kind }) => kind === 'heath')!, soil = dress({ ...decor, dressing: [{ kind: 'heath', line }] }, ground, pieces).meshes.soil!, [x, z] = localAt(decor, ground, [0, 0]);
  assert.deepEqual(soil.position, bare.position);
  const far = (i: number) => Math.hypot(soil.position[3 * i] - x, soil.position[3 * i + 2] - z), rgb = (i: number) => [...soil.color!.slice(4 * i, 4 * i + 3)], all = Array.from({ length: soil.position.length / 3 }, (_, i) => i);
  const middle = all.filter(i => far(i) < 15), outside = all.filter(i => far(i) > 60); assert.ok(middle.length > 100 && outside.length > 100);
  for (const i of middle) { assert.deepEqual(rgb(i), rgb(middle[0])); assert.ok(Math.max(...rgb(i)) > 20, `${rgb(i)}`); } // dry grass, neither black nor what was there
  for (const i of outside) assert.deepEqual(rgb(i), [...bare.color!.slice(4 * i, 4 * i + 3)]);
});

test('Les Trois Restanques: nothing stands on the flat top of the tower, where she will land', () => {
  const tower = pieces[1], [wide, high, deep] = tower.sides, c = Math.cos(tower.yaw), s = Math.sin(tower.yaw), met = new Set<string>(); assert.equal(tower.name, 'tour');
  // in the metres of the model: 1.5 m wide between its two edges, from its opening to its end, and 2 m over it
  for (const [name, { position: p }] of Object.entries(meshes)) for (let i = 0; i < p.length; i += 3) {
    const [x, y, z] = [p[i] - tower.x, p[i + 1] - tower.y, p[i + 2] - tower.z], [right, up, front] = [(x * c - z * s) / wide, y / high, (x * s + z * c) / deep];
    if (Math.abs(right) < 0.75 && up > 13.75 && up < 15.7 && front > 0.4 && front < 2.9) met.add(`${name}, ${up.toFixed(1)} m up`);
  }
  assert.deepEqual([...met], []);
});
