// The great mast: a tower over 60 m high, that is the village itself. Homes hang on its sides from top to bottom, and she comes down through them.
import type { Place, Site } from '../../../../commun/kinds.ts';
import { AMBER, HONEY, bar, gangway, home } from '../planks.ts';
import { DARK, ROOF, WOOD, type Box } from '../terrace.ts';
import { CLEARING, tower } from './clearing.ts';
import type { Look } from './index.ts';

type Ride = NonNullable<Site['ride']>;
const POST = 1.35, OUT = POST + 1.7, STOREY = 7.7; // metres: the posts of the tower from its middle, the middle of a home on its side, and from a frame to the next
const HOMES = [18, 38, 58, 80, 100]; // metres under the platform

/** A home on the left side of the tower, or on the one ahead, on brackets and with the rail of its balcony. */
function* perched([x, up, ahead]: Place, left: boolean, chance: () => number): Generator<Box> {
  const at: Place = left ? [x - OUT, up, ahead] : [x, up, ahead + OUT], z = -at[2];
  yield* home({ at, air: 0 }, chance);
  if (left) for (const dz of [-1.3, 1.3]) yield bar(x - POST, up - 2.6, at[0] - 1.4, up - 0.12, z + dz, 0.16, DARK);
  else for (const dx of [-1.3, 1.3]) for (let i = 0; i < 3; i++) yield [x + dx, up - 0.2 - i * 0.3, z + 1.55 - (2.9 - i * 0.9) / 2, 0.18, 0.3, 2.9 - i * 0.9, DARK]; // corbels: a box does not lean towards her
  for (const dz of [-1.5, 1.5]) yield [at[0] - 1.52, up + 0.45, z + dz, 0.08, 0.9, 0.08, DARK];
  yield [at[0] - 1.52, up + 0.9, z, 0.09, 0.09, 3.1, HONEY];
}
function* mast(ride: Ride, homes: boolean, chance: () => number): Generator<Box> {
  const { top: [x, high, ahead], foot: [, low] } = ride, z = -ahead, tall = high - low;
  yield* tower(ride, STOREY, 3);
  if (homes) for (const [i, down] of HOMES.entries()) if (down < tall - 8) yield* perched([x, high - down, ahead], i % 2 === 0, chance);
  for (let y = high - 9.5, i = 0; y > low + 5; y -= STOREY * 3, i++) { // between the homes, stores of honey on the right side, each under its own roof
    yield [x + POST + 0.5, y, z, 0.9, 1.1, 1.5, i % 2 ? AMBER : HONEY]; yield [x + POST + 0.55, y + 0.65, z, 1.3, 0.08, 1.9, ROOF[i % 2], -0.3]; yield [x + POST + 0.5, y - 0.6, z, 1.1, 0.1, 1.7, WOOD[i % 3]];
  }
  for (const [k, far] of [[1 / 3, 34], [2 / 3, 20]]) for (const way of [-1, 1]) for (const dz of [-POST, POST]) yield bar(x + way * POST, high - tall * k, x + way * far, low - 4, z + dz, 0.09, DARK); // its stays, into the ground
}

/** Planks towards the line's end or back, always as many: how high the floors stand to each other changes with the slope of the line. */
const steps = (x: number, [y0, a0]: number[], [y1, a1]: number[], count: number): Box[] => Array.from({ length: count }, (_, i): Box => { const k = (i + 0.5) / count; return [x, y0 + (y1 - y0) * k - 0.05, -(a0 + (a1 - a0) * k), 0.95, 0.07, Math.abs(a1 - a0) / count + 0.06, WOOD[i % 3]]; });
/** From the foot of the tower beside, then round a corner on two posts, to the front of the inn; and from one home to the next. */
const ways = ([right, low, ahead]: Place, { inn: { at: [x, up, along] }, homes: [near, far] }: Site): Box[] => {
  const turn = x + 1.2, y = low - 0.06;
  return [...[-0.24, 0.24].map((dz): Box => [(turn - 0.45 + right - POST) / 2, y - 0.05, -ahead + dz, right - POST - turn + 0.55, 0.06, 0.42, WOOD[dz < 0 ? 0 : 1]]), ...[-0.4, 0.4].map((dx): Box => [turn + dx, low - 1.6, -ahead, 0.14, 3, 0.14, DARK]),
    ...steps(turn, [y, ahead - 0.3], [up, along + 3.2], 8), ...(near ? steps((near.at[0] + far.at[0]) / 2, [near.at[1], near.at[2] + 1.5], [far.at[1], far.at[2] - 1.5], 4) : [])];
};

export const MAST: Look = {
  ...CLEARING, ready: true, homes: 2, hive: undefined, boards: undefined,
  own: (site, chance) => [...mast(site.ride!, !!site.homes.length, chance), ...ways(site.ride!.foot, site), ...gangway(site.ride!.top)],
};
