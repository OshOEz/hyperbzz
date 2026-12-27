// Buildings from their footprint and height. The tile gives no roof shape and no opening: both are chosen here.
import { Color } from 'three';
import { area, clip, lengthOf, mulberry32, put, triangles, type Cover, type Ground, type Local, type P, type Sheet } from './ground.ts';

type Style = { walls: string[]; roof: string[]; pitch: number; windows?: boolean };
const WALLS = ['#ead2a4', '#f0dcb8', '#e2bf8e', '#e8c9a0', '#efe2c8', '#d9b48a'], TILES = ['#d9703c', '#cf6436', '#e0824c', '#c85c34', '#d67a4a'];
const STYLES: [RegExp, Style][] = [ // first match on the kind given by BD TOPO, "nature/usage"
  [/^Serre/, { walls: ['#cfe6e2'], roof: ['#d8efec'], pitch: 0.25 }],
  [/^Silo/, { walls: ['#c9cdd2'], roof: ['#b4bac2'], pitch: 0.2 }],
  [/^Industriel/, { walls: ['#d9cdb8', '#cfc6b6'], roof: ['#b9b2a8', '#c9a68a'], pitch: 0.1 }],
  [/Annexe$/, { walls: WALLS, roof: TILES, pitch: 0.3 }],
  [/./, { walls: WALLS, roof: TILES, pitch: 0.32, windows: true }],
];
const UNKNOWN_HEIGHT = 3; // metres: the tile writes 0 when BD TOPO has no height

/** Unit vector along the narrowest strip that holds the ring: the way the ridge of the roof runs. */
function longAxis(ring: P[]): P {
  let best = [1, 0], width = Infinity;
  ring.forEach(([x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length], l = Math.hypot(a - x, b - z);
    if (l < 1) return;
    const ux = (a - x) / l, uz = (b - z) / l, side = ring.map(([p, q]) => q * ux - p * uz), w = Math.max(...side) - Math.min(...side);
    if (w < width - 0.01) { width = w; best = [ux, uz]; }
  });
  return best;
}

type Building = Local['buildings'][number];
/** Metres of altitude: the foot of the walls on average and at the lowest, the eave, and the roof over a point: a gable profile, whatever the footprint. `side`: metres from the line under the ridge, `along`: metres along it. */
export function shapeOf(ground: Ground, { kind, height, rings: [ring] }: Building) {
  const style = STYLES.find(([test]) => test.test(kind))![1], feet = ring.map(([x, z]) => ground.height(x, z)), low = Math.min(...feet) - 0.6, mean = feet.reduce((a, b) => a + b) / feet.length, eave = Math.max(mean + (height || UNKNOWN_HEIGHT), Math.max(...feet) + 2);
  const [ux, uz] = longAxis(ring), across = ([x, z]: P) => z * ux - x * uz, sides = ring.map(across), middle = (Math.min(...sides) + Math.max(...sides)) / 2, half = (Math.max(...sides) - Math.min(...sides)) / 2;
  const side = (p: P) => across(p) - middle;
  const along = ([x, z]: P) => (x - ring[0][0]) * ux + (z - ring[0][1]) * uz;
  return { style, low, mean, eave, side, along, roof: (p: P) => eave + style.pitch * Math.max(0, half - Math.abs(side(p))) };
}

/**
 * Marks the footprints and raises walls and roofs. `openings`: windows and shutters, drawn by the material from uv = (openings along the wall, storeys).
 * Without openings: (metres along the wall, -50), or for a roof of tiles (metres along the ridge, -100 less the metres down the slope). The foot of a tall wall on a slope is a few storeys below 0.
 */
export function buildings(ground: Ground, list: Local['buildings'], sheet: Sheet, openings: boolean): void {
  for (const building of list) {
    const { rings } = building, [ring] = rings, { style, low, mean, eave, side, along, roof } = shapeOf(ground, building), cx = ring.reduce((sum, p) => sum + p[0], 0) / ring.length, cz = ring.reduce((sum, p) => sum + p[1], 0) / ring.length, heap = sheet.at(cx, cz);
    const rnd = mulberry32(Math.round(cx * 2) * 7919 + Math.round(cz * 2)), pick = (colours: string[]) => new Color(colours[Math.floor(rnd() * colours.length)]).multiplyScalar(0.94 + rnd() * 0.12);
    const wall = pick(style.walls), tiles = pick(style.roof), slope = Math.hypot(1, style.pitch), tiled = style.roof === TILES;
    const point = ([x, z]: P, y: number, c: Color, u = 0, v = -50) => { put(heap, x, y, z, c); if (openings) heap.uv.push(u, v); };
    const storeys = Math.max(1, Math.round((eave - mean) / 2.9)), level = (y: number) => ((y - mean) / (eave - mean)) * storeys;
    for (const r of rings) {
      const turn = r.reduce((sum, [x, z], i) => { const [a, b] = r[(i + 1) % r.length]; return sum + x * b - z * a; }, 0), way = turn > 0 === (r === ring) ? r : [...r].reverse();
      way.forEach((a, i) => {
        const b = way[(i + 1) % way.length], l = lengthOf([a, b]), n = openings && style.windows && l > 2.6 ? Math.round(l / 3.4) || 1 : 0;
        for (const [p, y, u] of [[a, low, 0], [a, eave, 0], [b, low, 1], [b, low, 1], [a, eave, 0], [b, eave, 1]] as const) point(p, y, wall, u * (n || l), n ? level(y) : -50);
        const sa = side(a), sb = side(b), k = sa / (sa - sb), stops = sa * sb < 0 ? [a, [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], b] : [a, b];
        for (let s = 0; s + 1 < stops.length; s++) { // the gable, between the eave and the roof
          const [p, q] = [stops[s], stops[s + 1]];
          if (roof(p) - eave > 0.01) for (const [m, y] of [[p, eave], [p, roof(p)], [q, eave]] as const) point(m, y, wall, lengthOf([a, m]));
          if (roof(q) - eave > 0.01) for (const [m, y] of [[q, eave], [p, roof(p)], [q, roof(q)]] as const) point(m, y, wall, lengthOf([a, m]));
        }
      });
    }
    for (const t of triangles(rings)) for (const s of [1, -1]) {
      const part = clip(t, p => s * side(p));
      if (part.length < 3 || area(part) < 1e-3) continue;
      const up = part.reduce((sum, [x, z], i) => { const [a, b] = part[(i + 1) % part.length]; return sum + x * b - z * a; }, 0) < 0 ? part : part.reverse(), c = tiles.clone().multiplyScalar(s > 0 ? 1 : 0.95);
      for (let k = 1; k + 1 < up.length; k++) for (const p of [up[0], up[k], up[k + 1]]) point(p, roof(p), c, s * along(p), tiled ? -100 - Math.abs(side(p)) * slope : -50);
    }
  }
}
export const markBuildings = (list: Local['buildings'], busy: Cover) => { for (const { rings } of list) busy.fill(rings, 1); };
