// The second dressing: semi-realistic, from the very same tile and the very same placements as the facets of world.js.
// Nothing here is read from the tile beyond what world.js already reads; what is missing is invented below and listed in
// docs/explorations/beta-semi-realiste.md.
import * as THREE from 'three/webgpu';
import {
  Fn, If, attribute, cameraPosition, color, dFdx, dFdy, distance, dot, floor, fract, fwidth, interleavedGradientNoise, ivec2, max, mix, normalize, normalLocal, normalWorldGeometry, positionGeometry,
  positionLocal, positionWorld, pow, screenCoordinate, select, sin, smoothstep as sstep, step, texture, textureLoad, transformNormalToView, uv, varying, vec2, vec3, vertexColor,
} from 'three/tsl';
import { clamp, lerp, mulberry32 } from './tile.js';
import { ROW_CELL, ROW_FADE, ROW_NEAR, ROW_STEP, SEGMENT } from './world.js';
import { BANK, REACH, landCover, pack } from './cover.js';
import { flowerTexture, grassCard, grassTexture, herbCard, lavenderCard, leafAtlas, stonyTexture, wheatCard } from './textures.js';

const FIELDS = { // floor = colour seen from afar; rows = 1 when bare earth shows between them; tall, wide = the plant, in metres
  lavande: { floor: '#7c69b4', rows: 1, tall: 0.46, wide: 1.2 }, céréales: { floor: '#c4a05c', rows: 0.12, tall: 0.62, wide: 2.3 }, aromatiques: { floor: '#87906a', rows: 0.9, tall: 0.42, wide: 1.25 },
  tournesol: { floor: '#a08f35', rows: 0.3 }, fourrage: { floor: '#77873f', rows: 0 }, prairie: { floor: '#92935a', rows: 0 }, verger: { floor: '#a08c60', rows: 0.2 }, repos: { floor: '#a18c5c', rows: 0 },
};
const TUFTS = { // the near ring: per 3.6 m of row, `n` tufts of `cards` alpha-masked cards
  lavande: { card: lavenderCard, n: 4, across: 0.12, cards: 11, size: [1.0, 0.98], open: [0.15, 1.2] },
  céréales: { card: wheatCard, n: 12, across: 1.05, cards: 3, size: [0.8, 0.98], open: [0, 0.35] },
  aromatiques: { card: herbCard, n: 4, across: 0.15, cards: 7, size: [0.8, 0.62], open: [0.2, 1.0] },
};
const RING = 46, RING_FADE = 12, FRINGE = 140, SWELL = 0.27; // metres: tufts end, width of the cross-fade, end of the coarse tufts, thickness the tufts give to a row
const GRASS_RING = 30, GRASS_STEP = 0.7, TREE_CELL = 125, TREE_FADE = [42, 52];
const parcel = (i) => ((i + 1) * 0.61803398875) % 1; // one fixed number per field, the same as in the ground shader
const TREES = { // the tile gives a position and a height, never a species: colours and crowns are the engine's choice
  feuillu: [{ seed: 3, lobes: 7, crown: [0.4, 0.62, 0.3], leaf: 0.3, low: '#303c22', high: '#7d8b50' }, { seed: 8, lobes: 6, crown: [0.44, 0.58, 0.27], leaf: 0.3, low: '#36452a', high: '#8a9a5c' }],
  fruitier: [{ seed: 21, lobes: 5, crown: [0.42, 0.62, 0.28], leaf: 0.32, low: '#4a5540', high: '#a3ad84' }],
  conifère: [{ seed: 13, lobes: 6, crown: [0.34, 0.72, 0.2], leaf: 0.3, needles: true, low: '#24361f', high: '#66803f' }],
  haie: [{ seed: 2, lobes: 4, crown: [0.62, 0.42, 0.42], leaf: 0.55, shrub: true, low: '#33401f', high: '#7d8c48' }],
};

const V3 = (x, y, z) => new THREE.Vector3(x, y, z), hex = (h) => new THREE.Color(h);

/* ---------- geometry helpers ---------- */
class Shape { // position, normal, uv, colour and `leaf` (1 = alpha-masked card, 0 = solid wood, 0.5 = opaque foliage)
  constructor() { this.p = []; this.n = []; this.t = []; this.c = []; this.l = []; }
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
  ball(at, [rx, ry, rz], shade, col, [u, v]) { const g = new THREE.IcosahedronGeometry(1, 0).attributes.position; for (let i = 0; i < g.count; i++) { const p = V3(g.getX(i) * rx, g.getY(i) * ry, g.getZ(i) * rz).add(at); this.add(p, shade(p), [u + g.getX(i) * 0.12, v + g.getY(i) * 0.24], col(p), 0.5); } }
  done(scale = 1) { const g = new THREE.BufferGeometry(); for (const [name, list, size] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.t, 2], ['color', this.c, 3], ['aLeaf', this.l, 1]]) g.setAttribute(name, new THREE.Float32BufferAttribute(list, size)); return g.scale(scale, scale, scale); }
}

/** Leaf cards spread over the lobes of a crown, around a dark core. Normals come from the crown, not from the cards. */
function tree({ seed, lobes, crown: [rx, cy, ry], leaf, needles, shrub, low, high }, near) {
  const rnd = mulberry32(seed), s = new Shape(), centre = V3(0, cy, 0), lowC = hex(low), highC = hex(high), bark = hex(needles ? '#8a6248' : '#75675a'), atlas = needles ? [0.5, 1] : [0, 0.5];
  const balls = Array.from({ length: lobes }, (_, i) => { const a = (i / lobes) * 6.283 * 1.618 + rnd(), up = lerp(-0.45, 0.62, i / Math.max(1, lobes - 1)), out = Math.sqrt(1 - up * up) * 0.52; return { at: V3(Math.cos(a) * rx * out, cy + up * ry, Math.sin(a) * rx * out), r: lerp(0.5, 0.68, rnd()) }; });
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
/** A stretch of row as a smooth ridge, pinched between tufts; `bumps` = 0 for the far version. */
function ridge({ tall, wide }, bumps, seed) {
  const s = new Shape(), rnd = mulberry32(seed), spans = Math.max(1, bumps * 2), K = [[-0.36, 0], [-0.5, 0.5], [-0.27, 0.92], [0.27, 0.92], [0.5, 0.5], [0.36, 0]], N = [[-1, 0.1], [-0.9, 0.5], [-0.4, 1], [0.4, 1], [0.9, 0.5], [1, 0.1]], keep = bumps ? [0, 1, 2, 3, 4, 5] : [0, 2, 3, 5], arc = K.map(() => 0);
  for (let q = 1; q < 6; q++) arc[q] = arc[q - 1] + Math.hypot((K[q][0] - K[q - 1][0]) * wide, (K[q][1] - K[q - 1][1]) * tall);
  const ring = (i) => { const mid = i % 2, k = bumps ? (mid ? 1 : 0.68) : 0.9, x = (i / spans - 0.5) * SEGMENT * 1.02; return keep.map((q) => [V3(x, K[q][1] * tall * k * (mid ? lerp(0.92, 1.08, rnd()) : 1), K[q][0] * wide * lerp(1, k, 0.7 * K[q][1])), V3(bumps && !mid ? 0.001 : 0, N[q][1], N[q][0]).normalize(), [x, arc[q]]]); };
  const rings = Array.from({ length: spans + 1 }, (_, i) => ring(i));
  for (let i = 0; i < spans; i++) for (let q = 0; q + 1 < keep.length; q++) { const [a, b, c, d] = [rings[i][q], rings[i][q + 1], rings[i + 1][q], rings[i + 1][q + 1]]; for (const v of [a, b, c, b, d, c]) s.add(...v); }
  return s.done();
}
/** A tuft: cards leaning outwards from one root, lit as a dome. */
function tuft({ cards, size: [w, h], open: [o0, o1] }, seed) {
  const s = new Shape(), rnd = mulberry32(seed);
  for (let k = 0; k < cards; k++) {
    const a = (k / cards) * 6.283 * 1.618 + rnd() * 0.6, lean = lerp(o0, o1, ((k * 7) % cards) / Math.max(1, cards - 1)), out = V3(Math.cos(a), 0, Math.sin(a)), side = V3(-out.z, 0, out.x), up = out.clone().multiplyScalar(Math.sin(lean)).add(V3(0, Math.cos(lean), 0)), root = out.clone().multiplyScalar(0.06 * w), tone = lerp(0.8, 1.15, rnd());
    for (const [x, y] of [[-0.5, 0], [0.5, 0], [0.5, 1], [-0.5, 0], [0.5, 1], [-0.5, 1]]) { const p = root.clone().addScaledVector(side, x * w).addScaledVector(up, y * h); s.add(p, p.clone().multiply(V3(1.2, 0.5, 1.2)).add(V3(0, 0.55, 0)).normalize(), [x + 0.5, y], { r: tone, g: tone, b: tone }, 1); }
  }
  return s.done();
}

/** Coarse tufts for one stretch of row, seen from beyond the ring: three long cards leaning around it and two across, with the same flowers. */
function fringe({ size: [w, h], open: [, o1] }, wide) {
  const s = new Shape(), quad = (at, side, lean, half, repeat, high = h) => { const out = V3(0, 0, 1), up = out.clone().multiplyScalar(Math.sin(lean)).add(V3(0, Math.cos(lean), 0)); for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) { const p = side.clone().multiplyScalar(x * half).addScaledVector(up, y * high).add(at); s.add(p, V3(0, 0.55, p.z / wide * 1.4).addScaledVector(side, side.x ? 0 : x * 0.5).normalize(), [(x * 0.5 + 0.5) * repeat, y], undefined, 1); } };
  for (const k of [-1, 0, 1]) quad(V3(0, 0, k * 0.12 * wide), V3(1, 0, 0), k * o1 * 0.62, SEGMENT / 2, Math.round(SEGMENT / w));
  for (const [k, tall] of [[-0.37, 0.86], [-0.06, 0.97], [0.21, 0.8]]) quad(V3(k * SEGMENT, 0, 0), V3(0, 0, 1), 0, w * 0.75, 1, h * tall); // uneven, or the rows look like combs
  return s.done();
}

export function createRealistic(world) {
  const { ground, tile, U, nodes, M, scene } = world, { noise, gust, cloudShadow, skyColour } = nodes, group = new THREE.Group(); scene.add(group); group.visible = false;
  const bytes = (data, format, w, h, filter) => Object.assign(new THREE.DataTexture(data, w, h, format), { magFilter: filter, minFilter: filter === THREE.NearestFilter ? filter : THREE.LinearMipmapLinearFilter, generateMipmaps: filter !== THREE.NearestFilter, needsUpdate: true });

  /* ---------- control maps ---------- */
  const cover = landCover(tile, world.fieldList), { w, d } = cover;
  const mapA = bytes(pack([cover.paved, cover.path, cover.wood, cover.river]), THREE.RGBAFormat, w, d, THREE.LinearFilter), mapB = bytes(pack([cover.field, cover.dry]), THREE.RGFormat, w, d, THREE.LinearFilter), mapId = bytes(cover.id, THREE.RedFormat, w, d, THREE.NearestFilter);
  const columns = world.fieldList.length + 1, table = new Float32Array(columns * 2 * 4);
  world.fieldList.forEach(({ name, axis, first }, i) => { const f = FIELDS[name], c = hex(f.floor); table.set([axis[0], axis[1], first, f.tall ?? 0], (i + 1) * 4); table.set([c.r, c.g, c.b, f.rows], (columns + i + 1) * 4); });
  const mapField = Object.assign(new THREE.DataTexture(table, columns, 2, THREE.RGBAFormat, THREE.FloatType), { needsUpdate: true });

  const grassT = grassTexture(), soilT = stonyTexture(512, 1500, [1.2, 9], 5), rockT = stonyTexture(512, 700, [4, 26], 9), flowerT = flowerTexture(), leaves = leafAtlas();
  const lambert = (o) => new THREE.MeshLambertNodeMaterial(o), toEye = distance(U.eye, positionWorld), worldNormal = (n) => transformNormalToView(normalize(n));
  // Dithered cross-fade: two levels of detail share one screen-space threshold, so that each pixel shows exactly one of them.
  const grain = interleavedGradientNoise(screenCoordinate.xy), hides = (f) => grain.greaterThanEqual(f), shows = (f) => grain.lessThan(f);
  const parcelTint = (g) => mix(vec3(0.84, 0.8, 1.24), vec3(1.14, 0.8, 1.12), g); // macro variation: from blue-violet to pink-violet, field by field
  const slopes = (t) => t.rg.sub(0.502).mul(2);

  /* ---------- ground: texture splatting, all layers procedural ---------- */
  const groundMaterial = lambert(), P = positionWorld.xz, N = normalWorldGeometry;
  {
    const vast = texture(noise, P.div(5600)).r, wide = texture(noise, P.div(410)).r, patch = texture(noise, P.div(63)).r, clump = texture(noise, P.div(17)).r, ragged = clump.sub(0.5).mul(1.6);
    const map = P.div(vec2(w, d)).add(0.5), within = step(map.sub(0.5).abs().x, 0.5).mul(step(map.sub(0.5).abs().y, 0.5)), A = texture(mapA, map), B = texture(mapB, map), metres = (v, reach) => v.sub(0.502).mul(2 * reach);
    const turned = vec2(P.x.mul(0.8).sub(P.y.mul(0.6)), P.x.mul(0.6).add(P.y.mul(0.8))); // a second, rotated scale hides the repeats
    const g1 = texture(grassT, P.div(2.1)), g2 = texture(grassT, turned.div(6.7)), e1 = texture(soilT, P.div(3.1)), e2 = texture(soilT, turned.div(11.3));
    const blade = mix(g1.b.mul(g1.a.mul(0.7).add(0.65)), g2.b.mul(g2.a.mul(0.7).add(0.65)), 0.45), stone = mix(e1.b.mul(0.5).add(e1.a.mul(0.75)), e2.b.mul(0.5).add(e2.a.mul(0.75)), 0.4);
    let c, s; const lay = (mask, colour, slope) => { c = mix(c, colour, mask); s = mix(s, slope, mask); };
    const gs = slopes(g1).add(slopes(g2).mul(0.6)), es = slopes(e1).add(slopes(e2).mul(0.7));

    // Dry July grass, greener in the hollows of the noise and by the river; bare earth shows where the clumps thin out.
    const river = metres(A.a, BANK), steep = N.y.oneMinus(), earth = mix(color('#b8a384'), color('#a07f60'), sstep(0.35, 0.7, wide)).mul(stone.mul(1.15).add(0.12));
    const green = sstep(0.75, 0.22, patch.mul(0.4).add(wide.mul(0.3)).add(vast.mul(0.3)).sub(sstep(-14, -3, river).mul(0.3)));
    c = mix(color('#b3a066'), color('#76803f'), green).mul(blade.mul(1.35).add(0.22)).mul(clump.mul(0.6).add(0.72)); s = gs;
    lay(sstep(0.5, 0.68, clump.mul(0.6).add(patch.mul(0.4))).mul(0.55), earth, es);
    // Scrub on the slopes, bare rock high up: slope and altitude are known everywhere, so this also dresses the relief outside the tile.
    lay(sstep(0.004, 0.026, steep.add(patch.sub(0.5).mul(0.025)).add(clump.sub(0.5).mul(0.035)).add(vast.sub(0.5).mul(0.04))).mul(0.85), color('#66713c').mul(blade.mul(1.1).add(0.25)).mul(clump.mul(0.8).add(0.65)), gs);
    lay(sstep(740, 1440, positionWorld.y).mul(0.8), color('#a39a86'), vec2(0)); // 1,300 to 2,000 m
    c = c.mul(mix(vec3(1.16, 1.02, 0.84), vec3(0.84, 0.97, 0.92), sstep(0.32, 0.68, vast)));
    // Rock on the steep facets: triplanar mapping, a conglomerate of pebbles like the ground of the plateau.
    // The three reads happen on steep ground only; explicit gradients make them legal inside a branch.
    const rockMask = sstep(0.1, 0.2, steep.add(ragged.mul(0.05))), q = positionWorld.div(5.3), qx = dFdx(q), qy = dFdy(q), rock = Fn(() => {
      const out = vec3(0).toVar();
      If(rockMask.greaterThan(0.002), () => {
        const tw = pow(N.abs(), vec3(4)), tn = tw.div(tw.x.add(tw.y).add(tw.z)), side = (k) => texture(rockT, q[k]).grad(qx[k], qy[k]), rx = side('zy'), ry = side('xz'), rz = side('xy'), all = rx.mul(tn.x).add(ry.mul(tn.y)).add(rz.mul(tn.z));
        out.assign(vec3(slopes(ry).mul(tn.y).add(vec2(0, slopes(rx).x).mul(tn.x)).add(vec2(slopes(rz).x, 0).mul(tn.z)), all.b.mul(0.55).add(all.a.mul(0.6)).add(0.05)));
      });
      return out;
    })();
    lay(rockMask, color('#b7a386').mul(rock.z), rock.xy.mul(1.3));
    // Woods: litter under the trees.
    lay(sstep(-0.8, 1.2, metres(A.b, REACH).add(ragged.mul(1.5))).mul(within).mul(0.85), mix(color('#5d4c31'), color('#55602f'), sstep(0.4, 0.6, patch)).mul(blade.mul(1.2).add(0.2)), gs);

    // Fields: the identifier under the fragment finds its axis, its phase and its colour; the signed distance cuts the outline.
    const id = textureLoad(mapId, ivec2(floor(P.add(vec2(w / 2, d / 2)).clamp(vec2(0), vec2(w - 1, d - 1))))).r.mul(255).round(), f0 = textureLoad(mapField, ivec2(id, 0)), f1 = textureLoad(mapField, ivec2(id, 1));
    const field = sstep(0.55, 0.95, metres(B.r, REACH).add(ragged.mul(0.25))).mul(step(0.5, id)).mul(within), v = P.y.mul(f0.x).sub(P.x.mul(f0.y)).sub(f0.z).div(ROW_STEP), fv = fract(v), blur = fwidth(v), rows = f1.a;
    const plants = mix(sstep(0.2, 0.28, fv.sub(0.5).abs()), 0.56, sstep(0.25, 0.8, blur)), bare = plants.oneMinus().mul(rows);
    // Analytic shadow of a row on the earth beside it: how far the plant reaches in the direction away from the sun.
    const k = U.sunDir.z.mul(f0.x).sub(U.sunDir.x.mul(f0.y)).div(max(U.sunDir.y, 0.12)).mul(f0.w).div(ROW_STEP), ahead = mix(fv.oneMinus(), fv, sstep(0.05, -0.05, k)).sub(0.27), shaded = mix(sstep(-0.06, 0.06, k.abs().sub(ahead)), k.abs().div(0.46).min(1), sstep(0.25, 0.8, blur)).mul(rows);
    const tall = distance(U.eye.xz, P).smoothstep(ROW_FADE * 0.55, ROW_FADE), bed = tall.max(step(f0.w, 0.01)); // close by, the drawn rows hide this floor: it only has to be dark
    const own = fract(id.mul(0.61803398875)), soil = earth.mul(mix(vec3(1.12, 1.06, 1.0), vec3(1.02, 0.9, 0.8), own)); // pale or reddish, field by field
    const crop = mix(mix(soil.mul(0.4), f1.rgb.mul(mix(vec3(1), parcelTint(own), step(f1.r, f1.b))).mul(wide.mul(0.5).add(0.75)).mul(blade.mul(0.9).add(0.55)), bed), soil, bare).mul(mix(1, 0.5, shaded.mul(bare)));
    lay(field, crop, mix(gs.mul(0.6), es, bare));

    // Tracks and roads, sharpened from their signed distance.
    const dry = metres(B.g, REACH), path = metres(A.g, REACH).add(ragged.mul(0.3)), paved = metres(A.r, REACH), gravel = mix(color('#c3ae8a'), color('#b09a78'), clump).mul(stone.mul(0.75).add(0.42));
    lay(sstep(-0.7, 0.3, dry.add(ragged.mul(0.5))).mul(within), gravel.mul(0.9), es);
    lay(sstep(-0.35, 0.15, path).mul(sstep(1.0, 0.75, path).mul(0.55).add(0.45)).mul(within), gravel, es.mul(0.8)); // grass comes back between the two wheel tracks
    lay(sstep(-0.9, -0.2, paved.add(ragged.mul(0.3))).mul(within), gravel, es.mul(0.8));
    lay(sstep(-0.1, 0.1, paved).mul(within), color('#8f8a83').mul(e1.a.mul(0.25).add(0.8)).mul(patch.mul(0.35).add(0.85)), es.mul(0.18));
    lay(sstep(-1.8, -0.2, river.add(ragged.mul(0.6))).mul(within), color('#6d6248').mul(stone.mul(0.9).add(0.2)), es);

    groundMaterial.colorNode = cloudShadow(c);
    groundMaterial.normalNode = worldNormal(N.add(vec3(s.x.negate(), 0, s.y.negate()).mul(0.55)));
  }

  /* ---------- relief: same points as the facets, normals averaged between them ---------- */
  {
    const all = [...world.nearMeshes, ...world.farMeshes], normals = new Map(), key = (x, z) => (Math.round(x * 2) + 1e5) * 2.1e5 + Math.round(z * 2) + 1e5, a = V3(), b = V3(), c = V3(), n = V3();
    for (const { geometry } of all) { const p = geometry.attributes.position; for (let i = 0; i < p.count; i += 3) { a.fromBufferAttribute(p, i); n.crossVectors(b.fromBufferAttribute(p, i + 1).sub(a), c.fromBufferAttribute(p, i + 2).sub(a)).normalize(); for (let q = 0; q < 3; q++) { const id = key(p.getX(i + q), p.getZ(i + q)), sum = normals.get(id); if (sum) sum.add(n); else normals.set(id, n.clone()); } } }
    for (const { geometry, castShadow } of all) {
      const p = geometry.attributes.position, seen = new Map(), pos = [], nor = [], index = [];
      for (let i = 0; i < p.count; i++) { const id = key(p.getX(i), p.getZ(i)); let at = seen.get(id); if (at === undefined) { at = seen.size; seen.set(id, at); pos.push(p.getX(i), p.getY(i), p.getZ(i)); n.copy(normals.get(id)).normalize(); nor.push(n.x, n.y, n.z); } index.push(at); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(index);
      group.add(Object.assign(new THREE.Mesh(g, groundMaterial), { castShadow, receiveShadow: castShadow, matrixAutoUpdate: false }));
    }
  }

  /* ---------- water: the flow map of world.js, a bed seen through it, Fresnel ---------- */
  {
    const { ripple, normal, fresnel, mirrored, foam } = nodes.water, bed = attribute('aBed', 'vec2'), m = new THREE.MeshBasicNodeMaterial({ polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const pebbles = texture(rockT, P.add(normal.xz.mul(0.35)).div(3.4)), deep = sstep(0, 0.9, bed.x), through = mix(color('#8d7d5a').mul(pebbles.a.mul(0.8).add(0.35)), color('#2f4a3c'), deep.mul(0.8));
    m.colorNode = cloudShadow(mix(through, color('#cfd8d2'), foam.mul(0.18)).mul(U.light).mul(ripple.x.mul(0.3).add(0.75))).add(skyColour(vec3(mirrored.x, mirrored.y.abs(), mirrored.z)).mul(fresnel)).add(U.sunGlow.mul(pow(max(dot(mirrored, U.sunDir), 0), 220).mul(0.5)));
    for (const { geometry } of world.waterMeshes) group.add(Object.assign(new THREE.Mesh(geometry, m), { matrixAutoUpdate: false }));
  }

  /* ---------- buildings: canal tiles and render, computed from the world position and the slope ---------- */
  {
    const m = lambert(), along = normalize(N.xz.add(vec2(1e-4, 0))), across = vec2(along.y.negate(), along.x), roof = step(0.35, N.y), tiled = roof.mul(step(N.y, 0.985)), { wide, high, blur } = nodes.windows;
    const u = dot(P, across), t = vec2(u.div(0.24), dot(P, along).div(max(N.y, 0.3)).div(0.42)), far = sstep(0.7, 0.2, max(fwidth(t.x), fwidth(t.y))), tone = fract(sin(dot(floor(t), vec2(12.99, 78.23))).mul(43758.5)), dome = sin(t.x.mul(6.2832)), lap = fract(t.y);
    const tiles = vertexColor().rgb.mul(vec3(0.72, 0.84, 0.95)).mul(mix(1, tone.mul(0.55).add(0.72).mul(dome.mul(0.22).add(0.85)).mul(sstep(1.0, 0.8, lap).mul(0.4).add(0.6)), far)).mul(texture(noise, P.div(31)).r.mul(0.7).add(0.6));
    const chalk = texture(soilT, vec2(u, positionWorld.y).div(1.7)), stain = texture(noise, vec2(u.div(9), positionWorld.y.div(23))).r, render = vertexColor().rgb.mul(chalk.b.mul(0.16).add(0.78)).mul(stain.mul(0.22).add(0.87));
    const pane = step(wide, 0.13).mul(high).mul(blur), frame = step(wide, 0.155).mul(high).mul(blur), shutter = step(wide, 0.28).mul(high).mul(blur), slats = sin(uv().y.mul(190)).mul(0.1).add(0.95), sash = max(step(wide, 0.008), step(nodes.windows.hole.y.sub(0.53).abs(), 0.008));
    const wall = mix(mix(mix(render, color('#7f8f96').mul(slats), shutter), color('#d9d2c2'), frame), mix(color('#1d232b').add(skyColour(vec3(along.x, 0.35, along.y)).mul(0.14)), color('#c9c2b2'), sash), pane);
    m.colorNode = cloudShadow(mix(wall, mix(vertexColor().rgb.mul(0.8).mul(chalk.a.mul(0.3).add(0.75)), tiles, tiled), roof));
    m.normalNode = worldNormal(N.add(vec3(across.x, 0, across.y).mul(sin(t.x.mul(6.2832).add(1.5708)).mul(-0.55).mul(tiled).mul(far))).add(vec3(across.x, 0, across.y).mul(slopes(chalk).x.mul(0.25)).mul(roof.oneMinus())));
    for (const { geometry } of world.solidMeshes) { const g = new THREE.BufferGeometry(); for (const n of ['position', 'color', 'uv']) g.setAttribute(n, geometry.attributes[n]); g.computeVertexNormals(); group.add(Object.assign(new THREE.Mesh(g, m), { castShadow: true, receiveShadow: true, matrixAutoUpdate: false })); }
  }

  /* ---------- light through leaves and flowers ---------- */
  const sunBehind = pow(max(dot(normalize(positionWorld.sub(cameraPosition)), U.sunDir), 0), 3), lit = (material, albedo, normal, glow) => { material.colorNode = cloudShadow(albedo); material.normalNode = transformNormalToView(normal).toVarying().normalize(); material.emissiveNode = albedo.mul(U.sunColour).mul(sunBehind).mul(glow); };
  // Alpha-masked card. The threshold falls with distance because mipmaps thin the mask out; edges go to alpha-to-coverage.
  const masked = (alpha) => { const m = lambert({ side: THREE.DoubleSide, alphaToCoverage: true }); m.opacityNode = alpha; m.alphaTest = 0.4; m.alphaTestNode = mix(0.42, 0.16, sstep(12, 150, toEye)); m.maskShadowNode = alpha.greaterThan(0.35); return m; };
  const instanced = (base, extra) => { const g = new THREE.BufferGeometry(); for (const n of Object.keys(base.attributes)) g.setAttribute(n, base.attributes[n]); for (const [n, a] of Object.entries(extra)) g.setAttribute(n, a); return g; };
  const NOWHERE = vec3(0, -900, 0); // an instance that shows no pixel is folded into one point, so that it costs no fragment

  /* ---------- rows: a ridge everywhere, tufts of cards near the eye, coarse tufts beyond, cross-faded ---------- */
  const place = attribute('aPlace', 'vec4'); // where the stretch of row stands, and the number of its field
  // uv = metres along the row, metres around its section; the offset keeps two neighbours from showing the same stretch.
  const rowUv = uv().div(1.2).add(varying(positionLocal.xz.div(SEGMENT * 3).floor().mul(0.37))), bloom = texture(flowerT, rowUv), h = varying(positionGeometry.y);
  const tuftTone = texture(noise, positionWorld.xz.div(21)).r.mul(0.6).add(texture(noise, positionWorld.xz.div(140)).r.mul(0.4)), warmth = (own) => mix(vec3(0.72, 0.78, 0.86), vec3(1.2, 1.1, 1.06), tuftTone.mul(0.7).add(own));
  const ringOut = (d) => sstep(RING - RING_FADE, RING, d), leaving = ringOut(distance(U.eye, positionLocal)), under = leaving.toVarying().mul(0.3).add(0.7), swell = leaving.mul(nodes.rowSink.oneMinus()).mul(SWELL);
  const skins = { // foliage at the foot, dark flower, light flower: averaged from the cards, so that both levels have the same colour
    lavande: ['#59603f', '#5b4a90', '#b9a6e2'], céréales: ['#9a7a42', '#a27c40', '#e6c988'], aromatiques: ['#6d7050', '#69754c', '#b0b892'],
  };
  const levels = Object.fromEntries(Object.entries(skins).map(([name, [foot, dark, bright]], i) => {
    const m = lambert(), { tall, wide } = FIELDS[name], tinted = (c, field) => (name === 'lavande' ? c.mul(parcelTint(field)) : c); m.positionNode = M.rows.positionNode.add(normalize(normalLocal).mul(swell)); // the ridge takes the thickness of the tufts as they leave
    const flowers = mix(color(dark), color(bright), bloom.a).mul(bloom.b.mul(0.8).add(0.5)).mul(warmth(0.25));
    m.colorNode = cloudShadow(tinted(mix(color(foot).mul(0.8), flowers, sstep(0.1, 0.3, h.div(tall).add(bloom.b.sub(0.5).mul(0.3)))).mul(sstep(-0.1, 1, h.div(tall)).mul(0.6).add(0.4)).mul(under), place.w)); // under = darker where the tufts cover it
    m.normalNode = worldNormal(varying(normalLocal).add(vec3(slopes(bloom).x, 0, slopes(bloom).y).mul(0.9)));
    const image = TUFTS[name].card(), map = texture(image), far = masked(map.a), d = distance(U.eye, place.xyz), seen = d.toVarying(), y = positionGeometry.y; image.wrapS = THREE.RepeatWrapping;
    far.maskNode = shows(ringOut(seen)).and(hides(sstep(FRINGE * 0.72, FRINGE, seen)));
    far.positionNode = select(d.lessThan(RING - RING_FADE).or(d.greaterThan(FRINGE)), NOWHERE, positionLocal.add(vec3(U.windDir.x, 0, U.windDir.y).mul(gust(positionLocal.xz).mul(0.3).add(0.04).mul(U.windForce).mul(y.mul(y)))));
    lit(far, tinted(map.rgb.mul(warmth(0.25)).mul(uv().y.mul(0.5).add(0.5)), place.w), normalLocal, 0.35);
    return [name, { map, m, far, tinted, shapes: [ridge(FIELDS[name], 4, 5 + i), ridge(FIELDS[name], 0, 5 + i)], fringe: fringe(TUFTS[name], wide) }];
  }));
  const rowSets = world.rowSets.map(({ cx, cz, set: [facet], name, list, axis }) => {
    const field = parcel(world.fieldList.findIndex((f) => f.axis === axis)), at = new THREE.InstancedBufferAttribute(Float32Array.from(list.flatMap(([x, z]) => [x, world.drawn(ground.height(x, z), x, z), z, field])), 4), { shapes, m, far, fringe: coarse } = levels[name];
    const [close, distant, tufts] = [[shapes[0], m], [shapes[1], m], [coarse, far]].map(([g, material]) => { const mesh = new THREE.InstancedMesh(instanced(g, { aPlace: at }), material, 0); Object.assign(mesh, { instanceMatrix: facet.instanceMatrix, count: list.length, receiveShadow: true, matrixAutoUpdate: false }); mesh.computeBoundingSphere(); group.add(mesh); return mesh; });
    return { cx, cz, name, list, axis, field, set: [close, distant], tufts };
  });

  const rings = {}; function ring(name, def, reach, capacity, glow, seed) {
    const level = levels[name], map = level?.map ?? texture(def.card()), m = masked(map.a), g = tuft(def, seed), seeds = new THREE.InstancedBufferAttribute(new Float32Array(capacity * 2), 2); g.setAttribute('aSeed', seeds); seeds.setUsage(THREE.DynamicDrawUsage);
    const own = attribute('aSeed', 'vec2'), y = positionGeometry.y, push = gust(positionLocal.xz).mul(0.3).add(0.04).add(sin(U.windTime.mul(6).add(own.x.mul(40)).add(positionGeometry.x.mul(5))).mul(0.035)).mul(U.windForce).mul(y.mul(y));
    m.positionNode = positionLocal.add(vec3(U.windDir.x.mul(push), 0, U.windDir.y.mul(push))); m.maskNode = hides(sstep(reach - RING_FADE, reach, toEye));
    const plant = map.rgb.mul(vertexColor().rgb).mul(warmth(own.x.mul(0.5))); // colour changes from tuft to tuft, and slowly across the field
    lit(m, level ? level.tinted(plant.mul(uv().y.mul(0.5).add(0.5)), own.y) : plant.mul(mix(vec3(0.62, 0.72, 0.5), vec3(0.8, 0.74, 0.62), sstep(0.35, 0.6, texture(noise, positionWorld.xz.div(63)).r))), normalLocal, glow);
    const mesh = new THREE.InstancedMesh(g, m, capacity); mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); Object.assign(mesh, { count: 0, frustumCulled: false, receiveShadow: true, matrixAutoUpdate: false }); group.add(mesh);
    rings[name] = { mesh, seeds, capacity };
  }
  for (const [i, [name, def]] of Object.entries(TUFTS).entries()) ring(name, def, RING, name === 'céréales' ? 11000 : 4000, 0.35, 31 + i);
  ring('herbe', { card: grassCard, cards: 3, size: [0.7, 0.42], open: [0.1, 0.7] }, GRASS_RING, 6500, 0.4, 41);

  const stand = (r, x, z, turn, size, field = 0.5) => { // one more tuft in the ring
    const k = r.mesh.count; if (k >= r.capacity) return; const c = Math.cos(turn) * size, s = Math.sin(turn) * size;
    r.mesh.instanceMatrix.array.set([c, 0, -s, 0, 0, size, 0, 0, s, 0, c, 0, x, world.drawn(ground.height(x, z), x, z), z, 1], k * 16); r.seeds.array[k * 2] = (turn * 7.13) % 1; r.seeds.array[k * 2 + 1] = field; r.mesh.count++;
  };
  const scatter = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); }, meadow = new Set(['fourrage', 'prairie', 'verger', 'repos']); // a fixed place gives a fixed number: tufts do not move when the ring is rebuilt
  function plantRings(ex, ez, high) {
    for (const r of Object.values(rings)) { r.mesh.count = 0; r.mesh.visible = !high; }
    if (high) return; // seen from above RING metres, every tuft has faded out
    for (const { cx, cz, name, list, field, axis: [ux, uz] } of rowSets) {
      if (Math.hypot(cx - ex, cz - ez) > RING + ROW_CELL * 0.71) continue; const def = TUFTS[name];
      for (const [x, z] of list) { if (Math.hypot(x - ex, z - ez) > RING + 2) continue; for (let k = 0; k < def.n; k++) { const q = scatter(x + k * 1.7, z), q2 = scatter(z - k * 2.3, x), u = ((k + 0.5) / def.n - 0.5) * SEGMENT + (q - 0.5) * 0.25, v = (q2 - 0.5) * 2 * def.across; stand(rings[name], x + u * ux - v * uz, z + u * uz + v * ux, q * 6.283, 0.82 + q2 * 0.36, field); } }
    }
    const i0 = Math.round(ex / GRASS_STEP), j0 = Math.round(ez / GRASS_STEP), n = Math.ceil(GRASS_RING / GRASS_STEP);
    for (let i = i0 - n; i <= i0 + n; i++) for (let j = j0 - n; j <= j0 + n; j++) {
      const q = scatter(i, j), q2 = scatter(j + 0.5, i), x = (i + q - 0.5) * GRASS_STEP, z = (j + q2 - 0.5) * GRASS_STEP; if (Math.hypot(x - ex, z - ez) > GRASS_RING || Math.abs(x) > w / 2 - 1 || Math.abs(z) > d / 2 - 1) continue;
      const t = Math.floor(z + d / 2) * w + Math.floor(x + w / 2); if (world.busyAt(x, z) || cover.path[t] > -0.2 || cover.river[t] > -0.3 || (cover.field[t] > 0.4 && !meadow.has(world.fieldList[cover.id[t] - 1]?.name))) continue;
      stand(rings.herbe, x, z, q * 6.283, 0.55 + q2 * 0.9);
    }
    for (const { mesh, seeds } of Object.values(rings)) for (const a of [mesh.instanceMatrix, seeds]) { a.clearUpdateRanges(); a.addUpdateRange(0, Math.max(1, mesh.count) * a.itemSize); a.needsUpdate = true; }
  }

  /* ---------- trees ---------- */
  const treeSets = [];
  {
    const leaf = attribute('aLeaf', 'float'), wood = step(leaf, 0.25), at = texture(leaves, uv()), barkT = texture(noise, vec2(uv().x.mul(0.5), positionGeometry.y.mul(0.6))), info = attribute('aTree', 'vec3'), root = attribute('aRoot', 'vec3');
    const flutter = sin(U.windTime.mul(7).add(info.y.mul(3)).add(positionGeometry.x.mul(31)).add(positionGeometry.z.mul(23))).mul(0.012).mul(U.windForce.add(0.1)).mul(leaf).mul(info.x.min(9)), moved = M.tree.positionNode.add(vec3(flutter, flutter.mul(0.6), flutter.negate()));
    const own = fract(info.y.mul(5.37)), albedo = mix(vertexColor().rgb.mul(at.rgb).mul(2).mul(mix(vec3(0.86, 0.88, 0.86), vec3(1.2, 1.08, 1.02), own)), vertexColor().rgb.mul(barkT.r.mul(1.1).add(0.45)), wood);
    const fade = sstep(...TREE_FADE, distance(U.eye, root)), seen = fade.toVarying(), alpha = mix(1, at.a, step(0.75, leaf)), looks = [true, false].map((near) => {
      const m = masked(alpha); m.maskNode = near ? hides(seen) : shows(seen); m.maskShadowNode = alpha.greaterThan(0.35).and(near ? seen.lessThan(0.5) : seen.greaterThanEqual(0.5));
      m.positionNode = select(near ? fade.greaterThanEqual(1) : fade.lessThanEqual(0), NOWHERE, moved); lit(m, albedo, normalLocal, wood.oneMinus().mul(0.45)); return m;
    });
    const shapes = Object.fromEntries(Object.entries(TREES).map(([family, kinds]) => [family, kinds.map((k) => [tree(k, true), tree(k, false)])])), cells = new Map(), rnd = mulberry32(6);
    for (const { family, list, set: [facet] } of world.treeSets) list.forEach(([x, z], i) => { const key = `${family}|${Math.floor(rnd() * TREES[family].length)}|${Math.floor(x / TREE_CELL)}|${Math.floor(z / TREE_CELL)}`; if (!cells.has(key)) cells.set(key, []); cells.get(key).push([facet, i]); });
    for (const [key, list] of cells) {
      const [family, kind, ci, cj] = key.split('|'), matrices = new THREE.InstancedBufferAttribute(new Float32Array(Math.max(list.length, 1100) * 16), 16), data = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3), roots = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 3), 3);
      list.forEach(([facet, i], k) => { matrices.array.set(facet.instanceMatrix.array.subarray(i * 16, i * 16 + 16), k * 16); data.array.set(facet.geometry.attributes.aTree.array.subarray(i * 3, i * 3 + 3), k * 3); roots.array.set(matrices.array.subarray(k * 16 + 12, k * 16 + 15), k * 3); });
      const set = shapes[family][kind].map((base, level) => {
        const mesh = new THREE.InstancedMesh(instanced(base, { aTree: data, aRoot: roots }), looks[level], 0); mesh.instanceMatrix = matrices; mesh.count = list.length; mesh.computeBoundingSphere(); mesh.boundingSphere.radius += 3; Object.assign(mesh, { castShadow: true, receiveShadow: true, matrixAutoUpdate: false }); group.add(mesh); return mesh;
      });
      treeSets.push({ cx: (+ci + 0.5) * TREE_CELL, cz: (+cj + 0.5) * TREE_CELL, set });
    }
  }

  /* ---------- sky: the gradient of world.js, clouds as projected noise instead of solid puffs ---------- */
  {
    const m = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, fog: false, depthWrite: false, depthTest: false }), dir = normalize(positionWorld.sub(cameraPosition)), up = max(dir.y, 0), q = dir.xz.div(up.add(0.13)).mul(0.13).sub(U.windDir.mul(U.windTime.mul(0.0016)));
    const field = texture(noise, q).r.mul(0.55).add(texture(noise, q.mul(3.1)).r.mul(0.28)).add(texture(noise, q.mul(9.7)).r.mul(0.17)), lumps = texture(noise, q.add(U.sunDir.xz.mul(0.012)).mul(3.1)).r, density = sstep(0.5, 0.68, field).mul(sstep(0.02, 0.16, dir.y)).mul(0.85);
    const cloud = mix(U.haze.mul(0.85), mix(vec3(1), U.sunColour, 0.25), sstep(0.7, 0.3, lumps).mul(0.6).add(0.4));
    m.colorNode = mix(skyColour(dir).mul(0.96).add(U.sunGlow.mul(sstep(0.99945, 0.99965, dot(dir, U.sunDir))).mul(3)), cloud, density);
    const dome = new THREE.Mesh(world.sky.geometry, m); dome.frustumCulled = false; dome.renderOrder = -10; dome.position.copy(world.sky.position); group.add(dome); group.userData.dome = dome;
  }

  let px = Infinity, pz = Infinity, wasHigh = false;
  return {
    group, rowSets, treeSets, cell: TREE_CELL,
    light() { const { sun, fill } = world; sun.intensity = 5.8; fill.intensity = 2.5; fill.color.copy(U.zenith.value).lerp(new THREE.Color('#ffffff'), 0.55); fill.groundColor.set('#8a7657'); U.air.value = 1.3; },
    update(camera) {
      group.userData.dome.position.copy(camera.position);
      const { x, y, z } = camera.position, up = Math.max(0, y - ground.height(clamp(x, -w / 2, w / 2), clamp(z, -d / 2, d / 2)) - 12), gap = (cx, cz, half) => Math.hypot(Math.max(0, Math.abs(x - cx) - half), Math.max(0, Math.abs(z - cz) - half), up);
      for (const { cx, cz, tufts } of rowSets) tufts.visible = gap(cx, cz, ROW_CELL / 2) < FRINGE;
      for (const { cx, cz, set: [close, distant] } of treeSets) { close.visible = gap(cx, cz, TREE_CELL / 2) < TREE_FADE[1]; distant.visible = true; } // both are drawn while they cross-fade
      const high = camera.position.y - ground.height(camera.position.x, camera.position.z) > RING;
      if (Math.hypot(camera.position.x - px, camera.position.z - pz) > 2 || high !== wasHigh) { wasHigh = high; px = camera.position.x; pz = camera.position.z; plantRings(px, pz, high); }
    },
  };
}
