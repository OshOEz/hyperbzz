// The bee: a model on the house skeleton, with poses and wings written by code. Her head points to +z.
import { Group, SkinnedMesh, TextureLoader, type Material, type Mesh } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { addWings, beatWings } from './gear.ts';
import { POSES } from './poses.ts';
import { Rig, type RigInfo } from './rig.ts';

const MODEL = 'modeles/abeille-r3a-athlete-t3', SCALE = 1.5; // the model is 1 m tall: far bigger than a real bee
const loader = new GLTFLoader();
// Decode the picture through <img> and not fetch(blob:): the security policy of a host may refuse the latter.
loader.register(parser => { parser.textureLoader = new TextureLoader(); return { name: 'HYPERBZZ_img_textures' }; });

type Bee = { group: Group; update(seconds: number, dt: number, roll: number, wind: number): void; dispose(): void };
export async function loadBee(): Promise<Bee> {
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

  let pose: keyof typeof POSES = 'cruise';
  return {
    group,
    /** `seconds`: the instant, which decides the pose. `dt`: how much of a crossfade to play, 0 for a cut. `wind` from 0 to 1. */
    update(seconds, dt, roll, wind) {
      const lean = Math.abs(roll), next = lean > 0.2 || (pose === 'turn' && lean > 0.1) ? 'turn' : 'cruise';
      if (next !== pose || !dt) { pose = next; rig.fade(dt ? POSES[pose].fade : 0); }
      rig.apply(POSES[pose].at(seconds, { speed: 0.45, wind, roll, info }), dt);
      beatWings(wings, seconds, rig.now);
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
