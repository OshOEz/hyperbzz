import { tileKey } from './tile.ts';

/** Metres from the middle of a village, in its axes: to the right as one looks at its front, then towards who looks. */
export type Spot = [right: number, front: number];
/**
 * What dresses a village: a yard, a wall, a tree, a lamp… Each kind is a shape of moteur/src/build/dressing.ts. `at`: the middle of the village when it is left out. `turn`: degrees, as for a piece. `size`: metres,
 * how long, how wide or how tall. `line`: its outline or its way, from `at` and turned with it. `spots`: the same thing many times, each with its own size, or how high it hangs. `rows`: the way of the rows of a
 * field, in degrees. `on`: the piece it stands against, by its place in `pieces`: all the rest is then in the axes of that piece, follows it, and grows with it by its `scale`.
 */
export type Item = { kind: string; at?: Spot; turn?: number; size?: number; line?: Spot[]; spots?: [right: number, front: number, size: number][]; rows?: number; on?: number };
/** One of decor.json, the villages of ours along a line. What there is and where, never how it is drawn: that is the card of its `style`, see moteur/src/build/styles.ts. */
export type Decor = {
  /** The halt it stands at, by its id in villages.json. Left out: the end of the line, which has one at most. */
  halt?: string;
  /** Its middle, in Lambert-93 metres, and the way its front looks, in degrees from the north of the grid. All of it stands on one tile. */
  style: string; x: number; y: number; heading: number;
  /** Its buildings. `turn`: degrees, positive when its own front turns to the right. `scale`: how many times as large as its model, 1 when left out, or one number for each side. `up`: metres over the ground, for a piece on a terrace. */
  pieces: { name: string; at: Spot; turn: number; scale?: number | [wide: number, high: number, deep: number]; up?: number }[];
  dressing: Item[];
  /**
   * The land that its picture shows, in the place of the real one: see moteur/src/build/land.ts. Left out: the real land is kept as it is. `line`: its outline, without a hollow. `z`: its altitude, the same all over. `crops`: its fields too far
   * for the dressing, by the codes of the real ones, `rows` as for an item. They never lie over one another.
   */
  land?: { z: number; line: Spot[]; crops: { code: string; rows: number; line: Spot[] }[] };
};

/** Lambert-93 metres of a spot. */
export function spotAt({ x, y, heading }: Decor, [right, front]: Spot): [x: number, y: number] {
  const a = heading * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return [x + front * s - right * c, y + front * c + right * s];
}
/** The tile that holds it. */
export const tileOf = ({ x, y }: Decor): string => tileKey(Math.floor(x / 1000), Math.floor(y / 1000));
