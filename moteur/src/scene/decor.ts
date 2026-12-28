// A village of ours at the end of a line, in models: asked for from afar, shown once all of it is compiled. Where things stand: build/decor.ts. What dresses it: build/dressing.ts. How each style looks: build/styles.ts.
import {
  Box3, BufferAttribute, BufferGeometry, DataTexture, Group, InstancedBufferAttribute, InstancedMesh, InterleavedBuffer, InterleavedBufferAttribute, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh,
  RepeatWrapping, SRGBColorSpace, type Material, type MeshStandardMaterial, type Object3D, type Texture,
} from 'three/webgpu';
import { tileOf, type Decor } from '../../../commun/decor.ts';
import { decodeTile, type Grid, type RawTile } from '../../../commun/tile.ts';
import { loader } from '../bee/gear.ts';
import { REACH, placed, raiseTops, type Placed } from '../build/decor.ts';
import { dress } from '../build/dressing.ts';
import { Ground } from '../build/ground.ts';
import { STYLES, type Model } from '../build/styles.ts';
import { U, createBuilt, type Materials } from './materials.ts';
import type { Planted, Shapes } from './tile.ts';

type Steps = {
  /** The raw tile of a key. */
  read(key: string): Promise<RawTile>;
  /** Compiles all that a group holds, its shadows too, before it shows. */
  prepare(root: Object3D): Promise<void>;
  /** Puts a group at a Lambert-93 point, from the floating origin. */
  settle(group: Group, x: number, y: number): void;
  materials: Materials; shapes: Shapes; built: ReturnType<typeof createBuilt>; calm: boolean;
};
const SPIN = 2 * Math.PI / 12; // radians per second in a mean wind: a turn in 12 s
/** How much faster than that the wind turns the sails, by U.windForce, 0.5 for a mean one. Never still. */
export const spinOf = (force: number): number => 0.3 + 1.4 * force;

export type Hamlet = ReturnType<typeof createDecor>;
/** `calm`: the player asked for less motion, so the sails stand still. */
export function createDecor(decor: Decor, { read, prepare, settle, materials, shapes, built, calm }: Steps) {
  const group = new Group(), key = tileOf(decor), [kx, ky] = key.split('_').map(v => Number(v) * 1000), kept: { dispose(): void }[] = [], sails: { mesh: InstancedMesh; at: Matrix4[] }[] = [];
  let asked = false, coming = false, closed = false, stands: { ground: Ground; pieces: Placed[] } | null = null, raised: Grid | null = null, angle = 0;
  group.visible = false;
  /** To free with the village. At once when it closed meanwhile. */
  const keep = <T extends { dispose(): void }>(thing: T): T => { if (closed) thing.dispose(); else kept.push(thing); return thing; };

  async function load({ file, lamps }: Model) {
    const { scene } = await loader.loadAsync(new URL(`modeles/${file}`, document.baseURI).href), meshes: Mesh[] = [];
    scene.traverse(o => { if (o instanceof Mesh) meshes.push(o); });
    const [{ geometry, material }] = meshes, { map, normalMap } = material as MeshStandardMaterial;
    for (const thing of [geometry, map!, normalMap!]) keep(thing);
    return { geometry: geometry as BufferGeometry, material: keep(built.model({ map: map!, normalMap: normalMap! }, lamps)) };
  }
  const add = (geometry: BufferGeometry, material: Material, matrices: Matrix4[]): InstancedMesh => {
    const mesh = keep(new InstancedMesh(geometry, material, matrices.length));
    matrices.forEach((at, i) => mesh.setMatrixAt(i, at));
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };
  const turnSails = () => { for (const { mesh, at } of sails) { at.forEach((hub, i) => mesh.setMatrixAt(i, turned.makeRotationZ(angle).premultiply(hub))); mesh.instanceMatrix.needsUpdate = true; } }, turned = new Matrix4();

  async function open(): Promise<void> {
    const style = STYLES[decor.style], names = [...new Set(decor.pieces.map(({ name }) => name))], [tile, ...models] = await Promise.all([read(key), ...names.map(async name => {
      const piece = style.pieces[name], [body, sail] = await Promise.all([load(piece), piece.spins && load(piece.spins)]);
      return { name, body, sail, hub: piece.spins?.hub };
    })]);
    if (closed) return;
    const ground = new Ground(decodeTile(tile).ground), boxes = Object.fromEntries(models.map(({ name, body }) => [name, new Box3().setFromBufferAttribute(body.geometry.getAttribute('position') as BufferAttribute)])), pieces = placed(decor, ground, name => boxes[name]);
    for (const { name, body, sail, hub } of models) {
      const at = pieces.filter(piece => piece.name === name).map(({ x, y, z, yaw }) => new Matrix4().makeRotationY(yaw).setPosition(x, y, z));
      add(body.geometry, body.material, at);
      if (sail) sails.push({ mesh: add(sail.geometry, sail.material, at), at: at.map(m => m.clone().multiply(new Matrix4().makeTranslation(...hub!))) });
    }
    turnSails();
    const { earth, solid, plants, lamps } = dress(decor, ground);
    for (const [data, lifted] of [[earth, true], [solid, false]] as const) if (data) {
      const geometry = keep(new BufferGeometry().setAttribute('position', new BufferAttribute(data.position, 3)).setAttribute('color', new BufferAttribute(data.color, 4, true)));
      group.add(Object.assign(new Mesh(geometry, keep(built.painted(lamps, lifted))), { castShadow: !lifted, receiveShadow: true }));
    }
    for (const { shape, matrices, data } of plants) {
      const instanceData = keep(new InstancedBufferAttribute(data, 4) as InstancedBufferAttribute & { dispose(): void }), mesh: Planted = keep(Object.assign(new InstancedMesh(shapes[shape][0], shape === 'row' ? materials.row : materials.tree, 0), { instanceMatrix: new InstancedBufferAttribute(matrices, 16), instanceData, count: data.length / 4 }));
      mesh.castShadow = shape !== 'row'; mesh.receiveShadow = true;
      group.add(mesh);
    }
    await prepare(group);
    if (!closed) stands = { ground, pieces };
  }

  return {
    group,
    /** Whether it is on its way. */
    get pending() { return coming; },
    /** Once a picture. `at`: where she is, in Lambert-93 metres. `outside`: the landscape shows. `top`: the heights of a plateau, once known: its pieces rise from them. `dt`: seconds since the last picture. */
    show(at: { x: number; y: number }, outside: boolean, top: Grid | null, dt: number): void {
      const away = Math.hypot(at.x - decor.x, at.y - decor.y);
      if (!asked && away < REACH.load) { asked = coming = true; open().catch(error => { if (!closed) console.warn(`the village of ${key} does not open`, error); }).finally(() => { coming = false; }); } // the land goes without it until the scene opens again
      group.visible = !!stands && outside && away < REACH.draw;
      if (stands && top && raised !== top) { raised = top; raiseTops(top, stands.ground, stands.pieces); }
      if (!group.visible) return;
      settle(group, kx, ky);
      if (!calm && dt) { angle = (angle + dt * SPIN * spinOf(U.windForce.value)) % (2 * Math.PI); turnSails(); }
    },
    dispose(): void { closed = true; group.removeFromParent(); for (const thing of kept) thing.dispose(); },
  };
}

/** A speck of a model, laid out as the files are, and two of what dresses it, lifted or not, as WebGPU compiles that apart: their shaders are compiled with the others, before the first picture. */
export function decorSwatch(built: ReturnType<typeof createBuilt>): { group: Group; dispose(): void } {
  const picture = (srgb: boolean): Texture => Object.assign(new DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1), { ...(srgb && { colorSpace: SRGBColorSpace }), wrapS: RepeatWrapping, wrapT: RepeatWrapping, magFilter: LinearFilter, minFilter: LinearMipmapLinearFilter, generateMipmaps: true, needsUpdate: true });
  const map = picture(true), normalMap = picture(false), corners = () => new BufferAttribute(Float32Array.of(0, 0, 0, 0, 0, 0.001, 0.001, 0, 0), 3);
  const model = new BufferGeometry().setAttribute('position', corners()).setAttribute('normal', new InterleavedBufferAttribute(new InterleavedBuffer(Int16Array.of(0, 32767, 0, 0, 0, 32767, 0, 0, 0, 32767, 0, 0), 4), 3, 0, true)).setAttribute('uv', new BufferAttribute(new Uint16Array(6), 2, true)).setIndex(new BufferAttribute(Uint16Array.of(0, 1, 2), 1));
  const earth = new BufferGeometry().setAttribute('position', corners()).setAttribute('color', new BufferAttribute(new Uint8Array(12).fill(255), 4, true));
  const piece = new InstancedMesh(model, built.model({ map, normalMap }, []), 1), solid = new Mesh(earth, built.painted([], false)), yard = new Mesh(earth, built.painted([], true));
  piece.setMatrixAt(0, new Matrix4());
  piece.castShadow = piece.receiveShadow = solid.castShadow = solid.receiveShadow = yard.receiveShadow = true;
  return { group: new Group().add(piece, solid, yard), dispose() { piece.dispose(); for (const thing of [map, normalMap, model, earth, piece.material as Material, solid.material, yard.material]) thing.dispose(); } };
}
