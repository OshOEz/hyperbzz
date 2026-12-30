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
  assert.ok(meshes.length + 1 <= 5 && triangles <= 1100, `${meshes.length + 1} calls, ${triangles} triangles`);
  terrace.dispose();
});
test('her chair tips backwards on its two back legs, and comes back exactly', () => {
  const terrace = createTerrace(false), boxes = terrace.group.children[0] as InstancedMesh, at = new Matrix4();
  const feet = () => Array.from({ length: boxes.count }, (_, i) => { boxes.getMatrixAt(i, at); return new Vector3(0, -0.5, 0).applyMatrix4(at); });
  terrace.show(HERE, false); const first = boxes.instanceMatrix.array.slice(), before = feet();
  terrace.show(HERE, false, 0.105); const after = feet(), moved = before.map((foot, i) => ({ foot, by: after[i].clone().sub(foot) })).filter((_, i) => first.slice(i * 16, i * 16 + 16).some((v, k) => v !== boxes.instanceMatrix.array[i * 16 + k]));
  assert.equal(moved.length, 5); // four legs and the seat
  const legs = moved.filter(({ foot }) => Math.abs(foot.y + 1.25) < 0.01), back = legs.filter(({ foot }) => foot.z < 0), front = legs.filter(({ foot }) => foot.z > 0); // she faces the view, behind the line
  assert.deepEqual([back.length, front.length], [2, 2]);
  for (const { by } of back) assert.ok(by.length() < 1e-3, `${by.length()}`);
  for (const { by } of front) assert.ok(by.y > 0.05, `${by.y}`);
  terrace.show(HERE, false, 0); assert.deepEqual(boxes.instanceMatrix.array, first);
  terrace.dispose();
});
test('a cup waits on the table as long as none is in her hand', () => {
  const terrace = createTerrace(false), stood = terrace.group.getObjectByName('cup')!, shown = (steaming: boolean) => { terrace.show(HERE, steaming); return stood.visible; };
  assert.deepEqual([shown(false), shown(true)], [true, false]);
  assert.ok(Math.abs(stood.position.x - 1.08) < 0.3 && Math.abs(stood.position.y - (-1.25 + 0.78)) < 1e-9);
  terrace.dispose();
});
test('without its chalet nothing is left over the rail: no wall, no window, no roof, and no stay from it; it all comes back exactly', () => {
  const terrace = createTerrace(false), [boxes, window] = terrace.group.children as [InstancedMesh, Mesh], at = new Matrix4(), corner = new Vector3(), whole = boxes.instanceMatrix.array.slice();
  const left = () => Array.from({ length: boxes.count }, (_, i) => { boxes.getMatrixAt(i, at); return at.determinant() ? Math.max(...Array.from({ length: 8 }, (_, k) => corner.set((k & 1) - 0.5, (k >> 1 & 1) - 0.5, (k >> 2) - 0.5).applyMatrix4(at).y)) : null; }).filter(high => high !== null);
  for (const hung of [true, false]) {
    terrace.show(HERE, false, 0, 0, hung, false); assert.equal(window.visible, false);
    assert.equal(left().length, 16 + 2 + 5 + 5 + 4); assert.ok(Math.max(...left()) < -0.3, `${Math.max(...left())} m`); // the floor and its beams, the rail, the chair, the table
  }
  terrace.show(HERE, false); assert.equal(window.visible, true); assert.deepEqual(boxes.instanceMatrix.array, whole);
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
