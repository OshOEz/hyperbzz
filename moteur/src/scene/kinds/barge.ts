// The barge: a long boat of planks moored under the station. The inn is its cabin, three homes stand on its deck, and a gallows on the platform lets a ferry down.
import type { Site } from '../../../../commun/kinds.ts';
import { AMBER, ASIDE, HONEY, INK, PAPER, bar, cell } from '../planks.ts';
import { DARK, ROOF, WOOD, type Box } from '../terrace.ts';
import { POT } from './clearing.ts';
import type { Look } from './index.ts';

const DRAUGHT = 0.5, RAIL = 0.8; // metres: the hull under the water, and the rail over the deck
const BOW = 4, STERN = 3, AROUND = 0.6; // metres past what stands on the deck
const HUB = 3.4, ARM = 1.45; // metres: the pulleys over the platform, and from the mast of the gallows back to them

/** Where the deck is. Its height is that of the lowest floor on it: the line climbs along the boat, the river does not. */
function deckOf({ inn, homes, ride }: Site) {
  const all = [...homes.map(({ at }) => ({ at, half: [1.6, 1.6] })), { at: inn.at, half: [1.95, 1.5] }, { at: ride!.foot, half: [1.3, 1.3] }], edge = (axis: 0 | 2, way: 1 | -1) => way * Math.max(...all.map(({ at, half }) => way * at[axis] + half[axis / 2])) + way * AROUND;
  return { left: edge(0, -1), right: edge(0, 1), stern: edge(2, -1), bow: edge(2, 1), up: Math.min(ride!.foot[1], inn.at[1], ...homes.map(({ at }) => at[1])) - 0.1, water: inn.at[1] - inn.air };
}

function* hull(site: Site): Generator<Box> {
  const { left, right, stern, bow, up, water } = deckOf(site), x = (left + right) / 2, wide = right - left, low = water - DRAUGHT;
  /** A slice of the boat, from one place along it to another: its side, the band of honey round its deck, and its planks. */
  const slice = function* (from: number, to: number, width: number, rise: number): Generator<Box> {
    const z = -(from + to) / 2, long = Math.abs(to - from), top = up + rise;
    yield [x, (top + low) / 2 - 0.04, z, width, top - low - 0.08, long, DARK];
    for (const way of [-1, 1]) yield [x + way * (width / 2 + 0.02), top - 0.08, z, 0.16, 0.18, long, HONEY];
  };
  yield* slice(stern, bow, wide, 0);
  const strips = 12, strip = (wide - 0.12) / strips;
  for (let i = 0; i < strips; i++) yield [left + 0.06 + (i + 0.5) * strip, up - 0.05, -(stern + bow) / 2, strip - 0.03, 0.09, bow - stern, WOOD[(i * 7) % 3]];
  for (const [end, way, long, steps, rises] of [[bow, 1, BOW, 8, 0.045], [stern, -1, STERN, 5, 0.03]] as const) for (let i = 0; i < steps; i++) { // each slice narrower, and a little higher
    const k = (i + 0.7) / steps, width = wide * Math.sqrt(1 - k * k * 0.94), from = end + way * i * long / steps, to = end + way * (i + 1) * long / steps, rise = rises * (i + 1) * (i + 2) / 3;
    yield* slice(from, to, width, rise);
    yield [x, up + rise - 0.05, -(from + to) / 2, width - 0.1, 0.09, long / steps - 0.03, WOOD[i % 3]];
  }
  // Along both sides a rail, open where the ferry lands, and round windows under it.
  const { foot } = site.ride!;
  for (const side of [left + 0.12, right - 0.12]) for (const [from, to] of side > x ? [[stern, foot[2] - 1.5], [foot[2] + 1.5, bow]] : [[stern, bow]]) {
    const posts = Math.max(1, Math.round((to - from) / 2.6));
    for (let i = 0; i <= posts; i++) yield [side, up + RAIL / 2, -(from + (to - from) * i / posts), 0.1, RAIL, 0.1, DARK];
    for (const y of [RAIL, RAIL / 2]) yield [side, up + y, -(from + to) / 2, 0.08, 0.08, to - from, y === RAIL ? HONEY : WOOD[1]];
  }
  // On the bow, a mast with its flags, and the ring that it is moored by.
  const z = -bow - 0.5, tall = 5.2, masts = [x, up + tall] as const;
  yield [x, up + tall / 2, z, 0.18, tall, 0.18, DARK]; yield* cell(x, up + tall + 0.15, z, 0.24, 0.3, HONEY);
  for (const way of [-1, 1]) {
    const foot = [x + way * (wide / 2 - 0.9), up + 0.5] as const; yield bar(...masts, ...foot, z, 0.04, INK);
    for (let i = 1; i < 6; i++) { const k = i / 6.5; yield [masts[0] + (foot[0] - masts[0]) * k, masts[1] + (foot[1] - masts[1]) * k - 0.24, z, 0.36, 0.42, 0.03, [ROOF[1], AMBER, PAPER][i % 3]]; }
  }
  yield* cell(x, up + 1.6, -bow - BOW + 0.1, 0.3, 0.14, AMBER); yield [x, up + 1.1, -bow - BOW + 0.1, 0.14, 0.6, 0.14, DARK];
}

/** On the edge of the platform, beside her way: a mast, a beam over the ferry and the pot, and an arm back to each of their pulleys. */
function* gallows({ ride }: Site): Generator<Box> {
  const { top: [x, up, ahead] } = ride!, z = -ahead - ARM, high = up + HUB + 0.22, mast = x + 1.4;
  yield [mast, (high + up - 0.6) / 2, z, 0.2, high - up + 0.6, 0.2, WOOD[1]]; yield [mast + 0.35, up - 0.12, z, 0.9, 0.14, 0.24, DARK];
  yield [(mast + x + ASIDE) / 2, high, z, mast - x - ASIDE + 0.5, 0.18, 0.18, WOOD[0]]; yield bar(mast, high - 1, mast - 1, high, z, 0.12, DARK);
  for (const dx of [0, ASIDE]) { yield [x + dx, high - 0.02, z + ARM / 2, 0.14, 0.14, ARM + 0.3, DARK]; yield* cell(x + dx, up + HUB, z + ARM, 0.17, 0.12, HONEY); }
}

const WIDE = 1.8, SIDE = 0.45; // metres of the ferry, and how high it is
export const BARGE: Look = {
  ready: true,
  homes: 3,
  under: ({ at: [x, up, ahead], air }, [left, right, front, back]) => [left, right].flatMap(dx => [front, back].map((dz): Box => [x + dx, up - (air + 0.4) / 2 - 0.05, dz - ahead, 0.18, air + 0.4, 0.18, DARK])), // on the deck they stop in the hull; the emblem has its own in the river
  own: site => [...hull(site), ...gallows(site)],
  carrier: [...[0, 1, 2, 3].map((i): Box => [0, -0.05, (i - 1.5) * 0.37, WIDE, 0.1, 0.35, WOOD[i % 3]]), ...[-0.72, 0.72].map((z): Box => [0, SIDE / 2, z, WIDE, SIDE, 0.07, WOOD[1]]),
    ...[-1, 1].map((way): Box => [way * (WIDE / 2 + 0.06), SIDE / 2 - 0.05, 0, 0.08, SIDE, 1.4, HONEY, -way * 0.35])],
  pot: POT,
  ropes({ ride }, lift) {
    const { top, foot } = ride!, at = (k: number) => top.map((v, axis) => v + (foot[axis] - v) * k), [x, y, ahead] = at(lift), [px, py, pahead] = at(1 - lift), hub = top[1] + HUB;
    return [...[-0.72, 0.72].flatMap(dz => [-1, 1].map(way => bar(x + way * 0.85, y + SIDE, top[0], hub, dz - ahead, 0.035, INK))), [top[0], hub, -ahead, 0.08, 0.08, 1.5, DARK], bar(px + ASIDE, py + 0.9, top[0] + ASIDE, hub, -pahead, 0.035, INK)];
  },
  roll: { angle: Math.PI / 180, seconds: 5 },
};
