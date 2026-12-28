// The card of each style of village: its models, its lamps and what turns. Data alone: another village adds its own, and no code.
import type { Triple } from './ground.ts';

/** Metres, in the axes of the model: where a lamp is, and how far its light goes. */
export type Lamp = [x: number, y: number, z: number, radius: number];
/** `file`: in moteur/public/modeles/, in metres, its foot at y = 0 and its front towards +z. At most LAMPS lamps (scene/materials.ts). */
export type Model = { file: string; lamps: Lamp[] };
/** `most`: its triangles at most, what spins included. `spins`: a model that turns with the wind around its own z axis, and where its hub is on the piece. */
export type Piece = Model & { most: number; spins?: Model & { hub: Triple } };
/** The colours of what dresses it: its bare earth and the ruts in it, its stones between two tones, its roofs, its shutters, the painted doors and the plain ones. */
export type Palette = { earth: string; track: string; stone: readonly [dark: string, light: string]; tile: string; shutter: string; door: string; planks: string };
export type Style = { palette: Palette; pieces: Record<string, Piece> };

export const STYLES: Record<string, Style> = {
  valensole: {
    palette: { earth: '#cdb48b', track: '#a5875f', stone: ['#b08f5e', '#dcc592'], tile: '#b8693f', shutter: '#a398a6', door: '#ada8d8', planks: '#6a4426' },
    pieces: {
      auberge: { file: 'village-valensole-auberge.glb', most: 8000, lamps: [[0, 1.1, 3.6, 1.5], [-1.9, 1.9, 4.4, 2.5], [1.9, 1.9, 4.4, 2.5], [-4.9, 2, 4.45, 2], [6.1, 2, -0.4, 2.2]] },
      moulin: { file: 'village-valensole-moulin.glb', most: 6000, lamps: [[0, 2.6, 2.5, 2.4], [0, 5, 2.2, 4], [3.2, 10.9, -0.4, 1.8]], spins: { file: 'village-valensole-ailes.glb', hub: [-0.35, 11.72, 2.14], lamps: [] } },
      maison: { file: 'village-valensole-maison.glb', most: 4000, lamps: [[-1.5, 1.9, 2.3, 1.7], [1, 1.7, 2.15, 0.6]] },
      sechoir: { file: 'village-valensole-sechoir.glb', most: 5000, lamps: [[-1.4, 1.9, -1.4, 2.2], [1.4, 1.9, -1.4, 2.2], [0, 2.2, 0.4, 2.2]] },
    },
  },
};
