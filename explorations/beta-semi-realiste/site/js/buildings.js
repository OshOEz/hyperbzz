// Buildings from footprint and height. The tile gives no roof shape and no opening: both are chosen here.
import * as THREE from 'three/webgpu';
import { longAxis, clip, mulberry32, area } from './tile.js';

const WALLS = ['#ead2a4', '#f0dcb8', '#e2bf8e', '#e8c9a0', '#efe2c8', '#d9b48a'], TILES = ['#d9703c', '#cf6436', '#e0824c', '#c85c34', '#d67a4a'];
const STYLES = [ // first match on the kind given by BD TOPO, "nature/usage"
  [/^Serre/, { walls: ['#cfe6e2'], roof: ['#d8efec'], pitch: 0.25 }],
  [/^Silo/, { walls: ['#c9cdd2'], roof: ['#b4bac2'], pitch: 0.2 }],
  [/^Industriel/, { walls: ['#d9cdb8', '#cfc6b6'], roof: ['#b9b2a8', '#c9a68a'], pitch: 0.1 }],
  [/Annexe$/, { walls: WALLS, roof: TILES, pitch: 0.3 }],
  [/./, { walls: WALLS, roof: TILES, pitch: 0.32, windows: true }],
];
const UNKNOWN_HEIGHT = 3; // the tile writes 0 when BD TOPO has no height

/** emit(x, z, triangles) receives flat arrays [x, y, z, colour, u, v] per vertex. Returns the top of the roof. */
export function raise({ kind, height, rings }, ground, emit) {
  const [ring] = rings, style = STYLES.find(([test]) => test.test(kind))[1], [cx, cz] = ring.reduce(([a, b], [x, z]) => [a + x / ring.length, b + z / ring.length], [0, 0]);
  const rnd = mulberry32(Math.round(cx * 2) * 7919 + Math.round(cz * 2)), pick = (list) => new THREE.Color(list[Math.floor(rnd() * list.length)]).multiplyScalar(0.94 + rnd() * 0.12);
  const wall = pick(style.walls), tile = pick(style.roof), tall = height || UNKNOWN_HEIGHT;
  const feet = ring.map(([x, z]) => ground.height(x, z)), low = Math.min(...feet) - 0.6, mean = feet.reduce((a, b) => a + b) / feet.length, eave = Math.max(mean + tall, Math.max(...feet) + 2);
  const [ux, uz] = longAxis(ring), side = ([x, z]) => z * ux - x * uz, sides = ring.map(side), middle = (Math.min(...sides) + Math.max(...sides)) / 2, half = (Math.max(...sides) - Math.min(...sides)) / 2;
  const roof = (p) => eave + style.pitch * Math.max(0, half - Math.abs(side(p) - middle)); // a gable profile, whatever the footprint
  const out = [], put = (x, y, z, c, u = 0, v = -1) => out.push([x, y, z, c, u, v]);
  const storeys = Math.max(1, Math.round((eave - mean) / 2.9)), level = (y) => ((y - mean) / (eave - mean)) * storeys;
  for (const r of rings) {
    const outer = r === ring, sum = r.reduce((s, [x, z], i) => s + x * r[(i + 1) % r.length][1] - z * r[(i + 1) % r.length][0], 0), way = (sum > 0) === outer ? r : [...r].reverse();
    way.forEach((a, i) => {
      const b = way[(i + 1) % way.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = style.windows && l > 2.6 ? Math.round(l / 3.4) || 1 : 0, w = n ? level : () => -1;
      for (const [p, y, u] of [[a, low, 0], [a, eave, 0], [b, low, n], [b, low, n], [a, eave, 0], [b, eave, n]]) put(p[0], y, p[1], wall, u, w(y));
      const sa = side(a) - middle, sb = side(b) - middle, cut = sa * sb < 0 ? sa / (sa - sb) : null, stops = cut === null ? [a, b] : [a, [a[0] + (b[0] - a[0]) * cut, a[1] + (b[1] - a[1]) * cut], b];
      for (let k = 0; k + 1 < stops.length; k++) { const [p, q] = [stops[k], stops[k + 1]]; for (const [m, y] of [[p, eave], [p, roof(p)], [q, eave], [q, eave], [p, roof(p)], [q, roof(q)]]) put(m[0], y, m[1], wall); }
    });
  }
  const flat = (r) => r.map(([x, z]) => new THREE.Vector2(x, z)), all = rings.flat();
  for (const t of THREE.ShapeUtils.triangulateShape(flat(ring), rings.slice(1).map(flat))) for (const s of [1, -1]) {
    const part = clip(t.map((k) => all[k]), (p) => s * (side(p) - middle)); if (part.length < 3 || area(part) < 1e-3) continue;
    const up = part.reduce((q, [x, z], i) => q + x * part[(i + 1) % part.length][1] - z * part[(i + 1) % part.length][0], 0) < 0 ? part : part.reverse();
    const c = tile.clone().multiplyScalar(s > 0 ? 1 : 0.95);
    for (let k = 1; k + 1 < up.length; k++) for (const p of [up[0], up[k], up[k + 1]]) put(p[0], roof(p), p[1], c);
  }
  emit(cx, cz, out);
  return eave + style.pitch * half;
}
