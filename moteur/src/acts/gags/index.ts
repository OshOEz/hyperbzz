// The gag of each kind of village, played the first time she meets one. One file for each kind; absent, she simply rides.
import type { Kind, Site } from '../../../../commun/kinds.ts';
import type { Cue } from '../act.ts';
import { BARGE } from './barge.ts';
import { CANOPY } from './canopy.ts';
import { CLEARING } from './clearing.ts';
import { LEDGE } from './ledge.ts';
import { MAST } from './mast.ts';
import { ROOFS } from './roofs.ts';
import { STILTS } from './stilts.ts';

/** From the platform, where she is at `out` seconds, down to the foot of the carrier, `landed`: `lift` is then 1 and `prop` 0. The cues that follow take her to her chair. */
export type Gag = (site: Site, out: number) => { way: Cue[]; landed: number };
export const GAGS: Partial<Record<Kind, Gag>> = { clearing: CLEARING, mast: MAST, stilts: STILTS, barge: BARGE, roofs: ROOFS, canopy: CANOPY, ledge: LEDGE }; // in the air there is nothing to ride
