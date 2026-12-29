import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bake } from './cuisson.mjs';
import { occlusion } from './ombre.mjs';

test('the source normal map keeps its direction through the new unwrap', async () => {
  // A flat square facing +Z whose UVs are turned a quarter: +U is world +Y, the top of the image (-V) is world +X.
  const n = 8, position = [], normal = [], uv = [], indices = [];
  for (let y = 0; y <= n; y++) for (let x = 0; x <= n; x++) { position.push(x / n, y / n, 0); normal.push(0, 0, 1); uv.push(y / n, 1 - x / n); }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = y * (n + 1) + x; indices.push(a, a + 1, a + n + 2, a, a + n + 2, a + n + 1); }
  const flat = (rgb) => ({ data: Buffer.from(rgb), width: 1, height: 1 });
  // Leans 0.6 towards +U, 0 towards -V: in the world, (0, 0.6, 0.8).
  const baked = await bake({ indices: new Uint32Array(indices), position: new Float32Array(position), normal: new Float32Array(normal), uv: new Float32Array(uv) },
    [flat([200, 100, 50])], { triangles: 2, size: 64, normalMap: flat([204, 128, 230]) });

  const [a, b, c] = baked.indices, P = (i) => baked.position.subarray(3 * i, 3 * i + 3), T = (i) => baked.uv.subarray(2 * i, 2 * i + 2);
  const [u1, v1, u2, v2] = [T(b)[0] - T(a)[0], T(b)[1] - T(a)[1], T(c)[0] - T(a)[0], T(c)[1] - T(a)[1]], det = u1 * v2 - u2 * v1;
  const axis = (f) => { const v = [0, 1, 2].map((j) => f(P(b)[j] - P(a)[j], P(c)[j] - P(a)[j]) / det), l = Math.hypot(...v); return v.map((k) => k / l); };
  const right = axis((e1, e2) => e1 * v2 - e2 * v1), top = axis((e1, e2) => e1 * u2 - e2 * u1);
  const [x, y] = [0, 1].map((k) => Math.floor(64 * (T(a)[k] + T(b)[k] + T(c)[k]) / 3)), o = 3 * (y * 64 + x);
  const texel = [...baked.images[1].data.subarray(o, o + 3)].map((v) => v / 127.5 - 1);
  [0, 0.6, 0.8].forEach((wanted, j) => assert.ok(Math.abs(texel[0] * right[j] + texel[1] * top[j] + texel[2] * (j === 2) - wanted) < 0.03, `${texel}`));
  assert.deepEqual([...baked.images[0].data.subarray(o, o + 3)], [200, 100, 50]);
});

test('what is under a roof sees less of the sky than its top, and a sail has no ground', () => {
  // A slab of 4 m, seen from both sides, 2 m over a point of the ground and under a point of its own top.
  const slab = [-2, 2, -2, 2, 2, -2, 2, 2, 2, -2, 2, 2], up = [0, 1, 0], at = (dy) => ({ indices: new Uint16Array([0, 1, 2, 0, 2, 3]), position: new Float32Array([...slab, 0, 0, 0, 0, 2, 0].map((v, i) => (i % 3 === 1 ? v + dy : v))), normal: new Float32Array(Array(6).fill(up).flat()) });
  const [under, top] = occlusion(at(0)).slice(4);
  assert.ok(under < 0.7 && top > 0.99, `${under} ${top}`);
  assert.ok(occlusion({ indices: new Uint16Array(), position: new Float32Array([0, 0, 0]), normal: new Float32Array([1, 0, 0]) })[0] < 0.7, 'the foot of a wall');
  assert.ok(occlusion({ indices: new Uint16Array(), position: new Float32Array([0, -3, 0]), normal: new Float32Array([1, 0, 0]) })[0] > 0.99, 'a sail');
});
