// The season of a day, from a table. Pure: the scene and the tests read the same one.
import { DAY } from '../../../commun/sun.ts';
import { clamp, lerp } from '../build/ground.ts';

type Row = [day: number, leaves: number, green: number];
const TABLE: Row[] = [ // by day of the year, at sea level, for the south-east of France (choix de l'agent)
  [0, 0, 0.45],
  [74, 0, 0.5],    // 16 March
  [112, 0.85, 1],  // 23 April
  [128, 1, 1],
  [262, 1, 1],     // 20 September
  [296, 0.95, 0.4],
  [322, 0.5, 0],   // 19 November
  [342, 0, 0.15],
  [358, 0, 0.45],  // as on 1 January
];
const LATER = 0.03, MOST = 25; // days for each metre up, spring later and autumn sooner; no more than the summer and the winter of the table can hide

/**
 * `t`: milliseconds since 1970. `elevation`: metres. `leaves`: 0 for bare branches, 1 for full crowns. `green`: 0 for the russet of
 * autumn, 1 for the colours of the tiles, which are those of July. The lavender has no season: violet every day of the year (OshOEz), which materials.test.ts holds.
 */
export function seasonOf(t: number, elevation: number): { leaves: number; green: number } {
  const day = (t - Date.UTC(new Date(t).getUTCFullYear(), 0, 1)) / DAY, shift = clamp(elevation * LATER, 0, MOST), at = day < 195 ? Math.max(0, day - shift) : day + shift;
  const i = TABLE.findLastIndex(([from]) => from <= at), a = TABLE[i], b = TABLE[i + 1] ?? a, k = b === a ? 0 : (at - a[0]) / (b[0] - a[0]);
  return { leaves: lerp(a[1], b[1], k), green: lerp(a[2], b[2], k) };
}
