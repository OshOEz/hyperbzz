// How the buildings of each region of France look: the walls, the covers and the slopes. Never in a tile: it says what stands there and where. Choix de l'agent, all of it.
import { hash } from './ground.ts';

/** What a wall is made of, and what covers a roof: the numbers that scene/facades.ts reads. */
export const WALL = { render: 0, brick: 1, ashlar: 2, rubble: 3, timber: 4, chalet: 5, cladding: 6, modern: 7 } as const;
export const COVER = { canal: 0, tile: 1, slate: 2, zinc: 3, stone: 4, terrace: 5, metal: 6, glass: 7 } as const;
/** Shutters: none, blue, grey or sage as in the south, dark red, green or brown, white or pale. */
export const SHUTTERS = { none: 0, south: 1, dark: 2, pale: 3 } as const;
/** `of`: how often, against the others of the list. `dye`: its colours. */
type Sort<T> = { is: T; of: number; dye: string[] };
export type Region = {
  /** Lambert-93 kilometres of a few of its towns: a building is of the region of the nearest one. */
  at: [x: number, y: number][];
  walls: Sort<keyof typeof WALL>[]; roofs: Sort<keyof typeof COVER>[]; shutters: Partial<Record<keyof typeof SHUTTERS, number>>;
  /** Slope of its houses, the least and the most; the share of its roofs that are hipped; metres that they pass the walls by; metres of wall for each opening. */
  pitch: [number, number]; hips: number; eaves: number; bay: number;
  /** The share of its buildings of 12 m and more under a mansard of its slate or its zinc. */
  mansard?: number;
};
const OCHRE = ['#e6cc9f', '#ecd9b2', '#dcb487', '#e3c196', '#f0e3c6', '#e0ae8d', '#e8d6b4', '#d9c08a'], PALE = ['#e6ddca', '#d9cfba', '#ddd3c3', '#cfc4b0'], LIMESTONE = ['#d5c6a5', '#c9b893', '#ddd0b3', '#bfae8c'], WHITE = ['#e9e5dc', '#dfdad0', '#e6dfd2'];
const CANAL = ['#c08a66', '#cda183', '#a8694b', '#b5795a', '#d0ab85', '#99604a', '#bd8f72', '#b98a5f'], RUST = ['#8f5743', '#9a6048', '#7f5142', '#a56a50'], RED = ['#a85d45', '#b2694c', '#9c5340', '#a3705a'], SLATE = ['#656a70', '#5d6268', '#6d7075', '#71706d'], ZINC = ['#8b9196', '#979c9f', '#7f868c'];
export const REGIONS: Record<string, Region> = {
  provence: { at: [[846, 6317], [893, 6247], [937, 6310], [901, 6291], [938, 6229], [985, 6275], [838, 6385], [809, 6304], [930, 6345]], walls: [{ is: 'render', of: 7, dye: OCHRE }, { is: 'rubble', of: 3, dye: ['#cbb48c', '#d6c29c', '#bfa57d'] }], roofs: [{ is: 'canal', of: 1, dye: CANAL }], shutters: { south: 7, pale: 1, dark: 1, none: 1 }, pitch: [0.26, 0.32], hips: 0.12, eaves: 0.35, bay: 3.7 },
  riviera: { at: [[1044, 6298], [1025, 6282]], walls: [{ is: 'render', of: 1, dye: ['#e0a878', '#e6c08a', '#d98f72', '#ecd5a6', '#e8dcc4'] }], roofs: [{ is: 'canal', of: 1, dye: CANAL }], shutters: { dark: 3, south: 4 }, pitch: [0.26, 0.32], hips: 0.35, eaves: 0.4, bay: 3.2 },
  languedoc: { at: [[770, 6280], [701, 6231], [692, 6178], [647, 6235], [721, 6250]], walls: [{ is: 'render', of: 5, dye: ['#dcc7a4', '#e3d3b6', '#cdb08a', '#d8b39a'] }, { is: 'rubble', of: 4, dye: ['#bda98a', '#a99678', '#cbb999'] }], roofs: [{ is: 'canal', of: 1, dye: ['#b87a58', '#c08563', '#a86b4e', '#c4916f'] }], shutters: { dark: 3, south: 4, pale: 1, none: 2 }, pitch: [0.26, 0.32], hips: 0.1, eaves: 0.3, bay: 3.6 },
  toulousain: { at: [[574, 6279], [567, 6325], [612, 6260]], walls: [{ is: 'brick', of: 6, dye: ['#bd7f66', '#b4745d', '#c48d74', '#a96a55'] }, { is: 'render', of: 4, dye: ['#e0cfb2', '#d8b9a0', '#e6dcc8'] }], roofs: [{ is: 'canal', of: 1, dye: CANAL }], shutters: { south: 5, pale: 2, none: 2 }, pitch: [0.28, 0.32], hips: 0.35, eaves: 0.45, bay: 3.5 },
  aquitaine: { at: [[417, 6422], [509, 6345], [460, 6390], [380, 6570], [480, 6510]], walls: [{ is: 'ashlar', of: 6, dye: LIMESTONE }, { is: 'render', of: 4, dye: PALE }], roofs: [{ is: 'canal', of: 8, dye: CANAL }, { is: 'slate', of: 1, dye: SLATE }], shutters: { pale: 5, dark: 2, south: 2, none: 1 }, pitch: [0.28, 0.36], hips: 0.2, eaves: 0.35, bay: 3.6, mansard: 0.15 },
  limousin: { at: [[565, 6527], [630, 6530], [600, 6460]], walls: [{ is: 'rubble', of: 6, dye: ['#a39a8c', '#8f877c', '#b3a794'] }, { is: 'render', of: 4, dye: PALE }], roofs: [{ is: 'slate', of: 5, dye: SLATE }, { is: 'tile', of: 5, dye: RUST }], shutters: { pale: 3, dark: 4, none: 2 }, pitch: [0.55, 0.8], hips: 0.5, eaves: 0.3, bay: 3.8 },
  auvergne: { at: [[707, 6520], [771, 6438], [670, 6430]], walls: [{ is: 'rubble', of: 5, dye: ['#6f6a66', '#7f7973', '#8d857b', '#625f5d'] }, { is: 'render', of: 5, dye: ['#cfc2ab', '#bdb2a0', '#d9cdb6', '#c9ab8c'] }], roofs: [{ is: 'canal', of: 4, dye: ['#a8654c', '#b07257', '#955944'] }, { is: 'slate', of: 3, dye: SLATE }, { is: 'stone', of: 2, dye: ['#77736d', '#6b6863'] }], shutters: { dark: 5, pale: 2, none: 3 }, pitch: [0.4, 0.7], hips: 0.25, eaves: 0.35, bay: 3.7 },
  lyonnais: { at: [[842, 6519], [840, 6580], [808, 6483], [850, 6428], [846, 6492], [880, 6530]], walls: [{ is: 'render', of: 7, dye: ['#d9bd92', '#cfae84', '#dccdb2', '#c9b59a', '#d6a488', '#e2d6c0'] }, { is: 'rubble', of: 3, dye: ['#c2a878', '#b79c6c', '#a9977c'] }], roofs: [{ is: 'canal', of: 5, dye: ['#a9694f', '#b3785b', '#9a5f49', '#a87a63'] }, { is: 'tile', of: 4, dye: RUST }], shutters: { pale: 3, dark: 3, south: 2, none: 2 }, pitch: [0.32, 0.5], hips: 0.4, eaves: 0.5, bay: 3.3, mansard: 0.1 },
  bourgogne: { at: [[854, 6693], [742, 6744], [842, 6632], [800, 6650], [726, 6605]], walls: [{ is: 'rubble', of: 5, dye: LIMESTONE }, { is: 'render', of: 5, dye: ['#dccfb4', '#d1bf9f', '#e2d9c6'] }], roofs: [{ is: 'tile', of: 7, dye: ['#7d5140', '#8b5a45', '#6f4a3d', '#936650'] }, { is: 'slate', of: 2, dye: SLATE }], shutters: { pale: 4, dark: 2, south: 2, none: 2 }, pitch: [0.7, 0.95], hips: 0.35, eaves: 0.25, bay: 3.6, mansard: 0.2 },
  comte: { at: [[928, 6686], [960, 6720], [900, 6640], [985, 6735]], walls: [{ is: 'render', of: 6, dye: PALE }, { is: 'ashlar', of: 4, dye: ['#b9b3a2', '#a8a698', '#c5baa2'] }], roofs: [{ is: 'tile', of: 1, dye: ['#85523f', '#935d47', '#774a3b', '#9c6a53'] }], shutters: { dark: 4, pale: 4, none: 1 }, pitch: [0.65, 0.85], hips: 0.6, eaves: 0.45, bay: 3.5 },
  alsace: { at: [[1050, 6841], [1022, 6786], [1025, 6747], [1036, 6815]], walls: [{ is: 'timber', of: 5, dye: ['#e9dfca', '#d9a877', '#c98d7c', '#e3c58e', '#b9c3c4', '#d8b7a4'] }, { is: 'render', of: 5, dye: ['#e6d9be', '#d9b08a', '#cf9c8a', '#e9e2d2', '#dcc58f'] }], roofs: [{ is: 'tile', of: 1, dye: ['#8a4c3a', '#985642', '#7c4536', '#a0654d'] }], shutters: { dark: 6, pale: 2, none: 1 }, pitch: [0.95, 1.2], hips: 0.12, eaves: 0.5, bay: 3.1 },
  lorraine: { at: [[934, 6848], [931, 6895], [960, 6790], [880, 6840]], walls: [{ is: 'render', of: 7, dye: ['#dbcaa6', '#d0bb97', '#e3d8c0', '#cdb59e'] }, { is: 'ashlar', of: 3, dye: ['#d6c191', '#c9b384', '#c29c83'] }], roofs: [{ is: 'tile', of: 6, dye: RED }, { is: 'slate', of: 2, dye: SLATE }], shutters: { pale: 4, dark: 3, none: 2 }, pitch: [0.45, 0.65], hips: 0.15, eaves: 0.3, bay: 3.4, mansard: 0.25 },
  champagne: { at: [[775, 6907], [780, 6796], [800, 6860], [830, 6960]], walls: [{ is: 'brick', of: 4, dye: ['#a8664f', '#b5765c', '#9a5c48'] }, { is: 'render', of: 4, dye: PALE }, { is: 'timber', of: 2, dye: ['#e0d2b6', '#d8c19c', '#e6dcc8'] }], roofs: [{ is: 'tile', of: 5, dye: RUST }, { is: 'slate', of: 4, dye: SLATE }], shutters: { pale: 6, dark: 1, none: 3 }, pitch: [0.65, 0.9], hips: 0.2, eaves: 0.25, bay: 3.3, mansard: 0.25 },
  nord: { at: [[704, 7060], [650, 6977], [684, 7021], [615, 7060], [720, 6980], [750, 7030]], walls: [{ is: 'brick', of: 8, dye: ['#a8654f', '#b37158', '#99594a', '#bb8069', '#ab7a63'] }, { is: 'render', of: 2, dye: ['#e5dfd2', '#d5cbb9', '#cdbda4'] }], roofs: [{ is: 'tile', of: 6, dye: ['#9a5440', '#a8634c', '#87493a', '#7a5348'] }, { is: 'slate', of: 4, dye: SLATE }], shutters: { none: 6, pale: 3, dark: 1 }, pitch: [0.8, 1.05], hips: 0.08, eaves: 0.2, bay: 2.9, mansard: 0.25 },
  normandie: { at: [[561, 6929], [494, 6938], [454, 6903], [500, 6860], [590, 6880]], walls: [{ is: 'brick', of: 4, dye: ['#a5634d', '#b27860', '#97604e'] }, { is: 'timber', of: 3, dye: ['#e4dac4', '#dccdb0', '#d4bf9c'] }, { is: 'ashlar', of: 3, dye: LIMESTONE }], roofs: [{ is: 'slate', of: 7, dye: SLATE }, { is: 'tile', of: 3, dye: ['#7d5142', '#8a5c4a'] }], shutters: { none: 4, pale: 4, dark: 2 }, pitch: [0.85, 1.1], hips: 0.3, eaves: 0.25, bay: 3.2, mansard: 0.2 },
  paris: { at: [[652, 6862], [635, 6856], [660, 6845], [645, 6885], [678, 6868]], walls: [{ is: 'ashlar', of: 5, dye: ['#dcd2bb', '#d2c6ac', '#e2dac6', '#cbbda2'] }, { is: 'render', of: 4, dye: PALE }, { is: 'rubble', of: 2, dye: ['#b99a72', '#a98a66', '#c2a883'] }], roofs: [{ is: 'tile', of: 6, dye: RUST }, { is: 'zinc', of: 4, dye: ZINC }, { is: 'slate', of: 2, dye: SLATE }], shutters: { pale: 5, none: 4 }, pitch: [0.55, 0.85], hips: 0.3, eaves: 0.3, bay: 2.9, mansard: 0.85 },
  loire: { at: [[525, 6701], [618, 6755], [432, 6713], [490, 6771], [654, 6665], [497, 6613]], walls: [{ is: 'ashlar', of: 6, dye: ['#e6dcc3', '#ddd1b4', '#ece4d0'] }, { is: 'render', of: 4, dye: PALE }], roofs: [{ is: 'slate', of: 8, dye: SLATE }, { is: 'tile', of: 2, dye: ['#80543f', '#8f6249'] }], shutters: { pale: 6, south: 2, none: 2 }, pitch: [0.85, 1.1], hips: 0.3, eaves: 0.2, bay: 3.4, mansard: 0.3 },
  bretagne: { at: [[146, 6835], [352, 6789], [355, 6690], [230, 6800], [270, 6750], [300, 6840]], walls: [{ is: 'render', of: 6, dye: WHITE }, { is: 'rubble', of: 5, dye: ['#9c978d', '#8b867e', '#a89c88'] }], roofs: [{ is: 'slate', of: 1, dye: SLATE }], shutters: { none: 5, south: 3, pale: 3 }, pitch: [0.9, 1.15], hips: 0.08, eaves: 0.2, bay: 3.5, mansard: 0.2 },
  alpes: { at: [[914, 6458], [942, 6538], [928, 6501], [944, 6388], [975, 6440], [985, 6520]], walls: [{ is: 'chalet', of: 5, dye: ['#ded4c0', '#cfc3ac', '#e6dfd0'] }, { is: 'render', of: 5, dye: ['#dccdb0', '#d3bfa0', '#e5dccb', '#cdb399'] }], roofs: [{ is: 'tile', of: 5, dye: ['#7c5244', '#8a5b4a', '#6d4c42'] }, { is: 'slate', of: 3, dye: SLATE }, { is: 'metal', of: 2, dye: ['#8d8a86', '#7c6a60'] }], shutters: { dark: 6, pale: 2, none: 1 }, pitch: [0.6, 0.85], hips: 0.35, eaves: 0.9, bay: 3.4 },
};

const ANCHORS = Object.entries(REGIONS).flatMap(([name, { at }]) => at.map(([x, y]) => ({ name, x: x * 1000, y: y * 1000 })));
const BLEND = 45_000; // metres: how far a building may take after another place, seldom so far: two regions melt into each other
/** The region of a building, from its Lambert-93 metres: that of the nearest town, seen from a little aside. */
export function regionAt(x: number, y: number): Region {
  const k = Math.round(x / 2), l = Math.round(y / 2), turn = hash(k, l) * 2 * Math.PI, aside = BLEND * hash(l, k) ** 3, px = x + aside * Math.cos(turn), py = y + aside * Math.sin(turn);
  let best = ANCHORS[0], near = Infinity;
  for (const anchor of ANCHORS) { const d = (anchor.x - px) ** 2 + (anchor.y - py) ** 2; if (d < near) { near = d; best = anchor; } }
  return REGIONS[best.name];
}
/** One of a list, by how often each comes. `roll`: 0 to 1. */
export function drawn<T>(list: [T, number][], roll: number): T {
  let left = roll * list.reduce((sum, [, of]) => sum + of, 0);
  for (const [one, of] of list) if ((left -= of) < 0) return one;
  return list[list.length - 1][0];
}
