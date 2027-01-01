// A tile on the graphics card, from its triangles to its objects, and back.
import { BufferAttribute, BufferGeometry, Group, InstancedBufferAttribute, InstancedMesh, Mesh, Sphere, Vector3 } from 'three/webgpu';
import { meshCasts, plantCasts, type BuiltTile, type InstanceData, type Look, type MeshData, type Shape, type Sown } from '../build/index.ts';
import type { Wanted } from '../stream.ts';
import { CLEARED } from './cleared.ts';
import type { Materials } from './materials.ts';
import { SHADOW } from './sky.ts';

export type Shapes = Record<Shape, BufferGeometry[]>; // see treeShapes
export type Planted = InstancedMesh & { instanceData: InstancedBufferAttribute }; // read by the materials through referenceAttribute()
export type Shown = { wanted: Wanted; group: Group; meshes: [MeshData, Mesh][]; plants: [InstanceData, Planted[]][]; sown?: Sown };

/** Makes the trees that stand on her way in a village, and what casts their shadows, too small to be seen: their number, that the draw calls are cut by, stays the same. */
export function fell({ key, instances }: Pick<BuiltTile, 'key' | 'instances'>): void {
  for (const [x, z] of CLEARED[key] ?? []) for (const { shape, matrices: m } of instances) if (shape !== 'row') for (let i = 0; i < m.length; i += 16) {
    if (Math.abs(m[i + 12] - x) < 0.01 && Math.abs(m[i + 14] - z) < 0.01) for (let k = 0; k < 11; k++) m[i + k] *= 0.001;
  }
}

export function raise(built: BuiltTile, materials: Materials, shapes: Shapes): Shown {
  const { key, level, meshes, instances, sown } = built; fell(built);
  const group = new Group(), buffers = new Map<ArrayLike<number>, BufferAttribute>(); // the meshes of one square share theirs
  const bufferOf = (list: Float32Array | Uint8Array, size: number, normalized: boolean) => { const buffer = buffers.get(list) ?? new BufferAttribute(list, size, normalized); buffers.set(list, buffer); return buffer; };
  const still = <T extends Mesh>(mesh: T, casts: boolean): T => {
    Object.assign(mesh, { matrixAutoUpdate: false, castShadow: casts, receiveShadow: true });
    group.add(mesh);
    return mesh;
  };
  return {
    wanted: { key, level }, group, sown,
    meshes: meshes.map(data => {
      const geometry = new BufferGeometry(), [x, y, z, r] = data.sphere;
      for (const [name, list, size] of [['position', data.position, 3], ['color', data.color, 4], ['uv', data.uv, 2], ['flow', data.flow, 4]] as const) if (list) geometry.setAttribute(name, bufferOf(list, size, name === 'color'));
      geometry.setDrawRange(data.first, data.count);
      geometry.boundingSphere = new Sphere(new Vector3(x, y, z), r);
      return [data, still(new Mesh(geometry, materials[data.layer]), meshCasts(data))];
    }),
    plants: instances.map(data => {
      const matrices = new InstancedBufferAttribute(data.matrices, 16), info = new InstancedBufferAttribute(data.data, 4), [x, y, z, r] = data.sphere, row = data.shape === 'row';
      const all = shapes[data.shape].map((shape, k) => {
        const mesh = Object.assign(new InstancedMesh(shape, row ? materials.row : materials.tree, 0), {
          instanceMatrix: matrices, instanceData: info, count: matrices.count, boundingSphere: new Sphere(new Vector3(x, y, z), r),
        });
        mesh.userData.shade = data.shape === 'shade';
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

/** Notes the moment a tree is touched, for its two levels of detail, which share it, and for the shade that casts its shadow. */
export function shake(tree: Planted, k: number, clock: number): void {
  const at = (mesh: Planted, i: number) => [12, 14].map(n => mesh.instanceMatrix.array[i * 16 + n]), [x, z] = at(tree, k);
  const note = ({ instanceData }: Planted, i: number) => { instanceData.setZ(i, clock); instanceData.needsUpdate = true; };
  note(tree, k);
  for (const mesh of tree.parent!.children as Planted[]) if (mesh.userData.shade) for (let i = 0; i < mesh.instanceMatrix.count; i++) { const [a, b] = at(mesh, i); if (a === x && b === z) note(mesh, i); }
}

export function free({ group, meshes, plants }: Shown): void {
  group.removeFromParent();
  for (const [, mesh] of meshes) { mesh.geometry.dispose(); mesh.dispose(); } // without the second, three.js keeps the mesh and its arrays for ever
  for (const [, all] of plants) { for (const mesh of all) mesh.dispose(); all[0].instanceData.dispose(); } // the shapes are shared
}
