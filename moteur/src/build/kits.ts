// The buildings of a region, small and few, for the halts where no village of ours stands: which pieces of its style stand on the floors of sites.json, and how they fit there. Pure: the scene, the tests, the budget and explorations/e6-atelier/halte.mjs, which bakes them into one file, share it.
import type { Floor, Site } from '../../../commun/kinds.ts';
import type { Triple } from './ground.ts';
import { STYLES, type Lamp } from './styles.ts';

/** Its places in the file, in this order: the homes by turns, the emblem, the wall of the inn. */
export const PARTS = ['home', 'other', 'tower', 'inn'] as const;
export type Part = (typeof PARTS)[number];
/** By style, the piece at each place. An inn too long for the wall of a terrace gives its place to a house (choix de l'agent). */
export const KITS: Record<string, Record<Part, string>> = {
  confluence: { home: 'maisonBasse', other: 'croupe', tower: 'tour', inn: 'auberge' },
  coteaux: { home: 'cabanon', other: 'maison-longue', tower: 'tour', inn: 'maison-longue' },
  montelimar: { home: 'maison', other: 'four', tower: 'tour', inn: 'maison' },
  comtat: { home: 'maison-pignon', other: 'maison-rose', tower: 'tour', inn: 'maison-haute' },
  durance: { home: 'troglodyte', other: 'maison', tower: 'tour', inn: 'maison' },
  valensole: { home: 'maison', other: 'sechoir', tower: 'moulin', inn: 'maison' },
  zinc: { home: 'maison', other: 'orangerie', tower: 'tour', inn: 'auberge' },
  tuffeau: { home: 'maison', other: 'auberge', tower: 'tour', inn: 'auberge' },
  doubs: { home: 'maison', other: 'maisonHaute', tower: 'tour', inn: 'auberge' },
  beffroi: { home: 'maison', other: 'maison-tuiles', tower: 'tour', inn: 'auberge' },
  craie: { home: 'chaumiere', other: 'maison', tower: 'tour', inn: 'auberge' },
  granit: { home: 'maison', other: 'maison-pignon', tower: 'tour', inn: 'auberge' },
  bocage: { home: 'maison', other: 'maison-longue', tower: 'tour', inn: 'maison-angle' },
  vosges: { home: 'maison', other: 'maisonHaute', tower: 'tour', inn: 'maisonHaute' },
  estuaire: { home: 'maison', other: 'maison-haute', tower: 'tour', inn: 'maison' },
  volcan: { home: 'maison', other: 'maisonBasse', tower: 'tour', inn: 'auberge' },
  alpes: { home: 'chaletBas', other: 'chaletLong', tower: 'tour', inn: 'auberge' },
  occitanie: { home: 'maison', other: 'maison-longue', tower: 'tour', inn: 'maison-longue' },
  calanque: { home: 'maisonCarree', other: 'maisonLongue', tower: 'tour', inn: 'auberge' },
  corse: { home: 'maison-lauzes', other: 'maison-tuiles', tower: 'tour', inn: 'maison-lauzes' },
};
export const kitFile = (region: string): string => `halte-${region}.glb`;
/** Metres between two parts in the file: far enough for no lamp to reach the next one. */
export const APART = 20;
/** Metres: what a part may take on its floor, wide, high and deep, and `back`, where it leans, behind or in the middle. The room of the straw hives and of the wall of planks that they take the place of; the tower alone is higher. The first neighbour keeps her place before the door. */
export const ROOM = {
  home: { size: [3.2, 3.6, 2.2], back: -1.6 }, other: { size: [3.2, 3.6, 2.2], back: -1.6 }, tower: { size: [2.8, 6, 2.6], back: null }, inn: { size: [3.6, 3.05, 0.8], back: null },
} as const satisfies Record<Part, { size: Triple; back: number | null }>;
/** How much each side of a model is multiplied by to fit there. A house may lose up to a third of its depth, and the inn, a front against a wall, what it must; its front may also be a third taller than it was. */
export function fit(part: Part, [w, h, d]: Triple): Triple {
  const { size: [wide, high, deep] } = ROOM[part], all = Math.min(wide / w, high / h);
  if (part === 'tower') { const one = Math.min(all, deep / d); return [one, one, one]; }
  if (part === 'inn') return [all, Math.min(all * 1.35, Math.max(all, high / h)), Math.min(all, deep / d)];
  const one = Math.min(all, deep / d / 0.67); return [one, one, Math.min(one, deep / d)];
}

/** The lamps of a kit in the axes of its file: two for each part, the most that one material holds for four. */
export const LIT = 2;
/** A part on its floor: where its own floor goes, how much its height and its depth are taken down, and radians around y. */
export type Stood = { part: Part; at: Triple; size?: number; thin?: number; yaw?: number };
const HUNG = 0.6; // of a tower that hangs in the air: its wires meet 4.9 m over its floor
/** The same for one that stands under the tube, whose wall goes 3.75 m down, within 5 m of the line (scene/tunnel.ts). */
const under = ({ at: [x, up] }: Floor): number => (Math.abs(x) < 5 ? Math.min(1, (-3.9 - up) / ROOM.tower.size[1]) : 1);
/** The parts of a halt, in the axes of the station: x right, y up, z behind. `air`: it hangs from the tube. `yaw`: of its inn, that goes with the line. */
export function standing({ inn, homes, emblem, ride }: Site, air = false, yaw = 0): Stood[] {
  const on = ({ at: [x, up, ahead] }: Floor): Triple => [x, up, -ahead], beside = !!ride && ride.foot[0] < inn.at[0] + 0.5; // the carrier lands behind the wall, and she walks round it: only its front stands there
  return [...homes.map((home, i): Stood => ({ part: i % 2 ? 'other' : 'home', at: on(home) })), { part: 'tower', at: on(emblem), size: air ? HUNG : under(emblem) }, { part: 'inn', at: on(inn), yaw, ...(beside && { thin: 0.1 }) }];
}
/** The front of the wall of the inn, from the middle of its floor: that of the planks it takes the place of (scene/terrace.ts), and the middle of its length: it stops short of the end of the terrace, where the view turns around her and where she lands. */
export const FRONT = { x: -1.88, z: -0.35 };
export const lampsOf = (region: string, part: Part): Lamp[] => { const { lamps } = STYLES[region].pieces[KITS[region][part]]; return lamps.length ? lamps.slice(0, LIT) : [[0, 1.3, 2.8, 1.8]]; }; // a card without a lamp: at its door
