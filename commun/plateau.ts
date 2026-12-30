/** plateau.json: the ground of the free flight, and where she comes out of the tube. Lambert-93 centre, size in metres. */
export type Plateau = {
  x: number; y: number; w: number; d: number;
  start: { x: number; y: number; z: number; heading: number };
};
/** Bees at most at the little hive, by the end of the line (scene/rucher.ts). */
export const GUESTS = 5;
