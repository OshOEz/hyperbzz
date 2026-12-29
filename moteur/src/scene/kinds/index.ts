// What each kind of village is drawn with. One file for each kind; nothing else in the engine knows how a kind looks.
import type { Floor, Kind, Place, Site } from '../../../../commun/kinds.ts';
import type { Box } from '../terrace.ts';
import { AIR } from './air.ts';
import { BARGE } from './barge.ts';
import { CANOPY } from './canopy.ts';
import { CLEARING } from './clearing.ts';
import { LEDGE } from './ledge.ts';
import { MAST } from './mast.ts';
import { ROOFS } from './roofs.ts';
import { STILTS } from './stilts.ts';

/** A board with its words, painted by scene/station.ts. */
export type Words = 'nofly' | 'step' | 'floor0' | 'floor1' | 'floor2' | 'floor3' | 'rucher';
/** `at`: the middle of its face, `BOARD` in size, see scene/village.ts, which hangs an ink frame behind it. `faces`: the platform and the inn, both behind; or the view, on her right. */
export type Board = { at: Place; faces: 'back' | 'right'; words: Words };
/**
 * Every box is in the axes of the station, x to the right of the line, y up, z behind: a `Place` [right, up, ahead] is at [right, up, -ahead]. The village draws the homes, their floors and the emblem by itself.
 * The site they are given has only the homes that are drawn, none at a modelled halt, where the emblem is not drawn either; and no `ride` in the air.
 */
export type Look = {
  /** `haltOf` gives the site only then: until its file is done, a village hangs as it does today. */
  ready: boolean;
  /** The way starts at the edge of the platform, whatever `ride.top` says: no gangway. */
  slides?: true;
  /** How many of those of the site; all when absent. */
  homes?: number;
  /** False: where its emblem has no drawing yet nothing stands, instead of the straw hive. */
  hive?: false;
  /** What holds one floor: posts, wedges, brackets, wires. `corners`: metres from its middle, to the left and to the right (x), then ahead and behind (z). */
  under(floor: Floor, corners: [left: number, right: number, front: number, back: number]): Box[];
  /** The tower, the rail, the gallows, the hull, the ways from floor to floor; with what is hung there. `chance`: from 0 to 1, its own for each village. */
  own(site: Site, chance: () => number): Box[];
  /** Both with their floor at the origin; the pot goes `ASIDE` metres beside the way. Empty in the air. */
  carrier: Box[]; pot: Box[];
  /** Between the carrier, the pot and what holds them. Always as many. */
  ropes(site: Site, lift: number): Box[];
  /** What a gag moves. Always as many. Written again only when `prop` changes: 0 at rest. */
  loose?(site: Site, prop: number): Box[];
  /** In one mesh, whatever their number. */
  boards?(site: Site): Board[];
  /** At rest only, and never with less motion: radians on each side, around the axis of the line through the floor of the inn, and seconds for once there and back. */
  roll?: { angle: number; seconds: number };
};
export const LOOKS: Record<Kind, Look> = { clearing: CLEARING, mast: MAST, stilts: STILTS, barge: BARGE, roofs: ROOFS, canopy: CANOPY, ledge: LEDGE, air: AIR };
