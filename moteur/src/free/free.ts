// The free flight over the plateau: fingers and keys in, one pose for each picture. Nothing of it goes to the server.
import { t, type Texts } from '../../../commun/i18n.ts';
import { gridConvergence } from '../../../commun/line.ts';
import type { Plateau } from '../../../commun/plateau.ts';
import { keepAwake } from '../awake.ts';
import type { FreeMoment, GameScene } from '../scene/scene.ts';
import { createFreePanel } from '../ui/free.ts';
import { ceilingOf, type Around } from './around.ts';
import { createControls, goalAlong, type Controls } from './controls.ts';
import { RISES, before, landed, lasting, rising } from './glide.ts';
import { comesIn, isHome, leftHome, wayHome } from './home.ts';
import { CLEAR, createPilot, pilot, poseOf, type Below, type PilotState, type Spot } from './pilot.ts';
import { FREE, SCHEMES, scheme, type Scheme } from './settings.ts';

/** What it asks of a scene. */
export type Ground = Pick<GameScene, 'openPlateau' | 'heightAt' | 'aim'>;
const RETRY = 5; // seconds before tiles that failed are asked for again
const STILL = 1.2; // m/s: slower than that she hovers (E9)
const TELLS = 4; // seconds that the page says why she went back, the first time of a flight
const LONGEST = 0.1; // seconds of flight in one picture, however late it comes: a page that slept goes on where it was (E9)

/** Where she comes out, on the pilot's axes. `heading` is counted from true north, as everywhere on the map. `ahead`: metres to skip straight on, for the captures. */
export function startOf(plateau: Plateau, ahead = 0): PilotState {
  const { x, y, z, heading } = plateau.start, yaw = ((180 - heading + gridConvergence(x, y)) * Math.PI) / 180;
  return createPilot(x - plateau.x + Math.sin(yaw) * ahead, z, plateau.y - y + Math.cos(yaw) * ahead, yaw);
}

const SLIDES = 8; // pixels: a finger that rests on the picture while she stands sends her off once it slides or lifts, alone: two of them zoom

/** Fingers that land on the picture, not on a button. The function returned spends those that are down. Two of them zoom (touch.ts): they fly her no more, until both have gone. Listens to the page: the canvas is replaced when the graphics card is lost. */
function bindFingers(controls: () => Controls | null, landed: () => void, sends: () => void): () => void {
  const down = new Set<number>(), from = { x: 0, y: 0 };
  let pinched = false;
  const listen = (type: string, act: (controls: Controls, finger: { id: number; x: number; y: number }, event: PointerEvent) => void) => document.addEventListener(type, event => {
    const e = event as PointerEvent, now = controls();
    if (now) act(now, { id: e.pointerId, x: e.clientX, y: e.clientY }, e);
  });
  listen('pointerdown', (now, finger, { target, button, isPrimary }) => {
    if ((target as Element).id !== 'stage' || button) return;
    (target as Element).setPointerCapture?.(finger.id); // a mouse that leaves the window still lets go
    if (isPrimary) down.clear(); // what the page has not seen lift
    down.add(finger.id);
    pinched = down.size > 1;
    if (pinched) { for (const id of down) now.cancel({ ...finger, id }); return; }
    Object.assign(from, { x: finger.x, y: finger.y });
    now.down(finger); landed();
  });
  listen('pointermove', (now, finger) => { now.move(finger); if (!pinched && down.has(finger.id) && Math.hypot(finger.x - from.x, finger.y - from.y) > SLIDES) sends(); });
  listen('pointerup', (now, finger) => { const alone = down.delete(finger.id) && !pinched; now.up(finger); if (alone) sends(); });
  listen('pointercancel', (now, finger) => { down.delete(finger.id); now.cancel(finger); }); // the phone took the finger away: it gives no place
  return () => { pinched = true; }; // the fingers that are down send her off no more: the next one that lands does
}

const ARROWS: Record<string, { turn: number; climb: number }> = { ArrowLeft: { turn: -1, climb: 0 }, ArrowRight: { turn: 1, climb: 0 }, ArrowUp: { turn: 0, climb: 1 }, ArrowDown: { turn: 0, climb: -1 } };

export type Free = ReturnType<typeof createFree>;
/**
 * style.css reads `data-free` on the body while she is in the air, and leaves only the picture and the panel. `here`: where she may fly, see `rest`.
 * `home`: false for the trial page, whose panel has no way out. `ahead`: see `startOf`. `calm`: the player asked for less motion, so she is off, and back, at once.
 */
export function createFree(texts: Texts, here: Around | null = null, { ahead = 0, home = true, calm = matchMedia('(prefers-reduced-motion: reduce)').matches } = {}) {
  let mode: 'rests' | 'rises' | 'flies' | 'lands' = 'rests', cut = false, s = here && startOf(here, ahead), since = 0, met = 0, came = false, awake: (() => void) | null = null; // `met`: times she met the edge in this flight
  let left = false, shown = false, from = s!; // `came`: see `landed`. `left`: she has been away from home. `shown`: the arrow is there. `from`: where she turned in to land
  let scene: Ground | null = null, tops: 'none' | 'asked' | 'failed' | 'ready' = 'none', failedFor = 0;
  const flown = Object.fromEntries(SCHEMES.map(one => [one, { seconds: 0, touches: 0 }])) as Record<Scheme, { seconds: number; touches: number }>;
  const below: Below = { floor: (x, z) => scene!.heightAt(here!.x + x, here!.y - z), w: 0, d: 0, speed: FREE.speed };
  /** A place of the map on the pilot's axes. */
  const onAxes = ({ x, y, z }: Spot): Spot => ({ x: x - here!.x, y: z, z: here!.y - y });
  const spots = () => ({ home: onAxes(here!.start), off: onAxes(here!.off!) });
  const settle = () => { if (!here) return; s = startOf(here, ahead); Object.assign(below, { w: here.w, d: here.d, margin: here.margin }); };
  const fresh = () => createControls(scheme, (px, py) => {
    if (tops !== 'ready') return null; // nothing to aim at yet
    const { from, way } = scene!.aim(px, py);
    return goalAlong({ x: from.x - here!.x, y: from.y, z: from.z + here!.y }, way, below);
  });
  let controls = fresh();
  const keys = new Set<string>();
  settle();

  /** She is home, or gone from here. `cuts`: she was elsewhere a picture ago. */
  const rests = (cuts: boolean) => {
    if (mode === 'rests') return;
    mode = 'rests'; cut = cuts; came = !!here?.perch;
    awake?.();
    settle(); controls = fresh(); keys.clear(); spend();
    panel.hidden = home;
    delete document.body.dataset.free;
    if (home) document.querySelector<HTMLElement>('#moment button:not([hidden]), #vision')?.focus(); // the button that had it is gone
  };
  const leave = () => { if (home) rests(true); };
  /** Off she goes, from where she rests. */
  const enter = () => {
    if (!here || mode !== 'rests') return;
    const inn = here.home === 'inn';
    mode = here.off && !calm && !inn ? 'rises' : 'flies'; since = met = 0; left = shown = false;
    if (!here.perch || calm) cut = true; // from a ledge the view goes on from where it was
    if (here.off && (calm || inn)) { const { home: from, off } = spots(); Object.assign(s!, inn ? before(from, off) : off); }
    if (inn && tops === 'ready') s!.y = Math.max(s!.y, below.floor(s!.x, s!.z) + CLEAR); // a cut: the ground does not come to her
    awake = keepAwake();
    panel.hidden = false;
    document.body.dataset.free = '';
    if (home) panel.querySelector<HTMLElement>('button')!.focus();
  };
  const { panel, show, tell } = createFreePanel(texts, home ? leave : null);

  // Around a village a finger counts before the heights too: it is what sends her off.
  const free = () => here && (here.off || (mode !== 'rests' && tops === 'ready')) && !document.querySelector('dialog[open]');
  const spend = bindFingers(() => (free() ? controls : null), () => { if (mode !== 'rests') flown[scheme()].touches++; }, () => { if (mode === 'rests') enter(); });
  document.addEventListener('keydown', event => {
    const { key, target } = event as KeyboardEvent;
    if (!here || document.querySelector('dialog[open]')) return; // Escape closes the sheet, not the flight
    if (mode === 'rests' && (!here.off || (target as Element | null)?.closest?.('input, textarea, select, [role=group], .sheet'))) return;
    if (key === 'Escape') leave();
    if (mode === 'flies' && key.toLowerCase() === 'g') where();
    if (!Object.hasOwn(ARROWS, key)) return;
    event.preventDefault();
    if (mode === 'rests' && (event as KeyboardEvent).repeat) return; // held since she came home: it must be pressed again
    if (!keys.size) controls = fresh(); // or she would go back to the place touched before
    keys.add(key);
    enter();
  });
  document.addEventListener('keyup', event => { keys.delete((event as KeyboardEvent).key); });
  addEventListener('blur', () => keys.clear());

  /** She waits until everything under her is known: ground that comes too late would throw her into the air. */
  function load(): void {
    const asked = scene!, there = here!;
    tops = 'asked';
    asked.openPlateau(there).then(() => {
      if (scene !== asked || here !== there) return;
      tops = 'ready';
      below.ceiling = ceilingOf(there, (x, y) => asked.heightAt(x, y)); // set here alone: coming home must not lower it
      if (mode === 'flies') s = { ...s!, y: Math.max(s!.y, below.floor(s!.x, s!.z) + CLEAR) };
    }, error => { if (scene === asked && here === there) { console.warn(error); tops = 'failed'; failedFor = 0; } });
  }

  /** Her next place, by the hand of the player or along a curve. */
  function step(dt: number): void {
    since += dt;
    if (mode === 'flies') {
      const pressed = [...keys].map(key => ARROWS[key]);
      const { bump } = s!;
      s = pilot(s!, pressed.length ? { turn: pressed.reduce((sum, k) => sum + k.turn, 0), climb: pressed.reduce((sum, k) => sum + k.climb, 0) } : controls.order(s!), dt, below);
      if (s.bump < bump) met++;
      const count = flown[scheme()];
      if (count.touches) count.seconds += dt; // or the first scheme would count the time spent reading the page
      if (!here!.home) return;
      const { home: to, off } = spots(), roof = below.floor(to.x, to.z) + CLEAR;
      left ||= leftHome(s, to);
      // At an inn without a clean way under its roof, the view cuts to her chair.
      if (left && isHome(s, to, roof)) { if (calm || (here!.home === 'inn' && !comesIn(s, to, off))) rests(true); else { mode = 'lands'; since = 0; from = s; } }
      return;
    }
    const { home: to, off } = spots();
    if (mode === 'rises') {
      Object.assign(s!, rising(to, off, since), { pace: FREE.speed * Math.min(1, since / RISES) });
      if (since >= RISES) { mode = 'flies'; s!.y = Math.max(s!.y, below.floor(s!.x, s!.z) + CLEAR); } // the map of heights holds a whole tower at its top: from here on it counts again
    } else {
      const inn = here!.home === 'inn', lasts = lasting(from, to, inn);
      s = landed(from, to, off, startOf(here!).yaw, since, inn);
      if (since >= lasts) rests(inn); // there the cut seats her as the page draws her
    }
  }
  /** The key G: where home is, for who does not see the arrow. */
  function where(): void {
    const way = here!.home && wayHome(s!, spots().home, true, here!.home === 'inn'), side = way && (Math.abs(way.angle) < Math.PI / 4 ? 'ahead' : Math.abs(way.angle) > 3 * Math.PI / 4 ? 'behind' : way.angle > 0 ? 'right' : 'left');
    if (way) tell([t(texts, `free.home.${here!.home}`, { metres: way.metres }), t(texts, `free.side.${side}`), ...over(way.higher)].join(', '));
  }
  /** Ten metres and more: under that the eye finds it. */
  const over = (higher: number): string[] => (Math.abs(higher) < 10 ? [] : [t(texts, higher > 0 ? 'free.higher' : 'free.lower', { metres: Math.abs(higher) })]);

  return {
    panel, leave, enter,
    /** She is in the air: from the gesture that sends her off until she is home. What it costs will start and end there (conception, 4.4). */
    get on() { return mode !== 'rests'; },
    /** She answers to the player. */
    get flying() { return mode === 'flies' && tops === 'ready'; },
    /** By scheme, since the page opened: fingers that landed, and seconds flown since the first of them. */
    flown,
    /** Where she rests now, and may fly from: once a picture, the same object as long as it is the same place. Null: nowhere. Another place ends the flight. */
    rest(there: Around | null): void {
      if (there === here) return;
      const far = [here, there].some(place => place?.perch && !place.station); // no station holds it: the picture before is somewhere else on the map
      here = there; tops = 'none';
      if (mode !== 'rests') rests(true); else { settle(); spend(); cut ||= far; }
      came = false; // she has not come back there
    },
    /** The picture to draw under the sky given; null when the page draws her itself. `seconds` since the last one. `night`: she sleeps on her ledge. */
    next(seconds: number, sky: Pick<FreeMoment, 't' | 'weather' | 'air'> & { night?: boolean }): FreeMoment | null {
      if (!here || !s) return null;
      const { night, ...air } = sky, { perch, station } = here;
      const sheet = !!here.home && !!document.querySelector('dialog[open]'), waits = sheet && mode === 'flies'; // over the choice of her next halt she hovers
      if (sheet) { controls = fresh(); keys.clear(); spend(); } // a finger or a key let go meanwhile is not heard
      if (mode !== 'rests' && tops === 'ready' && !waits) step(Math.min(seconds, LONGEST));
      if (mode === 'rests') {
        if (!panel.hidden) show(tops === 'failed' ? 'free.failed' : 'free.perched', null);
        if (!perch || station) return null;
        const moment: FreeMoment = { ...air, pose: perch.pose, hovers: false, perched: perch.view, rest: night ? 'sleep' : 'perched', zone: perch.pose, ...(cut && { cut }) };
        cut = false;
        return moment;
      }
      const way = mode === 'flies' && tops === 'ready' && here.home ? wayHome(s, spots().home, shown, here.home === 'inn') : null;
      shown = !!way;
      show(tops === 'failed' ? 'free.failed' : tops !== 'ready' ? (here.off ? 'free.around' : 'free.loading') : s.back && !here.margin ? 'free.edge' : here.margin && met === 1 && s.bump < TELLS ? 'free.map' : flown[scheme()].touches ? null : `free.hint.${scheme()}`, tops === 'ready' && mode === 'flies' ? controls.thumb() : null, way && { angle: way.angle, at: t(texts, `free.home.${here.home}`, { metres: way.metres }), over: over(way.higher)[0] ?? '' });
      const moment: FreeMoment = { ...air, pose: poseOf(s, here), hovers: waits || tops !== 'ready' || (mode === 'flies' && s.pace < STILL), ...(station && { station }), ...(s.bump < 1 && { bump: s.bump }), ...(here.home && mode === 'flies' && { home: here.start }), ...(perch && { zone: perch.pose }), ...(mode === 'lands' && here.home === 'inn' && { under: true }), ...(cut && { cut }) };
      cut = false;
      return moment;
    },
    /** True once, when she has come back from a flight to the yellow zone of a tower, by herself or by the way out of the panel: where the player chooses what is next. */
    landed(): boolean { const was = came; came = false; return was; },
    /** True once, for the first picture after a free flight. */
    back(): boolean { const was = cut && mode === 'rests'; if (was) cut = false; return was; },
    /** After each picture, flying or not: which scene drew it. The heights come while she rests, so that she answers at once. */
    drawn(by: Ground, seconds: number): void {
      if (by !== scene) { scene = by; tops = 'none'; }
      if (here && (mode !== 'rests' || here.off) && (tops === 'none' || (tops === 'failed' && (failedFor += seconds) > RETRY))) load();
    },
  };
}
