// What stands under a place of the line, from the real tiles: for the tests, and for outils/auberges.mjs.
import type { Grid } from '../../../commun/tile.ts';
import { tileKey } from '../../../commun/tile.ts';
import { INN } from '../acts/act.ts';
import { available, line, tileOf } from '../build/cost.fake.ts';
import { buildTop } from '../build/index.ts';
import { placeAt } from './station.ts';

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
