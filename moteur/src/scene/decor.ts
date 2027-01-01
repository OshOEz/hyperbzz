// A village of ours, in models: asked for from afar, shown once all of it is compiled, freed once far behind. Where things stand: build/decor.ts. What dresses it: build/dressing.ts. How each style looks: build/styles.ts.
import {
  Box3, BufferAttribute, BufferGeometry, DataTexture, Group, InstancedBufferAttribute, InstancedMesh, InterleavedBuffer, InterleavedBufferAttribute, LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh,
  RepeatWrapping, SRGBColorSpace, Vector3, type Frustum, type Material, type MeshStandardMaterial, type Object3D, type Texture,
} from 'three/webgpu';
import { tileOf, type Decor } from '../../../commun/decor.ts';
import type { Grid } from '../../../commun/tile.ts';
import { loader } from '../bee/gear.ts';
import { NEAR, REACH, around, awayFrom, ball, raiseTops, type Bounds } from '../build/decor.ts';
import { smoothstep, type MeshData } from '../build/ground.ts';
import { shadowInView, type Shadows } from '../build/index.ts';
import { PLAIN, STYLES, sharing, type Model, type Tint } from '../build/styles.ts';
import { RETRY, TRIES } from '../stream.ts';
import type { Dressed } from '../worker.ts';
import { U, createBuilt } from './materials.ts';

type Steps = {
  /** Where its pieces stand, from the boxes of their models, and what dresses it around them: see worker.ts. */
  dress(boxes: Record<string, Bounds>): Promise<Dressed>;
  /** Compiles all that a group holds, its shadows too, before it shows. */
  prepare(root: Object3D): Promise<void>;
  /** Puts a group at a Lambert-93 point, from the floating origin. */
  settle(group: Group, x: number, y: number): void;
  built: ReturnType<typeof createBuilt>; calm: boolean;
  /** The material of the ground of the tiles, for the fine ground of a village. */
  land: Material;
};
const SPIN = 2 * Math.PI / 12; // radians per second in a mean wind: a turn in 12 s
/** How much faster than that the wind turns the sails, by U.windForce, 0.5 for a mean one. Never still. */
export const spinOf = (force: number): number => 0.3 + 1.4 * force;

type Built = ReturnType<typeof createBuilt>;
/** What dresses a village, from its triangles to the graphics card: see `dress`. */
function geometryOf({ position, color, uv, flow }: Pick<MeshData, 'position' | 'color' | 'uv' | 'flow'>): BufferGeometry {
  const geometry = new BufferGeometry().setAttribute('position', new BufferAttribute(position, 3)).setAttribute('color', new BufferAttribute(color, 4, true));
  if (uv) geometry.setAttribute('uv', new BufferAttribute(uv, 2));
  if (!flow?.length) return geometry; // bare earth
  const all = new InterleavedBuffer(flow, 4);
  return geometry.setAttribute('normal', new InterleavedBufferAttribute(all, 3, 0)).setAttribute('light', new InterleavedBufferAttribute(all, 1, 3)).setAttribute('corner', new InterleavedBufferAttribute(all, 2, 0));
}
/** `ground`: the material of the fine ground of a village, and of its boulders. */
const DRESSED: Record<keyof Dressed['meshes'], (geometry: BufferGeometry, built: Built, ground: Material) => Mesh> = {
  earth: (geometry, { earth }) => Object.assign(new Mesh(geometry, earth), { receiveShadow: true, renderOrder: -1 }), // under all else that is blended: the pollen, the rain
  solid: (geometry, { dressed }) => Object.assign(new Mesh(geometry, dressed), { castShadow: true, receiveShadow: true }),
  wood: (geometry, { dressed }) => Object.assign(new Mesh(geometry, dressed), { receiveShadow: true }),
  low: (geometry, { dressed }) => Object.assign(new Mesh(geometry, dressed), { receiveShadow: true }),
  fine: (geometry, { dressed }) => Object.assign(new Mesh(geometry, dressed), { receiveShadow: true }),
  glow: (geometry, { glow }) => new Mesh(geometry, glow),
  soil: (geometry, _, ground) => Object.assign(new Mesh(geometry, ground), { receiveShadow: true }),
};

export type Hamlet = ReturnType<typeof createDecor>;
/** `calm`: the player asked for less motion, so the sails stand still. */
export function createDecor(decor: Decor, { dress, prepare, settle, built, calm, land }: Steps) {
  const group = new Group(), key = tileOf(decor), [kx, ky] = key.split('_').map(v => Number(v) * 1000), kept: { dispose(): void }[] = [], sails: { mesh: InstancedMesh; at: Matrix4[] }[] = [], casters: { mesh: Mesh; data: ReturnType<typeof ball>; near: number }[] = [];
  let asked = false, coming = false, closed = false, failures = 0, away = Infinity, stands: Parameters<typeof raiseTops>[2] | null = null, raised: Grid | null = null, angle = Math.PI / 4;
  group.visible = false;
  /** To free with the village. At once when it closed meanwhile. */
  const keep = <T extends { dispose(): void }>(thing: T): T => { if (closed) thing.dispose(); else kept.push(thing); return thing; };

  async function load({ file, lamps, metal, rubble = 1, ashlar }: Model) {
    const { scene } = await loader.loadAsync(new URL(`modeles/${file}`, document.baseURI).href), meshes: Mesh[] = [];
    scene.traverse(o => { if (o instanceof Mesh) meshes.push(o); });
    const [{ geometry, material }] = meshes, { map, normalMap } = material as MeshStandardMaterial;
    for (const thing of [geometry, map!, normalMap!]) keep(thing);
    if (!geometry.hasAttribute('_ao')) geometry.setAttribute('_ao', new BufferAttribute(new Float32Array(geometry.getAttribute('position').count).fill(1), 1)); // a file older than ombre.mjs
    return { geometry: geometry as BufferGeometry, material: keep(built.model({ map: map!, normalMap: normalMap! }, lamps, rubble, metal, ashlar)) };
  }
  const add = (geometry: BufferGeometry, material: Material, matrices: Matrix4[], tints: Tint[]): InstancedMesh => {
    geometry.setAttribute('dye', new InstancedBufferAttribute(new Float32Array(tints.flat()), 4));
    const mesh = keep(new InstancedMesh(geometry, material, matrices.length));
    matrices.forEach((at, i) => mesh.setMatrixAt(i, at));
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };
  const turnSails = () => { for (const { mesh, at } of sails) { at.forEach((hub, i) => mesh.setMatrixAt(i, turned.makeRotationZ(angle).premultiply(hub))); mesh.instanceMatrix.needsUpdate = true; } }, turned = new Matrix4();

  async function open(): Promise<void> {
    const style = STYLES[decor.style], models = await Promise.all(sharing(decor.pieces, style).map(async names => {
      const piece = style.pieces[names[0]], [body, sail] = await Promise.all([load(piece), piece.spins && load(piece.spins)]);
      return { names, body, sail, spins: piece.spins };
    }));
    if (closed) return;
    const { pieces, meshes: dressed, crowns } = await dress(Object.fromEntries(models.flatMap(({ names, body }) => { const { min, max } = new Box3().setFromBufferAttribute(body.geometry.getAttribute('position') as BufferAttribute); return names.map(name => [name, { min, max }]); })));
    if (closed) return;
    for (const { names, body, sail, spins } of models) {
      const mine = pieces.filter(piece => names.includes(piece.name)), at = mine.map(({ x, y, z, yaw, sides }) => new Matrix4().makeRotationY(yaw).scale(new Vector3(...sides)).setPosition(x, y, z)), casts = { data: around(mine), near: REACH.draw };
      casters.push({ mesh: add(body.geometry, body.material, at, mine.map(({ name }) => style.pieces[name].tint ?? PLAIN)), ...casts });
      if (sail) sails.push({ mesh: add(sail.geometry, sail.material, at, mine.map(() => spins!.tint ?? PLAIN)), at: at.map(m => m.clone().multiply(new Matrix4().makeRotationY((spins!.turn ?? 0) * Math.PI / 180).setPosition(...spins!.hub))) });
      if (sail) casters.push({ mesh: sails.at(-1)!.mesh, ...casts });
    }
    turnSails();
    const ground = dressed.soil ? keep(built.soil(land, style.palette.rock, style.palette.foot && decor.land?.water ? { foot: style.palette.foot, level: decor.land.z + decor.land.water[0].up } : undefined)) : land;
    for (const name of Object.keys(dressed) as (keyof typeof dressed)[]) group.add(Object.assign(DRESSED[name](keep(geometryOf(dressed[name]!)), built, ground), { name }));
    if (dressed.solid) casters.push({ mesh: group.getObjectByName('solid') as Mesh, data: ball(dressed.solid.sphere), near: NEAR.shade });
    await prepare(group);
    if (closed) return;
    stands = [...pieces, ...crowns]; coming = false;
  }

  const clear = () => { group.clear(); sails.length = casters.length = 0; for (const thing of kept.splice(0)) thing.dispose(); };
  /** As a tile that fails, see stream.ts: it is on its way until it comes or is given up. */
  const ask = () => { if (!closed) open().catch(error => {
    if (closed) return;
    clear();
    if (++failures < TRIES) return void setTimeout(ask, RETRY);
    coming = false; console.warn(`the village of ${key} is given up after ${TRIES} failures`, error); // the land goes without it until the scene opens again
  }); };

  return {
    group,
    /** Whether it is on its way, between two tries too. */
    get pending() { return coming; },
    /** Once a picture. `at`: where she is, in Lambert-93 metres. `outside`: the landscape shows. `top`: the heights of a plateau, once known: its pieces rise from them. `dt`: seconds since the last picture. `nearest`: no other village of the line is nearer; one alone is held at a time, but for what she still sees. */
    show(at: { x: number; y: number }, outside: boolean, top: Grid | null, dt: number, nearest = true): void {
      away = awayFrom(decor, at);
      if (stands && away > (nearest ? REACH.free : REACH.draw)) { clear(); stands = null; asked = false; failures = 0; }
      if (!asked && nearest && away < REACH.load) { asked = coming = true; ask(); }
      const shown = group.visible;
      group.visible = !!stands && outside && away < REACH.draw;
      if (stands && top && raised !== top) { raised = top; raiseTops(top, { grid: { x: kx, y: ky } }, stands); }
      if (!group.visible) return void (shown && built.light()); // the land takes its own colours back
      for (const mesh of group.children) if (mesh.name) mesh.visible = away < NEAR[mesh.name as keyof typeof DRESSED] && (mesh.name !== 'glow' || U.night.value > 0);
      settle(group, kx, ky);
      built.light(STYLES[decor.style].light, group.position.x + decor.x - kx, group.position.z + ky - decor.y, smoothstep(REACH.draw, REACH.draw - 250, away));
      if (!calm && dt) { angle = (angle + dt * SPIN * spinOf(U.windForce.value)) % (2 * Math.PI); turnSails(); }
    },
    /** Once the view is placed: only what may cast into it goes through the shadow map, as a tile (build/index.ts). */
    look(view: Frustum, shadows: Shadows): void {
      if (group.visible) for (const { mesh, data, near } of casters) mesh.castShadow = away < near && shadowInView(view, shadows, data, group.position.x, group.position.z);
    },
    dispose(): void { closed = true; group.removeFromParent(); clear(); },
  };
}

/** A speck of a model, laid out as the files are, and one of each sort that dresses it: their shaders are compiled with the others, before the first picture. */
export function decorSwatch(built: Built, land: Material): { group: Group; dispose(): void } {
  const picture = (srgb: boolean): Texture => Object.assign(new DataTexture(new Uint8Array([128, 128, 255, 255]), 1, 1), { ...(srgb && { colorSpace: SRGBColorSpace }), wrapS: RepeatWrapping, wrapT: RepeatWrapping, magFilter: LinearFilter, minFilter: LinearMipmapLinearFilter, generateMipmaps: true, needsUpdate: true });
  const map = picture(true), normalMap = picture(false), corners = Float32Array.of(0, 0, 0, 0, 0, 0.001, 0.001, 0, 0);
  const model = new BufferGeometry().setAttribute('position', new BufferAttribute(corners, 3)).setAttribute('normal', new InterleavedBufferAttribute(new InterleavedBuffer(Int16Array.of(0, 32767, 0, 0, 0, 32767, 0, 0, 0, 32767, 0, 0), 4), 3, 0, true)).setAttribute('_ao', new BufferAttribute(new Float32Array(3), 1)).setAttribute('uv', new BufferAttribute(new Uint16Array(6), 2, true)).setAttribute('dye', new InstancedBufferAttribute(new Float32Array(4), 4)).setIndex(new BufferAttribute(Uint16Array.of(0, 1, 2), 1));
  const ground = built.soil(land), piece = new InstancedMesh(model, built.model({ map, normalMap }, []), 1), dressing = Object.entries(DRESSED).map(([name, look]) => look(geometryOf({ position: corners, color: new Uint8Array(12), uv: new Float32Array(6), flow: name === 'earth' ? undefined : new Float32Array(12) }), built, ground));
  piece.setMatrixAt(0, new Matrix4());
  piece.castShadow = piece.receiveShadow = true;
  return { group: new Group().add(piece, ...dressing), dispose() { piece.dispose(); for (const thing of [map, normalMap, model, ground, piece.material as Material, ...dressing.map(({ geometry }) => geometry)]) thing.dispose(); } };
}
