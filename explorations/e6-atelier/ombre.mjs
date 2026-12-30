// Baked ambient occlusion: how much of the sky each corner of a finished building sees, 0 to 1, from rays that its own triangles and the ground stop. Used by batiment.mjs.
const RAYS = 96, REACH = 6, FOOT = 0.7, LEAST = 0.12; // metres: how far a wall or a roof hides the sky, and how far the ground does; and the light that always finds its way in (choix de l'agent)

/** `position` in metres, standing on y = 0; what hangs lower, as sails around their axle, has no ground. One number for each vertex. */
export function occlusion({ indices, position: p, normal: n }) {
  const faces = indices.length / 3, face = new Float32Array(9 * faces), ball = new Float32Array(4 * faces), out = new Float32Array(p.length / 3);
  for (let t = 0; t < faces; t++) {
    const [a, b, c] = [0, 1, 2].map((k) => 3 * indices[3 * t + k]);
    for (let j = 0; j < 3; j++) { face[9 * t + j] = p[a + j]; face[9 * t + 3 + j] = p[b + j] - p[a + j]; face[9 * t + 6 + j] = p[c + j] - p[a + j]; ball[4 * t + j] = (p[a + j] + p[b + j] + p[c + j]) / 3; }
    ball[4 * t + 3] = Math.max(...[a, b, c].map((i) => Math.hypot(...[0, 1, 2].map((j) => p[i + j] - ball[4 * t + j]))));
  }
  const stands = p.every((v, i) => i % 3 !== 1 || v > -0.05);
  for (let i = 0; i < out.length; i++) {
    const [nx, ny, nz] = [0, 1, 2].map((j) => n[3 * i + j]), x = p[3 * i] + nx * 0.04, y = stands ? Math.max(p[3 * i + 1] + ny * 0.04, 0.02) : p[3 * i + 1] + ny * 0.04, z = p[3 * i + 2] + nz * 0.04, near = [];
    for (let t = 0; t < faces; t++) if (Math.hypot(ball[4 * t] - x, ball[4 * t + 1] - y, ball[4 * t + 2] - z) < REACH + ball[4 * t + 3]) near.push(9 * t);
    let hidden = 0;
    for (let k = 0; k < RAYS; k++) { // cosine-weighted: a point of a ball that rests on the surface
      const up = 1 - 2 * (k + 0.5) / RAYS, turn = k * 2.399963, flat = Math.sqrt(1 - up * up); let dx = nx + Math.cos(turn) * flat, dy = ny + up, dz = nz + Math.sin(turn) * flat;
      const l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l;
      let stopped = stands && dy < 0 ? Math.max(0, 1 + y / dy / FOOT) : 0;
      for (const f of near) { // Möller-Trumbore
        const ux = face[f + 3], uy = face[f + 4], uz = face[f + 5], vx = face[f + 6], vy = face[f + 7], vz = face[f + 8], hx = dy * vz - dz * vy, hy = dz * vx - dx * vz, hz = dx * vy - dy * vx, det = ux * hx + uy * hy + uz * hz;
        if (Math.abs(det) < 1e-9) continue;
        const sx = x - face[f], sy = y - face[f + 1], sz = z - face[f + 2], u = (sx * hx + sy * hy + sz * hz) / det; if (u < 0 || u > 1) continue;
        const qx = sy * uz - sz * uy, qy = sz * ux - sx * uz, qz = sx * uy - sy * ux, v = (dx * qx + dy * qy + dz * qz) / det; if (v < 0 || u + v > 1) continue;
        const far = (vx * qx + vy * qy + vz * qz) / det; if (far > 0.01 && far < REACH) { stopped = 1; break; }
      }
      hidden += stopped;
    }
    out[i] = Math.max(LEAST, 1 - hidden / RAYS);
  }
  return out;
}
