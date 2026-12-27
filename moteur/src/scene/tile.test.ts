import assert from 'node:assert/strict';
import test from 'node:test';
import { MeshBasicMaterial, type Object3D } from 'three/webgpu';
import { rowShapes } from '../build/crops.ts';
import { buildTile } from '../build/index.ts';
import { treeShapes } from '../build/trees.ts';
import { openViews } from '../build/views.ts';
import type { Materials } from './materials.ts';
import { free, raise, type Shapes } from './tile.ts';

// three.js keeps an object, and every array it draws, until the object itself says that it is disposed: its geometry is not enough.
test('a tile that leaves tells three.js so for each of its objects, and leaves the shared shapes alone', () => {
  const material = new MeshBasicMaterial(), materials = new Proxy({}, { get: () => material }) as Materials, shapes: Shapes = { ...treeShapes(), row: rowShapes() };
  const tile = raise(buildTile(openViews('lyon-valensole').tileOf('939_6309'), 0), materials, shapes), objects = [...tile.group.children], gone = new Set<Object3D>();
  for (const object of objects) object.addEventListener('dispose', () => gone.add(object));
  for (const shape of Object.values(shapes).flat()) shape.addEventListener('dispose', () => assert.fail('a shape is shared by every tile'));
  free(tile);
  assert.ok(objects.length > 100);
  assert.equal(gone.size, objects.length);
});
