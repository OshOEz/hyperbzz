// The bee: a model on the house skeleton, with poses and wings written by code. Her head points to +z.
import { Group, Quaternion, SkinnedMesh, TextureLoader, type Material, type Mesh, type Object3D } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { addWings, beatWings, hang } from './gear.ts';
import { POSES, inFlight } from './poses.ts';
import { Rig, type RigInfo } from './rig.ts';

const MODEL = 'modeles/abeille-r3a-athlete-t3', SCALE = 1.5; // the model is 1 m tall: far bigger than a real bee
const loader = new GLTFLoader();
// Decode the picture through <img> and not fetch(blob:): the security policy of a host may refuse the latter.
loader.register(parser => { parser.textureLoader = new TextureLoader(); return { name: 'HYPERBZZ_img_textures' }; });

/** Awake on the terrace, asleep under its eaves, or at the end of the line. */
export type Rest = 'coffee' | 'sleep' | 'arrived';
type Bee = { group: Group; carry(cup: Object3D): void; update(seconds: number, dt: number, roll: number, wind: number, rest?: Rest): void; dispose(): void };
const RESTING = { coffee: 'coffee', sleep: 'sleep', arrived: 'hover' } as const;
/** `calm`: the player asked for less motion, so she holds her cup and does not drink. */
export async function loadBee(calm = matchMedia('(prefers-reduced-motion: reduce)').matches): Promise<Bee> {
  const at = (extension: string) => new URL(`${MODEL}.${extension}`, document.baseURI).href;
  const [{ scene }, answer] = await Promise.all([loader.loadAsync(at('glb')), fetch(at('json'))]);
  if (!answer.ok) throw new Error(`${MODEL}.json: ${answer.status}`);
  const info: RigInfo = await answer.json(), rig = new Rig(scene, info), wings = addWings(rig), group = new Group(), holder = new Group(), meshes: Mesh[] = [];
  rig.object.traverse(o => { if ((o as Mesh).isMesh) meshes.push(o as Mesh); });
  for (const mesh of meshes) {
    mesh.castShadow = !wings.includes(mesh);
    if (mesh instanceof SkinnedMesh) mesh.frustumCulled = false; // its bounds are those of the rest pose
  }
  holder.position.y = -info.joints.pelvis[1] - 0.2; // the path goes through the bee, not under her feet
  holder.add(rig.object); group.add(holder); group.scale.setScalar(SCALE);

  let pose: keyof typeof POSES = 'cruise', cup: Object3D | null = null;
  const level = new Quaternion();
  return {
    group,
    /** Puts a cup in her right hand, for her coffee. To call before the first `update`: she is in her rest pose. */
    carry(object) {
      cup = object;
      cup.scale.setScalar(1 / SCALE); // it is drawn in metres
      const [x, y, z] = info.anchors.handR.position;
      hang(rig, 'foreArmR', cup, [x, y - 0.02, z + 0.05]);
    },
    /** `seconds`: the instant, which decides the pose. `dt`: how much of a crossfade to play, 0 for a cut. `wind` from 0 to 1. `rest`: absent when she flies. */
    update(seconds, dt, roll, wind, rest) {
      const next = rest ? RESTING[rest] : inFlight(pose, roll, dt);
      if (next !== pose || !dt) { pose = next; rig.fade(dt ? POSES[pose].fade : 0); }
      rig.apply(POSES[pose].at(calm && pose === 'coffee' ? 0 : seconds, { speed: 0.45, wind, roll, info }), dt);
      beatWings(wings, seconds, rig.now);
      if (cup) {
        cup.visible = pose === 'coffee';
        cup.quaternion.identity(); // level, whatever her arm does
        if (cup.visible) cup.quaternion.copy(cup.parent!.getWorldQuaternion(level).invert()).multiply(group.getWorldQuaternion(level));
      }
    },
    dispose() {
      for (const mesh of meshes) {
        mesh.geometry.dispose();
        const material = mesh.material as Material & { map?: { dispose(): void } | null };
        material.map?.dispose(); material.dispose();
        if (mesh instanceof SkinnedMesh) mesh.skeleton.dispose();
      }
    },
  };
}
