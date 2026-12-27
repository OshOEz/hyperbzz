import assert from 'node:assert/strict';
import test from 'node:test';
import type { InstancedMesh, Mesh } from 'three/webgpu';
import { origin } from '../camera.ts';
import { createTerrace } from './terrace.ts';

const at = (y: number) => ({ x: origin.x, y: origin.y + y, z: 200, heading: 170, pitch: 0, bank: 0 });
const cupsOf = (terrace: ReturnType<typeof createTerrace>) => { const mesh = terrace.group.children.at(-1) as InstancedMesh; return mesh.visible ? mesh.count : 0; };

test('the terrace is there while she rests, with its empty cups, and steam over her coffee only', () => {
  const terrace = createTerrace(false), seen = (rest: 'coffee' | 'sleep' | 'arrived' | undefined, cups = 0) => { terrace.show(at(0), rest, cups, 0); return [terrace.group.visible, terrace.steam.visible, cupsOf(terrace)]; };
  assert.deepEqual(seen('coffee', 3), [true, true, 3]);
  assert.deepEqual(seen('coffee'), [true, true, 0]);
  assert.deepEqual(seen('sleep'), [true, false, 0]);
  assert.equal(seen('arrived')[0], false);
  assert.equal(seen(undefined)[0], false);
  terrace.dispose();
});
test('she leaves it behind: it stays where it was, until the view is past it', () => {
  const terrace = createTerrace(false), leave = (y: number, dt = 0.02) => { terrace.show(at(y), undefined, 0, dt); return terrace.group.visible; };
  terrace.show(at(0), 'coffee', 2, 0.02);
  const { z } = terrace.group.position;
  assert.equal(leave(-20), true);
  assert.deepEqual([terrace.group.position.z, cupsOf(terrace), terrace.steam.visible], [z, 2, false]);
  assert.equal(leave(-70), false);
  assert.equal(leave(-20), false); // gone for good
  terrace.show(at(0), 'coffee', 2, 0.02);
  assert.equal(leave(-1, 0), false); // a cut
  terrace.dispose();
});
test('what it adds to a picture stays small', () => {
  const terrace = createTerrace(false), meshes = [...terrace.group.children, terrace.cup] as Mesh[];
  const triangles = meshes.reduce((sum, mesh) => sum + (mesh.geometry.index ?? mesh.geometry.attributes.position).count / 3 * ((mesh as InstancedMesh).isInstancedMesh ? (mesh as InstancedMesh).count : 1), 2 * terrace.steam.count);
  // Draw calls, and triangles with five empty cups. The shadow map draws three of the five once more.
  assert.deepEqual([meshes.length + 1, triangles], [5, 1516]);
  terrace.dispose();
});
