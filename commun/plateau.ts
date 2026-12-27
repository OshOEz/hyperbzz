import { HORIZON } from './sun.ts';
import type { Weather } from './weather.ts';

/** plateau.json: the ground of the free flight, and where she comes out of the tube. Lambert-93 centre, size in metres. */
export type Plateau = {
  x: number; y: number; w: number; d: number;
  start: { x: number; y: number; z: number; heading: number };
};

/** Why she stays in the tube before her first way out: outside day, 10 °C or more, no rain, under 24 km/h of wind (rules, 10.1). `elevation` of the sun, in degrees. */
export const holdsBack = ({ temperature, precipitation, windSpeed }: Weather, elevation: number): ('night' | 'cold' | 'rain' | 'wind')[] => [
  ...(elevation >= HORIZON ? [] : ['night'] as const), ...(temperature >= 10 ? [] : ['cold'] as const),
  ...(precipitation <= 0 ? [] : ['rain'] as const), ...(windSpeed < 24 ? [] : ['wind'] as const),
];
/** Weather a bee flies in (E5, section 5). */
export const canGoOut = (weather: Weather, elevation: number): boolean => !holdsBack(weather, elevation).length;
