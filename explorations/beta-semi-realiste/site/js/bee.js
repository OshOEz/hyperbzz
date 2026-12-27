// The bee of E6: a GLB with the house skeleton, poses and wings written by code. Head towards +Z.
import * as THREE from 'three/webgpu';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MAPS, Rig } from './rig.js';
import { POSES } from './poses.js';
import { addProps, addWings, beatWings } from './gear.js';

export const MODELS = { athlete: 'abeille-r3a-athlete-t3', facettes: 'abeille-r3d-facettes-t3' };
const SCALE = 1.5; // the model is 1 unit tall. Far bigger than a real bee, like the stand-in of E1.

const loader = new GLTFLoader();
// Decode images through <img> and not fetch(blob:): the host's security policy may refuse the latter.
loader.register((parser) => { parser.textureLoader = new THREE.TextureLoader(); return { name: 'HYPERBZZ_img_textures' }; });

export function createBee() {
  const group = new THREE.Group(), loaded = {}, wish = { speed: 0.45, wind: 0.4, roll: 0 };
  group.scale.setScalar(SCALE);
  let bee = null, pose = 'croisiere', clock = 0, wanted = null;

  async function load(name) {
    const [gltf, answer] = await Promise.all([loader.loadAsync(`./modeles/${MODELS[name]}.glb`), fetch(`./modeles/${MODELS[name]}.json`)]);
    if (!answer.ok) throw new Error(`${MODELS[name]} : ${answer.status}`);
    const rig = new Rig(gltf.scene, await answer.json(), MAPS.maison), wings = addWings(rig), props = addProps(rig), skin = gltf.scene.getObjectByProperty('isSkinnedMesh', true);
    skin.frustumCulled = false; // its bounds are those of the rest pose
    rig.object.traverse((o) => { if (o.isMesh && !wings.includes(o)) o.castShadow = true; });
    props.box.visible = false;
    const holder = new THREE.Group(); holder.position.y = -rig.pelvisHeight - 0.2; holder.add(rig.object); // the path goes through the bee, not under its feet
    return { rig, wings, props, skin, holder };
  }

  return {
    group, get pose() { return pose; },
    /** choice: { model, flat, hat, boots } */
    async dress(choice) {
      wanted = choice;
      loaded[choice.model] ??= load(choice.model).catch((e) => { delete loaded[choice.model]; throw e; });
      const next = await loaded[choice.model];
      if (choice !== wanted) return; // a later choice won
      if (bee !== next) { if (bee) group.remove(bee.holder); bee = next; bee.rig.fade(0); group.add(bee.holder); }
      const flat = choice.model === 'facettes' || choice.flat;
      if (bee.skin.material.flatShading !== flat) { bee.skin.material.flatShading = flat; bee.skin.material.needsUpdate = true; }
      bee.props.hat.visible = choice.hat; for (const boot of bee.props.boots) boot.visible = choice.boots;
    },
    /** roll in radians, positive to the bee's left. */
    update(dt, roll, hovering) {
      clock += dt; if (!bee) return;
      wish.roll += (roll - wish.roll) * (1 - Math.exp(-3 * dt));
      const lean = Math.abs(wish.roll), next = hovering ? 'surplace' : lean > 0.2 || (pose === 'virage' && lean > 0.1) ? 'virage' : 'croisiere';
      if (next !== pose) { pose = next; bee.rig.fade(POSES[pose].fade); }
      bee.rig.apply(POSES[pose].at(clock, wish), dt);
      beatWings(bee.wings, clock, bee.rig.now);
    },
  };
}
