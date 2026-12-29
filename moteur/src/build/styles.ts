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
/** The colours of what dresses it: its bare earth and the ruts in it, its stones between two tones, its roofs, its shutters, the painted doors and the plain ones. `rock`: that of its cliffs and boulders, in its hollows, then where the light falls: the further apart, the stronger its relief. Left out: a pale limestone. `grass`: that of its fine ground; left out, the real one. */
export type Palette = { earth: string; track: string; stone: readonly [dark: string, light: string]; tile: string; shutter: string; door: string; planks: string; rock?: Rock; grass?: string };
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
  confluence: {
    palette: { earth: '#d8bfa2', track: '#a58a6c', stone: ['#a88d68', '#d8c096'], tile: '#a45a35', shutter: '#5e3a22', door: '#6b3f21', planks: '#6b3f21', rock: ['#4a4238', '#ab9f8e'], grass: '#a59a5c' },
    pieces: {
      auberge: { file: 'village-confluence-auberge.glb', most: 8000, rubble: 0, tint: [1.12, 1.05, 0.86, 0.12], lamps: [[-1.15, 1.75, 2, 1.6], [1.15, 1.75, 2, 1.6], [-2.9, 1.1, 2.2, 1.3], [2.85, 1.1, 2.2, 1.3], [-4.4, 1.2, 0, 1.4]] },
      tour: { file: 'village-confluence-tour.glb', most: 4000, rubble: 0.5, tint: [1.25, 1.1, 0.88, 0.1], lamps: [[0, 13, 0.3, 1.8], [0, 1.6, 0.6, 1.8]] },
      maison: { file: 'village-confluence-maison.glb', most: 2000, rubble: 0, tint: [1.08, 0.96, 0.78, 0.12], lamps: [[0, 1.9, 1.35, 1.3], [0, 2.8, 1.35, 1.1]] },
      maisonBasse: { file: 'village-confluence-maison-basse.glb', most: 2500, rubble: 0, tint: [1.12, 1.12, 0.95, 0.25], lamps: [[0, 1.8, 2.35, 1.5], [-0.77, 2.7, 2.4, 1], [0.77, 2.7, 2.4, 1], [2.2, 2.8, 0, 1]] },
      maisonBasseCreme: { file: 'village-confluence-maison-basse.glb', most: 2500, rubble: 0, tint: [1.3, 1.24, 1, 0.8], lamps: [[0, 1.8, 2.35, 1.5], [-0.77, 2.7, 2.4, 1], [0.77, 2.7, 2.4, 1], [2.2, 2.8, 0, 1]] },
      maisonBasseOcre: { file: 'village-confluence-maison-basse.glb', most: 2500, rubble: 0, tint: [1.24, 1.12, 0.74, 0.55], lamps: [[0, 1.8, 2.35, 1.5], [-0.77, 2.7, 2.4, 1], [0.77, 2.7, 2.4, 1], [2.2, 2.8, 0, 1]] },
      passage: { file: 'village-confluence-maison-passage.glb', most: 3000, rubble: 0, tint: [1.12, 1, 0.76, 0.05], lamps: [[0, 1.5, 0.8, 1.6], [0, 1.5, -0.8, 1.6], [0, 1.9, 1.75, 1.2], [0, 3.3, 1.75, 1]] },
      croupe: { file: 'village-confluence-maison-croupe.glb', most: 3000, rubble: 0, tint: [1.15, 1.02, 0.82, 0.05], lamps: [[0.4, 2.3, 4, 1.4], [2.6, 3.4, 4, 1.4], [-2.8, 2.2, 2.6, 1.4], [-4.9, 2.4, 0, 1.6]] },
      arche: { file: 'village-confluence-arche.glb', most: 2000, tint: [1.12, 1, 0.8, 0.1], lamps: [[0, 1.2, 0.2, 2.2]] },
    },
  },
  zinc: {
    palette: { earth: '#bfa584', track: '#b0906c', stone: ['#b08f5e', '#dfc598'], tile: '#657482', shutter: '#344f69', door: '#4a5d74', planks: '#5c4632' },
    pieces: {
      auberge: { file: 'village-zinc-auberge.glb', most: 8000, rubble: 0, tint: [1.62, 1.43, 1.17, 0.05], lamps: [[-4.5, 1.35, 2.5, 2], [-2.9, 1.35, 2.5, 2], [-1.2, 1.35, 2.5, 2], [0.6, 1.35, 2.5, 2], [2.5, 1.35, 2.5, 2], [4.4, 1.35, 2.5, 2], [5.5, 1.35, 0, 2], [5.5, 1.35, -1.9, 2]] },
      tour: { file: 'village-zinc-tour.glb', most: 6000, rubble: 0, tint: [1.7, 1.52, 1.22, 0], lamps: [[0, 11.4, 1, 2.1], [-2, 11.4, -1, 2.1], [0, 8.6, 1.6, 2.3], [-1.9, 8.6, -1, 2.1], [0, 1, 1.2, 2.2], [-1.6, 1, 0, 2]] },
      maison: { file: 'village-zinc-maison.glb', most: 2000, rubble: 0, tint: [1.62, 1.41, 1.18, 0], lamps: [[-2.7, 0.9, 0, 1.4], [2.7, 0.9, 0, 1.4]] },
      orangerie: { file: 'village-zinc-orangerie.glb', most: 5000, rubble: 0, tint: [1.12, 1.03, 0.92, 0], lamps: [[-3, 1.9, 3.1, 2.1], [0, 1.9, 3.1, 2.1], [3, 1.9, 3.1, 2.1]] },
      pavillon: { file: 'village-zinc-pavillon.glb', most: 3000, rubble: 0, tint: [1.55, 1.42, 1.2, 0], lamps: [[0, 0.5, 1.2, 1.2], [1.1, 0.5, -0.6, 1.2], [-1.1, 0.5, -0.6, 1.2], [0, 1.15, 1.2, 0.9]] },
    },
  },
};
