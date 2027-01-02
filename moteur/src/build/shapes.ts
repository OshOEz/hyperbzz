// What dresses a village of ours, from close by: stones, planks and plants, in triangles that carry their own normals. A leaf is not modelled: a card shows a whole sprig, cut out of one picture (alpha-tested
// foliage cards, scene/foliage.ts), and takes the normal of the round plant that holds it (normal transfer).
import { Color, Euler, IcosahedronGeometry, Matrix4, Quaternion, Vector3 } from 'three';
import { clamp, lerp, put, type Sheet, type Triple } from './ground.ts';

/** Triangles on their way. uv: in the picture of the sprigs. flow: the normal, then the light of the lamps. The alpha of a colour: how much the wind moves it. */
export type Heap = ReturnType<Sheet['at']>;
export type Rnd = () => number;
/** The cells of the picture of the sprigs, two by two, `ROWS` high. `bough`: clumps of small leaves, lit from above; its cards stand up. `needle`: a flat bough of a fir, from its foot to its tip. A card of these two is not drawn when it is seen edge-on (scene/materials.ts). */
export const SPRIGS = { leaf: 0, blossom: 1, lavender: 2, straw: 3, bough: 4, needle: 5 } as const, ROWS = 3;
type Sprig = keyof typeof SPRIGS;
/** A white and full place of that picture, for all that is not a leaf. */
export const FULL = 2 / 512;
/** Added to `u`: a stone cut smooth, whose own grain hardly shows (scene/materials.ts). */
const CUT = 1;
/** Added to `v`: the stones of a wall of rubble, so many for a width of one metre (scene/materials.ts). */
export const RUBBLE = 20;
/** Added to `v`: a face of thin bricks, that the material lays in courses (scene/materials.ts). */
export const BRICK = 200;
type Palette = readonly [dark: string, light: string];

const mixed = (a: string, b: string, t: number) => new Color(a).lerp(new Color(b), Math.min(1, Math.max(0, t)));
/** One corner. `shade`: how much of the sky it sees (baked ambient occlusion). */
function corner(heap: Heap, p: Vector3, n: Vector3, u: number, v: number, colour: Color, shade: number, sway = 0): void {
  put(heap, p.x, p.y, p.z, tint.copy(colour).multiplyScalar(shade), sway);
  heap.uv.push(u, v); heap.flow.push(n.x, n.y, n.z, 0);
}
const tint = new Color();

/* ---------- what is built ---------- */
// The corners of each side of a box, turned outwards; each corner is x + 2y + 4z. The bottom comes last.
const SIDES = [[2, 6, 7, 3], [4, 5, 7, 6], [1, 0, 2, 3], [5, 1, 3, 7], [0, 4, 6, 2], [0, 1, 5, 4]];
type Cut = { yaw?: number; pitch?: number; roll?: number; rough?: number; worn?: boolean; under?: boolean; foot?: number; cut?: boolean };
/** A box on its foot. `rough`: how far its corners go in, for a stone cut by hand, whose edges are then rounded by their normals. `worn`: its top edges are gone too. `foot`: how light its bottom is. `under`: with its bottom. `cut`: sawn smooth. */
export function block(heap: Heap, at: Vector3, [w, h, d]: Triple, colour: Color | string, rnd: Rnd, { yaw = 0, pitch = 0, roll = 0, rough = 0, worn = false, under = false, foot = 1, cut = false }: Cut = {}): void {
  const turn = new Matrix4().compose(at, new Quaternion().setFromEuler(new Euler(pitch, yaw, roll, 'YXZ')), new Vector3(1, 1, 1)), middle = new Vector3(0, h / 2, 0).applyMatrix4(turn), paint = new Color(colour);
  const corners = Array.from({ length: 8 }, (_, i) => new Vector3((i & 1 ? 0.5 : -0.5) * w * (1 - rough * rnd()), (i & 2 ? h * (1 - 0.6 * rough * rnd()) : 0), (i & 4 ? 0.5 : -0.5) * d * (1 - rough * rnd())).applyMatrix4(turn));
  const quad = (all: Vector3[], light: (k: number) => number) => {
    const flat = all[1].clone().sub(all[0]).cross(all[3].clone().sub(all[0])).normalize(), tone = 1 + (rnd() - 0.5) * 0.1;
    for (const k of [0, 1, 2, 0, 2, 3]) corner(heap, all[k], rough ? flat.clone().multiplyScalar(0.8).add(all[k].clone().sub(middle).normalize()).normalize() : flat, FULL + (cut ? CUT : 0), FULL, paint, light(k) * tone);
  };
  const foots = corners.map((_, i) => corners[i & 5]), tops = corners.map((_, i) => corners[i | 2]), rings = [foots, tops]; // from below, each point under its corner
  if (worn) rings.splice(1, 1, foots.map((p, i) => p.clone().lerp(tops[i], 0.62)), tops.map(p => p.clone().lerp(new Vector3(middle.x, p.y, middle.z), 0.2 + 0.12 * rnd())));
  for (let r = 1; r < rings.length; r++) for (const [a, b] of SIDES.slice(1, 5)) quad([rings[r - 1][a], rings[r - 1][b], rings[r][b], rings[r][a]], k => (r === 1 && k < 2 ? foot : 1));
  quad(SIDES[0].map(i => rings.at(-1)![i & 5]), () => 1); // the points the sides end on: a worn edge has no crack
  if (under) quad(SIDES[5].map(i => corners[i]), () => foot);
}
/** A round stick, thinner at its end. */
export function rod(heap: Heap, a: Vector3, b: Vector3, ra: number, rb: number, sides: number, colour: Color | string, { shade = 1, sway = [0, 0] }: { shade?: number; sway?: [number, number] } = {}): void {
  const way = b.clone().sub(a).normalize(), side = new Vector3(Math.abs(way.y) > 0.9 ? 1 : 0, Math.abs(way.y) > 0.9 ? 0 : 1, 0).cross(way).normalize(), other = way.clone().cross(side), paint = new Color(colour);
  const around = Array.from({ length: sides + 1 }, (_, i) => { const t = i / sides * 2 * Math.PI; return side.clone().multiplyScalar(Math.cos(t)).addScaledVector(other, Math.sin(t)); });
  for (let i = 0; i < sides; i++) for (const [k, end] of [[i, 0], [i + 1, 0], [i + 1, 1], [i, 0], [i + 1, 1], [i, 1]]) corner(heap, (end ? b : a).clone().addScaledVector(around[k], end ? rb : ra), around[k], FULL, FULL, paint, shade, sway[end]);
}
/** A stretch of a wall of rubble, from its corners in turn, that looks `out`: the material draws its stones, `stone` metres wide each (`dressed` in scene/materials.ts). `low` and `high`: how light it is at its foot and at its top. */
export function rubble(heap: Heap, corners: Vector3[], out: Vector3, colour: Color, stone: number, low: number, high: number): void {
  for (const k of [0, 1, 2, 0, 2, 3]) corner(heap, corners[k], out, FULL, FULL + Math.max(1, Math.round(stone * RUBBLE)), colour, k < 2 ? low : high);
}
/** A stretch of a wall of thin bricks, from its corners in turn, that looks `out`: the material draws its courses. `low` and `high`: how light it is at its foot and at its top. */
export function brick(heap: Heap, corners: Vector3[], out: Vector3, colour: Color, low: number, high: number): void {
  for (const k of [0, 1, 2, 0, 2, 3]) corner(heap, corners[k], out, FULL, FULL + BRICK, colour, k < 2 ? low : high);
}
const BOULDERS = [0, 1, 2].map(detail => new IcosahedronGeometry(1, detail)); // 20, 80 and 180 triangles
/** A boulder for the heap of the ground, whose material makes it rock (`soil` in scene/materials.ts): a rounded block cut by a few planes, that goes straight down into the ground, `size` its half sides. What it has under its foot is left out. `taper`: how much wider it is at its foot, and narrower at its top, for one that no plane slices from top to bottom. */
export function boulder(heap: Heap, middle: Vector3, size: Vector3, yaw: number, rnd: Rnd, taper = 0): void {
  const p = BOULDERS[size.y < 0.4 ? 0 : size.y < 1.1 ? 1 : 2].getAttribute('position'), square = (v: number) => Math.sign(v) * Math.abs(v) ** 0.7, nameOf = (v: Vector3) => v.toArray().map(k => k.toFixed(2)).join();
  const cuts = Array.from({ length: 9 }, () => ({ way: new Vector3(rnd() - 0.5, (rnd() - 0.4) * 0.8, rnd() - 0.5).normalize(), at: lerp(0.62, 0.95, rnd()) })), points = new Map<string, { at: Vector3; normal: Vector3 }>();
  const corners = Array.from({ length: p.count }, (_, i) => {
    const n = new Vector3().fromBufferAttribute(p, i), name = nameOf(n), known = points.get(name);
    if (known) return known;
    const at = new Vector3(square(n.x), square(n.y), square(n.z)), point = { at, normal: new Vector3() };
    for (const cut of cuts) at.addScaledVector(cut.way, -0.9 * Math.max(0, at.dot(cut.way) - cut.at));
    if (n.y < 0) { const out = Math.max(0.3, Math.hypot(at.x, at.z)); at.set(at.x / out, at.y * 1.7, at.z / out); }
    const wide = 1 - taper * clamp(at.y, -1, 1); at.x *= wide; at.z *= wide;
    at.multiplyScalar(lerp(0.96, 1.04, rnd())).multiply(size).applyAxisAngle(UP, yaw);
    points.set(name, point); return point;
  });
  const faces = Array.from({ length: p.count / 3 }, (_, f) => corners.slice(3 * f, 3 * f + 3));
  for (const [a, b, c] of faces) { const flat = b.at.clone().sub(a.at).cross(c.at.clone().sub(a.at)); for (const { normal } of [a, b, c]) normal.add(flat); }
  for (const { normal } of points.values()) normal.normalize();
  for (const face of faces) if (face.some(({ at }) => at.y > -0.8 * size.y)) for (const { at, normal: round } of face) {
    const normal = face[1].at.clone().sub(face[0].at).cross(face[2].at.clone().sub(face[0].at)).normalize().add(round).normalize();
    put(heap, middle.x + at.x, middle.y + at.y, middle.z + at.z, WHITE);
    heap.uv.push(-1, lerp(0.45, 1, clamp((at.y / size.y + 0.8) / 1.1, 0, 1))); heap.flow.push(normal.x, normal.y, normal.z, 0);
  }
}
/** A pillar of a limestone cliff, for the heap of the ground as a boulder is: a shaft of uneven sides about `r` metres wide, that goes straight down `deep` metres from its broken top, a ledge or two on its way. `grass`: what grows on its top, if any. About 80 triangles. */
export function column(heap: Heap, top: Vector3, r: number, deep: number, rnd: Rnd, grass?: Color): void {
  const sides = 8, turn = rnd() * 7, flutes = Array.from({ length: sides }, () => lerp(0.68, 1.18, rnd())), lean = [rnd() - 0.5, rnd() - 0.5].map(v => v * 0.12);
  const rings = [0, 0.07, 0.3, 0.6, 1].map((t, i, { length }) => {
    const wide = [0.62, 0.96, 1, 1.12, 1.25][i] * r * lerp(0.9, 1.1, rnd()), down = i && i < length - 1 ? t * deep * lerp(0.75, 1.25, rnd()) : t * deep;
    return flutes.map((flute, k) => { const a = turn + (k + (rnd() - 0.5) * 0.3) / sides * 2 * Math.PI, out = wide * lerp(flute, 1, i ? 0.1 : 0.6) * lerp(0.94, 1.06, rnd()); return new Vector3(top.x + Math.cos(a) * out + lean[0] * down, top.y - down - (i < 2 ? rnd() * r * 0.5 : (rnd() - 0.5) * r * 0.6), top.z - Math.sin(a) * out + lean[1] * down); });
  });
  const face = (all: Vector3[], ring: number, side: number, over = false) => {
    const flat = all[1].clone().sub(all[0]).cross(all[2].clone().sub(all[0])).normalize();
    for (const p of all) {
      const round = p.clone().sub(top).setY(over ? r : 0).normalize(), n = flat.clone().multiplyScalar(1.6).add(round).normalize(), hollow = clamp((flutes[side % sides] - 0.68) / 0.4, 0, 1);
      put(heap, p.x, p.y, p.z, grass ?? WHITE); heap.uv.push(over && grass ? 1.1 : -1, over ? 1 : lerp(0.5, 1, hollow) * lerp(1, 0.62, ring / 4)); heap.flow.push(n.x, n.y, n.z, 0);
    }
  };
  for (let i = 0; i + 1 < rings.length; i++) for (let k = 0; k < sides; k++) { const [a, b, c, d] = [rings[i][k], rings[i][(k + 1) % sides], rings[i + 1][k], rings[i + 1][(k + 1) % sides]]; face([a, c, b], i, k); face([b, c, d], i, k + 1); }
  const heart = rings[0].reduce((sum, p) => sum.add(p), new Vector3()).divideScalar(sides).add(new Vector3(0, r * 0.16, 0));
  for (let k = 0; k < sides; k++) face([rings[0][k], rings[0][(k + 1) % sides], heart], 0, k, true);
}
/** An upright block of a cliff for the same heap: a prism of seven uneven sides, `high` metres over its foot and about `wide` across, whose top is worn and leans. It goes on straight down, `under` metres: it stands in the water, or in the slope behind it. About 50 triangles, half as many as show of a boulder. */
export function crag(heap: Heap, foot: Vector3, wide: number, high: number, under: number, rnd: Rnd): Vector3[] {
  const sides = 7, turn = rnd() * 7, long = lerp(0.85, 1.25, rnd()), lean = [rnd() - 0.5, rnd() - 0.5].map(v => v * 0.7), rim = Array.from({ length: sides }, (_, i) => { const a = (i + (rnd() - 0.5) * 0.7) / sides * 2 * Math.PI, r = wide / 2 * lerp(0.78, 1.18, rnd()); return [Math.cos(a) * r * long, Math.sin(a) * r / long]; });
  const rings = [[-under, 1.12], [high * lerp(0.3, 0.6, rnd()), lerp(0.96, 1.1, rnd())], [high * lerp(0.74, 0.9, rnd()), lerp(0.86, 1, rnd())], [high, lerp(0.5, 0.78, rnd())]].map(([up, share], ring) => rim.map(([x, z]) => {
    const s = share * lerp(0.9, 1.1, rnd()), [u, v] = [x * s, z * s]; return new Vector3(u, 0, v).applyAxisAngle(UP, turn).setY(up + (ring > 1 ? u * lean[0] + v * lean[1] + (rnd() - 0.5) * 0.2 * wide : 0)).add(foot);
  }));
  const top = foot.clone().setY(foot.y + high * 1.03), face = (all: Vector3[]) => {
    const flat = all[1].clone().sub(all[0]).cross(all[2].clone().sub(all[0])).normalize();
    for (const p of all) { const n = new Vector3(p.x - foot.x, (p.y - foot.y - high * 0.6) * 0.9, p.z - foot.z).normalize().multiplyScalar(0.35).add(flat).normalize(); put(heap, p.x, p.y, p.z, WHITE); heap.uv.push(-1, lerp(0.5, 1, clamp((p.y - foot.y) / high, 0, 1))); heap.flow.push(n.x, n.y, n.z, 0); }
  };
  for (let r = 0; r < 3; r++) for (let i = 0; i < sides; i++) { const k = (i + 1) % sides, [a, b, c, d] = [rings[r][i], rings[r][k], rings[r + 1][k], rings[r + 1][i]]; if (rnd() < 0.5) { face([a, d, c]); face([a, c, b]); } else { face([a, d, b]); face([b, d, c]); } }
  for (let i = 0; i < sides; i++) face([rings[3][i], top, rings[3][(i + 1) % sides]]);
  return rings[0].map((p, i) => p.clone().lerp(rings[1][i], (foot.y - p.y) / (rings[1][i].y - p.y)));
}
const UP = new Vector3(0, 1, 0), WHITE = new Color('#ffffff');
/** A flat stone, from its rim in turn, seen from above, or from where `way` points. */
export function slab(heap: Heap, rim: Vector3[], colour: Color, way = UP): void { for (let k = 1; k + 1 < rim.length; k++) for (const p of [rim[0], rim[k], rim[k + 1]]) corner(heap, p, way, FULL, FULL, colour, 1); }
/** The face of one squared stone, from its corners in turn, that looks `out`: two triangles, that its normals swell. */
export function stoneFace(heap: Heap, rim: Vector3[], colour: Color, out: Vector3): void {
  const middle = rim.reduce((sum, p) => sum.add(p), new Vector3()).divideScalar(rim.length);
  for (const k of [0, 1, 2, 0, 2, 3]) corner(heap, rim[k], rim[k].clone().sub(middle).normalize().multiplyScalar(0.5).add(out).normalize(), FULL, FULL, colour, k < 2 ? 0.82 : 1);
}
/** A round flat top. */
export function disc(heap: Heap, middle: Vector3, r: number, colour: Color | string): void {
  const up = new Vector3(0, 1, 0), paint = new Color(colour), rim = (k: number) => middle.clone().add(new Vector3(Math.cos(k / 4 * Math.PI) * r, 0, -Math.sin(k / 4 * Math.PI) * r));
  for (let k = 0; k < 8; k++) for (const p of [middle, rim(k), rim(k + 1)]) corner(heap, p, up, FULL, FULL, paint, 1);
}
/** What fills a plant behind its leaves. */
export function core(heap: Heap, middle: Vector3, size: Vector3, colour: Color, sway: number): void {
  const p = CORE.getAttribute('position');
  for (let i = 0; i < p.count; i++) { const n = new Vector3().fromBufferAttribute(p, i); corner(heap, n.clone().multiply(size).add(middle), n, FULL, FULL, colour, 0.55 + 0.25 * n.y, sway); }
}
const CORE = new IcosahedronGeometry(1, 0), ROUND = new IcosahedronGeometry(1, 1);

/* ---------- what grows ---------- */
type Leafy = { sprig: Sprig; large?: boolean; tip?: number; low?: number; high?: number; sway?: [number, number]; round: (p: Vector3) => Vector3 };
/** A card that stands on the middle of its foot. `large`: it shows the middle of its sprig alone, whose leaves are then larger. `tip`: how much of its width is left at its top. `low` and `high`: how light it is there. `round`: the normal of the plant at a point. */
export function card(heap: Heap, foot: Vector3, across: Vector3, up: Vector3, colour: Color, rnd: Rnd, { sprig, large = false, tip = 1, low = 1, high = 1, sway = [0, 0], round }: Leafy): void {
  const cell = SPRIGS[sprig], flip = rnd() < 0.5, [edge, wide] = large ? [0.14, 0.72] : [0.03, 0.94];
  const corners = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([s, t]) => { const p = foot.clone().addScaledVector(across, (s - 0.5) * (t ? tip : 1)).addScaledVector(up, t); return { p, n: round(p), t, u: ((cell % 2) + edge + wide * (flip ? 1 - s : s)) / 2, v: ((cell >> 1) + edge + wide * t) / ROWS }; });
  for (const k of [0, 1, 2, 0, 2, 3]) { const { p, n, u, v, t } = corners[k]; corner(heap, p, n, u, v, colour, t ? high : low, sway[t]); }
}
const from = (middle: Vector3, lift = 0.35) => (p: Vector3) => p.clone().sub(middle).normalize().add(new Vector3(0, lift, 0)).normalize();
/** Leaves all around a point, `count` cards of about `size` metres, on an ellipsoid. */
function leafage(heap: Heap, middle: Vector3, reach: Vector3, count: number, size: number, [dark, light]: Palette, rnd: Rnd, sprig: Sprig, sway: number, round = from(middle)): void {
  const turn = rnd() * 7;
  for (let i = 0; i < count; i++) {
    const y = lerp(-0.45, 1, (i + rnd()) / count), a = turn + i * 2.4 + rnd() * 0.6, flat = Math.sqrt(1 - Math.min(1, y * y)), out = new Vector3(Math.cos(a) * flat, y, Math.sin(a) * flat), long = size * lerp(0.8, 1.2, rnd());
    const across = new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(out).normalize(), up = out.clone().cross(across).addScaledVector(out, (rnd() - 0.3) * 0.9).normalize(); // it lies on the plant, half raised
    const p = middle.clone().add(out.multiply(reach).multiplyScalar(lerp(0.6, 0.95, rnd()))), seen = lerp(sprig === 'blossom' ? 0.86 : 0.6, 1, (y + 0.45) / 1.45);
    card(heap, p.addScaledVector(up, -long / 2), across.multiplyScalar(long), up.multiplyScalar(long), mixed(dark, light, (y + 0.45) / 1.45 + (rnd() - 0.5) * 0.5), rnd, { sprig, low: seen, high: seen, sway: [sway, sway], round });
  }
}
/** The boughs of a crown: `count` clumps of leaves about `size` metres wide, all upright, on an ellipsoid. */
export function boughs(heap: Heap, middle: Vector3, reach: Vector3, count: number, size: number, [dark, light]: Palette, rnd: Rnd, sway: number, round: (p: Vector3) => Vector3): void {
  const turn = rnd() * 7;
  for (let i = 0; i < count; i++) {
    const y = lerp(-0.7, 0.95, (i + rnd()) / count), a = turn + i * 2.4 + rnd() * 0.6, flat = Math.sqrt(1 - y * y), long = size * lerp(0.8, 1.25, rnd()), b = a + (rnd() - 0.5) * 1.2, seen = (y + 0.7) / 1.65;
    const up = new Vector3(-Math.cos(a) * y * 0.6, 1, -Math.sin(a) * y * 0.6).normalize().multiplyScalar(long), p = middle.clone().add(new Vector3(Math.cos(a) * flat, y, Math.sin(a) * flat).multiply(reach).multiplyScalar(lerp(0.6, 0.85, rnd())));
    card(heap, p.addScaledVector(up, -0.5), new Vector3(-Math.sin(b), 0, Math.cos(b)).multiplyScalar(long * 1.15), up, mixed(dark, light, seen + (rnd() - 0.5) * 0.5), rnd, { sprig: 'bough', low: lerp(0.62, 1, seen), high: lerp(0.7, 1, seen), sway: [sway, sway], round });
  }
}
/** A round bush, `h` metres tall. */
export function bush(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd): void {
  const middle = at.clone().add(new Vector3(0, h * 0.36, 0)), wide = h * lerp(0.45, 0.62, rnd()), turn = rnd() * 7, round = from(middle);
  core(heap, middle, new Vector3(wide * 0.75, h * 0.36, wide * 0.75), new Color(colours[0]), 0.1);
  leafage(heap, middle, new Vector3(wide, h * 0.5, wide), Math.round(9 + 4 * h), Math.max(0.3, h * 0.6), colours, rnd, 'leaf', 0.15);
  for (const k of [0, 1, 2]) { // shoots that make it lean and swell, no two alike
    const a = turn + k * 2.1 + rnd(), r = h * lerp(0.2, 0.34, rnd());
    leafage(heap, middle.clone().add(new Vector3(Math.cos(a) * wide * 0.85, h * lerp(-0.12, 0.34, rnd()), Math.sin(a) * wide * 0.85)), new Vector3(r, r * 1.1, r), 4, h * 0.55, colours, rnd, 'leaf', 0.2, round);
  }
}
/** A plant cut in a ball of radius `r`: leaves so close that it hides what is behind it. */
export function ball(heap: Heap, middle: Vector3, r: number, colours: Palette, rnd: Rnd): void {
  core(heap, middle, new Vector3(r, r * 0.92, r).multiplyScalar(0.86), new Color(colours[0]), 0.05);
  leafage(heap, middle, new Vector3(r, r * 0.95, r), Math.round(clamp(r * 34, 8, 44)), Math.max(0.2, r * 0.62), colours, rnd, 'leaf', 0.08);
}
/** A stretch of a row of vines seen from some way off, from `a` to `b` on the ground, `ha` metres high then `hb`: a ridge without a gap, darker at its foot. `leafy`: two cards of leaves that break its edge. */
export function trellis(heap: Heap, a: Vector3, b: Vector3, ha: number, hb: number, colours: Palette, rnd: Rnd, leafy: boolean): void {
  const way = b.clone().sub(a), out = new Vector3(way.z, 0, -way.x).normalize(), paint = mixed(...colours, lerp(0.55, 0.9, rnd())), up = (p: Vector3, h: number, side: number) => p.clone().addScaledVector(out, side * 0.14).setY(p.y + h);
  for (const side of [-1, 1]) {
    const [p, q, r, s] = [a.clone().addScaledVector(out, side * 0.5), b.clone().addScaledVector(out, side * 0.5), up(b, hb, side), up(a, ha, side)], low = out.clone().multiplyScalar(side), high = low.clone().multiplyScalar(0.5).add(UP).normalize();
    for (const [at, n, shade] of [[p, low, 0.42], [q, low, 0.42], [r, high, 1.1], [p, low, 0.42], [r, high, 1.1], [s, high, 1.1]] as const) corner(heap, at, n, FULL, FULL, paint, shade);
    if (leafy) card(heap, a.clone().lerp(b, 0.5).addScaledVector(out, side * 0.12).setY((a.y + b.y) / 2 + 0.35), way.clone().multiplyScalar(1.1), new Vector3(0, 1.6, 0).addScaledVector(out, side * 0.45), mixed(...colours, lerp(0.4, 1, rnd())), rnd, { sprig: 'bough', low: 0.7, high: 1.15, sway: [0, 0.1], round: () => high });
  }
}
/** A vine of a row that goes along `yaw`, `h` metres high: a bent trunk, and shoots that hang on both sides of it, as wide as the row lets them. */
export function vine(heap: Heap, at: Vector3, h: number, yaw: number, colours: Palette, rnd: Rnd): void {
  const head = at.clone().add(new Vector3((rnd() - 0.5) * 0.16, h * 0.45, (rnd() - 0.5) * 0.16)), heart = head.clone().setY(at.y + h * 0.6), round = from(heart, 0.6), way = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw)).multiplyScalar(h * 0.27);
  rod(heap, at.clone().setY(at.y - 0.1), head, h * 0.035, h * 0.028, 3, '#5b442e', { shade: 0.9 });
  for (const side of [-1, 1]) leafage(heap, heart.clone().addScaledVector(way, side * lerp(0.7, 1.3, rnd())).setY(heart.y + (rnd() - 0.5) * 0.2 * h), new Vector3(h * 0.26, h * 0.3, h * 0.26), 4, h * 0.4, colours, rnd, 'leaf', 0.15, round);
}
/** A stretch of a row of vines from some way off, `h` metres high, from `a` to `b` on the ground: two cards that lean on one another, gold at their top and dark at their foot, so that each row stands out from the next. */
export function vineBand(heap: Heap, a: Vector3, b: Vector3, h: number, [dark, light]: Palette, rnd: Rnd): void {
  const way = b.clone().sub(a), out = new Vector3(way.z, 0, -way.x).normalize(), foot = a.clone().lerp(b, 0.5), round = from(foot.clone().setY(foot.y - h * 0.2), 0.7);
  for (const side of [-1, 1]) card(heap, foot.clone().addScaledVector(out, side * h * 0.38), way.clone().multiplyScalar(1.25), new Vector3(0, h, 0).addScaledVector(out, -side * h * 0.5), mixed(dark, light, lerp(0.35, 1, rnd())), rnd, { sprig: 'leaf', large: true, low: 0.2, high: 1.3, sway: [0, 0.1], round });
}
/** An old vine of a row that goes along `yaw`, `h` metres high: a bare trunk, and a small round crown that leaves a gap before the next one, `long` metres further. 16 triangles. */
export function stock(heap: Heap, at: Vector3, h: number, long: number, yaw: number, [dark, light]: Palette, rnd: Rnd): void {
  const way = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), side = new Vector3(Math.sin(yaw), 0, Math.cos(yaw)), wide = Math.min(long, 1.3) * lerp(0.95, 1.25, rnd()), heart = at.clone().add(new Vector3((rnd() - 0.5) * 0.16, h * 0.52, (rnd() - 0.5) * 0.16)), round = from(at.clone().setY(at.y + h * 0.42), 0.5);
  rod(heap, at.clone().setY(at.y - 0.1), heart, h * 0.045, h * 0.034, 3, '#6b4d33', { shade: 1 });
  const leaf = (up: number, across: Vector3, tall: number, lean: number, t: number, low: number, high: number) => card(heap, at.clone().setY(at.y + h * up).addScaledVector(side, -lean * 0.5), across, new Vector3(0, h * tall, 0).addScaledVector(side, lean), mixed(dark, light, t), rnd, { sprig: 'leaf', low, high, sway: [0.05, 0.18], round });
  for (const k of [-1, 1]) leaf(lerp(0.2, 0.34, rnd()), way.clone().multiplyScalar(wide).addScaledVector(side, k * wide * 0.4), lerp(0.6, 0.78, rnd()), k * 0.25, lerp(0.35, 0.95, rnd()), 0.55, 1.25);
  leaf(0.24, side.clone().multiplyScalar(wide * 0.9).addScaledVector(way, (rnd() - 0.5) * 0.5), 0.72, 0, lerp(0.2, 0.7, rnd()), 0.5, 1.15);
  leaf(0.58, way.clone().multiplyScalar(wide * 0.75).addScaledVector(side, wide * (rnd() - 0.5)), lerp(0.36, 0.46, rnd()), (rnd() - 0.5) * 0.5, 1, 0.95, 1.35);
  leaf(0.56, side.clone().multiplyScalar(wide * 0.7).addScaledVector(way, wide * (rnd() - 0.5) * 0.8), 0.34, 0.3, 0.9, 0.9, 1.3);
}
/** A fir of a far slope, whose tip and ragged edge alone are seen: two crossed boughs that stand on their foot, over a dark core. Seven triangles. */
export function farFir(heap: Heap, at: Vector3, h: number, [dark, light]: Palette, rnd: Rnd): void {
  const turn = rnd() * 7, wide = h * lerp(0.5, 0.68, rnd()), tone = mixed(dark, light, rnd() ** 1.5 * 0.8), round = (p: Vector3) => p.clone().sub(at).setY(0).normalize().add(new Vector3(0, 0.6, 0)).normalize();
  rod(heap, at, at.clone().setY(at.y + h * 0.8), wide * 0.34, 0, 3, dark, { shade: 0.9 });
  for (const a of [turn, turn + 1.57]) card(heap, at, new Vector3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(wide), new Vector3(0, h, 0), tone, rnd, { sprig: 'needle', tip: 0.34, low: 0.5, high: 1.15, round });
}
/** An oak that stands alone: a full crown, wider than high, of lobes that hide its limbs. */
export function oak(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd): void {
  const heart = at.clone().add(new Vector3((rnd() - 0.5) * 0.08 * h, h * 0.6, (rnd() - 0.5) * 0.08 * h)), round = from(heart, 0.3), turn = rnd() * 7, wide = h * lerp(0.4, 0.48, rnd());
  rod(heap, at.clone().setY(at.y - 0.15), at.clone().lerp(heart, 0.62), h * 0.05, h * 0.036, 6, '#4f4130', { shade: 0.85 });
  core(heap, heart, new Vector3(wide * 0.66, h * 0.22, wide * 0.66), new Color(colours[0]), 0.1);
  boughs(heap, heart, new Vector3(wide, h * 0.38, wide), 22, h * 0.36, colours, rnd, 0.2, round);
  for (let k = 0; k < 6; k++) { // no two lobes alike
    const a = turn + k * 1.05 + rnd() * 0.5, r = h * lerp(0.15, 0.22, rnd()), lobe = heart.clone().add(new Vector3(Math.cos(a) * wide * 0.85, h * lerp(-0.18, 0.2, rnd()), Math.sin(a) * wide * 0.85));
    boughs(heap, lobe, new Vector3(r, r * 0.8, r), 6, h * 0.27, colours, rnd, 0.25, round);
  }
}
/** An oak of a wood, seen from above: its crown on a plain trunk, in about sixty triangles. */
export function crown(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd): void {
  const wide = h * lerp(0.42, 0.56, rnd()), middle = at.clone().add(new Vector3(0, h * 0.62, 0)), round = from(middle, 0.3), [dark, light] = colours, dry = mixed(light, '#b8963c', rnd() * 0.25).getStyle();
  rod(heap, at.clone().setY(at.y - 0.2), middle, h * 0.045, h * 0.03, 3, '#4f4130', { shade: 0.7 });
  core(heap, middle, new Vector3(wide * 0.66, h * 0.24, wide * 0.66), new Color(dark), 0.1);
  boughs(heap, middle, new Vector3(wide, h * 0.4, wide), 14, h * 0.48, [dark, dry], rnd, 0.15, round);
}
/** A low bush of a wood, seen from above: its boughs alone, on the ground. */
export function thicket(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd): void {
  const wide = h * lerp(0.5, 0.7, rnd()), middle = at.clone().add(new Vector3(0, h * 0.4, 0));
  core(heap, middle, new Vector3(wide * 0.6, h * 0.3, wide * 0.6), new Color(colours[0]), 0.1);
  boughs(heap, middle, new Vector3(wide, h * 0.5, wide), 11, h * 0.7, colours, rnd, 0.15, from(middle, 0.3));
}
/** A bush of a slope that is seen from afar: a few clumps of leaves on the ground, and nothing behind them. */
export function mound(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd): void {
  const wide = h * lerp(0.6, 1.05, rnd()), middle = at.clone().add(new Vector3(0, h * 0.28, 0));
  boughs(heap, middle, new Vector3(wide, h * 0.42, wide * lerp(0.6, 1, rnd())), 6, h * 0.95, colours, rnd, 0.1, from(at.clone().setY(at.y - h * 0.4), 0.3));
}
/** Trees of a hillside, seen from afar: six large boughs, and nothing behind them. */
export function clump(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd): void {
  const middle = at.clone().add(new Vector3(0, h * 0.42, 0));
  boughs(heap, middle, new Vector3(h * 0.5, h * 0.4, h * 0.5), 6, h * 0.8, colours, rnd, 0.1, from(middle, 0.3));
}
/** A wild bush of the mountains, `h` metres tall: a few stems that lean apart from one foot, each with its own clump of leaves and a bare shoot over it, so that it is never a ball. */
export function scrub(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd): void {
  const turn = rnd() * 7, stems = h < 1 ? 3 : 4, round = from(at.clone().add(new Vector3(0, h * 0.25, 0)), 0.3);
  for (let k = 0; k < stems; k++) {
    const a = turn + k * 2.4 + rnd() * 0.8, tall = h * (k ? lerp(0.38, 0.8, rnd()) : 1), out = new Vector3(Math.cos(a), 0, Math.sin(a)), lean = k ? lerp(0.25, 0.65, rnd()) * h : 0.08 * h, r = tall * lerp(0.26, 0.4, rnd());
    const tip = at.clone().addScaledVector(out, lean).add(new Vector3(0, tall, 0)), shoot = tip.clone().sub(at).normalize(), across = new Vector3(-out.z, 0, out.x);
    boughs(heap, at.clone().lerp(tip, 0.55), new Vector3(r, tall * 0.42, r), 4, tall * 0.62, colours, rnd, 0.2, round);
    card(heap, at.clone().lerp(tip, 0.45), across.multiplyScalar(tall * 0.42), shoot.multiplyScalar(tall * 0.6), mixed(...colours, lerp(0.5, 1, rnd())), rnd, { sprig: 'leaf', low: 0.7, high: 1.1, sway: [0.15, 0.45], round });
  }
}
/** A ball of stone, on a pillar. */
export function knob(heap: Heap, middle: Vector3, r: number, colour: string | Color): void {
  const p = ROUND.getAttribute('position'), paint = new Color(colour);
  for (let i = 0; i < p.count; i++) { const n = new Vector3().fromBufferAttribute(p, i); corner(heap, n.clone().multiplyScalar(r).add(middle), n, FULL, FULL, paint, 0.8 + 0.2 * n.y); }
}
/** A tree of the orchards: a short trunk that forks low, and sprigs around the end of each branch, so that the sky shows between them. `low`: never pruned, a round and full crown that starts near the ground. */
export function tree(heap: Heap, at: Vector3, h: number, { colours, sprig, bark, cards, low = false }: { colours: Palette; sprig: Sprig; bark: string; cards: number; low?: boolean }, rnd: Rnd): void {
  const fork = at.clone().add(new Vector3((rnd() - 0.5) * 0.12 * h, h * lerp(0.2, 0.27, rnd()) * (low ? 0.6 : 1), (rnd() - 0.5) * 0.12 * h)), heart = at.clone().add(new Vector3(0, h * 0.55, 0)), round = from(heart, 0.3), limbs = 4, turn = rnd() * 7;
  rod(heap, at.clone().setY(at.y - 0.15), fork, h * 0.05, h * 0.036, 6, bark, { shade: 0.85 });
  if (low) core(heap, heart, new Vector3(0.3, 0.27, 0.3).multiplyScalar(h), new Color(colours[0]), 0.1);
  for (let i = 0; i < limbs; i++) {
    const a = turn + (i + (rnd() - 0.5) * 0.5) / limbs * 2 * Math.PI, way = (reach: number, up: number, off = 0) => at.clone().add(new Vector3(Math.cos(a + off) * reach * h, up * h, Math.sin(a + off) * reach * h)), elbow = way(lerp(0.13, 0.2, rnd()), low ? lerp(0.26, 0.36, rnd()) : lerp(0.42, 0.52, rnd()));
    rod(heap, fork, elbow, h * 0.028, h * 0.018, 4, bark, { shade: 0.8, sway: [0, 0.15] });
    for (const side of [-1, 1]) {
      const tip = way(lerp(0.24, 0.36, rnd()), low ? lerp(side < 0 ? 0.36 : 0.62, side < 0 ? 0.56 : 0.86, rnd()) : lerp(0.6, 0.86, rnd()), side * lerp(0.3, 0.6, rnd()));
      rod(heap, elbow, tip, h * 0.016, h * 0.007, 3, bark, { shade: 0.75, sway: [0.15, 0.35] });
      leafage(heap, tip, new Vector3(0.17, low ? 0.15 : 0.13, 0.17).multiplyScalar(h), cards, h * (0.13 + 1.08 / cards), colours, rnd, sprig, 0.35, round);
    }
  }
}
/** A narrow flame of leaves. `slim`: how wide it is for a metre of height, half of it. */
export function cypress(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd, slim = 0.105): void {
  const top = at.clone().add(new Vector3(0, h, 0)), wide = (t: number) => h * slim * Math.sin(Math.PI * lerp(0.2, 1, t)) ** 0.8;
  rod(heap, at.clone().add(new Vector3(0, h * 0.03, 0)), top, h * slim * 0.81, 0, 6, colours[0], { shade: 0.6, sway: [0, 0.4] });
  for (let i = 0; i < 40; i++) {
    const t = (i + rnd()) / 40, a = i * 2.4 + rnd(), out = new Vector3(Math.cos(a), 0, Math.sin(a)), size = h * lerp(0.2, 0.11, t), foot = at.clone().addScaledVector(out, wide(t) * 0.75).setY(at.y + h * t * 0.93 - size * 0.3);
    card(heap, foot, new Vector3(-out.z, 0, out.x).multiplyScalar(size), new Vector3(0, size * 1.3, 0).addScaledVector(out, -size * 0.12), mixed(...colours, rnd()), rnd, { sprig: 'leaf', low: 0.65, high: 1, sway: [0.4 * t, 0.4 * t], round: p => p.clone().sub(at).setY(0).normalize().add(new Vector3(0, 0.25, 0)).normalize() });
  }
}
/** A fir that stands alone: whorls of flat boughs that droop, shorter and shorter up to its tip, over a dark core that hides its trunk. About 230 triangles, whatever its height `h`. */
export function fir(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd): void {
  const wide = h * lerp(0.2, 0.27, rnd()), turn = rnd() * 7, whorls = 11, round = (p: Vector3) => p.clone().sub(at).setY(0).normalize().add(new Vector3(0, 0.55, 0)).normalize(), rise = (t: number) => at.y + h * lerp(0.1, 0.93, t);
  rod(heap, at.clone().setY(at.y - 0.3), at.clone().setY(at.y + h * 0.3), h * 0.022, h * 0.016, 4, '#4d3f33', { shade: 0.8 });
  for (const t of [0, 0.3, 0.6]) rod(heap, at.clone().setY(rise(t) - h * 0.02), at.clone().setY(Math.min(rise(t + 0.5), at.y + h)), wide * (1 - t) * 0.5, 0, 6, colours[0], { shade: 0.8, sway: [0.1 * t, 0.1 + 0.3 * t] });
  for (let w = 0; w < whorls; w++) {
    const t = w / whorls, count = w < 5 ? 9 : 7, reach = wide * (1 - t) ** 0.85 + h * 0.03, droop = lerp(0.62, 0.15, t);
    for (let i = 0; i < count; i++) {
      const a = turn + w * 0.4 + (i + (rnd() - 0.5) * 0.6) / count * 2 * Math.PI, out = new Vector3(Math.cos(a), 0, Math.sin(a)), long = reach * lerp(0.8, 1.2, rnd()), lean = droop + (rnd() - 0.5) * 0.35, roll = (rnd() - 0.5) * 1.1;
      const up = out.clone().multiplyScalar(Math.cos(lean)).add(new Vector3(0, -Math.sin(lean), 0)), side = new Vector3(-out.z, 0, out.x), across = side.multiplyScalar(Math.cos(roll)).addScaledVector(up.clone().cross(side).normalize(), Math.sin(roll)), lit = rnd() * 0.7 + t * 0.3;
      card(heap, at.clone().setY(rise(t) + h * 0.05 * rnd()).addScaledVector(out, long * 0.08), across.multiplyScalar(Math.max(long * 0.85, h * 0.09)), up.multiplyScalar(long), mixed(...colours, lit), rnd, { sprig: 'needle', low: 0.6, high: 1.15, sway: [0.1 * t, 0.15 + 0.25 * t], round });
    }
  }
  for (const a of [turn, turn + 1.57]) card(heap, at.clone().setY(at.y + h * 0.84), new Vector3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(h * 0.09), new Vector3(0, h * 0.18, 0), mixed(...colours, 0.8), rnd, { sprig: 'needle', sway: [0.3, 0.45], round });
}
/** A plant whose sprigs all rise from its foot and open: lavender, dry grass. `count`: cards around the one of its middle; every other one goes to `fine`. */
export function tuft(heap: Heap, at: Vector3, h: number, wide: number, colour: Color, rnd: Rnd, sprig: Sprig, count: number, fine = heap): void {
  const turn = rnd() * 7, heart = at.clone().add(new Vector3(0, -h * 0.4, 0));
  for (let i = -1; i < count; i++) {
    const a = turn + i / count * 2 * Math.PI + (rnd() - 0.5) * 0.5, out = new Vector3(Math.cos(a), 0, Math.sin(a)), open = i < 0 ? 0 : lerp(0.35, 0.75, rnd()), tall = h * (i < 0 ? 1 : lerp(0.8, 1, rnd()));
    card(i % 2 ? heap : fine, at.clone().addScaledVector(out, i < 0 ? 0 : wide * 0.08), new Vector3(-out.z, 0, out.x).multiplyScalar(wide * lerp(0.8, 1.05, rnd())), new Vector3(0, tall * Math.cos(open), 0).addScaledVector(out, tall * Math.sin(open)), colour.clone().multiplyScalar(lerp(0.85, 1, rnd())), rnd,
      { sprig, low: 0.5, high: 1, sway: [0, 0.5], round: from(heart, 0.5) });
  }
}
/** One card of standing straw. */
export function straw(heap: Heap, at: Vector3, h: number, wide: number, colour: Color, rnd: Rnd): void {
  const a = rnd() * Math.PI, lean = (rnd() - 0.5) * 0.5, up = new Vector3(0, 1, 0);
  card(heap, at, new Vector3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(wide), new Vector3(-Math.sin(a) * lean, 1, Math.cos(a) * lean).multiplyScalar(h), colour, rnd, { sprig: 'straw', low: 0.6, high: 1, sway: [0, 0.8], round: () => up });
}
/** Leaves flat on a wall, or on a table: `up` and `across` are those of the patch, in metres. */
export function patch(heap: Heap, middle: Vector3, across: Vector3, up: Vector3, count: number, size: number, colours: Palette, rnd: Rnd, sprig: Sprig = 'leaf'): void {
  const out = across.clone().cross(up).normalize(), [a, b] = [across.clone().normalize(), up.clone().normalize()];
  for (let i = 0; i < count; i++) {
    const s = rnd() - 0.5, t = (i + rnd()) / count - 0.5, turn = (rnd() - 0.5) * 1.6, way = b.clone().multiplyScalar(Math.cos(turn)).addScaledVector(a, Math.sin(turn)).addScaledVector(out, rnd() * 0.5), long = size * lerp(0.75, 1.25, rnd());
    card(heap, middle.clone().addScaledVector(across, s).addScaledVector(up, t).addScaledVector(way, -long / 2).addScaledVector(out, 0.03 + 0.1 * rnd()), a.clone().multiplyScalar(Math.cos(turn)).addScaledVector(b, -Math.sin(turn)).multiplyScalar(long), way.multiplyScalar(long), mixed(...colours, rnd()), rnd, { sprig, low: 0.75, sway: [0.05, 0.1], round: () => out });
  }
}
/** A melon plant, `h` metres high: large leaves that lie over one another, wider than high. */
export function melonPlant(heap: Heap, at: Vector3, h: number, colours: Palette, rnd: Rnd): void {
  const heart = at.clone().setY(at.y - h * 0.6), turn = rnd() * 7, round = from(heart, 0.6);
  for (let i = 0; i < 5; i++) {
    const a = turn + i * 2.4 + rnd() * 0.6, out = new Vector3(Math.cos(a), 0, Math.sin(a)), size = h * lerp(1.5, 2.1, rnd()), lift = lerp(0.45, 0.95, rnd());
    card(heap, at.clone().addScaledVector(out, h * (i < 2 ? -0.35 : 0.15)), new Vector3(-out.z, 0, out.x).multiplyScalar(size), new Vector3(0, Math.sin(lift), 0).addScaledVector(out, Math.cos(lift)).multiplyScalar(size * 0.95), mixed(...colours, rnd()), rnd, { sprig: 'leaf', large: true, low: 0.4, high: 1, sway: [0, 0.12], round });
  }
}
/** A round fruit on the ground. */
export function fruit(heap: Heap, at: Vector3, r: number, colour: Color): void {
  const p = CORE.getAttribute('position');
  for (let i = 0; i < p.count; i++) { const n = new Vector3().fromBufferAttribute(p, i); corner(heap, n.clone().multiplyScalar(r).add(at), n, FULL, FULL, colour, 0.75 + 0.25 * n.y); }
}
/** A pine that the wind has laid over: a bare trunk that bends to `lee`, and long sprays of needles that all stream that way, in one flame. */
export function windswept(heap: Heap, at: Vector3, h: number, lee: Vector3, colours: Palette, rnd: Rnd): void {
  const spine = (t: number) => at.clone().add(new Vector3(0, h * (0.98 * t - 0.12 * t * t), 0)).addScaledVector(lee, h * 0.62 * t ** 1.7), side = new Vector3(-lee.z, 0, lee.x), stream = lee.clone().multiplyScalar(0.72).add(new Vector3(0, 0.62, 0)).normalize();
  for (let k = 0; k < 5; k++) rod(heap, spine(k * 0.17).add(new Vector3(0, k ? 0 : -0.3, 0)), spine((k + 1) * 0.17), h * lerp(0.034, 0.012, k / 5), h * lerp(0.034, 0.012, (k + 1) / 5), 5, '#4a3f30', { shade: 0.75 });
  const wide = (t: number) => h * 0.2 * Math.sin(Math.PI * lerp(0.12, 0.97, t)) ** 0.75;
  for (const t of [0.2, 0.45, 0.7]) core(heap, spine(lerp(0.3, 1, t)), new Vector3(1, 1, 1).multiplyScalar(wide(t) * 0.8), new Color(colours[0]), 0.1);
  for (let i = 0; i < 84; i++) {
    const t = (i + rnd()) / 84, a = i * 2.4 + rnd(), middle = spine(lerp(0.26, 1.02, t)), out = side.clone().multiplyScalar(Math.cos(a)).addScaledVector(new Vector3(0, 1, 0), Math.sin(a) * 0.9).addScaledVector(lee, -Math.sin(a) * 0.45), long = h * lerp(0.26, 0.18, t), foot = middle.clone().addScaledVector(out, wide(t) * lerp(0.55, 1, rnd()));
    const up = stream.clone().addScaledVector(out, 0.28).add(new Vector3(0, (rnd() - 0.5) * 0.3, 0)).normalize(), across = up.clone().cross(rnd() < 0.5 ? out : side).normalize();
    card(heap, foot.addScaledVector(up, -long * 0.45), across.multiplyScalar(long * 0.52), up.multiplyScalar(long * 1.15), mixed(...colours, clamp(0.35 + 0.5 * Math.sin(a) + (rnd() - 0.5) * 0.5, 0, 1)), rnd, { sprig: 'leaf', low: 0.6, high: 1, sway: [0.15 + 0.2 * t, 0.3 + 0.3 * t], round: from(middle, 0.3) });
  }
}
/** A cloth held by its four corners, given in turn, and hollow between them by `sag` metres, with a short hem that waves. */
export function cloth(heap: Heap, [a, b, c, d]: Vector3[], sag: number, colour: Color, hem: number): void {
  const N = 6, at = (s: number, t: number) => { const p = a.clone().lerp(b, s).lerp(d.clone().lerp(c, s), t); p.y -= sag * (Math.sin(Math.PI * s) + Math.sin(Math.PI * t)) / 2; return p; };
  const quad = (ps: Vector3[], shades: number[]) => { const n = ps[1].clone().sub(ps[0]).cross(ps[3].clone().sub(ps[0])).normalize(); if (n.y < 0) n.negate(); for (const k of [0, 1, 2, 0, 2, 3]) corner(heap, ps[k], n, FULL, FULL, colour, shades[k]); };
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) quad([[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([s, t]) => at(s / N, t / N)), [1, 1, 1, 1]);
  for (const edge of [(s: number) => at(s, 0), (s: number) => at(s, 1), (s: number) => at(0, s), (s: number) => at(1, s)]) for (let i = 0; i < N; i++) {
    const [p, q] = [edge(i / N), edge((i + 1) / N)]; quad([p, q, q.clone().setY(q.y - hem * (i % 2 ? 0.6 : 1)), p.clone().setY(p.y - hem * (i % 2 ? 1 : 0.6))], [0.92, 0.92, 0.8, 0.8]);
  }
}
