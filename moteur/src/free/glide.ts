// How she leaves her place and comes back to it: one curve each time, that no height bends, since the map of heights holds a whole tower at its top. Pure.
import type { PilotState, Spot } from './pilot.ts';

export const RISES = 1.4, LANDS = 1.2; // seconds
const HOP = 1.5, OVER = 2.5, NEAR = 2; // metres: straight up before she goes; then, on her way back, how high and how far out she comes in, above the parapet of a tower
const smooth = (t: number) => t * t * (3 - 2 * t);
/** A quadratic Bézier curve. */
const along = (a: Spot, by: Spot, b: Spot, t: number): Spot => { const [p, q, r] = [(1 - t) ** 2, 2 * t * (1 - t), t * t], mix = (axis: keyof Spot) => p * a[axis] + q * by[axis] + r * b[axis]; return { x: mix('x'), y: mix('y'), z: mix('z') }; };

/** `seconds` after she left `home` for `off`. */
export const rising = (home: Spot, off: Spot, seconds: number): Spot => along(home, { ...home, y: home.y + HOP }, off, smooth(Math.min(1, seconds / RISES)));
const OUT_INN = 11; // metres before the chair: from there, even zoomed out to 9 m, the view behind her is past the eaves
/** Where she is in the air at once as she leaves an inn: under its roof no view can follow her out, since it would cross the chalet behind her. */
export function before(home: Spot, off: Spot): Spot {
  const k = OUT_INN / (Math.hypot(off.x - home.x, off.z - home.z) || 1);
  return { x: home.x + (off.x - home.x) * k, y: off.y, z: home.z + (off.z - home.z) * k };
}
/** `seconds` after she turned in, from `s`: she comes in from the side of `off`. At an inn, a cubic whose two middle points are `off`, before the chair: she ends level, under the eaves. */
export function landing(s: Spot, home: Spot, off: Spot, seconds: number, inn = false): Spot {
  if (inn) {
    const t = smooth(Math.min(1, seconds / lasting(s, home, true))), m = 1 - t, mix = (axis: keyof Spot) => m ** 3 * s[axis] + 3 * m * t * off[axis] + t ** 3 * home[axis];
    return { x: mix('x'), y: mix('y'), z: mix('z') };
  }
  const flat = Math.hypot(off.x - home.x, off.z - home.z) || 1;
  return along(s, { x: home.x + (off.x - home.x) / flat * NEAR, y: home.y + OVER, z: home.z + (off.z - home.z) / flat * NEAR }, home, smooth(Math.min(1, seconds / LANDS)));
}
/** Seconds of her landing: at an inn she may come from further than a tower lets her, so up to 2. */
export const lasting = (s: Spot, home: Spot, inn: boolean): number => (inn ? Math.min(2, Math.max(LANDS, Math.hypot(s.x - home.x, s.y - home.y, s.z - home.z) / 5)) : LANDS);
/**
 * Her whole state while she lands, `seconds` after `from`. `end`: how she stands on the ledge of a tower. At an inn her nose stays on the chair instead, or the view
 * behind her would go into the chalet as she turns round. Her bank goes out smoothly, and an edge she had met is forgotten.
 */
export function landed(from: PilotState, home: Spot, off: Spot, end: number, seconds: number, inn: boolean): PilotState {
  const k = Math.min(1, seconds / lasting(from, home, inn)), to = inn ? Math.atan2(home.x - off.x, home.z - off.z) : end, turn = Math.atan2(Math.sin(to - from.yaw), Math.cos(to - from.yaw));
  return { ...from, ...landing(from, home, off, seconds, inn), yaw: from.yaw + turn * k * k * (3 - 2 * k), pitch: from.pitch * (1 - k), turn: from.turn * (1 - k), pace: 0, back: false, bump: Infinity };
}
