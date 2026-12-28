// The real land around a village of ours, brought to what its picture shows: `land` of its decor.json. Pure: whatever reads the ground of a tile goes through it.
import { spotAt, type Decor, type Spot } from '../../../commun/decor.ts';
import { Grid, type Point, type Tile } from '../../../commun/tile.ts';
import { DECORS } from './decor.ts';
import { Ground, area, clamp, clip, lerp, signedArea, smoothstep, type P } from './ground.ts';

const SLOPE = 60; // metres around that land where the real relief comes back (choix de l'agent)
type Sides = ((p: P) => number)[];

/** What is left of a shape outside: what is beyond the first side, then beyond the second one, and so on. The shape itself when it does not come in. */
function leftOf(rings: P[][], sides: Sides): P[][][] {
  const out: P[][][] = [], cut = (rings: P[][], side: Sides[number]) => rings.map(ring => clip(ring, side)).filter(ring => ring.length > 2 && area(ring) > 1);
  let within = rings;
  for (const side of sides) { out.push(cut(within, p => -side(p))); within = cut(within, side); }
  return within.length ? out.filter(piece => piece.length) : [rings];
}
/** The stretches of a line outside an outline without a hollow, given how far a point is within each of its sides. */
function stretches(line: P[], sides: Sides): P[][] {
  const out: P[][] = [];
  let open = false;
  const go = (p: P, q: P) => { if (open) out.at(-1)!.push(q); else out.push([p, q]); open = true; };
  for (let i = 1; i < line.length; i++) {
    const p = line[i - 1], q = line[i], at = (t: number) => p.map((v, k) => lerp(v, q[k], t));
    let from = 0, to = 1; // what lies inside, along pq
    for (const side of sides) { const a = side(p), b = side(q); if (a < 0 && b < 0) to = -1; else if (a < 0) from = Math.max(from, a / (a - b)); else if (b < 0) to = Math.min(to, a / (a - b)); }
    if (from >= to) { go(p, q); continue; }
    if (from > 0) go(p, at(from));
    open = false;
    if (to < 1) go(at(to), q);
  }
  return out;
}

/** A tile as the villages of ours want it: level where they stand, free there of the fields, the trees, the hedges, the roads and the houses that no picture shows, and with their own far fields. The water stays. */
export function landed(tile: Tile, decors: Decor[] = DECORS): Tile {
  for (const decor of decors) if (decor.land) {
    const { z: level, line, crops } = decor.land, lay = (spots: Spot[]): Point[] => spots.map(spot => spotAt(decor, spot)), outline = lay(line), way = Math.sign(signedArea(outline));
    const edges = outline.map(([x, y], i) => { const [a, b] = outline[(i + 1) % outline.length], l = Math.hypot(a - x, b - y); return { x, y, u: (a - x) / l, v: (b - y) / l, l }; });
    const sides: Sides = edges.map(({ x, y, u, v }) => p => way * (u * (p[1] - y) - v * (p[0] - x))), inside = (p: P) => sides.every(side => side(p) >= 0);
    const away = (p: P) => (inside(p) ? 0 : Math.min(...edges.map(({ x, y, u, v, l }) => { const t = clamp((p[0] - x) * u + (p[1] - y) * v, 0, l); return Math.hypot(x + u * t - p[0], y + v * t - p[1]); })));
    const { ground: { x, y, step, cols, rows, z } } = tile, east = x + (cols - 1) * step, north = y + (rows - 1) * step;
    if (outline.every(p => p[0] < x - SLOPE) || outline.every(p => p[0] > east + SLOPE) || outline.every(p => p[1] < y - SLOPE) || outline.every(p => p[1] > north + SLOPE)) continue;
    const shapes = <T extends { rings: Point[][] }>(list: T[]) => list.flatMap(one => leftOf(one.rings, sides).map(rings => ({ ...one, rings: rings as Point[][] })));
    const lines = <T extends { line: Point[] }>(list: T[]) => list.flatMap(one => stretches(one.line, sides).map(line => ({ ...one, line: line as Point[] })));
    tile = {
      ...tile, ground: new Grid(x, y, step, cols, z.map((v, k) => lerp(level, v, smoothstep(0, SLOPE, away([x + (k % cols) * step, north - Math.floor(k / cols) * step]))))),
      crops: [...shapes(tile.crops), ...crops.map(({ code, rows, line }) => ({ code, axis: ((90 - decor.heading - rows) % 180 + 180) % 180, rings: [lay(line)] }))],
      woods: shapes(tile.woods), hedges: lines(tile.hedges), roads: lines(tile.roads),
      buildings: tile.buildings.filter(({ rings }) => !rings[0].some(inside)), trees: tile.trees.filter(({ x, y }) => !inside([x, y])),
    };
  }
  return tile;
}
/** The relief that is drawn, and that all stands on. */
export const groundOf = (tile: Tile): Ground => new Ground(landed(tile).ground);
