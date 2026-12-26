import { HORIZON } from './sun.ts';
import type { Weather } from './weather.ts';

/** plateau.json: the ground of the free flight, and where she comes out of the tube. Lambert-93 centre, size in metres. */
export type Plateau = {
  x: number; y: number; w: number; d: number;
  start: { x: number; y: number; z: number; heading: number };
};

/** Weather a bee flies in (E5, section 5): it only holds back her first way out. `elevation` of the sun, in degrees. */
export const canGoOut = ({ temperature, precipitation, windSpeed }: Weather, elevation: number): boolean =>
  elevation >= HORIZON && temperature >= 10 && precipitation <= 0 && windSpeed < 24;
