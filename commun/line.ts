// A line is one point every 100 m, plus its very end. Lambert-93 metres, heading in degrees from true north.
import type { Emblem, Kind } from './kinds.ts';

export type LinePoint = { s: number; x: number; y: number; z: number; lon: number; lat: number; heading: number };
/** `parts`: only on lines cut or joined by journey.ts. From metre `s` of the whole she is on line `id`, which she joined at its metre `from`. */
export type Line = { id: string; version: number; length: number; points: LinePoint[]; parts?: { id: string; s: number; from: number }[] };
/** The published lines that a line is made of, in order: itself, unless it was joined. */
export const partsOf = ({ id, parts }: Line): NonNullable<Line['parts']> => parts ?? [{ id, s: 0, from: 0 }];
// s: where she enters it; at: where she passes closest
export type Place = {
  s: number; at: number; kind: 'commune' | 'water' | 'relief' | 'building'; name: string | null;
  department?: string; population?: number; width?: 15 | 50; drop?: number; height?: number; nature?: string;
};
/** Where an object may wait, 15 to 60 m from the line and in sight of it. s: where she passes closest; z: the eave of the roof, the top of the tree, the ground of the bank. */
export type Spot = { id: string; s: number; x: number; y: number; z: number; kind: 'roof' | 'tree' | 'bank' };
/** A halt of the line, with its inn; the last one of a line is its end, which has none. `name`: made up. `place`: the real commune it stands on. Both are proper names: never translated. `kind` and `emblem`: see kinds.ts; the end has none. */
export type Village = { id: string; s: number; name: string; place: string; kind?: Kind; emblem?: Emblem; end?: true };

/** The line named in the address (?ligne=), or the first one. It ends up in a path: letters and hyphens only. */
export const lineAsked = (asked: string | null): string => (asked && /^[a-z]+(-[a-z]+)*$/.test(asked) ? asked : 'lyon-valensole');

export function pointAt({ points }: Line, s: number): LinePoint {
  let low = 0, high = points.length - 1;
  if (s <= points[low].s) return points[low];
  if (s >= points[high].s) return points[high];
  while (high - low > 1) {
    const mid = (low + high) >> 1;
    if (points[mid].s <= s) low = mid; else high = mid;
  }
  const a = points[low], b = points[high], t = (s - a.s) / (b.s - a.s);
  const mix = (from: number, to: number) => from + (to - from) * t;
  const turn = ((b.heading - a.heading + 540) % 360) - 180; // the short way, across north too
  return {
    s, x: mix(a.x, b.x), y: mix(a.y, b.y), z: mix(a.z, b.z), lon: mix(a.lon, b.lon), lat: mix(a.lat, b.lat),
    heading: (a.heading + turn * t + 360) % 360,
  };
}

export function communeAt(places: Place[], s: number): Place {
  const entered = places.filter(p => p.kind === 'commune' && p.s <= s);
  if (!entered.length) throw new Error(`no commune entered at ${s} m`);
  return entered.reduce((last, p) => (p.s >= last.s ? p : last));
}

/** Degrees from Lambert-93 north to true north at a Lambert-93 point: heading on the grid = true heading - this. */
export const gridConvergence = (x: number, y: number): number => (Math.atan2(x - 700_000, 12_655_612.05 - y) * 180) / Math.PI;

/** From longitude and latitude, in metres: the same as in fabrique/geometry.py. */
export function lambert93(lon: number, lat: number): [x: number, y: number] {
  const e = 0.08181919112, n = 0.7256077650, sine = Math.sin(lat * Math.PI / 180), away = 11_754_255.426 * Math.exp(-n * (Math.atanh(sine) - e * Math.atanh(e * sine))), turn = n * (lon - 3) * Math.PI / 180;
  return [700_000 + away * Math.sin(turn), 12_655_612.05 - away * Math.cos(turn)];
}
