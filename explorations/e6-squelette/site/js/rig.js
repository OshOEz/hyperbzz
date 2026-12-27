// Drives any upright skeleton through named roles. Poses never see bone names nor rest orientations.
import { Quaternion, Vector3, Euler, Group } from 'three';

const twoSides = (roles) => Object.fromEntries(Object.entries(roles).flatMap(([role, bone]) => [['L', 'Left'], ['R', 'Right']].map(([s, side]) => [role + s, [bone.replace('*', side)]])));
/** Role -> bones. A role held by several bones shares its rotation between them. GLTFLoader drops the ":" of Mixamo names. */
export const MAPS = {
  meshy: {
    pelvis: ['mixamorigHips'], torso: ['mixamorigSpine', 'mixamorigSpine1', 'mixamorigSpine2'], head: ['mixamorigNeck', 'mixamorigHead'],
    ...twoSides({ upperArm: 'mixamorig*Arm', foreArm: 'mixamorig*ForeArm', thigh: 'mixamorig*UpLeg', shin: 'mixamorig*Leg', foot: 'mixamorig*Foot' }),
  },
  maison: Object.fromEntries(['pelvis', 'torso', 'head', 'abdomen', 'upperArmL', 'foreArmL', 'upperArmR', 'foreArmR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR', 'antennaL', 'antennaR'].map((r) => [r, [r]])),
};
/** Limbs are posed by directions: segment i points from joint i to joint i + 1. */
const LIMBS = {
  armL: ['upperArmL', 'foreArmL'], armR: ['upperArmR', 'foreArmR'],
  legL: ['thighL', 'shinL', 'footL'], legR: ['thighR', 'shinR', 'footR'], tail: ['abdomen'],
};
const FREE = ['pelvis', 'torso', 'head', 'abdomen', 'antennaL', 'antennaR'];

const IDENTITY = new Quaternion(), euler = new Euler(), q = new Quaternion();

/** Shortens a turn to `most` radians, around the same axis. */
const clampAngle = (turn, most) => { const angle = turn.angleTo(IDENTITY); return angle > most ? turn.slerp(IDENTITY, 1 - most / angle) : turn; };

export class Rig {
  /** `model` must be in its rest pose; `info` is the JSON written by squeletter.mjs. */
  constructor(model, info, map) {
    this.model = model; this.info = info;
    this.tilt = new Group(); this.object = new Group(); // object: height, tilt: whole-body rotation around the pelvis
    const [, py, pz] = info.joints.pelvis;
    this.pelvisHeight = py;
    this.scale = info.scale ?? 1; this.object.scale.setScalar(this.scale);
    this.tilt.position.set(0, py, 0); model.position.set(0, -py, -pz);
    this.object.add(this.tilt); this.tilt.add(model);

    model.updateWorldMatrix(true, true);
    const base = model.getWorldQuaternion(new Quaternion()).invert();
    this.roles = {};
    for (const [role, names] of Object.entries({ ...map, ...Object.fromEntries(Object.keys(info.follow ?? {}).map((r) => [r, [r]])) })) {
      const bones = names.map((name) => model.getObjectByName(name));
      if (bones.includes(undefined)) throw new Error(`os introuvable : ${names[bones.indexOf(undefined)]}`);
      this.roles[role] = bones.map((bone) => ({ bone, rest: bone.quaternion.clone(), parent: base.clone().multiply(bone.parent.getWorldQuaternion(new Quaternion())) }));
    }
    const { joints, ends } = info;
    this.segments = {};
    for (const chain of Object.values(LIMBS)) chain.forEach((role, i) => {
      if (!joints[role]) return;
      this.segments[role] = new Vector3(...(chain[i + 1] ? joints[chain[i + 1]] : ends[role])).sub(new Vector3(...joints[role]));
    });
    this.now = this.emptyState(); this.from = this.emptyState(); this.k = 1; this.duration = 1;
  }

  emptyState() {
    return { height: 0, tilt: new Quaternion(), flap: 0, fold: 0, turns: Object.fromEntries(Object.keys(this.roles).map((r) => [r, new Quaternion()])) };
  }

  bone(role) { return this.roles[role]?.at(-1).bone; }

  /** Starts a crossfade from whatever is on screen now, even in the middle of another crossfade. */
  fade(seconds) {
    const { from, now } = this;
    Object.assign(from, { height: now.height, flap: now.flap, fold: now.fold });
    from.tilt.copy(now.tilt);
    for (const role in now.turns) from.turns[role].copy(now.turns[role]);
    this.k = 0; this.duration = seconds;
  }

  apply(pose, delta) {
    const target = this.solve(pose), { now, from } = this;
    this.k = this.duration > 0 ? Math.min(1, this.k + delta / this.duration) : 1;
    const k = this.k * this.k * (3 - 2 * this.k), mix = (a, b) => a + (b - a) * k;
    now.height = mix(from.height, target.height); now.flap = mix(from.flap, target.flap); now.fold = mix(from.fold, target.fold);
    now.tilt.slerpQuaternions(from.tilt, target.tilt, k);
    this.object.position.y = now.height * this.scale;
    this.tilt.quaternion.copy(now.tilt);
    for (const [role, bones] of Object.entries(this.roles)) {
      const turn = now.turns[role].slerpQuaternions(from.turns[role], target.turns[role], k);
      for (const { bone, rest, parent } of bones) {
        q.slerpQuaternions(IDENTITY, turn, 1 / bones.length); // the turn is given in the model's axes: bring it into the parent bone's
        bone.quaternion.copy(parent).invert().multiply(q).multiply(parent).multiply(rest);
      }
    }
  }

  solve(pose) {
    const out = this.emptyState();
    out.flap = pose.flap ?? 1; out.fold = pose.fold ?? 0; out.height = pose.height ?? 0;
    if (pose.tilt) out.tilt.copy(pose.tilt);
    for (const role of FREE) if (pose[role] && out.turns[role]) out.turns[role].setFromEuler(euler.set(...pose[role]));
    for (const [limb, chain] of Object.entries(LIMBS)) {
      const total = new Quaternion(), before = new Quaternion();
      chain.forEach((role, i) => {
        if (!pose[limb]?.[i] || !out.turns[role]) return; // Meshy's skeleton has no abdomen bone
        // Shortest turn from where the parent segment has carried this one: the joint bends like a hinge, without twisting.
        const carried = this.segments[role].clone().normalize().applyQuaternion(before);
        total.setFromUnitVectors(carried, new Vector3(...pose[limb][i]).normalize()).multiply(before);
        const turn = out.turns[role].copy(before).invert().multiply(total), most = this.info.limits?.[role];
        // A hinge between rigid parts opens a hole past its stop: `limits` holds the forward turn (toes down), in radians.
        if (most !== undefined && turn.x * turn.w > 0) { clampAngle(turn, most); total.copy(before).multiply(turn); }
        before.copy(total);
      });
    }
    // A plate takes a share of the turn of the limb it covers, around its own hinge.
    for (const [role, { bone, share, most }] of Object.entries(this.info.follow ?? {})) clampAngle(out.turns[role].slerpQuaternions(IDENTITY, out.turns[bone], share), most);
    if (pose.standing) { // keep the ankles at their rest height while the knees bend
      const [thigh, shin] = ['thighL', 'shinL'].map((role, i) => this.segments[role].y - this.segments[role].length() * new Vector3(...pose.legL[i]).normalize().y);
      out.height += thigh + shin;
    }
    return out;
  }
}
