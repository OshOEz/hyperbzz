// The far relief: 16 km squares, one point every 250 m, down to the horizon.
import { BufferAttribute, BufferGeometry, Color, Group, Mesh, Sphere, Vector3, type Frustum, type Material } from 'three';
import { tileKey, type Grid } from '../../../commun/tile.ts';
import { bare, type Sphere as SphereAround, type Triple } from '../build/ground.ts';
import { inView } from '../build/index.ts';

const CURVE = 600; // metres: how far down the curve of the Earth takes the horizon, 90 km away
const DROP = 60; // metres: how far the walls go down around a hole, to close the seam with the finer relief of the tiles

/** Triangles of a square of `cells` × `cells`, taking one point out of `stride`. Vertices: row by row from the north-west, then the same again, lowered. */
export function farIndex(cells: number, stride: number, covered: (i: number, j: number) => boolean): Uint16Array {
  const cols = cells + 1, low = cols * cols, out: number[] = [];
  const open = (i: number, j: number) => i >= 0 && j >= 0 && i < cells && j < cells && !covered(i, j);
  for (let j = 0; j < cells; j += stride) for (let i = 0; i < cells; i += stride) {
    if (!open(i, j)) continue;
    const nw = j * cols + i, ne = nw + stride, sw = nw + stride * cols, se = sw + stride;
    out.push(nw, se, ne, nw, sw, se);
    for (const [p, q, beyond] of [[ne, nw, open(i, j - stride)], [nw, sw, open(i - stride, j)], [sw, se, open(i, j + stride)], [se, ne, open(i + stride, j)]] as const) if (!beyond) out.push(p, p + low, q, q, p + low, q + low);
  }
  return Uint16Array.from(out);
}

type Stride = 1 | 2 | 4;
/** One point out of how many, by distance in metres from the eye to the square. */
export const strideAt = (distance: number): Stride => (distance < 6000 ? 1 : distance < 20_000 ? 2 : 4);
const SIDE = 16_000, BLOCK = 2 * SIDE; // metres
export const strideOf = ({ x, y }: Grid, at: { x: number; y: number }): Stride =>
  strideAt(Math.hypot(...[at.x - x, at.y - y].map(d => Math.max(0, Math.abs(d - SIDE / 2) - SIDE / 2))));
/** The squares that share a draw call when they are at the longest stride: they are light, and there are twenty of them down to the horizon. Nearer, each is drawn alone. */
export function farBlocks(grids: Grid[]): Grid[][] {
  const blocks = new Map<string, Grid[]>();
  for (const grid of grids) { const key = `${Math.floor(grid.x / BLOCK)}|${Math.floor(grid.y / BLOCK)}`, block = blocks.get(key); if (block) block.push(grid); else blocks.set(key, [grid]); }
  return [...blocks.values()];
}
/** Lambert-93 metres of the south-west corner of some squares. */
const corner = (grids: Grid[]) => ({ x: Math.min(...grids.map(g => g.x)), y: Math.min(...grids.map(g => g.y)) });
/** Around some squares, from the south-west corner of the block they are in. */
export function farAround(grids: Grid[], block: Grid[]): { sphere: SphereAround; box: Triple } {
  const { x, y } = corner(block), low = corner(grids), wide = Math.max(...grids.map(g => g.x)) + SIDE - low.x, deep = Math.max(...grids.map(g => g.y)) + SIDE - low.y, z = grids.map(g => g.z);
  const bottom = Math.min(...z.map(list => list.reduce((a, b) => Math.min(a, b)))) - DROP - CURVE, top = Math.max(...z.map(list => list.reduce((a, b) => Math.max(a, b))));
  const box: Triple = [wide / 2, (top - bottom) / 2, deep / 2];
  return { sphere: [low.x - x + wide / 2, (bottom + top) / 2, y - low.y - deep / 2, Math.hypot(...box)], box };
}
type Keys = { has(key: string): boolean; keys(): Iterable<string> };
/** The triangles of one square. `covered` names the tiles on show: the far relief leaves them their place. */
export const squareIndex = ({ x, y, cols, step }: Grid, stride: Stride, covered: Pick<Keys, 'has'>): Uint16Array =>
  farIndex(cols - 1, stride, (i, j) => covered.has(tileKey(Math.floor((x + i * step) / 1000), Math.floor((y + (cols - 2 - j) * step) / 1000))));

type FarBlock = { group: Group; x: number; y: number; dress(at: { x: number; y: number }, covered: Keys): void; look(view: Frustum): void };
export function farBlock(grids: Grid[], material: Material): FarBlock {
  const { x, y } = corner(grids), points = grids.map(g => 2 * g.z.length), firsts = points.map((_, n) => points.slice(0, n).reduce((a, b) => a + b, 0)), all = points.reduce((a, b) => a + b), position = new Float32Array(all * 3), color = new Uint8Array(all * 4), c = new Color();
  grids.forEach((grid, n) => {
    const { cols, step, z } = grid, cells = cols - 1, at = (i: number, j: number) => z[Math.min(j, cells) * cols + Math.min(i, cells)];
    for (let k = 0; k < z.length; k++) {
      const i = k % cols, j = Math.floor(k / cols), slope = Math.hypot(at(i + 1, j) - at(i, j), at(i, j + 1) - at(i, j)) / step;
      bare(c, slope * 1.6, z[k]); // 250 m steps flatten the slopes
      for (const half of [0, 1]) {
        const v = firsts[n] + k + half * z.length;
        position.set([grid.x - x + i * step, z[k] - half * DROP, y - grid.y + (j - cells) * step], v * 3);
        color.set([c.r * 255, c.g * 255, c.b * 255, 255], v * 4);
      }
    }
  });
  const group = new Group(), positions = new BufferAttribute(position, 3), colors = new BufferAttribute(color, 4, true);
  /** A mesh over the shared points, with room for `cells` × `cells` squares of two triangles for each of `mine`: a covered tile takes away as many triangles as its walls can add. */
  const mesh = (mine: Grid[], cells: number) => {
    const geometry = new BufferGeometry().setAttribute('position', positions).setAttribute('color', colors).setIndex(new BufferAttribute(new Uint16Array(mine.length * (cells * cells + 4 * cells) * 6), 1)), bounds = farAround(mine, grids), [a, b, d, r] = bounds.sphere;
    geometry.boundingSphere = new Sphere(new Vector3(a, b, d), r);
    const out = Object.assign(new Mesh(geometry, material), { bounds });
    group.add(out);
    return out;
  };
  const wearing = ({ geometry }: Mesh, list: number[]) => {
    const index = geometry.index!;
    index.array.set(list);
    index.needsUpdate = true;
    geometry.setDrawRange(0, list.length);
  };
  const alone = grids.map(grid => mesh([grid], grid.cols - 1)), together = mesh(grids, (grids[0].cols - 1) / 4);
  let worn = '';
  return {
    group, x, y,
    dress(at, covered) {
      const strides = grids.map(grid => strideOf(grid, at)), here = [...covered.keys()].filter(key => { const [i, j] = key.split('_').map(Number); return grids.some(g => i * 1000 >= g.x && i * 1000 < g.x + SIDE && j * 1000 >= g.y && j * 1000 < g.y + SIDE); }).sort(), wear = `${strides}|${here}`;
      if (wear === worn) return;
      worn = wear;
      const lists = grids.map((grid, n) => Array.from(squareIndex(grid, strides[n], covered), v => v + firsts[n]));
      alone.forEach((mesh, n) => wearing(mesh, strides[n] === 4 ? [] : lists[n]));
      wearing(together, lists.filter((_, n) => strides[n] === 4).flat());
    },
    look(view) { for (const mesh of [...alone, together]) mesh.visible = mesh.geometry.drawRange.count > 0 && inView(view, mesh.bounds, group.position.x, group.position.z); },
  };
}
