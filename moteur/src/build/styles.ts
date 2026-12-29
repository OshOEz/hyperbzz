// The card of each style of village: its models, its lamps and what turns. Data alone: another village adds its own, and no code.
import type { Triple } from './ground.ts';

/** Metres, in the axes of the model: where a lamp is, and how far its light goes. */
export type Lamp = [x: number, y: number, z: number, radius: number];
/** What brings the colours of a model to those of the picture of its village: how much of each it keeps, once faded towards grey, from 0 to 1. */
export type Tint = readonly [red: number, green: number, blue: number, grey: number];
/** `file`: in moteur/public/modeles/, in metres, its foot at y = 0 and its front towards +z. At most LAMPS lamps (scene/materials.ts). `rubble`: how much its walls show rough stones, 1 when left out, 0 for cut stone. */
export type Model = { file: string; lamps: Lamp[]; tint?: Tint; rubble?: number };
/** `most`: its triangles at most, what spins included. `spins`: a model that turns with the wind around its own z axis, where its hub is on the piece, and how many degrees that axis turns to the right. */
export type Piece = Model & { most: number; spins?: Model & { hub: Triple; turn?: number } };
export type Rock = readonly [hollow: string, face: string];
/** The colours of what dresses it: its bare earth and the ruts in it, its stones between two tones, its roofs, its shutters, the painted doors and the plain ones. `rock`: that of its cliffs and boulders, in its hollows, then where the light falls: the further apart, the stronger its relief. Left out: a pale limestone. `leaf`: its bushes and its oaks, between two tones, `grass` its lawns, `verge` what grows by itself on ground with levels, `wheat` its ripe ears and what shows under them, those of a dry land when left out. */
export type Palette = { earth: string; track: string; stone: readonly [dark: string, light: string]; tile: string; shutter: string; door: string; planks: string; rock?: Rock; leaf?: readonly [dark: string, light: string]; grass?: string; verge?: string; wheat?: readonly [ear: string, floor: string] };
export type Style = { palette: Palette; pieces: Record<string, Piece> };

export const STYLES: Record<string, Style> = {
  valensole: {
    palette: { earth: '#dfbb8d', track: '#a88461', stone: ['#b08f5e', '#dcc592'], tile: '#b8693f', shutter: '#91705c', door: '#6f70b4', planks: '#6a4426' },
    pieces: {
      auberge: { file: 'village-valensole-auberge.glb', most: 8000, tint: [1.24, 1.15, 1.05, 0.18], lamps: [[0, 1.1, 3.6, 1.5], [-4.8, 1.75, 4.6, 1.1], [-1.26, 1.8, 4.6, 1.1], [1.4, 1.8, 4.6, 1.1], [2.3, 1.85, 4.6, 1.1], [6.1, 1.6, 1.2, 1.3], [6.1, 1.6, -2.8, 1.3]] },
      moulin: { file: 'village-valensole-moulin.glb', most: 6000, tint: [0.74, 0.68, 0.52, 0.15], lamps: [[0, 2.6, 2.5, 1.8], [-2.5, 1.7, 1.5, 1.6], [3.2, 9.6, 0.6, 1.8]], spins: { file: 'village-valensole-ailes.glb', hub: [-2.45, 12.1, 1.5], turn: -38, lamps: [], rubble: 0 } },
      maison: { file: 'village-valensole-maison.glb', most: 4000, tint: [0.82, 0.75, 0.56, 0.26], lamps: [[-1.75, 1.9, 2.4, 1.3], [1.2, 1.6, 2.4, 0.8], [-2.4, 1.67, 0.43, 1.3]] },
      sechoir: { file: 'village-valensole-sechoir.glb', most: 5000, tint: [1.12, 1.04, 0.85, 0.24], lamps: [[-2.4, 1.8, 0, 2], [0.55, 1.27, -1.2, 2], [1.7, 1.24, -1.2, 2], [2.6, 1.73, 0.6, 2]] },
    },
  },
  zinc: {
    palette: { earth: '#bfa584', track: '#b0906c', stone: ['#b08f5e', '#dfc598'], tile: '#657482', shutter: '#344f69', door: '#4a5d74', planks: '#5c4632', rock: ['#5f5a54', '#8f8a84'] },
    pieces: {
      auberge: { file: 'village-zinc-auberge.glb', most: 8000, rubble: 0, tint: [1.62, 1.43, 1.17, 0.05], lamps: [[-4.5, 1.35, 2.5, 2], [-2.9, 1.35, 2.5, 2], [-1.2, 1.35, 2.5, 2], [0.6, 1.35, 2.5, 2], [2.5, 1.35, 2.5, 2], [4.4, 1.35, 2.5, 2], [5.5, 1.35, 0, 2], [5.5, 1.35, -1.9, 2]] },
      tour: { file: 'village-zinc-tour.glb', most: 6000, rubble: 0, tint: [1.7, 1.52, 1.22, 0], lamps: [[0, 11.4, 1, 2.1], [-2, 11.4, -1, 2.1], [0, 8.6, 1.6, 2.3], [-1.9, 8.6, -1, 2.1], [0, 1, 1.2, 2.2], [-1.6, 1, 0, 2]] },
      maison: { file: 'village-zinc-maison.glb', most: 2000, rubble: 0, tint: [1.62, 1.41, 1.18, 0], lamps: [[-2.7, 0.9, 0, 1.4], [2.7, 0.9, 0, 1.4]] },
      orangerie: { file: 'village-zinc-orangerie.glb', most: 5000, rubble: 0, tint: [1.12, 1.03, 0.92, 0], lamps: [[-3, 1.9, 3.1, 2.1], [0, 1.9, 3.1, 2.1], [3, 1.9, 3.1, 2.1]] },
      pavillon: { file: 'village-zinc-pavillon.glb', most: 3000, rubble: 0, tint: [1.55, 1.42, 1.2, 0], lamps: [[0, 0.5, 1.2, 1.2], [1.1, 0.5, -0.6, 1.2], [-1.1, 0.5, -0.6, 1.2], [0, 1.15, 1.2, 0.9]] },
    },
  },
  tuffeau: {
    palette: { earth: '#cdb494', track: '#b08f68', stone: ['#d8b78c', '#fbe6c8'], tile: '#4b4d55', shutter: '#af6e37', door: '#9a5d29', planks: '#6f4c30', leaf: ['#4a5530', '#a9ad5e'], grass: '#666c38', verge: '#968a2a', wheat: ['#f6fae0', '#cfae66'] },
    pieces: {
      auberge: { file: 'village-tuffeau-auberge.glb', most: 8000, rubble: 0, tint: [1.12, 1.06, 1.0, 0], lamps: [[-0.62, 1.95, 1.7, 1.3], [0.62, 1.95, 1.7, 1.3], [-4.6, 0.4, 2.7, 1.8], [4.6, 0.4, 2.7, 1.8]] },
      tour: { file: 'village-tuffeau-tour.glb', most: 6000, rubble: 0, tint: [1.22, 1.13, 1.04, 0], lamps: [[-1.6, 0.8, 2.5, 2.4], [3.4, 5.8, 0.9, 1.6]] },
      maison: { file: 'village-tuffeau-maison.glb', most: 4000, rubble: 0, tint: [1.22, 1.13, 1.04, 0], lamps: [[0.55, 1.75, 3.9, 1.3], [3.7, 1.75, -0.95, 1.2]] },
      dependance: { file: 'village-tuffeau-dependance.glb', most: 5000, rubble: 0, tint: [1.22, 1.13, 1.04, 0], lamps: [[-2.95, 1.5, 1.8, 1.2], [-1.2, 1.5, 1.8, 1.2], [1.6, 1.5, 1.8, 1.2], [3.4, 1.5, 1.8, 1.2]] },
      belvedere: { file: 'village-tuffeau-belvedere.glb', most: 5000, rubble: 0, tint: [1.28, 1.16, 1.0, 0], lamps: [[2.3, 5.8, 5.2, 1.4], [6, 5.8, 5.2, 1.4], [3.4, 0.4, 5.2, 2.2]] },
    },
  },
};
