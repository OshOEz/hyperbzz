// What stands under a place of the line, from the real tiles: for the tests, and for outils/auberges.mjs.
import { PerspectiveCamera } from 'three';
import type { Site } from '../../../commun/kinds.ts';
import type { Grid } from '../../../commun/tile.ts';
import { tileKey } from '../../../commun/tile.ts';
import { INN, innOf } from '../acts/act.ts';
import { buildTop } from '../build/index.ts';
import { openViews } from '../build/views.ts';
import { ALONG, FARTHEST, RESTING_LOW, follow, origin } from '../camera.ts';
import { placeAt } from './station.ts';

const { available, line, tileOf } = openViews('lyon-valensole');
const REACH = 60; // metres that a tile tells about beyond its edges, see build/top.ts
const tops = new Map<string, Grid | null>();
const topOf = (key: string): Grid | null => tops.get(key) ?? tops.set(key, available.has(key) ? buildTop(tileOf(key)) : null).get(key)!;
/** Altitude of the highest thing there, bridges apart. (x, y) in Lambert-93 metres. */
export function topAt(x: number, y: number): number {
  const keys = new Set([-REACH, REACH].flatMap(dx => [-REACH, REACH].map(dy => tileKey(Math.floor((x + dx) / 1000), Math.floor((y + dy) / 1000)))));
  return Math.max(...[...keys].map(key => { const height = topOf(key)?.height(x, y) ?? NaN; return Number.isNaN(height) ? -Infinity : height; }));
}
/** Metres of air under a station, from the height of the line down, wherever its platform and its inn go. */
export function airUnder(s: number): number {
  const { z } = placeAt(line, s, [0, 0, 0]); let least = Infinity;
  for (let right = -10.5; right <= 2; right++) for (let ahead = -4; ahead <= 5; ahead++) { const { x, y } = placeAt(line, s, [right, 0, ahead]); least = Math.min(least, z - topAt(x, y)); }
  return least;
}

const STEP = 5, AIR = 0.5; // metres: between two places, and what must be left there, since the tops are known to 0.6 m
/** The table of blocked.ts: where the inn, or the view at rest around it, would touch something. */
export function stretches(): [from: number, to: number][] {
  const blocked: [number, number][] = [];
  let clear = 0, inside = false;
  for (let s = 0; s < line.length; s += STEP) {
    const { floor, view } = airAtRest(s), free = Math.min(floor, view) >= AIR;
    if (free && inside) blocked.push([clear, s]);
    if (free) clear = s;
    inside = !free;
  }
  if (inside) blocked.push([clear, Math.ceil(line.length)]);
  return blocked;
}

const UNDER_HER = 1.45, camera = new PerspectiveCamera(); // metres from her seat down to the lowest beam of the terrace, see terrace.ts
/** Metres of air under the floor of the inn of a halt at `s`, and under the view at rest there, wherever a drag and a zoom may take it. With a site the floor stands on the ground, and only the view is looked at. */
export function airAtRest(s: number, site?: Site): { floor: number; view: number } {
  const seat = placeAt(line, s, innOf(site)), air = { floor: Infinity, view: Infinity };
  if (!site) for (const right of [-1.95, -0.75, 0.45, 1.65]) for (let ahead = -1.5; ahead <= 3.3; ahead += 1.2) { const { x, y } = placeAt(line, s, [INN[0] + right, 0, ahead]); air.floor = Math.min(air.floor, seat.z - UNDER_HER - topAt(x, y)); }
  for (let turn = 0; turn < 2 * Math.PI; turn += Math.PI / 8) for (const above of site ? [0, 0.3] : [RESTING_LOW, 0.3]) for (const back of site ? [4.4, 6] : [4.4, 6.7, FARTHEST]) {
    follow(camera, seat, 0, ALONG, undefined, { turn, tilt: above - ALONG.tilt }, back);
    const { x, y, z } = camera.position; air.view = Math.min(air.view, y - topAt(x + origin.x, origin.y - z));
  }
  return air;
}
