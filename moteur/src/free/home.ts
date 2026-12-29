// The way back to where she took off: what the arrow says, and when she is home. Pure.
import type { PilotState, Spot } from './pilot.ts';

const SHOWS = 25, HIDES = 20, AWAY = 12, NEAR = 6; // metres
const flatTo = (s: Spot, home: Spot) => Math.hypot(home.x - s.x, home.z - s.z);

/** `angle`: radians clockwise from straight ahead, for an arrow whose top is ahead. `metres`: in a straight line, by 5 up to 100, then by 10. `higher`: metres from her up to it. Null when she is near enough to see it; `shown`: whether the arrow was there a picture ago. */
export function wayHome(s: PilotState, home: Spot, shown: boolean): { angle: number; metres: number; higher: number } | null {
  const away = Math.hypot(flatTo(s, home), home.y - s.y), by = away > 100 ? 10 : 5, off = s.yaw - Math.atan2(home.x - s.x, home.z - s.z);
  return away < (shown ? HIDES : SHOWS) ? null : { angle: Math.atan2(Math.sin(off), Math.cos(off)), metres: Math.round(away / by) * by, higher: Math.round(home.y - s.y) };
}

/** Far enough from home for the next pass to be a return. */
export const leftHome = (s: Spot, home: Spot): boolean => flatTo(s, home) > AWAY;
/** `roof`: the least altitude that the map of heights lets her have over home, a whole tower being held at its top: she may come from there or from the side. */
export const isHome = (s: Spot, home: Spot, roof: number): boolean => flatTo(s, home) < NEAR && s.y > home.y - NEAR && s.y < Math.max(home.y, roof) + NEAR;
