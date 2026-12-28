import assert from 'node:assert/strict';
import test from 'node:test';
import { Matrix4, Vector3, type InstancedMesh, type Mesh } from 'three/webgpu';
import { origin, yawOf } from '../camera.ts';
import { createTerrace } from './terrace.ts';

const HERE = { x: origin.x + 5, y: origin.y - 8, z: 200, heading: 170, pitch: 0, bank: 0 };

test('the terrace stands where it is told, hides without a place, and steams only when told', () => {
  const terrace = createTerrace(false), { group, steam } = terrace;
  terrace.show(HERE, true);
  assert.deepEqual([group.visible, steam.visible, group.position.toArray(), group.rotation.y], [true, true, [5, 200, 8], yawOf(HERE)]);
  terrace.show(HERE, false); assert.deepEqual([group.visible, steam.visible], [true, false]);
  terrace.show(null, true); assert.deepEqual([group.visible, steam.visible], [false, false]);
  terrace.dispose();
});
test('what it adds to a picture stays small', () => {
  const terrace = createTerrace(false), meshes = [...terrace.group.children, terrace.cup] as Mesh[];
  const triangles = meshes.reduce((sum, mesh) => sum + (mesh.geometry.index ?? mesh.geometry.attributes.position).count / 3 * ((mesh as InstancedMesh).isInstancedMesh ? (mesh as InstancedMesh).count : 1), 2 * terrace.steam.count);
  // Draw calls, and triangles. The shadow map draws the wood and her cup once more.
  assert.ok(meshes.length + 1 <= 5 && triangles <= 900, `${meshes.length + 1} calls, ${triangles} triangles`);
  terrace.dispose();
});
test('it hangs from the tube: nothing reaches lower than 0.3 m under the floor, and two stays go up to the wall', () => {
  const terrace = createTerrace(false), boxes = terrace.group.children[0] as InstancedMesh, at = new Matrix4(), corner = new Vector3();
  let lowest = Infinity, stays = 0;
  for (let i = 0; i < boxes.count; i++) {
    boxes.getMatrixAt(i, at);
    const corners = Array.from({ length: 8 }, (_, k) => corner.set((k & 1) - 0.5, (k >> 1 & 1) - 0.5, (k >> 2) - 0.5).applyMatrix4(at).toArray());
    lowest = Math.min(lowest, ...corners.map(([, y]) => y));
    if (corners.some(([x, y]) => Math.hypot(x - 4.6, y - 1.9) < 0.05)) stays++; // in its axes, a point of the wall of the tube
  }
  assert.ok(lowest >= -1.25 - 0.3, `${lowest}`);
  assert.equal(stays, 2);
  terrace.dispose();
});
