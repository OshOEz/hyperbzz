// How she leaves her place and comes back to it: one curve each time, that no height bends, since the map of heights holds a whole tower at its top. Pure.
import type { Spot } from './pilot.ts';

export const RISES = 1.4, LANDS = 1.2; // seconds
const HOP = 1.5, OVER = 2.5, NEAR = 2; // metres: straight up before she goes; then, on her way back, how high and how far out she comes in, above the parapet of a tower
const smooth = (t: number) => t * t * (3 - 2 * t);
/** A quadratic Bézier curve. */
const along = (a: Spot, by: Spot, b: Spot, t: number): Spot => { const [p, q, r] = [(1 - t) ** 2, 2 * t * (1 - t), t * t], mix = (axis: keyof Spot) => p * a[axis] + q * by[axis] + r * b[axis]; return { x: mix('x'), y: mix('y'), z: mix('z') }; };

/** `seconds` after she left `home` for `off`. */
export const rising = (home: Spot, off: Spot, seconds: number): Spot => along(home, { ...home, y: home.y + HOP }, off, smooth(Math.min(1, seconds / RISES)));
/** `seconds` after she turned in, from `s`: she comes in from the side of `off`. */
export function landing(s: Spot, home: Spot, off: Spot, seconds: number): Spot {
  const flat = Math.hypot(off.x - home.x, off.z - home.z) || 1;
  return along(s, { x: home.x + (off.x - home.x) / flat * NEAR, y: home.y + OVER, z: home.z + (off.z - home.z) / flat * NEAR }, home, smooth(Math.min(1, seconds / LANDS)));
}
