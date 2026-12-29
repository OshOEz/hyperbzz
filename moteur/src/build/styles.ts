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
/** The colours of what dresses it: its bare earth and the ruts in it, its stones between two tones, its roofs, its shutters, the painted doors and the plain ones. */
export type Palette = { earth: string; track: string; stone: readonly [dark: string, light: string]; tile: string; shutter: string; door: string; planks: string };
export type Style = { palette: Palette; pieces: Record<string, Piece> };

export const STYLES: Record<string, Style> = {
  valensole: {
    palette: { earth: '#dfbb8d', track: '#a88461', stone: ['#b08f5e', '#dcc592'], tile: '#b8693f', shutter: '#91705c', door: '#6f70b4', planks: '#6a4426' },
    pieces: {
      auberge: { file: 'village-valensole-auberge.glb', most: 8000, tint: [1.62, 1.56, 1.2, 0.12], lamps: [[0, 1.1, 3.6, 1.5], [-1.9, 1.9, 4.4, 2.5], [1.9, 1.9, 4.4, 2.5], [-4.9, 2, 4.45, 2], [6.1, 2, -0.4, 2.2]] },
      moulin: { file: 'village-valensole-moulin.glb', most: 6000, tint: [0.94, 0.85, 0.62, 0.15], lamps: [[0, 2.6, 2.5, 2.4], [0, 5, 2.2, 4], [3.2, 10.9, -0.4, 1.8]], spins: { file: 'village-valensole-ailes.glb', hub: [-2.45, 12.1, 1.5], turn: -38, lamps: [] } },
      maison: { file: 'village-valensole-maison.glb', most: 4000, tint: [1.05, 0.93, 0.72, 0.26], lamps: [[-1.5, 1.9, 2.3, 1.7], [1, 1.7, 2.15, 0.6]] },
      sechoir: { file: 'village-valensole-sechoir.glb', most: 5000, tint: [1.2, 1.13, 0.98, 0.24], lamps: [[-1.4, 1.9, -1.4, 2.2], [1.4, 1.9, -1.4, 2.2], [0, 2.2, 0.4, 2.2]] },
    },
  },
  zinc: {
    palette: { earth: '#bfa584', track: '#b0906c', stone: ['#b08f5e', '#dfc598'], tile: '#657482', shutter: '#344f69', door: '#4a5d74', planks: '#5c4632' },
    pieces: {
      auberge: { file: 'village-zinc-auberge.glb', most: 8000, tint: [1.8, 1.55, 1.24, 0.05], lamps: [[-4.5, 1.35, 2.5, 1.6], [-2.9, 1.35, 2.5, 1.6], [-1.2, 1.35, 2.5, 1.6], [0.6, 1.35, 2.5, 1.6], [2.5, 1.35, 2.5, 1.6], [4.4, 1.35, 2.5, 1.6], [5.5, 1.35, 0, 1.6], [5.5, 1.35, -1.9, 1.6]] },
      tour: { file: 'village-zinc-tour.glb', most: 6000, tint: [2.2, 1.92, 1.5, 0], lamps: [[0, 11.4, 1, 1.9], [-2, 11.4, -1, 1.9], [0, 9, 1.6, 1.8], [-1.9, 9, -1, 1.5], [0, 1, 1.2, 1.4]] },
      maison: { file: 'village-zinc-maison.glb', most: 2000, tint: [2, 1.7, 1.36, 0], lamps: [[-2.7, 0.9, 0, 1.05], [2.7, 0.9, 0, 1.05]] },
      orangerie: { file: 'village-zinc-orangerie.glb', most: 5000, tint: [1.25, 1.13, 1.03, 0], lamps: [[-3, 1.9, 3.1, 1.8], [0, 1.9, 3.1, 1.8], [3, 1.9, 3.1, 1.8]] },
      pavillon: { file: 'village-zinc-pavillon.glb', most: 3000, tint: [1.9, 1.72, 1.45, 0], lamps: [[0, 0.5, 1.2, 1.2], [1.1, 0.5, -0.6, 1.2], [-1.1, 0.5, -0.6, 1.2], [0, 1.15, 1.2, 0.9]] },
    },
  },
};
