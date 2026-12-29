// The bee: a model on the house skeleton, with poses and wings written by code. Her head points to +z.
import { Group, Quaternion, SkinnedMesh, type Material, type Mesh, type MeshStandardMaterial, type Object3D } from 'three';
import type { Coat } from '../../../commun/towns.ts';
import { createSkin } from './coat.ts';
import { addWings, beatWings, createWardrobe, hang, loader } from './gear.ts';
import { BUMP } from '../free/pilot.ts';
import { POSES, inFlight, type PoseName } from './poses.ts';
import { Rig, type RigInfo } from './rig.ts';

const MODEL = 'modeles/abeille-r3a-athlete-t3', SCALE = 1.5; // the model is 1 m tall: far bigger than a real bee

/** Awake on the terrace, asleep under its eaves, or at the end of the line. */
export type Rest = 'coffee' | 'sleep' | 'arrived' | 'perched';
/** The pose of an act. `at`: seconds since it began. `long`: how much the tube stretches her, 1 for none. `look`: where the pot of honey is, for a ride: -1 far below her, 1 far above. */
export type Played = { name: PoseName; at: number; long: number; look?: number };
type Bee = { group: Group; carry(cup: Object3D): void; wear(items: string[], coat?: Coat): void; update(seconds: number, dt: number, roll: number, wind: number, rest?: Rest, played?: Played, bump?: number): void; dispose(): void };
const RESTING = { coffee: 'coffee', sleep: 'sleep', arrived: 'hover', perched: 'stand' } as const;
/** `prepare`: compiles what she puts on before it shows. `calm`: the player asked for less motion, so she holds her cup and does not drink. */
export async function loadBee(prepare: (root: Object3D) => Promise<void>, calm = matchMedia('(prefers-reduced-motion: reduce)').matches): Promise<Bee> {
  const at = (extension: string) => new URL(`${MODEL}.${extension}`, document.baseURI).href;
  const [{ scene }, answer] = await Promise.all([loader.loadAsync(at('glb')), fetch(at('json'))]);
  if (!answer.ok) throw new Error(`${MODEL}.json: ${answer.status}`);
  const info: RigInfo = await answer.json(), rig = new Rig(scene, info), wardrobe = createWardrobe(rig, prepare), wings = addWings(rig), group = new Group(), holder = new Group(), meshes: Mesh[] = [];
  rig.object.traverse(o => { if ((o as Mesh).isMesh) meshes.push(o as Mesh); });
  const body = meshes.find(mesh => mesh instanceof SkinnedMesh)!, skin = createSkin(body.material as MeshStandardMaterial);
  body.material = skin.material;
  for (const mesh of meshes) {
    mesh.castShadow = !wings.includes(mesh);
    if (mesh instanceof SkinnedMesh) mesh.frustumCulled = false; // its bounds are those of the rest pose
  }
  holder.position.y = -info.joints.pelvis[1] - 0.2; // the path goes through the bee, not under her feet
  holder.add(rig.object); group.add(holder); group.scale.setScalar(SCALE);

  let pose: PoseName = 'cruise', board = false, cup: Object3D | null = null;
  const level = new Quaternion(), along = wardrobe.anchors.handR.quaternion.clone(); // along her forearm, as fistR
  return {
    group,
    /** Puts a cup in her right hand, for her coffee. To call before the first `update`: she is in her rest pose. */
    carry(object) {
      cup = object;
      cup.scale.setScalar(1 / SCALE); // it is drawn in metres
      const [x, y, z] = info.anchors.handR.position;
      hang(rig, 'foreArmR', cup, [x, y - 0.02, z + 0.05]);
    },
    /** `items`: ids of the catalogue, one for each anchor. Without a `coat`, she has the one of her model. */
    wear(items, coat) { wardrobe.wear(items); skin.dye(coat); },
    /** `seconds`: the instant, which decides the pose. `dt`: how much of a crossfade to play, 0 for a cut. `wind` from 0 to 1. `rest`: absent when she flies. `played`: in place of both. `bump`: seconds since she met the edge of the map. */
    update(seconds, dt, roll, wind, rest, played, bump = Infinity) {
      const next = played?.name ?? (rest ? RESTING[rest] : inFlight(pose, roll, dt)), riding = !played && wardrobe.anchors.underfoot.children.length > 0;
      if (next !== pose || riding !== board || !dt) { pose = next; board = riding; rig.fade(dt ? POSES[pose].fade : 0); }
      const body = POSES[pose].at(calm && pose === 'coffee' ? 0 : played && POSES[pose].once ? played.at : seconds, { speed: 0.45, wind, roll, info, board, look: played?.look });
      if (bump < BUMP) for (const side of ['antennaL', 'antennaR'] as const) { const [x = 0, y = 0, z = 0] = body[side] ?? []; body[side] = [x - 0.9 * Math.sin(Math.PI * bump / BUMP), y, z]; } // an additive pose: flat against the pane
      rig.apply(body, dt);
      beatWings(wings, seconds, rig.now, wardrobe.room);
      const long = played?.long ?? 1, across = SCALE / Math.sqrt(long);
      group.scale.set(across, across, SCALE * long); // squash and stretch: she keeps her volume
      wardrobe.anchors.underfoot.visible = !rest && !played; // she sits, sleeps, waits and acts without her board
      const { handL, handR } = wardrobe.anchors, held: Object3D[] = [handL, handR];
      handL.visible = !played && pose !== 'coffee' && pose !== 'sleep'; // the table of the terrace is on that side
      if (cup) { handR.visible = !played && pose !== 'coffee'; cup.visible = pose === 'coffee'; held.push(cup); }
      for (const object of held) if (object === handR && handR.children[0]?.userData.glove) handR.quaternion.copy(along);
      else if (object.visible) object.quaternion.copy(object.parent!.getWorldQuaternion(level).invert()).multiply(group.getWorldQuaternion(level)); // level, whatever her arm does
    },
    dispose() {
      wardrobe.dispose();
      for (const mesh of meshes) {
        mesh.geometry.dispose();
        const material = mesh.material as Material & { map?: { dispose(): void } | null };
        material.map?.dispose(); material.dispose();
        if (mesh instanceof SkinnedMesh) mesh.skeleton.dispose();
      }
    },
  };
}
