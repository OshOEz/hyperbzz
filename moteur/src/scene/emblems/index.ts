// The emblem of each village: an object of 2 to 3 m that tells its name before it is read. Four files, for four hands.
import type { Emblem } from '../../../../commun/kinds.ts';
import { INK, STRAW } from '../planks.ts';
import { ROOF, type Box } from '../terrace.ts';
import { FOUR } from './four.ts';
import { ONE } from './one.ts';
import { THREE } from './three.ts';
import { TWO } from './two.ts';

/** From the middle of its floor, 2.6 m wide: x right, y up, z behind, towards the inn. */
export const DRAWINGS: Partial<Record<Emblem, Box[]>> = { ...ONE, ...TWO, ...THREE, ...FOUR };
/** A hive of straw, 2 m high: that of a village without an emblem, or whose emblem has no drawing. */
const HIVE: Box[] = [
  ...[[1.5, 0.52], [1.64, 0.52], [1.36, 0.48], [0.86, 0.36]].flatMap(([wide, tall], i, all): Box[] => { const y = all.slice(0, i).reduce((sum, [, t]) => sum + t, 0) + tall / 2; return [[0, y, 0, wide, tall, wide * 0.72, STRAW[i % 3]], [0, y, 0, wide * 0.72, tall - 0.02, wide, STRAW[(i + 1) % 3]]]; }),
  [0, 1.94, 0, 0.36, 0.12, 0.36, ROOF[0]], [0, 0.3, 0.76, 0.34, 0.4, 0.02, INK],
];
/** Without a drawing of its own: the straw hive. */
export const emblemOf = (emblem?: Emblem): Box[] => (emblem && DRAWINGS[emblem]) ?? HIVE;
