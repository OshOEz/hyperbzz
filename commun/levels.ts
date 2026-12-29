// The five levels of a player (conception of the collection, section 5.5).
import { LEVEL_KM } from './dosage.ts';

export const LEVELS = ['stowaway', 'traveller', 'globetrotter', 'chief', 'legend'] as const; // keys of traductions/: level.stowaway…

/** From 1 to 5. The first arrival is worth the second level, however short the way was. */
export function levelOf(km: number, arrivals: number): number {
  return Math.max(LEVEL_KM.filter(from => km >= from).length, arrivals > 0 ? 2 : 1);
}

/** Bees on their way at once: as many as the level. */
export const seatsOf = (level: number): number => level;
