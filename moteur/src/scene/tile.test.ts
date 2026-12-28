import assert from 'node:assert/strict';
import test from 'node:test';
import { Frustum, MeshBasicMaterial, Plane, Vector3, type Object3D } from 'three/webgpu';
import { rowShapes } from '../build/crops.ts';
import { buildTile, plantLook } from '../build/index.ts';
import { treeShapes } from '../build/trees.ts';
import { openViews } from '../build/views.ts';
import type { Materials } from './materials.ts';
import { free, raise, shake, show, type Planted, type Shapes } from './tile.ts';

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

const ALL = new Frustum(...Array.from({ length: 6 }, () => new Plane(new Vector3(), 1))), NONE = new Frustum(...Array.from({ length: 6 }, () => new Plane(new Vector3(), -1)));
test('a tree, a row and a shrub are drawn by one shape at a time; a shade casts for the trees, and is never in the picture', () => {
  const material = new MeshBasicMaterial(), materials = new Proxy({}, { get: () => material }) as Materials, { plants } = raise(buildTile(openViews('lyon-valensole').tileOf('939_6309'), 0), materials, { ...treeShapes(), row: rowShapes() });
  const seen = (pair: Planted[], layer: number) => pair.map(mesh => mesh.visible && mesh.layers.isEnabled(layer)), cast = (pair: Planted[]) => pair.map(mesh => mesh.visible && mesh.castShadow);
  const looks = (kind: string, view = ALL, box = ALL) => {
    const [data, pair] = plants.find(([{ shape }]) => shape === kind)!;
    return [0, 100, 9000].map(far => { plantLook(data, { eye: { x: data.cell.x + data.cell.half + far, y: 0, z: data.cell.z }, view, shadows: { box, light: new Vector3(0, 1, 0), end: -1e4 }, dx: 0, dz: 0 }).forEach((look, i) => show(pair[i], look)); return [seen(pair, 0), cast(pair)]; });
  };
  assert.deepEqual(looks('broadleafWide'), [[[true, false], [false, false]], [[false, true], [false, false]], [[false, false], [false, false]]]);
  assert.deepEqual(looks('shade'), [[[false], [true]], [[false], [true]], [[false], [false]]]);
  assert.deepEqual(looks('shrub'), [[[true, false], [true, false]], [[false, true], [false, false]], [[false, false], [false, false]]]);
  assert.deepEqual(looks('row'), [[[true, false], [false, false]], [[false, true], [false, false]], [[false, false], [false, false]]]);
  assert.deepEqual(looks('shrub', NONE)[0], [[false, false], [false, false]]); // no light from above can bring its shadow into a view that holds nothing
  assert.deepEqual(looks('shrub', ALL, NONE)[0], [[true, false], [false, false]]);
});
test('the meshes of a square share its arrays on the graphics card, and each draws its own part', () => {
  const material = new MeshBasicMaterial(), materials = new Proxy({}, { get: () => material }) as Materials, { meshes } = raise(buildTile(openViews('lyon-valensole').tileOf('939_6309'), 0), materials, { ...treeShapes(), row: rowShapes() });
  const ground = meshes.filter(([{ layer }]) => layer === 'ground'), buffers = new Set(ground.map(([, mesh]) => mesh.geometry.getAttribute('position')));
  assert.ok(ground.length > 10 && buffers.size === 4, `${ground.length} meshes, ${buffers.size} buffers`);
  for (const [{ first, count }, { geometry }] of meshes) assert.deepEqual([geometry.drawRange.start, geometry.drawRange.count], [first, count]);
});
test('the shadow of a touched tree bends with it: its shade hears of the touch, and no other', () => {
  const material = new MeshBasicMaterial(), materials = new Proxy({}, { get: () => material }) as Materials, { plants } = raise(buildTile(openViews('lyon-valensole').tileOf('939_6309'), 0), materials, { ...treeShapes(), row: rowShapes() });
  const [, [tree]] = plants.find(([{ shape }]) => shape.startsWith('broadleaf'))!, touched = (kind: (shape: string) => boolean) => plants.filter(([{ shape }]) => kind(shape)).flatMap(([, [mesh]]) => Array.from({ length: mesh.count }, (_, i) => mesh.instanceData.getZ(i))).filter(z => z === 42).length;
  shake(tree, 3, 42);
  assert.deepEqual([tree.instanceData.getZ(3), touched(shape => shape === 'shade'), touched(shape => shape !== 'shade')], [42, 1, 1]);
});
