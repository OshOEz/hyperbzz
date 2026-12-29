// What stands under a place of the lines that bees fly, from the real tiles: for the tests, and for outils/auberges.mjs.
import { readFileSync } from 'node:fs';
import { PerspectiveCamera } from 'three';
import type { Route } from '../../../commun/journey.ts';
import type { Sites } from '../../../commun/kinds.ts';
import type { Line, Village } from '../../../commun/line.ts';
import type { Grid } from '../../../commun/tile.ts';
import { tileKey } from '../../../commun/tile.ts';
import { INN, LOW, aboard, byInn, innOf, roundInn } from '../acts/act.ts';
import { buildTop } from '../build/index.ts';
import { openViews } from '../build/views.ts';
import { ALONG, FARTHEST, RESTING_LOW, follow, origin } from '../camera.ts';
import { placeAt, villageAt } from './station.ts';

const read = <T>(path: string): T => JSON.parse(readFileSync(new URL(`../../../referentiel/${path}`, import.meta.url), 'utf8'));
/** The lines of all the journeys, once each. */
export const FLOWN = [...new Set(read<Route[]>('trajets.json').flatMap(({ parts }) => parts.map(part => part.line)))].map(id => ({ views: openViews(id), villages: read<Village[]>(`lignes/${id}/villages.json`), sites: read<Sites>(`lignes/${id}/sites.json`) }));
const available = new Set(FLOWN.flatMap(({ views }) => [...views.available])), { builtOf, tileOf } = FLOWN[0].views; // a tile is the same file for every line
const REACH = 60; // metres that a tile tells about beyond its edges, see build/top.ts
const tops = new Map<string, Grid | null>();
const topOf = (key: string): Grid | null => tops.get(key) ?? tops.set(key, available.has(key) ? buildTop(tileOf(key)) : null).get(key)!;
/** Altitude of the highest thing there, bridges apart. (x, y) in Lambert-93 metres. */
export function topAt(x: number, y: number): number {
  const keys = new Set([-REACH, REACH].flatMap(dx => [-REACH, REACH].map(dy => tileKey(Math.floor((x + dx) / 1000), Math.floor((y + dy) / 1000)))));
  return Math.max(...[...keys].map(key => { const height = topOf(key)?.height(x, y) ?? NaN; return Number.isNaN(height) ? -Infinity : height; }));
}
/** Metres of air under a station, from the height of the line down, wherever its platform and its inn go. */
export function airUnder(line: Line, s: number): number {
  const { z } = placeAt(line, s, [0, 0, 0]); let least = Infinity;
  for (let right = -10.5; right <= 2; right++) for (let ahead = -4; ahead <= 5; ahead++) { const { x, y } = placeAt(line, s, [right, 0, ahead]); least = Math.min(least, z - topAt(x, y)); }
  return least;
}

const STEP = 5, AIR = 0.5; // metres: between two places, and what must be left there, since the tops are known to 0.6 m
/** The table of blocked.ts for a line: where the inn, or the view at rest around it, would touch something. */
export function stretches(line: Line): [from: number, to: number][] {
  const blocked: [number, number][] = [];
  let clear = 0, inside = false;
  for (let s = 0; s < line.length; s += STEP) {
    const { floor, view } = airAtRest(line, s), free = Math.min(floor, view) >= AIR;
    if (free && inside) blocked.push([clear, s]);
    if (free) clear = s;
    inside = !free;
  }
  if (inside) blocked.push([clear, Math.ceil(line.length)]);
  return blocked;
}

const UNDER_HER = 1.45, camera = new PerspectiveCamera(); // metres from her seat down to the lowest beam of the terrace, see terrace.ts
/** Metres of air under the floor of an inn that hangs at `s`, and under the view at rest there, wherever a drag and a zoom may take it. The tops are known every 4 m: too coarse for a village, which stands among trees; outils/villages.test.mjs looks at its view metre by metre. */
export function airAtRest(line: Line, s: number): { floor: number; view: number } {
  const seat = placeAt(line, s, INN), air = { floor: Infinity, view: Infinity };
  for (const right of [-1.95, -0.75, 0.45, 1.65]) for (let ahead = -1.5; ahead <= 3.3; ahead += 1.2) { const { x, y } = placeAt(line, s, [INN[0] + right, 0, ahead]); air.floor = Math.min(air.floor, seat.z - UNDER_HER - topAt(x, y)); }
  for (let turn = 0; turn < 2 * Math.PI; turn += Math.PI / 8) for (const above of [RESTING_LOW, 0.3]) for (const back of [4.4, 6.7, FARTHEST]) {
    follow(camera, seat, 0, ALONG, undefined, { turn, tilt: above - ALONG.tilt }, back);
    const { x, y, z } = camera.position; air.view = Math.min(air.view, y - topAt(x + origin.x, origin.y - z));
  }
  return air;
}

const PATH = 2.5; // metres from her way on the ground to a trunk (choix de l'agent)
/** The table of cleared.ts: the trees that stand on her way from the foot of the carrier to her chair, in every village but those that are in the trees. */
export function cleared(): Record<string, [x: number, z: number][]> {
  const found: Record<string, [number, number][]> = {};
  for (const { views: { line }, villages, sites } of FLOWN) for (const { s, kind, site } of villages.map(village => villageAt(village, sites))) if (site?.ride && kind !== 'canopy') {
    const way = [aboard(site).foot, ...roundInn(site).places, byInn(site, LOW), innOf(site)].map(place => placeAt(line, s, place));
    for (const key of new Set(way.flatMap(({ x, y }) => [-PATH, PATH].flatMap(dx => [-PATH, PATH].map(dy => tileKey(Math.floor((x + dx) / 1000), Math.floor((y + dy) / 1000))))))) if (available.has(key)) {
      const [west, south] = key.split('_').map(km => Number(km) * 1000);
      for (const { shape, matrices: m } of builtOf(key, 0).instances) if (shape !== 'row' && shape !== 'shade') for (let i = 0; i < m.length; i += 16) {
        const x = west + m[i + 12], y = south - m[i + 14];
        if (way.slice(1).some((b, k) => { const a = way[k], dx = b.x - a.x, dy = b.y - a.y, on = Math.min(1, Math.max(0, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy || 1))); return Math.hypot(x - a.x - on * dx, y - a.y - on * dy) < PATH; })) (found[key] ??= []).push([m[i + 12], m[i + 14]]);
      }
    }
  }
  return found;
}
