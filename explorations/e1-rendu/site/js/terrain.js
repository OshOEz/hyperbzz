// Pure terrain maths, no three.js: this file also runs under node (see outils/check.mjs).
// Axes: x = east, z = south, y = up, in metres. y = 0 is the reference altitude below.
export const REF_ALTITUDE = 590;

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
  constructor({ side, n, z }) {
    this.side = side; this.n = n; this.step = side / (n - 1);
    this.y = Float32Array.from(z, (dm) => dm / 10 - REF_ALTITUDE);
  }
  x(i) { return i * this.step - this.side / 2; }
  // Same two triangles per cell as the mesh, split along the (i,j)-(i+1,j+1) diagonal.
  height(x, z) {
    const u = clamp((x + this.side / 2) / this.step, 0, this.n - 1.0001);
    const v = clamp((z + this.side / 2) / this.step, 0, this.n - 1.0001);
    const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * this.n + i, y = this.y;
    const h00 = y[k], h11 = y[k + this.n + 1];
    return a > b
      ? h00 + (y[k + 1] - h00) * a + (h11 - y[k + 1]) * b
      : h00 + (y[k + this.n] - h00) * b + (h11 - y[k + this.n]) * a;
  }
  slope(x, z, d = this.step) {
    return Math.hypot(this.height(x + d, z) - this.height(x - d, z), this.height(x, z + d) - this.height(x, z - d)) / (2 * d);
  }
}

// Priority flood from the lowest edge point: every cell learns which neighbour leads to the outlet
// over the lowest possible sill. Following those pointers from the head of the valley draws the thalweg.
export function traceThalweg(grid) {
  const { n, y } = grid, parent = new Int32Array(n * n).fill(-2), heap = [];
  const push = (k, h) => {
    let c = heap.push([h, k]) - 1;
    while (c > 0) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      for (let p = 0; ;) {
        let c = 2 * p + 1; if (c >= heap.length) break;
        if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
        if (heap[p][0] <= heap[c][0]) break;
        [heap[p], heap[c]] = [heap[c], heap[p]]; p = c;
      }
    }
    return top;
  };
  let outlet = 0, head = 0;
  for (let k = 0; k < n * n; k++) if ((k % n === 0 || k >= n * (n - 1)) && y[k] < y[outlet]) outlet = k;
  for (let i = 1; i < n; i++) if (y[i] < y[head]) head = i; // lowest point of the north edge
  parent[outlet] = -1; push(outlet, y[outlet]);
  while (heap.length) {
    const [h, k] = pop(), i = k % n, j = (k - i) / n;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const a = i + di, b = j + dj, q = b * n + a;
      if (a < 0 || b < 0 || a >= n || b >= n || parent[q] !== -2) continue;
      parent[q] = k; push(q, Math.max(h, y[q]));
    }
  }
  const pts = [];
  for (let k = head; k >= 0; k = parent[k]) pts.push([grid.x(k % n), grid.x(Math.floor(k / n))]);
  return pts;
}

// Smooths the thalweg, gives it a water level that never rises downstream, and digs its bed in the grid.
export function carveRiver(grid) {
  let pts = traceThalweg(grid);
  for (let pass = 0; pass < 14; pass++) pts = pts.map((p, i) => (i === 0 || i === pts.length - 1 ? p
    : [(pts[i - 1][0] + 2 * p[0] + pts[i + 1][0]) / 4, (pts[i - 1][1] + 2 * p[1] + pts[i + 1][1]) / 4]));
  let level = Infinity;
  const river = pts.map(([x, z]) => ({ x, z, y: (level = Math.min(level, grid.height(x, z) - 0.6)) }));
  for (let pass = 0; pass < 30; pass++) for (let i = 1; i < river.length - 1; i++) river[i].y = (river[i - 1].y + 2 * river[i].y + river[i + 1].y) / 4;
  river.forEach((p, i) => {
    const a = river[Math.max(i - 1, 0)], b = river[Math.min(i + 1, river.length - 1)], l = Math.hypot(b.x - a.x, b.z - a.z);
    p.tx = (b.x - a.x) / l; p.tz = (b.z - a.z) / l; p.fall = Math.max(0, (a.y - b.y) / l);
  });
  grid.riverDistance = new Float32Array(grid.n ** 2);
  for (let j = 0, k = 0; j < grid.n; j++) for (let i = 0; i < grid.n; i++, k++) {
    const x = grid.x(i), z = grid.x(j), { d, p } = nearestOnRiver(river, x, z);
    grid.riverDistance[k] = d;
    const edge = smoothstep(0, 60, grid.side / 2 - Math.max(Math.abs(x), Math.abs(z)));
    if (d > 34 || edge === 0) continue;
    // Full depth out to 0.75 grid step, so that a vertex is always dug; the shoreline is where the ground crosses the water.
    const bed = p.y - 2.4 + 3.6 * smoothstep(grid.step * 0.75, 17, d);
    const target = lerp(bed, Math.max(grid.y[k], p.y + 1.2), smoothstep(12, 34, d));
    grid.y[k] = lerp(grid.y[k], target, edge);
  }
  return river;
}

export function nearestOnRiver(river, x, z) {
  let d = Infinity, p = river[0];
  for (const q of river) { const e = (q.x - x) ** 2 + (q.z - z) ** 2; if (e < d) { d = e; p = q; } }
  return { d: Math.sqrt(d), p };
}

// Nested grids: the outer rows of `inner` slide onto the edges of the coarser `outer`, so both meshes meet.
export function stitch(inner, outer, rows = 5) {
  const { n, y } = inner;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const e = Math.min(i, j, n - 1 - i, n - 1 - j);
    if (e < rows) y[j * n + i] = lerp(outer.height(inner.x(i), inner.x(j)), y[j * n + i], e / rows);
  }
}

// Rectangular parcels on the flat parts of the plateau, aligned with the valley like the real ones.
export const CROPS = ['lavande', 'lavande', 'blé', 'lavande', 'labour', 'lavande', 'blé', 'pré'];
export function layParcels(grid, river, seed = 7) {
  const rnd = mulberry32(seed), parcels = [];
  // One block per side of the valley: origin, then heading of the rows.
  for (const [ox, oz, angle, side] of [[-330, -330, 0.86, -1], [420, 330, 0.98, 1]]) {
    const ux = Math.sin(angle), uz = -Math.cos(angle), vx = -uz, vz = ux;
    const at = (u, v) => [ox + ux * u + vx * v, oz + uz * u + vz * v];
    for (let v = -1100; v < 1100;) {
      const w = lerp(62, 118, rnd());
      for (let u = -1300 + rnd() * 120; u < 1300;) {
        let len = lerp(110, 250, rnd());
        const fits = (l) => {
          for (let a = 0; a <= 1; a += 0.125) for (let b = 0; b <= 1; b += 0.2) {
            const [x, z] = at(u + a * l, v + b * w);
            if (Math.abs(x) > 925 || Math.abs(z) > 925 || grid.slope(x, z, 14) > 0.13) return false;
            const { d, p } = nearestOnRiver(river, x, z);
            if (d < 60 || Math.sign((x - p.x) * p.tz - (z - p.z) * p.tx) !== side) return false;
          }
          return true;
        };
        while (len > 60 && !fits(len)) len -= 30;
        if (len > 60) {
          const [cx, cz] = at(u + len / 2, v + w / 2);
          parcels.push({ cx, cz, ux, uz, vx, vz, len: len - 9, w: w - 9, crop: CROPS[Math.floor(rnd() * CROPS.length)] });
          u += len;
        } else u += 34;
      }
      v += w;
    }
  }
  return parcels;
}
export function inParcel(p, x, z, margin = 0) {
  const dx = x - p.cx, dz = z - p.cz;
  return Math.abs(dx * p.ux + dz * p.uz) < p.len / 2 + margin && Math.abs(dx * p.vx + dz * p.vz) < p.w / 2 + margin;
}
