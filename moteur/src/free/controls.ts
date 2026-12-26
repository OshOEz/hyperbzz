// Pointer events in, one order for the pilot out: the only file that knows what each scheme does.
import { clamp } from '../build/ground.ts';
import { MARGIN, type Below, type Order, type PilotState, type Spot } from './pilot.ts';
import { FREE, type Scheme } from './settings.ts';

/** Pixels of the page. */
export type Finger = { id: number; x: number; y: number };
/** Only the first finger down steers, until it lifts. */
export interface Controls { down(e: Finger): void; move(e: Finger): void; up(e: Finger): void; order(s: PilotState): Order }

/** Pixels from where the thumb landed, into a rate: nothing in the dead zone, then softer near the middle than at the end. */
const soft = (v: number) => Math.sign(v) * Math.max(0, (clamp(Math.abs(v) / FREE.reach, 0, 1) - FREE.dead) / (1 - FREE.dead)) ** 1.4;

/**
 * `goalAt` finds the place under a pixel, see `goalAlong`.
 * stick: rates, from where the thumb landed. drag: turns the direction wanted, which stays. tap: a touch that does not slide gives a place.
 */
export function createControls(scheme: () => Scheme, goalAt: (px: number, py: number) => Spot): Controls {
  const rest = () => ({
    finger: null as (Finger & { fromX: number; fromY: number; moved: number }) | null,
    yaw: null as number | null, swing: 0, pitch: 0, // the direction wanted; `swing` is what the finger adds to it before the next order
    goal: null as Spot | null,
  });
  let flown = scheme(), now = rest();
  const current = () => { // another scheme starts from nothing
    if (scheme() !== flown) { flown = scheme(); now = rest(); }
    return now;
  };
  return {
    down({ id, x, y }) {
      current().finger ??= { id, x, y, fromX: x, fromY: y, moved: 0 };
    },
    move({ id, x, y }) {
      const c = current(), f = c.finger;
      if (f?.id !== id) return;
      const dx = x - f.x, dy = y - f.y;
      Object.assign(f, { x, y, moved: f.moved + Math.hypot(dx, dy) });
      c.swing -= dx * FREE.drag;
      c.pitch = clamp(c.pitch - dy * FREE.drag, -1, 1);
    },
    up({ id, x, y }) {
      const c = current();
      if (c.finger?.id !== id) return;
      if (flown === 'tap' && c.finger.moved < 10) c.goal = goalAt(x, y);
      c.finger = null;
    },
    order(s) {
      const c = current(), f = c.finger;
      if (flown === 'stick') return f ? { turn: soft(f.x - f.fromX), climb: soft(f.fromY - f.y) } : { turn: 0, climb: 0 };
      if (flown === 'tap') return { goal: c.goal };
      c.yaw = (c.yaw === null || s.back ? s.yaw : c.yaw) + c.swing; // after a U-turn she keeps the way back, not the one to the edge
      c.swing = 0;
      return { yaw: c.yaw, pitch: c.pitch };
    },
  };
}

/** The place under a finger: along its ray, down to what `floor` gives; in the sky, 70 m that way. `way` is a unit vector. For `createControls`, once the view has turned a pixel into a ray. */
export function goalAlong(from: Spot, way: Spot, { floor, w, d }: Below): Spot {
  const at = (t: number): Spot => ({ x: from.x + way.x * t, y: from.y + way.y * t, z: from.z + way.z * t });
  let t = 4, p = at(t);
  while (t < 260 && p.y >= floor(p.x, p.z)) p = at(++t);
  if (t >= 260) p = at(70);
  const x = clamp(p.x, MARGIN - w / 2, w / 2 - MARGIN), z = clamp(p.z, MARGIN - d / 2, d / 2 - MARGIN);
  return { x, y: Math.max(p.y, floor(x, z) + 2.2), z };
}
