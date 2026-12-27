// The map of the network of France: where things go on it, its strokes and their key, and the same thing in a list.
import { t, type Texts } from '../../../commun/i18n.ts';
import { stateOf, STATES, stretchesOf, type Network } from '../../../commun/network.ts';
import type { Language } from '../ui/format.ts';
import { drawer, make, SVG } from './draw.ts';

/** Longitude and latitude, or a place on the drawing. */
export type Point = [number, number];
const WEST = -5.3, NORTH = 51.2, SCALE = 33, FLAT = Math.cos(46.5 * Math.PI / 180); // the drawing of France, in units per degree of latitude
export const MAP = { width: 340, height: 330 };
/** From longitude and latitude. shortcut: degrees stretched once for all of France, a few kilometres off at its edges; project them when something must be measured on it. */
export const spot = ([lon, lat]: Point): Point => [(lon - WEST) * FLAT * SCALE, (NORTH - lat) * SCALE];
export const pathOf = (points: Point[]): string => `M${points.map(point => spot(point).map(v => v.toFixed(1)).join(' ')).join('L')}`;

export type Name = { text: string; dot: Point | null; x: number; y: number; box: [number, number, number, number] };
/** How far a point is from a box, 0 inside. */
const gap = ([x0, y0, x1, y1]: Name['box'], [x, y]: Point) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
const TALL = 9, LETTER = 5.4, DIGIT = 5.2, DOT = 2.5; // the letters of admin.css, a little wide: there is no ruler outside a browser
/** The names of the towns, each with its dot, and the numbers of the routes, the most useful first: what finds no room is left to the list below the map. */
export function namesOf({ towns, routes }: Network): Name[] {
  const made = routes.flatMap(stretchesOf).filter(({ state }) => state !== 'todo'), main = new Set([...made.flatMap(one => [one.towns[0], one.towns.at(-1)!]), ...routes.map(({ legs }) => legs[0].from)]);
  const around = ([x, y]: Point): Name['box'] => [x - DOT, y - DOT, x + DOT, y + DOT], taken = [...main].map(name => around(spot(towns[name]))), dots = [...main].map(name => spot(towns[name])), names: Name[] = []; // the dot of a main town keeps its place
  const free = (box: Name['box']) => box[0] >= 0 && box[1] >= 0 && box[2] <= MAP.width && box[3] <= MAP.height && !taken.some(b => box[0] < b[2] && b[0] < box[2] && box[1] < b[3] && b[1] < box[3]);
  const write = (text: string, dot: Point | null, width: number, corners: Point[]) => {
    const boxes: Name['box'][] = corners.map(([x, y]) => [x, y, x + width, y + TALL]), box = boxes.find(one => free(one) && (!dot || dots.every(other => gap(one, other) >= gap(one, dot)))); // nearer to another dot, it would be read as that town's name
    if (!box) return;
    taken.push(box); names.push({ text, dot, x: box[0], y: box[3] - 2, box });
    if (dot) { taken.push(around(dot)); dots.push(dot); }
  };
  const town = (name: string) => {
    const [x, y] = spot(towns[name]), width = name.length * LETTER, right = x + 4, left = x - 4 - width, middle = x - width / 2, up = y - 12, down = y + 3;
    if (!main.has(name) && (!free(around([x, y])) || names.some(({ dot, box }) => dot && gap(box, [x, y]) < gap(box, dot)))) return;
    write(name, [x, y], width, [[right, y - 5], [right - 2, up], [right - 2, down], [left, y - 5], [middle, down], [middle, up], [left + 2, up], [left + 2, down]]);
  };
  main.forEach(town);
  for (const { number, legs } of routes) {
    const width = String(number).length * DIGIT;
    write(String(number), null, width, legs.toSorted((a, b) => b.km - a.km).flatMap(({ from, to }) => {
      const [ax, ay] = spot(towns[from]), [bx, by] = spot(towns[to]);
      return [0.5, 0.35, 0.65].map((part): Point => [ax + (bx - ax) * part - width / 2, ay + (by - ay) * part - TALL / 2]);
    }));
  }
  for (const name of Object.keys(towns)) if (!main.has(name)) town(name);
  return names;
}

/** The map, the key of its strokes, and the list that says the same without the drawing: to put in the page in this order. `france`: closed rings of longitudes and latitudes. */
export function drawNetwork(texts: Texts, lang: Language, network: Network, france: Point[][]): { map: SVGSVGElement; key: HTMLElement; list: HTMLElement } {
  const say = (key: string, values?: Record<string, string | number>) => t(texts, `admin.${key}`, values), { towns, routes } = network;
  const figure = new Intl.NumberFormat(lang, { maximumFractionDigits: 0 }), km = (all: { km: number }[]) => figure.format(all.reduce((sum, one) => sum + one.km, 0));
  const legs = routes.flatMap(route => route.legs), label = (state: string) => say(`state.${state}`), title = ({ number, name }: { number: number; name: string }) => say('route', { number, name });
  const counts = [...STATES, 'underway' as const].map(state => ({ state: label(state), count: routes.filter(route => stateOf(route) === state).length })).filter(({ count }) => count);
  const map = document.createElementNS(SVG, 'svg'), draw = drawer(map);
  for (const [name, value] of Object.entries({ class: 'network', role: 'img', viewBox: `0 0 ${MAP.width} ${MAP.height}`, 'aria-label': say('networkMap', { count: routes.length, states: counts.map(one => say('stateCount', one)).join(', ') }) })) map.setAttribute(name, value);
  draw('path', '', { class: 'land', d: france.map(pathOf).join('') });

  const key = document.createElement('ul'), list = document.createElement('ul');
  key.className = 'key'; list.className = 'roads';
  for (const state of STATES) {
    const row = make(key, 'li'), sample = row.appendChild(document.createElementNS(SVG, 'svg'));
    sample.setAttribute('viewBox', '0 0 40 10'); sample.setAttribute('aria-hidden', 'true');
    drawer(sample)('path', '', { class: `way ${state}`, d: 'M2 5H38' });
    make(row, 'span', say('stateKm', { state: label(state), km: km(legs.filter(leg => leg.state === state)) }));
  }
  for (const route of routes) {
    const row = make(list, 'li'), stretches = stretchesOf(route), way = (names: string[]) => names.join(' → ');
    make(row, 'strong', title(route));
    make(row, 'span', say('stateKm', { state: label(stateOf(route)), km: km(route.legs) }));
    for (const stretch of stretches) {
      const told = say('stretch', { towns: way(stretch.towns), state: label(stretch.state), km: km([stretch]) });
      make(row, 'span', stretches.length > 1 ? told : way(stretch.towns));
      drawer(draw('path', '', { class: `way ${stretch.state}`, d: pathOf(stretch.towns.map(town => towns[town])) }))('title', `${title(route)}, ${told}`);
    }
  }
  for (const { text, dot, x, y } of namesOf(network)) {
    if (dot) draw('circle', '', { cx: dot[0], cy: dot[1], r: 1.8 });
    draw('text', text, { x, y, class: dot ? 'town' : 'road' });
  }
  return { map, key, list };
}
