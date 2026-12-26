// Free flight, without any drawing. Three kinds of order drive the same bee:
//   { turn, climb }  -1 to 1, a rate (stick)    { yaw, pitch }  a wanted direction (drag)    { goal: { x, y, z } | null }  a place (tap)
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v)), ease = (rate, dt) => 1 - Math.exp(-rate * dt);
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const MARGIN = 30, CEILING = 70, CLEAR = 1.3; // metres: U-turn before the edge of the tile, above the ground, over whatever is below

export const createPilot = (x, y, z, yaw) => ({ x, y, z, yaw, pitch: 0, turn: 0, pace: 0, back: false });

/** `floor(x, z)` is the height of the ground, a roof or a crown; `size` the tile, in metres; yaw 0 looks at +z, and grows to the bee's left. */
export function pilot(s, order, dt, { floor, w, d, speed }) {
  let turn = 0, climb = 0, pace = speed;
  if ('goal' in order) {
    const g = order.goal, dx = g ? g.x - s.x : 0, dz = g ? g.z - s.z : 0, flat = Math.hypot(dx, dz), dist = g ? Math.hypot(flat, g.y - s.y) : 0;
    if (dist < 0.6) pace = 0;
    else { const off = flat > 0.5 ? wrap(Math.atan2(dx, dz) - s.yaw) : 0; turn = clamp(off * 3, -2.4, 2.4); climb = Math.atan2(g.y - s.y, flat); pace = Math.min(speed, dist * 1.4) * Math.max(0.12, Math.cos(off)); }
  } else if ('yaw' in order) { turn = clamp(wrap(order.yaw - s.yaw) * 6, -3, 3); climb = order.pitch; }
  else { turn = -1.7 * order.turn; climb = 0.9 * order.climb; }

  const home = wrap(Math.atan2(-s.x, -s.z) - s.yaw), outside = Math.abs(s.x) > w / 2 - MARGIN || Math.abs(s.z) > d / 2 - MARGIN;
  if (!('goal' in order)) s.back = s.back ? Math.abs(home) > 0.3 : outside && Math.abs(home) > 1; // at the edge she turns round by herself
  if (s.back) { turn = clamp(home * 3, -2.4, 2.4); if ('yaw' in order) order.yaw = s.yaw; }

  s.turn += (turn - s.turn) * ease(8, dt); s.yaw = wrap(s.yaw + s.turn * dt);
  s.pitch += (climb - s.pitch) * ease(5, dt); s.pace += (pace - s.pace) * ease(3, dt);
  const flat = Math.cos(s.pitch) * s.pace * dt, sin = Math.sin(s.yaw), cos = Math.cos(s.yaw);
  s.x = clamp(s.x + sin * flat, 5 - w / 2, w / 2 - 5); s.z = clamp(s.z + cos * flat, 5 - d / 2, d / 2 - 5); s.y += Math.sin(s.pitch) * s.pace * dt;
  // She climbs over what stands ahead: looking 14 m in front leaves time to rise. No wall ever stops her.
  let low = -Infinity; for (const k of [0, 4, 9, 14]) if (k === 0 || s.pace > 1) low = Math.max(low, floor(s.x + sin * k, s.z + cos * k) + CLEAR);
  if (s.y < low) s.y += (low - s.y) * ease(Math.max(3, s.pace / 3), dt);
  s.y = clamp(s.y, floor(s.x, s.z) + 0.4, floor(s.x, s.z) + CEILING);
  return s;
}
