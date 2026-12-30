// What a bee village stands on, and where its floors are. The contract between the rule that chooses (outils/villages.mjs), the data of a line and the game: types and names, nothing that draws.

/** Every kind of village, and its level: down there, between the two, or up in the air. */
export const LEVELS = { clearing: 'low', mast: 'low', stilts: 'low', barge: 'low', roofs: 'middle', canopy: 'middle', ledge: 'middle', air: 'high' } as const;
export type Kind = keyof typeof LEVELS;
export const KINDS = Object.keys(LEVELS) as Kind[];
/** The keys that `emblem` may take in a villages.json. One without a drawing yet, or none at all, is the straw hive of every village. */
export const EMBLEMS = ['passage', 'stands', 'tile', 'ring', 'grapes', 'sundial', 'boots', 'nougat', 'cells', 'arch', 'fountains', 'melon', 'bell', 'keep', 'sting', 'pots'] as const;
export type Emblem = (typeof EMBLEMS)[number];

/** Metres from the line, `ahead` along it from the axis of the station: the `Place` of moteur/src/acts/act.ts. */
export type Place = [right: number, up: number, ahead: number];
/** `at`: the middle of a floor, `up` being its top. `air`: metres from there down to the lowest of what is under it: the ground, a roof or a crown, or the surface of the water, whose depth is not known. */
export type Floor = { at: Place; air: number };
/** Where a village stands. `ride`: where the floor of the carrier is at both ends of its way; absent in the air. `homes`: three to seven, those of the view at rest first. `turn`: degrees that the view at rest may turn around her chair, as `Aim` in moteur/src/camera.ts, before something tall stands in it: to her left, 0 or less, and to her right; absent, all around. `faces`: degrees, the view at rest itself, as `Aim` too: where a village of decor.json stands at the halt, it is before her; absent, the usual view. */
export type Site = { inn: Floor; ride?: { top: Place; foot: Place }; homes: Floor[]; emblem: Floor; turn?: [left: number, right: number]; faces?: [turn: number, tilt: number] };
/** referentiel/lignes/<id>/sites.json: by the `id` of the village. One that is not there hangs under the tube, without a village. */
export type Sites = Record<string, Site>;
