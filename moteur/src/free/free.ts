// The free flight over the plateau: fingers and keys in, one pose for each picture. Nothing of it goes to the server.
import type { Texts } from '../../../commun/i18n.ts';
import { gridConvergence } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { keepAwake } from '../awake.ts';
import type { FreeMoment, GameScene } from '../scene/scene.ts';
import { createFreePanel } from '../ui/free.ts';
import { createControls, goalAlong, type Controls } from './controls.ts';
import { CLEAR, createPilot, pilot, poseOf, type Below, type PilotState } from './pilot.ts';
import { FREE, SCHEMES, scheme, type Scheme } from './settings.ts';

/** What it asks of a scene. */
export type Ground = Pick<GameScene, 'openPlateau' | 'heightAt' | 'aim'>;
const RETRY = 5; // seconds before tiles that failed are asked for again
const STILL = 1.2; // m/s: slower than that she hovers (E9)
const LONGEST = 0.1; // seconds of flight in one picture, however late it comes: a page that slept goes on where it was (E9)

/** Where she comes out, on the pilot's axes. `heading` is counted from true north, as everywhere on the map. `ahead`: metres to skip straight on, for the captures. */
export function startOf(plateau: Plateau, ahead = 0): PilotState {
  const { x, y, z, heading } = plateau.start, yaw = ((180 - heading + gridConvergence(x, y)) * Math.PI) / 180;
  return createPilot(x - plateau.x + Math.sin(yaw) * ahead, z, plateau.y - y + Math.cos(yaw) * ahead, yaw);
}

/** Fingers that land on the picture, not on a button. Two of them zoom (touch.ts): they fly her no more, until both have gone. Listens to the page: the canvas is replaced when the graphics card is lost. */
function bindFingers(controls: () => Controls | null, landed: () => void): void {
  const down = new Set<number>();
  const listen = (type: string, act: (controls: Controls, finger: { id: number; x: number; y: number }, event: PointerEvent) => void) => document.addEventListener(type, event => {
    const e = event as PointerEvent, now = controls();
    if (now) act(now, { id: e.pointerId, x: e.clientX, y: e.clientY }, e);
  });
  listen('pointerdown', (now, finger, { target, button, isPrimary }) => {
    if ((target as Element).id !== 'stage' || button) return;
    (target as Element).setPointerCapture?.(finger.id); // a mouse that leaves the window still lets go
    if (isPrimary) down.clear(); // what the page has not seen lift
    down.add(finger.id);
    if (down.size > 1) { for (const id of down) now.cancel({ ...finger, id }); return; }
    now.down(finger); landed();
  });
  listen('pointermove', (now, finger) => now.move(finger));
  listen('pointerup', (now, finger) => { down.delete(finger.id); now.up(finger); });
  listen('pointercancel', (now, finger) => { down.delete(finger.id); now.cancel(finger); }); // the phone took the finger away: it gives no place
}

const ARROWS: Record<string, { turn: number; climb: number }> = { ArrowLeft: { turn: -1, climb: 0 }, ArrowRight: { turn: 1, climb: 0 }, ArrowUp: { turn: 0, climb: 1 }, ArrowDown: { turn: 0, climb: -1 } };

export type Free = ReturnType<typeof createFree>;
/** style.css reads `data-free` on the body, and leaves only the picture and the panel. `home`: false for the trial page, which has nowhere to go back to. */
export function createFree(texts: Texts, plateau: Plateau, { ahead = 0, home = true } = {}) {
  let on = false, cut = false, s = startOf(plateau, ahead), sleep: (() => void) | null = null;
  let scene: Ground | null = null, tops: 'none' | 'asked' | 'failed' | 'ready' = 'none', failedFor = 0;
  const flown = Object.fromEntries(SCHEMES.map(one => [one, { seconds: 0, touches: 0 }])) as Record<Scheme, { seconds: number; touches: number }>;
  const below: Below = { floor: (x, z) => scene!.heightAt(plateau.x + x, plateau.y - z), w: plateau.w, d: plateau.d, speed: FREE.speed };
  const fresh = () => createControls(scheme, (px, py) => {
    const { from, way } = scene!.aim(px, py);
    return goalAlong({ x: from.x - plateau.x, y: from.y, z: from.z + plateau.y }, way, below);
  });
  let controls = fresh();
  const keys = new Set<string>();

  const leave = () => {
    if (!on || !home) return;
    on = false; cut = true;
    sleep?.();
    panel.hidden = true;
    delete document.body.dataset.free;
    document.querySelector<HTMLElement>('#plateau:not([hidden]), #vision')?.focus(); // the button that had it is gone
  };
  const { panel, show } = createFreePanel(texts, home ? leave : null);

  bindFingers(() => (on && tops === 'ready' ? controls : null), () => { flown[scheme()].touches++; });
  document.addEventListener('keydown', event => {
    const { key } = event as KeyboardEvent;
    if (!on || document.querySelector('dialog[open]')) return; // Escape closes the sheet, not the flight
    if (key === 'Escape') leave();
    if (!Object.hasOwn(ARROWS, key)) return;
    event.preventDefault();
    if (!keys.size) controls = fresh(); // or she would go back to the place touched before
    keys.add(key);
  });
  document.addEventListener('keyup', event => { keys.delete((event as KeyboardEvent).key); });
  addEventListener('blur', () => keys.clear());

  /** She waits until everything under her is known: ground that comes too late would throw her into the air. */
  function load(): void {
    const asked = scene!;
    tops = 'asked';
    asked.openPlateau(plateau).then(() => {
      if (scene !== asked) return;
      tops = 'ready';
      s = { ...s, y: Math.max(s.y, below.floor(s.x, s.z) + CLEAR) };
    }, error => { if (scene === asked) { console.warn(error); tops = 'failed'; failedFor = 0; } });
  }

  return {
    panel, leave,
    get on() { return on; },
    /** She flies, and no longer waits for the heights under her. */
    get flying() { return on && tops === 'ready'; },
    /** By scheme, since the page opened: fingers that landed, and seconds flown since the first of them. */
    flown,
    /** Always from the end of the line (choix de l'agent). */
    enter(): void {
      if (on) return;
      on = cut = true;
      s = startOf(plateau, ahead); controls = fresh(); keys.clear();
      sleep = keepAwake();
      panel.hidden = false;
      document.body.dataset.free = '';
      if (home) panel.querySelector<HTMLElement>('button')!.focus();
    },
    /** The picture to draw under the sky given, null when she does not fly freely. `seconds` since the last one. */
    next(seconds: number, sky: Pick<FreeMoment, 't' | 'weather' | 'air'>): FreeMoment | null {
      if (!on) return null;
      if (tops === 'ready') {
        const dt = Math.min(seconds, LONGEST), pressed = [...keys].map(key => ARROWS[key]);
        const order = pressed.length ? { turn: pressed.reduce((sum, k) => sum + k.turn, 0), climb: pressed.reduce((sum, k) => sum + k.climb, 0) } : controls.order(s);
        s = pilot(s, order, dt, below);
        const count = flown[scheme()];
        if (count.touches) count.seconds += dt; // or the first scheme would count the time spent reading the page
      }
      show(tops === 'failed' ? 'free.failed' : tops !== 'ready' ? 'free.loading' : s.back ? 'free.edge' : flown[scheme()].touches ? null : `free.hint.${scheme()}`, tops === 'ready' ? controls.thumb() : null);
      const moment: FreeMoment = { ...sky, pose: poseOf(s, plateau), hovers: tops !== 'ready' || s.pace < STILL, ...(cut && { cut }) };
      cut = false;
      return moment;
    },
    /** True once, for the first picture after a free flight. */
    back(): boolean { const was = cut && !on; if (was) cut = false; return was; },
    /** After each picture, flying or not: which scene drew it. */
    drawn(by: Ground, seconds: number): void {
      if (by !== scene) { scene = by; tops = 'none'; }
      if (on && (tops === 'none' || (tops === 'failed' && (failedFor += seconds) > RETRY))) load();
    },
  };
}
