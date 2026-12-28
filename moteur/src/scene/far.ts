// The far relief: 16 km squares, one point every 250 m, down to the horizon.
import { BufferAttribute, BufferGeometry, Color, Group, Mesh, Sphere, Vector3, type Frustum, type Material } from 'three';
import { tileKey, type Grid } from '../../../commun/tile.ts';
import { alongHilbert, bare, type Part, type Sphere as SphereAround, type Triple } from '../build/ground.ts';
import { rangeInView } from '../build/index.ts';

const CURVE = 600; // metres: how far down the curve of the Earth takes the horizon, 90 km away
const DROP = 60; // metres: how far the walls go down around a hole, to close the seam with the finer relief of the tiles

/** Triangles of a square of `cells` × `cells`, taking one point out of `stride`. Vertices: row by row from the north-west, then the same again, lowered. `part`: only those of a smaller square, from its first cell. */
export function farIndex(cells: number, stride: number, covered: (i: number, j: number) => boolean, part = { i: 0, j: 0, cells }): Uint16Array {
  const cols = cells + 1, low = cols * cols, out: number[] = [];
  const open = (i: number, j: number) => i >= 0 && j >= 0 && i < cells && j < cells && !covered(i, j);
  for (let j = part.j; j < part.j + part.cells; j += stride) for (let i = part.i; i < part.i + part.cells; i += stride) {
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
type Keys = { has(key: string): boolean };
const PARTS = 4; // along a side of a square: 4 km each
type Square = { grid: Grid; i: number; j: number; cells: number; sphere: SphereAround; box: Triple };
/** The squares of a block by parts of 4 km, along a Hilbert curve, so that those of one square follow each other. */
export function farParts(grids: Grid[]): Square[] {
  const { x, y } = corner(grids);
  return grids.flatMap(grid => {
    const cells = (grid.cols - 1) / PARTS;
    return Array.from({ length: PARTS ** 2 }, (_, k): Square & { along: number } => {
      const i = (k % PARTS) * cells, j = Math.floor(k / PARTS) * cells, half = cells * grid.step / 2;
      let low = Infinity, high = -Infinity;
      for (let b = j; b <= j + cells; b++) for (let a = i; a <= i + cells; a++) { const z = grid.z[b * grid.cols + a]; low = Math.min(low, z); high = Math.max(high, z); }
      const east = grid.x - x + i * grid.step + half, north = grid.y - y + SIDE - j * grid.step - half, box: Triple = [half, (high - low + DROP + CURVE) / 2, half];
      return { grid, i, j, cells, box, sphere: [east, high - box[1], -north, Math.hypot(...box)], along: alongHilbert(east / BLOCK, 1 - north / BLOCK) };
    });
  }).sort((a, b) => a.along - b.along);
}
/** What a block draws from a place: a mesh for each of its squares, and one for all those at the longest stride, by parts. `covered` names the tiles on show: the far relief leaves them their place. */
export function farDressed(parts: Square[], at: { x: number; y: number }, covered: Keys): { grid?: Grid; parts: (Part & { grid: Grid; list: Uint16Array })[] }[] {
  const meshes = new Map<Grid | undefined, (Part & { grid: Grid; list: Uint16Array })[]>();
  for (const { grid, i, j, cells, sphere, box } of parts) {
    const { x, y, cols, step } = grid, stride = strideOf(grid, at), list = farIndex(cols - 1, stride, (a, b) => covered.has(tileKey(Math.floor((x + a * step) / 1000), Math.floor((y + (cols - 2 - b) * step) / 1000))), { i, j, cells });
    if (!list.length) continue;
    const owner = stride === 4 ? undefined : grid, mine = meshes.get(owner) ?? [], last = mine.at(-1);
    meshes.set(owner, mine); mine.push({ grid, list, sphere, box, first: last ? last.first + last.count : 0, count: list.length });
  }
  return [...meshes].map(([grid, parts]) => ({ grid, parts }));
}

type FarBlock = { group: Group; x: number; y: number; dress(at: { x: number; y: number }, covered: Keys & { keys(): Iterable<string> }): void; look(view: Frustum): void };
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
    const geometry = new BufferGeometry().setAttribute('position', positions).setAttribute('color', colors).setIndex(new BufferAttribute(new Uint16Array(mine.length * (cells * cells + 4 * cells) * 6), 1)), [a, b, d, r] = farAround(mine, grids).sphere;
    geometry.boundingSphere = new Sphere(new Vector3(a, b, d), r);
    const out = Object.assign(new Mesh(geometry, material), { parts: [] as Part[] });
    group.add(out);
    return out;
  };
  const wearing = (worn: ReturnType<typeof mesh>, parts: (Part & { list: Uint16Array; grid: Grid })[] = []) => {
    const index = worn.geometry.index!;
    for (const { list, grid, first } of parts) { const shift = firsts[grids.indexOf(grid)]; list.forEach((v, k) => { index.array[first + k] = v + shift; }); }
    index.needsUpdate = true;
    worn.parts = parts;
    worn.geometry.setDrawRange(0, parts.reduce((sum, { count }) => sum + count, 0));
  };
  const alone = grids.map(grid => mesh([grid], grid.cols - 1)), together = mesh(grids, (grids[0].cols - 1) / 4), parts = farParts(grids);
  let worn = '';
  return {
    group, x, y,
    dress(at, covered) {
      const strides = grids.map(grid => strideOf(grid, at)), here = [...covered.keys()].filter(key => { const [i, j] = key.split('_').map(Number); return grids.some(g => i * 1000 >= g.x && i * 1000 < g.x + SIDE && j * 1000 >= g.y && j * 1000 < g.y + SIDE); }).sort(), wear = `${strides}|${here}`;
      if (wear === worn) return;
      worn = wear;
      const dressed = farDressed(parts, at, covered);
      grids.forEach((grid, n) => wearing(alone[n], dressed.find(mesh => mesh.grid === grid)?.parts));
      wearing(together, dressed.find(mesh => !mesh.grid)?.parts);
    },
    look(view) {
      for (const mesh of [...alone, together]) {
        const range = rangeInView(view, mesh.parts, group.position.x, group.position.z);
        mesh.visible = !!range;
        if (range) mesh.geometry.setDrawRange(range.first, range.count);
      }
    },
  };
}
