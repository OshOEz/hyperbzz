// The lantern: a village that hangs from the tube, over the void. Nothing carries her down: the acts are those of an inn without a site.
import type { Floor } from '../../../../commun/kinds.ts';
import { AMBER, HONEY, PAPER, bar } from '../planks.ts';
import { DARK, WOOD, type Box } from '../terrace.ts';
import type { Look } from './index.ts';

const BEAM = 2.3, KNOT = 4.9; // metres: a gallows over the line, and where the four wires of a floor meet over it
const WALL = { high: [-1.3, 4], beam: [-2.85, BEAM], low: [-3.25, 0.4] } as const; // the wall of the tube at three heights, see tunnel.ts
const PAPERS = [HONEY, AMBER, PAPER];

/** A paper lantern in three folds, hung by its top at `y`. */
const lantern = (x: number, y: number, z: number, size: number, colour: string): Box[] => [
  [x, y - size * 0.25, z, 0.04, size * 0.5, 0.04, DARK], [x, y - size * 0.5, z, size * 0.5, size * 0.1, size * 0.5, DARK],
  ...[0.7, 1, 0.7].map((wide, i): Box => [x, y - size * (0.7 + i * 0.33), z, size * wide, size * 0.32, size * wide, i === 1 ? colour : HONEY]),
  [x, y - size * 1.56, z, size * 0.4, size * 0.08, size * 0.4, DARK], [x, y - size * 1.75, z, 0.05, size * 0.34, 0.05, AMBER]];

/** The floor of the inn hangs from its own eaves, which are stayed to the tube. The wire on the side of the view hangs from an arm, well beside her: nearer, it would cross the picture. */
const inn = ({ at: [x, up, ahead] }: Floor): Box[] => {
  const [front, back] = [-ahead - 3.2, -ahead + 1.45], wire = (x0: number, x1: number, high: number, z: number) => bar(x + x0, up - 0.1, x + x1, up + high, z, 0.045, DARK);
  return [wire(-1.95, -1.85, 2.9, front), wire(-1.95, -1.85, 2.9, back), wire(1.62, 1.1, 2.6, front), wire(2.05, 2.05, 2.6, back), [x + 1.5, up + 2.6, back - 0.1, 1.2, 0.1, 0.1, DARK], [x + 1.85, up - 0.1, back, 0.6, 0.08, 0.1, DARK]];
};

export const AIR: Look = {
  ready: true, homes: 3,
  under(floor, [left, right, front, back]) {
    const { at: [x, up, ahead] } = floor, z = -ahead, knot = up + KNOT; if (right - left > 3.2) return inn(floor);
    return [
      ...[front, back].flatMap((dz): Box[] => [left, right].map(dx => bar(x + dx, up - 0.1, x, knot, z + dz, 0.05, DARK))), [x, knot, z, 0.09, 0.09, back - front + 0.1, HONEY],
      [x, (knot + BEAM) / 2, z, 0.06, BEAM - knot, 0.06, DARK],
      bar(x - 0.5, BEAM, ...WALL.beam, z, 0.14, WOOD[1]), bar(x + 0.3, BEAM, ...WALL.high, z, 0.05, DARK), bar((x + WALL.beam[0]) / 2, BEAM, ...WALL.low, z, 0.1, DARK),
      ...lantern(x, up - 0.08, z, 1.15, PAPERS[Math.abs(Math.round(ahead)) % 3])];
  },
  own({ inn: { at: [x, up, ahead] } }) {
    const z = -ahead - 2.6, rung = (i: number) => up - 0.35 - i * 0.42; // the ladder goes three metres down, and stops there
    return [
      ...[-0.3, 0.3].map((dx): Box => [x + 1.95 + dx, up - 1.2, z, 0.07, 3.4, 0.07, DARK]),
      ...[0, 1, 2, 3, 4, 5].map((i): Box => [x + 1.95, rung(i), z, 0.62, 0.06, 0.09, HONEY]), [x + 1.75, rung(6) - 0.1, z, 0.6, 0.06, 0.09, HONEY, -0.9],
      ...lantern(x - 1.1, up - 0.08, -ahead - 1, 1, HONEY)];
  },
  carrier: [], pot: [], ropes: () => [],
  boards: ({ inn: { at: [x, up, ahead] } }) => [{ at: [x + 1, up + 0.95, ahead + 3.02], faces: 'back', words: 'step' }],
};
