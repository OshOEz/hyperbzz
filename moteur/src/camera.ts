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

export const BACK = 5.2; // metres
/**
 * Metres, how far a zoom may take the view (choix de l'agent). Nearest: she stands 1.5 m tall and fills half the height of the screen, which depends on the screen; on the lowest ones she
 * does from the usual place already. Farthest: the line passes 5.5 m over all that lies within 10 m of it, so at 9 m the view of her flight is still clear; for that of her rest see `RESTING_LOW`.
 * The budget of the pictures is counted from both ends, every 20 m and every 10 degrees: outils/budget.mjs, outils/budget-tour.mjs.
 */
const nearest = (camera: PerspectiveCamera): number => Math.min(BACK, 1.5 / Math.tan(camera.fov * Math.PI / 360));
export const FARTHEST = 9;
export const LIFT = 0.2; // of the height of an upright screen: how far up the picture goes while she rests, for the paper that covers its lower half
/** Where the view stands, in radians to her side and above her, and how fast it turns with her, per second. */
export type Stand = { side: number; tilt: number; rate: number };
/** Along the line: a little to the side. In the free flight: straight behind her, and quicker, or a phone held upright would not show where she goes (E9). */
export const ALONG: Stand = { side: 0.5, tilt: 0.27, rate: 2.2 }, FREELY: Stand = { side: 0, tilt: 0.25, rate: 4 };
const UP = new Vector3(0, 1, 0), euler = new Euler(), wanted = new Quaternion(), offset = new Vector3(), target = new Vector3(), up = new Vector3();

/** Turns the heading of a pose, given from true north, into an angle around the world's y axis. 0 looks north, towards -z. */
export const yawOf = ({ x, y, heading }: Pose): number => ((gridConvergence(x, y) - heading) * Math.PI) / 180;

/** How far the view leaves its stand, in radians: `turn` around her, positive to her right, which looks to her left, and `tilt` upwards. */
export type Aim = { turn: number; tilt: number };
const STRAIGHT: Aim = { turn: 0, tilt: 0 };
const ASIDE = 0.14, UNDER = 0.25, FURTHEST = 2.2, STEEPEST = 1; // radians: what lies by the road shows beside her and not behind her; past these two the view follows no more
/** From the stand along the line, the view that shows a place of the map with her, on a phone held upright. */
export function aimAt(pose: Pose, { x, y, z }: { x: number; y: number; z: number }): Aim {
  const angle = Math.atan2(pose.x - x, y - pose.y) - yawOf(pose), left = Math.atan2(Math.sin(angle), Math.cos(angle)); // from her heading, positive to her left
  const down = Math.atan2(pose.z - z, Math.hypot(x - pose.x, y - pose.y)), within = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
  return { turn: within(left - Math.sign(left) * ASIDE, -FURTHEST, FURTHEST) - ALONG.side, tilt: within(down - UNDER, ALONG.tilt, STEEPEST) - ALONG.tilt };
}

// Radians above her, and radians for a pixel of the drag: those of the first trials (E1). In flight the view touches nothing: the line passes 5.5 m over the highest thing within 10 m of it, and the view is
// 9 m from her at most. At rest she is outside, 7.5 m beside the line and 3.2 m lower: the view goes less low there, and no station stands where it would touch something, see scene/blocked.ts.
export const RESTING_LOW = -0.1;
const LOWEST = -0.25, HIGHEST = 1.5, SLIDE = { turn: 0.0065, tilt: 0.005 };
/** The view that the player turns around her with a drag. It stays as he left it until it is centred, or until something new has to be seen. `calm`: he asked for less motion, so it comes back at once. */
export function createOrbit(camera: PerspectiveCamera, calm: boolean) {
  let held: Aim | undefined, back: number | undefined, shown: string | undefined;
  const centre = (cut = calm, softly = false): void => { if (softly) camera.userData.pace = 0; if (held && cut) delete camera.userData.aim; if (back && cut) delete camera.userData.back; held = back = undefined; };
  return {
    /** Undefined as long as he has not moved the view, for `follow`. */
    get aim(): Aim | undefined { return held; },
    /** `dx` and `dy` in pixels: the landscape goes with the finger, from the view as it is now. `low`: radians above her, no lower than that here. `turns`: radians, how far the view may go around her to both sides; all around without it. */
    drag(dx: number, dy: number, low = LOWEST, turns?: [left: number, right: number]): void {
      const at: Aim = (camera.userData.aim ??= { ...STRAIGHT }), turn = at.turn + dx * SLIDE.turn, tilt = at.tilt + dy * SLIDE.tilt;
      at.turn = turns ? Math.min(turns[1], Math.max(turns[0], turn)) : Math.atan2(Math.sin(turn), Math.cos(turn)); // the way back never goes twice around her
      at.tilt = Math.min(HIGHEST - ALONG.tilt, Math.max(low - ALONG.tilt, tilt));
      held = { ...at };
    },
    /** Metres from her, undefined as long as he has not zoomed. Apart from the aim: a view that is only nearer still turns by itself towards what waits by the road. */
    get back(): number | undefined { return back && Math.max(nearest(camera), back); },
    get moved(): boolean { return !!(held || back); },
    /** `by`: what multiplies the distance as it is now. `floor`: metres, no nearer than that here. `most`: no further. */
    zoom(by: number, floor = 0, most = FARTHEST): void {
      const now: number = camera.userData.back ?? BACK, next = Math.min(most, Math.max(nearest(camera), floor, now * by));
      if (next !== now) back = camera.userData.back = next; // or there would be a way back from nothing
    },
    /** `softly`: he pressed nothing, so the view starts slowly. */
    centre,
    /** At each picture, what the view has to show now, if anything: his view gives way when it changes, once, and he may turn it again. */
    shows(what?: string): void { if (what && what !== shown) centre(); shown = what; },
  };
}

/**
 * Eases the view towards the pose; `dt` in seconds. A `dt` of 0 is a cut: the view is there at once.
 * `over`: metres that the view must rise to stay above what stands under it, from the place it takes. `back`: metres from her.
 */
export function follow(camera: PerspectiveCamera, pose: Pose, dt: number, { side, tilt, rate } = ALONG, over: (place: Vector3) => number = () => 0, aim = STRAIGHT, back = BACK): void {
  // The view takes the heading fully, the pitch and the bank only partly.
  wanted.setFromEuler(euler.set(pose.pitch * 0.35, yawOf(pose), pose.bank * 0.3, 'YXZ'));
  const view: Quaternion = (camera.userData.view ??= wanted.clone());
  if (dt) view.slerp(wanted, 1 - Math.exp(-dt * rate)); else view.copy(wanted);
  const at: Aim = (camera.userData.aim ??= { ...aim }), pace: number = camera.userData.pace = Math.min(2, (camera.userData.pace ?? 2) + dt), k = dt ? 1 - Math.exp(-dt * pace) : 1; // from a pace of 0 it starts as gently as it ends
  at.turn += (aim.turn - at.turn) * k; at.tilt += (aim.tilt - at.tilt) * k;
  const far: number = camera.userData.back = (camera.userData.back ??= back) + (back - camera.userData.back) * k;
  const around = side + at.turn, above = tilt + at.tilt, bee = target.set(pose.x - origin.x, pose.z, origin.y - pose.y);
  camera.position.copy(bee).add(offset.set(Math.sin(around) * Math.cos(above), Math.sin(above), Math.cos(around) * Math.cos(above)).multiplyScalar(far).applyQuaternion(view));
  const raised: number = camera.userData.raised ?? 0, needed = Math.max(0, over(camera.position));
  camera.position.y += camera.userData.raised = dt ? raised + (needed - raised) * (1 - Math.exp(-dt * 6)) : needed; // a tree that comes under the view does not make it jump
  camera.up.copy(up.copy(UP).applyQuaternion(view));
  camera.lookAt(bee.add(offset.set(0, 0.5, -0.7).multiplyScalar(far / BACK).applyAxisAngle(UP, at.turn).applyQuaternion(view))); // she stays at the same place in the picture, from near and from afar
}

/** Her nose is counted from another way, `by` radians to her left of the one before: the view stays where it is, and what it has left to ease goes on. `turn`: of the aim to come, reached by the shorter side. */
export function carry(camera: PerspectiveCamera, by: number, turn: number): void {
  const { view, aim } = camera.userData as { view?: Quaternion; aim?: Aim };
  view?.multiply(wanted.setFromAxisAngle(UP, by)); // around her own axis: on a slope the view leans, and must not lean another way
  if (aim) { const off = aim.turn - by - turn; aim.turn = turn + Math.atan2(Math.sin(off), Math.cos(off)); }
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
