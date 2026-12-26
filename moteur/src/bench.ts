// What a page flies over the part of the line that has tiles.
import type { Weather } from '../../commun/weather.ts';
import type { GameScene, Moment } from './scene/scene.ts';

/** What a page flies, and what it wants to know of each picture. */
export type Director = {
  /** `seconds` since the last picture. */
  next(seconds: number): Moment;
  drawn?(scene: GameScene, seconds: number, info: { triangles: number; drawCalls: number }): void;
  engine?(backend: 'webgpu' | 'webgl2'): void;
};
export const JULY: Weather = { temperature: 27, precipitation: 0, snowfall: 0, snowDepth: 0, cloudCover: 35, windSpeed: 15, windFrom: 315, gusts: 25, code: 1 }; // until lot 5 (choix de l'agent)
export const LAST_KILOMETRES = 6000; // metres: the part of the line that has tiles
export const BEE_SPEED = 25 / 3.6; // m/s
