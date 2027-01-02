// The ground of a tile and what lies flat on it. No DOM, no renderer: runs in the Web Worker and under node.
// Local axes: x east, z south, y altitude, in metres. (0, 0) is the south-west corner of the tile, so z runs from -1000 to 0.
import { Color, ShapeUtils, Vector2 } from 'three';
import { Grid, type Point, type Tile } from '../../../commun/tile.ts';
import type { Palette } from './styles.ts';

export const SIDE = 1000; // metres, one tile
/** A point [x, z], followed by whatever it carries: every value is interpolated when the shape is cut. */
export type P = number[];

/* ---------- plane geometry ---------- */
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));
export const smoothstep = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export function mulberry32(seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** One steady random number, 0 to 1, per pair of whole numbers. */
export const hash = (a: number, b: number) => mulberry32(Math.imul(a, 73856093) ^ Math.imul(b, 19349663))();

export const signedArea = (r: P[]) => r.reduce((sum, [x, z], i) => { const [a, b] = r[(i + 1) % r.length]; return sum + x * b - a * z; }, 0) / 2;
export const area = (r: P[]) => Math.abs(signedArea(r));
export const lengthOf = (line: P[]) => line.slice(1).reduce((sum, [x, z], i) => sum + Math.hypot(x - line[i][0], z - line[i][1]), 0);

/** Pieces of the line at `side` metres from the axis (ux, uz) that lie inside the rings, as [from, to] along it. Even-odd rule: holes need no special case. */
export function spans(rings: P[][], [ux, uz]: P, side: number): [number, number][] {
  const cuts: number[] = [];
  for (const r of rings) for (let i = 0; i < r.length; i++) {
    const [x, z] = r[i], [a, b] = r[(i + 1) % r.length], v0 = z * ux - x * uz - side, v1 = b * ux - a * uz - side;
    if (v0 > 0 !== v1 > 0) cuts.push(lerp(x * ux + z * uz, a * ux + b * uz, v0 / (v0 - v1)));
  }
  cuts.sort((a, b) => a - b);
  return Array.from({ length: cuts.length >> 1 }, (_, i) => [cuts[2 * i], cuts[2 * i + 1]]);
}

/** How far a point is from a line, and how high the line is there, when its points carry a third number. */
export function nearest([x, z]: P, line: P[]): { far: number; up: number } {
  let far = Infinity, up = 0;
  for (let i = 1; i < line.length; i++) {
    const [a, b, from = 0] = line[i - 1], [c, d, to = 0] = line[i], u = c - a, v = d - b, t = clamp(((x - a) * u + (z - b) * v) / (u * u + v * v || 1), 0, 1), here = Math.hypot(a + u * t - x, b + v * t - z);
    if (here < far) { far = here; up = lerp(from, to, t); }
  }
  return { far, up };
}

/** Keeps the part of a convex polygon where f(p) >= 0. */
export function clip(poly: P[], f: (p: P) => number): P[] {
  const out: P[] = [];
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], a = f(p), b = f(q);
    if (a >= 0) out.push(p);
    if (a >= 0 !== b >= 0) out.push(p.map((v, k) => lerp(v, q[k], a / (a - b))));
  }
  return out;
}

/** Triangles of an outline with its holes. */
export function triangles(rings: P[][]): P[][] {
  const flat = rings.map(r => r.map(([x, z]) => new Vector2(x, z))), all = rings.flat();
  return ShapeUtils.triangulateShape(flat[0], flat.slice(1)).map(t => t.map(k => all[k]));
}

/** A polyline as mitred rows of points, one column per offset, in metres to the right of the way. `t` is the direction. */
function ribbon(line: P[], offsets: number[], overlap: number): { t: P; at: P[] }[] {
  const p = line.filter((q, i) => !i || Math.hypot(q[0] - line[i - 1][0], q[1] - line[i - 1][1]) > 0.05), n = p.length;
  if (n < 2) return [];
  const way = p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]) || 1; return [(q[0] - p[i][0]) / l, (q[1] - p[i][1]) / l]; });
  return p.map(([x, z], i) => {
    const a = way[Math.max(i - 1, 0)], b = way[Math.min(i, n - 2)], l = Math.hypot(a[0] + b[0], a[1] + b[1]) || 1, t = [(a[0] + b[0]) / l, (a[1] + b[1]) / l];
    const stretch = 1 / Math.max(0.5, t[0] * a[0] + t[1] * a[1]), end = i === 0 ? -overlap : i === n - 1 ? overlap : 0; // mitre, capped at twice the width
    return { t, at: offsets.map(o => [x + t[0] * end - t[1] * o * stretch, z + t[1] * end + t[0] * o * stretch]) };
  });
}

/** Points every `gap` metres along a line. */
export function along(line: P[], gap: number): P[] {
  const out: P[] = [];
  for (let i = 1, left = gap / 2; i < line.length; i++) {
    const [x, z] = line[i - 1], [a, b] = line[i], l = Math.hypot(a - x, b - z);
    for (; left < l; left += gap) out.push([lerp(x, a, left / l), lerp(z, b, left / l)]);
    left -= l;
  }
  return out;
}

/* ---------- the relief, in local axes ---------- */
const USUAL = 10, FLAT = 1, FLAT_AFAR = 1.5; // metres: the step of most tiles, and how far a joined square may be from the finer relief (choix de l'agent)
/** A square of the relief, of two facets, from its north-west cell. `size`: in cells. */
type Square = { i: number; j: number; size: number };
export class Ground {
  readonly grid: Grid; readonly step: number; readonly cells: number;
  /**
   * A tile finer than usual is so for a few cliffs and banks. Elsewhere its cells are joined two by two, down to the usual step (vertex decimation), 1 for
   * each square joined. The points between are moved onto its two facets: the heights, and all that is draped, follow the facets drawn.
   */
  private readonly joined: Uint8Array | null = null;
  /** `alike`: joins the squares of any relief, where the four cells from this one, the north-west one, look the same. */
  constructor(grid: Grid, alike?: (i: number, j: number) => boolean) {
    this.step = grid.step; this.cells = grid.cols - 1;
    if (this.step < USUAL || alike) { this.joined = new Uint8Array((this.cells / 2) ** 2); grid = this.join(grid, this.joined, alike); }
    this.grid = grid;
  }
  private join({ x, y, step, cols, z: fine, finer }: Grid, joined: Uint8Array, alike = (_i: number, _j: number) => true): Grid {
    const z = fine.slice();
    for (let j = 0; j + 1 < cols; j += 2) for (let i = 0; i + 1 < cols; i += 2) {
      const k = j * cols + i, [nw, ne, sw, se] = [k, k + 2, k + 2 * cols, k + 2 * cols + 2], between = [[k + 1, nw, ne], [k + cols, nw, sw], [k + cols + 1, nw, se], [k + cols + 2, ne, se], [k + 2 * cols + 1, sw, se]];
      if (!alike(i, j) || between.some(([middle, a, b]) => Math.abs(fine[middle] - (fine[a] + fine[b]) / 2) >= (step < USUAL ? FLAT : FLAT_AFAR))) continue;
      joined[(j >> 1) * (this.cells / 2) + (i >> 1)] = 1;
      for (const [middle, a, b] of between) z[middle] = (fine[a] + fine[b]) / 2;
    }
    return new Grid(x, y, step, cols, z, finer);
  }
  /** This ground, read or cut in another way. */
  like(other: Partial<Pick<Ground, 'step' | 'cells' | 'square' | 'height'>>): Ground { return Object.assign(Object.create(this) as Ground, other); }
  /** The square that holds a cell. */
  square(i: number, j: number): Square { return this.isJoined(i, j) ? { i: i & ~1, j: j & ~1, size: 2 } : { i, j, size: 1 }; }
  /** False outside the tile. */
  isJoined(i: number, j: number): boolean { return !!this.joined && i >= 0 && j >= 0 && i < this.cells && j < this.cells && this.joined[(j >> 1) * (this.cells / 2) + (i >> 1)] === 1; }
  height(x: number, z: number): number { return this.grid.height(this.grid.x + x, this.grid.y - z); }
  /** The same relief with fewer points, and fewer still where it is nearly flat under one `cover`, but not under a finer one: it would come through. */
  coarser(step: number, cover: Cover): Ground {
    const { grid } = this, k = step / grid.step, cols = this.cells / k + 1;
    return new Ground(new Grid(grid.x, grid.y, step, cols, Float32Array.from({ length: cols * cols }, (_, i) => grid.z[Math.floor(i / cols) * k * grid.cols + (i % cols) * k]), grid.finer), (i, j) => {
      if ([0.5, 1.5].some(a => [0.5, 1.5].some(b => grid.hidden(grid.x + (i + a) * step, grid.y + SIDE - (j + b) * step)))) return false;
      const under = (a: number, b: number) => cover.at((i + a) * step, (j + b) * step - SIDE), thirds = [1 / 3, 2 / 3, 4 / 3, 5 / 3]; // the middles of the facets
      return thirds.every(a => thirds.every(b => under(a, b) === under(1 / 3, 1 / 3)));
    });
  }
}

/** Cuts a triangle along the facets of the relief, so that a flat drawing lies exactly on them (draping by clipping). */
function drape(ground: Ground, tri: P[], emit: (part: P[], facet: number) => void): void {
  const { step: s, cells: n } = ground, cell = (v: number) => clamp(Math.floor(v / s), 0, n - 1), joined = new Map<number, Square>();
  /** Cuts what lies in the square of north-west cell (i, j) along its diagonal. */
  const halve = (quad: P[], i: number, j: number) => {
    if (quad.length > 2) for (const half of [0, 1]) {
      const part = clip(quad, p => (half ? -1 : 1) * (p[0] - i * s - p[1] + j * s - SIDE));
      if (part.length > 2 && area(part) > 1e-3) emit(part, 2 * (j * n + i) + half);
    }
  };
  const range = (poly: P[], k: number) => { let low = Infinity, high = -Infinity; for (const p of poly) { low = Math.min(low, p[k]); high = Math.max(high, p[k]); } return [low, high]; };
  const [north, south] = range(tri, 1);
  for (let j = cell(north + SIDE); j <= cell(south + SIDE); j++) {
    const z0 = j * s - SIDE, row = clip(clip(tri, p => p[1] - z0), p => z0 + s - p[1]);
    if (row.length < 3) continue;
    const [west, east] = range(row, 0);
    for (let i = cell(west); i <= cell(east); i++) {
      const square = ground.square(i, j);
      if (square.size > 1) { joined.set(square.j * n + square.i, square); i = square.i + square.size - 1; continue; }
      const x0 = i * s;
      halve(clip(clip(row, p => p[0] - x0), p => x0 + s - p[0]), i, j);
    }
  }
  for (const { i, j, size } of joined.values()) {
    const x0 = i * s, z0 = j * s - SIDE, side = size * s;
    halve(clip(clip(clip(clip(tri, p => p[0] - x0), p => x0 + side - p[0]), p => p[1] - z0), p => z0 + side - p[1]), i, j);
  }
}

/* ---------- triangles on their way to the graphics card ---------- */
/** [x, y, z, radius] */
export type Sphere = [number, number, number, number];
export type Triple = [number, number, number];
/** A square of the tile. Its distance to the eye chooses the level of detail; `top` is the highest thing in it. */
export type Cell = { x: number; z: number; half: number; top: number };
export type Layer = 'ground' | 'sheet' | 'water' | 'building';
/** Non-indexed triangles. `from` and `until`: drawn only when the cell is at least that far, and nearer than that, in metres. uv: see scene/materials.ts. flow: velocity x and z in m/s, depth, fall. */
/**
 * `box`: its half sides, around the middle of the sphere. `first` and `count`: its vertices, in arrays that other meshes of the tile may share. `joined`: a larger cell
 * around this one, and how far it is from there on drawn as one mesh, in the place of this one. `only`: a mesh that the shadow map leaves out, or that only it takes. `parts`: its cells, in the order of the arrays.
 */
export type MeshData = {
  layer: Layer; cell: Cell; joined?: { cell: Cell; from: number }; only?: 'picture' | 'shadow'; sphere: Sphere; box: Triple; from: number; until: number; first: number; count: number;
  position: Float32Array; color: Uint8Array; uv?: Float32Array; flow?: Float32Array; parts?: Part[];
};
/** A stretch of a mesh, and what it holds: see `rangeInView`. */
export type Part = { first: number; count: number; sphere: Sphere; box: Triple };

export function boxAround(position: ArrayLike<number>, stride = 3, first = 0, end = position.length): { middle: Triple; half: Triple } {
  const low = [Infinity, Infinity, Infinity], high = [-Infinity, -Infinity, -Infinity];
  for (let i = first; i < end; i += stride) for (let k = 0; k < 3; k++) { low[k] = Math.min(low[k], position[i + k]); high[k] = Math.max(high[k], position[i + k]); }
  const middle = low.map((v, k) => (v + high[k]) / 2) as Triple;
  return { middle, half: middle.map((v, k) => high[k] - v) as Triple };
}
/** What surrounds things planted at the end of each 4 × 4 matrix, up to `margin` metres around that point. */
export function boundsOf(matrices: ArrayLike<number>, margin: number): { sphere: Sphere; box: Triple } {
  const { middle, half } = boxAround(matrices, 16, 12), box = half.map(v => v + margin) as Triple;
  return { sphere: [...middle, Math.hypot(...box)], box };
}
/** The cell of `side` metres that holds a point. What sticks out of the tile belongs to its edge. */
export function cellAt(x: number, z: number, side: number): Cell {
  const n = SIDE / side, middle = (v: number) => (clamp(Math.floor(v / side), 0, n - 1) + 0.5) * side;
  return { x: middle(x), z: middle(z + SIDE) - SIDE, half: side / 2, top: -Infinity };
}

type Heap = { cell: Cell; position: number[]; color: number[]; uv: number[]; flow: number[] };
/** Triangles gathered per culling cell, then turned into one mesh per cell. `leaving`: the side of the larger cell whose distance chooses the level of detail, when several meshes leave together. */
export class Sheet {
  readonly layer: Layer; readonly side: number; readonly leaving: number; readonly heaps = new Map<string, Heap>();
  constructor(layer: Layer, side: number, leaving = side) { this.layer = layer; this.side = side; this.leaving = leaving; }
  at(x: number, z: number): Heap {
    const { x: cx, z: cz } = cellAt(x, z, this.side), cell = cellAt(cx, cz, this.leaving), key = `${cx}|${cz}`;
    let heap = this.heaps.get(key);
    if (!heap) this.heaps.set(key, heap = { cell, position: [], color: [], uv: [], flow: [] });
    return heap;
  }
  /** Takes in the triangles of a sheet of the same cells. */
  add({ heaps }: Sheet): void { for (const [key, from] of heaps) { const [x, z] = key.split('|').map(Number); pour(from, this.at(x, z)); } }
  /** The same triangles in larger or smaller cells; the cells with `kept` triangles or more stay as they are. */
  recut(side: number, kept = Infinity): Sheet {
    const out = new Sheet(this.layer, side, Math.max(side, this.leaving));
    for (const [key, from] of this.heaps) {
      const { position: p } = from;
      if (p.length / 9 >= kept) { out.heaps.set(key, from); continue; }
      if (side > this.side) { // whole cells
        const [x, z] = key.split('|').map(Number);
        pour(from, out.at(x, z));
      } else for (let i = 0; i < p.length; i += 9) {
        carry(from, i / 3, out.at((p[i] + p[i + 3] + p[i + 6]) / 3, (p[i + 2] + p[i + 5] + p[i + 8]) / 3));
      }
    }
    return out;
  }
  /**
   * The same meshes, where each one with `few` triangles or more casts its shadow by quarters: the shadow map covers less than the picture. The quarters share the arrays of the
   * mesh that the picture draws.
   */
  quartered(few: number, until: number): MeshData[] {
    return [...this.heaps].flatMap(([key, heap]) => {
      const [x, z] = key.split('|').map(Number), { position: p, cell } = heap, whole = new Sheet(this.layer, this.side);
      if (p.length / 9 < few) { whole.heaps.set(key, heap); return whole.meshes(0, until); }
      for (let i = 0; i < p.length; i += 9) {
        const east = p[i] + p[i + 3] + p[i + 6] > 3 * x, south = p[i + 2] + p[i + 5] + p[i + 8] > 3 * z, name = `${x + (east ? 10 : -10)}|${z + (south ? 10 : -10)}`, quarter = whole.heaps.get(name) ?? { cell, position: [], color: [], uv: [], flow: [] };
        whole.heaps.set(name, quarter); carry(heap, i / 3, quarter);
      }
      const [picture] = whole.nested(2 * cell.half, 0, until);
      return picture.parts ? [{ ...picture, only: 'picture' as const }, ...picture.parts.map(part => ({ ...picture, parts: undefined, ...part, only: 'shadow' as const }))] : [picture];
    });
  }
  get triangles(): number { let sum = 0; for (const { position } of this.heaps.values()) sum += position.length / 9; return sum; }
  meshes(from = 0, until = Infinity): MeshData[] {
    return [...this.heaps.values()].map(({ cell, ...lists }) => {
      for (let i = 1; i < lists.position.length; i += 3) cell.top = Math.max(cell.top, lists.position[i]);
      return { layer: this.layer, cell, from, until, first: 0, count: lists.position.length / 3, ...boundsAt(lists.position), ...packed(lists) };
    });
  }
  /** The cells of each square of `side` metres, one after the other along a Hilbert curve: neighbours are near each other in the arrays too. */
  private squares(side: number): { cell: Cell; heaps: { key: string; x: number; z: number; heap: Heap }[] }[] {
    const squares = new Map<string, ReturnType<typeof this.squares>[number]>();
    for (const [key, heap] of this.heaps) {
      const [x, z] = key.split('|').map(Number), cell = cellAt(x, z, side), name = `${cell.x}|${cell.z}`, square = squares.get(name) ?? { cell, heaps: [] };
      squares.set(name, square); square.heaps.push({ key, x, z, heap });
    }
    for (const { heaps } of squares.values()) heaps.sort((a, b) => alongHilbert(a.x / SIDE, a.z / SIDE + 1) - alongHilbert(b.x / SIDE, b.z / SIDE + 1));
    return [...squares.values()];
  }
  /**
   * One mesh for each square of `side` metres, that the picture draws from the first of its cells in view to the last one (draw range culling). `alone`: its cells are
   * meshes of their own until the square is `from` metres away (hierarchical culling over the same arrays), and what each shows once it is that far itself, in the same draw
   * call: nothing more than its own triangles, or those of `distant` too.
   */
  nested(side: number, from: number, until = Infinity, { alone = false, distant }: { alone?: boolean; distant?: Sheet } = {}): MeshData[] {
    return this.squares(side).flatMap(({ cell: square, heaps }) => {
      const small: Pick<MeshData, 'cell' | 'from' | 'until' | 'first' | 'count'>[] = [], ranges: { first: number; count: number }[] = [];
      let end = 0;
      for (const { key, heap: own } of heaps) {
        const { cell } = own, far = distant?.heaps.get(key), first = end, middle = first + own.position.length / 3;
        end = middle + (far?.position.length ?? 0) / 3;
        ranges.push({ first, count: end - first });
        if (far) small.push({ cell, from: 0, until: from, first, count: middle - first });
        small.push({ cell, from: far ? from : 0, until, first, count: end - first });
      }
      const arrays = packed(...heaps.flatMap(({ key, heap }) => { const far = distant?.heaps.get(key); return far ? [heap, far] : [heap]; }));
      const mesh = (part: (typeof small)[number], more?: object): MeshData => ({ layer: this.layer, ...part, ...more, ...boundsAt(arrays.position, part.first, part.count), ...arrays });
      if (alone && heaps.length === 1) return small.map(part => mesh(part));
      const parts = ranges.map(range => ({ ...range, ...boundsAt(arrays.position, range.first, range.count) })), whole = mesh({ cell: square, from, until, first: 0, count: end }, parts.length > 1 ? { parts } : undefined);
      return alone ? [...small.map(part => mesh(part, { joined: { cell: square, from } })), whole] : [whole];
    });
  }
}
/** How far along a Hilbert curve over a square a point of it is: `x` and `y` from 0 to 1. Any quarter of the square, and any quarter of a quarter, is one stretch of the curve. */
export function alongHilbert(x: number, y: number): number {
  const n = 16;
  let i = clamp(Math.floor(x * n), 0, n - 1), j = clamp(Math.floor(y * n), 0, n - 1), d = 0;
  for (let s = n / 2; s > 0; s /= 2) {
    const right = i & s ? 1 : 0, down = j & s ? 1 : 0;
    d += s * s * ((3 * right) ^ down);
    if (!down) { if (right) { i = n - 1 - i; j = n - 1 - j; } [i, j] = [j, i]; }
  }
  return d;
}
/** Adds to a heap the triangle of another one that starts at vertex `v`. */
function carry(from: Heap, v: number, to: Heap): void {
  for (const [list, size] of [['position', 3], ['color', 4], ['uv', 2], ['flow', 4]] as const) if (from[list].length) for (let k = v * size; k < (v + 3) * size; k++) to[list].push(from[list][k]);
}
const LISTS = ['position', 'color', 'uv', 'flow'] as const;
type Lists = Omit<Heap, 'cell'>;
const pour = (from: Lists, to: Lists): void => { for (const name of LISTS) for (const v of from[name]) to[name].push(v); };
/** The arrays of the graphics card, from the lists of one heap or of several, one after the other. */
function packed(...heaps: Lists[]): Pick<MeshData, 'position' | 'color' | 'uv' | 'flow'> {
  const pack = <T extends Float32Array | Uint8Array>(name: keyof Lists, make: (length: number) => T): T => {
    const out = make(heaps.reduce((sum, heap) => sum + heap[name].length, 0));
    let at = 0;
    for (const heap of heaps) { out.set(heap[name], at); at += heap[name].length; }
    return out;
  };
  const floats = (length: number) => new Float32Array(length), uv = pack('uv', floats), flow = pack('flow', floats);
  return { position: pack('position', floats), color: pack('color', length => new Uint8Array(length)), ...(uv.length && { uv }), ...(flow.length && { flow }) };
}
/** Around some vertices of a list. */
function boundsAt(position: ArrayLike<number>, first = 0, count = position.length / 3): { sphere: Sphere; box: Triple } {
  const { middle, half: box } = boxAround(position, 3, first * 3, (first + count) * 3);
  return { sphere: [...middle, Math.hypot(...box)], box };
}
/** `habit`: what the season does to it, see trees.ts. 1 for all that is not a crown. */
export function put(heap: Heap, x: number, y: number, z: number, c: Color, habit = 1): void {
  heap.position.push(x, y, z);
  heap.color.push(Math.min(255, c.r * 255), Math.min(255, c.g * 255), Math.min(255, c.b * 255), habit * 255);
}

/* ---------- colours ---------- */
const DRY = new Color('#d9cb72').lerp(new Color('#adc25e'), 0.5), SCRUB = new Color('#83a850'), CLAY = new Color('#dfae78'), ROCK = new Color('#b9ad98'), LUSH = new Color('#67b052');
/** Colour of bare ground, from its slope and altitude. */
export const bare = (out: Color, slope: number, altitude: number) =>
  out.copy(DRY).lerp(SCRUB, smoothstep(0.08, 0.3, slope)).lerp(CLAY, smoothstep(0.5, 0.75, slope) * 0.6).lerp(ROCK, smoothstep(1300, 2000, altitude));
const WARM = new Color(1.35, 1.1, 0.75); // the lichen on its stones, or the sky alone would turn them blue in the shade
/** The colour of a moor at a point, in Lambert-93 metres, on that slope: its dry grass, green and gold in patches, its heather, and its scree where it is steep (value noise in vertex colours). */
export type Moor = (out: Color, x: number, y: number, slope: number) => void;
export function moorOf({ verge, leaf, grass, rock }: Pick<Palette, 'verge' | 'leaf' | 'grass' | 'rock'>): Moor {
  const [gold, green, heather, dark, pale] = [verge ?? '#8b8a44', leaf?.[0] ?? '#4a5428', grass ?? '#a0705a', rock?.[0] ?? '#1c1a19', rock?.[1] ?? '#6f6a62'].map(hex => new Color(hex)), stone = new Color();
  const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smoothstep(0, 1, x - i), v = smoothstep(0, 1, y - j); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
  return (out, x, y, slope) => {
    const wide = noise(x / 31, y / 31), near = noise(x / 9 + 40, y / 9), pink = noise(x / 17 - 70, y / 17);
    out.copy(gold).lerp(green, 0.8 * smoothstep(0.3, 0.9, wide * 0.5 + near * 0.5 + slope * 0.2)).lerp(heather, smoothstep(0.5, 0.85, pink) * 0.2 * smoothstep(0.9, 0.4, slope));
    out.lerp(stone.copy(dark).lerp(pale, 0.7 + near * 0.6).multiply(WARM), 0.6 * smoothstep(0.75, 1.9, slope + (near - 0.5) * 0.9));
  };
}
/** The rock of a village: the slope from which it shows, the one from which nothing else does, how far around it, in metres, the ground still knows it is near, and how far a hollow looks for what hides its sky (choix de l'agent). */
const STEEP = 0.6, SHEER = 1.1, NEARBY = 2, AROUND = 1.5;
/** One brightness per facet of the relief, shared by everything drawn on it. */
const shade = (facet: number) => 0.94 + mulberry32(facet * 7919 + 3)() * 0.12;

/* ---------- what covers each square metre ---------- */
const PATCH = 2; // metres
/** A 2 m picture of the tile: the number of the thing that covers each square, 0 for none. */
export class Cover {
  readonly n = SIDE / PATCH; readonly what = new Uint16Array(this.n * this.n);
  private index(x: number, z: number) { return clamp(Math.floor((z + SIDE) / PATCH), 0, this.n - 1) * this.n + clamp(Math.floor(x / PATCH), 0, this.n - 1); }
  at(x: number, z: number): number { return this.what[this.index(x, z)]; }
  mark(x: number, z: number, what: number): void { this.what[this.index(x, z)] = what; }
  fill(rings: P[][], what: number): void {
    const zs = rings[0].map(p => p[1] + SIDE), first = clamp(Math.floor(Math.min(...zs) / PATCH), 0, this.n - 1), last = clamp(Math.floor(Math.max(...zs) / PATCH), 0, this.n - 1);
    for (let j = first; j <= last; j++) for (const [a, b] of spans(rings, [1, 0], (j + 0.5) * PATCH - SIDE)) {
      this.what.fill(what, j * this.n + clamp(Math.round(a / PATCH), 0, this.n), j * this.n + clamp(Math.round(b / PATCH), 0, this.n));
    }
  }
}

/* ---------- relief ---------- */
// Deep enough for the seam between a 20 m relief and the 250 m relief beyond it; between two tiles the worst crack is 1.8 m.
const SKIRT = 40;

/** The triangle abd in one, two or three, with one more corner in the middle of ab, of da, or of both. */
function cut(a: P, b: P, d: P, ab: P | false, da: P | false): P[][] {
  if (ab && da) return [[a, ab, da], [ab, b, da], [b, d, da]];
  return ab ? [[a, ab, d], [ab, b, d]] : da ? [[a, b, da], [b, d, da]] : [[a, b, d]];
}

/** The relief, one colour per facet, with a wall going down along the four edges (skirts). `floors[cover]` paints what covers the ground. The first ones, up to `melting`, are those of woods that a village has cleared: no tree hides their edge any more, so each corner takes its own colour there, and the facet blends them (vertex colours). */
export function relief(ground: Ground, streams: Local['streams'], cover: Cover, floors: (Color | undefined)[], sheet: Sheet, moor?: { line: P[]; paint: Moor }, melting = 0): void {
  const { step: s, cells: n, grid: { x, y, z: h, cols } } = ground, c = new Color(), wet = streams.filter(w => w.permanent).flatMap(w => along(w.line, 8));
  /** The slope at a corner, the same for all that meets there: read over a step on each side. */
  const steep = (u: number, v: number) => { const at = (a: number, b: number) => ground.height(clamp(u + a, 0, SIDE), clamp(v + b, -SIDE, 0)); return Math.hypot(at(s, 0) - at(-s, 0), at(0, s) - at(0, -s)) / (2 * s); };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const square = ground.square(i, j), { size } = square, side = size * s;
    if (square.i !== i || square.j !== j) continue;
    const corner = (a: number, b: number) => [(i + a) * s, h[(j + b) * cols + i + a], (j + b) * s - SIDE], heap = sheet.at((i + 0.5) * s, (j + 0.5) * s - SIDE);
    const nw = corner(0, 0), ne = corner(size, 0), sw = corner(0, size), se = corner(size, size);
    const slope = Math.hypot(ne[1] - nw[1] + se[1] - sw[1], sw[1] - nw[1] + se[1] - ne[1]) / (2 * side);
    // Beside a joined square, a finer one has a corner in the middle of the shared edge: the facet is cut there, or pixels would show through.
    const finer = (a: number, b: number) => size === 2 && i + a >= 0 && j + b >= 0 && i + a < n && j + b < n && !ground.isJoined(i + a, j + b);
    const wall = (p: number[], q: number[]) => { for (const [v, down] of [[p, 0], [p, 1], [q, 0], [q, 0], [p, 1], [q, 1]] as const) put(heap, v[0], v[1] - down * SKIRT, v[2], c); };
    [[nw, se, ne], [nw, sw, se]].forEach((tri, half) => {
      const mx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, mz = (tri[0][2] + tri[1][2] + tri[2][2]) / 3, floor = floors[cover.at(mx, mz)], wild = !floor && moor && spans([moor.line], [1, 0], mz).some(([a, b]) => mx > a && mx < b), bright = shade(2 * (j * n + i) + half);
      const covers = melting ? [[mx, 0, mz], ...tri].map(([u, , v]) => cover.at(u, v)) : [], melts = covers.some(k => k > 0 && k <= melting) && covers.some(k => k !== covers[0]);
      if (floor && !melts) c.copy(floor);
      else {
        bare(c, slope, nw[1]);
        let d = Infinity;
        for (const [a, b] of wet) d = Math.min(d, (a - mx) ** 2 + (b - mz) ** 2);
        c.lerp(LUSH, smoothstep(26, 8, Math.sqrt(d)) * 0.8);
      }
      const open = melts && c.clone();
      c.multiplyScalar(bright);
      const across = finer(half ? -1 : 2, 0) && corner(half ? 0 : 2, 1), along = finer(0, half ? 2 : -1) && corner(1, half ? 2 : 0), [a, b, d] = tri; // the middles of the two edges that are not the diagonal
      const facets = half ? cut(b, d, a, along, across) : cut(d, a, b, along, across);
      for (const facet of facets) for (const v of facet) { if (wild) { moor.paint(c, x + v[0], y - v[2], steep(v[0], v[2])); c.multiplyScalar(bright); } else if (open) c.copy(floors[cover.at(v[0], v[2])] ?? open).multiplyScalar(bright); put(heap, v[0], v[1], v[2], c); }
      if (half ? i === 0 : i + size === n) half ? wall(nw, sw) : wall(se, ne);
      if (half ? j + size === n : j === 0) half ? wall(sw, se) : wall(ne, nw);
    });
  }
}

/**
 * For each point of the finer relief of a village: which way it faces, smoothed over a metre, how far the rock is, in metres (a distance field, by a chamfer transform), and how much of the sky it sees (baked ambient occlusion).
 * The edge of the rock then follows that distance, and no longer the squares.
 */
function rocky({ grid: { step: s, cols, rows, z: h }, sizes }: NonNullable<Grid['finer']>, sheer: number) {
  const steep = sheer * STEEP / SHEER;
  const n = cols - 1, far = new Float32Array(h.length).fill(NEARBY), at = (i: number, j: number) => h[clamp(j, 0, rows - 1) * cols + clamp(i, 0, n)];
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < n; i++) {
    if (!sizes[j * n + i]) continue;
    const k = j * cols + i, slope = Math.hypot(h[k + 1] - h[k] + h[k + cols + 1] - h[k + cols], h[k + cols] - h[k] + h[k + cols + 1] - h[k + 1]) / (2 * s), here = slope < steep ? NEARBY : 1 - smoothstep(steep, sheer, slope);
    for (const m of [k, k + 1, k + cols, k + cols + 1]) far[m] = Math.min(far[m], here);
  }
  const read = (i: number, j: number) => (i < 0 || j < 0 || i > n || j >= rows ? Infinity : far[j * cols + i]), aslant = s * Math.SQRT2;
  const pass = (i: number, j: number, d: 1 | -1) => { far[j * cols + i] = Math.min(read(i, j), read(i + d, j) + s, read(i, j + d) + s, read(i - 1, j + d) + aslant, read(i + 1, j + d) + aslant); };
  for (let k = 0; k < far.length; k++) pass(k % cols, Math.floor(k / cols), -1);
  for (let k = far.length - 1; k >= 0; k--) pass(k % cols, Math.floor(k / cols), 1);
  const reach = Math.round(AROUND / s), ring = [[1, 0], [0.7, 0.7], [0, 1], [-0.7, 0.7], [-1, 0], [-0.7, -0.7], [0, -1], [0.7, -0.7]].map(way => way.map(v => Math.round(v * reach)));
  return {
    far: (i: number, j: number) => far[j * cols + i],
    normal(i: number, j: number): Triple { const row = (v: number) => at(i + 1, j + v) - at(i - 1, j + v), column = (u: number) => at(i + u, j + 1) - at(i + u, j - 1), x = -(row(-1) + 2 * row(0) + row(1)) / (8 * s), z = -(column(-1) + 2 * column(0) + column(1)) / (8 * s), l = Math.hypot(x, 1, z); return [x / l, 1 / l, z / l]; },
    sky: (i: number, j: number) => 1 - 0.6 * clamp(ring.reduce((sum, [u, v]) => sum + Math.max(0, at(i + u, j + v) - at(i, j)), 0) / 8 / AROUND, 0, 1),
  };
}
/** The finer relief around a village, one colour per facet, that of bare ground, or `verge`. `sheer`: the slope from which it is all rock. uv: how far the rock is, in metres, and how much of the sky is seen; flow: which way the rock faces, see `soil` in scene/materials.ts. Its squares are of many sizes: each one is cut at every corner that the smaller ones have on its edges, or pixels would show through. */
export function soil({ grid: { x: west, y: south, finer } }: Ground, sheet: Sheet, verge?: string, sheer = SHEER, moor?: Moor): void {
  if (!finer) return;
  const { grid: { x, y, step: s, cols, rows, z: h }, sizes } = finer, { far, normal, sky } = rocky(finer, sheer), n = cols - 1, c = new Color(), left = x - west, back = south - y - (rows - 1) * s;
  const sizeAt = (i: number, j: number) => (i >= 0 && j >= 0 && i < n && j < rows - 1 ? sizes[j * n + i] : 0), at = (i: number, j: number): P => [left + i * s, h[j * cols + i], back + j * s, i, j];
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < n; i++) {
    const size = sizeAt(i, j);
    if (!size || i % size || j % size) continue;
    const steps = Array.from({ length: size - 1 }, (_, t) => t + 1), across = (row: number, beside: number) => steps.filter(t => (i + t) % (sizeAt(i + t, beside) || Infinity) === 0).map(t => at(i + t, row)), down = (column: number, beside: number) => steps.filter(t => (j + t) % (sizeAt(beside, j + t) || Infinity) === 0).map(t => at(column, j + t));
    const nw = at(i, j), ne = at(i + size, j), sw = at(i, j + size), se = at(i + size, j + size), slope = Math.hypot(ne[1] - nw[1] + se[1] - sw[1], sw[1] - nw[1] + se[1] - ne[1]) / (2 * size * s), heap = sheet.at(nw[0], nw[2]);
    // Of each facet: its right angle, then one of its short edges and the other one, from there.
    ([[ne, [...across(j, j - 1).reverse(), nw], [...down(i + size, i + size), se]], [sw, [...across(j + size, j + size), se], [...down(i, i - 1).reverse(), nw]]] as [P, P[], P[]][]).forEach(([corner, one, other], half) => {
      (verge ? c.set(verge) : bare(c, slope > SHEER ? 0 : slope, nw[1])).multiplyScalar(shade(2 * (j * n + i) + half)); // the grass that goes over the edge of the rock is not greener there
      const end = other.at(-1)!, facets = [...other.map((p, k) => [one[0], p, k ? other[k - 1] : corner]), ...one.slice(1).map((p, k) => [end, one[k], p])];
      const bright = shade(2 * (j * n + i) + half);
      for (const facet of facets) for (const p of facet) { if (moor) { moor(c, west + p[0], south - p[2], slope); c.multiplyScalar(bright); } put(heap, p[0], p[1], p[2], c); heap.uv.push(far(p[3], p[4]), sky(p[3], p[4])); heap.flow.push(...normal(p[3], p[4]), 0); }
    });
  }
}

/* ---------- flat things, cut along the facets of the relief ---------- */
/** Draws a polygon already cut to one facet. `write` adds what the material needs for each point. */
export type Pen = { sheet: Sheet; write: (heap: Heap, p: P) => void; colour: Color };
export const pen = (sheet: Sheet, colour: string, contrast: number): Pen => ({ sheet, colour: new Color(colour), write: (heap, p) => heap.uv.push(p[2] ?? 0, contrast) });
const waterPen = (water: Sheet): Pen => ({ sheet: water, colour: new Color('#ffffff'), write: (heap, p) => heap.flow.push(p[2], p[3], p[4], p[5]) });

const tint = new Color();
function draw(ground: Ground, part: P[], facet: number, lift: number, { sheet, colour, write }: Pen): void {
  const heap = sheet.at(part.reduce((sum, p) => sum + p[0], 0) / part.length, part.reduce((sum, p) => sum + p[1], 0) / part.length), up = signedArea(part) < 0 ? part : [...part].reverse();
  tint.copy(colour).multiplyScalar(shade(facet));
  for (let i = 1; i + 1 < up.length; i++) for (const p of [up[0], up[i], up[i + 1]]) { put(heap, p[0], ground.height(p[0], p[1]) + lift, p[1], tint); write(heap, p); }
}

/** Fills an outline. `carry` gives what each point carries. A facet entirely inside is one triangle, not the pieces left by the triangulation. `above`: only the facets that rise over this altitude. */
export function fill(ground: Ground, rings: P[][], lift: number, use: Pen, carry: (p: P) => number[], above = -Infinity): void {
  const facets = new Map<number, P[][]>(), { step: s, cells: n } = ground;
  for (const t of triangles(rings)) drape(ground, t, (part, k) => { const parts = facets.get(k); if (parts) parts.push(part); else facets.set(k, [part]); });
  for (const [k, parts] of facets) {
    if (!parts.some(part => part.some(([x, z]) => ground.height(x, z) > above))) continue;
    const i = (k >> 1) % n, j = Math.floor((k >> 1) / n), side = ground.square(i, j).size * s, x = i * s, z = j * s - SIDE, whole = parts.reduce((sum, p) => sum + area(p), 0) > (side * side) / 2 - Math.min(0.1, side * side / 100);
    for (const part of whole ? [[[x, z], [x + side, z + side], k & 1 ? [x, z + side] : [x + side, z]]] : parts) draw(ground, part.map(p => [...p, ...carry(p)]), k, lift, use);
  }
}

export const EVEN = 0.08; // metres: how far above the ground a stretch laid from end to end may pass (choix de l'agent)
const FIELDS = 0.105; // metres: over the fields, that lie at 0.1; a stretch never sinks under it
/** Lays a ribbon on the relief, cut along its facets. `even`: where the ground is that even, in metres, a stretch is two triangles laid from end to end instead. */
export function strip(ground: Ground, line: P[], offsets: number[], overlap: number, carry: (column: number, way: P) => number[], lift: number, use: Pen, even = 0): void {
  const rows = ribbon(line, offsets, overlap), at = (i: number, k: number) => [...rows[i].at[k], ...carry(k, rows[i].t)], mix = (p: P, q: P, t: number) => p.map((v, c) => lerp(v, q[c], t));
  const lay = (a: P, b: P, c: P, d: P): void => { // a and b at one end, c and d at the other
    const long = Math.hypot(c[0] - a[0], c[1] - a[1]), steps = Math.ceil(long), high = (p: P) => ground.height(p[0], p[1]), flat = (p: P, q: P) => Array.from({ length: steps - 1 }, (_, i) => (i + 1) / steps).every(t => { const over = lerp(high(p), high(q), t) - high(mix(p, q, t)); return over < even && over > FIELDS - lift; });
    const fits = even > 0 && flat(a, c) && flat(b, d) && flat(b, c), half = even > 0 && long > 10;
    if (!fits && half) { const [p, q] = [mix(a, c, 0.5), mix(b, d, 0.5)]; lay(a, b, p, q); lay(p, q, c, d); return; }
    for (const t of [[a, b, c], [b, d, c]]) if (fits) draw(ground, t, Math.abs(Math.round(a[0] * 13 + a[1])), lift, use); else drape(ground, t, (part, f) => draw(ground, part, f, lift, use));
  };
  for (let i = 0; i + 1 < rows.length; i++) for (let k = 0; k + 1 < offsets.length; k++) lay(at(i, k), at(i, k + 1), at(i + 1, k), at(i + 1, k + 1));
}

const ROADS: [RegExp, string, number][] = [ // first match on the nature given by BD TOPO: colour, and width when the tile has none
  [/^(Route à|Rond)/, '#c9c2b8', 4], [/empierrée|Chemin/, '#dcc191', 2.5], [/Sentier/, '#d3b583', 1.2], [/Escalier/, '#cbbfae', 2], [/./, '#cfc3ae', 2.5],
];
const PARAPET = new Color('#e2cfa8');

const PLAIN = 20, OVER = 0.6; // metres: from afar, the longest stretch of a road, and how far above the relief it goes (choix de l'agent)
/** Roads and paths from afar, without the bridges: a ribbon over the relief, not cut along its facets, for a tenth of the triangles. */
export function plainRoads(ground: Ground, list: Local['roads'], sheet: Sheet): void {
  for (const { kind, width, level, line } of list) if (level < 1) {
    const [, colour, usual] = ROADS.find(([test]) => test.test(kind))!, w = width || usual, use = pen(sheet, colour, 0);
    const points = line.flatMap((p, i) => { const [x, z] = line[i - 1] ?? p, n = Math.ceil(Math.hypot(p[0] - x, p[1] - z) / PLAIN) || 1; return Array.from({ length: n }, (_, k) => [lerp(x, p[0], (k + 1) / n), lerp(z, p[1], (k + 1) / n)]); });
    ribbon(points, [-w / 2, w / 2], width > 0 ? w / 2 : 0).forEach(({ at: [a, b] }, i, rows) => { if (i) { const [c, d] = rows[i - 1].at; draw(ground, [a, b, c], i, OVER, use); draw(ground, [b, d, c], i, OVER, use); } });
  }
}

const endOf = ([x, z]: P) => `${x}|${z}`;
const HANGS = 5; // metres: the median of the 265 bridges that a tile cuts over the water (choix de l'agent)
const BANK = [5, 10, 15, 20, 25, 30, 35, 40]; // metres along the edge of the tile, each way, where the banks of a narrow river are looked for (choix de l'agent)
/**
 * How high the deck of a bridge is at each of its ends. The BD TOPO cuts a long one in several stretches, and a tile at its edge: where two of them meet and no road comes down, the deck goes on, straight from bank to bank
 * (harmonic interpolation along the stretches), and never under the ground.
 * shortcut: over the water at the edge of a tile, whose other bank is unknown, it is as high as the lower of the banks seen along that edge, HANGS metres up at most and where none is seen, so that both tiles agree; for its true height, the tiles should hold it (fabrique).
 */
export function decks(ground: Ground, { roads, basins }: Pick<Local, 'roads' | 'basins'>): Map<string, number> {
  const ends = new Map<string, { least: number; up: number; free: boolean; next: { to: string; near: number }[] }>(), edge = (v: number) => Math.min(Math.abs(v), SIDE - Math.abs(v)) < 0.3, last = (line: P[]) => line[line.length - 1];
  for (const { level, line } of roads) if (level > 0) for (const [p, q] of [[line[0], last(line)], [last(line), line[0]]]) {
    const at = endOf(p), up = ground.height(p[0], p[1]), end = ends.get(at) ?? { least: up, up, free: false, next: [] };
    end.next.push({ to: endOf(q), near: 1 / Math.max(0.1, lengthOf(line)) }); ends.set(at, end);
    if (edge(p[0]) || edge(p[1])) { if ([-5.25, -0.25, 0.25, 5.25].every(off => basins.some(({ rings }) => { const [x, z] = [clamp(p[0] + (edge(p[0]) ? 0 : off), 0.01, SIDE - 0.01), clamp(p[1] + (edge(p[0]) ? off : 0), 0.01 - SIDE, -0.01)]; return spans(rings, [1, 0], z).some(([a, b]) => x > a && x < b); }))) end.up = up + Math.min(HANGS, ...[-1, 1].map(side => Math.max(...BANK.map(off => edge(p[0]) ? ground.height(p[0], clamp(p[1] + side * off, -SIDE, 0)) : ground.height(clamp(p[0] + side * off, 0, SIDE), p[1]))) - up).filter(rise => rise > 1)); } // well over the water, and at quarters of a metre, since the corners of a basin are at halves: both tiles answer the same
    else end.free = end.next.length > 1;
  }
  for (const { level, line } of roads) if (level < 1) for (const p of [line[0], last(line)]) { const end = ends.get(endOf(p)); if (end) end.free = false; }
  const open = [...ends.values()].filter(({ free }) => free);
  for (let i = 0, moved = 1; i < 500 && moved > 0.01; i++) { // Gauss-Seidel
    moved = 0;
    for (const end of open) { const all = end.next.reduce((sum, { near }) => sum + near, 0), up = Math.max(end.least, end.next.reduce((sum, { to, near }) => sum + ends.get(to)!.up * near, 0) / all); moved = Math.max(moved, Math.abs(up - end.up)); end.up = up; }
  }
  return new Map([...ends].map(([at, { up }]) => [at, up]));
}

/** Roads and paths, and bridges as a straight deck between their two ends. Marks the ground they take. The bridges go in each of the `solids`. */
export function roads(ground: Ground, local: Pick<Local, 'roads' | 'basins'>, busy: Cover, sheet: Sheet, ...solids: Sheet[]): void {
  const high = decks(ground, local);
  for (const { kind, width, level, line } of local.roads) {
    const [, colour, usual] = ROADS.find(([test]) => test.test(kind))!, w = width || usual, paved = width > 0;
    for (const [x, z] of along(line, 1.5)) for (let a = -w / 2 - 1; a <= w / 2 + 1; a += 1.5) for (let b = -w / 2 - 1; b <= w / 2 + 1; b += 1.5) busy.mark(x + a, z + b, 1);
    if (level < 1) { strip(ground, line, [-w / 2, w / 2], paved ? w / 2 : 0, () => [0], paved ? 0.24 : 0.17, pen(sheet, colour, 0), EVEN); continue; }
    const rows = ribbon(line, [-w / 2, w / 2], 1), ends = [line[0], line[line.length - 1]].map(p => high.get(endOf(p))! + 0.26), c = new Color(colour);
    let run = 0;
    const deck = rows.map(({ at }, i) => {
      if (i) run += Math.hypot(at[0][0] - rows[i - 1].at[0][0], at[0][1] - rows[i - 1].at[0][1]);
      return at.map(([x, z]) => [x, z, run]);
    }).map(row => row.map(([x, z, s]) => [x, lerp(ends[0], ends[1], s / (run || 1)), z]));
    const heaps = solids.map(solid => solid.at(line[0][0], line[0][1])), lift = ([x, y, z]: P, h: number) => [x, y + h, z];
    const quad = (p: P, q: P, r: P, s: P, paint: Color) => { for (const heap of heaps) for (const v of [p, q, r, q, s, r, p, r, q, q, r, s]) { put(heap, v[0], v[1], v[2], paint); heap.uv.push(0, -1); } }; // both faces
    for (let i = 0; i + 1 < deck.length; i++) {
      quad(deck[i][0], deck[i][1], deck[i + 1][0], deck[i + 1][1], c);
      for (const k of [0, 1]) quad(lift(deck[i][k], -1.2), lift(deck[i][k], 0.8), lift(deck[i + 1][k], -1.2), lift(deck[i + 1][k], 0.8), PARAPET);
    }
  }
}

/** What of a line none of these outlines covers, but for scraps under a metre. */
export function outsideOf(line: P[], shapes: P[][][]): P[][] {
  const out: P[][] = [];
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    if (!l) continue;
    const way: P = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], start = p[0] * way[0] + p[1] * way[1], at = (u: number): P => [p[0] + way[0] * u, p[1] + way[1] * u];
    const cut = (from: number, to: number) => { if (to - from <= 0) return; if (!from && out.at(-1)?.at(-1) === p) out.at(-1)!.push(to === l ? q : at(to)); else out.push([from ? at(from) : p, to === l ? q : at(to)]); };
    let from = 0;
    for (const [a, b] of shapes.flatMap(rings => spans(rings, way, p[1] * way[0] - p[0] * way[1])).sort((a, b) => a[0] - b[0])) { cut(from, Math.min(l, a - start)); from = Math.max(from, b - start); }
    cut(from, l);
  }
  return out.filter(part => lengthOf(part) > 1);
}
/** The height of a basin whose bed is level but for its banks, on nine points out of ten; none on a slope. */
function levelOf(ground: Ground, rings: P[][]): number | undefined {
  const deep = rings[0].map(p => p[1]), beds: number[] = [];
  for (let z = Math.ceil(Math.min(...deep) / 5) * 5; z < Math.max(...deep); z += 5) for (const [a, b] of spans(rings, [1, 0], z)) for (let x = Math.ceil(a / 5) * 5; x < b; x += 5) beds.push(ground.height(x, z));
  const level = beds.sort((a, b) => a - b)[beds.length >> 1];
  return beds.filter(bed => Math.abs(bed - level) < 0.15).length > 0.85 * beds.length ? level : undefined;
}
const STREAM_WIDTH = 4; // metres: the tile only says "Entre 0 et 5 m"
const SHALLOW = 7; // metres from the shore of a village: as far as the bed is seen through the water (choix de l'agent)
/** A shape cut along the squares of a grid, `side` metres wide. */
function squares(shape: P[], side: number): P[][] {
  return [0, 1].reduce<P[][]>((parts, k) => parts.flatMap(part => {
    const at = part.map(p => p[k]), first = Math.floor(Math.min(...at) / side), last = Math.ceil(Math.max(...at) / side);
    return Array.from({ length: last - first }, (_, i) => clip(clip(part, p => p[k] - (first + i) * side), p => (first + i + 1) * side - p[k])).filter(piece => piece.length > 2 && area(piece) > 1e-3);
  }), [shape]);
}
/** Rivers with their flow map, dry beds for the intermittent ones: it is July. Basins stand still. */
export function waters(ground: Ground, { streams, basins }: Local, sheet: Sheet, water: Sheet): void {
  const half = STREAM_WIDTH / 2, wet = waterPen(water);
  const real = basins.filter(({ up }) => up === undefined).map(({ rings }) => rings);
  for (const { permanent, line } of streams) {
    const edge = permanent ? half + 1.6 : 1.6;
    const [a, b] = [line[0], line[line.length - 1]], fall = clamp((ground.height(a[0], a[1]) - ground.height(b[0], b[1])) / (lengthOf(line) || 1), 0, 0.12), speed = 1.2 + fall * 24;
    for (const part of outsideOf(line, real)) { // a basin hides the bed of what runs through it
      strip(ground, part, [-edge, edge], 0, () => [0], 0.12, pen(sheet, permanent ? '#8c8a58' : '#d8c49a', 0), EVEN);
      if (permanent) strip(ground, part, [-half, 0, half], 0, (k, t) => { const v = k === 1 ? speed : speed * 0.3; return [t[0] * v, t[1] * v, k === 1 ? 1 : 0, fall]; }, 0.2, wet, EVEN);
    }
  }
  const banks = ground.grid.finer && real.length === basins.length; // beside a village that draws no water of its own, the banks too: they rise through the flat water, and cut its edge in teeth. Not elsewhere: up to 14,000 triangles a tile
  for (const { rings, up, shore } of basins) {
    const level = up ?? levelOf(ground, rings);
    if (level === undefined || (up === undefined && banks)) fill(ground, rings, 0.2, wet, () => [0, 0, 1, 0], level === undefined ? undefined : level + 0.2);
    if (level === undefined) continue;
    // Still water is flat: its outline alone is cut in triangles. Shallow along the shore of a village: small squares there, whose corners say how deep it is.
    for (const t of triangles(rings)) for (const part of shore ? squares(t, SHALLOW / 2) : [t]) draw(ground.like({ height: () => level }), part.map(p => [...p, 0, 0, shore ? lerp(0.3, 1, smoothstep(0, SHALLOW, nearest(p, shore).far)) : 1, 0]), 0, up === undefined ? 0.2 : 0, wet);
  }
}

/* ---------- a tile in local axes ---------- */
/** The tile, its outlines moved to local axes. */
export type Local = Omit<Tile, 'ground' | 'sources' | 'trees' | 'cleared'> & { cleared: NonNullable<Tile['cleared']>; trees: { x: number; z: number; height: number }[] };
export function localise({ ground, sources: _, ...tile }: Tile): Local {
  const point = ([x, y]: Point): Point => [x - ground.x, ground.y - y], ring = (r: Point[]) => r.map(point);
  const lines = <T extends { line: Point[] }>(list: T[]) => list.map(o => ({ ...o, line: ring(o.line) })), shapes = <T extends { rings: Point[][] }>(list: T[]) => list.map(o => ({ ...o, rings: o.rings.map(ring) }));
  return {
    firs: tile.firs, cleared: { crops: shapes(tile.cleared?.crops ?? []), woods: shapes(tile.cleared?.woods ?? []) }, moor: tile.moor && { ...tile.moor, line: ring(tile.moor.line) }, buildings: shapes(tile.buildings), streams: lines(tile.streams), basins: shapes(tile.basins).map(basin => (basin.shore ? { ...basin, shore: ring(basin.shore) } : basin)), crops: shapes(tile.crops), woods: shapes(tile.woods),
    hedges: lines(tile.hedges), roads: lines(tile.roads), trees: tile.trees.map(({ x, y, height }) => ({ x: x - ground.x, z: ground.y - y, height })),
  };
}
