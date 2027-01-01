// The card of each style of village: its models, its lamps and what turns. Data alone: another village adds its own, and no code.
import type { Triple } from './ground.ts';

/** Metres, in the axes of the model: where a lamp is, and how far its light goes. */
export type Lamp = [x: number, y: number, z: number, radius: number];
/** What brings the colours of a model to those of the picture of its village: how much of each it keeps, once faded towards grey, from 0 to 1. */
export type Tint = readonly [red: number, green: number, blue: number, grey: number];
/** `file`: in moteur/public/modeles/, in metres, its foot at y = 0 and its front towards +z. At most LAMPS lamps (scene/materials.ts). `rubble`: how much its walls show rough stones, 1 when left out, 0 for cut stone, whose courses `ashlar` draws, from 0 to 1. `metal`: the tint of what is as blue as it is red, a roof of zinc or a shutter, in the place of `tint`. */
export type Model = { file: string; lamps: Lamp[]; tint?: Tint; metal?: Tint; rubble?: number; ashlar?: number };
/** Where the bee stands on a tower, in metres in the axes of the model like the lamps. `way`: the side of the void, in degrees from the front, positive towards +x. `rise`: metres from there up to where she passes over its railing, 1.4 when left out; less under low eaves. */
export type Ledge = { at: Triple; way: number; rise?: number };
/** `most`: its triangles at most, what spins included. `spins`: a model that turns with the wind around its own z axis, where its hub is on the piece, and how many degrees that axis turns to the right. `joins`: a length of rampart, that runs into the pieces beside it. */
export type Piece = Model & { most: number; joins?: true; ledge?: Ledge; spins?: Model & { hub: Triple; turn?: number } };
export type Rock = readonly [hollow: string, face: string, upright?: number];
/** The colours of what dresses it: its bare earth and the ruts in it, its stones between two tones, its roofs, its shutters, the painted doors and the plain ones. `brick`: that of its ramparts. `rock`: that of its cliffs and boulders, in its hollows, then where the light falls: the further apart, the stronger its relief. Left out: a pale limestone. `foot`: that of the rock its water wets, a band just over it. `leaf`: its bushes and its oaks, between two tones, `grass` its lawns, `verge` what grows by itself on ground with levels, `sheer` the slope from which that ground is all rock, 1.1 when left out, `rubble` how wide, in metres, the stones of its great walls are, those from 1.4 m high on, that are then drawn and no more shaped one by one, `setts` the darkest and the lightest stone of its paved yards, grey when left out, `wheat` its ripe ears and what shows under them, those of a dry land when left out, `bloom` the heather of its flower beds, between two tones, in the place of their lavender, `blocks` how high, in metres, the courses of its walls of squared rubble are, 0.3 when left out. */
export type Palette = { earth: string; track: string; stone: readonly [dark: string, light: string]; tile: string; shutter: string; door: string; planks: string; brick?: string; rock?: Rock; foot?: string; leaf?: readonly [dark: string, light: string]; grass?: string; verge?: string; sheer?: number; rubble?: number; setts?: readonly [dark: string, light: string]; wheat?: readonly [ear: string, floor: string]; bloom?: readonly [dark: string, light: string]; blocks?: number };
/** How a village is lit, beyond the light of the land around it. `earth`: how much of the sun its bare earth throws back on its walls, and `glow` what it throws back at night, from the moon and the lamps (diffuse interreflection). `moon`: how many times more of each colour of the night its buildings, its plants and its soil send back than that land. `walls`: how much of that is left on what stands upright. `grey`: how much of their own colours the night takes from the plants and the soil, 0 to 1 (Purkinje shift). `embers`: how strongly what is dark and close to a lamp glows, a door or a pane, 0.75 when left out: less where its galleries are of dark wood. `lamp`: the colour of its lamps on what they light. `woods`: how much of each colour the real trees and the grass around it keep, all of it further on: from afar, one wood goes into the other; `wheat`: the same for the ripe cereals, only along with `woods`; `meadows`: they dye the floor of the fields as well, that would shine between the trees. All are under the moon of its plants. `water`: how much of each colour of its bed the water around keeps, more where it is shallow, then how high its waves still are, 0 to 1, along with `woods`. `tide`: how many times more of each colour that water sends back at night, under the moon, 1 when left out. `shoal`: the colour of that water where it is shallow, over a pale bed, in linear light: left out, that of its bed. `rock`: how much of the moon of its pieces its rock keeps. `reach`: metres from the middle of the village, as far as they hold whole, and where nothing of them is left, 150 and 520 when left out: more for a picture that looks over a plain. When left out, the land keeps its own, by night too. */
export type Light = { earth: number; glow: Triple; moon: Record<'pieces' | 'plants' | 'soil', Triple>; walls: number; grey: number; embers?: number; lamp: string; woods?: Triple; wheat?: Triple; meadows?: true; water?: readonly [...Triple, calm: number]; tide?: Triple; shoal?: Triple; rock?: Triple; reach?: readonly [whole: number, none: number] };
/** Measured on the picture of Valensole, for every village that says nothing (choix de l'agent). */
export const LIGHT: Light = { earth: 1.3, glow: [0.16, 0.2, 0.42], moon: { pieces: [3.5, 4, 5.7], plants: [3.5, 4, 5.7], soil: [3.5, 4, 5.7] }, walls: 1, grey: 0, lamp: '#ffb347' };
/** A model as its file is. */
export const PLAIN: Tint = [1, 1, 1, 0];
/** `few`: its finest things are few, so that they are drawn with the low ones, from as far, one draw call less. */
export type Style = { palette: Palette; pieces: Record<string, Piece>; light?: Light; few?: true };

export const STYLES: Record<string, Style> = {
  valensole: {
    palette: { earth: '#dfbb8d', track: '#a88461', stone: ['#b08f5e', '#dcc592'], tile: '#b8693f', shutter: '#91705c', door: '#6f70b4', planks: '#6a4426' },
    pieces: {
      auberge: { file: 'village-valensole-auberge.glb', most: 8000, tint: [1.24, 1.15, 1.05, 0.18], lamps: [[0, 1.1, 3.6, 1.5], [-4.8, 1.75, 4.6, 1.1], [-1.26, 1.8, 4.6, 1.1], [1.4, 1.8, 4.6, 1.1], [2.3, 1.85, 4.6, 1.1], [6.1, 1.6, 1.2, 1.3], [6.1, 1.6, -2.8, 1.3]] },
      moulin: { file: 'village-valensole-moulin.glb', ledge: { at: [2.89, 10.61, -0.84], way: 90 }, most: 6000, tint: [0.74, 0.68, 0.52, 0.15], lamps: [[0, 2.6, 2.5, 1.8], [-2.5, 1.7, 1.5, 1.6], [3.2, 9.6, 0.6, 1.8]], spins: { file: 'village-valensole-ailes.glb', hub: [-2.45, 12.1, 1.5], turn: -38, lamps: [], rubble: 0 } },
      maison: { file: 'village-valensole-maison.glb', most: 4000, tint: [0.82, 0.75, 0.56, 0.26], lamps: [[-1.75, 1.9, 2.4, 1.3], [1.2, 1.6, 2.4, 0.8], [-2.4, 1.67, 0.43, 1.3]] },
      sechoir: { file: 'village-valensole-sechoir.glb', most: 5000, tint: [1.12, 1.04, 0.85, 0.24], lamps: [[-2.4, 1.8, 0, 2], [0.55, 1.27, -1.2, 2], [1.7, 1.24, -1.2, 2], [2.6, 1.73, 0.6, 2]] },
    },
  },
  coteaux: {
    palette: { earth: '#c9ac84', track: '#a08258', stone: ['#8d7350', '#dcc096'], tile: '#8f5a38', shutter: '#96683d', door: '#8a5a32', planks: '#523620', rock: ['#574a35', '#9a8460'], grass: '#94814f' },
    pieces: {
      auberge: { file: 'village-coteaux-auberge.glb', most: 8000, rubble: 0, tint: [1.2, 1.06, 0.84, 0.1], lamps: [[-7, 1.5, -1.6, 3.4], [-6.2, 1.5, 1.6, 3.4], [-2.9, 0.6, 4.6, 1.8], [0.9, 0.6, 4.7, 1.3], [-0.15, 3.5, 4.1, 1.6], [-4.2, 3.4, 4.2, 1.1], [3.42, 1.7, 4.4, 1.9], [6.6, 1.7, -1.6, 2.8]] },
      tour: { file: 'village-coteaux-tour.glb', ledge: { at: [0, 13.7, 2.6], way: 0 }, most: 4000, rubble: 0, tint: [1.2, 1.06, 0.84, 0.1], lamps: [[0, 14.7, 0.5, 1.8], [0, 14.2, 2, 1.7], [0, 12.7, 2, 1.7], [-3, 0.8, -0.4, 3.2], [-2.4, 0.8, 2, 3.2], [1, 0.8, 3, 2.6]] },
      'maison-longue': { file: 'village-coteaux-maison-longue.glb', most: 2000, rubble: 0, tint: [1.2, 1.06, 0.84, 0.1], lamps: [[-1.9, 1.7, 2.4, 1.3], [0.3, 1.7, 2.45, 1.25]] },
      cabanon: { file: 'village-coteaux-cabanon.glb', most: 2000, rubble: 0, tint: [1.2, 1.06, 0.84, 0.1], lamps: [[-1.15, 1.65, 2.8, 1.35], [1.15, 1.65, 2.8, 1.35], [-2.8, 1.4, 0.4, 1.7]] },
      escalier: { file: 'village-coteaux-escalier.glb', most: 3000, rubble: 0, tint: [1.2, 1.06, 0.84, 0.1], lamps: [[-2.3, 0.7, 0.6, 1.2], [-1.1, 1.35, -0.6, 1.2], [0.1, 2.05, 0.6, 1.2], [1.3, 2.7, -0.6, 1.2], [2.4, 3.3, 0.6, 1.2]] },
    },
  },
  confluence: {
    palette: { earth: '#d8bfa2', track: '#9b8868', stone: ['#a88d68', '#d8c096'], tile: '#a45a35', shutter: '#5e3a22', door: '#6b3f21', planks: '#6b3f21', rock: ['#3d362e', '#a39685'], grass: '#786e4c', verge: '#a59a5c' },
    light: { ...LIGHT, woods: [0.72, 0.48, 0.65] },
    few: true,
    pieces: {
      auberge: { file: 'village-confluence-auberge.glb', most: 8000, rubble: 0.25, tint: [1.06, 0.97, 0.82, 0.18], lamps: [[-1.15, 1.75, 2, 1.6], [1.15, 1.75, 2, 1.6], [-2.9, 1.1, 2.2, 1.3], [2.85, 1.1, 2.2, 1.3], [-4.4, 1.2, 0, 1.4]] },
      tour: { file: 'village-confluence-tour.glb', ledge: { at: [0, 12.27, 1.3], way: 0 }, most: 4000, rubble: 0.5, tint: [1.25, 1.1, 0.88, 0.1], lamps: [[0, 13, 0.3, 1.8], [0, 1.6, 0.6, 1.8]] },
      maisonBasse: { file: 'village-confluence-maison-basse.glb', most: 1500, rubble: 0, tint: [1.18, 1.1, 0.86, 0.38], lamps: [[0, 1.7, 2.35, 1.3], [0, 2.8, 2.4, 0.8]] },
      maisonBasseClaire: { file: 'village-confluence-maison-basse.glb', most: 1500, rubble: 0, tint: [1.28, 1.17, 0.87, 0.68], lamps: [[0, 1.7, 2.35, 1.3], [0, 2.8, 2.4, 0.8]] },
      passage: { file: 'village-confluence-maison-passage.glb', most: 3000, rubble: 0, tint: [1.12, 1, 0.76, 0.05], lamps: [[0, 1.5, 0.8, 1.6], [0, 1.5, -0.8, 1.6], [0, 1.9, 1.75, 1.2], [0, 3.3, 1.75, 1]] },
      croupe: { file: 'village-confluence-maison-croupe.glb', most: 3000, rubble: 0, tint: [1.15, 1.02, 0.82, 0.05], lamps: [[0.4, 2.3, 4, 1.4], [2.6, 3.4, 4, 1.4], [-2.8, 2.2, 2.6, 1.4], [-4.9, 2.4, 0, 1.6]] },
      arche: { file: 'village-confluence-arche.glb', most: 2000, rubble: 0.3, tint: [1.12, 1, 0.8, 0.1], lamps: [[0, 1.2, 0.2, 2.2]] },
    },
  },
  durance: {
    palette: { earth: '#d8b98f', track: '#a88461', stone: ['#8c7f69', '#ebdfca'], tile: '#b17c50', shutter: '#36402b', door: '#6f471e', planks: '#6a4426', rock: ['#4d4438', '#ddd3c1'] },
    pieces: {
      auberge: { file: 'village-durance-auberge.glb', most: 3200, rubble: 0.7, tint: [1.02, 0.99, 0.92, 0.45], lamps: [[-5.9, 1, 2, 1.9], [-2.85, 1, 2, 2.1], [0.39, 1, 2, 2.1], [3.28, 1, 2, 1.9], [6.08, 1, 2, 1.9]] },
      tour: { file: 'village-durance-tour.glb', ledge: { at: [0, 13.28, 2.6], way: 0 }, most: 1400, rubble: 0, tint: [1.04, 1.01, 0.96, 0.4], lamps: [[0.3, 0.6, 3.2, 4], [-3.6, 0.6, -0.6, 4], [0, 14, 0.5, 1.6], [-1.6, 14, -0.8, 1.6]] },
      maison: { file: 'village-durance-maison.glb', most: 1000, rubble: 0.7, tint: [1.02, 0.99, 0.91, 0.4], lamps: [[-0.5, 0.9, 2, 1.6], [1.57, 1.1, 1.6, 1.4], [3.3, 1.2, 0.23, 1.2]] },
      troglodyte: { file: 'village-durance-troglodyte.glb', most: 800, rubble: 0.6, tint: [1.02, 0.99, 0.91, 0.35], lamps: [[-0.5, 0.9, 2.6, 1.6]] },
    },
  },
  montelimar: {
    palette: { earth: '#b3935f', track: '#8d6f50', stone: ['#b0916c', '#ecd6b2'], tile: '#a5593a', shutter: '#4d4a2c', door: '#4a3222', planks: '#6e4e37', rock: ['#8a6f4e', '#ecd9ba'], leaf: ['#423f25', '#a89d66'], grass: '#98804a', verge: '#ad8f58' },
    light: { earth: 0.7, glow: [0.16, 0.12, 0.09], moon: { pieces: [2, 2.3, 3.2], plants: [3.6, 3.9, 5], soil: [2.6, 2.6, 3.4] }, walls: 0.5, grey: 0.4, lamp: '#ff9636', woods: [0.8, 0.5, 0.32], reach: [420, 900] },
    pieces: {
      auberge: { file: 'village-montelimar-auberge.glb', most: 8000, rubble: 0.5, tint: [0.78, 0.68, 0.55, 0.3], lamps: [[-3.6, 1.6, 0.7, 3.4], [-0.5, 1.6, 0.7, 3.4], [3, 1.6, 0.7, 3.6], [5.4, 1.9, 3.3, 2], [7.2, 2, 3.3, 2], [-10.3, 1.9, 3.6, 2.1], [-11.4, 1.8, -0.6, 2.1]] },
      tour: { file: 'village-montelimar-tour.glb', ledge: { at: [0, 9.02, 1.66], way: 0 }, most: 4000, rubble: 0.4, tint: [0.78, 0.68, 0.55, 0.25], lamps: [[0, 9.8, 0.9, 2.2], [0.4, 9.4, 1.6, 1.8], [-0.9, 6, 1.1, 1.5], [-1.5, 3, -0.4, 1.5]] },
      maison: { file: 'village-montelimar-maison.glb', most: 2000, rubble: 0.5, tint: [0.86, 0.75, 0.6, 0.15], lamps: [[-2.3, 1.9, 2.7, 1.9], [1, 1.1, 2.7, 1.9], [3.1, 1.8, 0.4, 2]] },
      four: { file: 'village-montelimar-four.glb', most: 3000, rubble: 0.4, tint: [0.82, 0.73, 0.58, 0.15], lamps: [[0.9, 0.8, 2.1, 2.5], [-1.9, 1.2, 0.6, 2.6], [1.9, 3.5, -0.8, 1.5]] },
    },
  },
  zinc: {
    palette: { earth: '#bfa584', track: '#b0906c', stone: ['#b08f5e', '#dfc598'], tile: '#657482', shutter: '#344f69', door: '#4a5d74', planks: '#5c4632', rock: ['#5f5a54', '#8f8a84'] },
    light: { earth: 0.28, glow: [0.33, 0.25, 0.18], moon: { pieces: [1.1, 2, 3.7], plants: [2.5, 3.7, 5.6], soil: [4.9, 4.4, 5.4] }, walls: 0.28, grey: 0.6, lamp: '#ff9636', woods: [0.8, 0.52, 0.35] },
    pieces: {
      auberge: { file: 'village-zinc-auberge.glb', most: 8000, rubble: 0, ashlar: 1, tint: [1.8, 1.63, 1.36, 0.05], metal: [2.5, 2.25, 2.25, 0], lamps: [[-4.4, 1.2, 2.8, 1.8], [-2.1, 1.2, 3.3, 1.8], [-0.3, 1.2, 2.2, 2], [1.6, 1.2, 3.3, 1.8], [3.4, 1.2, 2.2, 2], [5, 1.2, 3, 1.8], [5.9, 1.2, 0.7, 1.8], [5.6, 1.2, -1.5, 1.8]] },
      tour: { file: 'village-zinc-tour.glb', ledge: { at: [0, 10.09, 1.65], way: 0 }, most: 6000, rubble: 0, ashlar: 1, tint: [2, 1.85, 1.55, 0], metal: [2.4, 2.8, 3.6, 0], lamps: [[0, 11.4, 1, 1.6], [-2, 11.4, -1, 1.6], [-1.4, 13.4, 1.1, 1.8], [0, 8.6, 1.6, 1.6], [-1.9, 8.6, -1, 1.6], [0, 5.4, 1.35, 1.7], [0, 0.8, 1.6, 1.7]] },
      maison: { file: 'village-zinc-maison.glb', most: 2000, rubble: 0, ashlar: 1, tint: [1.5, 1.32, 1.06, 0], metal: [2.1, 2.05, 2.1, 0], lamps: [[-2.9, 0.9, 0, 0.8], [2.9, 0.9, 0, 0.8]] },
      orangerie: { file: 'village-zinc-orangerie.glb', most: 5000, rubble: 0, ashlar: 1, tint: [2.35, 2.05, 1.6, 0], metal: [1.65, 1.65, 1.65, 0], lamps: [[-3, 1.9, 3.1, 2.1], [0, 1.9, 3.1, 2.1], [3, 1.9, 3.1, 2.1]] },
      pavillon: { file: 'village-zinc-pavillon.glb', most: 3000, rubble: 0, tint: [1.55, 1.42, 1.2, 0], metal: [1.8, 2, 2.4, 0], lamps: [[0, 0.5, 1.2, 1.2], [1.1, 0.5, -0.6, 1.2], [-1.1, 0.5, -0.6, 1.2], [0, 1.15, 1.2, 0.9]] },
    },
  },
  beffroi: {
    palette: { earth: '#b3a08f', track: '#8a7a68', stone: ['#998c78', '#e2d5bf'], tile: '#a0634a', shutter: '#39556a', door: '#335576', planks: '#5f5040', leaf: ['#55602e', '#c4cc6c'], grass: '#8a8440', verge: '#87823c' },
    light: { ...LIGHT, moon: { pieces: [3.2, 3.8, 5.6], plants: [2.2, 2.6, 3.6], soil: [2.6, 3, 4.6] }, walls: 0.55, grey: 0.35, lamp: '#ffa845', woods: [0.72, 0.64, 0.42], reach: [420, 1100] },
    pieces: {
      auberge: { file: 'village-beffroi-auberge.glb', most: 8000, rubble: 0, tint: [1.85, 1.85, 1.65, 0.08], metal: [2.8, 2.7, 2.4, 0.35], lamps: [[-6.1, 2.2, 3, 3], [-3.7, 2.2, 3, 3], [-1.2, 2.2, 3, 3], [1.2, 2.2, 3, 3], [3.7, 2.2, 3, 3], [6.1, 2.2, 3, 3], [8.3, 3.2, 4.6, 1.4], [0, 3, 6.6, 1.6]] },
      tour: { file: 'village-beffroi-tour.glb', ledge: { at: [0, 12.49, -2.45], way: 180 }, most: 4000, rubble: 0, tint: [1.75, 1.78, 1.6, 0.06], metal: [2.8, 2.6, 2.3, 0.35], lamps: [[0, 14.2, 1.3, 1.7], [1.3, 14.2, 0, 1.7], [0, 14.2, -1.3, 1.7], [-1.3, 14.2, 0, 1.7], [0, 10.2, 2.2, 1.4], [2.2, 10.2, 0, 1.4], [0, 10.2, -2.2, 1.4], [-2.2, 10.2, 0, 1.4]] },
      maison: { file: 'village-beffroi-maison.glb', most: 2000, rubble: 0, tint: [1.45, 1.38, 1.18, 0.06], metal: [1.9, 1.8, 1.55, 0.4], lamps: [[-1.8, 2.2, 2.5, 1.3], [1, 1.6, 2.2, 0.8]] },
      'maison-longue': { file: 'village-beffroi-maison-longue.glb', most: 2000, rubble: 0, tint: [1.45, 1.4, 1.2, 0.08], metal: [1.9, 1.8, 1.55, 0.4], lamps: [[1.2, 2.3, 3.5, 1.3], [-2, 2.3, 2.6, 1.3], [4.6, 2.3, 3.4, 1.1]] },
      // the same under tiles: its metal, the slates, turned to their orange
      'maison-tuiles': { file: 'village-beffroi-maison-longue.glb', most: 2000, rubble: 0, tint: [1.45, 1.4, 1.2, 0.08], metal: [7, 2.4, 1, 0.1], lamps: [[1.2, 2.3, 3.5, 1.3], [-2, 2.3, 2.6, 1.3], [4.6, 2.3, 3.4, 1.1]] },
      ecluse: { file: 'village-beffroi-ecluse.glb', most: 3000, rubble: 0, tint: [1.5, 1.5, 1.5, 0.1], metal: [1.5, 1.5, 1.5, 0.1], lamps: [[-2.4, 3.6, 1.6, 1.3], [2.1, 3.6, 1.5, 1.3]] },
    },
  },
  tuffeau: {
    palette: { earth: '#cdb494', track: '#b08f68', stone: ['#d8b78c', '#fbe6c8'], tile: '#4b4d55', shutter: '#af6e37', door: '#9a5d29', planks: '#6f4c30', leaf: ['#4a5530', '#a9ad5e'], grass: '#666c38', verge: '#968a2a', wheat: ['#f6fae0', '#cfae66'] },
    light: { earth: 0.8, glow: [0.3, 0.22, 0.16], moon: { pieces: [3.2, 4, 5.5], plants: [2, 1.9, 2.2], soil: [1.8, 1.9, 2.5] }, walls: 0.3, grey: 0.5, lamp: '#ffa040', woods: [1, 0.72, 0.74], wheat: [0.95, 0.74, 0.5] },
    pieces: {
      auberge: { file: 'village-tuffeau-auberge.glb', most: 8000, rubble: 0, tint: [1.12, 1.06, 1.0, 0], lamps: [[-0.62, 1.95, 1.7, 1.3], [0.62, 1.95, 1.7, 1.3], [-4.6, 0.4, 2.7, 1.8], [4.6, 0.4, 2.7, 1.8]] },
      tour: { file: 'village-tuffeau-tour.glb', ledge: { at: [1.4, 4.41, -0.1], way: 90 }, most: 6000, rubble: 0, tint: [1.22, 1.13, 1.04, 0], lamps: [[-1.6, 0.8, 2.5, 1.8], [3.4, 5.8, 0.9, 1.6]] },
      maison: { file: 'village-tuffeau-maison.glb', most: 4000, rubble: 0, tint: [1.22, 1.13, 1.04, 0], lamps: [[0.55, 1.75, 3.9, 1.3], [3.7, 1.75, -0.95, 1.2]] },
      dependance: { file: 'village-tuffeau-dependance.glb', most: 5000, rubble: 0, tint: [1.22, 1.13, 1.04, 0], lamps: [[-2.95, 1.5, 1.8, 1.2], [-1.2, 1.5, 1.8, 1.2], [1.6, 1.5, 1.8, 1.2], [3.4, 1.5, 1.8, 1.2]] },
      belvedere: { file: 'village-tuffeau-belvedere.glb', most: 5000, rubble: 0, tint: [1.28, 1.16, 1.0, 0], lamps: [[2.3, 5.8, 5.2, 1.4], [6, 5.8, 5.2, 1.4], [3.4, 0.4, 5.2, 2.2]] },
    },
  },
  comtat: {
    palette: { earth: '#c2ae8c', track: '#8f7a5a', stone: ['#b79a70', '#e6d0aa'], tile: '#a8704c', shutter: '#5d6a48', door: '#6b4a2f', planks: '#5a3f28', grass: '#786e4c' },
    light: { earth: 1, glow: [0.25, 0.23, 0.27], moon: { pieces: [2.4, 3.3, 5.5], plants: [2.3, 2.4, 3], soil: [1.9, 1.9, 2.4] }, walls: 0.5, grey: 0.4, lamp: '#ffa040', woods: [0.72, 0.5, 0.6], wheat: [0.85, 0.8, 0.9] },
    pieces: {
      auberge: { file: 'village-comtat-auberge.glb', most: 3000, rubble: 0, tint: [1.12, 1.02, 0.86, 0.05], lamps: [[-4.1, 1.2, 4, 2.2], [0, 1.2, 4.2, 2.2], [4.1, 1.2, 4, 2.2], [-2, 1.7, 5.5, 1.3], [2, 1.7, 5.5, 1.3], [-6, 0.4, 5.9, 1.8], [6.4, 0.5, 2, 2], [6.4, 0.5, -2.6, 2]] },
      tour: { file: 'village-comtat-tour.glb', ledge: { at: [0, 9.69, 0.05], way: 0 }, most: 1500, rubble: 0, tint: [0.92, 0.89, 0.86, 0.2], lamps: [[-0.95, 1.6, 1.6, 1.5], [0.95, 1.6, 1.6, 1.5], [0, 7.5, 1.5, 1.5], [1.5, 7.5, 0, 1.5], [-1.5, 7.5, 0, 1.5], [0, 7.5, -1.5, 1.5], [0, 9.7, 0, 1.6]] },
      'maison-basse': { file: 'village-comtat-maison-basse.glb', most: 900, rubble: 0, tint: [1.15, 1.02, 0.86, 0.05], lamps: [[1, 2, 2.2, 1.4], [-1.9, 1.4, 2.2, 1.2]] },
      'maison-pignon': { file: 'village-comtat-maison-pignon.glb', most: 700, rubble: 0, tint: [1.12, 1.04, 0.84, 0.2], lamps: [[0.2, 1.9, 2, 1.4], [-3, 1.8, 0.2, 1.2]] },
      'maison-haute': { file: 'village-comtat-maison-haute.glb', most: 800, rubble: 0, tint: [1.36, 1.27, 1.05, 0.25], lamps: [[-3.7, 1.9, 2.7, 1.5], [2.6, 1.9, 2.7, 1.5], [-1, 3.4, 2.7, 1.3], [-4.7, 1.9, 0.6, 1.4]] },
      'maison-rose': { file: 'village-comtat-maison-rose.glb', most: 1000, rubble: 0, tint: [1.26, 1.22, 1.08, 0.12], lamps: [[0, 2, 4.7, 1.7], [-3.9, 1.6, 0, 1.4], [3.9, 1.6, 0, 1.4]] },
      mur: { file: 'village-comtat-mur.glb', most: 460, joins: true, rubble: 0, tint: [0.92, 0.89, 0.86, 0.2], lamps: [] },
      tourelle: { file: 'village-comtat-tourelle.glb', most: 320, joins: true, rubble: 0, tint: [0.92, 0.89, 0.86, 0.2], lamps: [[-0.4, 0.5, 1.7, 2.4]] },
    },
  },
  alpes: {
    palette: { earth: '#cbb596', track: '#9a8468', stone: ['#6a6763', '#b8b3aa'], tile: '#6f6a66', shutter: '#7a5030', door: '#6f471e', planks: '#6a4426', rock: ['#55534f', '#a19f9b'], leaf: ['#434f22', '#9aa04a'], grass: '#74733a', verge: '#696c33', sheer: 2, rubble: 0.36 },
    light: { earth: 0.8, glow: [0.16, 0.18, 0.3], moon: { pieces: [2.6, 3.2, 5], plants: [2.2, 2.7, 3.8], soil: [2.4, 2.9, 4.4] }, walls: 0.55, grey: 0.4, lamp: '#ff9f3a', woods: [0.75, 0.62, 0.42], meadows: true, water: [0.18, 0.48, 0.66, 0.35], reach: [400, 1000] },
    pieces: {
      auberge: { file: 'village-alpes-auberge.glb', most: 8000, rubble: 0, tint: [1.2, 1.25, 1.24, 0.25], lamps: [[0, 1.4, 4.3, 2], [-2.1, 1.5, 4.3, 1.5], [2.15, 1.5, 4.3, 1.5], [-2, 3.7, 4.1, 1.5], [1.4, 3.7, 4.1, 1.5], [0, 6.2, 3.5, 0.9], [-4.8, 3.7, 1.5, 0.7], [-4.8, 3.7, -2.2, 0.9]] },
      tour: { file: 'village-alpes-tour.glb', ledge: { at: [1.9, 6.63, -0.55], way: 90 }, most: 6000, rubble: 0, tint: [1.3, 1.25, 1.18, 0.05], lamps: [[-1.5, 8.9, 0, 2.6], [-1.5, 8.9, 2.4, 1.6], [0.8, 8.9, 0, 1.6], [-1.5, 11.8, 0, 1.6], [-1.6, 1.4, 2.6, 2.4], [0.4, 1.2, 0, 2.4]] },
      hangar: { file: 'village-alpes-hangar.glb', most: 4000, rubble: 0, tint: [1.3, 1.28, 1.22, 0.05], lamps: [[-1.2, 2.9, 1.8, 2.4], [1, 2.9, 1.8, 2.4], [0, 1.4, 3.2, 1.8], [2.4, 2.6, -1.2, 1.5], [2.4, 2.6, -3.4, 1.5]] },
      chaletBas: { file: 'village-alpes-chalet-bas.glb', most: 3000, rubble: 0, tint: [1.15, 1.22, 1.22, 0.3], lamps: [[-1.3, 2.4, 2.4, 1.1], [1.3, 2.4, 2.4, 1.1], [-1.7, 0.6, 2.4, 1.1], [1.4, 0.6, 2.4, 1.1], [3.4, 2.4, 0, 1.1]] },
      chaletLong: { file: 'village-alpes-chalet-long.glb', most: 3000, rubble: 0, tint: [1.15, 1.22, 1.22, 0.3], lamps: [[-2.1, 3, 2.7, 1.2], [1.5, 3, 2.7, 1.2], [-2.2, 1.3, 2.7, 1.2], [1.7, 1.3, 2.7, 1.2], [4.3, 3, 0, 1.2]] },
    },
  },
  doubs: {
    palette: { earth: '#b9ab95', track: '#a08a68', stone: ['#857962', '#d2c3a4'], tile: '#885243', shutter: '#6a4426', door: '#5a3a22', planks: '#6a4426', rock: ['#3a3935', '#a8a498', 1.8], leaf: ['#364420', '#97a04c'], grass: '#6d6d36', verge: '#74733a', sheer: 1.8 },
    light: { ...LIGHT, moon: { pieces: [2.4, 3.6, 5.2], plants: [1.9, 3, 4.7], soil: [1.4, 2.2, 3.8] }, walls: 0.5, grey: 0.4, lamp: '#ff9f3a', woods: [0.45, 0.47, 0.29], meadows: true, water: [0.92, 0.95, 0.92, 0.1], reach: [900, 3000] },
    few: true,
    pieces: {
      auberge: { file: 'village-doubs-auberge.glb', most: 8000, rubble: 0, tint: [0.76, 0.7, 0.6, 0], lamps: [[-6.7, 2.3, 4.5, 1.6], [-2.6, 2.3, 4.5, 1.8], [1.8, 2.3, 4.5, 1.8], [5.4, 2.3, 4.5, 1.6]] },
      tour: { file: 'village-doubs-tour.glb', most: 6000, rubble: 0, tint: [0.78, 0.74, 0.7, 0], lamps: [[0, 12.2, 2.4, 2.2], [-2.4, 12.2, 0, 2.2], [2.4, 12.2, 0, 2.2], [0, 12.2, -2.4, 2.2], [-1.1, 2, 1.7, 2], [1.1, 2, 1.7, 2]] },
      pont: { file: 'village-doubs-pont.glb', most: 3000, rubble: 0, lamps: [[-2.6, 1.6, 0, 2.4], [2.6, 1.6, 0, 2.4], [0, 3, 0, 2.4]] },
      terrasse: { file: 'village-doubs-terrasse.glb', ledge: { at: [2.8, 4.2, 1.2], way: 90 }, most: 3000, rubble: 0, tint: [1.08, 1.05, 0.96, 0.15], lamps: [[0, 2.4, 0, 2.6], [-2, 2, 0, 3], [2, 2, 0, 3]] },
      maison: { file: 'village-doubs-maison.glb', most: 3000, rubble: 0, tint: [0.76, 0.7, 0.6, 0], lamps: [[-0.9, 1.7, 3.1, 1.4], [0.9, 1.7, 3.1, 1.4]] },
      maisonHaute: { file: 'village-doubs-maison-haute.glb', most: 3000, rubble: 0, tint: [0.76, 0.7, 0.6, 0], lamps: [[-2.8, 1.2, 3.9, 1.6], [0.8, 1.6, 3.9, 1.4]] },
    },
  },
  calanque: {
    few: true,
    palette: { earth: '#dcc6a4', track: '#cdb592', stone: ['#c4a57e', '#f7e2c4'], tile: '#d98a4e', shutter: '#1390dc', door: '#1390dc', planks: '#8a6240', rock: ['#a8917c', '#fbf4ea'], foot: '#85745a', leaf: ['#566028', '#c0c66a'], grass: '#8f8652', verge: '#9d925c', sheer: 1.5 },
    light: { earth: 0.9, glow: [0.17, 0.17, 0.26], moon: { pieces: [2.6, 3.2, 5], plants: [2, 2.6, 3.8], soil: [2.3, 2.2, 2.6] }, walls: 0.5, grey: 0.4, lamp: '#ffb552', rock: [0.52, 0.66, 0.78], shoal: [0.01, 0.42, 0.55], woods: [0.85, 0.75, 0.6], water: [0.03, 0.75, 3, 0.5], reach: [400, 1000] },
    pieces: {
      auberge: { file: 'village-calanque-auberge.glb', most: 8000, rubble: 0, tint: [1.4, 1.4, 1.48, 0.2], metal: [3, 3.4, 4.2, 0], lamps: [[-3.75, 1.7, 0.9, 2.6], [0, 1.7, 0.9, 2.6], [3.75, 1.7, 0.9, 2.6], [-1.85, 2.5, 3.85, 1.2], [1.85, 2.5, 3.85, 1.2], [-6, 2.6, 3.85, 1.2], [6, 2.6, 3.85, 1.2], [-6.7, 2.6, 1.2, 1.3]] },
      tour: { file: 'village-calanque-tour.glb', ledge: { at: [0, 13.3, 0.5], way: 0 }, most: 6000, rubble: 0, tint: [1.36, 1.36, 1.36, 0.1], lamps: [[0, 12, 1.3, 1.9], [1.3, 12, 0, 1.9], [0, 12, -1.3, 1.9], [-1.3, 12, 0, 1.9], [0, 10.4, 1.7, 1.9], [1.7, 10.4, 0, 1.9], [0, 2.3, 1.6, 1.8], [0, 7.5, 1.4, 1]] },
      distillerie: { file: 'village-calanque-distillerie.glb', most: 5000, rubble: 0, tint: [1.58, 1.58, 1.55, 0.1], lamps: [[-6.4, 1.9, 0.45, 1.5], [-3.2, 1.9, 0.5, 1.7], [-1.2, 1.8, 0.6, 1.9], [1.9, 1.9, 0.5, 1.8], [3.6, 1.8, 2.6, 1.7], [5.4, 1.9, 5.05, 1.5], [2.2, 1.6, 2.6, 1.4], [-4, 1.4, 1.9, 1.4]] },
      atelier: { file: 'village-calanque-atelier.glb', most: 3000, rubble: 0, tint: [1.6, 1.62, 1.42, 0.05], metal: [0.9, 1, 1.1, 0], lamps: [[-1.5, 2, 3.5, 1.6], [1.5, 2, 3.5, 1.6], [3.1, 2, 2.4, 1.6]] },
      maisonCarree: { file: 'village-calanque-maison-carree.glb', most: 3000, rubble: 0, tint: [1.2, 1.36, 1.42, 0.2], metal: [1, 1.15, 1.2, 0], lamps: [[-1.2, 2.2, 2.7, 1.5], [1.2, 2.2, 2.7, 1.5], [3.1, 2, 0.4, 1.5], [3.1, 3.4, 0, 1.2]] },
      maisonLongue: { file: 'village-calanque-maison-longue.glb', most: 3000, rubble: 0, tint: [1.2, 1.36, 1.42, 0.2], metal: [1, 1.15, 1.2, 0], lamps: [[-0.9, 2, 2.75, 1.5], [2.2, 2.4, 0.9, 1.5], [0.9, 2.6, 2.75, 1.2]] },
    },
  },
  occitanie: {
    palette: { earth: '#e6bd8a', track: '#cba47e', stone: ['#b48e66', '#dcbc90'], tile: '#a5663c', shutter: '#3f5a5c', door: '#5d4632', planks: '#6e543c', brick: '#d4946f', rock: ['#8f6e4c', '#f0d2a4'], foot: '#6f5a42', leaf: ['#4a5024', '#a9a656'], grass: '#a5813c', verge: '#a5813f', sheer: 0.4 },
    light: { earth: 1, glow: [0.17, 0.17, 0.26], moon: { pieces: [1.8, 3.2, 6.6], plants: [1.6, 2.6, 4.4], soil: [2.3, 2.1, 2.9] }, rock: [0.6, 0.62, 0.72], walls: 0.6, grey: 0.6, lamp: '#ff9f3a', woods: [0.95, 0.75, 0.5], water: [0.3, 0.62, 1, 0.5], tide: [1.4, 1.7, 3.6], shoal: [0.16, 0.19, 0.17], reach: [500, 1200] },
    pieces: {
      auberge: { file: 'village-occitanie-auberge.glb', most: 8000, rubble: 0, tint: [1.1, 1.3, 1.35, 0.05], lamps: [[-8, 2.5, 3.1, 2.4], [-4.8, 2.5, 3.1, 2.4], [-1.6, 2.5, 3.1, 2.4], [1.6, 2.5, 3.1, 2.4], [4.8, 2.5, 3.1, 2.4], [8, 2.5, 3.1, 2.4], [9.2, 2.5, 3.1, 1.8]] },
      tour: { file: 'village-occitanie-tour.glb', ledge: { at: [1.6, 19.95, -1.9], way: 135 }, most: 6000, rubble: 0, tint: [1.12, 1.18, 1.05, 0], lamps: [[0, 12.4, 4.4, 2.2], [3.3, 12.4, 2.4, 2.2], [-3.3, 12.4, 2.4, 2.2], [4.2, 12.4, -0.6, 2.2], [-4.2, 12.4, -0.6, 2.2], [0, 12.4, -4.6, 2.2], [0, 21, -0.4, 3.4], [0, 2, 5.2, 6]] },
      porte: { file: 'village-occitanie-porte.glb', most: 4000, rubble: 0, tint: [1.08, 1.02, 0.94, 0], lamps: [[0, 3.6, 0, 3.8], [0, 1.6, 1, 4.2], [-2.7, 7.3, -0.2, 1.6], [2.7, 7.3, -0.2, 1.6]] },
      'maison-longue': { file: 'village-occitanie-maison-longue.glb', most: 3000, rubble: 0, tint: [1.05, 1.15, 1.2, 0.05], lamps: [[1, 2, 3.5, 2], [-2.2, 1.4, 3.2, 1], [2.2, 1.4, 3.2, 1]] },
      maison: { file: 'village-occitanie-maison.glb', most: 3000, rubble: 0, tint: [1.08, 1.25, 1.3, 0.05], lamps: [] },
    },
  },
  volcan: {
    few: true,
    palette: { earth: '#7a6b56', track: '#4b4238', stone: ['#4a4643', '#8c857b'], tile: '#4a4a4c', shutter: '#8f4a23', door: '#8f4a23', planks: '#8f4a23', rock: ['#1b1a19', '#56534e', 1.8], leaf: ['#2c3a18', '#717a34'], grass: '#747d3a', verge: '#7b8a38', sheer: 3, bloom: ['#b98478', '#ecc4b6'], blocks: 0.46 },
    light: { ...LIGHT, moon: { pieces: [3.1, 3.8, 5], plants: [2.6, 2.9, 5], soil: [2.7, 3, 3.8] }, walls: 0.85, grey: 0.75, lamp: '#ff9f3a', reach: [400, 1000], woods: [0.78, 0.7, 0.48], meadows: true, water: [0.09, 0.2, 0.22, 0.15] },
    pieces: {
      auberge: { file: 'village-volcan-auberge.glb', most: 8000, rubble: 0, tint: [0.86, 0.9, 0.98, 0.6], lamps: [[-4, 2, 2.5, 2.2], [0, 2, 2.5, 2.2], [4, 2, 2.5, 2.2], [-4, 5.2, 4.2, 1.2], [0, 5.2, 4.2, 1.2], [4, 5.2, 4.2, 1.2]] },
      tour: { file: 'village-volcan-tour.glb', ledge: { at: [-0.1, 10.75, -0.1], way: 0 }, most: 5000, rubble: 0, tint: [0.78, 0.82, 0.9, 0.6], lamps: [[0, 11.5, -0.4, 2.4], [0, 1.2, 1.2, 1.8]] },
      maison: { file: 'village-volcan-maison.glb', most: 3500, rubble: 0, tint: [0.86, 0.88, 0.94, 0.35], lamps: [[0, 1.7, 3, 1.8]] },
      maisonBasse: { file: 'village-volcan-maison-basse.glb', most: 2500, rubble: 0, tint: [0.88, 0.88, 0.9, 0.2], lamps: [[0, 1.4, 3, 1.8]] },
      maisonBasseGrise: { file: 'village-volcan-maison-basse.glb', most: 2500, rubble: 0, tint: [0.72, 0.76, 0.84, 0.4], lamps: [[0, 1.4, 3, 1.8]] },
      enclos: { file: 'village-volcan-enclos.glb', most: 4000, rubble: 0, tint: [0.82, 0.86, 0.92, 0.5], lamps: [[0, 1, 0, 4]] },
    },
  },
  vosges: {
    palette: { earth: '#8a6448', track: '#ac8e6e', stone: ['#80564a', '#ceaa96'], tile: '#a65a35', shutter: '#6a4028', door: '#5f3c24', planks: '#854e2d', rock: ['#5a4840', '#a68c7e'], leaf: ['#3c491c', '#a6a644'], grass: '#6f7a36', verge: '#6c7a34', sheer: 6, setts: ['#80594a', '#c09a80'] },
    light: { ...LIGHT, moon: { pieces: [1.6, 3.3, 6.2], plants: [1.9, 2.5, 4], soil: [3, 4, 6] }, walls: 0.75, grey: 0.5, embers: 0.12, lamp: '#ff9436', woods: [1.06, 0.76, 0.47], reach: [700, 1800] },
    few: true,
    pieces: {
      auberge: { file: 'village-vosges-auberge.glb', most: 8000, rubble: 0, lamps: [[-7.2, 4.2, 3.8, 2.4], [-2.4, 4.2, 3.8, 2.4], [2.4, 4.2, 3.8, 2.4], [7.2, 4.2, 3.8, 2.4], [-6.4, 1.9, 3.8, 1.7], [-2.2, 1.9, 3.8, 1.7], [1.4, 1.7, 3.8, 1.7], [5.4, 1.9, 3.8, 1.7]] },
      manoir: { file: 'village-vosges-manoir.glb', most: 5000, rubble: 0, lamps: [[-2.6, 4.7, 4.8, 1.9], [0.4, 4.7, 4.8, 1.9], [3.2, 4.7, 4.6, 1.8], [4, 4.6, 0, 1.6], [0, 1.6, 4.9, 1.6]] },
      maisonHaute: { file: 'village-vosges-maison-haute.glb', most: 4000, rubble: 0, lamps: [[-1.8, 4.5, 3.2, 1], [1.3, 4.5, 3.2, 1], [-3.8, 4.5, 0, 1.4], [0, 1.4, 3.4, 1.6]] },
      maison: { file: 'village-vosges-maison.glb', most: 4000, rubble: 0, lamps: [[-1.4, 3.4, 4, 1], [1, 3.4, 4, 1], [0, 1.2, 4, 1.5]] },
      tour: { file: 'village-vosges-tour.glb', ledge: { at: [2.2, 6.83, 0], way: 90, rise: 0.6 }, most: 6000, rubble: 0, lamps: [[0, 8.8, 2, 1.3], [-2.1, 8.8, 0, 1.2], [2.1, 8.8, 0, 1.2], [-0.4, 1.4, 2.6, 1.8]] },
      cave: { file: 'village-vosges-cave.glb', most: 1700, joins: true, rubble: 0, lamps: [[0, 1.9, 1.4, 1.8], [0, 0.6, 3, 2]] },
    },
  },
  // Four whole villages (referentiel/villages/), still without a halt of their own; until then, like Corse, which has no plan yet, their buildings alone serve their regions (build/kits.ts). shortcut: the light of Valensole, until OshOEz has seen them.
  craie: {
    palette: { earth: '#b29465', track: '#8d7a54', stone: ['#857867', '#f5e4d3'], tile: '#98714b', shutter: '#675344', door: '#675344', planks: '#5a4c43', rock: ['#8d8a7c', '#f4efe2'], leaf: ['#37481c', '#94a04a'], grass: '#7b7436' },
    pieces: {
      auberge: { file: 'village-craie-auberge.glb', most: 8000, rubble: 0, lamps: [[0.4, 1.3, 3, 1.8], [-3, 1.6, 3, 1.5]] },
      tour: { file: 'village-craie-tour.glb', ledge: { at: [0, 12.28, 0], way: 90 }, most: 5000, rubble: 0, lamps: [[0, 12.9, 0, 2.4], [0, 1, 2.2, 1.4]] },
      chaumiere: { file: 'village-craie-chaumiere.glb', most: 4000, rubble: 0, lamps: [[1, 1.2, 2.8, 1.7], [-2.5, 1.4, 2.6, 1.4]] },
      maison: { file: 'village-craie-maison.glb', most: 4000, rubble: 0, lamps: [[-0.2, 1.2, 3, 1.7], [2.4, 1.5, 2.9, 1.4]] },
      pressoir: { file: 'village-craie-pressoir.glb', most: 5000, rubble: 0, lamps: [[0, 1.8, 1, 2.6], [-5, 1.2, 2.6, 1.5]] },
    },
  },
  granit: {
    palette: { earth: '#83726a', track: '#645249', stone: ['#57504b', '#b5a695'], tile: '#494c59', shutter: '#434c61', door: '#434c61', planks: '#5a4c43', rock: ['#3f3a36', '#a39a8e'], leaf: ['#36431f', '#8b9348'], grass: '#6f6a3a', verge: '#8f8446', bloom: ['#5c3452', '#a0688f'] },
    light: { earth: 0.9, glow: [0.5, 0.33, 0.17], moon: { pieces: [2.9, 3, 3.9], plants: [2.2, 2.2, 3], soil: [2.2, 2.1, 2.7] }, walls: 0.55, grey: 0.35, lamp: '#ff9f3a', woods: [0.86, 0.72, 0.62], water: [0.25, 0.75, 0.66, 0.6] },
    pieces: {
      auberge: { file: 'village-granit-auberge.glb', most: 8000, rubble: 0, tint: [1.08, 1.05, 1.02, 0.15], metal: [1.25, 1.2, 1.08, 0.45], lamps: [[0, 1.2, 3.1, 1.8], [-3, 1.5, 3, 1.5]] },
      tour: { file: 'village-granit-tour.glb', ledge: { at: [-2.65, 9.37, 1.68], way: 0 }, most: 6000, rubble: 0, tint: [1.08, 1.05, 1.02, 0.15], metal: [1.25, 1.2, 1.08, 0.45], lamps: [[-2.65, 10.6, -0.7, 2.6], [-3, 1.2, 2.4, 1.8]] },
      longere: { file: 'village-granit-longere.glb', most: 4000, rubble: 0, tint: [1.08, 1.05, 1.02, 0.15], metal: [1.25, 1.2, 1.08, 0.45], lamps: [[-7, 1.2, 2.8, 1.6], [-3, 1.2, 2.8, 1.6], [2, 1.2, 2.8, 1.6]] },
      maison: { file: 'village-granit-maison.glb', most: 3000, rubble: 0, tint: [1.08, 1.05, 1.02, 0.15], metal: [1.25, 1.2, 1.08, 0.45], lamps: [[0, 1.2, 2.2, 1.7], [1.8, 1.5, 2.2, 1.3]] },
      'maison-pignon': { file: 'village-granit-maison-pignon.glb', most: 3000, rubble: 0, tint: [1.08, 1.05, 1.02, 0.15], metal: [2.1, 1.95, 1.65, 1], lamps: [[0, 1.2, 3, 1.7], [2.2, 1.5, 2.9, 1.4]] },
      digue: { file: 'village-granit-digue.glb', most: 1500, rubble: 0, tint: [1.08, 1.05, 1.02, 0.15], metal: [1.25, 1.2, 1.08, 0.45], lamps: [] },
    },
  },
  bocage: {
    few: true,
    palette: { earth: '#c5ae94', track: '#b09a7c', stone: ['#a8936c', '#f0dcb4'], tile: '#484e58', shutter: '#707376', door: '#707376', planks: '#6a5a48', leaf: ['#33501c', '#93b04a'], grass: '#6c7f30' },
    light: { earth: 1, glow: [0.52, 0.35, 0.18], moon: { pieces: [2.8, 3, 4.2], plants: [2.2, 2.6, 3.2], soil: [2.4, 2.3, 2.8] }, walls: 0.5, grey: 0.35, lamp: '#ff9f3a', woods: [0.9, 0.82, 0.6], water: [0.4, 0.5, 0.42, 0.05] },
    pieces: {
      auberge: { file: 'village-bocage-auberge.glb', most: 8000, rubble: 0, tint: [1.02, 0.97, 0.84, 0], metal: [1, 1, 1, 0], lamps: [[-1.6, 1.6, 4.5, 2.6], [1.6, 1.6, 4.5, 2.6]] },
      tour: { file: 'village-bocage-tour.glb', ledge: { at: [1, 8.86, 3], way: 0 }, most: 5000, rubble: 0, tint: [1.02, 0.97, 0.84, 0], metal: [1, 1, 1, 0], lamps: [[1, 10, 2.2, 2.2], [0, 1.2, 2.4, 1.5]] },
      maison: { file: 'village-bocage-maison.glb', most: 4000, rubble: 0, tint: [1.02, 0.97, 0.84, 0], metal: [1, 1, 1, 0], lamps: [[0, 1.2, 2.9, 1.7], [2.2, 1.5, 2.8, 1.4]] },
      'maison-longue': { file: 'village-bocage-maison-longue.glb', most: 4000, rubble: 0, tint: [1.02, 0.97, 0.84, 0], metal: [1, 1, 1, 0], lamps: [[-0.3, 1.2, 2.9, 1.7], [2.4, 1.5, 2.8, 1.4]] },
      'maison-angle': { file: 'village-bocage-maison-angle.glb', most: 4000, rubble: 0, tint: [1.02, 0.97, 0.84, 0], metal: [1, 1, 1, 0], lamps: [[3.2, 1.2, 1.6, 1.8], [-2, 1.5, 4, 1.6]] },
      pont: { file: 'village-bocage-pont.glb', most: 3000, rubble: 0, tint: [1.02, 0.97, 0.84, 0], metal: [1, 1, 1, 0], lamps: [[0, 0.9, 0, 2.6], [-4.5, 0.9, 0, 2], [4.5, 0.9, 0, 2]] },
    },
  },
  estuaire: {
    palette: { earth: '#e5caae', track: '#d8bc98', stone: ['#b49371', '#f4d6af'], tile: '#c58352', shutter: '#5c1712', door: '#a03d27', planks: '#6a4426', leaf: ['#36481e', '#94a050'], grass: '#8b8a48' },
    light: { earth: 1, glow: [0.52, 0.34, 0.17], moon: { pieces: [2.9, 3, 3.8], plants: [2.2, 2.4, 3], soil: [2.6, 2.4, 2.8] }, walls: 0.5, grey: 0.35, lamp: '#ff9f3a', woods: [0.86, 0.76, 0.56], water: [0.7, 1.35, 1.05, 0.04] },
    pieces: {
      auberge: { file: 'village-estuaire-auberge.glb', most: 8000, rubble: 0, tint: [1.2, 1.18, 1.12, 0], lamps: [[-2.4, 1.6, 2.6, 2.6], [2.4, 1.6, 2.6, 2.6]] },
      tour: { file: 'village-estuaire-tour.glb', ledge: { at: [0, 11.02, 1.35], way: 0 }, most: 5000, rubble: 0, tint: [1.2, 1.18, 1.12, 0], lamps: [[0, 12.3, -0.9, 2.6], [0, 1.2, 2.6, 1.6]] },
      maison: { file: 'village-estuaire-maison.glb', most: 4000, rubble: 0, lamps: [[0.8, 1.2, 2.6, 1.7], [-1.6, 1.5, 2.5, 1.4]] },
      'maison-haute': { file: 'village-estuaire-maison-haute.glb', most: 4000, rubble: 0, lamps: [[0, 1.2, 3, 1.7], [2, 4, 2.9, 1.4]] },
      'maison-longue': { file: 'village-estuaire-maison-longue.glb', most: 4000, rubble: 0, lamps: [[-0.65, 1.2, 4, 1.6], [1.9, 1.2, 4, 1.6]] },
    },
  },
  corse: {
    palette: { earth: '#cdaa84', track: '#a5835e', stone: ['#63574d', '#d1b497'], tile: '#c57d53', shutter: '#5c4d3c', door: '#5c4d3c', planks: '#5c4d3c' },
    pieces: {
      auberge: { file: 'village-corse-auberge.glb', most: 8000, rubble: 0, lamps: [[-6, 1.5, 6.9, 2], [0, 1.5, 6.9, 2], [6, 1.5, 6.9, 2]] },
      tour: { file: 'village-corse-tour.glb', ledge: { at: [2.75, 9.85, -0.35], way: 90 }, most: 6000, rubble: 0, lamps: [[-1.4, 1.2, 1.5, 2.2], [0, 11, 0, 2.4]] },
      'maison-tuiles': { file: 'village-corse-maison-tuiles.glb', most: 4000, rubble: 0, lamps: [[0.8, 1.2, 4.8, 1.7], [-2, 1.5, 4.6, 1.4]] },
      'maison-lauzes': { file: 'village-corse-maison-lauzes.glb', most: 3500, rubble: 0, lamps: [[-0.3, 1.2, 2.8, 1.7], [2.4, 1.5, 2.8, 1.4]] },
      sechoir: { file: 'village-corse-sechoir.glb', most: 5000, rubble: 0, lamps: [[0, 1.2, 0, 3]] },
    },
  },
};
/** The names of these pieces, those that differ by their tint alone together: one draw call for all. */
export const sharing = (pieces: readonly { name: string }[], { pieces: cards }: Style): string[][] => Object.values(Object.groupBy(new Set(pieces.map(({ name }) => name)), name => JSON.stringify({ ...cards[name], tint: null }))) as string[][];
