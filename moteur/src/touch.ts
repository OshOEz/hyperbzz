// Fingers on the picture: a quick tap shakes the tree under it, a drag turns the view around her, two fingers zoom. So do the wheel, and the keys + and -.

const STEP = 1.15; // for one press of a key (choix de l'agent)
/** What a wheel does to the distance: a notch is 100 px or 3 lines, and a pinch on a touchpad comes as a small wheel with Ctrl. */
const wheeled = ({ deltaY, deltaMode, ctrlKey }: WheelEvent): number => 2 ** (deltaY * (deltaMode ? 0.067 : 0.002) * (ctrlKey ? 10 : 1));

export const IDLE = 10; // seconds without a gesture before the view goes back by itself (OshOEz, 2026-12-30)
/** To call once a picture: how full the gauge of the way back is, from 0 to 1. `touched`: a gesture goes on, or came since the last picture. `paused`: a sheet is open. */
export function createIdle(): (seconds: number, seen: { turned: boolean; touched: boolean; paused: boolean }) => number {
  let spent = 0;
  return (seconds, { turned, touched, paused }) => {
    if (!turned || touched) spent = 0;
    else if (!paused && seconds <= 1) spent += seconds; // a longer one is a page that was hidden
    return Math.min(1, spent / IDLE);
  };
}

/** `hit` tries a point of the page, in pixels, and says whether something was there. `turn`: how far the finger slid since the last call, in pixels. `zoom`: by how much to multiply the distance to her. `felt`: at each gesture, whether a finger is still down. Returns what undoes the binding. */
export function bindTouch(canvas: HTMLCanvasElement, hit: (x: number, y: number) => boolean, turn: (dx: number, dy: number) => void, zoom: (by: number) => void, felt: (down: boolean) => void = () => {}): () => void {
  let start: { x: number; y: number; at: number; slides: boolean } | null = null; // where the finger was last, once it slides
  const fingers = new Map<number, { x: number; y: number }>(), apart = () => { const [a, b] = fingers.values(); return Math.hypot(a.x - b.x, a.y - b.y); };
  const down = (e: PointerEvent) => {
    if (e.isPrimary) fingers.clear(); // the first one down: whatever is left of another gesture is gone
    if (fingers.size < 2 && !e.button) fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    felt(fingers.size > 0);
    if (!e.isPrimary) { start = null; return; } // two fingers neither turn nor tap, not even the one that stays
    start = e.button ? null : { x: e.clientX, y: e.clientY, at: e.timeStamp, slides: false };
    if (start) canvas.setPointerCapture?.(e.pointerId); // a drag goes on over the buttons, and out of the window
  };
  const move = (e: PointerEvent) => {
    const finger = fingers.get(e.pointerId);
    if (finger && fingers.size === 2) { const before = apart(); Object.assign(finger, { x: e.clientX, y: e.clientY }); if (before && apart()) zoom(before / apart()); return; }
    if (finger) Object.assign(finger, { x: e.clientX, y: e.clientY });
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!start.slides && Math.hypot(dx, dy) < 10) return; // a tap trembles
    Object.assign(start, { x: e.clientX, y: e.clientY, slides: true });
    turn(dx, dy);
  };
  const up = (e: PointerEvent) => {
    fingers.delete(e.pointerId); felt(fingers.size > 0);
    if (!e.isPrimary) return;
    const tap = start && !start.slides && e.timeStamp - start.at < 400 && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 10;
    start = null;
    if (!tap) return;
    // A fingertip covers more than one pixel: the centre first, then two rings around it.
    for (const [radius, count] of [[0, 1], [10, 6], [22, 8]]) for (let i = 0; i < count; i++) {
      const a = (i / count) * 2 * Math.PI;
      if (hit(e.clientX + Math.cos(a) * radius, e.clientY + Math.sin(a) * radius)) return;
    }
  };
  const wheel = (e: WheelEvent) => { e.preventDefault(); felt(fingers.size > 0); zoom(wheeled(e)); };
  const pinch = (e: Event) => e.preventDefault(); // Safari zooms the whole page otherwise
  const key = (e: KeyboardEvent) => { // the picture has no focus of its own
    if (!['+', '=', '-'].includes(e.key) || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || (e.target as Element).matches?.('input, textarea')) return;
    felt(fingers.size > 0);
    zoom(e.key === '-' ? STEP : 1 / STEP); // `=` is the + of a keyboard that wants a capital for it
  };
  const cancel = (e: PointerEvent) => { fingers.delete(e.pointerId); felt(fingers.size > 0); if (e.isPrimary) start = null; };
  const heard = Object.entries({ pointerdown: down, pointermove: move, pointerup: up, pointercancel: cancel, wheel, gesturestart: pinch }) as [string, EventListener][];
  for (const [type, act] of heard) canvas.addEventListener(type, act, { passive: false });
  document.addEventListener('keydown', key);
  return () => { document.removeEventListener('keydown', key); for (const [type, act] of heard) canvas.removeEventListener(type, act); };
}
