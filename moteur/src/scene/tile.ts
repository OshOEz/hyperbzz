// A tile on the graphics card, from its triangles to its objects, and back.
import { BufferAttribute, BufferGeometry, Group, InstancedBufferAttribute, InstancedMesh, Mesh, Sphere, Vector3 } from 'three/webgpu';
import { meshCasts, plantCasts, shapesOf, type BuiltTile, type InstanceData, type Look, type MeshData, type Shape } from '../build/index.ts';
import type { Wanted } from '../stream.ts';
import type { Materials } from './materials.ts';
import { SHADOW } from './sky.ts';

export type Shapes = Record<Shape, BufferGeometry[]>; // see treeShapes
export type Planted = InstancedMesh & { instanceData: InstancedBufferAttribute }; // read by the materials through referenceAttribute()
export type Shown = { wanted: Wanted; group: Group; meshes: [MeshData, Mesh][]; plants: [InstanceData, Planted[]][] };

export function raise({ key, level, meshes, instances }: BuiltTile, materials: Materials, shapes: Shapes): Shown {
  const group = new Group(), buffers = new Map<ArrayLike<number>, BufferAttribute>(); // the meshes of one square share theirs
  const bufferOf = (list: Float32Array | Uint8Array, size: number, normalized: boolean) => { const buffer = buffers.get(list) ?? new BufferAttribute(list, size, normalized); buffers.set(list, buffer); return buffer; };
  const still = <T extends Mesh>(mesh: T, casts: boolean): T => {
    Object.assign(mesh, { matrixAutoUpdate: false, castShadow: casts, receiveShadow: true });
    group.add(mesh);
    return mesh;
  };
  return {
    wanted: { key, level }, group,
    meshes: meshes.map(data => {
      const geometry = new BufferGeometry(), [x, y, z, r] = data.sphere;
      for (const [name, list, size] of [['position', data.position, 3], ['color', data.color, 4], ['uv', data.uv, 2], ['flow', data.flow, 4]] as const) if (list) geometry.setAttribute(name, bufferOf(list, size, name === 'color'));
      geometry.setDrawRange(data.first, data.count);
      geometry.boundingSphere = new Sphere(new Vector3(x, y, z), r);
      return [data, still(new Mesh(geometry, materials[data.layer]), meshCasts(data))];
    }),
    plants: instances.map(data => {
      const matrices = new InstancedBufferAttribute(data.matrices, 16), info = new InstancedBufferAttribute(data.data, 4), [x, y, z, r] = data.sphere, row = data.shape === 'row';
      const all = shapesOf(data, shapes).map((shape, k) => {
        const mesh = Object.assign(new InstancedMesh(shape, row ? materials.row : materials.tree, 0), {
          instanceMatrix: matrices, instanceData: info, count: matrices.count, boundingSphere: new Sphere(new Vector3(x, y, z), r),
        });
        return still(mesh, plantCasts(data.shape, k as 0 | 1));
      });
      return [data, all];
    }),
  };
}

/** Draws a mesh in the picture, in the shadow map, in both or in neither. The picture leaves out the layer of what only casts. */
export function show(mesh: Mesh, { seen, casts }: Look): void {
  mesh.visible = seen || casts;
  mesh.castShadow = casts;
  mesh.layers.set(seen ? 0 : SHADOW.layer);
}

export function free({ group, meshes, plants }: Shown): void {
  group.removeFromParent();
  for (const [, mesh] of meshes) { mesh.geometry.dispose(); mesh.dispose(); } // without the second, three.js keeps the mesh and its arrays for ever
  for (const [, all] of plants) { for (const mesh of all) mesh.dispose(); all[0].instanceData.dispose(); } // the shapes are shared
}
