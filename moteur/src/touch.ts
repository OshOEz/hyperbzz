// Fingers on the picture: a quick tap shakes the tree under it.

/** `hit` tries a point of the page, in pixels, and says whether something was there. Returns what undoes the binding. */
export function bindTouch(canvas: HTMLCanvasElement, hit: (x: number, y: number) => boolean): () => void {
  let start: { x: number; y: number; at: number } | null = null;
  const down = (e: PointerEvent) => { start = e.isPrimary ? { x: e.clientX, y: e.clientY, at: e.timeStamp } : null; };
  const up = (e: PointerEvent) => {
    const tap = start && e.isPrimary && e.timeStamp - start.at < 400 && Math.hypot(e.clientX - start.x, e.clientY - start.y) < 10;
    start = null;
    if (!tap) return;
    // A fingertip covers more than one pixel: the centre first, then two rings around it.
    for (const [radius, count] of [[0, 1], [10, 6], [22, 8]]) for (let i = 0; i < count; i++) {
      const a = (i / count) * 2 * Math.PI;
      if (hit(e.clientX + Math.cos(a) * radius, e.clientY + Math.sin(a) * radius)) return;
    }
  };
  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointerup', up);
  return () => { canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointerup', up); };
}
