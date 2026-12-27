// Draws a tile in facets. The tile says what is where; every colour, shape and width missing from it is chosen here.
// Copied from ../../assemblage: the picture is unchanged. What the facets draw now sits in one group (`plain`), and the
// placements are handed to ./realistic.js, which dresses the same tile another way.
import * as THREE from 'three/webgpu';
import {
  Fn, attribute, cameraPosition, color, distance, dot, exp, float, fract, fwidth, max, mix, normalize, output,
  positionGeometry, positionLocal, positionWorld, pow, sin, smoothstep as sstep, step, texture, uniform, uv, varying, vec2, vec3, vec4, vertexColor,
} from 'three/tsl';
import { Grid, along, area, bounds, clamp, decode, drape, inside, lengthOf, lerp, longAxis, mulberry32, resample, ribbon, smoothstep, spans, REF_ALTITUDE } from './tile.js';
import { putColour, treeFamilies, rowSegment, paint, merge, blob } from './shapes.js';
import { raise } from './buildings.js';

export const ROW_STEP = 2.3, SEGMENT = 3.6, ROW_FADE = 330, ROW_CELL = 75, ROW_NEAR = 45;
const CELL = 250; // side of a culling chunk, in metres
const TREE_NEAR = 50; // beyond, a tree is one blob on a stick
// Where the centre of the tile falls in the grids of E1, and how far Lambert-93 north leans from true north there.
const IN_E1 = { e: -1005, n: -1629, convergence: 0.03798 };

/* ---------- what the engine makes of each code ---------- */
export const CROPS = { // RPG culture codes; `rows` are drawn as geometry, `contrast` as stripes on the floor
  lavande: { codes: ['LAV'], floor: '#6d4bc0', contrast: 1, rows: [['#6a5fb0', '#9d6bff'], ['#7a62b8', '#b482ff'], ['#5f58ac', '#8a66f7']], size: [1.75, 1.15] },
  céréales: { codes: ['BTH', 'BDH', 'AVH'], floor: '#f6d067', contrast: 0.12, rows: [['#d9a743', '#ffe07a'], ['#cf9d40', '#fbd566']], size: [2.35, 0.95] },
  aromatiques: { codes: ['PME', 'ARP'], floor: '#8fa67a', contrast: 0.7, rows: [['#6f8f62', '#a9c08a'], ['#68895f', '#9db881']], size: [1.6, 0.7] },
  tournesol: { codes: ['TRN'], floor: '#e3b62f', contrast: 0.3 },
  fourrage: { codes: ['SAI', 'LUZ', 'MLG', 'MLC', 'VES'], floor: '#86ad48', contrast: 0.04 },
  prairie: { codes: ['PTR', 'PPH', 'BOR'], floor: '#a9bd5a', contrast: 0 },
  verger: { codes: ['OLI', 'VRG'], floor: '#c2b06c', contrast: 0.25 },
  repos: { codes: ['JAC', 'SNE'], floor: '#d6c27c', contrast: 0 },
};
const WOODS = { Verger: { floor: '#c2b06c', mix: ['fruitier'] }, 'Forêt fermée mixte': { floor: '#5f8240', mix: ['feuillu', 'conifère'] }, 'Lande ligneuse': { floor: '#8f9c4e', mix: ['feuillu'] }, 'Forêt ouverte': { floor: '#7f9a4c', mix: ['feuillu'] } };
const WOOD = { floor: '#5f8240', mix: ['feuillu'] };
const ROADS = [ // first match on the nature given by BD TOPO: colour, and width when the tile has none
  [/^(Route à|Rond)/, '#c9c2b8', 4], [/empierrée|Chemin/, '#dcc191', 2.5], [/Sentier/, '#d3b583', 1.2], [/Escalier/, '#cbbfae', 2], [/./, '#cfc3ae', 2.5],
];
const STREAM_WIDTH = 4; // the tile only says "Entre 0 et 5 m"

export const uniforms = {
  eye: uniform(new THREE.Vector3()), windDir: uniform(new THREE.Vector2(0.7, 0.7)), windForce: uniform(0.55), windTime: uniform(0), now: uniform(0),
  sunDir: uniform(new THREE.Vector3(0, 1, 0)), sunColour: uniform(new THREE.Color()), sunGlow: uniform(new THREE.Color()), zenith: uniform(new THREE.Color()), horizon: uniform(new THREE.Color()), haze: uniform(new THREE.Color()),
  light: uniform(1), air: uniform(1), // air = density of the haze; 1 for the facets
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
  const depth = d.div(7500).mul(U.air).mul(exp(mean.div(-900)));
  const keep = exp(vec3(0.62, 0.92, 1.35).mul(depth).negate());
  const toSun = max(dot(dir, U.sunDir), 0);
  const airlight = mix(U.haze, U.horizon, sstep(0.6, 3, depth)).add(U.sunGlow.mul(pow(toSun, 6)).mul(0.3));
  return vec4(mix(airlight, output.rgb, keep), output.a);
});

/** Triangles gathered per culling chunk, then turned into one mesh per chunk. */
class Sheet {
  constructor(names) { this.names = names; this.chunks = new Map(); }
  at(x, z) {
    const key = `${Math.floor(x / CELL)}|${Math.floor(z / CELL)}`;
    if (!this.chunks.has(key)) this.chunks.set(key, { position: [], colour: [], ...Object.fromEntries(Object.keys(this.names).map((n) => [n, []])) });
    return this.chunks.get(key);
  }
  meshes(material, parent, shadows = {}) {
    return [...this.chunks.values()].map((c) => {
      const g = new THREE.BufferGeometry(), n = c.position.length / 3;
      g.setAttribute('position', new THREE.Float32BufferAttribute(c.position, 3));
      if (c.colour.length) { const c8 = new Uint8Array(n * 4); for (let i = 0; i < n; i++) putColour(c8, i, { r: c.colour[i * 3], g: c.colour[i * 3 + 1], b: c.colour[i * 3 + 2] }); g.setAttribute('color', new THREE.BufferAttribute(c8, 4, true)); }
      for (const [name, size] of Object.entries(this.names)) g.setAttribute(name, new THREE.Float32BufferAttribute(c[name], size));
      const mesh = Object.assign(new THREE.Mesh(g, material), { matrixAutoUpdate: false, ...shadows }); parent.add(mesh); return mesh;
    });
  }
}

export function createWorld(data) {
  const scene = new THREE.Scene(), plain = new THREE.Group(), rnd = mulberry32(42), noise = noiseTexture(), tile = decode(data.tile), { ground } = tile;
  const plateau = resample(data.plateau, IN_E1, 12000, 125), horizon = resample(data.horizon, IN_E1, 96000, 1000);
  scene.add(plain);
  const ignored = new Set(); // codes of the tile that no table above knows

  /* ---------- light ---------- */
  const sun = new THREE.DirectionalLight(0xffffff, 3), fill = new THREE.HemisphereLight(0xffffff, 0xffffff, 1), reach = 85;
  sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.normalBias = 0.12; sun.shadow.bias = -0.0004; sun.shadow.intensity = 0.85;
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 700 }); sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun, sun.target, fill);

  /* ---------- materials ---------- */
  let nodes; // shared with the other dressing
  const lambert = () => new THREE.MeshLambertNodeMaterial({ flatShading: true });
  const M = { ground: lambert(), far: lambert(), sheet: lambert(), rows: lambert(), tree: lambert(), building: lambert(), cloud: lambert(), water: new THREE.MeshBasicNodeMaterial(), pollen: new THREE.SpriteNodeMaterial({ transparent: true, depthWrite: false }) };
  for (const [name, k] of [['sheet', -2], ['water', -4]]) Object.assign(M[name], { polygonOffset: true, polygonOffsetFactor: k, polygonOffsetUnits: k });
  const gust = (p) => { // travelling waves, 0 to 1, moving along the wind
    const a = dot(p, U.windDir), across = dot(p, vec2(U.windDir.y.negate(), U.windDir.x));
    return sin(a.mul(0.085).sub(U.windTime.mul(1.7)).add(sin(across.mul(0.05).add(U.windTime.mul(0.3))).mul(1.4))).mul(0.5).add(0.5);
  };
  // Scrolling noise, thresholded into patches, multiplied into the albedo.
  const cloudShadow = (c) => c.mul(mix(1, 0.62, sstep(0.54, 0.62, texture(noise, positionWorld.xz.sub(U.windDir.mul(U.windTime.mul(9))).div(1500)).r)));
  {
    const paintNode = vertexColor().rgb;
    M.ground.colorNode = M.far.colorNode = cloudShadow(paintNode);
    M.cloud.colorNode = paintNode; M.cloud.emissiveNode = mix(U.haze, U.horizon, 0.4).mul(0.34);

    // Field floor: procedural stripes, filtered with fwidth() so that far rows melt into their mean colour. Roads use contrast 0.
    const v = uv().x, contrast = uv().y, w = fwidth(v), stripe = sstep(0.12, 0.24, fract(v).sub(0.5).abs()); // rows sit on whole values of v
    M.sheet.colorNode = cloudShadow(mix(mix(paintNode, color('#c98d5a'), contrast), paintNode, mix(stripe, 0.8, sstep(0.25, 0.9, w))));

    // Windows and shutters: a mask in wall coordinates (openings along the wall, storeys up the wall), faded with fwidth() too.
    const hole = fract(uv()), wide = hole.x.sub(0.5).abs(), high = step(0.3, hole.y).mul(step(hole.y, 0.76)).mul(step(0, uv().y)), blur = sstep(0.5, 0.15, fwidth(uv().x).max(fwidth(uv().y)));
    const pane = step(wide, 0.13).mul(high).mul(blur), shutter = step(wide, 0.26).mul(high).mul(blur);
    M.building.colorNode = cloudShadow(mix(mix(paintNode, color('#7f9fbf'), shutter), color('#3d4258'), pane));

    // Rows: they sink into the floor before their culling distance (continuous LOD) and lean with the gusts.
    const h = positionGeometry.y, rowSink = sstep(ROW_FADE * 0.6, ROW_FADE, distance(U.eye.xz, positionLocal.xz)), rowGust = gust(positionLocal.xz);
    M.rows.positionNode = positionLocal.sub(vec3(0, h.mul(rowSink).mul(1.15), 0)).add(vec3(U.windDir.x, -0.25, U.windDir.y).mul(h.mul(h).mul(rowGust.mul(0.75).add(0.1)).mul(U.windForce)));
    M.rows.colorNode = cloudShadow(paintNode.mul(varying(rowGust).mul(U.windForce).mul(0.55).add(0.88)));

    // Trees: instance data = (size, phase, touch time). positionLocal already holds the instance transform here.
    const info = attribute('aTree', 'vec3'), th = positionGeometry.y, age = U.now.sub(info.z), shake = exp(age.mul(-1.9)).mul(sin(age.mul(13))).mul(step(0, age)).mul(step(age, 5)).mul(0.34);
    const push = gust(positionLocal.xz).mul(0.24).add(0.05).mul(U.windForce).add(sin(U.windTime.mul(5).add(info.y).add(positionGeometry.x.mul(7))).mul(0.018).mul(U.windForce.add(0.15)));
    const lean = th.mul(th).mul(info.x), shift = U.windDir.mul(push).add(vec2(U.windDir.y.negate(), U.windDir.x).mul(shake)).mul(lean);
    M.tree.positionNode = positionLocal.add(vec3(shift.x, push.mul(push).add(shake.mul(shake)).mul(lean).mul(-0.6), shift.y));
    M.tree.colorNode = cloudShadow(paintNode.mul(varying(shake).abs().mul(2).add(1)));

    // Water. The flow map is carried by the vertices of the ribbon: aFlow = velocity in m/s, aBed = (depth, fall).
    const p = positionWorld.xz, flow = attribute('aFlow', 'vec2'), bed = attribute('aBed', 'vec2'), T = 2.6, t = U.now.div(T);
    const layer = (phase, shift2) => { const q = p.sub(flow.mul(fract(phase).sub(0.5)).mul(T)).add(shift2); return texture(noise, q.div(11)).xyz.mul(0.55).add(texture(noise, q.div(4.7)).xyz.mul(0.45)); };
    const n = mix(layer(t, 0), layer(t.add(0.5), 37.3), fract(t).sub(0.5).abs().mul(2)), slopeXZ = n.yz.sub(0.5).mul(1.5), normal = normalize(vec3(slopeXZ.x.negate(), 1, slopeXZ.y.negate()));
    const view = normalize(cameraPosition.sub(positionWorld)), fresnel = pow(float(1).sub(max(dot(view, normal), 0)), 4).mul(0.75).add(0.06), mirrored = view.negate().reflect(normal);
    const foam = sstep(0.6, 0.67, n.x.add(sstep(0.4, 0.02, bed.x).mul(0.3)).add(bed.y.mul(1.6)).sub(0.06)), tint = mix(color('#5fe0cc'), color('#1382b4'), sstep(0.05, 0.8, bed.x)).mul(n.x.mul(0.7).add(0.65));
    M.water.colorNode = cloudShadow(mix(tint, color('#f4fffb'), foam).mul(U.light)).add(skyColour(vec3(mirrored.x, mirrored.y.abs(), mirrored.z)).mul(fresnel)).add(U.sunGlow.mul(pow(max(dot(mirrored, U.sunDir), 0), 180).mul(2.2)));

    // Pollen: positions are wrapped in the vertex stage inside a box that follows the eye; no CPU update.
    const seedNode = attribute('aSeed', 'vec4'), box = vec3(46, 16, 46);
    const drift = vec3(U.windDir.x, 0, U.windDir.y).mul(U.windTime.mul(2.2)).add(vec3(sin(U.now.mul(0.7).add(seedNode.w.mul(40))), sin(U.now.mul(0.9).add(seedNode.w.mul(70))), sin(U.now.mul(0.6).add(seedNode.w.mul(90)))).mul(0.6));
    M.pollen.positionNode = fract(seedNode.xyz.add(drift.sub(U.eye).div(box))).sub(0.5).mul(box).add(U.eye);
    M.pollen.scaleNode = seedNode.w.mul(0.07).add(0.045); M.pollen.colorNode = color('#ffe08a').mul(U.light.mul(0.9).add(0.25));
    M.pollen.opacityNode = sstep(0.5, 0.2, uv().sub(0.5).length()).mul(0.85).mul(sstep(1.5, 6, distance(positionWorld, cameraPosition))); // grains touching the lens fade out
    scene.fogNode = aerialPerspective();
    nodes = { noise, gust, cloudShadow, skyColour, water: { ripple: n, normal, foam, fresnel, mirrored }, windows: { hole, wide, high, blur }, rowSink };
  }

  /* ---------- sky ---------- */
  const skyMaterial = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false }), skyDir = normalize(positionWorld.sub(cameraPosition));
  skyMaterial.colorNode = skyColour(skyDir).add(U.sunGlow.mul(sstep(0.99945, 0.99965, dot(skyDir, U.sunDir))).mul(3));
  const sky = new THREE.Mesh(new THREE.IcosahedronGeometry(500, 3), skyMaterial);
  sky.frustumCulled = false; sky.renderOrder = -10; plain.add(sky);

  const solids = new Sheet({ uv: 2 }); // solid things in stone: buildings and solids

  /* ---------- what stands where: kept clear for planting, and cleared by the flight ---------- */
  const busy = new Uint8Array((tile.w / 2) * (tile.d / 2)), tops = new Grid(tile.w / 4 + 1, tile.d / 4 + 1, 4, new Float32Array((tile.w / 4 + 1) * (tile.d / 4 + 1)).fill(-Infinity));
  const busyAt = (x, z) => Math.floor((clamp(z, -tile.d / 2, tile.d / 2 - 0.01) + tile.d / 2) / 2) * (tile.w / 2) + Math.floor((clamp(x, -tile.w / 2, tile.w / 2 - 0.01) + tile.w / 2) / 2);
  const top = (x, z, r, y) => { for (let a = -r; a <= r; a += 4) for (let b = -r; b <= r; b += 4) { const i = Math.round((x + a + tile.w / 2) / 4), j = Math.round((z + b + tile.d / 2) / 4); if (i >= 0 && j >= 0 && i < tops.cols && j < tops.rows) tops.y[j * tops.cols + i] = Math.max(tops.y[j * tops.cols + i], y); } };

  /* ---------- relief ---------- */
  const col = new THREE.Color(), tmp = new THREE.Color(), drawn = (y, x, z) => y - (x * x + z * z) / 14.8e6; // Earth curvature, with refraction
  const DRY = '#d9cb72', GRASS = '#adc25e', SCRUB = '#83a850', CLAY = '#dfae78', LUSH = '#67b052';
  const facet = (k) => 0.94 + mulberry32(k * 7919 + 3)() * 0.12; // one brightness per facet of the relief, shared by everything drawn on it
  const wet = tile.streams.filter((s) => s.permanent).flatMap((s) => along(s.line, 8));
  const woods = tile.woods.map((w) => ({ ...w, box: bounds(w.rings), look: WOODS[w.kind] ?? WOOD }));
  const slopeColour = (slope, alt) => { col.set(DRY).lerp(tmp.set(GRASS), 0.5).lerp(tmp.set(SCRUB), smoothstep(0.08, 0.3, slope)).lerp(tmp.set(CLAY), smoothstep(0.5, 0.75, slope) * 0.6).lerp(tmp.set('#b9ad98'), smoothstep(1300, 2000, alt)); };
  function facets(grid, sheet, colour, keep = () => true) {
    const { cols, rows, step: s, y } = grid;
    for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
      const x = grid.x(i), z = grid.z(j), k = j * cols + i, h = [y[k], y[k + 1], y[k + cols], y[k + cols + 1]]; if (!keep(x + s / 2, z + s / 2)) continue;
      const slope = Math.hypot(h[1] - h[0] + h[3] - h[2], h[2] - h[0] + h[3] - h[1]) / (2 * s);
      [[0, 3, 1], [0, 2, 3]].forEach((tri, half) => {
        const P = tri.map((c) => [x + (c & 1) * s, h[c], z + (c >> 1) * s]), mx = (P[0][0] + P[1][0] + P[2][0]) / 3, mz = (P[0][2] + P[1][2] + P[2][2]) / 3;
        colour(mx, mz, slope, h[0] + REF_ALTITUDE); col.multiplyScalar(facet(2 * (j * (cols - 1) + i) + half));
        const c = sheet.at(x + s / 2, z + s / 2); for (const q of P) { c.position.push(q[0], drawn(q[1], q[0], q[2]), q[2]); c.colour.push(col.r, col.g, col.b); }
      });
    }
  }
  const near = new Sheet({}), far = new Sheet({}); far.at = ((all) => () => all)(far.at(0, 0)); // the far relief is one mesh
  facets(ground, near, (x, z, slope, alt) => {
    slopeColour(slope, alt);
    let d = Infinity; for (const [a, b] of wet) d = Math.min(d, Math.hypot(a - x, b - z));
    col.lerp(tmp.set(LUSH), smoothstep(26, 8, d) * 0.8);
  });
  const nearMeshes = near.meshes(M.ground, plain, { receiveShadow: true, castShadow: true });
  // The outer rows of the plateau slide onto the horizon; its first cells around the tile are replaced by a watertight band.
  for (let j = 0; j < plateau.rows; j++) for (let i = 0; i < plateau.cols; i++) { const e = Math.min(i, j, plateau.cols - 1 - i, plateau.rows - 1 - j), k = j * plateau.cols + i; if (e < 3) plateau.y[k] = lerp(horizon.height(plateau.x(i), plateau.z(j)), plateau.y[k], e / 3); }
  const farColour = (x, z, slope, alt) => slopeColour(slope, alt), hx = tile.w / 2 + 125, hz = tile.d / 2 + 125;
  facets(plateau, far, farColour, (x, z) => Math.abs(x) > hx || Math.abs(z) > hz);
  facets(horizon, far, farColour, (x, z) => Math.max(Math.abs(x), Math.abs(z)) > 6000);
  {
    const rim = [], hw = tile.w / 2, hd = tile.d / 2, s = ground.step, c = far.at();
    for (let x = -hw; x < hw; x += s) rim.push([x, -hd]); for (let z = -hd; z < hd; z += s) rim.push([hw, z]); for (let x = hw; x > -hw; x -= s) rim.push([x, hd]); for (let z = hd; z > -hd; z -= s) rim.push([-hw, z]);
    rim.forEach((a, i) => {
      const b = rim[(i + 1) % rim.length], out = ([x, z]) => [x * hx / hw, z * hz / hd], A = out(a), B = out(b), P = (g, [x, z]) => [x, drawn(g.height(x, z), x, z), z];
      const q = [P(ground, a), P(plateau, A), P(ground, b), P(plateau, B)]; slopeColour(Math.abs(q[0][1] - q[1][1]) / 125, 0); col.multiplyScalar(facet(i >> 2));
      for (const k of [0, 2, 1, 1, 2, 3]) { c.position.push(...q[k]); c.colour.push(col.r, col.g, col.b); }
    });
  }
  const farMeshes = far.meshes(M.far, plain);

  /* ---------- flat things, cut along the facets of the relief: fields, roads, stream banks, water ---------- */
  const sheet = new Sheet({ uv: 2 }), water = new Sheet({ aFlow: 2, aBed: 2 });
  const turn = (p) => p.reduce((s, [x, z], i) => s + x * p[(i + 1) % p.length][1] - z * p[(i + 1) % p.length][0], 0);
  const emit = (part, k, lift, { layer, write }) => {
    const c = layer.at(part.reduce((s, p) => s + p[0], 0) / part.length, part.reduce((s, p) => s + p[1], 0) / part.length), up = turn(part) < 0 ? part : part.reverse();
    for (let i = 1; i + 1 < up.length; i++) for (const p of [up[0], up[i], up[i + 1]]) { c.position.push(p[0], drawn(ground.height(p[0], p[1]), p[0], p[1]) + lift, p[1]); write(c, p, k); }
  };
  const lay = (tri, lift, use) => drape(ground, tri, (part, k) => emit(part, k, lift, use));
  const onSheet = (colour, contrast) => ({ layer: sheet, write(c, p, k) { col.set(colour).multiplyScalar(facet(k)); c.colour.push(col.r, col.g, col.b); c.uv.push(p[2] ?? 0, contrast); } });
  const onWater = { layer: water, write(c, p) { c.aFlow.push(p[2], p[3]); c.aBed.push(p[4], p[5]); } };
  const triangles = (rings) => { const v = rings.map((r) => r.map(([x, z]) => new THREE.Vector2(x, z))), all = rings.flat(); return THREE.ShapeUtils.triangulateShape(v[0], v.slice(1)).map((t) => t.map((k) => all[k])); };
  const cover = (rings, lift, use, carry = () => []) => { // a facet entirely inside the outline is drawn as one triangle, not as the pieces left by the triangulation
    const facets = new Map(), { cols, step: s } = ground;
    for (const t of triangles(rings)) drape(ground, t, (part, k) => { if (!facets.has(k)) facets.set(k, []); facets.get(k).push(part); });
    for (const [k, parts] of facets) {
      const i = (k >> 1) % (cols - 1), j = Math.floor((k >> 1) / (cols - 1)), x = ground.x(i), z = ground.z(j), whole = parts.reduce((a, p) => a + area(p), 0) > (s * s) / 2 - 0.1;
      for (const part of whole ? [[[x, z], [x + s, z + s], k & 1 ? [x, z + s] : [x + s, z]]] : parts) emit(part.map((p) => [...p, ...carry(p)]), k, lift, use);
    }
  };
  const strip = (line, offsets, overlap, attributes, lift, use) => { // attributes(column, row) gives what each point of the ribbon carries
    const rows = ribbon(line, offsets, overlap), at = (i, k) => [...rows[i].at[k], ...attributes(k, rows[i])];
    for (let i = 0; i + 1 < rows.length; i++) for (let k = 0; k + 1 < offsets.length; k++) for (const t of [[at(i, k), at(i, k + 1), at(i + 1, k)], [at(i, k + 1), at(i + 1, k + 1), at(i + 1, k)]]) lay(t, lift, use);
  };

  for (const { rings, look } of woods) cover(rings, 0.05, onSheet(look.floor, 0));

  const rowSets = [], fields = new THREE.Group(), stats = { rangs: 0, lavandeHa: 0 }, rowGeometries = {}, rowMatrix = new THREE.Matrix4(), ex = new THREE.Vector3(), ey = new THREE.Vector3(), ez = new THREE.Vector3(), fieldList = []; plain.add(fields);
  for (const [name, crop] of Object.entries(CROPS)) if (crop.rows) rowGeometries[name] = crop.rows.map(([lo, hi], i) => [2, 0].map((tufts) => rowSegment(SEGMENT * 1.03, crop.size[0], crop.size[1], tufts, lo, hi, 9 + i)));
  tile.crops.forEach(({ code, rings }, index) => {
    const name = Object.keys(CROPS).find((n) => CROPS[n].codes.includes(code)); if (!name) { ignored.add(code); return; }
    const crop = CROPS[name], axis = longAxis(rings[0]), [ux, uz] = axis, side = ([x, z]) => z * ux - x * uz, sides = rings[0].map(side), first = Math.min(...sides) + 1.4;
    fieldList.push({ name, rings, axis, first });
    if (name === 'lavande') stats.lavandeHa += (area(rings[0]) - rings.slice(1).reduce((s, r) => s + area(r), 0)) / 1e4;
    cover(rings, 0.1, onSheet(crop.floor, crop.contrast), (p) => [(side(p) - first) / ROW_STEP]);
    if (!crop.rows) return;
    const cells = new Map();
    for (let v = first; v < Math.max(...sides) - 1; v += ROW_STEP) for (const [a, b] of spans(rings, axis, v)) {
      const n = Math.floor((b - a - 1.6) / SEGMENT);
      for (let i = 0; i < n; i++) {
        const u = (a + b) / 2 + (i + 0.5 - n / 2) * SEGMENT, x = u * ux - v * uz, z = u * uz + v * ux, key = `${Math.floor(x / ROW_CELL)}|${Math.floor(z / ROW_CELL)}`;
        if (!cells.has(key)) cells.set(key, []); cells.get(key).push([x, z]);
      }
    }
    for (const [key, list] of cells) {
      // Above the uniform-buffer limit three.js reads instance matrices as attributes, whatever their number; below it,
      // the count is written in the shader and every mesh would compile its own program. Hence the padding.
      const matrices = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(list.length, 1100) * 16), 16), half = SEGMENT / 2;
      list.forEach(([x, z], k) => {
        ex.set(ux * SEGMENT, ground.height(x + ux * half, z + uz * half) - ground.height(x - ux * half, z - uz * half), uz * SEGMENT).normalize().multiplyScalar(rnd() < 0.5 ? -1 : 1);
        ey.set(0, 1, 0); ez.crossVectors(ex, ey).normalize(); ey.crossVectors(ez, ex);
        rowMatrix.makeBasis(ex, ey.multiplyScalar(0.85 + rnd() * 0.3), ez.multiplyScalar(0.9 + rnd() * 0.2)).setPosition(x, drawn(ground.height(x, z), x, z) + 0.05, z).toArray(matrices.array, 16 * k);
      });
      const set = rowGeometries[name][index % crop.rows.length].map((g) => {
        const mesh = new THREE.InstancedMesh(g, M.rows, 0); mesh.instanceMatrix = matrices; mesh.count = list.length;
        mesh.computeBoundingSphere(); mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; fields.add(mesh); return mesh;
      });
      const [cx, cz] = key.split('|').map((k) => (+k + 0.5) * ROW_CELL); rowSets.push({ cx, cz, set, name, list, axis }); stats.rangs += list.length;
    }
  });

  for (const { kind, width, level, line } of tile.roads) {
    const [, colour, fallback] = ROADS.find(([test]) => test.test(kind)), w = width || fallback, paved = width > 0;
    for (const [x, z] of along(line, 1.5)) for (let a = -w / 2 - 1; a <= w / 2 + 1; a += 1.5) for (let b = -w / 2 - 1; b <= w / 2 + 1; b += 1.5) busy[busyAt(x + a, z + b)] = 1;
    if (level < 1) { strip(line, [-w / 2, w / 2], paved ? w / 2 : 0, () => [0], paved ? 0.24 : 0.17, onSheet(colour, 0)); continue; }
    // A bridge: a straight deck between its two ends, with a parapet on each side.
    const rows = ribbon(line, [-w / 2, w / 2], 1), total = lengthOf(line), ends = [line[0], line.at(-1)].map(([x, z]) => ground.height(x, z) + 0.26); let run = 0;
    const deck = rows.map((r, i) => { if (i) run += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]); return r.at.map(([x, z]) => [x, lerp(ends[0], ends[1], run / total), z]); });
    const c = solids.at(...line[0]), quad = (p, q, r, s, tint) => { for (const v of [p, q, r, q, s, r, p, r, q, q, r, s]) { c.position.push(...v); col.set(tint); c.colour.push(col.r, col.g, col.b); c.uv.push(0, -1); } }; // both faces
    const lift = ([x, y, z], h) => [x, y + h, z];
    for (let i = 0; i + 1 < deck.length; i++) { quad(deck[i][0], deck[i][1], deck[i + 1][0], deck[i + 1][1], colour); for (const k of [0, 1]) quad(lift(deck[i][k], -1.2), lift(deck[i][k], 0.8), lift(deck[i + 1][k], -1.2), lift(deck[i + 1][k], 0.8), '#e2cfa8'); }
  }

  for (const { permanent, line } of tile.streams) {
    const half = STREAM_WIDTH / 2;
    strip(line, permanent ? [-half - 1.6, half + 1.6] : [-1.6, 1.6], 0, () => [0], 0.12, onSheet(permanent ? '#8c8a58' : '#d8c49a', 0));
    if (!permanent) continue; // 1 July: an intermittent stream shows its dry bed
    const fall = clamp((ground.height(...line[0]) - ground.height(...line.at(-1))) / lengthOf(line), 0, 0.12), speed = 1.2 + fall * 24;
    strip(line, [-half, 0, half], 0, (k, { t }) => { const s = k === 1 ? speed : speed * 0.3; return [t[0] * s, t[1] * s, k === 1 ? 1 : 0, fall]; }, 0.2, onWater);
  }
  for (const { rings } of tile.basins) cover(rings, 0.2, onWater, () => [0, 0, 1, 0]);
  sheet.meshes(M.sheet, plain, { receiveShadow: true }); const waterMeshes = water.meshes(M.water, plain);

  /* ---------- buildings ---------- */
  for (const b of tile.buildings) {
    const box = bounds(b.rings), y = raise(b, ground, (x, z, vertices) => {
      const c = solids.at(x, z); for (const [px, py, pz, tint, u, v] of vertices) { c.position.push(px, drawn(py, px, pz), pz); c.colour.push(tint.r, tint.g, tint.b); c.uv.push(u, v); }
    });
    for (let x = box[0]; x <= box[2] + 2; x += 2) for (let z = box[1]; z <= box[3] + 2; z += 2) if (inside(b.rings, x, z)) { busy[busyAt(x, z)] = 1; top(x, z, 0, y); }
    for (const [x, z] of b.rings[0]) top(x, z, 0, y);
  }
  const solidMeshes = solids.meshes(M.building, plain, { castShadow: true, receiveShadow: true });

  /* ---------- trees ---------- */
  const families = treeFamilies(), chunks = new Map(), slim = (h) => lerp(1, 0.62, clamp((h - 4) / 16, 0, 1)); // tall trees have narrower crowns
  const plant = (family, x, z, height) => {
    const key = `${family}|${Math.floor(rnd() * families[family].length)}|${Math.floor(x / CELL)}|${Math.floor(z / CELL)}`;
    if (!chunks.has(key)) chunks.set(key, []); chunks.get(key).push([x, z, height]);
    top(x, z, Math.round(height * slim(height) * 0.5), ground.height(x, z) + height);
  };
  for (const { x, z, height } of tile.trees) plant('feuillu', x, z, height); // real position, real height; the species is unknown
  for (const { rings, height, trees, box, look } of woods) { // real number and median height, positions drawn by the engine
    const own = [], gap = Math.sqrt(area(rings[0]) / Math.max(trees, 1)) * 0.62;
    for (let tries = 0; own.length < trees && tries < trees * 60; tries++) {
      const x = lerp(box[0], box[2], rnd()), z = lerp(box[1], box[3], rnd()), need = gap * (1 - tries / (trees * 60));
      if (!inside(rings, x, z) || busy[busyAt(x, z)] || own.some(([a, b]) => Math.hypot(a - x, b - z) < need)) continue;
      own.push([x, z]); plant(look.mix[Math.floor(rnd() * look.mix.length)], x, z, height * lerp(0.75, 1.2, rnd()));
    }
  }
  for (const { line, height, trees } of tile.hedges) { // a continuous foot of shrubs, and the counted trees at even steps
    const free = ([x, z]) => !busy[busyAt(x, z)];
    for (const [x, z] of along(line, 2.4).filter(free)) plant('haie', x, z, clamp(height * 0.35, 1.6, 3.4) * lerp(0.8, 1.2, rnd()));
    if (trees) for (const [x, z] of along(line, lengthOf(line) / trees).filter(free)) plant('feuillu', x, z, height * lerp(0.8, 1.15, rnd()));
  }
  const treeSets = [], q4 = new THREE.Quaternion(), up3 = new THREE.Vector3(0, 1, 0), m4 = new THREE.Matrix4(), s3 = new THREE.Vector3(), p3 = new THREE.Vector3();
  for (const [key, list] of chunks) {
    const [family, variant, ci, cj] = key.split('|'), info = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3), matrices = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(list.length, 1100) * 16), 16); info.setUsage(THREE.DynamicDrawUsage);
    list.forEach(([x, z, h], i) => {
      const wide = h * slim(h) * lerp(0.88, 1.12, rnd());
      m4.compose(p3.set(x, drawn(ground.height(x, z), x, z) - 0.1, z), q4.setFromAxisAngle(up3, rnd() * 6.28), s3.set(wide, h, wide)).toArray(matrices.array, i * 16); info.setXYZ(i, h, rnd() * 6.28, -100);
    });
    const set = families[family][variant].map((base) => {
      const g = new THREE.BufferGeometry(); for (const name of ['position', 'color']) g.setAttribute(name, base.attributes[name]); g.setAttribute('aTree', info);
      const mesh = new THREE.InstancedMesh(g, M.tree, 0); mesh.instanceMatrix = matrices; mesh.count = list.length;
      mesh.computeBoundingSphere(); mesh.boundingSphere.radius += 3; mesh.castShadow = mesh.receiveShadow = true; mesh.matrixAutoUpdate = false; plain.add(mesh); return mesh;
    });
    treeSets.push({ family, list, cx: (+ci + 0.5) * CELL, cz: (+cj + 0.5) * CELL, set });
  }

  /* ---------- clouds and pollen: weather and air, not part of the tile ---------- */
  const puffs = [[0, 0, 0, 1], [0.95, -0.12, 0.1, 0.72], [-0.9, -0.1, -0.1, 0.78], [0.35, 0.42, -0.1, 0.7], [-0.35, 0.3, 0.2, 0.66], [1.6, -0.25, 0, 0.45], [-1.55, -0.22, 0.1, 0.5]];
  const puff = paint(merge(puffs.map(([x, y, z, r], i) => blob(r, 1, 0.09, i, [x, y, z], [1, 0.72, 1]))), (m) => new THREE.Color('#cdd3ee').lerp(new THREE.Color('#ffffff'), clamp(m.y + 0.7, 0, 1)), 0.03);
  const clouds = new THREE.InstancedMesh(puff, M.cloud, 26), cloudSeeds = Array.from({ length: 26 }, () => ({ x: (rnd() - 0.5) * 9000, z: (rnd() - 0.5) * 9000, y: lerp(420, 900, rnd()), s: lerp(70, 210, rnd()), r: rnd() * 6 }));
  clouds.frustumCulled = false; plain.add(clouds);
  const pollen = new THREE.Sprite(M.pollen); pollen.count = 500; pollen.frustumCulled = false;
  pollen.geometry = pollen.geometry.clone(); pollen.geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(Float32Array.from({ length: pollen.count * 4 }, rnd), 4)); scene.add(pollen);

  const right = new THREE.Vector3(), upL = new THREE.Vector3(), focus = new THREE.Vector3();
  let hour = 18.2, elevation = 0; const relight = () => { elevation = setHour(hour, sun, fill); U.air.value = 1; scene.environment = null; look?.light(); };
  let look = null; // the other dressing, once built and chosen; null = facets
  function update(dt, camera, target) {
    U.now.value += dt; U.windTime.value += dt * (0.35 + U.windForce.value * 1.3);
    U.eye.value.copy(camera.position); sky.position.copy(camera.position);
    const away = (cx, cz, half) => Math.hypot(Math.max(0, Math.abs(camera.position.x - cx) - half), Math.max(0, Math.abs(camera.position.z - cz) - half), Math.max(0, camera.position.y - target.y));
    for (const { cx, cz, set: [close, distant] } of look?.rowSets ?? rowSets) { const d = away(cx, cz, ROW_CELL / 2); close.visible = d < ROW_NEAR; distant.visible = d >= ROW_NEAR && d < ROW_FADE; }
    for (const { cx, cz, set: [close, distant] } of look ? [] : treeSets) { close.visible = away(cx, cz, CELL / 2) < TREE_NEAR; distant.visible = !close.visible; }
    look?.update(camera);
    cloudSeeds.forEach((c, i) => {
      const wrap = (v) => ((v + 45e5) % 9000) - 4500, x = wrap(c.x + U.windDir.value.x * U.windTime.value * 9), z = wrap(c.z + U.windDir.value.y * U.windTime.value * 9), s = c.s * smoothstep(4500, 3600, Math.max(Math.abs(x), Math.abs(z)));
      clouds.setMatrixAt(i, m4.compose(p3.set(x, c.y, z), q4.setFromAxisAngle(up3, c.r), s3.set(s, s * 0.8, s)));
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
  function touch(raycaster) { // both levels are shaken, so the tree is right whichever is on screen
    const hit = raycaster.intersectObjects((look?.treeSets ?? treeSets).flatMap(({ set }) => set.filter((m) => m.visible)), false)[0]; if (!hit) return false;
    const shake = (mesh, i) => { const info = mesh.geometry.attributes.aTree; info.setZ(i, U.now.value); info.needsUpdate = true; }, twin = hit.object.userData.twins?.[hit.instanceId]; shake(hit.object, hit.instanceId); if (twin) shake(...twin); return true;
  }
  relight();
  if (ignored.size) console.warn(`cultures sans habillage : ${[...ignored]}`);
  return {
    scene, ground, tile, update, touch, sun, fill, sky, plain, U, nodes, M, nearMeshes, farMeshes, waterMeshes, solidMeshes, rowSets, treeSets, fieldList, drawn, busyAt: (x, z) => busy[busyAt(x, z)],
    set look(next) { if (look) look.group.visible = false; look = next; plain.visible = !next; if (next) next.group.visible = true; relight(); },
    setHour(h) { hour = h; relight(); }, get hour() { return hour; }, get elevation() { return elevation; },
    flight: createFlight(ground, tops), stats: { ...stats, arbres: [...chunks].reduce((a, [k, l]) => a + (k.startsWith('haie') ? 0 : l.length), 0), arbustes: [...chunks].reduce((a, [k, l]) => a + (k.startsWith('haie') ? l.length : 0), 0) },
  };
}

/* ---------- flight: a closed loop, above everything that stands on the tile ---------- */
const WAYPOINTS = [[420, 262], [300, 252], [180, 242], [90, 232], [30, 170], [70, 50], [190, -50], [250, -165], [190, -270], [120, -350], [50, -360], [-30, -300], [-110, -230], [-200, -140], [-300, -40], [-430, 70], [-560, 150], [-680, 250], [-800, 240], [-930, 190], [-960, 80], [-870, 20], [-740, 60], [-600, 110], [-450, 190], [-330, 260], [-230, 310], [-120, 330], [10, 420], [130, 390], [270, 345], [390, 370], [475, 335], [480, 285]];
function createFlight(ground, tops) {
  const flat = new THREE.CatmullRomCurve3(WAYPOINTS.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal');
  const n = 360, pts = flat.getSpacedPoints(n).slice(0, n), CLEAR = 5.5, at = (a, i) => a[(i + n) % n];
  const floor = pts.map((p) => { let y = ground.height(p.x, p.z); for (let a = -8; a <= 8; a += 4) for (let b = -8; b <= 8; b += 4) y = Math.max(y, ground.height(p.x + a, p.z + b), tops.y[Math.round((p.z + b + tops.d / 2) / 4) * tops.cols + Math.round((p.x + a + tops.w / 2) / 4)]); return y; });
  let h = floor.slice();
  for (let pass = 0; pass < 60; pass++) h = h.map((v, i) => Math.max(floor[i], (at(h, i - 1) + 2 * v + at(h, i + 1)) / 4)); // relax, never through a roof or a crown
  for (let pass = 0; pass < 6; pass++) h = h.map((v, i) => (at(h, i - 1) + 2 * v + at(h, i + 1)) / 4);
  pts.forEach((p, i) => { p.y = h[i] + CLEAR; });
  const curve = new THREE.CatmullRomCurve3(pts, true); curve.arcLengthDivisions = n * 4;
  const length = curve.getLength();
  return { length, at: (metres, out) => curve.getPointAt((((metres / length) % 1) + 1) % 1, out) };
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
  U.light.value = clamp(0.22 + sun.intensity / 4, 0.25, 1.05); return elevation;
}
