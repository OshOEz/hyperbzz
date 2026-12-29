// The card of each style of village: its models, its lamps and what turns. Data alone: another village adds its own, and no code.
import type { Triple } from './ground.ts';

/** Metres, in the axes of the model: where a lamp is, and how far its light goes. */
export type Lamp = [x: number, y: number, z: number, radius: number];
/** What brings the colours of a model to those of the picture of its village: how much of each it keeps, once faded towards grey, from 0 to 1. */
export type Tint = readonly [red: number, green: number, blue: number, grey: number];
/** `file`: in moteur/public/modeles/, in metres, its foot at y = 0 and its front towards +z. At most LAMPS lamps (scene/materials.ts). */
export type Model = { file: string; lamps: Lamp[]; tint?: Tint };
/** `most`: its triangles at most, what spins included. `spins`: a model that turns with the wind around its own z axis, where its hub is on the piece, and how many degrees that axis turns to the right. */
export type Piece = Model & { most: number; spins?: Model & { hub: Triple; turn?: number } };
export type Rock = readonly [hollow: string, face: string];
/** The colours of what dresses it: its bare earth and the ruts in it, its stones between two tones, its roofs, its shutters, the painted doors and the plain ones. `rock`: that of its cliffs and boulders, in its hollows, then where the light falls: the further apart, the stronger its relief. Left out: a pale limestone. */
export type Palette = { earth: string; track: string; stone: readonly [dark: string, light: string]; tile: string; shutter: string; door: string; planks: string; rock?: Rock };
export type Style = { palette: Palette; pieces: Record<string, Piece> };

export const STYLES: Record<string, Style> = {
  valensole: {
    palette: { earth: '#dfbb8d', track: '#a88461', stone: ['#b08f5e', '#dcc592'], tile: '#b8693f', shutter: '#91705c', door: '#6f70b4', planks: '#6a4426' },
    pieces: {
      auberge: { file: 'village-valensole-auberge.glb', most: 8000, tint: [1.24, 1.15, 1.05, 0.18], lamps: [[0, 1.1, 3.6, 1.5], [-4.8, 1.75, 4.6, 1.1], [-1.26, 1.8, 4.6, 1.1], [1.4, 1.8, 4.6, 1.1], [2.3, 1.85, 4.6, 1.1], [6.1, 1.6, 1.2, 1.3], [6.1, 1.6, -2.8, 1.3]] },
      moulin: { file: 'village-valensole-moulin.glb', most: 6000, tint: [0.74, 0.68, 0.52, 0.15], lamps: [[0, 2.6, 2.5, 1.8], [-2.5, 1.7, 1.5, 1.6], [3.2, 9.6, 0.6, 1.8]], spins: { file: 'village-valensole-ailes.glb', hub: [-2.45, 12.1, 1.5], turn: -38, lamps: [] } },
      maison: { file: 'village-valensole-maison.glb', most: 4000, tint: [0.82, 0.75, 0.56, 0.26], lamps: [[-1.75, 1.9, 2.4, 1.3], [1.2, 1.6, 2.4, 0.8], [-2.4, 1.67, 0.43, 1.3]] },
      sechoir: { file: 'village-valensole-sechoir.glb', most: 5000, tint: [1.12, 1.04, 0.85, 0.24], lamps: [[-2.4, 1.8, 0, 2], [0.55, 1.27, -1.2, 2], [1.7, 1.24, -1.2, 2], [2.6, 1.73, 0.6, 2]] },
    },
  },
};
