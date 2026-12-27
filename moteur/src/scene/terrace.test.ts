import assert from 'node:assert/strict';
import test from 'node:test';
import type { InstancedMesh, Mesh } from 'three/webgpu';
import { origin } from '../camera.ts';
import { createTerrace } from './terrace.ts';

const at = (y: number) => ({ x: origin.x, y: origin.y + y, z: 200, heading: 170, pitch: 0, bank: 0 });

test('the terrace is there while she rests, with no empty cup whatever the rest, and steam over her coffee only', () => {
  const terrace = createTerrace(false), seen = (rest: 'coffee' | 'sleep' | 'arrived' | undefined) => { terrace.show(at(0), rest, 0); return [terrace.group.visible, terrace.steam.visible, terrace.group.children.length]; }; // the wood and the panes
  assert.deepEqual(seen('coffee'), [true, true, 2]);
  assert.deepEqual(seen('sleep'), [true, false, 2]);
  assert.equal(seen('arrived')[0], false);
  assert.equal(seen(undefined)[0], false);
  terrace.dispose();
});
test('she leaves it behind: it stays where it was, until the view is past it', () => {
  const terrace = createTerrace(false), leave = (y: number, dt = 0.02) => { terrace.show(at(y), undefined, dt); return terrace.group.visible; };
  terrace.show(at(0), 'coffee', 0.02);
  const { z } = terrace.group.position;
  assert.equal(leave(-20), true);
  assert.deepEqual([terrace.group.position.z, terrace.steam.visible], [z, false]);
  assert.equal(leave(-70), false);
  assert.equal(leave(-20), false); // gone for good
  terrace.show(at(0), 'coffee', 0.02);
  assert.equal(leave(-1, 0), false); // a cut
  terrace.dispose();
});
test('what it adds to a picture stays small', () => {
  const terrace = createTerrace(false), meshes = [...terrace.group.children, terrace.cup] as Mesh[];
  const triangles = meshes.reduce((sum, mesh) => sum + (mesh.geometry.index ?? mesh.geometry.attributes.position).count / 3 * ((mesh as InstancedMesh).isInstancedMesh ? (mesh as InstancedMesh).count : 1), 2 * terrace.steam.count);
  // Draw calls, and triangles. The shadow map draws two of the four once more: the wood and her cup.
  assert.deepEqual([meshes.length + 1, triangles], [4, 876]);
  terrace.dispose();
});
