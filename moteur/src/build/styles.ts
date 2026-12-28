// The card of each style of village: its models, its lamps and what turns. Data alone: another village adds its own, and no code.
import type { Triple } from './ground.ts';

/** Metres, in the axes of the model: where a lamp is, and how far its light goes. */
export type Lamp = [x: number, y: number, z: number, radius: number];
/** `file`: in moteur/public/modeles/, in metres, its foot at y = 0 and its front towards +z. At most LAMPS lamps (scene/materials.ts). */
export type Model = { file: string; lamps: Lamp[] };
/** `spins`: a model that turns with the wind around its own z axis, and where its hub is on the piece. */
export type Piece = Model & { spins?: Model & { hub: Triple } };
export type Style = { pieces: Record<string, Piece> };

export const STYLES: Record<string, Style> = {
  valensole: {
    pieces: {
      auberge: { file: 'village-valensole-auberge.glb', lamps: [[0, 1.1, 3.6, 1.5], [-1.9, 1.9, 4.4, 2.5], [1.9, 1.9, 4.4, 2.5], [-4.9, 2, 4.45, 2], [6.1, 2, -0.4, 2.2]] },
      moulin: { file: 'village-valensole-moulin.glb', lamps: [[0, 2.6, 2.5, 2.4], [0, 5, 2.2, 4], [3.2, 10.9, -0.4, 1.8]], spins: { file: 'village-valensole-ailes.glb', hub: [-0.35, 11.72, 2.14], lamps: [] } },
      maison: { file: 'village-valensole-maison.glb', lamps: [[-1.5, 1.9, 2.3, 1.7], [1, 1.7, 2.15, 0.6]] },
      sechoir: { file: 'village-valensole-sechoir.glb', lamps: [[-1.4, 1.9, -1.4, 2.2], [1.4, 1.9, -1.4, 2.2], [0, 2.2, 0.4, 2.2]] },
    },
  },
};
