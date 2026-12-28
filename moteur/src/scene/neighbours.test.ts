import assert from 'node:assert/strict';
import test from 'node:test';
import { Mesh, Vector3 } from 'three/webgpu';
import type { Sites } from '../../../commun/kinds.ts';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import { origin } from '../camera.ts';
import { createNeighbours } from './neighbours.ts';
import { placeAt } from './station.ts';

const site = (known as unknown as Sites).lyon, HALT = { s: 0, name: 'Traboule-Miel', kind: 'clearing' as const, site };
/** Her corners, in the picture. */
const corners = (mesh: Mesh) => { mesh.updateWorldMatrix(true, false); const { position } = mesh.geometry.attributes; return Array.from({ length: position.count }, (_, i) => new Vector3().fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld)); };

test('a neighbour is small and light: 1.1 m, 420 triangles at most, two draw calls with her shadow', () => {
  const { group, show, dispose } = createNeighbours(false), meshes: Mesh[] = []; group.traverse(object => { if (object instanceof Mesh) meshes.push(object); });
  show(line, HALT, 1);
  const [her] = meshes, ys = corners(her).map(({ y }) => y), triangles = her.geometry.attributes.position.count / 3;
  assert.deepEqual([meshes.length, her.castShadow, her.geometry.index], [1, true, null]); assert.ok(triangles > 200 && triangles <= 420, `${triangles}`);
  assert.ok(Math.abs(Math.max(...ys) - Math.min(...ys) - 1.1) < 0.05, `${Math.max(...ys) - Math.min(...ys)} m`);
  dispose();
});
test('she stands on the floor of the first home, before its door, and more to the inn than away from it', () => {
  const { group, show, dispose } = createNeighbours(false); show(line, HALT, 1);
  const her = group.children[0] as Mesh, [right, up, ahead] = site.homes[0].at, home = placeAt(line, 0, [right, up, ahead]), points = corners(her), feet = Math.min(...points.map(({ y }) => y));
  assert.ok(Math.abs(feet - home.z) < 0.02, `${feet} m, over a floor at ${home.z}`);
  const at = her.getWorldPosition(new Vector3()), inn = placeAt(line, 0, site.inn.at), from = Math.hypot(at.x + origin.x - home.x, origin.y - at.z - home.y); assert.ok(from > 0.8 && from < 1.5, `${from} m from the middle`);
  assert.ok(points.every(({ x, z }) => Math.hypot(x + origin.x - home.x, origin.y - z - home.y) < 2.2), 'over the edge');
  const ways = [her.getWorldDirection(new Vector3()), new Vector3(inn.x - origin.x - at.x, 0, origin.y - inn.y - at.z).normalize()]; assert.ok(ways[0].dot(ways[1]) > 0.5, `${ways[0].dot(ways[1])}`);
  dispose();
});
test('nobody without a village', () => {
  const { group, show, dispose } = createNeighbours(true);
  for (const halt of [null, { s: 63_300, name: 'Boucle-d’Ambre' }]) { show(line, halt, 1); assert.equal(group.visible, false); }
  dispose();
});
