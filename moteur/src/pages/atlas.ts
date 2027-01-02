// A map that is moved and enlarged, for the maintainer's panel and the maps of the game: France on the lavender paper, and what a page draws over it. The ground is scaled as a
// whole; marks and names are placed again in pixels at each move, so they keep their size (semantic zoom).
import { t, type Texts } from '../../../commun/i18n.ts';
import { lambert93 } from '../../../commun/line.ts';
import { drawer, make, SVG } from './draw.ts';

/** Kilometres on the ground, south down; or pixels on the screen; or a longitude and a latitude for what comes from referentiel/. */
export type Point = [number, number];
export type Box = [left: number, top: number, right: number, bottom: number];
/** `k`: pixels for one kilometre. A point of the ground is at `k` times itself, plus `x` and `y`. */
export type View = { k: number; x: number; y: number };
export type Size = { width: number; height: number };
type Free = { top: number; right: number; bottom: number; left: number };

const NORTH = 7_200_000;
/** From Lambert-93 metres, the projection of the tiles: here one of them is a square. */
export const flat = ({ x, y }: { x: number; y: number }): Point => [x / 1000, (NORTH - y) / 1000];
export const spot = ([lon, lat]: Point): Point => { const [x, y] = lambert93(lon, lat); return flat({ x, y }); };
export const pathOf = (points: Point[]): string => (points.length ? `M${points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}` : '');
export const boxOf = (points: Point[]): Box => points.reduce<Box>(([a, b, c, d], [x, y]) => [Math.min(a, x), Math.min(b, y), Math.max(c, x), Math.max(d, y)], [Infinity, Infinity, -Infinity, -Infinity]);

const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));
export function fit([left, top, right, bottom]: Box, { width, height }: Size, free: Free, closest: number): View {
  const w = Math.max(1, width - free.left - free.right), h = Math.max(1, height - free.top - free.bottom), k = Math.min(closest, w / (right - left), h / (bottom - top));
  return { k, x: free.left + w / 2 - k * (left + right) / 2, y: free.top + h / 2 - k * (top + bottom) / 2 };
}
export function zoomed(view: View, factor: number, [x, y]: Point, furthest: number, closest: number): View {
  const k = clamp(view.k * factor, furthest, closest), by = k / view.k;
  return { k, x: x - (x - view.x) * by, y: y - (y - view.y) * by };
}
export const held = ({ k, x, y }: View, [left, top, right, bottom]: Box, { width, height }: Size): View => ({ k, x: clamp(x, width / 2 - k * right, width / 2 - k * left), y: clamp(y, height / 2 - k * bottom, height / 2 - k * top) });

/** Point clustering on a grid: gives the ranks of the points, those closer than `reach` pixels to the first of a group with it. Nothing depends on where the map is, only on how near. */
export function cluster(points: Point[], k: number, reach: number): number[][] {
  const groups: number[][] = [], cells = new Map<string, number[][]>();
  points.forEach(([x, y], i) => {
    const column = Math.floor(x * k / reach), row = Math.floor(y * k / reach);
    for (let a = column - 1; a <= column + 1; a++) for (let b = row - 1; b <= row + 1; b++) {
      const near = cells.get(`${a} ${b}`)?.find(([first]) => Math.hypot(points[first][0] - x, points[first][1] - y) * k < reach);
      if (near) { near.push(i); return; }
    }
    const group = [i], cell = `${column} ${row}`;
    groups.push(group); cells.set(cell, [...(cells.get(cell) ?? []), group]);
  });
  return groups;
}

type Anchor = 'start' | 'middle' | 'end';
/** `x`: where its `anchor` is, on the side of its dot, so a name narrower than its box still touches it. */
export type Name = { text: string; dot: Point; x: number; y: number; anchor: Anchor; size: number; box: Box };
/** How far a point is from a box, 0 inside. */
const gap = ([x0, y0, x1, y1]: Box, [x, y]: Point) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
const LETTER = 0.52, TALL = 0.9, EDGE = 10; // the letters of admin.css for each pixel of their size, a little wide; and the frame of the map
/** Writes names where there is room, the first asked for first: what finds none is not written. `taken`: what no name may cover. */
export function lettering({ width, height }: Size, taken: Box[] = []) {
  const boxes = [...taken], lines: Box[] = [], dots: Point[] = [], names: Name[] = [], around = ([x, y]: Point, r: number): Box => [x - r, y - r, x + r, y + r];
  const over = (box: Box, others: Box[]) => others.some(b => box[0] < b[2] && b[0] < box[2] && box[1] < b[3] && b[1] < box[3]);
  const free = (box: Box) => box[0] >= EDGE && box[1] >= EDGE && box[2] <= width - EDGE && box[3] <= height - EDGE && !over(box, boxes);
  function write(text: string, dot: Point, size: number, wide: number, corners: [...Point, Anchor][], must: boolean): boolean {
    const spots = corners.map(([x, y, anchor]) => ({ anchor, box: [x, y, x + wide, y + size * TALL] as Box })).filter(({ box: one }) => free(one) && dots.every(other => gap(one, other) >= gap(one, dot))); // nearer to another dot, it would be read as that town's name
    const found = spots.find(({ box: one }) => !over(one, lines)) ?? (must ? spots[0] : undefined); // over a line, it still reads: better than no name
    if (found) { const { anchor, box } = found; boxes.push(box); names.push({ text, dot, size, anchor, x: anchor === 'start' ? box[0] : anchor === 'end' ? box[2] : (box[0] + box[2]) / 2, y: box[1] + size * 0.72, box }); }
    return !!found;
  }
  return {
    names,
    /** No name will cover this line, seen on the screen, while it has room elsewhere. */
    along(points: Point[]): void {
      let last: Point | null = null;
      for (const point of points) { // a box each few pixels
        const from: Point = last ?? point, steps = Math.max(1, Math.floor(Math.hypot(point[0] - from[0], point[1] - from[1]) / 6));
        if (last && Math.hypot(point[0] - last[0], point[1] - last[1]) < 6) continue;
        for (let i = 1; i <= steps; i++) { const [x, y] = [from[0] + (point[0] - from[0]) * i / steps, from[1] + (point[1] - from[1]) * i / steps]; if (x > 0 && y > 0 && x < width && y < height) lines.push(around([x, y], 2)); }
        last = point;
      }
    },
    /** No name will cover this dot, nor be taken for its own. */
    keep(dot: Point, r: number): void { boxes.push(around(dot, r)); dots.push(dot); },
    /** Beside its dot, of radius `r`. `kept`: the dot has its place already. `must`: over a line rather than nowhere. */
    town(text: string, dot: Point, r: number, size: number, kept = false, must = kept): boolean {
      const [x, y] = dot, wide = text.length * size * LETTER, tall = size * TALL, right = x + r + 3, left = x - r - 3 - wide, middle = x - wide / 2, up = y - r - 1 - tall, down = y + r + 1;
      if (!kept && (!free(around(dot, r)) || names.some(name => gap(name.box, dot) < gap(name.box, name.dot)))) return false;
      const written = write(text, dot, size, wide, [[right, y - tall / 2, 'start'], [left, y - tall / 2, 'end'], [right - 3, up, 'start'], [right - 3, down, 'start'], [middle, down, 'middle'], [middle, up, 'middle'], [left + 3, up, 'end'], [left + 3, down, 'end']], must);
      if (written && !kept) this.keep(dot, r);
      return written;
    },
    /** The first of `spots` with room for a disc of radius `r`, null without one. */
    badge(spots: Point[], r: number): Point | null { const at = spots.find(one => free(around(one, r))); if (at) boxes.push(around(at, r)); return at ?? null; },
  };
}

export type Scene = { view: View; size: Size; at(ground: Point): Point; marks: ReturnType<typeof drawer>; covered: Box[]; zoom: number };
type Hooks = { draw(scene: Scene): void; tap(point: Point): void; moved?(): void };
const CLOSEST = 60, STEP = 1.8, SLIDE = 320, STILL = 6; // pixels for a kilometre, times nearer for each touch of a button, milliseconds, pixels
const PAD = 34, WIDE = 700; // pixels: around what is shown; from there on the card is on the side
const NEAR = 6; // times France
const FRANCE: Box = [99, 88, 1243, 1154]; // when its outline could not be read

/** `france`: closed rings of longitudes and latitudes. `label`: what the drawing is, for whoever does not see it. `moved`: somebody took the map. `closest`: pixels for a kilometre, at most. */
export function createAtlas(texts: Texts, label: string, france: Point[][], { draw, tap, moved }: Hooks, closest = CLOSEST) {
  const say = (key: string) => t(texts, `admin.${key}`), stage = document.createElement('div'), map = stage.appendChild(document.createElementNS(SVG, 'svg'));
  stage.className = 'stage';
  map.setAttribute('role', 'img'); map.setAttribute('aria-label', label);
  const rings = france.map(ring => ring.map(spot)), country = rings.length ? boxOf(rings.flat()) : FRANCE, layer = (name: string) => { const node = map.appendChild(document.createElementNS(SVG, 'g')); node.setAttribute('class', name); return node; };
  const world = layer('ground'), over = layer('marks'), frame = layer('frame'), ground = drawer(world);
  if (rings.length) for (const name of ['shore', 'land']) ground('path', '', { class: name, d: `${rings.map(pathOf).join('Z')}Z` });

  const zoom = make(stage, 'div', '', 'tools zoom'), views = make(stage, 'div', '', 'tools views'), card = make(stage, 'section', '', 'card');
  card.hidden = true; card.tabIndex = -1;
  let size: Size = { width: 0, height: 0 }, view: View = { k: 0, x: 0, y: 0 }, goal: (() => View) | null = null, slide = 0, opening: Box | null = null;
  const free = (laid = !card.hidden): Free => {
    const around = { top: PAD, right: PAD, bottom: size.width > WIDE || laid ? PAD : 2 * PAD, left: PAD }; // on a phone, above the buttons
    if (laid) { const { width, height } = card.getBoundingClientRect(); if (size.width > WIDE) around.right += width + 60; else around.bottom += height; }
    return around;
  };
  const whole = () => fit(country, size, { top: 14, right: 14, bottom: 14, left: 14 }, closest), furthest = () => whole().k;
  /** No nearer than as it opened: there, one finger is for the page. */
  const opened = () => view.k <= 1.001 * Math.max(furthest(), opening ? fit(opening, size, free(false), closest).k : 0);

  function paint(next: View): void {
    const far = whole();
    view = next.k <= far.k ? far : held(next, country, size);
    world.setAttribute('transform', `translate(${view.x} ${view.y}) scale(${view.k})`);
    map.style.touchAction = opened() ? 'pan-y' : 'none';
    over.replaceChildren(); frame.replaceChildren();
    const covered = [zoom, views, card].filter(({ hidden }) => !hidden).map(({ offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h }): Box => [x - 4, y - 4, x + w + 4, y + h + 4]);
    const unit = [200, 100, 50, 20, 10, 5, 2, 1].find(km => km * view.k < 130) ?? 1, bar = unit * view.k, x = size.width - 20 - bar, y = size.height - 20;
    covered.push([x - 6, y - 24, x + bar + 6, y + 6]);
    draw({ view, size, at: ([a, b]) => [a * view.k + view.x, b * view.k + view.y], marks: drawer(over), covered, zoom: view.k / far.k });
    const edge = drawer(frame), rect = (inset: number, name: string) => edge('rect', '', { class: name, x: inset, y: inset, width: Math.max(0, size.width - 2 * inset), height: Math.max(0, size.height - 2 * inset) });
    rect(2.5, 'margin'); rect(2.5, 'degrees'); rect(5.5, 'line');
    edge('path', '', { class: 'scale', d: `M${x} ${y}h${bar}` }); edge('path', '', { class: 'scale half', d: `M${x + bar / 2} ${y}h${bar / 2 - 1.5}` });
    edge('text', `${unit} km`, { x: x + bar, y: y - 8, 'text-anchor': 'end' });
  }
  /** Goes there; at once for whoever asked for less motion. */
  function glide(to: () => View): void {
    cancel(); goal = to;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !view.k) { paint(to()); return; }
    const from = view, start = performance.now(), end = to();
    const step = (now: number) => {
      const part = clamp((now - start) / SLIDE, 0, 1), ease = part * (2 - part), mix = (key: keyof View) => from[key] + (end[key] - from[key]) * ease;
      paint(part < 1 ? { k: mix('k'), x: mix('x'), y: mix('y') } : end);
      if (part < 1) slide = requestAnimationFrame(step);
    };
    slide = requestAnimationFrame(step);
  }
  const cancel = () => { if (slide) cancelAnimationFrame(slide); slide = 0; };
  /** By hand: what was shown is no longer kept in view. */
  const take = (next: View) => { cancel(); goal = null; paint(next); };
  const show = (box: Box, nearest = closest) => glide(() => fit(box, size, free(), nearest));

  function measure(): void {
    const { width, height } = stage.getBoundingClientRect(), old = size, middle: Point = view.k ? [(old.width / 2 - view.x) / view.k, (old.height / 2 - view.y) / view.k] : [0, 0];
    if (width < 50 || height < 50) return; // on a tab that is not open
    const first = !view.k, home = view.k && old.width ? view.k <= fit(country, old, { top: 14, right: 14, bottom: 14, left: 14 }, closest).k : true;
    size = { width, height };
    if (goal) { cancel(); paint(goal()); } else if (first || home) paint(whole()); else paint({ k: view.k, x: width / 2 - middle[0] * view.k, y: height / 2 - middle[1] * view.k });
  }

  // Fingers and mouse
  const fingers = new Map<number, Point>();
  let grip = { view, x: 0, y: 0, apart: 0 }, still = true;
  const place = ({ clientX, clientY }: MouseEvent): Point => { const { left = 0, top = 0 } = map.getBoundingClientRect(); return [clientX - left, clientY - top]; };
  const hold = () => { const [a, b] = fingers.values(); return b ? { view, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, apart: Math.hypot(a[0] - b[0], a[1] - b[1]) } : { view, x: a[0], y: a[1], apart: 0 }; };
  map.addEventListener('pointerdown', event => { if (event.button) return; cancel(); if (!fingers.size) still = true; else still = false; fingers.set(event.pointerId, place(event)); grip = hold(); });
  map.addEventListener('pointermove', event => {
    if (!fingers.has(event.pointerId)) return;
    if (event.buttons === 0) { fingers.delete(event.pointerId); return; } // a mouse let go outside the map
    fingers.set(event.pointerId, place(event));
    const now = hold(), { view: from, x, y, apart } = grip;
    if (still && fingers.size < 2 && Math.hypot(now.x - x, now.y - y) < STILL) return;
    const first = still;
    still = false;
    for (const id of fingers.keys()) map.setPointerCapture(id); // not before: a touch that stays still is for the link under it
    if (event.pointerType === 'touch' && fingers.size < 2 && opened()) return; // the browser scrolls the page with it
    if (first) moved?.();
    take(zoomed({ k: from.k, x: from.x + now.x - x, y: from.y + now.y - y }, apart && now.apart ? now.apart / apart : 1, [now.x, now.y], furthest(), closest));
  });
  map.addEventListener('pointerup', event => { if (fingers.delete(event.pointerId) && !fingers.size && still) tap(place(event)); if (fingers.size) grip = hold(); });
  map.addEventListener('pointercancel', event => { fingers.delete(event.pointerId); if (fingers.size) grip = hold(); });
  for (const name of ['touchstart', 'touchmove'] as const) map.addEventListener(name, event => { if (event.touches.length > 1 && event.cancelable) event.preventDefault(); }, { passive: false }); // two fingers are for the map, never for the page
  map.addEventListener('wheel', event => {
    const next = zoomed(view, Math.exp(-event.deltaY * (event.deltaMode ? 16 : 1) / (event.ctrlKey ? 120 : 400)), place(event), furthest(), closest);
    if (next.k === view.k) return; // no further: the page scrolls again
    event.preventDefault(); moved?.(); take(next);
  }, { passive: false });

  const button = (parent: HTMLElement, text: string, act: () => void) => { const one = make(parent, 'button', text); one.type = 'button'; one.onclick = act; return one; };
  const nearer = (factor: number) => { const from = view, middle: Point = [size.width / 2, size.height / 2]; glide(() => zoomed(from, factor, middle, furthest(), closest)); };
  button(zoom, '+', () => nearer(STEP)).ariaLabel = say('zoomIn');
  button(zoom, '−', () => nearer(1 / STEP)).ariaLabel = say('zoomOut');
  button(views, say('france'), () => { moved?.(); glide(whole); });

  new ResizeObserver(measure).observe(stage);
  measure();
  return {
    stage, card, ground,
    /** One more button beside « France ». */
    offer: (text: string, act: () => void) => button(views, text, () => { moved?.(); act(); }),
    show,
    /** What the map opens on, when it is not the whole of France. */
    start(box: Box): void { opening = box; show(box); },
    /** Brings a point to the middle, no further than now and near enough to tell where it is. */
    centre(point: Point): void { const k = Math.max(view.k, NEAR * furthest()); show([...point, ...point], k); },
    /** The card, empty but for its title and the button that closes it. It takes the focus; `close` hides it and gives the focus back. */
    open(title: string, close: () => void): void {
      card.replaceChildren(); card.hidden = false; card.ariaLabel = title;
      make(card, 'h2', title);
      button(card, '×', close).ariaLabel = say('close'); card.querySelector('button')!.className = 'shut';
      card.focus({ preventScroll: true });
      stage.scrollIntoView({ block: 'nearest' }); // on a phone the list is under the map
    },
    redraw: () => { if (view.k) paint(view); },
    view: () => view,
    closest,
  };
}
