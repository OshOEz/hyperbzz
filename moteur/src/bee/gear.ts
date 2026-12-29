// What is hung on her bones by code: her wings, and what she wears.
import {
  Box3, BufferAttribute, BufferGeometry, DataTexture, DoubleSide, Float32BufferAttribute, Group, InterleavedBuffer, InterleavedBufferAttribute, LinearFilter, MathUtils, Mesh, MeshStandardMaterial,
  Raycaster, SRGBColorSpace, SkinnedMesh, TextureLoader, Vector3, type Object3D,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { Accessory } from '../../../commun/api.ts';
import accessories from '../../../referentiel/accessoires.json' with { type: 'json' };
import settings from './anchors.json' with { type: 'json' };
import type { Rig, Role, Triple } from './rig.ts';

export const loader = new GLTFLoader();
// Decode the picture through <img> and not fetch(blob:): the security policy of a host may refuse the latter.
loader.register(parser => { parser.textureLoader = new TextureLoader(); return { name: 'HYPERBZZ_img_textures' }; });

/** Hangs `object`, placed in the axes of the model, on a bone. The rig must be in its rest pose. */
export function hang(rig: Rig, role: Role, object: Object3D, position: Triple): void {
  object.position.set(...position);
  rig.model.add(object);
  rig.model.updateWorldMatrix(true, true);
  rig.bone(role).attach(object);
}

// Outline of the left wing in its own plane, hinge at the origin.
const OUTLINE = [[0, 0.02], [0.13, 0.15], [0.29, 0.2], [0.41, 0.13], [0.4, 0.0], [0.27, -0.07], [0.1, -0.05]], RIB = [0.22, 0.06, 0.025];

export function addWings(rig: Rig): Mesh[] {
  const material = new MeshStandardMaterial({
    color: 0xe4f6ff, emissive: 0x9fd4ff, emissiveIntensity: 0.25, roughness: 0.25, flatShading: true,
    transparent: true, opacity: 0.55, side: DoubleSide, depthWrite: false, forceSinglePass: true,
  });
  const [, y, z] = rig.info.anchors.back.position;
  return [1, -1].map(side => {
    const points = OUTLINE.flatMap((p, i) => [[...p, 0], [...OUTLINE[(i + 1) % OUTLINE.length], 0], RIB]);
    const geometry = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(points.flatMap(([a, b, c]) => [side * a, b, -c]), 3));
    geometry.computeVertexNormals();
    const hinge = new Group(), wing = new Mesh(geometry, material);
    hinge.add(wing);
    hang(rig, 'torso', hinge, [side * 0.035, y, z + 0.015]);
    wing.userData.side = side;
    return wing;
  });
}

/** 10 beats per second: six images per beat at 60 Hz, so no temporal aliasing. `room`: how far each hinge stands aside, ahead and up from its place, for what she wears. */
export function beatWings(wings: Mesh[], t: number, { flap, fold }: { flap: number; fold: number }, [aside, ahead, up = 0]: number[]): void {
  for (const wing of wings) {
    const side: number = wing.userData.side, sweep = 0.45 + 0.7 * fold + flap * 0.6 * Math.sin(2 * Math.PI * 10 * t);
    wing.position.set(side * aside, up, ahead);
    wing.rotation.set(0.25 * flap * Math.cos(2 * Math.PI * 10 * t), side * sweep, side * (0.12 - 0.75 * fold), 'YXZ');
  }
}

/* ---------- what she wears: anchor (on a bone) > mount (of the item) > the object, one unit long. Any item fits any anchor. ---------- */
export type Anchor = keyof typeof settings.anchors;
/** `middle`: a height where the depth is halfway through her body. `ray`: onto her surface. `tip`: the end of a limb, along an axis. From the centre of a bee one unit tall. */
type Rule = { bone: string; middle?: number; ray?: { from: number[]; to: number[] }; tip?: { axis: number; way: number; side?: number }; rotation?: number[]; mirror?: boolean };
/** `wings`: how far this one pushes her wings aside, ahead and up, in heights of a bee. `glove`: worn on her right hand, it follows her forearm, where what she holds stays level. */
type Mounted = { centred?: boolean; glove?: boolean; position: number[]; rotation?: number[]; scale: number[]; wings?: number[] };
const RULES: Record<string, Rule> = settings.anchors, MOUNTS: Record<string, Mounted> = settings.items;
export const SIZE = 0.35; // of an anchor's unit, in heights of a bee
const NO_ROOM = [0, 0, 0], CATALOGUE = new Map((accessories as Accessory[]).map(item => [item.id, item]));

/** Finds the anchors by the rules of anchors.json, on the bee in her rest pose. In world axes. */
function resolveAnchors(model: Object3D): Record<string, Vector3> {
  model.updateWorldMatrix(true, false); model.updateMatrixWorld(true); // the second alone tells a SkinnedMesh that it moved: without it every anchor is behind her by 7 % of her height
  const centre = model.getWorldPosition(new Vector3()).add(new Vector3(0, 0.5, 0)), ray = new Raycaster(), points: Vector3[] = [], place = ([x, y, z]: number[]) => new Vector3(x, y, z);
  model.traverse(o => { if (o instanceof SkinnedMesh) for (let i = 0; i < o.geometry.attributes.position.count; i++) points.push(o.localToWorld(o.getVertexPosition(i, new Vector3())).sub(centre)); });
  const cast = (from: number[], to: number[]): Vector3 | undefined => { ray.set(place(from).add(centre), place(to)); return ray.intersectObject(model)[0]?.point.sub(centre); };
  return Object.fromEntries(Object.entries(RULES).map(([name, { middle, ray: line, tip }]) => {
    const [front, rear] = middle === undefined ? [] : [cast([0, middle, 2], [0, 0, -1]), cast([0, middle, -2], [0, 0, 1])];
    const inside = front && rear && new Vector3(0, middle, (front.z + rear.z) / 2);
    let point = line ? cast(inside ? [line.from[0], line.from[1], inside.z] : line.from, line.to) : inside;
    if (tip) {
      const { axis, way, side } = tip, along = (p: Vector3) => p.getComponent(axis) * way, limb = points.filter(p => !side || p.x * side > 0.01), end = Math.max(...limb.map(along)), near = limb.filter(p => along(p) > end - 0.04);
      point = near.reduce((sum, p) => sum.add(p), new Vector3()).divideScalar(near.length);
      if (axis === 1) point.y = end * way; // soles rest on the ground, not on the average of the foot
    }
    if (!point) throw new Error(`anchor not found: ${name}`);
    return [name, point.add(centre)];
  }));
}

const turned = (object: Object3D, [x, y, z]: number[] = [0, 0, 0]) => object.rotation.set(...[x, y, z].map(MathUtils.degToRad) as Triple);
/** An item of the catalogue, its longest side one unit long, standing on the origin or around it when `centred`. Its material is its own. */
export async function loadItem(id: string, centred: boolean): Promise<Group> {
  const { scene } = await loader.loadAsync(new URL(`modeles/${CATALOGUE.get(id)!.model}`, document.baseURI).href), box = new Box3().setFromObject(scene), size = box.getSize(new Vector3()), middle = box.getCenter(new Vector3()), holder = new Group();
  if (!centred) middle.y = box.min.y;
  holder.scale.setScalar(1 / Math.max(size.x, size.y, size.z));
  holder.position.copy(middle).multiplyScalar(-holder.scale.x);
  holder.add(scene);
  scene.traverse(o => { if (o instanceof Mesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; } });
  return new Group().add(holder);
}
/** Where an item goes, null when it has no model yet: it stays in the trunk. */
export const anchorOf = (id: string): string | null => (Object.hasOwn(MOUNTS, id) ? CATALOGUE.get(id)!.anchor : null);
/** Puts an item on the origin of its anchor, whose unit is `SIZE` heights of a bee. */
function mounted(item: Object3D, { position, rotation, scale, glove }: Mounted): Group {
  const mount = new Group().add(item);
  mount.userData.glove = glove;
  mount.position.fromArray(position); turned(mount, rotation); mount.scale.fromArray(scale);
  return mount;
}
export const loadMounted = async (id: string): Promise<Group> => mounted(await loadItem(id, !!MOUNTS[id].centred), MOUNTS[id]);
export function disposeItem(item: Object3D): void {
  item.removeFromParent();
  item.traverse(o => { if (o instanceof Mesh) { const material = o.material as MeshStandardMaterial; o.geometry.dispose(); material.map?.dispose(); material.dispose(); } });
}
/** A speck made like every item, so that their shader is compiled with the others, before the first picture. Twice: WebGPU has another pipeline for what is mirrored, as the right shoe. */
export function itemSwatch(): Group {
  const geometry = new BufferGeometry(), map = new DataTexture(new Uint8Array(4).fill(255), 1, 1);
  for (const name of ['position', 'normal']) geometry.setAttribute(name, new InterleavedBufferAttribute(new InterleavedBuffer(Int16Array.of(0, 0, 0, 0, 0, 0, 9, 0, 9, 0, 0, 0), 4), 3, 0, true)); // a buffer each, as in the files: WebGPU has a pipeline for each layout
  geometry.setAttribute('uv', new BufferAttribute(new Uint16Array(6), 2, true)).setIndex(new BufferAttribute(Uint16Array.of(0, 1, 2), 1));
  Object.assign(map, { colorSpace: SRGBColorSpace, magFilter: LinearFilter, minFilter: LinearFilter, needsUpdate: true }); // left unfiltered, WebGPU would read it with another shader
  const mesh = new Mesh(geometry, new MeshStandardMaterial({ map, side: DoubleSide, metalness: 0, roughness: 1 }));
  mesh.castShadow = mesh.receiveShadow = true;
  const mirrored = mesh.clone();
  mirrored.scale.x = -1;
  return new Group().add(mesh, mirrored);
}

/** One item of the catalogue, hung twice: the second one mirrored. */
const PAIRS: Record<string, Anchor[]> = { feet: ['footL', 'footR'], hands: ['fistL', 'fistR'] };
/** Their shadow falls in hers: a draw call less for each (choix de l'agent). */
const SHADELESS = ['face', 'neck', 'torso', 'back', 'waist', 'handL', 'hands', 'feet', 'ears', 'stinger'];
/** `prepare`: compiles what is about to show. To call while she is in her rest pose, before anything else is hung on her. */
export function createWardrobe(rig: Rig, prepare: (root: Object3D) => Promise<void>) {
  const places = resolveAnchors(rig.model), worn = new Map<string, Object3D[]>(); // what is on its way has no mount yet
  const anchors = Object.fromEntries(Object.entries(RULES).map(([name, { bone, rotation, mirror }]) => {
    const anchor = new Group();
    turned(anchor, rotation);
    anchor.scale.set(mirror ? -SIZE : SIZE, SIZE, SIZE); // one boot serves both feet
    hang(rig, bone as Role, anchor, rig.model.worldToLocal(places[name].clone()).toArray());
    return [name, anchor];
  })) as Record<Anchor, Group>;
  // Each antenna, in the axes of her head: its bone, where it grows, and which way it points.
  const head = rig.bone('head'), ray = new Raycaster(), antennae = (['antennaL', 'antennaR'] as const).map(role => {
    const bone = rig.bone(role), tip = head.worldToLocal(rig.model.localToWorld(new Vector3(...rig.info.ends[role]!)));
    return { bone, root: bone.position.clone(), tip };
  });
  /** After each change, fits what is worn together. An antenna grows from the outside of what covers her head, as through a hole made for it; a board goes down by the thickness of the soles. */
  function settle(): void {
    const shoes = [...worn].find(([id, mounts]) => mounts.length && CATALOGUE.get(id)!.anchor === 'feet');
    for (const [id, [mount]] of worn) if (mount && CATALOGUE.get(id)!.anchor === 'underfoot') mount.position.fromArray(MOUNTS[id].position).addScaledVector(mount.up.clone().applyQuaternion(mount.quaternion), shoes ? MOUNTS[shoes[0]].position[1] : 0);
    anchors.head.updateWorldMatrix(true, true);
    for (const { bone, root, tip } of antennae) {
      const from = head.localToWorld(root.clone()), way = head.localToWorld(tip.clone()).sub(from).normalize();
      ray.set(from.clone().addScaledVector(way, 2), way.clone().negate()); ray.far = 2;
      const out = ray.intersectObject(anchors.head)[0];
      bone.position.copy(out ? head.worldToLocal(out.point.addScaledVector(way, -0.015)) : root);
    }
  }
  const takeOff = (id: string) => { const mounts = worn.get(id)!; worn.delete(id); mounts.forEach(disposeItem); settle(); };
  async function putOn(id: string): Promise<void> {
    const mounts: Object3D[] = [], { centred = false } = MOUNTS[id], { anchor } = CATALOGUE.get(id)!;
    worn.set(id, mounts);
    try {
      const item = await loadItem(id, centred), pair = (PAIRS[anchor] ?? [anchor]).map((name, i) => {
        const mount = mounted(i ? item.clone() : item, MOUNTS[id]);
        if (SHADELESS.includes(anchor)) mount.traverse(o => { o.castShadow = false; });
        return [name as Anchor, mount] as const;
      });
      await prepare(pair[0][1]);
      if (worn.get(id) !== mounts) { disposeItem(item); return; } // taken off meanwhile
      for (const [name, mount] of pair) { anchors[name].add(mount); mounts.push(mount); }
      settle();
    } catch (error) { console.warn(`${id} does not open`, error); } // shortcut: she goes without it until it is put on again, or the page opens again
  }
  let last: string[] = [];
  return {
    anchors,
    /** The room that her wings leave to what she wears, for `beatWings`: what the widest item asks for clears the others too. */
    get room(): number[] {
      let most = NO_ROOM;
      for (const [id, mounts] of worn) { const { wings } = MOUNTS[id]; if (mounts.length && wings && wings[0] > most[0]) most = wings; }
      return most;
    },
    /** `items`: ids of the catalogue. Those without a model stay in the trunk. */
    wear(items: string[]): void {
      if (items === last) return;
      last = items;
      for (const id of worn.keys()) if (!items.includes(id)) takeOff(id);
      for (const id of items) if (!worn.has(id) && Object.hasOwn(MOUNTS, id)) void putOn(id);
    },
    dispose(): void { for (const id of worn.keys()) takeOff(id); },
  };
}
