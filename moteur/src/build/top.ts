// What she flies over: the highest thing there is, every 4 m. Read between two points, a sharp ridge of the ground can be 0.6 m higher (measured on the plateau).
// Bridges are not in it: she can fly through one.
import { Grid } from '../../../commun/tile.ts';
import { shapeOf } from './buildings.ts';
import { SIDE, along, spans, type Ground, type Local } from './ground.ts';
import { slim, type Stand } from './trees.ts';

const STEP = 4;
const OVER = 60; // metres around a tile where what it holds may reach: a building is never cut at the edge. A multiple of STEP

/** Tops of a tile and of 60 m around it, where only what sticks out of the tile is known: minus infinity elsewhere. */
export function topOf(ground: Ground, { buildings, basins }: Pick<Local, 'buildings' | 'basins'>, trees: Stand[]): Grid {
  const cols = (SIDE + 2 * OVER) / STEP + 1, z = new Float32Array(cols * cols).fill(-Infinity);
  /** Raises every corner of the cells that a rectangle touches, in local axes: read between them, the grid is nowhere lower than it. */
  const raise = (west: number, east: number, north: number, south: number, y: number) => {
    const at = (v: number) => (v + OVER) / STEP, last = cols - 1;
    for (let j = Math.max(0, Math.floor(at(north + SIDE))); j <= Math.min(last, Math.ceil(at(south + SIDE))); j++)
      for (let i = Math.max(0, Math.floor(at(west))); i <= Math.min(last, Math.ceil(at(east))); i++) z[j * cols + i] = Math.max(z[j * cols + i], y);
  };
  const { step, cols: points, z: relief, finer } = ground.grid;
  for (let a = 0; a <= SIDE; a += STEP) for (let b = -SIDE; b <= 0; b += STEP) raise(a, a, b, b, ground.height(a, b));
  relief.forEach((y, k) => { const a = (k % points) * step, b = Math.floor(k / points) * step - SIDE; if (a % STEP || (b + SIDE) % STEP) raise(a, a, b, b, y); }); // its summits, between two of ours
  finer?.grid.z.forEach((y, k) => { const { grid: { x, y: south, step, cols, rows } } = finer, u = k % cols, v = Math.floor(k / cols), a = x + u * step - ground.grid.x, b = ground.grid.y - south - (rows - 1 - v) * step; if (u && v && finer.sizes[(v - 1) * (cols - 1) + u - 1]) raise(a, a, b, b, y); }); // a cliff rises between two of ours
  for (const { rings, up } of basins) if (up !== undefined) for (let b = 0.5 - SIDE; b < 0; b++) for (const [from, to] of spans(rings, [1, 0], b)) raise(from, to, b, b, up); // over its bed
  for (const building of buildings) {
    const { roof } = shapeOf(ground, building), { rings } = building, put = ([a, b]: number[]) => raise(a, a, b, b, roof([a, b]));
    for (const ring of rings) { ring.forEach(put); along([...ring, ring[0]], 1).forEach(put); }
    const norths = rings[0].map(p => p[1]);
    for (let b = Math.min(...norths) + 0.5; b < Math.max(...norths); b++) for (const [from, to] of spans(rings, [1, 0], b)) for (let a = from; a < to; a++) put([a, b]);
  }
  for (const { x, z: b, height } of trees) { const r = height * slim(height) * 0.5; raise(x - r, x + r, b - r, b + r, ground.height(x, b) + height); }
  return new Grid(ground.grid.x - OVER, ground.grid.y - OVER, STEP, cols, z);
}

/** One grid for a whole plateau, from the tops of its tiles. (x, y) is its south-west corner. Where a tile is missing, no height is finite. */
export function joinTops(x: number, y: number, w: number, d: number, tops: Grid[]): Grid {
  const cols = w / STEP + 1, rows = d / STEP + 1, z = new Float32Array(cols * rows).fill(-Infinity);
  for (const top of tops) {
    const di = (top.x - x) / STEP, dj = rows - top.rows - (top.y - y) / STEP;
    for (let j = Math.max(0, -dj); j < Math.min(top.rows, rows - dj); j++) for (let i = Math.max(0, -di); i < Math.min(top.cols, cols - di); i++) {
      const k = (j + dj) * cols + i + di;
      z[k] = Math.max(z[k], top.z[j * top.cols + i]);
    }
  }
  return new Grid(x, y, STEP, cols, z);
}
