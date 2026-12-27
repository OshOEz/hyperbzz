// A tile on the graphics card, from its triangles to its objects, and back.
import { BufferAttribute, BufferGeometry, Group, InstancedBufferAttribute, InstancedMesh, Mesh, Sphere, Vector3 } from 'three/webgpu';
import { meshCasts, plantCasts, type BuiltTile, type InstanceData, type MeshData, type Shape } from '../build/index.ts';
import type { Wanted } from '../stream.ts';
import type { Materials } from './materials.ts';
import { SHADOW } from './sky.ts';

export type Shapes = Record<Shape, [BufferGeometry, BufferGeometry]>;
export type Planted = InstancedMesh & { instanceData: InstancedBufferAttribute }; // read by the materials through referenceAttribute()
export type Shown = { wanted: Wanted; group: Group; meshes: [MeshData, Mesh][]; plants: [InstanceData, [Planted, Planted]][] };

export function raise({ key, level, meshes, instances }: BuiltTile, materials: Materials, shapes: Shapes): Shown {
  const group = new Group();
  const still = <T extends Mesh>(mesh: T, casts: boolean): T => {
    Object.assign(mesh, { matrixAutoUpdate: false, castShadow: casts, receiveShadow: true });
    group.add(mesh);
    return mesh;
  };
  return {
    wanted: { key, level }, group,
    meshes: meshes.map(data => {
      const geometry = new BufferGeometry()
        .setAttribute('position', new BufferAttribute(data.position, 3))
        .setAttribute('color', new BufferAttribute(data.color, 4, true));
      const [x, y, z, r] = data.sphere;
      if (data.uv) geometry.setAttribute('uv', new BufferAttribute(data.uv, 2));
      if (data.flow) geometry.setAttribute('flow', new BufferAttribute(data.flow, 4));
      geometry.boundingSphere = new Sphere(new Vector3(x, y, z), r);
      return [data, still(new Mesh(geometry, materials[data.layer]), meshCasts(data))];
    }),
    plants: instances.map(data => {
      const matrices = new InstancedBufferAttribute(data.matrices, 16), info = new InstancedBufferAttribute(data.data, 4), [x, y, z, r] = data.sphere, row = data.shape === 'row';
      const pair = shapes[data.shape].map((shape, detail) => {
        const mesh = Object.assign(new InstancedMesh(shape, row ? materials.row : materials.tree, 0), {
          instanceMatrix: matrices, instanceData: info, count: matrices.count, boundingSphere: new Sphere(new Vector3(x, y, z), r),
        });
        return still(mesh, plantCasts(data.shape, detail as 0 | 1));
      });
      return [data, pair as [Planted, Planted]];
    }),
  };
}

/** Shows the shape for a level of detail: 0 near, 1 far, -1 none. Behind the near shape of a tree, the far one stays for the shadow map alone. */
export function show([near, distant]: [Planted, Planted], detail: 0 | 1 | -1): void {
  near.visible = detail === 0;
  distant.visible = detail === 1 || (detail === 0 && distant.castShadow);
  distant.layers.set(detail === 1 ? 0 : SHADOW.layer);
}

export function free({ group, meshes, plants }: Shown): void {
  group.removeFromParent();
  for (const [, mesh] of meshes) { mesh.geometry.dispose(); mesh.dispose(); } // without the second, three.js keeps the mesh and its arrays for ever
  for (const [, pair] of plants) { for (const mesh of pair) mesh.dispose(); pair[0].instanceData.dispose(); } // the shapes are shared
}
