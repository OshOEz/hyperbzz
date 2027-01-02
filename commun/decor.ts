import { tileKey } from './tile.ts';

/** Metres from the middle of a village, in its axes: to the right as one looks at its front, then towards who looks. */
export type Spot = [right: number, front: number];
/** The same, and how high it is over `z`, the 0 of the plan. */
export type High = [right: number, front: number, up: number];
/**
 * What dresses a village: a yard, a wall, a tree, a lamp… Each kind is a shape of moteur/src/build/dressing.ts. `at`: the middle of the village when it is left out. `turn`: degrees, as for a piece. `size`: metres,
 * how long, how wide or how tall. `line`: its outline or its way, from `at` and turned with it. `spots`: the same thing many times, each with its own size, or how high it hangs. `rows`: the way of the rows of a
 * field, in degrees. `on`: the piece it stands against, by its place in `pieces`: all the rest is then in the axes of that piece, follows it, and grows with it by its `scale`.
 * `up`: as for a piece. A point of `line` may carry its own, for a flight of steps or a wall that climbs. Without them, it stands on the ground.
 */
export type Item = { kind: string; at?: Spot; turn?: number; size?: number; line?: (Spot | High)[]; spots?: [right: number, front: number, size: number][]; rows?: number; on?: number; up?: number };
/** One of decor.json, the villages of ours along a line. What there is and where, never how it is drawn: that is the card of its `style`, see moteur/src/build/styles.ts. */
export type Decor = {
  /** The halt it stands at, by its id in villages.json. Left out: the end of the line, which has one at most. null: at no halt, seen from the flight. */
  halt?: string | null;
  /** Its middle, in Lambert-93 metres, and the way its front looks, in degrees from the north of the grid. All of it stands on one tile, but for what says its own height. */
  style: string; x: number; y: number; heading: number;
  /** Set by a village of a style that is set down larger than its plan, see `Stay`: its pieces and its land are already as large as they stand, its dressing is in the metres of the plan, and grows whole. Its land is level. */
  size?: number;
  /** It was set down by outils/places.mjs, in the middle of a real town, where no one has cleared the land by hand. */
  set?: true;
  /** Its buildings. `turn`: degrees, positive when its own front turns to the right. `scale`: how many times as large as its model, 1 when left out, or one number for each side. `up`: metres over the `z` of its land, or over the ground where it has none. Left out: it stands on the ground. */
  pieces: { name: string; at: Spot; turn: number; scale?: number | [wide: number, high: number, deep: number]; up?: number }[];
  dressing: Item[];
  /**
   * The land that its picture shows, in the place of the real one: see moteur/src/build/land.ts. Left out: the real land is kept as it is. `line`: its outline, without a hollow. `z`: its altitude, the same all over. `crops`: its fields too far
   * for the dressing, by the codes of the real ones, `rows` as for an item. They never lie over one another.
   * With `levels`, `z` is only the 0 of all the heights, and `line` says what is emptied. Each level is laid over those before it, the last one wins: flat inside its `line`, or `size` metres wide along a `way` that climbs from point
   * to point. It joins what is already there over `fade` metres: 0.3 for a cliff, 2 for a bank, 25 for a hill. `water`: still, `up` metres over `z`, over a level that is its bed; `dry`: its islands; `shore`: where it is shallow, and clear over 7 metres from there. `woods`: how many trees, and how tall.
   * `crags`, on a level: its edge is of upright blocks of rock, that stand up to so many metres before it or behind it, with cracks between them.
   * `thin`: the share of their trees that the real woods of its tile keep, all of them when left out: what a village costs beside a forest.
   * `conifers`: all its woods are of firs, with the real ones of its tile and its lone trees.
   * `flat`: how many metres its fine ground may be off, 0.3 when left out: less where low steps stand on it.
   * `reach`: how far from its middle its ground is drawn finely, 46 m when left out: more for a large village, or its banks are cut in the squares of the tile.
   * `crowd`: how many real trees of one shape may stand together, within 600 m of it, before they are cut in four groups: the smaller, the fewer keep their near shape, for more draw calls. 125, as everywhere, when left out. `crowdWithin`: nearer than those 600 m, in metres, where the calls run short.
   * `moor`: an outline inside which the bare relief is a moor and no more a meadow, on as many tiles as it covers: grass, heather and dark rock where it is steep.
   * `slope`: over how many metres around it a land without levels goes back to the real relief, 60 when left out: less beside a quay, or its water would climb.
   * `drained`: the real streams and ponds go from inside `line` too. Left out: they stay. `cleared`: outlines without a hollow, however far, where the real woods alone go, so that what is behind them is seen, as a river from its hillside. `felled`: the same for the lone trees alone: those on her way between the tube and its tower.
   */
  land?: {
    z: number; line: Spot[]; drained?: true; crops: { code: string; rows: number; line: Spot[] }[];
    levels?: ({ up: number; line: Spot[]; fade: number; crags?: number } | { way: High[]; size: number; fade: number })[];
    water?: { up: number; line: Spot[]; dry?: Spot[][]; shore?: Spot[] }[];
    woods?: { line: Spot[]; height: number; trees: number }[];
    cleared?: Spot[][]; felled?: Spot[][];
    thin?: number;
    conifers?: true;
    crowd?: number; crowdWithin?: number;
    flat?: number;
    reach?: number;
    slope?: number;
    moor?: Spot[];
  };
};

/** The whole village of a style, written once: referentiel/villages/<style>.json. `size`: how many times larger than this plan all of it stands at a halt, so that the door of a house is 1.7 to 1.9 m high. `core`: what its buildings and its gardens cover, in metres of its plan. `small`: a part of that core, with its inn and its tower, that is a village by itself where the whole one has no room: what stands beyond goes, and nothing shrinks. */
export type Plan = Pick<Decor, 'style' | 'pieces' | 'dressing'> & { size: number; core: [left: number, right: number, back: number, front: number]; small?: Plan['core']; land: Omit<NonNullable<Decor['land']>, 'z'> };
/**
 * Where such a village stands: an entry of a decor.json without pieces, or of referentiel/haltes.json. `z`: the altitude of its land.
 * `margin`: metres of its land around its core, on the same four sides; what of its wood lies beyond is cut. Left out: the whole land of its plan, in the metres of that plan. `small`: only the smaller core of its plan stands there.
 * `slope`, `felled` and `crowd`, this one as far as the village is drawn: as in the land of a Decor. `frayed`: the edges of `felled` are uneven, as those of a natural clearing. outils/places.mjs writes the entry.
 */
export type Stay = Pick<Decor, 'halt' | 'style' | 'x' | 'y' | 'heading'> & { z: number; margin?: Plan['core']; small?: true; slope?: number; felled?: Spot[][]; frayed?: true; crowd?: number };

/** Lambert-93 metres of a spot. */
export function spotAt({ x, y, heading }: Decor, [right, front]: Spot | High): [x: number, y: number] {
  const a = heading * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  return [x + front * s - right * c, y + front * c + right * s];
}
/** The tile that holds it. */
export const tileOf = ({ x, y }: Decor): string => tileKey(Math.floor(x / 1000), Math.floor(y / 1000));
