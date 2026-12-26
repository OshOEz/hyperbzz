// Pure maths, no three.js: turns the outlines of a tile into a "control map" for texture splatting, one texel per metre.
// Edges are stored as signed distances (positive inside), so that a one-metre map still gives a sharp two-metre path.
import { bounds, clamp, spans } from './tile.js';

export const REACH = 4, BANK = 16; // metres covered by one signed distance channel; BANK for the river, whose green belt is wide

export function landCover(tile, fields) {
  const { w, d } = tile, n = w * d, layer = (reach) => Object.assign(new Float32Array(n).fill(-reach), { reach });
  const out = { w, d, paved: layer(REACH), path: layer(REACH), wood: layer(REACH), river: layer(BANK), field: layer(REACH), dry: layer(REACH), id: new Uint8Array(n) };

  // Calls visit(texel, distance to the segment) for every texel closer than `reach`.
  const segment = ([ax, az], [bx, bz], reach, visit) => {
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-9, lo = (a, b, half) => Math.floor(Math.min(a, b) - reach + half), hi = (a, b, half) => Math.ceil(Math.max(a, b) + reach + half);
    for (let j = Math.max(0, lo(az, bz, d / 2)); j < Math.min(d, hi(az, bz, d / 2)); j++) for (let i = Math.max(0, lo(ax, bx, w / 2)); i < Math.min(w, hi(ax, bx, w / 2)); i++) {
      const x = i + 0.5 - w / 2 - ax, z = j + 0.5 - d / 2 - az, t = clamp((x * dx + z * dz) / l2, 0, 1), q = Math.hypot(x - t * dx, z - t * dz); if (q < reach) visit(j * w + i, q);
    }
  };
  const line = (map, points, half) => { for (let k = 1; k < points.length; k++) segment(points[k - 1], points[k], map.reach + half, (i, q) => { map[i] = Math.max(map[i], half - q); }); };
  const zone = (map, rings, id = 0) => {
    const edge = new Map(), box = bounds(rings);
    for (const r of rings) r.forEach((a, k) => segment(a, r[(k + 1) % r.length], map.reach, (i, q) => { if (q < (edge.get(i) ?? Infinity)) edge.set(i, q); }));
    const inner = new Set();
    for (let j = Math.max(0, Math.floor(box[1] + d / 2)); j < Math.min(d, Math.ceil(box[3] + d / 2)); j++) for (const [a, b] of spans(rings, [1, 0], j + 0.5 - d / 2)) {
      for (let i = Math.max(0, Math.ceil(a + w / 2 - 0.5)); i < Math.min(w, b + w / 2 - 0.5); i++) { const k = j * w + i, q = edge.get(k); if (q !== undefined) inner.add(k); map[k] = Math.max(map[k], q ?? map.reach); if (id) out.id[k] = id; }
    }
    for (const [k, q] of edge) if (!inner.has(k)) map[k] = Math.max(map[k], -q);
  };

  for (const { rings } of tile.woods) zone(out.wood, rings);
  if (fields.length > 255) throw new Error('more than 255 fields: the identifier no longer fits in one byte');
  fields.forEach(({ rings }, i) => zone(out.field, rings, i + 1));
  for (const { width, level, line: points, kind } of tile.roads) if (level < 1) line(width > 0 ? out.paved : out.path, points, (width || (/Sentier/.test(kind) ? 1.2 : 2.5)) / 2);
  for (const { permanent, line: points } of tile.streams) line(permanent ? out.river : out.dry, points, permanent ? 2 : 1.4);
  for (const { rings } of tile.basins) zone(out.river, rings);
  return out;
}

/** Packs up to four distance layers into bytes: 128 = on the edge. */
export function pack(maps) {
  const n = maps[0].length, k = maps.length, out = new Uint8Array(n * k);
  maps.forEach((m, c) => { for (let i = 0; i < n; i++) out[i * k + c] = Math.round(clamp(m[i] / m.reach * 0.5 + 0.5, 0, 1) * 255); });
  return out;
}
