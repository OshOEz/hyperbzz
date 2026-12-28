// The ledge: a waggon that stays level goes down a steep rail from the platform, to homes against a slope. The pot of honey comes up beside it.
import type { Site } from '../../../../commun/kinds.ts';
import { AMBER, ASIDE, HONEY, bar, paths, posts } from '../planks.ts';
import { DARK, WOOD, type Box } from '../terrace.ts';
import { CABIN, POT } from './clearing.ts';
import type { Look } from './index.ts';

type Ride = NonNullable<Site['ride']>;
const UNDER = 1.5, STEPS = 24, MIDDLE = ASIDE / 2 + 0.05, HALF = 1.1; // metres from the floor of the waggon down to the rail, and the rail around what goes on it

/** A box leans only around z, but a flat one then has the whole way in its plane: each beam of the rail is a ribbon of them, a little further behind each time, on one sleeper. */
function* rail({ top, foot }: Ride): Generator<Box> {
  const at = (k: number) => top.map((v, axis) => v + (foot[axis] - v) * k), side = (foot[0] - top[0]) / STEPS, fall = (foot[1] - top[1]) / STEPS, run = Math.abs(foot[2] - top[2]) / STEPS, low = foot[1] - 2.5;
  for (let i = 0; i < STEPS; i++) {
    const [x, y, ahead] = at((i + 0.5) / STEPS);
    for (const beam of [-HALF, HALF]) yield [x + MIDDLE + beam, y - UNDER - 0.15, -ahead, Math.hypot(side, fall) * 1.2, 0.12, run * 1.2, WOOD[1], Math.atan2(fall, side)];
    yield [x + MIDDLE, y - UNDER - 0.1, -ahead, 2 * HALF + 0.5, 0.12, 0.26, HONEY];
  }
  for (const k of [0.13, 0.33, 0.52, 0.71, 0.88]) { // trestles, down into the slope
    const [x, y, ahead] = at(k), high = y - UNDER - 0.3;
    for (const side of [-HALF, HALF]) yield [x + MIDDLE + side, (high + low) / 2, -ahead, 0.18, high - low, 0.18, DARK];
    if (high - low > 5) for (const way of [-1, 1]) yield bar(x + MIDDLE - way * HALF, high - Math.min(6, high - low), x + MIDDLE + way * HALF, high - 0.3, -ahead, 0.09, DARK);
  }
  for (const dz of [-0.4, 0.5]) yield bar(top[0] + 0.5, top[1] - UNDER - 0.2, -2.85, -1.5, -top[2] + dz, 0.12, DARK); // its head, held to the wall of the tube
}
/** Stairs up to the front of the floor of the inn, on the side of the view. */
function* stairs([, low, from]: Ride['foot'], [x, high, ahead]: Site['inn']['at']): Generator<Box> {
  const to = ahead + 3.2, count = Math.max(1, Math.round((high - low) / 0.2)), run = (from - to) / count;
  for (let i = 0; i < count; i++) yield [x + 0.9, low + (high - low) * (i + 0.5) / count, -(from - run * (i + 0.5)), 1.1, 0.07, run + 0.06, WOOD[i % 3]];
}

/** Under a floor that stays level: a frame that is deeper on the lower side, behind, and two pairs of wheels on the rail. */
const wheels = (width: number, x: number): Box[] => [[x, -0.17, 0, width, 0.14, 1.3, DARK], [x, -0.47, 0, width - 0.1, 0.46, 1.3, AMBER], [x, -1.15, 0.35, width - 0.1, 0.9, 0.6, AMBER],
  ...[-0.42, 0.42].flatMap(z => [-1, 1].map((side): Box => [x + side * width / 2, -1.3 - z * 1.1, z, 0.1, 0.36, 0.36, DARK]))];

export const LEDGE: Look = {
  ready: true, slides: true, homes: 4,
  /** Against a slope that comes down towards the river: what of a post is in the ground is not seen. */
  under(floor, corners) {
    const { at: [x, up, ahead], air } = floor, [left, right, front] = corners;
    return [...posts(floor, corners), bar(x + left, up - air, x + right, up - 0.15, front - ahead, 0.1, HONEY)];
  },
  own: ({ inn, ride, homes }) => [...paths(homes), ...rail(ride!), ...stairs(ride!.foot, inn.at)],
  carrier: [...CABIN, ...wheels(1.3, 0.15)], pot: [...POT, ...wheels(0.5, 0)],
  ropes: () => [], // it rolls
};
