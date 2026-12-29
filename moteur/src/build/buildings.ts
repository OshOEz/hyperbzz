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
const RIDGE = 5; // metres above the eave at most: on a wide building the slope lies down. The line is drawn to clear the walls, and used to fly through the roofs of the largest ones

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

/** From afar: the outline without its small corners, or the rectangle around it when the building fills that share of it. */
function outlineFrom(ring: P[], { off, full }: Plain): P[] {
  const plain = simplify(ring, off);
  if (plain.length === 4) return plain;
  const [ux, uz] = longAxis(plain), us = plain.map(([x, z]) => x * ux + z * uz), vs = plain.map(([x, z]) => z * ux - x * uz), [a, b, c, d] = [Math.min(...us), Math.max(...us), Math.min(...vs), Math.max(...vs)];
  return area(plain) < full * (b - a) * (d - c) ? plain : [[a, c], [b, c], [b, d], [a, d]].map(([u, v]) => [u * ux - v * uz, u * uz + v * ux]);
}

/** How plain a building is from afar. `off`: a corner that stands less than that many metres away from its wall goes. `full`: see `outlineFrom`. */
export type Plain = { off: number; full: number };
const SMALL = 40, LOW = 8; // square metres and metres: from afar a building that is smaller and lower is left out: sheds and garages (choix de l'agent)

/**
 * Metres of altitude: the foot of the walls on average and at the lowest, the eave, and the roof over a point: a gable profile, whatever the footprint. `side`: metres from the line under
 * the ridge, `half`: the furthest it goes, `along`: metres along the ridge.
 */
export function shapeOf(ground: Ground, { kind, height, rings: [ring] }: { kind: string; height: number; rings: P[][] }) {
  const style = STYLES.find(([test]) => test.test(kind))![1], feet = ring.map(([x, z]) => ground.height(x, z)), low = Math.min(...feet) - 0.6, mean = feet.reduce((a, b) => a + b) / feet.length;
  const [ux, uz] = longAxis(ring), across = ([x, z]: P) => z * ux - x * uz, sides = ring.map(across), middle = (Math.min(...sides) + Math.max(...sides)) / 2, half = (Math.max(...sides) - Math.min(...sides)) / 2;
  const side = (p: P) => across(p) - middle, pitch = Math.min(style.pitch, RIDGE / half), eave = Math.max(mean + (height || UNKNOWN_HEIGHT), Math.max(...feet) + 2);
  const along = ([x, z]: P) => (x - ring[0][0]) * ux + (z - ring[0][1]) * uz;
  return { style, low, mean, eave, pitch, half, side, along, roof: (p: P) => eave + pitch * Math.max(0, half - Math.abs(side(p))) };
}

const inside = (ring: P[], x: number, z: number) => { let odd = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j]; if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) odd = !odd; } return odd; };
const BLOCK = 25, BESIDE = 0.8; // metres: the squares where neighbours are looked for, and how far in front of a wall
/** Whether another building hides a whole wall, as in a row of houses: it stands right against it, and goes as high, at five points along it. */
function hiddenBy(ground: Ground, list: { kind: string; height: number; rings: P[][] }[]) {
  const squares = new Map<string, { ring: P[]; holes: P[][]; roof: (p: P) => number; owner: object }[]>();
  for (const building of list) {
    const { rings: [ring, ...holes] } = building, { roof } = shapeOf(ground, building), xs = ring.map(p => Math.floor(p[0] / BLOCK)), zs = ring.map(p => Math.floor(p[1] / BLOCK));
    for (let i = Math.min(...xs); i <= Math.max(...xs); i++) for (let j = Math.min(...zs); j <= Math.max(...zs); j++) { const key = `${i}|${j}`, there = squares.get(key), one = { ring, holes, roof, owner: building }; if (there) there.push(one); else squares.set(key, [one]); }
  }
  /** From one end of the wall to the other, under its own roof. */
  return (owner: object, [x, z]: P, [a, b]: P, top: (p: P) => number): boolean => {
    const l = Math.hypot(a - x, b - z), ox = (b - z) / l * BESIDE, oz = -(a - x) / l * BESIDE;
    return [0.08, 0.3, 0.5, 0.7, 0.92].every(k => {
      const at = [x + (a - x) * k, z + (b - z) * k], px = at[0] + ox, pz = at[1] + oz;
      return squares.get(`${Math.floor(px / BLOCK)}|${Math.floor(pz / BLOCK)}`)?.some(o => o.owner !== owner && o.roof(at) >= top(at) - 0.05 && inside(o.ring, px, pz) && !o.holes.some(hole => inside(hole, px, pz)));
    });
  };
}

/**
 * Raises walls and roofs, with openings, windows and shutters drawn by the material from uv. Without `plain`, near: every building as it is. With it, from afar (discrete
 * LOD), a plainer massing: a plainer outline under the same roof, and no shed.
 * uv of a wall with openings: (openings along the wall, storeys); its foot on a slope is a few storeys below 0. Without: (metres along the wall, -50). Of a roof of tiles: (metres along the ridge, -100 less the metres down the slope).
 */
export function buildings(ground: Ground, list: Local['buildings'], sheet: Sheet, plain?: Plain): void {
  const raised = !plain ? list.map(building => ({ ...building, all: building.rings })) : list.filter(({ height, rings: [ring] }) => area(ring) >= SMALL || height >= LOW).map(({ rings: [ring, ...holes], ...building }) =>
    ({ ...building, all: [ring], rings: [outlineFrom(ring, plain), ...holes.filter(r => area(r) >= SMALL).map(r => simplify(r, plain.off))] }));
  const hidden = hiddenBy(ground, raised); // by its neighbours as they are drawn: a plainer one may stand back
  for (const building of raised) {
    const { all, rings } = building;
    const [ring] = rings, { style, low, mean, eave, pitch, half, side, along, roof } = shapeOf(ground, building), cx = all[0].reduce((sum, p) => sum + p[0], 0) / all[0].length, cz = all[0].reduce((sum, p) => sum + p[1], 0) / all[0].length, heap = sheet.at(cx, cz);
    const rnd = mulberry32(Math.round(cx * 2) * 7919 + Math.round(cz * 2)), pick = (colours: string[]) => new Color(colours[Math.floor(rnd() * colours.length)]).multiplyScalar(0.94 + rnd() * 0.12); // from the true outline: the same colours near and far
    const wall = pick(style.walls), tiles = pick(style.roof), slope = Math.hypot(1, pitch), tiled = style.roof === TILES;
    const point = ([x, z]: P, y: number, c: Color, u = 0, v = -50) => { put(heap, x, y, z, c); if (sheet.layer === 'building') heap.uv.push(u, v); };
    const storeys = Math.max(1, Math.round((eave - mean) / 2.9)), level = (y: number) => ((y - mean) / (eave - mean)) * storeys;
    /** A convex face standing on the wall that starts at `a`, from its corners [point, altitude]. `opening`: metres of wall for each one, when it has some. */
    const face = (a: P, corners: [P, number][], opening?: number) => { for (let k = 1; k + 1 < corners.length; k++) for (const [p, y] of [corners[0], corners[k], corners[k + 1]]) point(p, y, wall, lengthOf([a, p]) / (opening ?? 1), opening ? level(y) : -50); };
    for (const r of rings) {
      const turn = r.reduce((sum, [x, z], i) => { const [a, b] = r[(i + 1) % r.length]; return sum + x * b - z * a; }, 0), way = turn > 0 === (r === ring) ? r : [...r].reverse();
      way.forEach((a, i) => {
        const b = way[(i + 1) % way.length], l = lengthOf([a, b]), n = style.windows && l > 2.6 ? Math.round(l / 3.4) || 1 : 0;
        const sa = side(a), sb = side(b), k = sa / (sa - sb), stops = sa * sb < 0 ? [a, [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], b] : [a, b];
        const top = stops.filter(p => roof(p) - eave > 0.01).map((p): [P, number] => [p, roof(p)]); // the gable, between the eave and the roof
        if (hidden(building, a, b, roof)) return;
        if (n && !plain) { for (const [p, y, u] of [[a, low, 0], [a, eave, 0], [b, low, n], [b, low, n], [a, eave, 0], [b, eave, n]] as const) point(p, y, wall, u, level(y)); face(a, [[a, eave], ...top, [b, eave]]); }
        else face(a, [[a, low], ...(roof(a) - eave > 0.01 ? [] : [[a, eave] as [P, number]]), ...top, ...(roof(b) - eave > 0.01 ? [] : [[b, eave] as [P, number]]), [b, low]], n ? l / n : undefined); // from afar in one piece, for fewer triangles: a window may then show in the gable
      });
    }
    for (const t of rings.length === 1 && convex(ring) ? [ring] : triangles(rings)) for (const s of [1, -1]) {
      const part = clip(t, p => s * side(p));
      if (part.length < 3 || area(part) < 1e-3) continue;
      const up = part.reduce((sum, [x, z], i) => { const [a, b] = part[(i + 1) % part.length]; return sum + x * b - z * a; }, 0) < 0 ? part : [...part].reverse(), c = tiles.clone().multiplyScalar(s < 0 ? 0.95 : 1);
      for (let k = 1; k + 1 < up.length; k++) for (const p of [up[0], up[k], up[k + 1]]) point(p, roof(p), c, s * along(p), tiled ? -100 - Math.abs(side(p)) * slope : -50);
    }
  }
}
export const markBuildings = (list: Local['buildings'], busy: Cover) => { for (const { rings } of list) busy.fill(rings, 1); };
