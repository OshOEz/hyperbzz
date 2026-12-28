// The clearing: a tower of planks under the platform, a cabin and a pot of honey on its pulley, and the floors on short posts.
import type { Site } from '../../../../commun/kinds.ts';
import { DECK } from '../../acts/act.ts';
import { AMBER, ASIDE, HONEY, INK, PAPER, bar, cell, gangway, landing, paths, posts } from '../planks.ts';
import { DARK, ROOF, WOOD, type Box } from '../terrace.ts';
import type { Look } from './index.ts';

type Ride = NonNullable<Site['ride']>;
/** Metres from the middle of the carrier: the posts of the tower, how far they go over the platform, and the ropes of the cabin. */
const POST = 1.35, OVER = 4.05, ROPES = -0.5;
const WHEEL = (ASIDE + ROPES) / 2, HUB = 3.55; // the pulley: its middle, and metres over the platform

/** The tower from the edge of the platform down to the landing. `every`: metres from one frame to the next. `into`: how far its posts go under the landing. */
export function* tower({ top: [x, high, ahead], foot: [, low] }: Ride, every = 3.5, into = 1.5): Generator<Box> {
  const z = -ahead, floors = Math.max(1, Math.round((high - low) / every)), step = (high - low) / floors, up = (i: number) => low + i * step - 0.2; // a frame lies under her feet, never before her
  const [right, along] = [DECK[0] - x, DECK[2] - ahead], far = Math.hypot(right, along);
  for (const dx of [-POST, POST]) for (const dz of [-POST, POST]) {
    const gate = dx * right - dz * along > 0 && Math.abs(dx * along + dz * right) < 0.8 * far, up = gate ? high : high + OVER; // where a gangway comes in by a corner, that post stops under her feet
    yield [x + dx, (up + low - into) / 2, z + dz, 0.16, up - low + into, 0.16, WOOD[1]];
  }
  for (let i = 0; i <= floors; i++) {
    for (const dz of [-POST, POST]) yield [x, up(i), z + dz, 2 * POST + 0.3, 0.14, 0.1, HONEY];
    for (const dx of [-POST, POST]) yield [x + dx, up(i), z, 0.1, 0.14, 2 * POST, HONEY];
    if (i < floors) for (const way of [-1, 1]) yield bar(x - way * POST, up(i), x + way * POST, up(i + 1), z - POST, 0.06, DARK); // on the far face only: the others would pass between her and the view
  }
  // Its roof, and the pulley under it: a drum as long as the carrier, between two wheels.
  for (const way of [-1, 1]) for (let i = 0; i < 3; i++) yield [x + way * (0.27 + i * 0.5), high + OVER + 0.62 - i * 0.26, z, 0.6, 0.06, 2 * POST + 0.6, ROOF[i % 2], -way * 0.48];
  for (const dz of [-POST, POST]) yield [x, high + OVER - 0.05, z + dz, 2 * POST + 0.2, 0.12, 0.12, DARK];
  yield [x + WHEEL, high + HUB, z, 0.1, 0.1, 2 * POST, DARK];
  yield* cell(x + WHEEL, high + HUB, z, (ROPES - ASIDE) / Math.sqrt(3), 1.36, WOOD[2]);
  yield* cell(x + WHEEL, high + HUB, z + 0.74, 0.42, 0.08, HONEY);
  for (let i = 0; i < 3; i++) yield [x + (i - 1) * 0.86, low - 0.13, z, 0.82, 0.04, 2 * POST - 0.2, WOOD[i]]; // where the carrier lands, just over the grass
}


/** A floor open on the side of the view, with its rails. */
export const CABIN: Box[] = [...[0, 1, 2].map((i): Box => [-0.55 + (i + 0.5) * 1.4 / 3, -0.05, 0, 0.45, 0.1, 1.4, WOOD[i]]),
  ...[-0.62, 0.62].map((z): Box => [ROPES, 0.45, z, 0.07, 0.9, 0.07, DARK]), [0.8, 0.45, -0.62, 0.07, 0.9, 0.07, DARK],
  ...[0.48, 0.9].flatMap((y): Box[] => [[ROPES, y, 0, 0.06, 0.08, 1.3, HONEY], [0.15, y, -0.62, 1.36, 0.08, 0.06, HONEY]])];
/** The counterweight of every kind. */
export const POT: Box[] = [[0, 0.32, 0, 0.75, 0.6, 0.5, AMBER], [0, 0.32, 0, 0.5, 0.6, 0.75, AMBER], [0, 0.32, 0, 0.63, 0.64, 0.63, HONEY], [0, 0.33, 0, 0.36, 0.3, 0.77, PAPER], [0, 0.69, 0, 0.5, 0.1, 0.5, HONEY], [0, 0.82, 0, 0.62, 0.16, 0.62, ROOF[0]]];

export const CLEARING: Look = {
  ready: true,
  homes: 3, hive: false, // shortcut: what stood here in lot V1, until OshOEz has seen the other kinds; without these two, all the homes and the hive come
  under: posts,
  own({ inn, ride, homes }) {
    return ride ? [...paths(homes), ...tower(ride), ...landing(ride.foot, inn), ...gangway(ride.top)] : paths(homes);
  },
  carrier: CABIN, pot: POT,
  ropes({ ride }, lift) {
    const { top, foot } = ride!, at = (k: number) => top.map((v, axis) => v + (foot[axis] - v) * k), [x, y, ahead] = at(lift), [px, py, pahead] = at(1 - lift), wheel = top[1] + HUB;
    const rope = (rx: number, ry: number, z: number, wx: number) => bar(rx, ry, wx, wheel, z, 0.035, INK);
    return [rope(x + ROPES, y + 0.9, -ahead - 0.62, top[0] + ROPES), rope(x + ROPES, y + 0.9, -ahead + 0.62, top[0] + ROPES), rope(px + ASIDE, py + 0.9, -pahead, top[0] + ASIDE)];
  },
  // "No flying", on the beam of the roof, above her head even while she floats: towards the platform, and towards the view that follows her down.
  boards: ({ ride }) => { const { top: [x, up, ahead] } = ride!; return [{ at: [x, up + 3.55, ahead - POST - 0.055], faces: 'back', words: 'nofly' }, { at: [x + POST + 0.055, up + 3.55, ahead], faces: 'right', words: 'nofly' }]; },
};
