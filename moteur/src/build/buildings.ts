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

const convex = (ring: P[]) => { const turns = ring.map(([x, z], i) => { const [a, b] = ring[(i + 1) % ring.length], [c, d] = ring[(i + 2) % ring.length]; return (a - x) * (d - b) - (b - z) * (c - a); }); return turns.every(t => t >= 0) || turns.every(t => t <= 0); };

/** A ring without the corners that stand less than `off` metres away from it (Douglas-Peucker). */
export function simplify(ring: P[], off: number): P[] {
  const open = (line: P[]): P[] => {
    const [x, z] = line[0], [a, b] = line[line.length - 1], l = Math.hypot(a - x, b - z) || 1, far = line.map(([p, q]) => Math.abs((p - x) * (b - z) - (q - z) * (a - x)) / l), k = far.indexOf(Math.max(...far));
    return far[k] > off ? [...open(line.slice(0, k + 1)), ...open(line.slice(k)).slice(1)] : [line[0], line[line.length - 1]];
  };
  const from = (p: P) => ring.map(([x, z]) => Math.hypot(x - p[0], z - p[1])), farthest = (p: P) => { const d = from(p); return d.indexOf(Math.max(...d)); }; // two corners that stay: the ends of the longest way across
  const i = farthest(ring[0]), turned = [...ring.slice(i), ...ring.slice(0, i)], j = turned.reduce((k, [x, z], n) => (Math.hypot(x - turned[0][0], z - turned[0][1]) > Math.hypot(turned[k][0] - turned[0][0], turned[k][1] - turned[0][1]) ? n : k), 0);
  const out = [...open(turned.slice(0, j + 1)), ...open([...turned.slice(j), turned[0]]).slice(1, -1)];
  return out.length > 2 ? out : ring;
}

const SMALL = 40, LOW = 8; // square metres and metres: from afar a building that is smaller and lower is left out: sheds and garages (choix de l'agent)

/**
 * Metres of altitude: the foot of the walls on average and at the lowest, the eave, and the roof over a point: a gable profile, whatever the footprint. `side`: metres from the line under
 * the ridge, `half`: the furthest it goes, `along`: metres along the ridge. `plain`: a gable on four corners only, a flat roof as high as the middle of the slopes elsewhere.
 */
export function shapeOf(ground: Ground, { kind, height, rings: [ring] }: { kind: string; height: number; rings: P[][] }, plain = false) {
  const style = STYLES.find(([test]) => test.test(kind))![1], feet = ring.map(([x, z]) => ground.height(x, z)), low = Math.min(...feet) - 0.6, mean = feet.reduce((a, b) => a + b) / feet.length;
  const [ux, uz] = longAxis(ring), across = ([x, z]: P) => z * ux - x * uz, sides = ring.map(across), middle = (Math.min(...sides) + Math.max(...sides)) / 2, half = (Math.max(...sides) - Math.min(...sides)) / 2;
  const side = (p: P) => across(p) - middle, pitch = plain && ring.length !== 4 ? 0 : style.pitch, eave = Math.max(mean + (height || UNKNOWN_HEIGHT), Math.max(...feet) + 2) + (pitch ? 0 : style.pitch * half / 2);
  const along = ([x, z]: P) => (x - ring[0][0]) * ux + (z - ring[0][1]) * uz;
  return { style, low, mean, eave, pitch, half, side, along, roof: (p: P) => eave + pitch * Math.max(0, half - Math.abs(side(p))) };
}

/**
 * Raises walls and roofs. `off` 0, near: every building, with its openings, windows and shutters, drawn by the material from uv. From afar (discrete LOD), a
 * plainer massing: no corner that stands less than `off` metres away from its wall, plain roofs (see shapeOf), and no shed.
 * uv of a wall with openings: (openings along the wall, storeys); its foot on a slope is a few storeys below 0. Without: (metres along the wall, -50). Of a roof of tiles: (metres along the ridge, -100 less the metres down the slope).
 */
export function buildings(ground: Ground, list: Local['buildings'], sheet: Sheet, off: number): void {
  const near = off === 0;
  for (const building of list) {
    const { height, rings: all } = building;
    if (!near && area(all[0]) < SMALL && height < LOW) continue;
    const rings = near ? all : [simplify(all[0], off), ...all.slice(1).filter(r => area(r) >= SMALL).map(r => simplify(r, off))];
    const [ring] = rings, { style, low, mean, eave, pitch, half, side, along, roof } = shapeOf(ground, { ...building, rings }, !near), cx = all[0].reduce((sum, p) => sum + p[0], 0) / all[0].length, cz = all[0].reduce((sum, p) => sum + p[1], 0) / all[0].length, heap = sheet.at(cx, cz);
    const rnd = mulberry32(Math.round(cx * 2) * 7919 + Math.round(cz * 2)), pick = (colours: string[]) => new Color(colours[Math.floor(rnd() * colours.length)]).multiplyScalar(0.94 + rnd() * 0.12); // from the true outline: the same colours near and far
    const wall = pick(style.walls), tiles = pick(style.roof), slope = Math.hypot(1, pitch), tiled = style.roof === TILES;
    const point = ([x, z]: P, y: number, c: Color, u = 0, v = -50) => { put(heap, x, y, z, c); if (sheet.layer === 'building') heap.uv.push(u, v); };
    const lit = !near && style.windows; // from afar no window shows, but at night the material gives such a wall their mean light: v is 0
    /** A convex face standing on the wall that starts at `a`, from its corners [point, altitude]. */
    const face = (a: P, corners: [P, number][]) => { for (let k = 1; k + 1 < corners.length; k++) for (const [p, y] of [corners[0], corners[k], corners[k + 1]]) point(p, y, wall, lengthOf([a, p]) / (lit ? 3.4 : 1), lit ? 0 : -50); };
    const storeys = Math.max(1, Math.round((eave - mean) / 2.9)), level = (y: number) => ((y - mean) / (eave - mean)) * storeys;
    for (const r of rings) {
      const turn = r.reduce((sum, [x, z], i) => { const [a, b] = r[(i + 1) % r.length]; return sum + x * b - z * a; }, 0), way = turn > 0 === (r === ring) ? r : [...r].reverse();
      way.forEach((a, i) => {
        const b = way[(i + 1) % way.length], l = lengthOf([a, b]), n = near && style.windows && l > 2.6 ? Math.round(l / 3.4) || 1 : 0;
        const sa = side(a), sb = side(b), k = sa / (sa - sb), stops = sa * sb < 0 ? [a, [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], b] : [a, b];
        const top = stops.filter(p => roof(p) - eave > 0.01).map((p): [P, number] => [p, roof(p)]); // the gable, between the eave and the roof
        if (n) { for (const [p, y, u] of [[a, low, 0], [a, eave, 0], [b, low, n], [b, low, n], [a, eave, 0], [b, eave, n]] as const) point(p, y, wall, u, level(y)); face(a, [[a, eave], ...top, [b, eave]]); }
        else face(a, [[a, low], ...(roof(a) - eave > 0.01 ? [] : [[a, eave] as [P, number]]), ...top, ...(roof(b) - eave > 0.01 ? [] : [[b, eave] as [P, number]]), [b, low]]);
      });
    }
    const slopes = pitch ? [1, -1] : [0];
    for (const t of rings.length === 1 && convex(ring) ? [ring] : triangles(rings)) for (const s of slopes) {
      const part = s ? clip(t, p => s * side(p)) : t;
      if (part.length < 3 || area(part) < 1e-3) continue;
      const up = part.reduce((sum, [x, z], i) => { const [a, b] = part[(i + 1) % part.length]; return sum + x * b - z * a; }, 0) < 0 ? part : [...part].reverse(), c = tiles.clone().multiplyScalar(s < 0 ? 0.95 : 1);
      for (let k = 1; k + 1 < up.length; k++) for (const p of [up[0], up[k], up[k + 1]]) point(p, roof(p), c, (s || 1) * along(p), tiled ? -100 - (s ? Math.abs(side(p)) * slope : side(p) + half) : -50);
    }
  }
}
export const markBuildings = (list: Local['buildings'], busy: Cover) => { for (const { rings } of list) busy.fill(rings, 1); };
