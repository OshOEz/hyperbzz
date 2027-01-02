// Reads the tiles written by fabrique/tile.py and fabrique/far.py. Everything comes out in Lambert-93 metres.
type Rings = number[][];
export type RawFar = {
  format: string; origin: [number, number]; size: [number, number]; sources: string[];
  relief: { step: number; z_step: number; base: number; cols: number; z: number[] };
};
export type RawTile = RawFar & {
  xy_step: number; height_step: number; trees: number[];
  tables: Record<'buildings' | 'water_lines' | 'water_areas' | 'crops' | 'woods' | 'roads', string[]>;
  buildings: [kind: number, height: number, rings: Rings][];
  water_lines: [kind: number, persistence: number, width: number, flow: number, rings: Rings][];
  water_areas: [kind: number, persistence: number, rings: Rings][];
  crops: [code: number, axis: number, rings: Rings][];
  woods: [kind: number, height: number, trees: number, rings: Rings][];
  hedges: [height: number, trees: number, rings: Rings][];
  roads: [kind: number, width: number, level: number, rings: Rings][];
};
/** carreaux.json: the tiles that exist, and the version to put in their address. */
export type TileIndex = { tiles: Record<string, string>; far: Record<string, string> };

export type Point = [x: number, y: number];
/** Kinds and codes are kept as IGN gives them. A height or a width of 0 is unknown. Rings are open: the first point is not repeated. */
export type Tile = {
  sources: string[]; ground: Grid;
  buildings: { kind: string; height: number; rings: Point[][] }[];
  streams: { kind: string; permanent: boolean; width: string; flow: string; line: Point[] }[]; // points run downstream
  basins: { kind: string; permanent: boolean; rings: Point[][]; up?: number; shore?: Point[] }[]; // `up`: the altitude of the water of a village of ours, `shore`: along what it is shallow. That of IGN lies on its relief
  crops: { code: string; axis: number; rings: Point[][] }[]; // axis of the rows: degrees from east towards north, under 180
  woods: { kind: string; height: number; trees: number; rings: Point[][]; bare?: true }[]; // `bare`: planted by a village of ours on the ground that was there, whose colour stays
  hedges: { height: number; trees: number; line: Point[] }[];
  roads: { kind: string; width: number; level: number; line: Point[] }[]; // level 1 and more: a bridge
  trees: { x: number; y: number; height: number }[];
  /** Its lone trees are firs: a village says so, see `conifers` in decor.ts. */
  firs?: true;
  /** Where its bare ground is the moor of a village of ours, and the style of that village, see `moor` in decor.ts. */
  moor?: { line: Point[]; style: string };
  /** What of its fields and woods a village of ours has cleared: only the colour of their ground is left. */
  cleared?: Pick<Tile, 'crops' | 'woods'>;
};

/** Name of a tile from its south-west corner, in kilometres. */
export const tileKey = (x: number, y: number): string => `${x}_${y}`;

const clamp = (v: number, low: number, high: number) => Math.min(high, Math.max(low, v));

/** A finer relief over a part of a tile. `sizes`, cell by cell: the side in cells of the square that is drawn there, whose heights all lie on its two facets; 0 where there is none, and the tile shows. */
export type Finer = { grid: Grid; sizes: Uint8Array };
/** Heights on a square grid, row by row from the north-west corner. (x, y) is the south-west corner. Under what is `finer`, its own readings go down: only its mesh reads them. */
export class Grid {
  readonly finer?: Finer;
  readonly x: number; readonly y: number; readonly step: number; readonly cols: number; readonly rows: number; readonly z: Float32Array;
  constructor(x: number, y: number, step: number, cols: number, z: Float32Array, finer?: Finer) {
    if (finer) this.finer = finer;
    this.x = x; this.y = y; this.step = step; this.cols = cols; this.rows = z.length / cols; this.z = z;
  }
  /** Whether a finer relief is drawn over it there. */
  hidden(x: number, y: number): boolean {
    if (!this.finer) return false;
    const { grid, sizes } = this.finer, i = Math.floor((x - grid.x) / grid.step), j = Math.floor(grid.rows - 1 - (y - grid.y) / grid.step);
    return i >= 0 && j >= 0 && i < grid.cols - 1 && j < grid.rows - 1 && sizes[j * (grid.cols - 1) + i] > 0;
  }
  /** Two triangles per cell, split from its north-west to its south-east corner: a mesh must split them the same way. */
  height(x: number, y: number): number {
    if (this.hidden(x, y)) return this.finer!.grid.height(x, y);
    const { cols, rows, step, z } = this;
    const u = clamp((x - this.x) / step, 0, cols - 1), v = clamp(rows - 1 - (y - this.y) / step, 0, rows - 1);
    const i = Math.min(Math.floor(u), cols - 2), j = Math.min(Math.floor(v), rows - 2), a = u - i, b = v - j, k = j * cols + i;
    const nw = z[k], ne = z[k + 1], sw = z[k + cols], se = z[k + cols + 1];
    return a > b ? nw + (ne - nw) * a + (se - ne) * b : nw + (sw - nw) * b + (se - sw) * a;
  }
}

function decodeRelief({ origin: [x, y], relief: { step, z_step, base, cols, z: differences } }: RawFar): Grid {
  const z = new Float32Array(differences.length), above = new Int32Array(cols).fill(base);
  for (let k = 0, run = 0; k < z.length; k++) {
    const i = k % cols;
    run = (i ? run : 0) + differences[k];
    above[i] += run;
    z[k] = above[i] * z_step;
  }
  return new Grid(x, y, step, cols, z);
}

function expect(raw: RawFar, format: string) {
  if (raw.format !== format) throw new Error(`unknown tile format: ${raw.format}`);
}

export function decodeFar(raw: RawFar): Grid {
  expect(raw, 'hyperbzz-far/1');
  return decodeRelief(raw);
}

export function decodeTile(raw: RawTile): Tile {
  expect(raw, 'hyperbzz-tile/1');
  const { origin: [x0, y0], xy_step: s, height_step: hs, tables: T } = raw;
  const points = (flat: number[]): Point[] => {
    const out: Point[] = [];
    for (let i = 0, x = 0, y = 0; i < flat.length; i += 2) out.push([x0 + (x += flat[i]) * s, y0 + (y += flat[i + 1]) * s]);
    return out;
  };
  const trees: Tile['trees'] = [];
  for (let i = 0, x = 0, y = 0; i < raw.trees.length; i += 3) {
    trees.push({ x: x0 + (x += raw.trees[i]) * s, y: y0 + (y += raw.trees[i + 1]) * s, height: raw.trees[i + 2] * hs });
  }
  return {
    sources: raw.sources, ground: decodeRelief(raw), trees,
    buildings: raw.buildings.map(([k, h, r]) => ({ kind: T.buildings[k], height: h * hs, rings: r.map(points) })),
    streams: raw.water_lines.map(([k, p, w, f, r]) => ({
      kind: T.water_lines[k], permanent: T.water_lines[p] === 'Permanent', width: T.water_lines[w], flow: T.water_lines[f], line: points(r[0]),
    })),
    basins: raw.water_areas.map(([k, p, r]) => ({ kind: T.water_areas[k], permanent: T.water_areas[p] === 'Permanent', rings: r.map(points) })),
    crops: raw.crops.map(([c, axis, r]) => ({ code: T.crops[c], axis, rings: r.map(points) })),
    woods: raw.woods.map(([k, h, n, r]) => ({ kind: T.woods[k], height: h * hs, trees: n, rings: r.map(points) })),
    hedges: raw.hedges.map(([h, n, r]) => ({ height: h * hs, trees: n, line: points(r[0]) })),
    // a ford is « Gué ou radier » in BD TOPO, not a number: it lies on the ground
    roads: raw.roads.map(([k, w, l, r]) => ({ kind: T.roads[k], width: w * hs, level: Number(T.roads[l]) || 0, line: points(r[0]) })),
  };
}
