// Free flight, without any drawing: E9's pilot. x east, z south, centred on the plateau; y is the altitude, in metres.
import { gridConvergence } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { clamp } from '../build/ground.ts';
import type { Pose } from '../camera.ts';

export type Spot = { x: number; y: number; z: number };
/** yaw 0 looks south and grows to her left; turn in radians per second, pace in m/s; back: she is turning round by herself. bump: seconds since she met the edge, Infinity otherwise. */
export type PilotState = Spot & { yaw: number; pitch: number; turn: number; pace: number; back: boolean; bump: number };
/** Three kinds of order drive the same bee: a rate, -1 to 1, to her right and up; a wanted direction, in radians; a place to go to. */
export type Order = { turn: number; climb: number } | { yaw: number; pitch: number } | { goal: Spot | null };
/**
 * `floor` is the altitude of the ground, a roof or a crown. It is asked up to 9 m past the edge by the pilot, 260 m along a finger's ray.
 * A number that is not finite means « not known yet »: she keeps her altitude over it, and a finger points neither at it nor through it.
 * `w` and `d` the plateau from west to east and from north to south; `speed` in m/s.
 * `margin`: metres, MARGIN when left out; given, she bumps into the edge as into a pane, and under 9 she does before she has turned. `ceiling`: metres above the ground, CEILING when left out.
 */
export type Below = { floor(x: number, z: number): number; w: number; d: number; speed: number; margin?: number; ceiling?: number };

/** Metres: U-turn before the edge of the plateau, above the ground, over whatever is below. */
export const MARGIN = 30, CEILING = 70, CLEAR = 1.3;
/** Seconds that she goes back, a little, from the edge she met, and m/s. */
export const BUMP = 0.4;
const RECOIL = -2;

const ease = (rate: number, dt: number) => 1 - Math.exp(-rate * dt), wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export const createPilot = (x: number, y: number, z: number, yaw: number): PilotState => ({ x, y, z, yaw, pitch: 0, turn: 0, pace: 0, back: false, bump: Infinity });

/** Her next state, `dt` seconds later. */
export function pilot(before: PilotState, order: Order, dt: number, { floor, w, d, speed, margin: pane, ceiling = CEILING }: Below): PilotState {
  const s = { ...before }, margin = pane ?? MARGIN; // a place with a margin of its own ends in a pane; over the plateau she slides along the edge
  let turn = 0, climb = 0, pace = speed;
  if ('goal' in order) {
    const g = order.goal ?? s, dx = g.x - s.x, dz = g.z - s.z, flat = Math.hypot(dx, dz), dist = Math.hypot(flat, g.y - s.y);
    if (dist < 0.6) pace = 0;
    else {
      const off = flat > 0.5 ? wrap(Math.atan2(dx, dz) - s.yaw) : 0;
      turn = clamp(off * 3, -2.4, 2.4);
      climb = Math.atan2(g.y - s.y, flat);
      pace = Math.min(speed, dist * 1.4) * Math.max(0.12, Math.cos(off));
    }
  } else if ('yaw' in order) {
    turn = clamp(wrap(order.yaw - s.yaw) * 6, -3, 3);
    climb = order.pitch;
  } else {
    turn = -1.7 * order.turn;
    climb = 0.9 * order.climb;
  }

  // At the edge she turns round by herself. A place to go to is never that near it, and ends a U-turn begun under another scheme.
  const home = wrap(Math.atan2(-s.x, -s.z) - s.yaw), outside = Math.abs(s.x) > w / 2 - margin || Math.abs(s.z) > d / 2 - margin;
  s.back = !('goal' in order) && (s.back ? Math.abs(home) > 0.3 : outside && Math.abs(home) > 1);
  if (s.back) turn = clamp(home * 3, -2.4, 2.4);
  if (s.bump < BUMP) pace = RECOIL; else if (s.back && s.bump < 3) pace *= Math.max(0, Math.cos(home)); // back a little, then round on the spot, or she would meet it again

  s.turn += (turn - s.turn) * ease(8, dt);
  s.yaw = wrap(s.yaw + s.turn * dt);
  s.pitch += (climb - s.pitch) * ease(5, dt);
  s.pace += (pace - s.pace) * ease(3, dt);
  const flat = Math.cos(s.pitch) * s.pace * dt, sin = Math.sin(s.yaw), cos = Math.cos(s.yaw);
  const x = s.x + sin * flat, z = s.z + cos * flat;
  s.x = clamp(x, 5 - w / 2, w / 2 - 5);
  s.z = clamp(z, 5 - d / 2, d / 2 - 5);
  s.bump += dt;
  if (pane !== undefined && (x !== s.x || z !== s.z) && s.bump > 1) { s.bump = 0; s.pace = RECOIL; s.back = !('goal' in order); } // as a bee against a window: she turns round, however slanting her way
  const ground = floor(s.x, s.z);
  if (!Number.isFinite(ground)) return s;
  s.y += Math.sin(s.pitch) * s.pace * dt;

  // She climbs over what stands ahead: looking 14 m in front leaves time to rise. No wall ever stops her.
  let low = ground + CLEAR;
  if (s.pace > 1) for (const k of [4, 9, 14]) {
    const ahead = floor(s.x + sin * k, s.z + cos * k);
    if (Number.isFinite(ahead)) low = Math.max(low, ahead + CLEAR);
  }
  if (s.y < low) s.y += (low - s.y) * ease(Math.max(3, s.pace / 3), dt);
  s.y = clamp(s.y, ground + 0.4, ground + ceiling);
  return s;
}

/** Degrees clockwise from the north of the Lambert-93 grid, which is not true north: `poseOf` adds the difference. */
export const headingOf = (yaw: number): number => (540 - (yaw * 180) / Math.PI) % 360;

/** Her place on the map, as the engine's camera and models read it. */
export function poseOf(s: PilotState, plateau: Plateau): Pose {
  const x = plateau.x + s.x, y = plateau.y - s.z;
  return { x, y, z: s.y, heading: (headingOf(s.yaw) + gridConvergence(x, y) + 360) % 360, pitch: s.pitch, bank: clamp(s.turn * 0.4, -0.8, 0.8) };
}
