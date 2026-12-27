// Pure maths on a tile, no three.js: this file also runs under node (see outils/check.mjs).
// World axes: x = east, z = south, y = up, in metres, centred on the tile. y = 0 is REF_ALTITUDE.
export const REF_ALTITUDE = 560;

export function mulberry32(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const smoothstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

export class Grid {
  constructor(cols, rows, step, y) { Object.assign(this, { cols, rows, step, y, w: (cols - 1) * step, d: (rows - 1) * step }); }
  x(i) { return i * this.step - this.w / 2; }
  z(j) { return j * this.step - this.d / 2; }
  // Same two triangles per cell as the mesh, split along the (i,j)-(i+1,j+1) diagonal.
  height(x, z) {
    const u = clamp((x + this.w / 2) / this.step, 0, this.cols - 1.00001), v = clamp((z + this.d / 2) / this.step, 0, this.rows - 1.00001);
    const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * this.cols + i, { y, cols } = this, h00 = y[k], h11 = y[k + cols + 1];
    return a > b ? h00 + (y[k + 1] - h00) * a + (h11 - y[k + 1]) * b : h00 + (y[k + cols] - h00) * b + (h11 - y[k + cols]) * a;
  }
}

/** Reads the E3 tile (format hyperbzz-tile/0). Codes and names are kept as the data gives them. */
export function decode(doc) {
  if (doc.format !== 'hyperbzz-tile/0') throw new Error(`format de tronçon inconnu : ${doc.format}`);
  const { xy_step: s, height_step: hs, size: [w, d], tables: T, relief } = doc;
  const rings = (list) => list.map((ring) => { let x = 0, y = 0; const out = []; for (let i = 0; i < ring.length; i += 2) { x += ring[i]; y += ring[i + 1]; out.push([x * s - w / 2, d / 2 - y * s]); } return out; });
  const { cols, z: dz, base, step, z_step: zs } = relief, rows = dz.length / cols, y = new Float32Array(dz.length), up = new Int32Array(cols).fill(base);
  for (let j = 0, k = 0; j < rows; j++) for (let i = 0, run = 0; i < cols; i++, k++) { run += dz[k]; up[i] += run; y[k] = up[i] * zs - REF_ALTITUDE; }
  const trees = [];
  for (let i = 0, x = 0, q = 0; i < doc.trees.length; i += 3) { x += doc.trees[i]; q += doc.trees[i + 1]; trees.push({ x: x * s - w / 2, z: d / 2 - q * s, height: doc.trees[i + 2] * hs }); }
  return {
    w, d, trees, ground: new Grid(cols, rows, step, y),
    buildings: doc.buildings.map(([k, h, r]) => ({ kind: T.buildings[k], height: h * hs, rings: rings(r) })),
    streams: doc.water_lines.map(([k, p, c, f, r]) => ({ kind: T.water_lines[k], permanent: T.water_lines[p] === 'Permanent', width: T.water_lines[c], flow: T.water_lines[f], line: rings(r)[0] })),
    basins: doc.water_areas.map(([k, p, r]) => ({ kind: T.water_areas[k], permanent: T.water_areas[p] === 'Permanent', rings: rings(r) })),
    crops: doc.crops.map(([c, r]) => ({ code: T.crops[c].slice(0, 3), rings: rings(r) })),
    woods: doc.woods.map(([k, h, n, r]) => ({ kind: T.woods[k], height: h * hs, trees: n, rings: rings(r) })),
    hedges: doc.hedges.map(([h, n, r]) => ({ height: h * hs, trees: n, line: rings(r)[0] })),
    roads: doc.roads.map(([k, width, l, r]) => ({ kind: T.roads[k], width: width * hs, level: +T.roads[l], line: rings(r)[0] })),
  };
}

/** Resamples a square north-up grid of E1 (local metres around lat/lon) into the axes of the tile. */
export function resample(src, tile, side, step) {
  const { e, n, convergence } = tile, c = Math.cos(convergence), q = Math.sin(convergence), cells = side / step + 1;
  const from = new Grid(src.n, src.n, src.side / (src.n - 1), Float32Array.from(src.z, (dm) => dm / 10 - REF_ALTITUDE)), out = new Grid(cells, cells, step, new Float32Array(cells * cells));
  for (let j = 0, k = 0; j < cells; j++) for (let i = 0; i < cells; i++, k++) { const x = out.x(i), z = out.z(j); out.y[k] = from.height(e + x * c - z * q, -n + x * q + z * c); }
  return out;
}

export const inside = (rings, x, z) => { // even-odd rule, so holes need no special case
  let odd = false;
  for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) odd = !odd;
  return odd;
};
export const bounds = (rings) => { const b = [Infinity, Infinity, -Infinity, -Infinity]; for (const [x, z] of rings[0]) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], z); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], z); } return b; };
export const area = (r) => Math.abs(r.reduce((s, [x, z], i) => { const [a, b] = r[(i + 1) % r.length]; return s + x * b - a * z; }, 0) / 2);

/** Unit vector along the narrowest strip that holds the ring: the row axis that needs the fewest rows. */
export function longAxis(ring) {
  let best = [1, 0], width = Infinity;
  ring.forEach(([x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length], l = Math.hypot(a - x, b - z); if (l < 1) return;
    const ux = (a - x) / l, uz = (b - z) / l, side = ring.map(([p, q]) => q * ux - p * uz), w = Math.max(...side) - Math.min(...side);
    if (w < width - 0.01) { width = w; best = [ux, uz]; }
  });
  return best;
}

/** Pieces of the line v = `v` that lie inside the rings, as [u0, u1] pairs along (ux, uz). */
export function spans(rings, [ux, uz], v) {
  const cuts = [];
  for (const r of rings) r.forEach(([x, z], i) => {
    const [a, b] = r[(i + 1) % r.length], v0 = z * ux - x * uz - v, v1 = b * ux - a * uz - v;
    if (v0 > 0 !== v1 > 0) { const t = v0 / (v0 - v1); cuts.push(lerp(x * ux + z * uz, a * ux + b * uz, t)); }
  });
  cuts.sort((a, b) => a - b);
  return Array.from({ length: cuts.length >> 1 }, (_, i) => [cuts[2 * i], cuts[2 * i + 1]]);
}

// Keeps the part of a convex polygon where f(p) >= 0. Vertices are [x, z, ...attributes], all interpolated.
export function clip(poly, f) {
  const out = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length], a = f(p), b = f(q);
    if (a >= 0) out.push(p);
    if (a >= 0 !== b >= 0) out.push(p.map((v, k) => lerp(v, q[k], a / (a - b))));
  });
  return out;
}
/** Cuts a triangle along the facets of the relief, so that a flat drawing lies exactly on them. emit(polygon, facet index). */
export function drape(grid, tri, emit) {
  const { step: s, w, d, cols, rows } = grid, xs = tri.map((p) => p[0]), zs = tri.map((p) => p[1]);
  const cell = (v, half, n) => clamp(Math.floor((v + half) / s), 0, n - 2);
  for (let j = cell(Math.min(...zs), d / 2, rows); j <= cell(Math.max(...zs), d / 2, rows); j++) {
    const z0 = grid.z(j), row = clip(clip(tri, (p) => p[1] - z0), (p) => z0 + s - p[1]);
    if (row.length > 2) for (let i = cell(Math.min(...xs), w / 2, cols); i <= cell(Math.max(...xs), w / 2, cols); i++) {
      const x0 = grid.x(i), quad = clip(clip(row, (p) => p[0] - x0), (p) => x0 + s - p[0]);
      if (quad.length < 3) continue;
      for (const side of [1, -1]) { const part = clip(quad, (p) => side * (p[0] - x0 - p[1] + z0)); if (part.length > 2 && area(part) > 1e-3) emit(part, 2 * (j * (cols - 1) + i) + (side < 0)); }
    }
  }
}
/** A polyline as mitred quads: offsets (in metres, to the right of the way) give the columns. Returns rows of points with their direction. */
export function ribbon(line, offsets, overlap = 0) {
  const p = line.filter((q, i) => !i || Math.hypot(q[0] - line[i - 1][0], q[1] - line[i - 1][1]) > 0.05), n = p.length;
  if (n < 2) return [];
  const dir = p.slice(1).map((q, i) => { const l = Math.hypot(q[0] - p[i][0], q[1] - p[i][1]); return [(q[0] - p[i][0]) / l, (q[1] - p[i][1]) / l]; });
  return p.map(([x, z], i) => {
    const a = dir[Math.max(i - 1, 0)], b = dir[Math.min(i, n - 2)], l = Math.hypot(a[0] + b[0], a[1] + b[1]) || 1, t = [(a[0] + b[0]) / l, (a[1] + b[1]) / l];
    const stretch = 1 / Math.max(0.5, t[0] * a[0] + t[1] * a[1]), end = i === 0 ? -overlap : i === n - 1 ? overlap : 0; // mitre, capped at twice the width
    return { t, at: offsets.map((o) => [x + t[0] * end - t[1] * o * stretch, z + t[1] * end + t[0] * o * stretch]) };
  });
}

/** Walks a line and returns points every `gap` metres. */
export function along(line, gap) {
  const out = []; let left = gap / 2;
  for (let i = 1; i < line.length; i++) { const [x, z] = line[i - 1], [a, b] = line[i], l = Math.hypot(a - x, b - z); for (; left < l; left += gap) out.push([lerp(x, a, left / l), lerp(z, b, left / l)]); left -= l; }
  return out;
}
export const lengthOf = (line) => line.slice(1).reduce((s, [a, b], i) => s + Math.hypot(a - line[i][0], b - line[i][1]), 0);
