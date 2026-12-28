// The canopy: two cables from the platform down into the crowns, she hangs from the handle of one and the pot climbs along the other; the floors stand on trunks and on leaves.
import type { Place, Site } from '../../../../commun/kinds.ts';
import { AMBER, ASIDE, HONEY, INK, bar, cell, landing, planks } from '../planks.ts';
import { DARK, WOOD, type Box } from '../terrace.ts';
import { POT } from './clearing.ts';
import type { Look } from './index.ts';
import { crane, squares } from './roofs.ts';

type Ride = NonNullable<Site['ride']>;
const LEAVES = ['#688f49', '#7a9f55', '#8aad5e'];
const HIGH = 2.2, BAR = 1.75, GRIP = 1.2; // metres over what she would stand on: the cable, the bar over her head, and what is in her hands

/** Where the cable is over the way: `k` from 0, up, to 1, down. The steeper it falls, the further it keeps from her back. `out`: where it goes on the ground plan. */
function cable({ top, foot }: Ride): { at(k: number): Place; out: [right: number, ahead: number] } {
  const [right, down, ahead] = top.map((v, axis) => foot[axis] - v), flat = Math.hypot(right, ahead) || 1, off = 0.72 * Math.abs(down) / Math.hypot(flat, down), out: [number, number] = [right / flat, ahead / flat];
  return { out, at: k => [top[0] + right * k + out[0] * off, top[1] + down * k + HIGH, top[2] + ahead * k + out[1] * off] };
}
const SPANS = 14;
/** A cable between two points. A box turns only around z: ahead, it goes by short spans, each as deep as its own step, so they touch. They are the shortest around `near`, from 0 to 1, where the view is. */
function spans(a: Place, b: Place, aside: number, many = 2, near = 0.5): Box[] {
  const [from, to] = [-(near ** (1 / 1.3)), (1 - near) ** (1 / 1.3)], at = (i: number) => { const u = from + (to - from) * i / many, k = near + Math.sign(u) * Math.abs(u) ** 1.3; return a.map((v, axis) => v + (b[axis] - v) * k); };
  return Array.from({ length: many }, (_, i): Box => { const [p, q] = [at(i), at(i + 1)].sort((one, other) => one[0] - other[0]), [x, y, , w, h, , colour, tilt] = bar(p[0] + aside, p[1], q[0] + aside, q[1], 0, 0.045, INK); return [x, y, -(p[2] + q[2]) / 2, w, h, Math.abs(q[2] - p[2]) + 0.045, colour, tilt]; });
}
/** Bunches of leaves around a point, `wide` metres away, none higher than `up`. */
const leaves = (x: number, up: number, z: number, wide: number, many: number): Box[] => Array.from({ length: many }, (_, i): Box => { const angle = i * 2 * Math.PI / many + 0.5; return [x + Math.cos(angle) * wide, up - 0.75 - (i % 2) * 0.3, z + Math.sin(angle) * wide, 1.5, 0.95, 1.5, LEAVES[i % 3], (i % 2 ? 1 : -1) * 0.3]; });

export const CANOPY: Look = {
  ready: true, slides: true,
  homes: 5,
  /** A trunk with its crown right under the floor, and a leg under each corner, crossed where the ground is far. */
  under({ at: [x, up, ahead], air }, [left, right, front, back]) {
    const z = -ahead, foot = up - air - 0.3, middle = [x + (left + right) / 2, z + (front + back) / 2], sides = [front, back];
    return [
      ...[left, right].flatMap(dx => sides.map((dz): Box => [x + dx, (up - 0.1 + foot) / 2, z + dz, 0.18, up - 0.1 - foot, 0.18, DARK])),
      ...(air > 1 ? [[middle[0], (up - 0.2 + foot) / 2, middle[1], 0.5, up - 0.2 - foot, 0.5, WOOD[2]] as Box, ...[-1, 1].map(way => bar(x + (way > 0 ? left : right), Math.max(foot, up - 5.5), x + (way > 0 ? right : left), up - 1.4, z + back, 0.1, HONEY)), ...leaves(middle[0], up, middle[1], 1.15, 4)] : [...sides.map((dz): Box => [middle[0], up - 0.17, z + dz, right - left + 0.4, 0.16, 0.2, WOOD[2]]), ...leaves(middle[0], up, middle[1], 1.3, 3)]),
    ];
  },
  own({ inn, ride, homes }) {
    const { top, foot } = ride!, [x, y, ahead] = foot, z = -ahead, { at, out } = cable(ride!), [start, end] = [at(0), at(1)], mast: Place = [x + out[0] * 1.9, end[1], ahead + out[1] * 1.9], beam = 2.75, steps = landing(foot, inn);
    return [
      ...crane(top, beam), ...[0, ASIDE].flatMap(aside => [...spans([top[0], top[1] + beam, top[2]], start, aside), ...spans(end, mast, aside)]),
      [mast[0] + ASIDE / 2, y + HIGH, -mast[2], 1.5, 0.14, 0.14, DARK], [mast[0] + ASIDE / 2, y + HIGH / 2 - 0.7, -mast[2], 0.18, HIGH + 1.4, 0.18, DARK],
      ...(steps.length > 20 ? steps.filter((_, i) => i % 4 < 2).map(([bx, by, bz, w, , d, ...rest], i): Box => [bx, by - 0.16, bz, w, i < 2 ? 0.1 : 0.4, i < 2 ? d : 2 * d, ...rest]) : steps), ...[0, 1, 2].map((i): Box => [x + (i - 1) * 0.86, y - 0.13, z, 0.82, 0.1, 2.5, WOOD[i]]), [x, y - 1.7, z, 0.5, 3, 0.5, WOOD[2]], ...leaves(x, y - 0.1, z, 1.35, 6), // `steps`: a long stair keeps one tread out of two, they come by pairs, and each one stands on the next
      ...[...squares(homes)].slice(0, 4).flatMap(({ a, b }) => [...planks(a, b, 1.6, 1.6)]),
    ];
  },
  carrier: [bar(-0.5, BAR, 0.5, BAR, 0, 0.07, HONEY), ...[-0.4, 0.4].flatMap((x): Box[] => [[x, (BAR + GRIP) / 2, 0, 0.035, BAR - GRIP, 0.035, INK], [x, GRIP, 0, 0.2, 0.07, 0.07, AMBER]])], pot: POT,
  ropes({ ride }, lift) {
    const { top, foot } = ride!, line = cable(ride!), hung = (k: number, aside: number, up: number, wide: number): Box[] => {
      const [x, y, ahead] = top.map((v, axis) => v + (foot[axis] - v) * k), [cx, cy, ca] = line.at(k), wheel = cx + aside, arm = Math.abs(ca - ahead) + 0.08;
      return [...cell(wheel, cy, -ca, 0.16, 0.2, HONEY), [wheel, cy - 0.12, -(ca + ahead) / 2, 0.07, 0.07, arm, DARK], ...[-wide, wide].map(dx => bar(x + aside + dx, y + up, wheel, cy - 0.12, -ahead, 0.035, INK))];
    };
    return [...[0, ASIDE].flatMap(aside => spans(line.at(0), line.at(1), aside, SPANS, lift)), ...hung(lift, 0, BAR, 0.4), ...hung(1 - lift, ASIDE, 0.9, 0.12)];
  },
};
