// The bee of E6: a GLB with the house skeleton, poses and wings written by code. Head towards +Z.
import * as THREE from 'three/webgpu';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MAPS, Rig } from './rig.js';
import { POSES } from './poses.js';
import { addWings, beatWings } from './gear.js';

const NAME = 'abeille-r3a-athlete-t3', SCALE = 1.5; // the model is 1 unit tall
export const loader = new GLTFLoader();
// Decode images through <img> and not fetch(blob:): the host's security policy may refuse the latter.
loader.register((parser) => { parser.textureLoader = new THREE.TextureLoader(); return { name: 'HYPERBZZ_img_textures' }; });

export async function createBee() {
  const [gltf, answer] = await Promise.all([loader.loadAsync(`./modeles/${NAME}.glb`), fetch(`./modeles/${NAME}.json`)]);
  if (!answer.ok) throw new Error(`${NAME} : ${answer.status}`);
  const rig = new Rig(gltf.scene, await answer.json(), MAPS.maison), wings = addWings(rig), group = new THREE.Group(), holder = new THREE.Group();
  const skin = gltf.scene.getObjectByProperty('isSkinnedMesh', true); skin.frustumCulled = false; skin.material.emissive.setRGB(1, 0.42, 0.08); skin.material.emissiveIntensity = 0; // its bounds are those of the rest pose
  rig.object.traverse((o) => { if (o.isMesh && !wings.includes(o)) o.castShadow = true; });
  holder.position.y = -rig.pelvisHeight - 0.2; holder.add(rig.object); group.add(holder); group.scale.setScalar(SCALE); // the path goes through the bee, not under its feet
  const wish = { speed: 0.45, wind: 0.4, roll: 0, info: rig.info }; let pose = 'croisiere', clock = 0; rig.fade(0);
  return {
    group, wish, glow: (v) => { skin.material.emissiveIntensity = v; }, footing: (rig.pelvisHeight + 0.2) * SCALE, get pose() { return pose; },
    /** roll in radians, positive to the bee's left; `forced` names a pose, otherwise the roll chooses. */
    update(dt, roll, forced) {
      clock += dt; wish.roll += (roll - wish.roll) * (1 - Math.exp(-3 * dt));
      const lean = Math.abs(wish.roll), next = forced ?? (lean > 0.2 || (pose === 'virage' && lean > 0.1) ? 'virage' : 'croisiere');
      if (next !== pose) { pose = next; rig.fade(POSES[pose].fade); }
      rig.apply(POSES[pose].at(clock, wish), dt); beatWings(wings, clock, rig.now);
    },
  };
}
