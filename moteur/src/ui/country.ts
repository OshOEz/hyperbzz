// The map of France of the game: every line, and the halts that have their village. Two screens share it: pages/carte.ts, where a village is a link, and ui/flock.ts, where the bees fly over it.
import { unpack, type Country, type Halt } from '../../../commun/country.ts';
import type { Texts } from '../../../commun/i18n.ts';
import { boxOf, createAtlas, flat, lettering, pathOf, type Box, type Point, type Scene } from '../pages/atlas.ts';
import { drawer, make, SVG } from '../pages/draw.ts';

const CLOSEST = 20, NAMED = 2, ALL = 7; // pixels for a kilometre; times France from which the villages have their names too, where no line passes under them, and from which all have
const TOUCH = 22, PLAIN = 12;  // pixels: what a finger can mean; a large town this near is the one it means
const CITY = 5, VILLAGE = 3.5, SMALL = 2; // pixels: the last, for a village without its name yet

/** Draws the map that `read` gives: the two files that both screens need. */
export async function readCountry(read: <T>(path: string) => Promise<T>): Promise<{ country: Country; france: Point[][] }> {
  const [country, france] = await Promise.all([read<Country>('carte.json'), read<Point[][]>('france.json').catch(() => [])]); // without its outline, the lines still tell France
  return { country, france };
}

/** `tip`: what is written beside a mark, under a mouse or with the focus. */
type Pinned = { node: SVGElement; at: Point; tip(box: HTMLElement): void };
/**
 * `link`: the address of a village; without it nothing on the map can be followed. `draw`: what a screen adds, at each move, before the names: it gives the boxes that no name may cover.
 * `tap`: a touch or a click that stays still.
 */
export function createCountry(texts: Texts, label: string, { country, france }: Awaited<ReturnType<typeof readCountry>>, { link, draw, tap }: { link?(halt: Halt): string; draw?(scene: Scene): Box[]; tap?(at: Point): void }) {
  let scene: Scene | null = null, finger = false, given = false, shown: Pinned | null = null, marks: Pinned[] = [];
  const ways = country.ways.map(({ way }) => unpack(way).map(flat)), halts = country.halts.map(halt => ({ halt, at: flat(unpack(halt.at)[0]), r: halt.city ? CITY : VILLAGE }));

  const atlas = createAtlas(texts, label, france, { draw: paint, tap: touched }, CLOSEST), { stage } = atlas, map = stage.querySelector('svg')!;
  map.setAttribute('role', 'group'); // what is on it can be reached: it is no picture
  stage.className = 'stage country';
  for (const name of ['way under', 'way over']) atlas.ground('path', '', { class: name, d: ways.map(pathOf).join('') });
  /** Marks that stay from one move to the next: they keep the focus. */
  const layer = (name: string) => { const node = map.appendChild(document.createElementNS(SVG, 'g')); node.setAttribute('class', name); return node; };
  const dots = layer('halts'), large = layer('halts'), box = make(stage, 'div', '', 'tip');
  box.hidden = true; box.setAttribute('aria-hidden', 'true'); // a mark says the same by its name

  const put = ({ node, at }: Pick<Pinned, 'node' | 'at'>) => { const [x, y] = scene!.at(at); node.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); };
  /** Beside its mark, on the side that has room. */
  function place(): void {
    if (!shown || !scene) return;
    const [x, y] = scene.at(shown.at), { width, height } = scene.size, { offsetWidth: w, offsetHeight: h } = box;
    box.style.translate = `${Math.max(8, Math.min(width - w - 8, x - w / 2))}px ${y - h - 16 > 8 ? y - h - 16 : Math.min(height - h - 8, y + 18)}px`;
  }
  const hide = (pinned?: Pinned) => { if (!pinned || shown === pinned) { shown = null; box.hidden = true; } };
  function tell(pinned: Pinned): void { shown = pinned; box.replaceChildren(); box.hidden = false; pinned.tip(box); place(); }
  /** A mark that says what it is under a mouse and with the focus. Off the screen, the focus brings it back. */
  function pin(pinned: Pinned): void {
    const { node, at } = pinned;
    node.addEventListener('pointerenter', event => { if ((event as PointerEvent).pointerType === 'mouse') tell(pinned); });
    node.addEventListener('pointerleave', () => hide(pinned));
    node.addEventListener('focus', () => {
      if (finger) return; // a finger has its own answer
      const [x, y] = scene!.at(at), { width, height } = scene!.size;
      if (x < 20 || y < 20 || x > width - 20 || y > height - 20) { if (given) return; atlas.show([...at, ...at], scene!.view.k); }
      tell(pinned);
    });
    node.addEventListener('blur', () => hide(pinned));
    if (scene) put(pinned);
  }

  /** Gives the focus back to a mark, without a move of the map: nobody asked to go there. */
  const refocus = (node: SVGElement) => { given = true; node.focus({ preventScroll: true }); given = false; };

  marks = halts.map(({ halt, at, r }) => {
    const { name, place, city } = halt, node = (city ? large : dots).appendChild(document.createElementNS(SVG, link ? 'a' : 'g')), inside = drawer(node);
    node.setAttribute('class', city ? 'halt city' : 'halt');
    if (link) { node.setAttribute('href', link(halt)); node.setAttribute('aria-label', name === place ? name : `${place}, ${name}`); if (city) node.setAttribute('tabindex', '1'); } // the large towns are drawn last, over the villages around them, and a keyboard meets them first
    inside('circle', '', { class: 'hit', r: r + 6 }); inside('circle', '', { class: 'dot', r });
    const mark: Pinned = { node, at, tip(box) { make(box, 'b', city ? place : name); if (name !== place) make(box, 'span', city ? name : place); } };
    pin(mark);
    return mark;
  });
  map.addEventListener('dragstart', event => event.preventDefault()); // the map moves, not the address under the finger
  map.addEventListener('pointerdown', event => { finger = event.pointerType !== 'mouse'; }, { capture: true });
  map.addEventListener('keydown', () => { finger = false; }, { capture: true });
  map.addEventListener('click', event => { if (finger && event.detail) event.preventDefault(); }); // `touched` has found the nearest one, and not the last one drawn. A key has no `detail`

  function touched(at: Point): void {
    tap?.(at);
    if (!link || !finger || !scene) return;
    const near = halts.map(one => { const [x, y] = scene!.at(one.at); return { ...one, far: Math.hypot(x - at[0], y - at[1]) }; }).filter(({ far }) => far < TOUCH).sort((a, b) => a.far - b.far), sure = near.find(({ halt, far }) => halt.city && far < PLAIN) ?? (near.length === 1 || atlas.view().k > CLOSEST * 0.99 ? near[0] : null);
    if (sure) location.assign(link(sure.halt)); else if (near.length) atlas.show(boxOf(near.map(({ at }) => at))); // several under one finger: nearer, they part
  }

  function paint(now: Scene): void {
    scene = now;
    if (!marks.length) return; // not all is made yet
    marks.forEach(put);
    const { size, at, covered, zoom, marks: over } = now, outside = ([x, y]: Point) => x < -20 || y < -20 || x > size.width + 20 || y > size.height + 20;
    const names = lettering(size, [...covered, ...draw?.(now) ?? []]), large = size.width > 700 || zoom > 1.5;
    for (const way of ways) names.along(way.map(at));
    const near = zoom > NAMED, seen = halts.map(({ halt, at: ground, r }) => ({ halt, r, dot: at(ground) })).filter(({ halt, dot }) => (halt.city || near) && !outside(dot));
    for (const { dot, r } of seen) names.keep(dot, r);
    for (const { halt: { city, name, place }, dot, r } of seen) names.town(city ? place : name, dot, r, city ? (large ? 18 : 15) : 14, true, city || zoom > ALL);
    if (dots.dataset.near !== String(near)) { dots.dataset.near = String(near); for (const { node } of marks) if (node.parentNode === dots) node.querySelector('.dot')!.setAttribute('r', String(near ? VILLAGE : SMALL)); }
    for (const { text, x, y, anchor, size: px } of names.names) over('text', text, { x, y, 'text-anchor': anchor, 'font-size': px });
    place();
  }
  atlas.redraw();
  return { atlas, stage, layer, pin, put, hide, refocus };
}
