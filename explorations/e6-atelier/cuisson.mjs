// Dense model -> phone model: simplify the shape, unwrap it again, bake the original look into new textures.
// Needed because Meshy's dense models have thousands of tiny UV islands, which stop any UV-preserving simplifier.
import * as watlas from 'watlas';
import { MeshoptSimplifier } from 'meshoptimizer';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const at = (array, i) => [array[3 * i], array[3 * i + 1], array[3 * i + 2]];

/** Directions of +U and of the top of the image (-V) on a triangle: the glTF tangent space. Null when its UVs are flat. */
function tangents([p0, p1, p2], [t0, t1, t2]) {
  const e1 = sub(p1, p0), e2 = sub(p2, p0), [u1, v1, u2, v2] = [t1[0] - t0[0], t1[1] - t0[1], t2[0] - t0[0], t2[1] - t0[1]];
  const det = u1 * v2 - u2 * v1;
  return Math.abs(det) < 1e-14 ? null : [e1.map((v, j) => (v * v2 - e2[j] * v1) / det), e1.map((v, j) => (v * u2 - e2[j] * u1) / det)];
}

/** Spreads sample points over the source surface, each with its normal and its texel colours. */
function scatter({ indices, position, normal, uv }, maps, normalMap, wanted = 2e6) {
  const triangles = indices.length / 3;
  const areas = new Float32Array(triangles);
  let total = 0;
  for (let t = 0; t < triangles; t++) {
    const [a, b, c] = [0, 1, 2].map((k) => at(position, indices[3 * t + k]));
    total += areas[t] = Math.hypot(...cross(sub(b, a), sub(c, a))) / 2;
  }
  const perSample = total / wanted;
  let count = 0;
  for (let t = 0; t < triangles; t++) count += Math.max(1, Math.ceil(areas[t] / perSample));

  const points = new Float32Array(3 * count), normals = new Float32Array(3 * count);
  const colors = maps.map(() => new Uint8Array(3 * count));
  let n = 0;
  for (let t = 0; t < triangles; t++) {
    const k = Math.max(1, Math.ceil(areas[t] / perSample));
    const [a, b, c] = indices.subarray(3 * t, 3 * t + 3);
    const frame = normalMap && tangents([a, b, c].map((i) => at(position, i)), [a, b, c].map((i) => [uv[2 * i], uv[2 * i + 1]]));
    for (let s = 0; s < k; s++, n++) {
      let u = 1 / 3, v = 1 / 3;
      if (k > 1) { // R2 low-discrepancy sequence folded into the triangle
        u = (0.5 + s * 0.7548776662) % 1; v = (0.5 + s * 0.5698402910) % 1;
        if (u + v > 1) { u = 1 - u; v = 1 - v; }
      }
      const w = 1 - u - v;
      for (let j = 0; j < 3; j++) {
        points[3 * n + j] = w * position[3 * a + j] + u * position[3 * b + j] + v * position[3 * c + j];
        normals[3 * n + j] = w * normal[3 * a + j] + u * normal[3 * b + j] + v * normal[3 * c + j];
      }
      const tu = w * uv[2 * a] + u * uv[2 * b] + v * uv[2 * c], tv = w * uv[2 * a + 1] + u * uv[2 * b + 1] + v * uv[2 * c + 1];
      if (frame) {
        const N = unit(at(normals, n)), [x, y, z] = [...readTexel(normalMap, tu, tv)].map((v) => v / 127.5 - 1);
        const [T, B] = frame.map((axis) => unit(sub(axis, N.map((v) => v * dot(axis, N)))));
        normals.set(unit(N.map((v, j) => x * T[j] + y * B[j] + z * v)), 3 * n);
      }
      maps.forEach((map, m) => colors[m].set(readTexel(map, tu, tv), 3 * n));
    }
  }
  return { points, normals, colors, spacing: Math.sqrt(total / count), area: total };
}

/** Reads one RGB texel of a raw image at glTF texture coordinates (origin at the top left). */
export function readTexel({ data, width, height }, u, v) {
  const x = Math.min(width - 1, Math.floor((u - Math.floor(u)) * width));
  const y = Math.min(height - 1, Math.floor((v - Math.floor(v)) * height));
  const o = 3 * (y * width + x);
  return data.subarray(o, o + 3);
}

/** Uniform grid over the samples; `around` returns the averaged samples closest to a point. */
function buildGrid({ points, normals, colors, spacing }, radius) {
  const count = points.length / 3;
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < points.length; i++) { const j = i % 3; min[j] = Math.min(min[j], points[i]); max[j] = Math.max(max[j], points[i]); }
  // At most about 16 million cells, or the grid itself fills the memory on a dense model.
  const cell = Math.max(spacing * 3, radius, Math.cbrt((max[0] - min[0]) * (max[1] - min[1]) * (max[2] - min[2]) / 16e6));
  const size = min.map((m, j) => Math.floor((max[j] - m) / cell) + 1);
  const cellOf = (x, y, z) => x + size[0] * (y + size[1] * z);
  const keyOf = (i) => cellOf(...min.map((m, j) => Math.floor((points[3 * i + j] - m) / cell)));
  const starts = new Uint32Array(size[0] * size[1] * size[2] + 1);
  for (let i = 0; i < count; i++) starts[keyOf(i) + 1]++;
  for (let i = 1; i < starts.length; i++) starts[i] += starts[i - 1];
  const next = starts.slice(), order = new Uint32Array(count);
  for (let i = 0; i < count; i++) order[next[keyOf(i)]++] = i;

  const found = [], distances = [];
  return function around(p, n) {
    const c = p.map((v, j) => Math.floor((v - min[j]) / cell));
    let best = Infinity, nearest = 0;
    // Widen the search ring by ring: the simplified surface may lie a few cells away from the original.
    for (let ring = 1; ring <= 12 && best === Infinity; ring++) {
      found.length = distances.length = 0;
      for (let z = Math.max(0, c[2] - ring); z <= Math.min(size[2] - 1, c[2] + ring); z++)
        for (let y = Math.max(0, c[1] - ring); y <= Math.min(size[1] - 1, c[1] + ring); y++)
          for (let x = Math.max(0, c[0] - ring); x <= Math.min(size[0] - 1, c[0] + ring); x++) {
            const k = cellOf(x, y, z);
            for (let o = starts[k]; o < starts[k + 1]; o++) {
              const i = order[o];
              // Same side only, so that a thin sheet does not receive the colours of its other face.
              if (normals[3 * i] * n[0] + normals[3 * i + 1] * n[1] + normals[3 * i + 2] * n[2] < 0.2) continue;
              const d = Math.hypot(points[3 * i] - p[0], points[3 * i + 1] - p[1], points[3 * i + 2] - p[2]);
              found.push(i); distances.push(d);
              if (d < best) { best = d; nearest = i; }
            }
          }
    }
    if (best === Infinity) return null;
    const normal = [0, 0, 0], rgb = colors.map(() => [0, 0, 0]);
    let hits = 0;
    for (let k = 0; k < found.length; k++) {
      const i = found[k];
      // Around the nearest sample, not around `p`: far from the surface, that would average a wide cap and blur the image.
      if (Math.hypot(points[3 * i] - points[3 * nearest], points[3 * i + 1] - points[3 * nearest + 1], points[3 * i + 2] - points[3 * nearest + 2]) > radius) continue;
      hits++;
      for (let j = 0; j < 3; j++) {
        normal[j] += normals[3 * found[k] + j];
        colors.forEach((source, m) => { rgb[m][j] += source[3 * found[k] + j]; });
      }
    }
    return { normal: unit(normal), rgb: rgb.map((sum) => sum.map((v) => v / hits)) };
  };
}

/** Fills the empty texels next to the charts, so that mipmaps do not pull the background in. */
function dilate(images, filled, size, steps = 8) {
  for (let step = 0; step < steps; step++) {
    const before = filled.slice();
    for (let i = 0; i < size * size; i++) {
      if (before[i]) continue;
      const x = i % size;
      const from = [x > 0 && i - 1, x < size - 1 && i + 1, i - size, i + size].find((k) => k !== false && before[k]);
      if (from === undefined) continue;
      filled[i] = 1;
      for (const image of images) image.copyWithin(3 * i, 3 * from, 3 * from + 3);
    }
  }
}

/**
 * @param source { indices, position, normal, uv } typed arrays of one primitive
 * @param maps raw RGB images: [base colour, metallic-roughness?]
 * @param options.normalMap the source's own normal map, a raw RGB image, if it has one
 * @returns the light geometry, and raw RGB images: baked maps in the same order, then the normal map
 */
export async function bake(source, maps, { triangles, size, normalMap }) {
  await MeshoptSimplifier.ready;
  await watlas.Initialize();

  // 1. Shape: weld by position only, then simplify while watching the base colour, which keeps stripes and eyes sharp.
  const remap = MeshoptSimplifier.generatePositionRemap(source.position, 3);
  const welded = source.indices.map((i) => remap[i]);
  const colors = new Float32Array(source.position.length);
  for (let i = 0; i < colors.length / 3; i++) {
    const [r, g, b] = readTexel(maps[0], source.uv[2 * i], source.uv[2 * i + 1]);
    colors.set([r / 255, g / 255, b / 255], 3 * i);
  }
  const [reduced] = MeshoptSimplifier.simplifyWithAttributes(
    welded, source.position, 3, colors, 3, [0.1, 0.1, 0.1], null, triangles * 3, 0.1, ['Permissive', 'Prune']);
  // Fur gives a non-manifold surface: without `Permissive` a 3.9 million triangle model stops at 730,000.
  if (reduced.length > 6 * triangles) throw new Error(`simplification arrêtée à ${reduced.length / 3} triangles`);
  const [compact, vertexCount] = MeshoptSimplifier.compactMesh(reduced);
  const position = new Float32Array(3 * vertexCount);
  compact.forEach((to, from) => { if (to !== 0xffffffff) position.set(source.position.subarray(3 * from, 3 * from + 3), 3 * to); });

  const normal = new Float32Array(3 * vertexCount);
  for (let t = 0; t < reduced.length; t += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => at(position, reduced[t + k]));
    const face = cross(sub(b, a), sub(c, a));
    for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) normal[3 * reduced[t + k] + j] += face[j];
  }
  for (let i = 0; i < vertexCount; i++) normal.set(unit(at(normal, i)), 3 * i);

  // 2. New UVs.
  const atlas = new watlas.Atlas();
  atlas.addMesh({
    vertexCount, vertexPositionData: position, vertexPositionStride: 12, vertexNormalData: normal, vertexNormalStride: 12,
    indexData: reduced, indexCount: reduced.length,
  });
  atlas.generate({}, { padding: 4, resolution: size, bilinear: true });
  const mesh = atlas.getMesh(0), out = {
    indices: new Uint32Array(mesh.indexCount), position: new Float32Array(3 * mesh.vertexCount),
    normal: new Float32Array(3 * mesh.vertexCount), uv: new Float32Array(2 * mesh.vertexCount),
  };
  mesh.getIndexArray(out.indices);
  const side = Math.max(atlas.width, atlas.height);
  for (let i = 0; i < mesh.vertexCount; i++) {
    const { uv, xref } = mesh.getVertex(i);
    out.uv.set([uv[0] / side, uv[1] / side], 2 * i);
    out.position.set(at(position, xref), 3 * i);
    out.normal.set(at(normal, xref), 3 * i);
  }
  const charts = atlas.chartCount;

  if (atlas.atlasCount !== 1) throw new Error(`dépliage en ${atlas.atlasCount} pages, une seule attendue`);
  atlas.delete();

  // 3. Bake.
  const samples = scatter(source, maps, normalMap);
  const around = buildGrid(samples, Math.sqrt(samples.area / (size * size)) * 0.7);
  const images = [...maps, null].map(() => Buffer.alloc(3 * size * size, 128)), filled = new Uint8Array(size * size);
  for (let t = 0; t < out.indices.length; t += 3) {
    const ids = out.indices.subarray(t, t + 3);
    const [p0, p1, p2] = [...ids].map((i) => at(out.position, i)), [n0, n1, n2] = [...ids].map((i) => at(out.normal, i));
    const [x0, y0, x1, y1, x2, y2] = [...ids].flatMap((i) => [out.uv[2 * i] * size, out.uv[2 * i + 1] * size]);
    const det = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
    if (Math.abs(det) < 1e-9) continue;
    const e1 = sub(p1, p0), e2 = sub(p2, p0);
    const alongU = e1.map((v, j) => (v * (y2 - y0) - e2[j] * (y1 - y0)) / det);
    const alongV = e1.map((v, j) => (e2[j] * (x1 - x0) - v * (x2 - x0)) / det);
    for (let y = Math.max(0, Math.floor(Math.min(y0, y1, y2))); y <= Math.min(size - 1, Math.max(y0, y1, y2)); y++)
      for (let x = Math.max(0, Math.floor(Math.min(x0, x1, x2))); x <= Math.min(size - 1, Math.max(x0, x1, x2)); x++) {
        const px = x + 0.5 - x0, py = y + 0.5 - y0;
        const b = (px * (y2 - y0) - (x2 - x0) * py) / det, c = ((x1 - x0) * py - px * (y1 - y0)) / det, a = 1 - b - c;
        if (Math.min(a, b, c) < -1e-3) continue;
        const n = unit(n0.map((v, j) => a * v + b * n1[j] + c * n2[j]));
        const hit = around(p0.map((v, j) => a * v + b * p1[j] + c * p2[j]), n);
        if (!hit) continue;
        const i = y * size + x;
        filled[i] = 1;
        hit.rgb.forEach((rgb, m) => images[m].set(rgb.map(Math.round), 3 * i));
        // glTF tangent space: X along +U, Y towards the top of the image (-V), Z along the normal.
        const T = unit(sub(alongU, n.map((v) => v * dot(alongU, n)))), B = unit(sub(alongV, n.map((v) => v * dot(alongV, n))));
        images.at(-1).set(unit([dot(hit.normal, T), -dot(hit.normal, B), dot(hit.normal, n)]).map((v) => Math.round((v * 0.5 + 0.5) * 255)), 3 * i);
      }
  }
  dilate(images, filled, size);
  return { ...out, images: images.map((data) => ({ data, width: size, height: size })), charts };
}
