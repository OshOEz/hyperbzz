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
export const paths = (homes: Floor[]): Box[] => homes.flatMap(({ at }, i) => (i && Math.abs(at[1] - homes[i - 1].at[1]) < 1.5 ? [...planks(homes[i - 1].at, at, 1.6, 1.6)] : []));
/** Planks from where the carrier lands to the inn: straight behind it, beside it, or round the corner between the two. */
export function landing(foot: Place, { at: inn }: Floor): Box[] {
  const [right, , ahead] = foot.map((v, axis) => v - inn[axis]), half = 1.35, under: Place = [foot[0], foot[1] - 0.06, foot[2]];
  const beside = right - half < 1.65 && right + half > -1.95, level = [Math.max(-1.5, ahead - half), Math.min(3.3, ahead + half)]; // the edges of the floor of the inn, see terrace.ts
  if (beside || ahead - half < 3.3 - 0.8) {
    if (beside) { const aside = Math.abs(foot[1] - inn[1]) > 0.5 ? 0.4 : 0; return [...planks([foot[0] - 0.4 - aside, under[1], foot[2]], [inn[0] + 1.2 - aside, inn[1], inn[2] + 0.9], 1.3, 2.4)]; } // `aside`: stairs keep out of her way
    const along = inn[2] + (level[0] + level[1]) / 2; return [...planks([foot[0], under[1], along], [inn[0] - 0.15, inn[1], along], half, 1.8)];
  }
  const side = Math.sign(right), turn: Place = [inn[0] + (side > 0 ? 1.2 : -1.5), under[1], foot[2]]; // at the height of the landing, straight ahead of the inn
  return [...planks(under, turn, half, -0.45), ...planks(turn, [turn[0], inn[1], inn[2] + 0.9], 0.45, 2.4)];
}

/** Between her way out, from DECK, and her way back, to the door: see acts/exit.ts and acts/join.ts. */
const FROM = [-4.4, 1.3];
const EDGE = -5.85, LEVEL = -0.9; // metres: the outer edge of the platform and the top of its planks, see station.ts
/** From the edge of the platform to the top of the way, right under the way she flies, at the height of the planks. Nothing when that is right there. Askew, a box cannot follow it: every metre is a step of its own, a little further ahead or behind, with posts on both sides, but for the last three: she may dive from there. */
export function* gangway(top: Place): Generator<Box> {
  const right = top[0] - FROM[0], ahead = top[2] - FROM[1], starts = (EDGE - FROM[0]) / right, ends = 1 - 1.35 / Math.max(Math.abs(right), Math.abs(ahead)), from = [FROM[0] + right * starts, FROM[1] + ahead * starts], reach = [right, ahead].map(v => v * (ends - starts)), long = Math.hypot(...reach);
  if (ends <= starts || long < 1.2) return;
  const spans = Math.round(long), [dx, da] = reach.map(v => v / spans), across = Math.abs(dx) >= Math.abs(da), skew = Math.min(Math.abs(dx), Math.abs(da)), half = skew * 0.95 + 0.75; // `half`: she passes between the ropes of two steps at once
  /** On the step `i`, `side` metres from its middle: a box as long as the step along the way, or as wide as asked. */
  const box = (i: number, side: number, up: number, tall: number, wide: number, colour: string, long = Math.max(Math.abs(dx), Math.abs(da)) - 0.03): Box => {
    const x = from[0] + dx * (i + 0.5), z = -(from[1] + da * (i + 0.5)); return across ? [x, up, z + side, long, tall, wide, colour] : [x + side, up, z, wide, tall, long, colour];
  };
  for (let i = 0; i < spans; i++) {
    const level = LEVEL + (top[1] - LEVEL) * (i + 0.5) / spans; // the line climbs along it
    yield box(i, 0, level - 0.04, 0.08, 2 * half, WOOD[i % 3]);
    if (skew < 0.05 && i % 3 === 2 && (i < spans - 3 || spans < 6)) for (const side of [-half, half]) yield box(i, side, level + 0.85, 0.045, 0.045, HONEY, 3); // straight, a rope from post to post; askew nothing could hold one, and each post has a cap
    if (i % 3 === 2 && (i < spans - 3 || spans < 6)) for (const side of [-half, half]) { yield box(i, side, level + 0.4, 1, 0.07, DARK, 0.07); if (skew >= 0.05) yield box(i, side, level + 0.92, 0.09, 0.15, HONEY, 0.15); }
    if (across && i > 4 && i % 6 === 4) { const [x, , z, wide] = box(i, 0, 0, 0, 0, ''), left = right < 0 ? wide / 2 : -wide / 2; yield bar(x + left, level - 0.4, -3, 2, z, 0.05, INK); } // a stay to the wall of the tube, see tunnel.ts; the nearest would be too steep to pass
  }
}
