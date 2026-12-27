// The camera behind the bee, and the floating origin every world position is counted from.
import { Euler, Quaternion, Vector3, type PerspectiveCamera } from 'three';
import { gridConvergence, pointAt, type Line } from '../../commun/line.ts';

/** Lambert-93 metres, altitude, heading in degrees from true north, pitch (nose up) and bank (to her left) in radians. */
export type Pose = { x: number; y: number; z: number; heading: number; pitch: number; bank: number };

/** Lambert-93 point where the world has its zero. World axes: x east, z south, y altitude, in metres. */
export const origin = { x: 0, y: 0 };
const LATTICE = 30_000; // metres: the origin moves when the bee is about 20 km away
/**
 * Moves the floating origin near a place, so that a graphics card's 32-bit numbers stay under a millimetre or two.
 * It always falls on the same lattice: the picture of a moment does not depend on where the bee came from.
 * Every pattern drawn from world positions repeats over a divisor of 30 km, so nothing jumps.
 */
export function rebase(x: number, y: number): boolean {
  const ox = Math.round(x / LATTICE) * LATTICE, oy = Math.round(y / LATTICE) * LATTICE, moved = ox !== origin.x || oy !== origin.y;
  Object.assign(origin, { x: ox, y: oy });
  return moved;
}

const BACK = 5.2; // metres
/** Where the view stands, in radians to her side and above her, and how fast it turns with her, per second. */
export type Stand = { side: number; tilt: number; rate: number };
/** Along the line: a little to the side. In the free flight: straight behind her, and quicker, or a phone held upright would not show where she goes (E9). */
export const ALONG: Stand = { side: 0.5, tilt: 0.27, rate: 2.2 }, FREELY: Stand = { side: 0, tilt: 0.25, rate: 4 };
const euler = new Euler(), wanted = new Quaternion(), offset = new Vector3(), target = new Vector3(), up = new Vector3();

/** Turns the heading of a pose, given from true north, into an angle around the world's y axis. 0 looks north, towards -z. */
export const yawOf = ({ x, y, heading }: Pose): number => ((gridConvergence(x, y) - heading) * Math.PI) / 180;

/**
 * Eases the view towards the pose; `dt` in seconds. A `dt` of 0 is a cut: the view is there at once.
 * `over`: metres that the view must rise to stay above what stands under it, from the place it takes.
 */
export function follow(camera: PerspectiveCamera, pose: Pose, dt: number, { side, tilt, rate } = ALONG, over: (place: Vector3) => number = () => 0): void {
  // The view takes the heading fully, the pitch and the bank only partly.
  wanted.setFromEuler(euler.set(pose.pitch * 0.35, yawOf(pose), pose.bank * 0.3, 'YXZ'));
  const view: Quaternion = (camera.userData.view ??= wanted.clone());
  if (dt) view.slerp(wanted, 1 - Math.exp(-dt * rate)); else view.copy(wanted);
  const bee = target.set(pose.x - origin.x, pose.z, origin.y - pose.y);
  camera.position.copy(bee).add(offset.set(Math.sin(side) * Math.cos(tilt), Math.sin(tilt), Math.cos(side) * Math.cos(tilt)).multiplyScalar(BACK).applyQuaternion(view));
  const raised: number = camera.userData.raised ?? 0, needed = Math.max(0, over(camera.position));
  camera.position.y += camera.userData.raised = dt ? raised + (needed - raised) * (1 - Math.exp(-dt * 6)) : needed; // a tree that comes under the view does not make it jump
  camera.up.copy(up.set(0, 1, 0).applyQuaternion(view));
  camera.lookAt(bee.add(offset.set(0, 0.5, -0.7).applyQuaternion(view)));
}

const rad = Math.PI / 180;
// Degrees across, choix de l'agent: what a 16:10 desktop shows. A phone on its side would see more, and go over the budget. 180 takes the bound away.
const WIDEST = 68.4;
/** A narrow screen held upright needs a wider angle. */
export function frame(camera: PerspectiveCamera, width: number, height: number): void {
  camera.aspect = width / height;
  camera.fov = Math.min(width < height ? 60 : 46, 2 * Math.atan(Math.tan(WIDEST * rad / 2) * height / width) / rad);
  camera.updateProjectionMatrix();
}

/** `REACH`: metres of line read behind her and ahead of her. `BANK`: radians of bank for a radian of turn between the two. */
export const REACH = 20, BANK = 2.6;
/** Her pose at `s` metres on a line: nose along the slope, bank into the turn. */
export function poseAt(line: Line, s: number): Pose {
  const { x, y, z, heading } = pointAt(line, s), behind = pointAt(line, s - REACH), ahead = pointAt(line, s + REACH);
  const turn = ((ahead.heading - behind.heading + 540) % 360) - 180;
  return { x, y, z, heading, pitch: Math.atan2(ahead.z - behind.z, ahead.s - behind.s || 1), bank: Math.min(0.8, Math.max(-0.8, -turn * rad * BANK)) };
}
