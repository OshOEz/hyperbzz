// The roofs: a village on those of a town. Wedges under every floor, a crane on the wall of the tube with a laundry basket at its rope, and six socks on every line.
import type { Floor, Place } from '../../../../commun/kinds.ts';
import { AMBER, ASIDE, HONEY, INK, PAPER, STRAW, bar, gangway, landing, planks } from '../planks.ts';
import { wallAt } from '../station.ts';
import { DARK, ROOF, WOOD, type Box } from '../terrace.ts';
import { POT } from './clearing.ts';
import type { Look } from './index.ts';

const LEVEL = -0.9; // metres: the platform, from the line
const BEAM = 3.5, GRIP = 1.78; // metres over the floor of the carrier: the beam of the crane, and the top of the handle of the basket

/** A beam from the wall of the tube to over the carrier and the pot, `high` metres over the top of the way, with its stay above; a plate holds each on the glass. */
export function crane([x, up, ahead]: Place, high: number): Box[] {
  const z = -ahead, line = up - LEVEL, y = up + high, end = x + ASIDE - 0.25, at = (h: number) => wallAt(h) + 0.05;
  return [bar(at(y - line), y, end, y, z, 0.16, DARK), bar(at(4), line + 4, end + 0.4, y, z, 0.06, INK), [at(y - line), y, z, 0.12, 0.5, 0.5, HONEY], [at(4), line + 4, z, 0.4, 0.12, 0.4, HONEY], [end, y, z, 0.14, 0.26, 0.26, HONEY]];
}

const SOCKS = [ROOF[0], AMBER, '#b8534a', '#4f8a86', ROOF[1], HONEY], MAST = 2.2;
/** Two masts, a line and six striped socks, `sideways` from one x to another, or else from one ahead to another. Each mast stands on `y`, and goes `deep` metres further down. */
function* washing(sideways: boolean, [from, y0, deep0 = 0]: number[], [to, y1, deep1 = 0]: number[], other: number): Generator<Box> {
  const top = Math.max(y0, y1) + MAST, box = (at: number, y: number, long: number, tall: number, deep: number, colour: string): Box => (sideways ? [at, y, -other, long, tall, deep, colour] : [other, y, -at, deep, tall, long, colour]);
  for (const [at, y, deep] of [[from, y0, deep0], [to, y1, deep1]]) yield box(at, (top + y - deep) / 2 + 0.05, 0.11, top - y + deep + 0.1, 0.11, DARK);
  yield box((from + to) / 2, top, Math.abs(to - from), 0.035, 0.035, INK);
  for (const [i, colour] of SOCKS.entries()) {
    const at = from + (to - from) * (i + 0.8) / 6.6, tall = 0.21, first = top - 0.04, wide = Math.min(0.44, Math.abs(to - from) / 6.6 * 0.85), leg = wide * 0.55;
    for (let k = 0; k < 3; k++) yield box(at, first - (k + 0.5) * tall, leg, tall, 0.1, k % 2 ? PAPER : colour);
    yield box(at + (wide - leg) / 2, first - 3.4 * tall, wide, 0.2, 0.11, colour);
  }
}

/** Pairs of floors that face each other squarely, near enough for something straight from one to the other: 4 to 9 m. */
export function* squares(floors: Floor[]): Generator<{ a: Place; b: Place; sideways: boolean }> {
  for (const [i, { at: a }] of floors.entries()) for (const { at: b } of floors.slice(i + 1)) {
    const right = Math.abs(a[0] - b[0]), ahead = Math.abs(a[2] - b[2]), far = Math.max(right, ahead);
    if (Math.min(right, ahead) < 2.5 && far > 4 && far < 9 && Math.abs(a[1] - b[1]) < 1.4) yield { a, b, sideways: right > ahead };
  }
}

const BASKET: Box[] = [
  [0, -0.04, 0, 1.12, 0.08, 1.12, WOOD[1]],
  ...[0, 1, 2].flatMap((i): Box[] => { const half = 0.55 + i * 0.05, y = 0.1 + i * 0.22; return [-1, 1].flatMap((way): Box[] => [[way * half, y, 0, 0.08, 0.215, 2 * half + 0.08, STRAW[i]], [0, y, way * half, 2 * half - 0.08, 0.215, 0.08, STRAW[(i + 1) % 3]]]); }),
  ...[-0.66, 0.66].map((x): Box => [x, GRIP / 2 + 0.12, 0, 0.07, GRIP - 0.25, 0.09, DARK]), bar(-0.66, GRIP - 0.05, 0.66, GRIP - 0.05, 0, 0.1, DARK),
];

export const ROOFS: Look = {
  ready: true,
  homes: 5, // the other two are the furthest, and cost the socks
  /** Short thick wedges sunk in the tiles, a sleeper on them, and a cross where the roof falls away. */
  under({ at: [x, up, ahead], air }, [left, right, front, back]) {
    const z = -ahead, foot = up - air - 0.15, sides = [front, back];
    return [
      ...[left, right].flatMap(dx => sides.map((dz): Box => [x + dx, (up - 0.08 + foot) / 2, z + dz, 0.26, up - 0.08 - foot, 0.26, WOOD[2]])),
      ...sides.map((dz): Box => [x + (left + right) / 2, up - 0.17, z + dz, right - left + 0.5, 0.18, 0.34, DARK]),
      ...(air > 0.8 ? sides.flatMap(dz => [-1, 1].map(way => bar(x + (way > 0 ? left : right), foot + 0.2, x + (way > 0 ? right : left), up - 0.25, z + dz, 0.09, HONEY))) : []),
    ];
  },
  own({ inn, ride, homes, emblem }) {
    const { top, foot } = ride!, [near] = homes, [x, y, ahead] = foot, floors = [...homes, emblem], z = near && Math.min(near.at[2] + 1.35, Math.max(near.at[2] - 1.35, ahead + 1.9)), all = [...squares(floors)];
    return [
      ...gangway(top), ...crane(top, BEAM), ...landing(foot, inn),
      ...[0, 1, 2].map((i): Box => [x + (i - 1) * 0.86, y - 0.13, -ahead, 0.82, 0.1, 2.5, WOOD[i]]), ...[-1.1, 1.1].map((dz): Box => [x, y - 0.5, -ahead + dz, 2.3, 0.64, 0.26, DARK]),
      ...(near ? [...washing(true, [near.at[0] + 1.45, near.at[1]], [x + 1.2, y, 0.32], z), [x + 1.2, y - 0.25, -(ahead + z + 0.1) / 2, 0.14, 0.14, z + 0.1 - ahead, DARK] as Box] : []), // the first line is right before her chair, whatever stands behind; its second mast is on a beam of the landing
      ...all.slice(0, homes.length < 5 ? 2 : 0).flatMap(({ a, b, sideways }) => {
        const axis = sideways ? 0 : 2, way = Math.sign(b[axis] - a[axis]) * 1.15; return [...washing(sideways, [a[axis] + way, a[1]], [b[axis] - way, b[1]], (a[2 - axis] + b[2 - axis]) / 2)];
      }),
      ...all.slice(homes.length < 5 ? 2 : 0, 4).filter(({ a, b }) => a !== emblem.at && b !== emblem.at).flatMap(({ a, b }) => [...planks(a, b, 1.6, 1.6)]),
    ];
  },
  carrier: BASKET, pot: POT,
  ropes({ ride }, lift) {
    const { top, foot } = ride!, at = (k: number) => top.map((v, axis) => v + (foot[axis] - v) * k), beam = top[1] + BEAM;
    return ([[at(lift), 0, GRIP], [at(1 - lift), ASIDE, 0.9]] as const).map(([[x, y, ahead], aside, up]) => bar(x + aside, y + up, top[0] + aside, beam, -ahead, 0.045, INK));
  },
};
