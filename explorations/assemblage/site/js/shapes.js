// Low-poly geometry helpers: every shape is non-indexed, with one colour per facet.
import * as THREE from 'three/webgpu';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mulberry32, lerp } from './tile.js';

const c = new THREE.Color();
// colour(centroid) returns a THREE.Color or hex; `vary` is the random brightness spread between facets.
export function paint(geometry, colour, vary = 0.12, seed = 1) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry, rnd = mulberry32(seed);
  for (const name of Object.keys(g.attributes)) if (name !== 'position') g.deleteAttribute(name);
  const p = g.attributes.position, out = new Uint8Array(p.count * 4), m = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    m.set(0, 0, 0);
    for (let k = 0; k < 3; k++) { m.x += p.getX(i + k) / 3; m.y += p.getY(i + k) / 3; m.z += p.getZ(i + k) / 3; }
    c.set(typeof colour === 'function' ? colour(m, rnd) : colour).multiplyScalar(1 + (rnd() - 0.5) * 2 * vary);
    for (let k = 0; k < 3; k++) putColour(out, i + k, c);
  }
  g.setAttribute('color', new THREE.BufferAttribute(out, 4, true));
  return g;
}
export function putColour(array, i, col) {
  array[i * 4] = Math.min(255, col.r * 255); array[i * 4 + 1] = Math.min(255, col.g * 255);
  array[i * 4 + 2] = Math.min(255, col.b * 255); array[i * 4 + 3] = 255;
}
export const merge = (parts) => mergeGeometries(parts);

export function blob(r, detail, jitter, seed, at = [0, 0, 0], squash = [1, 1, 1]) {
  const g = new THREE.IcosahedronGeometry(1, detail), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { // the shift is hashed from the direction, so shared corners stay joined
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), h = Math.sin(Math.round(x * 50) * 12.98 + Math.round(y * 50) * 78.23 + Math.round(z * 50) * 37.7 + seed) * 43758.5453;
    const k = r * (1 + (h - Math.floor(h) - 0.5) * 2 * jitter);
    p.setXYZ(i, x * k * squash[0] + at[0], y * k * squash[1] + at[1], z * k * squash[2] + at[2]);
  }
  return g;
}
export function stick(a, b, ra, rb, sides = 5) {
  const d = new THREE.Vector3().subVectors(b, a), g = new THREE.CylinderGeometry(rb, ra, d.length(), sides, 1, true);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()));
  return g.translate(a.x + d.x / 2, a.y + d.y / 2, a.z + d.z / 2);
}

// Fractal tree: recursive branching, one leaf blob per terminal twig. Height is normalised to 1.
function fractalTree({ depth, kids, spread, length, leaf, squash, colours, bark, crown, seed }) {
  const rnd = mulberry32(seed), wood = [], leaves = [];
  const grow = (base, dir, len, rad, d) => {
    const tip = base.clone().addScaledVector(dir, len);
    wood.push(stick(base, tip, rad, rad * 0.6));
    if (d === 0) { leaves.push(blob(leaf * lerp(0.85, 1.15, rnd()), 0, 0.16, seed + leaves.length, tip.toArray(), squash)); return; }
    const turn = rnd() * 6.28;
    for (let i = 0; i < kids; i++) {
      const a = turn + (i / kids) * 6.283 + (rnd() - 0.5) * 0.5, s = spread * lerp(0.8, 1.2, rnd());
      grow(tip, dir.clone().add(new THREE.Vector3(Math.cos(a) * s, 0.12, Math.sin(a) * s)).normalize(), len * lerp(0.62, 0.8, rnd()), rad * 0.62, d - 1);
    }
  };
  grow(new THREE.Vector3(0, -0.05, 0), new THREE.Vector3(0, 1, 0), length, 0.045, depth);
  if (crown) leaves.push(blob(crown.r, 1, 0.13, seed + 40, [0, crown.y, 0], squash));
  const top = new THREE.Color(colours[1]), low = new THREE.Color(colours[0]), leavesGeometry = merge(leaves);
  leavesGeometry.computeBoundingBox(); const { min, max } = leavesGeometry.boundingBox;
  const g = merge([
    paint(merge(wood), bark, 0.12, seed),
    paint(leavesGeometry, (m, r) => low.clone().lerp(top, Math.min(1, Math.max(0, (m.y - min.y) / (max.y - min.y) + (r() - 0.5) * 0.25))), 0.1, seed),
  ]);
  return g.scale(1 / max.y, 1 / max.y, 1 / max.y);
}

/** Each family is a list of variants, each variant a pair: near geometry, far geometry with the same outline. */
export function treeFamilies() {
  const far = (low, high, y, r, squash, seed) => merge([
    paint(stick(new THREE.Vector3(0, -0.05, 0), new THREE.Vector3(0, y, 0), 0.03, 0.02, 3), '#7a5a42'),
    paint(blob(r, 0, 0.12, seed, [0, y, 0], squash), (m) => new THREE.Color(low).lerp(new THREE.Color(high), Math.min(1, Math.max(0, (m.y - y) / r * 0.6 + 0.5))), 0.1, seed),
  ]);
  const shrub = paint(blob(0.55, 0, 0.2, 2, [0, 0.35, 0], [1.25, 0.9, 1.25]), (m) => new THREE.Color('#35682f').lerp(new THREE.Color('#7fae4c'), Math.max(0, m.y * 1.1 - 0.1)), 0.12, 4);
  return {
    feuillu: [
      [fractalTree({ depth: 1, kids: 3, spread: 1.1, length: 0.42, leaf: 0.27, squash: [1.1, 0.85, 1.1], colours: ['#2f6a35', '#8fc04c'], bark: '#7a5a42', crown: { r: 0.4, y: 0.78 }, seed: 3 }), far('#2f6a35', '#86b84a', 0.62, 0.42, [1.1, 0.9, 1.1], 3)],
      [fractalTree({ depth: 1, kids: 4, spread: 1.4, length: 0.36, leaf: 0.26, squash: [1.15, 0.8, 1.1], colours: ['#28603a', '#7fb552'], bark: '#7a5a42', crown: { r: 0.36, y: 0.7 }, seed: 8 }), far('#28603a', '#78ae50', 0.6, 0.43, [1.15, 0.9, 1.1], 8)],
    ],
    fruitier: [[fractalTree({ depth: 2, kids: 2, spread: 0.85, length: 0.36, leaf: 0.24, squash: [1, 0.85, 1], colours: ['#5f8450', '#b3c67a'], bark: '#6b4a3a', seed: 21 }), far('#5f8450', '#a8bd74', 0.65, 0.38, [1.1, 0.9, 1.1], 21)]],
    conifère: [[fractalTree({ depth: 1, kids: 4, spread: 1.0, length: 0.55, leaf: 0.22, squash: [1.3, 0.6, 1.3], colours: ['#1f4f3a', '#5a9150'], bark: '#8a5a40', crown: { r: 0.3, y: 0.98 }, seed: 13 }), far('#1f4f3a', '#568c4e', 0.74, 0.36, [1.15, 0.7, 1.15], 13)]],
    haie: [[shrub, shrub]],
  };
}

// One stretch of a planted row: a ridge pinched between tufts. `tufts` = 2 up close, 0 (plain prism) far away.
export function rowSegment(length, width, height, tufts, low, high, seed = 9) {
  const rnd = mulberry32(seed), spans = Math.max(1, tufts * 2), ring = (s) => {
    const k = tufts ? (s % 2 ? 1 : 0.5) : 0.85, j = s === 0 || s === spans ? 0 : 0.12, x = (s / spans - 0.5) * length + (rnd() - 0.5) * j * 2;
    return [[-0.5, 0], [-0.42, 0.62], [0, 1], [0.42, 0.62], [0.5, 0]].map(([z, y]) => new THREE.Vector3(x, y * height * k, z * width * lerp(1, k, 0.75) + (rnd() - 0.5) * j));
  };
  const v = [], rings = Array.from({ length: spans + 1 }, (_, s) => ring(s));
  for (let s = 0; s < spans; s++) for (let i = 0; i < 4; i++) { const [a, b, d, e] = [rings[s][i], rings[s][i + 1], rings[s + 1][i], rings[s + 1][i + 1]]; v.push(a, b, d, b, e, d); }
  const A = new THREE.Color(low), B = new THREE.Color(high);
  return paint(new THREE.BufferGeometry().setFromPoints(v), (m) => A.clone().lerp(B, Math.min(1, (m.y / height) * 1.5)), 0.14, seed);
}
