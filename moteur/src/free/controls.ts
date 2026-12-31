// Pointer events in, one order for the pilot out: the only file that knows what each scheme does.
import { clamp } from '../build/ground.ts';
import { MARGIN, type Below, type Order, type PilotState, type Spot } from './pilot.ts';
import { FREE, type Scheme } from './settings.ts';

/** Pixels of the page. */
export type Finger = { id: number; x: number; y: number };
/** Where a thumb landed and where it is, for the scheme that draws something under it. */
export type Thumb = { fromX: number; fromY: number; x: number; y: number };
/** Only the first finger down steers, until it lifts. `cancel`, for a `pointercancel`, lets go without giving a place. Call `order` once per image: it uses up what the finger did since the last one. */
export interface Controls { down(e: Finger): void; move(e: Finger): void; up(e: Finger): void; cancel(e: Finger): void; order(s: PilotState): Order; thumb(): Thumb | null }

/** Pixels from where the thumb landed, into a rate: nothing in the dead zone, then softer near the middle than at the end. */
const soft = (v: number) => Math.sign(v) * Math.max(0, (clamp(Math.abs(v) / FREE.reach, 0, 1) - FREE.dead) / (1 - FREE.dead)) ** 1.4;

/**
 * `goalAt` finds the place under a pixel, see `goalAlong`; null leaves her the one she had.
 * stick: rates, from where the thumb landed. drag: turns the direction wanted, which stays. tap: a touch that does not slide gives a place.
 */
export function createControls(scheme: () => Scheme, goalAt: (px: number, py: number) => Spot | null): Controls {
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
      if (flown === 'tap' && c.finger.moved < 10) c.goal = goalAt(x, y) ?? c.goal;
      c.finger = null;
    },
    cancel({ id }) {
      const c = current();
      if (c.finger?.id === id) c.finger = null;
    },
    order(s) {
      const c = current(), f = c.finger;
      if (flown === 'stick') return f ? { turn: soft(f.x - f.fromX), climb: soft(f.fromY - f.y) } : { turn: 0, climb: 0 };
      if (flown === 'tap') return { goal: c.goal };
      // After a U-turn she keeps the way back, not the one to the edge. Read one image later than in E9: apart by what she turns in one image, 0.04 rad at 60 images per second and 0.24 at ten.
      c.yaw = (c.yaw === null || s.back ? s.yaw : c.yaw) + c.swing;
      c.swing = 0;
      return { yaw: c.yaw, pitch: c.pitch };
    },
    thumb() {
      const f = current().finger;
      return f && flown === 'stick' ? { fromX: f.fromX, fromY: f.fromY, x: f.x, y: f.y } : null;
    },
  };
}

/**
 * The place under a finger: along its ray, down to what `floor` gives; in the sky, 70 m that way. `way` is a unit vector.
 * Null where the ground is not known yet, on the way there too: what is behind it is not what the finger shows. For `createControls`, once the view has turned a pixel into a ray.
 */
export function goalAlong(from: Spot, way: Spot, { floor, w, d, margin = MARGIN }: Below): Spot | null {
  const at = (t: number): Spot => ({ x: from.x + way.x * t, y: from.y + way.y * t, z: from.z + way.z * t });
  let t = 4, p = at(t);
  for (; t < 260; p = at(++t)) {
    const y = floor(p.x, p.z);
    if (!Number.isFinite(y)) return null;
    if (p.y < y) break;
  }
  if (t >= 260) p = at(70);
  const x = clamp(p.x, margin - w / 2, w / 2 - margin), z = clamp(p.z, margin - d / 2, d / 2 - margin);
  const ground = floor(x, z);
  return Number.isFinite(ground) ? { x, y: Math.max(p.y, ground + 2.2), z } : null;
}
