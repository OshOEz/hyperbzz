import assert from 'node:assert/strict';
import test from 'node:test';
import { MeshBasicMaterial, type Object3D } from 'three/webgpu';
import { rowShapes } from '../build/crops.ts';
import { buildTile } from '../build/index.ts';
import { treeShapes } from '../build/trees.ts';
import { openViews } from '../build/views.ts';
import type { Materials } from './materials.ts';
import { SHADOW } from './sky.ts';
import { free, raise, show, type Planted, type Shapes } from './tile.ts';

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

test('a near tree is drawn by its near shape, and by its far one in the shadow map alone; a row and a shrub by one shape at a time', () => {
  const material = new MeshBasicMaterial(), materials = new Proxy({}, { get: () => material }) as Materials, { plants } = raise(buildTile(openViews('lyon-valensole').tileOf('939_6309'), 0), materials, { ...treeShapes(), row: rowShapes() });
  const seen = (pair: [Planted, Planted], layer: number) => pair.map(mesh => mesh.visible && mesh.layers.isEnabled(layer)), cast = (pair: [Planted, Planted]) => pair.map(mesh => mesh.visible && mesh.castShadow);
  const of = (kind: string) => plants.find(([{ shape }]) => shape === kind)![1], looks = (kind: string) => ([0, 1, -1] as const).map(detail => { const pair = of(kind); show(pair, detail); return [seen(pair, 0), cast(pair)]; });
  assert.deepEqual(looks('broadleafWide'), [[[true, false], [false, true]], [[false, true], [false, true]], [[false, false], [false, false]]]);
  assert.deepEqual(looks('shrub'), [[[true, false], [true, false]], [[false, true], [false, false]], [[false, false], [false, false]]]);
  assert.deepEqual(looks('row'), [[[true, false], [false, false]], [[false, true], [false, false]], [[false, false], [false, false]]]);
  show(of('broadleafWide'), 0); assert.ok(seen(of('broadleafWide'), SHADOW.layer)[1]);
});
