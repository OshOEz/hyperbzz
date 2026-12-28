// The hand that draws every village: its colours, and the few pieces that more than one kind is made of. All of them are boxes, in the axes of the station: x right, y up, z behind.
import type { Floor, Place } from '../../../commun/kinds.ts';
import { DARK, ROOF, WOOD, type Box } from './terrace.ts';

export const HONEY = '#ffd76a', AMBER = '#e0a63c', PAPER = '#e6e1f1', INK = '#2b1d4a', STRAW = ['#f0bd72', '#e5ab5e', '#f5cd8c'];
/** Metres from the middle of the carrier to that of the pot of honey, on its left. */
export const ASIDE = -0.95;

/** A hexagon that faces her, lying on a side: three planks across each other, each as wide as a side, and a hair less deep than the last, or their faces would fight. */
export const cell = (x: number, y: number, z: number, side: number, depth: number, colour: string, lean = 0): Box[] => [0, 1, 2].map((i): Box => [x, y, z, side, side * Math.sqrt(3), depth - i * 0.012, colour, lean + i * Math.PI / 3]);
/** A bar between two points of a plane that faces her. */
export const bar = (x0: number, y0: number, x1: number, y1: number, z: number, thick: number, colour: string): Box => [(x0 + x1) / 2, (y0 + y1) / 2, z, Math.hypot(x1 - x0, y1 - y0), thick, thick, colour, Math.atan2(y1 - y0, x1 - x0)];
/** Posts under the corners of a floor, down past the lowest ground under it. */
export const posts = ({ at: [x, up, ahead], air }: Floor, [left, right, front, back]: number[]): Box[] => [left, right].flatMap(dx => [front, back].map((dz): Box => [x + dx, up - (air + 0.3) / 2 - 0.05, -ahead + dz, 0.16, air + 0.3, 0.16, DARK]));


/** A floor of 3.2 m, and on it one to three cells of straw that get smaller, under a violet hood: the silhouette of a straw hive. It faces the inn, behind it. What holds the floor is the matter of the kind. */
export function* home({ at: [x, up, ahead] }: Floor, chance: () => number): Generator<Box> {
  const z = -ahead, storeys = 1 + Math.floor(chance() * 3), lean = (chance() - 0.5) * 0.12, violet = Math.floor(chance() * 2), wood = Math.floor(chance() * 3), aside = (chance() - 0.5) * 0.5;
  for (let i = 0; i < 4; i++) yield [x, up - 0.04, z - 1.2 + i * 0.8, 3.2, 0.08, 0.775, WOOD[(i + wood) % 3]];
  const sides = [[1.22], [1.08, 0.66], [0.98, 0.7, 0.42]][storeys - 1], middle = -0.4;
  let y = up, across = x;
  for (const [i, side] of sides.entries()) {
    const tall = side * Math.sqrt(3), deep = 1.6 - i * 0.3; y += tall / 2;
    yield* cell(across, y, z + middle, side, deep, STRAW[(i + wood) % 3], lean);
    if (i === sides.length - 1) for (const turn of [-1, 0, 1]) { // the hood, on its three upper sides
      const angle = lean - turn * Math.PI / 3, out = tall / 2 + 0.03;
      yield [across - Math.sin(angle) * out, y + Math.cos(angle) * out, z + middle, side + 0.12, 0.1, deep + 0.3, ROOF[(violet + Math.abs(turn)) % 2], angle];
    }
    y += tall / 2 - 0.12; across -= Math.sin(lean) * tall;
  }
  // A round door, too small for whoever lives there, and the board they leave from.
  const front = z + middle + 0.8;
  yield* cell(x + aside, up + 0.72, front + 0.02, 0.42, 0.06, AMBER);
  yield* cell(x + aside, up + 0.72, front + 0.05, 0.31, 0.06, INK);
  yield [x + aside, up + 0.3, front + 0.17, 0.9, 0.06, 0.34, WOOD[wood]];
}

/** Two planks from the edge of one floor to that of another, `half` metres from their middles. A box turns only around z: towards her they go down by steps. */
export function* planks([x0, y0, a0]: Place, [x1, y1, a1]: Place, half0: number, half1: number): Generator<Box> {
  const dx = x1 - x0, da = a1 - a0;
  if (Math.abs(dx) > Math.abs(da)) {
    const way = Math.sign(dx), from = x0 + way * (half0 - 0.1), to = x1 - way * (half1 - 0.1), z = -(a0 + a1) / 2;
    for (const dz of [-0.24, 0.24]) yield [(from + to) / 2, (y0 + y1) / 2 - 0.05, z + dz, Math.hypot(to - from, y1 - y0), 0.06, 0.42, WOOD[dz < 0 ? 0 : 1], Math.atan2(y1 - y0, to - from)];
    return;
  }
  const way = Math.sign(da), from = a0 + way * (half0 - 0.1), to = a1 - way * (half1 - 0.1), steps = Math.max(1, Math.ceil(Math.abs(y1 - y0) / 0.18)), x = (x0 + x1) / 2;
  for (let i = 0; i < steps; i++) for (const side of [-0.24, 0.24]) yield [x + side, y0 + (y1 - y0) * (i + 0.5) / steps - 0.05, -(from + (to - from) * (i + 0.5) / steps), 0.42, 0.06, Math.abs(to - from) / steps + 0.06, WOOD[side < 0 ? 0 : 1]];
}

/** Planks from each home to the next one, where neither is much higher. */
export const between = (homes: Floor[]): Box[] => homes.flatMap(({ at }, i) => (i && Math.abs(at[1] - homes[i - 1].at[1]) < 1.5 ? [...planks(homes[i - 1].at, at, 1.6, 1.6)] : []));
