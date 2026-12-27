// Drives the house skeleton through named roles. Poses never see bone names nor rest orientations.
import { Euler, Group, Quaternion, Vector3, type Object3D } from 'three';

const SIDES = ['upperArm', 'foreArm', 'thigh', 'shin', 'foot', 'antenna'] as const;
export type Role = 'pelvis' | 'torso' | 'head' | 'abdomen' | `${(typeof SIDES)[number]}${'L' | 'R'}`;
const ROLES: Role[] = ['pelvis', 'torso', 'head', 'abdomen', ...SIDES.flatMap(s => [`${s}L`, `${s}R`] as Role[])]; // the 16 bones
export type Triple = [x: number, y: number, z: number];
/** Limbs are posed by directions: segment i points from joint i to joint i + 1. */
const LIMBS = {
  armL: ['upperArmL', 'foreArmL'], armR: ['upperArmR', 'foreArmR'],
  legL: ['thighL', 'shinL', 'footL'], legR: ['thighR', 'shinR', 'footR'], tail: ['abdomen'],
} satisfies Record<string, Role[]>;
type Limb = keyof typeof LIMBS;
const FREE = ['pelvis', 'torso', 'head', 'abdomen', 'antennaL', 'antennaR'] as const;

/** The JSON file that comes with a model: its joints in the rest pose, and where things hang. */
export type RigInfo = { joints: Record<Role, Triple>; ends: Partial<Record<Role, Triple>>; anchors: Record<string, { bone: string; position: Triple }> };
/** Free roles take [x, y, z] angles in radians; limbs take one direction per segment. */
export type BodyPose = { height?: number; tilt?: Quaternion; flap?: number; fold?: number; standing?: boolean } & Partial<Record<(typeof FREE)[number], Triple>> & Partial<Record<Limb, Triple[]>>;

type State = { height: number; tilt: Quaternion; flap: number; fold: number; turns: Record<Role, Quaternion> };
const emptyState = (): State => ({ height: 0, tilt: new Quaternion(), flap: 0, fold: 0, turns: Object.fromEntries(ROLES.map(r => [r, new Quaternion()])) as Record<Role, Quaternion> });
const euler = new Euler();

export class Rig {
  readonly model: Object3D; readonly info: RigInfo; readonly object = new Group(); readonly now = emptyState();
  private readonly tilt = new Group(); // whole-body rotation around the pelvis; `object` holds the height
  private readonly bones: Record<Role, { bone: Object3D; rest: Quaternion; parent: Quaternion }>;
  private readonly segments: Partial<Record<Role, Vector3>> = {};
  private readonly from = emptyState(); private k = 1; private duration = 1;

  /** `model` must be in its rest pose. */
  constructor(model: Object3D, info: RigInfo) {
    this.model = model; this.info = info;
    const { joints, ends } = info, [, py, pz] = joints.pelvis;
    this.tilt.position.set(0, py, 0); model.position.set(0, -py, -pz);
    this.object.add(this.tilt); this.tilt.add(model);
    model.updateWorldMatrix(true, true);
    const base = model.getWorldQuaternion(new Quaternion()).invert();
    this.bones = Object.fromEntries(ROLES.map(role => {
      const bone = model.getObjectByName(role);
      if (!bone?.parent) throw new Error(`bone not found: ${role}`);
      return [role, { bone, rest: bone.quaternion.clone(), parent: base.clone().multiply(bone.parent.getWorldQuaternion(new Quaternion())) }];
    })) as Rig['bones'];
    for (const chain of Object.values(LIMBS) as Role[][]) chain.forEach((role, i) => {
      this.segments[role] = new Vector3(...(chain[i + 1] ? joints[chain[i + 1]] : ends[role]!)).sub(new Vector3(...joints[role]));
    });
  }

  bone(role: Role): Object3D { return this.bones[role].bone; }

  /** Starts a crossfade from whatever is on screen now, even in the middle of another crossfade. */
  fade(seconds: number): void {
    const { from, now } = this;
    Object.assign(from, { height: now.height, flap: now.flap, fold: now.fold });
    from.tilt.copy(now.tilt);
    for (const role of ROLES) from.turns[role].copy(now.turns[role]);
    this.k = 0; this.duration = seconds;
  }

  apply(pose: BodyPose, dt: number): void {
    const target = this.solve(pose), { now, from } = this;
    this.k = this.duration > 0 ? Math.min(1, this.k + dt / this.duration) : 1;
    const k = this.k * this.k * (3 - 2 * this.k), mix = (a: number, b: number) => a + (b - a) * k;
    now.height = mix(from.height, target.height); now.flap = mix(from.flap, target.flap); now.fold = mix(from.fold, target.fold);
    now.tilt.slerpQuaternions(from.tilt, target.tilt, k);
    this.object.position.y = now.height;
    this.tilt.quaternion.copy(now.tilt);
    for (const role of ROLES) {
      const { bone, rest, parent } = this.bones[role], turn = now.turns[role].slerpQuaternions(from.turns[role], target.turns[role], k);
      bone.quaternion.copy(parent).invert().multiply(turn).multiply(parent).multiply(rest); // the turn is given in the axes of the model: bring it into the parent bone's
    }
  }

  private solve(pose: BodyPose): State {
    const out = emptyState();
    out.flap = pose.flap ?? 1; out.fold = pose.fold ?? 0; out.height = pose.height ?? 0;
    if (pose.tilt) out.tilt.copy(pose.tilt);
    for (const role of FREE) { const angles = pose[role]; if (angles) out.turns[role].setFromEuler(euler.set(...angles)); }
    for (const limb of Object.keys(LIMBS) as Limb[]) {
      const total = new Quaternion(), before = new Quaternion();
      (LIMBS[limb] as Role[]).forEach((role, i) => {
        const way = pose[limb]?.[i];
        if (!way) return;
        // Shortest turn from where the parent segment has carried this one: the joint bends like a hinge, without twisting.
        const carried = this.segments[role]!.clone().normalize().applyQuaternion(before);
        total.setFromUnitVectors(carried, new Vector3(...way).normalize()).multiply(before);
        out.turns[role].copy(before).invert().multiply(total);
        before.copy(total);
      });
    }
    if (pose.standing) { // keep the ankles at their rest height while the knees bend
      const [thigh, shin] = (['thighL', 'shinL'] as const).map((role, i) => this.segments[role]!.y - this.segments[role]!.length() * new Vector3(...pose.legL![i]).normalize().y);
      out.height += thigh + shin;
    }
    return out;
  }
}
