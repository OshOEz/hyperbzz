// « La cartographie »: the network of France leg by leg, the tiles that are really made, what they weigh, and the list that says the same.
import type { Coverage } from '../../../commun/api.ts';
import { stateOf, STATES, type Leg, type Network, type Route, type State } from '../../../commun/network.ts';
import { wrong } from '../ui/birth.ts';
import { boxOf, createAtlas, lettering, pathOf, spot, type Box, type Name, type Point, type Scene, type Size } from './atlas.ts';
import type { Ground } from './bees.ts';
import { drawer, make, SVG } from './draw.ts';
import type { Words } from './words.ts';

/** The ground of a tile, from its name: the Lambert-93 kilometres of its south-west corner. */
export function squareOf(key: string): Box { const [x, y] = key.split('_').map(Number); return [x, 7199 - y, x + 1, 7200 - y]; }

const DOT = 3.2, BADGE = 10; // pixels
/** The names of the towns and the numbers of the routes that find room, the most useful first: the list has the others. */
export function namesOf({ towns, routes }: Network, at: (ground: Point) => Point, size: Size, covered: Box[], zoom: number): { names: Name[]; badges: { number: number; at: Point }[] } {
  const place = new Map(Object.entries(towns).map(([name, point]) => [name, at(spot(point))])), inside = (name: string) => { const [x, y] = place.get(name)!; return x > 0 && y > 0 && x < size.width && y < size.height; };
  const made = routes.flatMap(({ legs }) => legs).filter(({ state }) => state !== 'todo'), ends = made.flatMap(({ from, to }) => [from, to]).filter((name, _, all) => all.filter(one => one === name).length === 1); // where what is made begins and stops
  const goal = routes.slice(0, 1).map(({ legs }) => legs.at(-1)!.to); // Valensole, where every bee goes: first served, however much is made
  const main = [...new Set([...goal, ...ends, ...routes.map(({ legs }) => legs[0].from)])].filter(inside), letters = lettering(size, covered), badges: { number: number; at: Point }[] = [], large = size.width > 700 || zoom > 1.5;
  for (const { from, to } of made) letters.along([place.get(from)!, place.get(to)!]);
  for (const name of main) letters.keep(place.get(name)!, DOT);
  for (const name of main) letters.town(name, place.get(name)!, DOT, large ? 16 : 13, true);
  for (const { number, legs } of routes) {
    const free = letters.badge(legs.toSorted((a, b) => b.km - a.km).flatMap(({ from, to }) => { const [ax, ay] = place.get(from)!, [bx, by] = place.get(to)!; return [0.5, 0.35, 0.65, 0.42, 0.58, 0.27, 0.73].map((part): Point => [ax + (bx - ax) * part, ay + (by - ay) * part]); }), BADGE);
    if (free) badges.push({ number, at: free });
  }
  if (large) for (const name of place.keys()) if (!main.includes(name) && inside(name)) letters.town(name, place.get(name)!, DOT, 14);
  return { names: letters.names, badges };
}

/** `read`: what the server knows of the tiles, or the code of what went wrong. */
export function createCoverage(words: Words, { journeys, towns, network, france }: Ground, read: () => Promise<Coverage | string>) {
  const { texts, say, figure, weight } = words, routes = network?.routes ?? [], legs = routes.flatMap(route => route.legs), label = (state: State | 'underway') => say(`state.${state}`), sum = (some: Leg[]) => some.reduce((all, { km }) => all + km, 0), long = (km: number) => say('km', { km: figure(km) });
  const view = document.createElement('div'), figures = make(view, 'div', '', 'figures'), error = make(view, 'p', '', 'error'), body = make(view, 'div', '', 'body');
  view.className = 'view';
  let told: Coverage | null = null, asking = false, chosen: Route | null = null, opener: HTMLElement | null = null;

  // The kilometres: a bar, and the key of the strokes with the figures.
  const roads = make(figures, 'section', '', 'roads'), bar = make(roads, 'div', '', 'bar'), key = make(roads, 'ul', '', 'key');
  bar.setAttribute('aria-hidden', 'true');
  const stroke = (parent: HTMLElement, name: string) => { const sample = parent.appendChild(document.createElementNS(SVG, 'svg')); sample.setAttribute('viewBox', '0 0 36 12'); sample.setAttribute('class', 'stroke'); sample.setAttribute('aria-hidden', 'true'); return drawer(sample)('path', '', { class: name, d: 'M2 6H34' }); };
  if (network) for (const state of STATES.toReversed()) {
    const km = sum(legs.filter(leg => leg.state === state)), row = make(key, 'li');
    stroke(row, `way ${state}`); make(row, 'strong', long(km)); make(row, 'span', say(`kmState.${state}`));
    if (km) make(bar, 'i', '', state).style.flexGrow = String(km);
  } else make(roads, 'p', say('networkMissing'));
  const land = make(figures, 'section', '', 'land'), facts = make(land, 'dl');

  const atlas = createAtlas(texts, network ? say('networkMap', { count: routes.length, states: [...STATES, 'underway' as const].map(state => ({ state: label(state), count: routes.filter(route => stateOf(route) === state).length })).filter(({ count }) => count).map(one => say('stateCount', one)).join(', ') }) : say('networkMissing'), france, { draw, tap }), { card, ground } = atlas;
  body.append(atlas.stage);
  const corridors = drawer(ground('g')), glow = ground('path', '', { class: 'chosen' });
  const lines = network ? routes.flatMap(route => route.legs.map(leg => {
    const ends = [leg.from, leg.to].map(name => spot(network.towns[name])), path = ground('path', '', { class: `way ${leg.state}`, d: pathOf(ends) });
    drawer(path)('title', `${titleOf(route)}. ${toldOf(leg)}`);
    return { route, ends };
  })) : [];
  function titleOf({ number, name }: Route): string { return say('route', { number, name }); }
  function toldOf({ from, to, km, state }: Leg): string { return say('leg', { from, to, state: label(state), km: figure(km) }); }

  const side = make(body, 'section', '', 'side'), list = make(side, 'ul', '', 'rows'), opened = make(list, 'li', '', 'made'), made = make(list, 'li', '', 'made');
  const open = towns.filter(town => town.open);
  make(opened, 'h3', say('openTowns', { count: open.length, total: towns.length })); const openList = make(opened, 'ul');
  for (const { id, name } of open) { const row = make(openList, 'li', '', 'town'), line = journeys.get(id)?.line; make(row, 'strong', name); make(row, 'span', line ? say('journey', { km: figure(line.length / 1000), version: line.version }) : say('journeyMissing')); }
  make(made, 'h3', say('made')); const corridorsList = make(made, 'ul');
  const items = new Map(routes.map(route => {
    const item = make(list, 'li', '', 'road'), button = make(item, 'button', '', 'route');
    button.type = 'button';
    make(button, 'b', String(route.number), `badge ${stateOf(route)}`); make(button, 'strong', route.name); make(button, 'span', say('stateKm', { state: label(stateOf(route)), km: figure(sum(route.legs)) }));
    button.onclick = () => choose(route);
    writeLegs(item, route);
    return [route, { item, button }];
  }));
  function writeLegs(parent: HTMLElement, { legs }: Route): void {
    const all = make(parent, 'ul');
    for (const leg of legs) { const row = make(all, 'li', '', 'leg'); stroke(row, `way ${leg.state}`); make(row, 'span', toldOf(leg)); }
  }

  function draw({ size, at, marks, covered, zoom }: Scene): void {
    if (!network) return;
    const { names, badges } = namesOf(network, at, size, covered, zoom);
    for (const { text, dot: [cx, cy], x, y, anchor, size: px } of names) { marks('circle', '', { class: 'town', cx, cy, r: DOT }); marks('text', text, { x, y, 'text-anchor': anchor, 'font-size': px }); }
    for (const { number, at: [cx, cy] } of badges) { marks('circle', '', { class: `badge ${stateOf(routes.find(route => route.number === number)!)}`, cx, cy, r: BADGE - 1 }); marks('text', String(number), { class: 'digits', x: cx, y: cy + 4.5, 'text-anchor': 'middle' }); }
  }
  const TOUCH = 22; // pixels
  function tap([x, y]: Point): void {
    const { k, x: dx, y: dy } = atlas.view(), away = ([[ax, ay], [bx, by]]: Point[]) => { const px = (x - dx) / k, py = (y - dy) / k, part = Math.min(1, Math.max(0, ((px - ax) * (bx - ax) + (py - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); return Math.hypot(ax + part * (bx - ax) - px, ay + part * (by - ay) - py) * k; };
    const near = lines.map(({ route, ends }) => ({ route, far: away(ends) })).filter(({ far }) => far < TOUCH).sort((a, b) => a.far - b.far)[0];
    if (near) choose(near.route); else if (!card.hidden) close();
  }
  function mark(route: Route | null): void {
    if (chosen) items.get(chosen)!.button.setAttribute('aria-current', 'false');
    chosen = route;
    if (route) items.get(route)!.button.setAttribute('aria-current', 'true');
    glow.setAttribute('d', route ? pathOf(waysOf(route)) : '');
  }
  const waysOf = ({ legs }: Route): Point[] => [legs[0].from, ...legs.map(({ to }) => to)].map(name => spot(network!.towns[name]));
  function choose(route: Route): void {
    if (card.hidden) opener = document.activeElement as HTMLElement | null;
    mark(route); atlas.open(titleOf(route), close);
    make(card, 'p', say('stateKm', { state: label(stateOf(route)), km: figure(sum(route.legs)) }), 'status');
    writeLegs(card, route);
    list.scrollTop = items.get(route)!.item.offsetTop;
    atlas.show(boxOf(waysOf(route)));
  }
  function close(): void {
    const last = chosen;
    card.hidden = true; mark(null); atlas.redraw();
    (opener && opener !== document.body ? opener : items.get(last!)!.button).focus({ preventScroll: true });
  }

  function tell({ lines: known, tiles, far, bytes }: Coverage): void {
    words.facts(facts, [[say('tiles'), figure(tiles)], [say('far'), figure(far)], [say('weight'), weight(bytes)]]);
    const boxes = known.map(({ tiles }) => tiles.map(squareOf));
    known.forEach(({ from, to, km, tiles }, i) => {
      corridors('path', '', { class: 'tiles', d: boxes[i].map(([x, y]) => `M${x} ${y}h1v1h-1z`).join('') });
      const button = make(make(corridorsList, 'li'), 'button', '', 'line');
      button.type = 'button';
      stroke(button, 'tiles'); make(button, 'strong', say('fromTo', { from, to })); make(button, 'span', say('lineTiles', { km: figure(km), tiles: figure(tiles.length) }));
      button.onclick = () => { atlas.stage.scrollIntoView({ block: 'nearest' }); showTiles(boxes[i]); };
    });
    atlas.offer(say('tilesShort'), () => showTiles(boxes.flat()));
  }
  const showTiles = (boxes: Box[]) => { if (boxes.length) atlas.show(boxOf(boxes.flatMap(([a, b, c, d]): Point[] => [[a, b], [c, d]]))); };

  return {
    view, show() {},
    escape(): void { if (!card.hidden) close(); },
    /** Somebody looks at it: the tiles are asked for, once. */
    async opened(): Promise<void> {
      if (told || asking) return;
      asking = true;
      const answer = await read();
      asking = false; error.textContent = typeof answer === 'string' ? wrong(texts, answer) : '';
      if (typeof answer !== 'string') tell(told = answer);
    },
  };
}
