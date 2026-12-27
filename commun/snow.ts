import type { Weather } from './weather.ts';

const MELT = 0.1; // cm lost in an hour for each degree above zero, and for each millimetre of rain (the plan's first setting: to tune against real winters)

/**
 * Snow lying on the ground at the end of each hour, in cm: what falls piles up, warmth and rain take it away. The model of
 * Météo-France leaves it empty (E4, section 3.4). shortcut: the ground is bare before the first hour, so snow older than the ten days
 * of a forecast is forgotten; keep the depth of each cell if a line ever crosses a high mountain.
 */
export function snowDepths(hours: Weather[]): number[] {
  let depth = 0;
  return hours.map(({ temperature, precipitation, snowfall }) => (depth = Math.max(0, depth + snowfall - MELT * (Math.max(0, temperature) + (snowfall ? 0 : precipitation)))));
}
