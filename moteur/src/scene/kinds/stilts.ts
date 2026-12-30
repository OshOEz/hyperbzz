// The stilts: the tower of a clearing, standing in the river, and a village on piles over the water.
import type { Floor, Place, Site } from '../../../../commun/kinds.ts';
import { AMBER, HONEY, bar, landing, planks } from '../planks.ts';
import { DARK, WOOD, type Box } from '../terrace.ts';
import { CLEARING, tower } from './clearing.ts';
import type { Look } from './index.ts';

const DEEP = 0.8, COLLAR = 0.3; // metres: how far a pile goes under the water, and how high over it its band of honey is

/** A pile from under a floor down into the river, with its band. */
const pile = (x: number, up: number, z: number, air: number): Box[] => [[x, up - 0.04 - (air + DEEP) / 2, z, 0.2, air + DEEP, 0.2, DARK], [x, up - air + COLLAR, z, 0.3, 0.14, 0.3, HONEY]];

type Stop = { at: Place; air: number; half: number };
const across = (a: Stop, b: Stop) => Math.min(Math.abs(a.at[0] - b.at[0]), Math.abs(a.at[2] - b.at[2])), far = (a: Stop, b: Stop) => Math.hypot(a.at[0] - b.at[0], a.at[2] - b.at[2]);
/** Footbridges from the landing to every floor, each reached once, from the nearest that stands straight across from it: a box cannot go askew. */
function* bridges({ ride, homes, emblem }: Site): Generator<Box> {
  const reached: Stop[] = [{ at: ride!.foot, air: homes[0].air, half: 1.3 }], left: Stop[] = [...homes.map(home => ({ ...home, half: 1.6 })), { ...emblem, half: 1.3 }];
  for (;;) {
    const [next] = reached.flatMap(from => left.map(to => ({ from, to }))).filter(({ from, to }) => across(from, to) < 2.6 && far(from, to) < 11).sort((a, b) => far(a.from, a.to) - far(b.from, b.to));
    if (!next) return;
    const { from, to } = next, level = (from.at[1] + to.at[1]) / 2 - 0.03 * (reached.length % 4), [a, b] = [from.at, to.at].map(([x, , ahead]): Place => [x, level, ahead]); // the river is flat; and where two of them cross, their planks do not fight
    reached.push(to); left.splice(left.indexOf(to), 1);
    yield* planks(a, b, from.half, to.half);
    const [x, up, ahead] = a.map((v, axis) => (v + b[axis]) / 2); yield pile(x, up - 0.05, -ahead, to.air)[0];
  }
}

/** A boat for one, along the platform. */
const boat = (x: number, water: number, z: number): Box[] => [
  [x, water + 0.02, z, 1.7, 0.2, 0.7, DARK], ...[-0.38, 0.38].map((dz): Box => [x, water + 0.24, z + dz, 1.9, 0.3, 0.07, WOOD[0]]),
  ...[-1, 1].map((way): Box => [x + way * 1.05, water + 0.26, z, 0.6, 0.1, 0.8, WOOD[1], way * 0.7]), [x + 0.3, water + 0.32, z, 0.28, 0.06, 0.74, HONEY], bar(x - 0.9, water + 0.35, x + 0.7, water + 0.5, z + 0.2, 0.06, AMBER)];

export const STILTS: Look = {
  ...CLEARING, ready: true,
  homes: 6, // the seventh would go over the limit of boxes
  hive: undefined,
  under: ({ at: [x, up, ahead], air }: Floor, [left, right, front, back]) => [left, right].flatMap(dx => [front, back].flatMap(dz => pile(x + dx, up, dz - ahead, air).slice(0, dz === back ? 2 : 1))), // a band on those that the inn sees
  own(site) {
    const { inn, ride, homes } = site, { foot: [x, up, ahead] } = ride!, { air } = homes[0] ?? inn, board = 1.2 - ahead + 1.6;
    return [
      ...tower(ride!, 7.5, air + DEEP), ...landing(ride!.foot, inn), ...(homes.length ? bridges(site) : []), ...boat(x + 3.2, up - air, -ahead - 0.9),
      // The diving board, off the way to the inn: half of it over the river.
      [x + 1.2, up + 0.02, board, 2.6, 0.07, 0.62, WOOD[0], 0.05], [x + 2.42, up + 0.085, board, 0.16, 0.09, 0.64, HONEY, 0.05], ...[-0.22, 0.22].map(dz => pile(x + 0.9, up - 0.02, board + dz, air)[0]),
    ];
  },
};
