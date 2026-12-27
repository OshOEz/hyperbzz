// Fingers on the picture: a quick tap shakes the tree under it, a drag turns the view around her.

/** `hit` tries a point of the page, in pixels, and says whether something was there. `turn`: how far the finger slid since the last call, in pixels. Returns what undoes the binding. */
export function bindTouch(canvas: HTMLCanvasElement, hit: (x: number, y: number) => boolean, turn: (dx: number, dy: number) => void): () => void {
  let start: { x: number; y: number; at: number; slides: boolean } | null = null; // where the finger was last, once it slides
  const down = (e: PointerEvent) => {
    if (!e.isPrimary) return;
    start = e.button ? null : { x: e.clientX, y: e.clientY, at: e.timeStamp, slides: false };
    if (start) canvas.setPointerCapture?.(e.pointerId); // a drag goes on over the buttons, and out of the window
  };
  const move = (e: PointerEvent) => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start.x, dy = e.clientY - start.y;
    if (!start.slides && Math.hypot(dx, dy) < 10) return; // a tap trembles
    Object.assign(start, { x: e.clientX, y: e.clientY, slides: true });
    turn(dx, dy);
  };
  const up = (e: PointerEvent) => {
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
  const cancel = (e: PointerEvent) => { if (e.isPrimary) start = null; };
  const heard = Object.entries({ pointerdown: down, pointermove: move, pointerup: up, pointercancel: cancel }) as [string, EventListener][];
  for (const [type, act] of heard) canvas.addEventListener(type, act);
  return () => { for (const [type, act] of heard) canvas.removeEventListener(type, act); };
}
