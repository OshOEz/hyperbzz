// Builds the Valensole diorama. A technique is switched by rebuilding the node graphs that use it,
// so that "off" really removes its instructions from the shaders and the bench compares true costs.
import * as THREE from 'three/webgpu';
import {
  Fn, attribute, cameraPosition, color, distance, dot, exp, float, fract, fwidth, max, min, mix, mrt, normalize, output,
  positionGeometry, positionLocal, positionWorld, pow, sin, smoothstep as sstep, step, texture, uniform, uv, varying, vec2, vec3, vec4, vertexColor,
} from 'three/tsl';
import { Grid, carveRiver, stitch, layParcels, inParcel, nearestOnRiver, mulberry32, lerp, clamp, smoothstep } from './terrain.js';
import { putColour, treeFamilies, rowSegment, hut, paint, merge, blob } from './shapes.js';
import { createBee } from './bee.js';

const ROW_STEP = 2.3, SEGMENT = 3.6, ROW_FADE = 330;
const CELL = 250; // side of a culling chunk, in metres

export const uniforms = {
  eye: uniform(new THREE.Vector3()), windDir: uniform(new THREE.Vector2(1, 0)), windForce: uniform(0.4), windTime: uniform(0), now: uniform(0),
  sunDir: uniform(new THREE.Vector3(0, 1, 0)), sunColour: uniform(new THREE.Color()), sunGlow: uniform(new THREE.Color()), zenith: uniform(new THREE.Color()), horizon: uniform(new THREE.Color()), haze: uniform(new THREE.Color()),
  light: uniform(1), glow: uniform(0),
};
const U = uniforms;

/* ---------- textures ---------- */
// Tileable value noise: R = height, G and B = its slopes. Shared by the water, the gusts and the cloud shadows.
function noiseTexture(size = 128) {
  const rnd = mulberry32(5), h = new Float32Array(size * size);
  for (const [cells, amp] of [[6, 0.5], [13, 0.3], [27, 0.2]]) {
    const v = Float32Array.from({ length: cells * cells }, rnd);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const a = (x / size) * cells, b = (y / size) * cells, i = Math.floor(a), j = Math.floor(b), s = smoothstep(0, 1, a - i), t = smoothstep(0, 1, b - j);
      const q = (m, n) => v[(n % cells) * cells + (m % cells)];
      h[y * size + x] += amp * lerp(lerp(q(i, j), q(i + 1, j), s), lerp(q(i, j + 1), q(i + 1, j + 1), s), t);
    }
  }
  const d = new Uint8Array(size * size * 4), at = (x, y) => h[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    d.set([at(x, y) * 255, 128 + (at(x + 1, y) - at(x - 1, y)) * 900, 128 + (at(x, y + 1) - at(x, y - 1)) * 900, 255], (y * size + x) * 4);
  }
  const t = new THREE.DataTexture(d, size, size);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

/* ---------- shared TSL ---------- */
const skyColour = Fn(([dir]) => {
  const toSun = max(dot(dir, U.sunDir), 0);
  const base = mix(U.horizon, U.zenith, pow(max(dir.y, 0), 0.42));
  return base.add(U.sunGlow.mul(pow(toSun, 6).mul(0.16).add(pow(toSun, 60).mul(0.4))));
});
// Stands in for Rayleigh scattering: exponential height fog, with one extinction coefficient per
// colour channel (blue is absorbed first) and an airlight that warms up towards the sun.
const aerialPerspective = Fn(() => {
  const ray = positionWorld.sub(cameraPosition), d = ray.length(), dir = ray.div(d);
  const mean = max(positionWorld.y.add(cameraPosition.y).mul(0.5), 0);
  const depth = d.div(9500).mul(exp(mean.div(-900)));
  const keep = exp(vec3(0.62, 0.92, 1.35).mul(depth).negate());
  const toSun = max(dot(dir, U.sunDir), 0);
  const airlight = mix(U.haze, U.horizon, sstep(0.6, 3, depth)).add(U.sunGlow.mul(pow(toSun, 6)).mul(0.3));
  return vec4(mix(airlight, output.rgb, keep), output.a);
});

export function createWorld(data) {
  const scene = new THREE.Scene(), rnd = mulberry32(42), noise = noiseTexture();
  const near = new Grid(data.near), plateau = new Grid(data.plateau), horizon = new Grid(data.horizon);
  const river = carveRiver(near);
  stitch(near, plateau); stitch(plateau, horizon, 3);
  const parcels = layParcels(near, river);
  const flags = { champs: true, arbres: true, vent: true, riviere: true, flowmap: true, brouillard: true, ombres: true, nuages: true, particules: true, bloom: false, gtao: false };

  /* ---------- light ---------- */
  const sun = new THREE.DirectionalLight(0xffffff, 3), fill = new THREE.HemisphereLight(0xffffff, 0xffffff, 1);
  const reach = 85;
  sun.shadow.mapSize.set(1536, 1536); sun.shadow.normalBias = 0.12; sun.shadow.bias = -0.0004; sun.shadow.intensity = 0.85;
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 700 }); sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun, sun.target, fill);

  /* ---------- materials ---------- */
  const lambert = (o = {}) => new THREE.MeshLambertNodeMaterial({ vertexColors: false, flatShading: true, ...o });
  const M = { ground: lambert(), far: lambert(), field: lambert(), rows: lambert(), tree: lambert(), hut: lambert(), cloud: lambert(), water: new THREE.MeshBasicNodeMaterial(), pollen: new THREE.SpriteNodeMaterial({ transparent: true, depthWrite: false }) };
  M.field.polygonOffset = true; M.field.polygonOffsetFactor = -2; M.field.polygonOffsetUnits = -2;

  const gust = (p) => { // travelling waves, 0 to 1, moving along the wind
    const along = dot(p, U.windDir), across = dot(p, vec2(U.windDir.y.negate(), U.windDir.x));
    return sin(along.mul(0.085).sub(U.windTime.mul(1.7)).add(sin(across.mul(0.05).add(U.windTime.mul(0.3))).mul(1.4))).mul(0.5).add(0.5);
  };
  // Scrolling noise, thresholded into patches, multiplied into the albedo.
  const cloudShadow = (c) => {
    if (!flags.nuages) return c;
    const n = texture(noise, positionWorld.xz.sub(U.windDir.mul(U.windTime.mul(9))).div(1500)).r;
    return c.mul(mix(1, 0.56, sstep(0.52, 0.6, n)));
  };

  function buildGraphs() {
    const paintNode = vertexColor().rgb;
    M.ground.colorNode = M.hut.colorNode = cloudShadow(paintNode);
    M.far.colorNode = cloudShadow(paintNode);
    M.cloud.colorNode = paintNode;
    M.cloud.emissiveNode = mix(U.haze, U.horizon, 0.4).mul(0.34);

    // Field floor: procedural stripes, filtered with fwidth() so that far rows melt into their mean colour.
    const v = uv().x, contrast = uv().y, w = fwidth(v);
    const stripe = sstep(0.12, 0.24, fract(v).sub(0.5).abs()); // rows sit on whole values of v
    const cover = mix(stripe, 0.8, sstep(0.25, 0.9, w));
    M.field.colorNode = cloudShadow(mix(mix(paintNode, color('#c98d5a'), contrast), paintNode, cover));

    // Rows: they sink into the floor before their culling distance (continuous LOD) and lean with the gusts.
    const rowSink = sstep(ROW_FADE * 0.6, ROW_FADE, distance(U.eye.xz, positionLocal.xz));
    const h = positionGeometry.y, rowGust = gust(positionLocal.xz);
    const sunk = vec3(0, h.mul(rowSink).mul(1.15), 0);
    M.rows.positionNode = flags.vent
      ? positionLocal.sub(sunk).add(vec3(U.windDir.x, -0.25, U.windDir.y).mul(h.mul(h).mul(rowGust.mul(0.75).add(0.1)).mul(U.windForce)))
      : positionLocal.sub(sunk);
    const sheen = flags.vent ? varying(rowGust).mul(U.windForce).mul(0.55).add(0.88) : float(1);
    M.rows.colorNode = cloudShadow(paintNode.mul(sheen));
    M.rows.emissiveNode = flags.bloom ? paintNode.mul(max(paintNode.b.sub(paintNode.r), 0)).mul(U.glow).mul(varying(h)) : null; // blue minus red: only the lavender glows

    // Trees: instance data = (size, phase, touch time). positionLocal already holds the instance transform here.
    const info = attribute('aTree', 'vec3'), th = positionGeometry.y, size = info.x;
    const age = U.now.sub(info.z), shake = exp(age.mul(-1.9)).mul(sin(age.mul(13))).mul(step(0, age)).mul(step(age, 5)).mul(0.34);
    const push = flags.vent
      ? gust(positionLocal.xz).mul(0.24).add(0.05).mul(U.windForce).add(sin(U.windTime.mul(5).add(info.y).add(positionGeometry.x.mul(7))).mul(0.018).mul(U.windForce.add(0.15)))
      : float(0);
    const lean = th.mul(th).mul(size), side = vec2(U.windDir.y.negate(), U.windDir.x);
    const shift = U.windDir.mul(push).add(side.mul(shake)).mul(lean);
    M.tree.positionNode = positionLocal.add(vec3(shift.x, push.mul(push).add(shake.mul(shake)).mul(lean).mul(-0.6), shift.y));
    M.tree.colorNode = cloudShadow(paintNode.mul(varying(shake).abs().mul(2).add(1)));

    // Water. The flow map is carried by the vertices of the ribbon: aFlow = velocity in m/s, along the real slope.
    const p = positionWorld.xz, flow = attribute('aFlow', 'vec2'), bed = attribute('aBed', 'vec2');
    const T = 2.6, t = flags.flowmap ? U.now.div(T) : float(0);
    const layer = (phase, shift2) => {
      const q = p.sub(flow.mul(fract(phase).sub(0.5)).mul(T)).add(shift2);
      return texture(noise, q.div(21)).xyz.mul(0.55).add(texture(noise, q.div(8.3)).xyz.mul(0.45));
    };
    const n = flags.flowmap ? mix(layer(t, 0), layer(t.add(0.5), 37.3), fract(t).sub(0.5).abs().mul(2)) : layer(float(0.5), 0);
    const slopeXZ = n.yz.sub(0.5).mul(1.5), normal = normalize(vec3(slopeXZ.x.negate(), 1, slopeXZ.y.negate()));
    const view = normalize(cameraPosition.sub(positionWorld)), fresnel = pow(float(1).sub(max(dot(view, normal), 0)), 4).mul(0.75).add(0.06);
    const mirrored = view.negate().reflect(normal), depth = bed.x, foam = sstep(0.6, 0.67, n.x.add(sstep(0.55, 0.05, depth).mul(0.32)).add(bed.y.mul(1.6)).sub(0.06));
    const tint = mix(color('#5fe0cc'), color('#1382b4'), sstep(0.1, 2, depth)).mul(n.x.mul(0.7).add(0.65));
    const glint = pow(max(dot(mirrored, U.sunDir), 0), 180).mul(2.2);
    M.water.colorNode = cloudShadow(mix(tint, color('#f4fffb'), foam).mul(U.light)).add(skyColour(vec3(mirrored.x, mirrored.y.abs(), mirrored.z)).mul(fresnel)).add(U.sunGlow.mul(glint));

    // Pollen: positions are wrapped in the vertex stage inside a box that follows the eye; no CPU update.
    const seedNode = attribute('aSeed', 'vec4'), box = vec3(46, 16, 46);
    const drift = vec3(U.windDir.x, 0, U.windDir.y).mul(U.windTime.mul(2.2)).add(vec3(sin(U.now.mul(0.7).add(seedNode.w.mul(40))), sin(U.now.mul(0.9).add(seedNode.w.mul(70))), sin(U.now.mul(0.6).add(seedNode.w.mul(90)))).mul(0.6));
    M.pollen.positionNode = fract(seedNode.xyz.add(drift.sub(U.eye).div(box))).sub(0.5).mul(box).add(U.eye);
    M.pollen.scaleNode = seedNode.w.mul(0.07).add(0.045);
    M.pollen.colorNode = color('#ffe08a').mul(U.light.mul(0.9).add(0.25));
    M.pollen.opacityNode = sstep(0.5, 0.2, uv().sub(0.5).length()).mul(0.85).mul(sstep(1.5, 6, distance(positionWorld, cameraPosition))); // grains touching the lens fade out

    scene.fogNode = flags.brouillard ? aerialPerspective() : null;
    for (const m of Object.values(M)) m.needsUpdate = true;
  }

  /* ---------- sky ---------- */
  const skyMaterial = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false });
  const skyDir = normalize(positionWorld.sub(cameraPosition)), disc = sstep(0.99945, 0.99965, dot(skyDir, U.sunDir));
  skyMaterial.colorNode = skyColour(skyDir).add(U.sunGlow.mul(disc).mul(3));
  skyMaterial.mrtNode = mrt({ emissive: vec4(U.sunGlow.mul(disc).mul(2), 1) });
  const sky = new THREE.Mesh(new THREE.IcosahedronGeometry(500, 3), skyMaterial);
  sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);

  /* ---------- relief: three nested static grids ---------- */
  const col = new THREE.Color(), tmp = new THREE.Color();
  const mixc = (a, b, t) => col.set(a).lerp(tmp.set(b), clamp(t, 0, 1));
  const DRY = '#e6cc6a', GRASS = '#b0c957', SCRUB = '#7fae4c', CLAY = '#eeb377', LUSH = '#67bd52';
  const patch = (x, z) => Math.sin(x * 0.011 + 1.3) * Math.sin(z * 0.013 + 0.4) + 0.5 * Math.sin(x * 0.031 - z * 0.027);
  function nearColour(x, y, z, slope) {
    let d = near.riverDistance[Math.round((clamp(z, -1000, 1000) + 1000) / near.step) * near.n + Math.round((clamp(x, -1000, 1000) + 1000) / near.step)];
    if (d < 40) d = nearestOnRiver(river, x, z).d; // exact near the banks, or the sand draws a saw-tooth
    mixc(DRY, GRASS, patch(x, z) * 0.6 + 0.35);
    col.lerp(tmp.set(SCRUB), smoothstep(0.12, 0.26, slope)).lerp(tmp.set(CLAY), smoothstep(0.42, 0.62, slope));
    col.lerp(tmp.set(LUSH), smoothstep(62, 24, d) * 0.85).lerp(tmp.set('#e6cf9a'), smoothstep(17, 11, d) * 0.85);
  }
  const FAR_CROPS = ['#8a63cf', '#8a63cf', '#7a58c4', '#e0b850', '#d8ae4c', '#a3b04e', '#b9a052', '#b9805a'];
  function farColour(x, y, z, slope, quad) {
    const alt = y + 590;
    if (slope < 0.075 && alt > 450 && alt < 800 && Math.hypot(x, z) < 9000) { const r = mulberry32(quad * 7919)(); col.set(FAR_CROPS[Math.floor(r * 8)]); return; }
    mixc('#a9ab55', '#5b7f42', smoothstep(0.05, 0.22, slope) + patch(x * 0.1, z * 0.1) * 0.2);
    col.lerp(tmp.set('#b9ad98'), smoothstep(1300, 2000, alt));
  }
  function reliefMesh(grid, paintFace, material, hole = 0, chunks = 1) {
    const { n } = grid, cells = n - 1, per = cells / chunks, jitter = mulberry32(11);
    for (let cj = 0; cj < chunks; cj++) for (let ci = 0; ci < chunks; ci++) {
      const pos = [], cols = [];
      for (let j = cj * per; j < (cj + 1) * per; j++) for (let i = ci * per; i < (ci + 1) * per; i++) {
        const x0 = grid.x(i), x1 = grid.x(i + 1), z0 = grid.x(j), z1 = grid.x(j + 1);
        if (hole && Math.max(Math.abs(x0 + x1), Math.abs(z0 + z1)) / 2 < hole) continue;
        const k = j * n + i, h = [grid.y[k], grid.y[k + 1], grid.y[k + n], grid.y[k + n + 1]];
        const quadSlope = Math.hypot(h[1] - h[0] + h[3] - h[2], h[2] - h[0] + h[3] - h[1]) / (2 * grid.step);
        for (const tri of [[0, 3, 1], [0, 2, 3]]) {
          const P = tri.map((c2) => [c2 & 1 ? x1 : x0, h[c2], c2 & 2 ? z1 : z0]), m = [0, 1, 2].map((a) => (P[0][a] + P[1][a] + P[2][a]) / 3);
          paintFace(m[0], m[1], m[2], quadSlope, k);
          col.multiplyScalar(0.93 + jitter() * 0.14);
          for (const q of P) { pos.push(q[0], q[1] - (q[0] ** 2 + q[2] ** 2) / 14.8e6, q[2]); cols.push(col.r, col.g, col.b); } // Earth curvature, with refraction
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      const c8 = new Uint8Array((cols.length / 3) * 4); for (let i = 0; i < cols.length / 3; i++) putColour(c8, i, { r: cols[i * 3], g: cols[i * 3 + 1], b: cols[i * 3 + 2] });
      g.setAttribute('color', new THREE.BufferAttribute(c8, 4, true));
      const mesh = new THREE.Mesh(g, material); mesh.receiveShadow = material === M.ground; mesh.castShadow = material === M.ground;
      mesh.matrixAutoUpdate = false; scene.add(mesh);
    }
  }
  reliefMesh(near, nearColour, M.ground, 0, 6);
  reliefMesh(plateau, farColour, M.far, 1000, 4);
  reliefMesh(horizon, farColour, M.far, 8000, 2);

  /* ---------- parcels ---------- */
  const fields = new THREE.Group(), rowSets = []; scene.add(fields);
  const CROP = {
    lavande: { floor: '#6d4bc0', contrast: 1, rows: [['#6a5fb0', '#9d6bff'], ['#7a62b8', '#b482ff'], ['#5f58ac', '#8a66f7']], size: [1.75, 1.15] },
    blé: { floor: '#f6d067', contrast: 0.12, rows: [['#d9a743', '#ffe07a'], ['#cf9d40', '#fbd566']], size: [2.35, 0.95] },
    labour: { floor: '#b06a45', contrast: 0.45, rows: null }, pré: { floor: '#8fb04a', contrast: 0.05, rows: null },
  };
  const rowGeometries = {};
  for (const [name, crop] of Object.entries(CROP)) if (crop.rows) rowGeometries[name] = crop.rows.map(([lo, hi], i) => [2, 0].map((tufts) => rowSegment(SEGMENT * 1.03, crop.size[0], crop.size[1], tufts, lo, hi, 9 + i)));
  const fieldPos = [], fieldCol = [], fieldUv = [];
  parcels.forEach((p, index) => {
    const crop = CROP[p.crop], at = (u, v) => [p.cx + p.ux * u + p.vx * v, p.cz + p.uz * u + p.vz * v];
    const nu = Math.ceil(p.len / 9), nv = Math.ceil(p.w / 9), jitter = mulberry32(index + 1);
    const vert = (i, j) => { const u = (i / nu - 0.5) * p.len, v = (j / nv - 0.5) * p.w, [x, z] = at(u, v); return [x, near.height(x, z) + 0.22, z, v / ROW_STEP]; };
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const q = [vert(i, j), vert(i + 1, j), vert(i, j + 1), vert(i + 1, j + 1)];
      for (const tri of [[0, 2, 1], [1, 2, 3]]) {
        col.set(crop.floor).multiplyScalar(0.94 + jitter() * 0.12);
        for (const k of tri) { fieldPos.push(q[k][0], q[k][1], q[k][2]); fieldCol.push(col.r, col.g, col.b); fieldUv.push(q[k][3], crop.contrast); }
      }
    }
    if (!crop.rows) return;
    const lines = Math.floor(p.w / ROW_STEP) - 1, along = Math.floor(p.len / SEGMENT), count = lines * along;
    const m = new THREE.Matrix4(), ex = new THREE.Vector3(), ey = new THREE.Vector3(), ez = new THREE.Vector3();
    // Above the uniform-buffer limit three.js reads instance matrices as attributes, whatever their number; below it,
    // the count is written in the shader and every parcel would compile its own program. Hence the padding.
    const matrices = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(count, 1100) * 16), 16);
    let k = 0;
    for (let j = 0; j < lines; j++) for (let i = 0; i < along; i++) {
      const u = (i + 0.5 - along / 2) * SEGMENT, v = (Math.ceil(-lines / 2) + j) * ROW_STEP;
      const [x, z] = at(u, v), [ax, az] = at(u - SEGMENT / 2, v), [bx, bz] = at(u + SEGMENT / 2, v), flip = rnd() < 0.5 ? -1 : 1;
      ex.set(bx - ax, near.height(bx, bz) - near.height(ax, az), bz - az).normalize().multiplyScalar(flip);
      ey.set(0, 1, 0); ez.crossVectors(ex, ey).normalize(); ey.crossVectors(ez, ex);
      m.makeBasis(ex, ey.multiplyScalar(0.85 + rnd() * 0.3), ez.multiplyScalar(0.9 + rnd() * 0.2)).setPosition(x, near.height(x, z) + 0.12, z).toArray(matrices.array, 16 * k++);
    }
    const set = rowGeometries[p.crop][index % crop.rows.length].map((g) => {
      const mesh = new THREE.InstancedMesh(g, M.rows, 0); mesh.instanceMatrix = matrices; mesh.count = count;
      mesh.computeBoundingSphere(); mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; fields.add(mesh); return mesh;
    });
    rowSets.push({ p, set });
  });
  {
    const g = new THREE.BufferGeometry(), c8 = new Uint8Array((fieldCol.length / 3) * 4);
    for (let i = 0; i < fieldCol.length / 3; i++) putColour(c8, i, { r: fieldCol[i * 3], g: fieldCol[i * 3 + 1], b: fieldCol[i * 3 + 2] });
    g.setAttribute('position', new THREE.Float32BufferAttribute(fieldPos, 3)); g.setAttribute('color', new THREE.BufferAttribute(c8, 4, true)); g.setAttribute('uv', new THREE.Float32BufferAttribute(fieldUv, 2));
    const mesh = new THREE.Mesh(g, M.field); mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; fields.add(mesh);
  }

  /* ---------- flight path ---------- */
  const flight = createFlight(near);

  /* ---------- trees ---------- */
  const trees = new THREE.Group(), families = treeFamilies(), chunks = new Map(); scene.add(trees);
  const place = (family, x, z, size) => {
    if (flight.distance(x, z) < 7 + size * 0.5) return;
    const key = `${family}|${Math.floor(rnd() * families[family].length)}|${Math.floor(x / CELL)}|${Math.floor(z / CELL)}`;
    if (!chunks.has(key)) chunks.set(key, []);
    chunks.get(key).push([x, near.height(x, z) - 0.1, z, size]);
  };
  const huts = [];
  for (let tries = 0; tries < 26000; tries++) {
    const x = (rnd() - 0.5) * 1960, z = (rnd() - 0.5) * 1960, slope = near.slope(x, z), r = rnd(), wood = patch(x * 1.7, z * 1.7);
    const { d } = nearestOnRiver(river, x, z);
    if (d < 15 || parcels.some((p) => inParcel(p, x, z, 3))) continue;
    if (d < 48) { if (r < 0.28) place(rnd() < 0.65 ? 'amandier' : 'chêne', x, z, lerp(6, 11, rnd())); continue; }
    if (slope > 0.15) { if (r < 0.1 + wood * 0.13) place(rnd() < 0.86 ? 'chêne' : 'cyprès', x, z, lerp(4.5, 9, rnd())); else if (r > 0.86) place('genêt', x, z, lerp(1.4, 2.8, rnd())); continue; }
    if (r < 0.045) place('chêne', x, z, lerp(5, 9, rnd())); else if (r < 0.075) place('amandier', x, z, lerp(4, 6.5, rnd())); else if (r > 0.965) place('genêt', x, z, lerp(1.2, 2.2, rnd()));
  }
  // Two huts, at a corner of the parcels closest to the start of the flight, each with a few cypresses.
  const wanted = [[-520, -640], [560, 330]];
  for (const [wx, wz] of wanted) {
    const p = parcels.filter((q) => q.crop === 'lavande').sort((a, b) => Math.hypot(a.cx - wx, a.cz - wz) - Math.hypot(b.cx - wx, b.cz - wz))[0];
    const u = p.len / 2 + 4.5, x = p.cx + p.ux * u, z = p.cz + p.uz * u, m = new THREE.Mesh(hut(), M.hut);
    m.position.set(x, near.height(x, z), z); m.rotation.y = Math.atan2(p.vx, p.vz) + Math.PI / 2; m.castShadow = m.receiveShadow = true; scene.add(m); huts.push(m);
    for (const o of [-11, -7.5, 8, 11.5]) place('cyprès', x + p.vx * o, z + p.vz * o, lerp(8, 12, rnd()));
  }
  const treeMeshes = [], q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), m4 = new THREE.Matrix4(), s3 = new THREE.Vector3(), p3 = new THREE.Vector3();
  for (const [key, list] of chunks) {
    const [family, variant] = key.split('|'), base = families[family][variant], g = new THREE.BufferGeometry();
    g.setAttribute('position', base.attributes.position); g.setAttribute('color', base.attributes.color);
    const info = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3); info.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aTree', info);
    const mesh = new THREE.InstancedMesh(g, M.tree, 0); mesh.instanceMatrix = new THREE.InstancedBufferAttribute(new Float32Array(1100 * 16), 16); mesh.count = list.length;
    list.forEach(([x, y, z, size], i) => {
      const wide = lerp(0.88, 1.15, rnd());
      mesh.setMatrixAt(i, m4.compose(p3.set(x, y, z), q.setFromAxisAngle(up, rnd() * 6.28), s3.set(size * wide, size, size * wide)));
      info.setXYZ(i, size, rnd() * 6.28, -100);
    });
    mesh.computeBoundingSphere(); mesh.boundingSphere.radius += 3; mesh.castShadow = mesh.receiveShadow = true; mesh.matrixAutoUpdate = false;
    trees.add(mesh); treeMeshes.push(mesh);
  }

  /* ---------- river ribbon ---------- */
  let water;
  {
    const pos = [], flow = [], bed = [], index = [], across = 10, fine = [];
    for (let i = 0; i < river.length - 1; i++) for (const t of [0, 0.5]) { const a = river[i], b = river[i + 1], o = {}; for (const k in a) o[k] = lerp(a[k], b[k], t); fine.push(o); }
    fine.forEach((p, i) => {
      for (let k = 0; k <= across; k++) {
        const s = (k / across - 0.5) * 2, x = p.x - p.tz * s * 15, z = p.z + p.tx * s * 15, speed = (1.6 + Math.min(p.fall, 0.12) * 24) * (1 - 0.75 * s * s);
        pos.push(x, p.y, z); flow.push(p.tx * speed, p.tz * speed); bed.push(p.y - near.height(x, z), Math.min(p.fall, 0.12));
        if (i && k) { const c2 = i * (across + 1) + k, a = c2 - across - 1; index.push(a - 1, a, c2, a - 1, c2, c2 - 1); }
      }
    });
    const g = new THREE.BufferGeometry(); g.setIndex(index);
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aFlow', new THREE.Float32BufferAttribute(flow, 2)); g.setAttribute('aBed', new THREE.Float32BufferAttribute(bed, 2));
    M.water.side = THREE.DoubleSide;
    water = new THREE.Mesh(g, M.water); scene.add(water);
  }

  /* ---------- clouds, pollen, bee ---------- */
  const puffs = [[0, 0, 0, 1], [0.95, -0.12, 0.1, 0.72], [-0.9, -0.1, -0.1, 0.78], [0.35, 0.42, -0.1, 0.7], [-0.35, 0.3, 0.2, 0.66], [1.6, -0.25, 0, 0.45], [-1.55, -0.22, 0.1, 0.5]];
  const puff = paint(merge(puffs.map(([x, y, z, r], i) => blob(r, 1, 0.09, i, [x, y, z], [1, 0.72, 1]))), (m) => new THREE.Color('#cdd3ee').lerp(new THREE.Color('#ffffff'), clamp(m.y + 0.7, 0, 1)), 0.03);
  const clouds = new THREE.InstancedMesh(puff, M.cloud, 26), cloudSeeds = Array.from({ length: 26 }, () => ({ x: (rnd() - 0.5) * 9000, z: (rnd() - 0.5) * 9000, y: lerp(420, 900, rnd()), s: lerp(70, 210, rnd()), r: rnd() * 6 }));
  clouds.frustumCulled = false; scene.add(clouds);

  const pollenCount = 700, pollen = new THREE.Sprite(M.pollen);
  pollen.geometry = pollen.geometry.clone(); pollen.geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(Float32Array.from({ length: pollenCount * 4 }, rnd), 4));
  pollen.count = pollenCount; pollen.frustumCulled = false; scene.add(pollen);

  const bee = createBee(); bee.group.scale.setScalar(0.8); scene.add(bee.group);

  /* ---------- state ---------- */
  const visibility = { champs: fields, arbres: trees, riviere: water, particules: pollen };
  const set = (name, on) => {
    if (flags[name] === on) return;
    flags[name] = on;
    if (visibility[name]) visibility[name].visible = on;
    if (name === 'ombres') sun.castShadow = on;
    if (!visibility[name]) buildGraphs(); // wind, flow map, fog, cloud shadows, shadows, bloom: different shaders
  };
  sun.castShadow = true;
  buildGraphs();

  const right = new THREE.Vector3(), upL = new THREE.Vector3(), focus = new THREE.Vector3();
  function update(dt, camera, target) {
    const w = U.windForce.value;
    U.now.value += dt; U.windTime.value += dt * (0.35 + w * 1.3);
    U.eye.value.copy(camera.position); sky.position.copy(camera.position);
    for (const { p, set: [close, far] } of rowSets) {
      const dx = camera.position.x - p.cx, dz = camera.position.z - p.cz;
      const d = Math.hypot(Math.max(0, Math.abs(dx * p.ux + dz * p.uz) - p.len / 2), Math.max(0, Math.abs(dx * p.vx + dz * p.vz) - p.w / 2));
      close.visible = d < 90; far.visible = d >= 90 && d < ROW_FADE;
    }
    cloudSeeds.forEach((c2, i) => {
      const x = ((c2.x + U.windDir.value.x * U.windTime.value * 9 + 45e5) % 9000) - 4500, z = ((c2.z + U.windDir.value.y * U.windTime.value * 9 + 45e5) % 9000) - 4500;
      const s = c2.s * smoothstep(4500, 3600, Math.max(Math.abs(x), Math.abs(z)));
      clouds.setMatrixAt(i, m4.compose(p3.set(x, c2.y, z), q.setFromAxisAngle(up, c2.r), s3.set(s, s * 0.8, s)));
    });
    clouds.instanceMatrix.needsUpdate = true;
    // The shadow frustum follows the view, in steps of one shadow texel, so that shadow edges do not crawl.
    camera.getWorldDirection(focus).setY(0).normalize().multiplyScalar(reach * 0.62).add(target);
    const texel = (reach * 2) / sun.shadow.mapSize.x, L = U.sunDir.value;
    right.set(0, 1, 0).cross(L).normalize(); upL.crossVectors(L, right);
    const a = focus.dot(right), b = focus.dot(upL);
    focus.addScaledVector(right, Math.round(a / texel) * texel - a).addScaledVector(upL, Math.round(b / texel) * texel - b);
    sun.target.position.copy(focus); sun.position.copy(focus).addScaledVector(L, 350);
  }

  function touch(raycaster) {
    const hit = raycaster.intersectObjects(treeMeshes, false)[0];
    if (!hit || !trees.visible) return false;
    const info = hit.object.geometry.attributes.aTree;
    info.setZ(hit.instanceId, U.now.value); info.needsUpdate = true;
    return true;
  }

  return { scene, sun, fill, bee, flight, flags, set, update, touch, setHour: (h) => setHour(h, sun, fill), ground: near, counts: { arbres: [...chunks.values()].reduce((a, l) => a + l.length, 0), rangs: rowSets.reduce((a, r) => a + r.set[0].count, 0), parcelles: parcels.length } };
}

/* ---------- flight: a closed loop above the relief ---------- */
const WAYPOINTS = [[-700, -560], [-420, -770], [-60, -800], [260, -690], [420, -520], [410, -300], [255, -160], [100, -70], [25, 60], [0, 200], [-90, 370], [-150, 540], [20, 650], [230, 560], [430, 420], [680, 360], [790, 160], [690, -30], [470, -110], [230, -190], [-20, -300], [-300, -230], [-560, -170], [-780, -330]];
function createFlight(ground) {
  const flat = new THREE.CatmullRomCurve3(WAYPOINTS.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal');
  const n = 420, pts = flat.getSpacedPoints(n).slice(0, n), CLEAR = 7.5;
  let h = pts.map((p) => { let y = -Infinity; for (let a = -12; a <= 12; a += 6) for (let b = -12; b <= 12; b += 6) y = Math.max(y, ground.height(p.x + a, p.z + b)); return y; });
  const floor = h.slice(), at = (a, i) => a[(i + n) % n];
  for (let pass = 0; pass < 60; pass++) h = h.map((v, i) => Math.max(floor[i], (at(h, i - 1) + 2 * v + at(h, i + 1)) / 4)); // relax, never through the ground
  for (let pass = 0; pass < 6; pass++) h = h.map((v, i) => (at(h, i - 1) + 2 * v + at(h, i + 1)) / 4);
  pts.forEach((p, i) => { p.y = h[i] + CLEAR; });
  const curve = new THREE.CatmullRomCurve3(pts, true); curve.arcLengthDivisions = n * 4;
  const length = curve.getLength();
  return {
    length, at: (metres, out) => curve.getPointAt((((metres / length) % 1) + 1) % 1, out),
    distance: (x, z) => pts.reduce((d, p) => Math.min(d, Math.hypot(p.x - x, p.z - z)), Infinity),
  };
}

/* ---------- hour of the day: real solar position, 1 July, Valensole, summer time ---------- */
const SKY = [ // sun elevation in degrees, zenith, horizon, haze, sun colour, sun strength, ambient strength
  [-9, '#141338', '#3a2f63', '#2a2a58', '#6d6bb0', 0.35, 0.5],
  [-2, '#2b2f74', '#e07a72', '#66609c', '#ff8a5c', 0.5, 0.75],
  [4, '#3f68b8', '#ffb273', '#9c92c0', '#ff9a50', 3, 1.7],
  [14, '#3a86d8', '#ffdca6', '#9dbbe8', '#ffc07a', 4.2, 2.1],
  [32, '#1f7fe6', '#bfe3fa', '#8cc2f2', '#ffdfa6', 4.8, 2.5],
  [70, '#1f7be0', '#c4e8fa', '#9accf4', '#fff3dc', 4.8, 2.6],
];
function setHour(hour, sun, fill) {
  const lat = (43.85 * Math.PI) / 180, dec = (23.1 * Math.PI) / 180, angle = ((hour - 13.67) * 15 * Math.PI) / 180;
  const y = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(angle);
  const east = -Math.cos(dec) * Math.sin(angle), north = Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(angle);
  const elevation = (Math.asin(y) * 180) / Math.PI;
  let i = 0; while (i < SKY.length - 2 && elevation > SKY[i + 1][0]) i++;
  const a = SKY[i], b = SKY[i + 1], t = clamp((elevation - a[0]) / (b[0] - a[0]), 0, 1), c = (k, u) => u.value.set(a[k]).lerp(new THREE.Color(b[k]), t);
  c(1, U.zenith); c(2, U.horizon); c(3, U.haze); c(4, U.sunColour); U.sunGlow.value.copy(U.sunColour.value).multiplyScalar(clamp((elevation + 6) / 8, 0, 1));
  U.sunDir.value.set(east, y, -north).normalize();
  // Below the horizon the key light becomes a moon, so the direction never points up from under the ground.
  if (U.sunDir.value.y < 0.06) U.sunDir.value.setY(elevation < -4 ? 0.5 : 0.06).normalize();
  sun.color.copy(U.sunColour.value); sun.intensity = lerp(a[5], b[5], t);
  fill.color.copy(U.zenith.value).lerp(new THREE.Color('#ffffff'), 0.35); fill.groundColor.set('#b98a5e').lerp(U.horizon.value, 0.3); fill.intensity = lerp(a[6], b[6], t) * 1.25;
  U.light.value = clamp(0.22 + sun.intensity / 4, 0.25, 1.05); U.glow.value = smoothstep(16, -3, elevation) * 1.6 + 0.12;
  return elevation;
}
