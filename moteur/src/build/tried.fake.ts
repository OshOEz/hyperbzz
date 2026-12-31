import { DECORS } from './decor.ts';

/**
 * The villages that the long tests look at: those of the decor.json, and of those set down by outils/places.mjs the first one of each plan, whole and with its smaller core. A place is not a new village: the tool walks her way at every halt before
 * it writes the place, and all 361 here would take more than an hour (choix de l'agent).
 */
export const TRIED = DECORS.filter((one, i) => !one.size || DECORS.findIndex(({ size, style, pieces }) => size && style === one.style && pieces.length === one.pieces.length) === i);
