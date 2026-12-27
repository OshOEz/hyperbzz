// Trees and the geometry helper of the semi-realistic dressing. No three.js material here.
import * as THREE from 'three/webgpu';
import { clamp, lerp, mulberry32 } from './tile.js';

export const TREES = { // the tile gives a position and a height, never a species: colours and crowns are the engine's choice
  feuillu: [{ seed: 3, lobes: 7, crown: [0.4, 0.62, 0.3], leaf: 0.3, low: '#303c22', high: '#7d8b50' }, { seed: 8, lobes: 6, crown: [0.44, 0.58, 0.27], leaf: 0.3, low: '#36452a', high: '#8a9a5c' }],
  fruitier: [{ seed: 21, lobes: 5, crown: [0.42, 0.62, 0.28], leaf: 0.32, low: '#4a5540', high: '#a3ad84' }],
  conifère: [{ seed: 13, lobes: 6, crown: [0.34, 0.72, 0.2], leaf: 0.3, needles: true, low: '#24361f', high: '#66803f' }],
  haie: [{ seed: 2, lobes: 4, crown: [0.62, 0.42, 0.42], leaf: 0.55, shrub: true, low: '#33401f', high: '#7d8c48' }],
};

export const V3 = (x, y, z) => new THREE.Vector3(x, y, z), hex = (h) => new THREE.Color(h);

/* ---------- geometry helpers ---------- */
export class Shape { // position, normal, uv, colour and `leaf` (1 = alpha-masked card, 0 = solid wood, 0.5 = opaque foliage)
  /** `open(p, n)` = how much of the sky a point sees, 0 to 1: ambient occlusion baked in the vertices. */
  constructor(open = () => 1) { this.p = []; this.n = []; this.t = []; this.c = []; this.l = []; this.open = open; }
  add(p, n, [u, v] = [0, 0], c = { r: 1, g: 1, b: 1 }, leaf = 0) { this.p.push(p.x, p.y, p.z); this.n.push(n.x, n.y, n.z); this.t.push(u, v); this.c.push(c.r, c.g, c.b); this.l.push(leaf); }
  /** A square card centred on `at`, facing `face`; `shade(corner)` gives its normal, borrowed from the volume it belongs to. */
  card(at, face, size, roll, shade, col, [u0, u1]) {
    const q = new THREE.Quaternion().setFromUnitVectors(V3(0, 0, 1), face).multiply(new THREE.Quaternion().setFromAxisAngle(V3(0, 0, 1), roll)), corner = (x, y) => V3(x * size, y * size, 0).applyQuaternion(q).add(at);
    for (const [x, y] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) { const p = corner(x, y); this.add(p, shade(p), [lerp(u0, u1, x + 0.5), y + 0.5], col, 1); }
  }
  tube(a, b, ra, rb, sides, col) {
    const axis = b.clone().sub(a).normalize(), s = V3(0, 0, 1).cross(axis); if (s.lengthSq() < 1e-4) s.set(1, 0, 0); s.normalize(); const t = axis.clone().cross(s), at = (k, end) => { const w = (k / sides) * 6.28319, n = s.clone().multiplyScalar(Math.cos(w)).addScaledVector(t, Math.sin(w)); return [n.clone().multiplyScalar(end ? rb : ra).add(end ? b : a), n, [(k / sides) * 2, end ? 1 : 0], col]; };
    for (let k = 0; k < sides; k++) for (const [i, e] of [[k, 0], [k + 1, 0], [k + 1, 1], [k, 0], [k + 1, 1], [k, 1]]) this.add(...at(i, e));
  }
  ball(at, [rx, ry, rz], shade, col, [u, v]) { const g = new THREE.IcosahedronGeometry(1, 0).attributes.position; for (let i = 0; i < g.count; i++) { const p = V3(g.getX(i) * rx, g.getY(i) * ry, g.getZ(i) * rz).add(at); this.add(p, shade(p), [u + (i % 3 - 1) * 0.2, v + (i % 3 === 1 ? 0.4 : -0.4)], col(p), 0.5); } }
  done(scale = 1) { const g = new THREE.BufferGeometry(); for (const [name, list, size] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.t, 2], ['color', this.c, 3]]) g.setAttribute(name, new THREE.Float32BufferAttribute(list, size));
    const at = (list, i) => V3(list[i * 3], list[i * 3 + 1], list[i * 3 + 2]), both = new THREE.InterleavedBuffer(Float32Array.from(this.l.flatMap((leaf, i) => [leaf, this.open(at(this.p, i), at(this.n, i))])), 2); // one buffer for two attributes: WebGPU allows eight buffers a mesh, the trees had nine
    ['aLeaf', 'aOpen'].forEach((name, i) => g.setAttribute(name, new THREE.InterleavedBufferAttribute(both, 1, i))); return g.scale(scale, scale, scale);
  }
}

const RAYS = Array.from({ length: 24 }, (_, i) => { const y = 1 - (2 * i + 1) / 24, a = i * 2.39996, q = Math.sqrt(1 - y * y); return V3(Math.cos(a) * q, y, Math.sin(a) * q); });
/** Rays through a crown made of leafy spheres: light fades with the length crossed in them. Rays towards the ground count for a third. */
export function openness(spheres, thickness) {
  const o = V3();
  return (p, n) => {
    let light = 0, total = 0;
    for (const d of RAYS) {
      const w = (Math.max(0, d.dot(n)) + 0.12) * (d.y > -0.1 ? 1 : 0.33); let crossed = 0;
      for (const { at, r } of spheres) { o.subVectors(at, p); const along = o.dot(d), gap = r * r - (o.lengthSq() - along * along); if (gap <= 0) continue; const half = Math.sqrt(gap); if (along + half > 0) crossed += along + half - Math.max(0, along - half); }
      light += w * Math.exp(-crossed / thickness); total += w;
    }
    return clamp(light / total, 0, 1);
  };
}

/** Leaf cards spread over the lobes of a crown, around a dark core. Normals come from the crown, not from the cards. */
export function tree({ seed, lobes, crown: [rx, cy, ry], leaf, needles, shrub, low, high }, near) {
  const rnd = mulberry32(seed), s = new Shape(), centre = V3(0, cy, 0), lowC = hex(low), highC = hex(high), bark = hex(needles ? '#8a6248' : '#75675a'), atlas = needles ? [0.5, 1] : [0, 0.5];
  const balls = Array.from({ length: lobes }, (_, i) => { const a = (i / lobes) * 6.283 * 1.618 + rnd(), up = lerp(-0.45, 0.62, i / Math.max(1, lobes - 1)), out = Math.sqrt(1 - up * up) * 0.52; return { at: V3(Math.cos(a) * rx * out, cy + up * ry, Math.sin(a) * rx * out), r: lerp(0.5, 0.68, rnd()) }; });
  s.open = openness(balls.map((b) => ({ at: b.at, r: b.r * Math.min(rx, ry) })), rx * 0.9);
  const shade = (p) => p.clone().sub(centre).multiply(V3(1 / rx, 1 / ry, 1 / rx)).add(V3(0, 0.25, 0)).normalize();
  if (!shrub) { s.tube(V3(0, -0.05, 0), V3(0.01, cy - ry * 0.35, 0.01), 0.032, 0.02, near ? 7 : 3, bark); if (near) for (const b of balls) s.tube(V3(0, cy - ry * 1.1, 0), b.at, 0.014, 0.005, 4, bark); }
  const tone = (p, k) => lowC.clone().lerp(highC, clamp((p.y - cy) / (2 * ry) + 0.5 + (rnd() - 0.5) * 0.4, 0, 1)).multiplyScalar(k);
  // The core closes the gaps between the cards: same leaves, same colour, a little darker since it is inside.
  const inner = (p) => lowC.clone().lerp(highC, clamp((p.y - cy) / (2 * ry) + 0.5, 0, 1)).multiplyScalar(0.8), middle = [(atlas[0] + atlas[1]) / 2, 0.5];
  if (near) for (const b of balls) s.ball(b.at, [rx * b.r * 0.6, ry * b.r * 0.6, rx * b.r * 0.6], shade, inner, middle); else s.ball(centre, [rx * 0.8, ry * 0.86, rx * 0.8], shade, inner, middle);
  const n = near ? (shrub ? 40 : 140) : shrub ? 7 : 11;
  for (let k = 0; k < n; k++) {
    const b = balls[k % balls.length], up = near ? 1 - 2 * ((k + 0.5) / n) : lerp(0.9, -0.7, k / (n - 1)), a = k * 2.39996 + rnd() * 0.5, q = Math.sqrt(1 - up * up), dir = V3(Math.cos(a) * q, up, Math.sin(a) * q);
    const at = near ? b.at.clone().add(dir.clone().multiply(V3(rx * b.r, ry * b.r, rx * b.r))) : centre.clone().add(dir.clone().multiply(V3(rx * 0.72, ry * 0.8, rx * 0.72)));
    const face = dir.clone().multiplyScalar(near ? 0.7 : 1).add(V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5)).normalize();
    s.card(at, face, leaf * (near ? lerp(0.75, 1.1, rnd()) : 1.75), rnd() * 6.283, shade, tone(at, lerp(0.8, 1.15, rnd())), atlas);
  }
  return s.done();
}

/* ---------- fractal trees: recursive branching, one set of rules per species ---------- */
// Species common around Valensole. The tile knows none of them: `picks` says how often each stands in for a family of the tile.
const OAK = { split: [4, 3, 3], trunk: 0.2, angle: 0.85, ratio: 0.82, rise: 0.12, girth: 0.034, radius: 0.46, leaf: 0.26, bark: '#6f665c', low: '#33421f', high: '#86974f' };
const PINE = { split: [5, 3, 3], trunk: 0.56, angle: 1.0, ratio: 0.52, rise: 0.12, girth: 0.03, radius: 0.44, leaf: 0.25, needles: true, bark: '#93684b', low: '#2c4022', high: '#76904a' };
const CYPRESS = { column: 60, girth: 0.02, radius: 0.14, leaf: 0.19, needles: true, bark: '#6d5c4c', low: '#1d2f1c', high: '#4c6a38' };
const OLIVE = { split: [3, 4, 3], trunk: 0.17, angle: 0.85, ratio: 0.85, rise: 0.12, girth: 0.055, radius: 0.5, leaf: 0.27, bend: 0.35, bark: '#85796a', low: '#5b6650', high: '#b5bfa0' };
export const PROVENCE = {
  feuillu: { kinds: [{ ...OAK, seed: 3 }, { ...OAK, seed: 8, trunk: 0.24, radius: 0.4, low: '#3a4a26', high: '#93a35c' }, { ...PINE, seed: 5 }, { ...CYPRESS, seed: 7 }], picks: [0, 0, 0, 0, 1, 1, 1, 2, 2, 3] },
  fruitier: { kinds: [{ ...OLIVE, seed: 21 }], picks: [0] }, conifère: { kinds: [{ ...PINE, seed: 13 }], picks: [0] },
};
export function fractalTree(spec, near) {
  const { split = [], column, trunk, angle, ratio, rise, girth, radius, leaf, bend = 0.12, needles } = spec, rnd = mulberry32(spec.seed), limbs = [], tips = [], lowC = hex(spec.low), highC = hex(spec.high), bark = hex(spec.bark), atlas = needles ? [0.5, 1] : [0, 0.5];
  const grow = (at, dir, length, r, depth, limb) => {
    const end = at.clone().addScaledVector(dir, length); limbs.push([at, end, r, r * 0.7, depth]);
    if (depth === split.length) { tips.push({ at: end, limb }); return; }
    const side = V3(dir.y, -dir.x, 0.01).normalize(), start = rnd() * 6.283;
    for (let k = 0; k < split[depth]; k++) {
      const out = side.clone().applyAxisAngle(dir, start + (k / split[depth]) * 6.283 + (rnd() - 0.5) * 0.7), t = angle * (0.75 + 0.5 * rnd()), way = dir.clone().multiplyScalar(Math.cos(t)).addScaledVector(out, Math.sin(t)).add(V3((rnd() - 0.5) * bend, rise, (rnd() - 0.5) * bend)).normalize();
      grow(end, way, length * ratio * (0.85 + 0.3 * rnd()), r * 0.6, depth + 1, depth ? limb : k);
    }
  };
  if (column) { limbs.push([V3(), V3(0, 0.9, 0), girth, 0.004, 0]); for (let k = 0; k < column; k++) { const y = 0.05 + 0.93 * (k + 0.5) / column, q = Math.sin(Math.min(1, (y + 0.12) * 1.5) * 1.57) * Math.sqrt(1.02 - y), a = k * 2.39996; tips.push({ at: V3(Math.cos(a) * q, y, Math.sin(a) * q), limb: Math.floor(y * 6) }); } }
  else grow(V3(0, -0.04, 0), V3((rnd() - 0.5) * bend, 1, (rnd() - 0.5) * bend).normalize(), trunk, girth, 0, 0);
  // The tile gives the height, the instance gives the width: the crown is brought to one unit by `radius`.
  const top = Math.max(...tips.map((t) => t.at.y)), wide = Math.max(...tips.map((t) => Math.hypot(t.at.x, t.at.z))), fit = (p) => { p.set((p.x / wide) * (radius - leaf * 0.25), (p.y / top) * (1 - leaf * 0.35), (p.z / wide) * (radius - leaf * 0.25)); };
  for (const p of new Set([...limbs.flatMap(([a, b]) => [a, b]), ...tips.map((t) => t.at)])) fit(p);
  const low = Math.min(...tips.map((t) => t.at.y)) - leaf * 0.3, cy = (low + 1) / 2, ry = (1 - low) / 2, centre = V3(0, cy, 0), shade = (p) => p.clone().sub(centre).multiply(V3(1 / radius, 1 / ry, 1 / radius)).add(V3(0, 0.25, 0)).normalize();
  const s = new Shape(openness(tips.map((t) => ({ at: t.at, r: leaf * 0.42 })), leaf * 1.5)), up = (p) => clamp((p.y - low) / (1 - low), 0, 1), inner = (p) => lowC.clone().lerp(highC, up(p)).multiplyScalar(0.72), middle = [(atlas[0] + atlas[1]) / 2, 0.5];
  if (near) for (const [a, b, ra, rb, depth] of limbs) { if (depth < 3) s.tube(a, b, ra, rb, [7, 4, 3][depth], bark); } else s.tube(limbs[0][0], V3(0, column ? 0.5 : cy, 0), girth, girth * 0.6, 3, bark); // from afar the trunk runs up into the crown
  const groups = Object.values(Object.groupBy(tips, (t) => t.limb)); // one opaque core per main limb, so that no sky shows through the middle of the leaves
  for (const g of near || groups.length > 5 ? groups : [tips]) { const m = g.reduce((v, t) => v.add(t.at), V3()).divideScalar(g.length), reach = (k) => Math.max(leaf * 0.3, Math.sqrt(g.reduce((v, t) => v + (t.at[k] - m[k]) ** 2, 0) / g.length) * (near ? 1.05 : 1.6)); s.ball(m, [reach('x'), column ? 0.13 : reach('y'), reach('z')], shade, inner, middle); }
  const n = near ? 150 : 20;
  for (let k = 0; k < n; k++) {
    const { at } = tips[Math.floor((k * tips.length) / n) % tips.length], face = at.clone().sub(centre).normalize().multiplyScalar(near ? 0.6 : 1).add(V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5)).normalize(), p = at.clone().add(V3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(near ? leaf * 0.7 : 0)); if (!near && !column) p.lerp(centre, 0.22); // large cards hug the core, or they would float around it
    s.card(p, face, leaf * (near ? lerp(0.7, 1.05, rnd()) : 1.35), rnd() * 6.283, shade, lowC.clone().lerp(highC, clamp(up(p) + (rnd() - 0.5) * 0.4, 0, 1)).multiplyScalar(lerp(0.8, 1.15, rnd())), atlas);
  }
  return s.done();
}
