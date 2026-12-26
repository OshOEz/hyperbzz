// The far relief: 16 km squares, one point every 250 m, down to the horizon.
import { BufferAttribute, BufferGeometry, Color, Mesh, Sphere, Vector3, type Material } from 'three';
import { tileKey, type Grid } from '../../../commun/tile.ts';
import { bare } from '../build/ground.ts';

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

/** One point out of how many, by distance in metres from the eye to the square. */
export const strideAt = (distance: number): 1 | 2 | 4 => (distance < 6000 ? 1 : distance < 20_000 ? 2 : 4);

type Keys = { has(key: string): boolean; keys(): Iterable<string> };
type FarTile = { mesh: Mesh; x: number; y: number; dress(stride: number, covered: Keys): void };
/** x and y: Lambert-93 metres of the south-west corner. `covered` names the tiles on show: the far relief leaves them their place. */
export function farTile(grid: Grid, material: Material): FarTile {
  const { cols, step, z, x, y } = grid, cells = cols - 1, position = new Float32Array(z.length * 6), color = new Uint8Array(z.length * 8), c = new Color(), at = (i: number, j: number) => z[Math.min(j, cells) * cols + Math.min(i, cells)];
  for (let k = 0; k < z.length; k++) {
    const i = k % cols, j = Math.floor(k / cols), slope = Math.hypot(at(i + 1, j) - at(i, j), at(i, j + 1) - at(i, j)) / step;
    bare(c, slope * 1.6, z[k]); // 250 m steps flatten the slopes
    for (const half of [0, 1]) {
      const v = k + half * z.length;
      position.set([i * step, z[k] - half * DROP, (j - cells) * step], v * 3);
      color.set([c.r * 255, c.g * 255, c.b * 255, 255], v * 4);
    }
  }
  const geometry = new BufferGeometry().setAttribute('position', new BufferAttribute(position, 3)).setAttribute('color', new BufferAttribute(color, 4, true)), mesh = new Mesh(geometry, material);
  const heights = [z.reduce((a, b) => Math.min(a, b)) - DROP, z.reduce((a, b) => Math.max(a, b))], half = (cells * step) / 2;
  geometry.boundingSphere = new Sphere(new Vector3(half, (heights[0] + heights[1]) / 2, -half), Math.hypot(half, half, (heights[1] - heights[0]) / 2) + 200); // 200: the curve of the Earth
  // As long as the longest list: a covered tile takes away as many triangles as its walls can add.
  const index = new BufferAttribute(new Uint16Array((cells * cells + 4 * cells) * 6), 1);
  geometry.setIndex(index);
  let worn = '';
  return {
    mesh, x, y,
    dress(stride, covered) {
      const here = [...covered.keys()].filter(key => { const [i, j] = key.split('_').map(Number); return i * 1000 >= x && i * 1000 < x + cells * step && j * 1000 >= y && j * 1000 < y + cells * step; }).sort(), wear = `${stride}|${here}`;
      if (wear === worn) return;
      worn = wear;
      const list = farIndex(cells, stride, (i, j) => covered.has(tileKey(Math.floor((x + i * step) / 1000), Math.floor((y + (cells - 1 - j) * step) / 1000))));
      index.array.set(list);
      index.needsUpdate = true;
      geometry.setDrawRange(0, list.length);
    },
  };
}
