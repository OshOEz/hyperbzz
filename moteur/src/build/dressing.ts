// What dresses a village of ours: one small shape for each kind of its decor.json, gathered by the way it is drawn, so that a thousand stones stay one draw call. The stones, planks and plants themselves:
// build/shapes.ts. Local axes: those of its tile.
import { CatmullRomCurve3, Color, Vector3 } from 'three';
import type { Decor, High, Item, Spot } from '../../../commun/decor.ts';
import { localAt, yawAt, zeroOf, type Placed } from './decor.ts';
import { Grid } from '../../../commun/tile.ts';
import { EVEN, Ground, SIDE, Sheet, area, clamp, fill, hash, lengthOf, lerp, moorOf, mulberry32, nearest, pen, put, signedArea, smoothstep, soil, spans, strip, triangles, type MeshData, type P, type Triple } from './ground.ts';
import { ball, block, boulder, brick, bush, cloth, clump, column, crag, crown, cypress, disc, farFir, fir, fruit, knob, melonPlant, mound, oak, patch, rod, rubble, scrub, slab, stock, stoneFace, straw, thicket, tree, trellis, tuft, vine, vineBand, windswept, type Heap, type Rnd } from './shapes.ts';
import { STYLES, type Lamp, type Palette } from './styles.ts';

/** `earth`: flat on the ground. `solid`: what casts a shadow. `wood`: the crowns of a wood, too many to cast: each is darker below. `low`: what is seen from close by only, and casts none: small plants, dry stone, furniture. `fine`: the part of the `low` plants that goes first with the distance. `glow`: light, at night only. `soil`: the fine ground, and its boulders. `lamps`: what lights the corners of all that. `crowns`: the trees she flies over. */
type Heaps = { earth: Sheet; solid: Heap; wood: Heap; low: Heap; fine: Heap; glow: Sheet; soil: Heap; lamps: Lamp[]; crowns: Pick<Placed, 'foot' | 'top'>[] };
/** `to`: the local place of a point of the item, in metres to its right and to its front. `on`: the same on the ground, or `up` over it. `hung`: `up` over the foot of the piece it stands against. `yaw`: how far it is turned, in radians around y. `ground`: what it stands on, or the height that its `up` gives it. `height`: that of the ground, or of the bare earth laid on it. `palette`: the colours of the style. `grow`: for what is FLAT, the scale of the piece it stands against. */
type Place = { to(spot: Spot | High): P; on(right: number, front: number, up?: number): Vector3; hung(right: number, up: number, front: number): Vector3; yaw: number; ground: Ground; height(x: number, z: number): number; rnd: Rnd; palette: Palette; grow: number };
type Draw = (item: Item, heaps: Heaps, place: Place) => void;

const LIFT = 0.12; // metres: over the fields, that lie at 0.1
const SETTS = ['#77737a', '#aea49f'] as const;
const HAY = new Color('#a3b47e'); // the picture of the straw is orange
const WOOD = '#7a5636', GREY_WOOD = '#6b4a32', CLAY = '#a8562f', IRON = '#2e2a27', PANE = '#3d4258';
const FROTH = new Color('#ffffff');
const LEAVES = { bush: ['#504a2c', '#a19a66'], dusty: ['#645d42', '#bbb28c'], olive: ['#5d5a3e', '#b3ad84'], cypress: ['#1c2814', '#465428'], fullCypress: ['#2a351a', '#6a7342'], vine: ['#3a5426', '#80984a'], almond: ['#dfcabf', '#fff8f0'], tree: ['#333f1e', '#8a9450'], pink: ['#c0557d', '#f0a9c0'], oleander: ['#a83a5e', '#f79ab4'], oak: ['#42452b', '#b0b066'], shade: ['#3f4532', '#adb078'], box: ['#454c22', '#98933f'], lawn: ['#6e6638', '#7e742f'], cabbage: ['#4a6350', '#b4cdb0'], rust: ['#6b4a2a', '#c98a52'], melon: ['#4a6128', '#b3c07a'], pine: ['#3a3f28', '#9a9660'], silver: ['#73775a', '#d6d8b8'], golden: ['#565024', '#aaa04e'], vineyard: ['#4a5524', '#b3b25a'], trellis: ['#3f541e', '#80903c'], fir: ['#2c3a1c', '#8f9c4c'], farFir: ['#5a5620', '#ccb24e'], farLeaf: ['#6a6a22', '#d8c050'], copper: ['#4a342a', '#a0765c'], amber: ['#7d6a1e', '#e2c344'], goldVine: ['#454a16', '#c6b83e'], kermes: ['#5e5026', '#c6b05c'], greyish: ['#746a4c', '#d0c69c'], gorse: ['#745c24', '#e8b440'], carob: ['#524a1e', '#baaa54'], rosemary: ['#645a36', '#beb074'] } as const;
const WARM = '#ffb347', PALE = '#ffdf9e';

/* ---------- on the ground ---------- */
/** Bare earth inside an outline, or a shadow, which fades over `soft` metres around it. */
function lay(ground: Ground, use: ReturnType<typeof pen>, outline: P[], soft: number, lift = LIFT): void {
  fill(ground, [outline], lift, use, () => [1]);
  strip(ground, [...outline, outline[0], outline[1]], signedArea(outline) > 0 ? [-soft, 0] : [0, soft], 0, k => [(signedArea(outline) > 0) === (k > 0) ? 1 : 0], lift, use);
}
/** What a roof or a wall takes of the light of the sky, on the ground: see `earth` in scene/materials.ts. */
const dim = ({ earth }: Heaps) => pen(earth, '#2a1606', 0.85);
/** A worn ribbon along a way: `half` metres to each side, then `soft` ones where it fades. */
function wear(ground: Ground, { earth }: Heaps, line: P[], half: number, soft: number, colour: string, most = 1): void {
  strip(ground, line, [-half - soft, -half, half, half + soft], 0, k => [k % 3 ? most : 0], LIFT, pen(earth, colour, 0), EVEN);
}
const smooth = (line: P[], closed: boolean): P[] => { const points = new CatmullRomCurve3(line.map(([x, z]) => new Vector3(x, 0, z)), closed, 'centripetal').getPoints(line.length * 3).map(({ x, z }) => [x, z]); return closed ? points.slice(1) : points; };
const ruts = ({ ground, palette }: Place, heaps: Heaps, line: P[]) => { for (const side of [-0.55, 0.55]) wear(ground, heaps, line.map(([x, z], i) => { const [a, b] = line[Math.max(i - 1, 0)], [c, d] = line[Math.min(i + 1, line.length - 1)], l = Math.hypot(c - a, d - b); return [x - (d - b) / l * side, z + (c - a) / l * side]; }), 0.04, 0.34, palette.track, 0.5); };
/** Walks along a line by steps of `step` metres: the middle of each one, the way it goes as a yaw, and its length. */
function walk(line: P[], step: () => number, use: (x: number, z: number, yaw: number, long: number) => void): void {
  let i = 1, done = 0;
  for (let u = 0, total = lengthOf(line); u < total - 0.05;) {
    const long = Math.min(step(), total - u), at = u + long / 2;
    for (;;) {
      const [x, z] = line[i - 1], [a, b] = line[i], l = Math.hypot(a - x, b - z);
      if (at > done + l && i + 1 < line.length) { done += l; i++; continue; }
      const t = (at - done) / l; use(lerp(x, a, t), lerp(z, b, t), Math.atan2(z - b, a - x), long); break;
    }
    u += long;
  }
}
const stoneOf = (rnd: Rnd, { stone }: Palette) => { const c = new Color(stone[0]).lerp(new Color(stone[1]), rnd()); return rnd() < 0.15 ? c.lerp(new Color('#a39c8c'), 0.6) : c; };
/** Points strewn inside an outline, at least `gap` metres from one another. */
function strewn(outline: P[], gap: number, rnd: Rnd): P[] {
  const xs = outline.map(p => p[0]), zs = outline.map(p => p[1]), out: P[] = [];
  for (let k = 0; k < 900; k++) {
    const x = lerp(Math.min(...xs), Math.max(...xs), rnd()), z = lerp(Math.min(...zs), Math.max(...zs), rnd());
    if (spans([outline], [1, 0], z).some(([a, b]) => x > a && x < b) && out.every(([a, b]) => Math.hypot(a - x, b - z) > gap)) out.push([x, z]);
  }
  return out;
}
/** The same up to `half` metres on both sides of a line. */
function strewnAlong(line: P[], half: number, gap: number, rnd: Rnd): P[] {
  const out: P[] = [];
  walk(line, () => gap * gap / half * 0.62, (x, z, yaw) => { const side = (rnd() + rnd() - 1) * half * 0.9 + (rnd() - 0.5) * half * 0.8, p = [x + Math.sin(yaw) * side, z + Math.cos(yaw) * side]; if (out.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > gap)) out.push(p); });
  return out;
}
/** Dry stone: courses with broken joints, no two stones alike, and the shadow between them. `course`: about how high each one is, in metres; from 0.25 on, a wall holds a terrace, whose rock is that shadow. */
function stones({ low }: Heaps, { height, rnd, palette }: Place, line: P[], high: number, course = 0.17): void {
  const courses = high < 0.4 ? 1 : Math.round(high / course), each = high / courses, thick = course > 0.25 ? 0.8 : courses > 1 ? 0.42 : 0.2 + high * 0.4, at = (x: number, z: number, up: number) => new Vector3(x, height(x, z) + up, z);
  if (courses > 1 && course < 0.25) walk(line, () => 0.45, (x, z, yaw, long) => block(low, at(x, z, -0.1), [long, each * (courses - 1) + 0.06, thick * 0.5], '#5f4d35', rnd, { yaw, foot: 0.6 }));
  for (let c = 0; c < courses; c++) walk(line, () => lerp(1.5, 3.9, rnd()) * course, (x, z, yaw, long) => {
    if (c && c === courses - 1 && rnd() < 0.14) return; // the top has lost a few
    const out = (rnd() - 0.5) * (rnd() < 0.125 ? 0.22 : 0.07), tall = each * lerp(0.92, 1.22, rnd());
    block(low, at(x + Math.sin(yaw) * out, z + Math.cos(yaw) * out, c * each - (c ? 0 : 0.12)), [long * 1.04, tall + (c ? 0 : 0.12), thick * lerp(0.85, 1.12, rnd()) * Math.max(0.7, 1 - c * 0.05)], stoneOf(rnd, palette), rnd, { yaw: yaw + (rnd() - 0.5) * 0.2, roll: (rnd() - 0.5) * 0.1, rough: 0.24, worn: c === courses - 1, foot: c ? 0.8 : 0.5 });
  });
}
/** A great wall of dry stone whose stones are too small to be shaped one by one: boxes that meet at half their angle, in faces under a metre wide so that the lamps show on them, and a coping of real stones that breaks its edge. `stone`: how wide each one is, in metres. */
function masonry({ low }: Heaps, { height, rnd, palette }: Place, line: P[], high: number, stone: number): void {
  const half = 0.4, rows = Math.ceil(high / 0.9), ways = line.slice(1).map(([x, z], i) => Math.atan2(line[i][1] - z, x - line[i][0])), tone = new Color(palette.stone[0]).lerp(new Color(palette.stone[1]), 0.8);
  ways.forEach((yaw, i) => {
    const [[x0, z0], [x1, z1]] = [line[i], line[i + 1]], along = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), side = new Vector3(Math.sin(yaw), 0, Math.cos(yaw)), long = Math.hypot(x1 - x0, z1 - z0), past = (k: number) => (ways[k] === undefined ? half : half * Math.abs(Math.tan((ways[k] - yaw) / 2))), from = -past(i - 1), to = long + past(i + 1), n = Math.ceil((to - from) / 0.9);
    const at = (u: number, v: number, up: number) => { const t = clamp(u / long, 0, 1), x = lerp(x0, x1, t), z = lerp(z0, z1, t); return new Vector3(x, height(x, z) + up, z).addScaledVector(along, u - t * long).addScaledVector(side, v); };
    const face = (p: (s: number, up: number) => Vector3, out: Vector3, count: number) => { for (let k = 0; k < count; k++) for (let r = 0; r < rows; r++) { const [a, b] = [r, r + 1].map(one => one / rows * high); rubble(low, [p(k / count, a), p((k + 1) / count, a), p((k + 1) / count, b), p(k / count, b)], out, tone, stone, r ? 0.95 : 0.6, 1); } };
    for (const way of [-1, 1]) { face((s, up) => at(lerp(from, to, s), way * half, up), side.clone().multiplyScalar(way), n); if (ways[i + (way < 0 ? -1 : 1)] === undefined) face((s, up) => at(way < 0 ? from : to, lerp(-half, half, s), up), along.clone().multiplyScalar(way), 1); }
  });
  walk(line, () => stone * lerp(1, 1.9, rnd()), (x, z, yaw, long) => block(low, new Vector3(x, height(x, z) + high - 0.12, z), [long * 0.98, stone * lerp(0.4, 0.62, rnd()), 0.86 + rnd() * 0.12], stoneOf(rnd, palette), rnd, { yaw: yaw + (rnd() - 0.5) * 0.12, rough: 0.22, foot: 0.75 }));
}
/** A rampart of thin bricks between two rims of pale stone, `high` metres over its line: two courses of rubble at its foot, bricks drawn by the material, then a flat course and a coping of worn blocks that juts out. The bricks go in faces under 1.6 m wide, so that the lamps show on them. */
function rampart({ low, solid }: Heaps, { height, rnd, palette }: Place, line: P[], high: number): void {
  const half = 0.4, foot = Math.min(0.9, high * 0.26), top = high - 0.36, bricks = new Color(palette.brick ?? palette.stone[0]), ways = line.slice(1).map(([x, z], i) => Math.atan2(line[i][1] - z, x - line[i][0])), pale = (least = 0.86) => stoneOf(rnd, palette).multiplyScalar(lerp(least, 1.08, rnd()));
  ways.forEach((yaw, i) => {
    const [[x0, z0], [x1, z1]] = [line[i], line[i + 1]], along = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), side = new Vector3(Math.sin(yaw), 0, Math.cos(yaw)), long = Math.hypot(x1 - x0, z1 - z0), past = (k: number) => (ways[k] === undefined ? half : half * Math.abs(Math.tan((ways[k] - yaw) / 2))), from = -past(i - 1), to = long + past(i + 1);
    const at = (u: number, v: number, up: number) => { const t = clamp(u / long, 0, 1), x = lerp(x0, x1, t), z = lerp(z0, z1, t); return new Vector3(x, height(x, z) + up, z).addScaledVector(along, u - t * long).addScaledVector(side, v); };
    const face = (p: (s: number, up: number, off: number) => Vector3, out: Vector3, a: number, b: number) => {
      const n = Math.ceil((b - a) / 1.6); for (let k = 0; k < n; k++) for (const [r, s] of [[-0.1, 0.55], [0.55, 1]]) { const [u, v] = [r, s].map(one => lerp(0, top + 0.1, one)); brick(low, [p(lerp(a, b, k / n), u, 0), p(lerp(a, b, (k + 1) / n), u, 0), p(lerp(a, b, (k + 1) / n), v, 0), p(lerp(a, b, k / n), v, 0)], out, bricks, r < 0 ? 0.8 : 0.96, 1); }
      for (const [c, up, tall] of [[0, -0.2, foot * 0.5 + 0.2], [1, foot * 0.5, foot * lerp(0.4, 0.6, rnd())], [2, top - 0.3, 0.3]]) for (let u = a, long = 0; u < b - 0.05; u += long) {
        long = Math.min(b - u, lerp(0.42, 1.15, rnd())); const off = c === 2 ? 0.05 + rnd() * 0.02 : 0.05 + rnd() * 0.07, end = up + tall * (c === 1 ? lerp(0.75, 1.35, rnd()) : 1) - 0.03, e = 0.015;
        slab(low, [p(u + e, up, off), p(u + long - e, up, off), p(u + long - e, end, off), p(u + e, end, off)], pale(c ? 0.86 : 0.62), out.clone().add(new Vector3((rnd() - 0.5) * 0.3, (rnd() - 0.35) * 0.3, (rnd() - 0.5) * 0.3)).normalize());
      }
    };
    for (const way of [-1, 1]) { face((s, up, off) => at(s, way * (half + off), up), side.clone().multiplyScalar(way), from, to); if (ways[i + (way < 0 ? -1 : 1)] === undefined) face((s, up, off) => at(way < 0 ? from - off : to + off, s, up), along.clone().multiplyScalar(way), -half, half); }
  });
  walk(line, () => lerp(0.42, 0.95, rnd()), (x, z, yaw, long) => block(solid, new Vector3(x, height(x, z) + top - 0.03, z), [long * 0.975, 0.36 + rnd() * 0.1, 1 + rnd() * 0.08], pale(), rnd, { yaw: yaw + (rnd() - 0.5) * 0.03, rough: 0.12, foot: 0.8 }));
}
/** A buttress of a rampart, `high` metres tall and turned as its wall: a wider foot, quoins of cut stone whose joints break, with bricks showing between them, and two caps. */
function buttress({ low, solid }: Heaps, { rnd, palette }: Place, at: Vector3, yaw: number, wide: number, high: number): void {
  const along = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), side = new Vector3(Math.sin(yaw), 0, Math.cos(yaw)), body = high - 0.62, courses = Math.round(body / 0.42), each = body / courses, bricks = new Color(palette.brick ?? palette.stone[0]), pale = () => stoneOf(rnd, palette).multiplyScalar(lerp(0.88, 1.08, rnd())), up = (v: number) => at.clone().setY(at.y + v);
  for (const [out, over] of [[side, along], [along, side]]) for (const way of [-1, 1]) {
    const p = (s: number, v: number, off: number) => up(v).addScaledVector(out, way * (wide / 2 + off)).addScaledVector(over, s), w = out.clone().multiplyScalar(way);
    brick(low, [p(-wide / 2, 0, 0), p(wide / 2, 0, 0), p(wide / 2, body, 0), p(-wide / 2, body, 0)], w, bricks, 0.8, 1);
    for (let c = 1; c < courses; c++) for (const end of [-1, 1]) { const long = wide * ((c + (end > 0 ? 1 : 0) + (out === side ? 0 : 1)) % 2 ? lerp(0.4, 0.5, rnd()) : lerp(0.2, 0.3, rnd())), [a, b] = [end * (wide / 2 + 0.03), end * (wide / 2 - long)]; slab(low, [p(a, c * each, 0.03), p(b, c * each, 0.03), p(b, (c + 1) * each - 0.025, 0.03), p(a, (c + 1) * each - 0.025, 0.03)], pale(), w); }
  }
  for (const [foot, tall, more] of [[-0.3, 0.3 + each, 0.22], [body, 0.24, 0.2], [body + 0.23, 0.4, 0.08]]) block(solid, up(foot), [wide + more, tall, wide + more], pale(), rnd, { yaw, rough: 0.07, foot: foot < 0 ? 0.6 : 0.85, under: foot > 0 });
}
/** The face of a quay, from `p` to `q`, looking `out`: squared blocks with broken joints, two triangles each, over the wall that shows between them; the lowest are wet. */
function quay({ low }: Heaps, { ground, rnd, palette }: Place, p: P, q: P, out: Vector3, high: number): void {
  const courses = Math.round(high / 0.4), each = high / courses, turned = (q[1] - p[1]) * out.x - (q[0] - p[0]) * out.z > 0;
  for (let c = 0; c < courses; c++) walk([p, q], () => lerp(0.5, 1.15, rnd()), (x, z, yaw, long) => {
    const u = long / 2 - 0.02, foot = ground.height(x, z) + c * each, off = 0.17 + rnd() * 0.05, at = (k: number, y: number) => new Vector3(x + Math.cos(yaw) * k + out.x * off, y, z - Math.sin(yaw) * k + out.z * off);
    const rim = [at(-u, foot), at(u, foot), at(u, foot + each - 0.035), at(-u, foot + each - 0.035)];
    slab(low, turned ? rim : rim.reverse(), stoneOf(rnd, palette).multiplyScalar(c ? lerp(0.86, 1.06, rnd()) : 0.55), out);
  });
}
/** Box cut square, with straight edges: a dark face, a lighter top, and leaves that break them. */
function clipped(heap: Heap, { height, rnd }: Place, line: P[], high: number): void {
  const wide = clamp(high * 0.75, 0.22, 0.6), [dark, light] = LEAVES.box;
  walk(line, () => 1.1, (x, z, yaw, long) => {
    const foot = new Vector3(x, height(x, z) - 0.04, z), tone = lerp(0.85, 1.1, rnd());
    block(heap, foot, [long * 1.02, high, wide], new Color(dark).multiplyScalar(tone), rnd, { yaw, rough: 0.05, foot: 0.55 });
    const across = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw)).multiplyScalar(long), deep = new Vector3(-Math.sin(yaw), 0, -Math.cos(yaw)).multiplyScalar(wide * 0.7);
    patch(heap, foot.clone().setY(foot.y + high - 0.03), across, deep, high < 0.4 ? 3 : 6, clamp(high * 0.45, 0.16, 0.3), [new Color(dark).lerp(new Color(light), 0.45).getStyle(), light], rnd);
  });
}
const melonOf = (rnd: Rnd) => new Color('#8e9e58').lerp(new Color('#cfc98c'), rnd());
/** A colour as it must be for the straw to show it, whose picture is orange. */
const ofStraw = (c: Color) => c.clone().multiply(new Color(1.06, 1.56, 3.8));
const lavender = (rnd: Rnd) => new Color(rnd() < 0.33 ? '#d2bcd0' : '#fff0f4').multiplyScalar(lerp(0.85, 1, rnd()));

/* ---------- light ---------- */
const COLOUR = new Color();
/** A quad that glows, from its corners in turn. */
function shine({ glow }: Heaps, corners: Vector3[], colour: string, strength: number, uv = [[0, 0], [0, 0], [0, 0], [0, 0]], off = uv.map(() => [0, 0]), mirrored = 0): void {
  const heap = glow.at(corners[0].x, corners[0].z);
  for (const k of [0, 1, 2, 0, 2, 3]) { const p = corners[k]; put(heap, p.x, p.y, p.z, COLOUR.set(colour).multiplyScalar(strength)); heap.uv.push(uv[k][0], uv[k][1]); heap.flow.push(off[k][0], off[k][1], 0, mirrored); }
}
const AROUND = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
/** A bulb and its halo, `wide` times as large, turned to the eye. */
function bulb(heaps: Heaps, p: Vector3, size: number, reach: number, wide = 2.5): void {
  for (const [r, colour, strength] of [[size * wide, WARM, 0.5], [size, PALE, 1]] as const) shine(heaps, [p, p, p, p], colour, strength, AROUND, AROUND.map(([a, b]) => [a * r, b * r]));
  if (reach) heaps.lamps.push([p.x, p.y, p.z, reach]);
}
/** The light of a lamp on the ground, draped on the relief. */
function pool({ glow }: Heaps, { ground, height }: Pick<Place, 'ground' | 'height'>, [x, z]: P, reach: number, strength: number): void {
  const round = Array.from({ length: 14 }, (_, i) => { const a = i / 7 * Math.PI; return [x + Math.cos(a) * reach, z + Math.sin(a) * reach]; });
  fill(ground, [round], height(x, z) - ground.height(x, z) + 0.02, { sheet: glow, colour: new Color('#ff9f3f').multiplyScalar(strength), write: (heap, p) => { heap.uv.push(p[2], p[3]); heap.flow.push(0, 0, 0, 0); } }, p => [(p[0] - x) / reach, (p[1] - z) / reach]);
}
/** A lit window, in panes of two by `rows`. */
function panes(heaps: Heaps, { hung }: Place, [x, y, z]: number[], w: number, h: number, rows: number): void {
  for (let i = 0; i < 2; i++) for (let j = 0; j < rows; j++) {
    const a = x - w / 2 + i * w / 2 + 0.02, b = a + w / 2 - 0.04, c = y + j * h / rows + 0.02, d = c + h / rows - 0.04;
    shine(heaps, [hung(a, c, z), hung(b, c, z), hung(b, d, z), hung(a, d, z)], '#ffc46b', lerp(0.75, 0.95, hash(i, j)));
  }
}

/* ---------- the kinds ---------- */
/** An outline or a way, in local axes. */
const lineOf = ({ line = [] }: Item, { to }: Place): P[] => line.map(to);
const each = (draw: (at: Vector3, size: number, heaps: Heaps, rnd: Rnd, palette: Palette) => void): Draw => ({ spots = [] }, heaps, { on, rnd, palette }) => { for (const [right, front, size] of spots) draw(on(right, front), size, heaps, rnd, palette); };
/** The green of one tree of a wood: from the grey one of the shade to the golden one of the sun, or those of the style. */
const greenOf = (rnd: Rnd, { leaf }: Palette): readonly [string, string] => { const t = rnd(); if (leaf) return [0, 1].map(k => `#${new Color(leaf[k]).multiplyScalar(lerp(0.8, 1.15, t)).getHexString()}`) as [string, string]; return [0, 1].map(k => `#${new Color(LEAVES.shade[k]).lerp(new Color(LEAVES.oak[k]), t).getHexString()}`) as [string, string]; };
/** The bushes of the garrigue, by a number from 0 to 1: kermes oak, grey lavender, gorse in flower, rosemary. */
const shrubOf = (kind: number, rnd: Rnd): [string, string] => { const tone = lerp(0.82, 1.15, rnd()); return (kind < 0.36 ? LEAVES.kermes : kind < 0.58 ? LEAVES.greyish : kind < 0.76 ? LEAVES.gorse : LEAVES.rosemary).map(c => `#${new Color(c).multiplyScalar(tone).getHexString()}`) as [string, string]; };
/** A tree of the orchards that she flies over. */
const orchard = (colours: readonly [string, string], sprig: 'leaf' | 'blossom', bark: string, cards: number, low = false) => each((at, h, { solid, crowns }, rnd) => { tree(solid, at, h, { colours, sprig, bark, cards, low }, rnd); if (h > 3.5) crowns.push({ foot: [[at.x, at.z]], top: at.y + h }); });

/** A flight of steps as wide as `size`, from its foot to its head, each of two stones, more on a wide one. `lit`: a lamp every fourth step, on one side then on the other. */
const flight = (lit: boolean): Draw => (item, heaps, place) => {
  const { height, rnd, palette } = place, line = lineOf(item, place), wide = item.size ?? 1.6, level = ([x, z]: P) => height(x, z), rise = Math.abs(level(line.at(-1)!) - level(line[0])), long = lengthOf(line), steps = Math.ceil(Math.max(rise / 0.2, long / 0.55));
  let n = 0;
  walk(line, () => long / steps + 1e-6, (x, z, yaw, deep) => {
    const [dx, dz] = [Math.cos(yaw) * deep / 2, -Math.sin(yaw) * deep / 2], tops = [height(x - dx, z - dz), height(x + dx, z + dz)], top = Math.max(...tops) + 0.03, foot = Math.min(...tops) - 0.3, stones = wide < 3.5 ? 2 : Math.round(wide / 1.1), cuts = Array.from({ length: stones - 1 }, (_, k) => ((k + 1) / stones - 0.5 + (rnd() - 0.5) * 0.7 / stones) * wide), ends = [-wide / 2, ...cuts, wide / 2];
    for (const [from, to] of cuts.concat(wide / 2).map((to, k) => [ends[k], to])) { const side = (from + to) / 2; block(heaps.low, new Vector3(x + Math.sin(yaw) * side, foot, z + Math.cos(yaw) * side), [deep * 1.12, top - foot + (rnd() - 0.5) * 0.03, (to - from) * 0.985], wide < 3.5 ? stoneOf(rnd, palette) : stoneOf(rnd, palette).lerp(new Color(palette.stone[1]), 0.6), rnd, { yaw, rough: 0.05, foot: 0.55 }); }
    if (lit && n++ % 4 === 1) { const side = (n % 8 < 4 ? 0.46 : -0.46) * wide; bulb(heaps, new Vector3(x + Math.sin(yaw) * side, top + 0.14, z + Math.cos(yaw) * side), 0.06, 1.9); }
  });
};

const buoy = (light: string): Draw => ({ spots = [] }, heaps, { on }) => {
  for (const [right, front, high] of spots) {
    const foot = on(right, front), lamp = foot.clone().setY(foot.y + high); rod(heaps.low, foot, lamp, high * 0.16, high * 0.05, 5, IRON);
    for (const [r, strength] of [[high * 0.75, 0.5], [high * 0.25, 1]]) shine(heaps, [lamp, lamp, lamp, lamp], light, strength, AROUND, AROUND.map(([a, b]) => [a * r, b * r]));
    shine(heaps, [foot, foot, foot, foot], light, 0.5, AROUND, AROUND.map(([a, b]) => [a * high * 0.03, b]), high);
  }
};

/** The fine ground of a village inside an outline, in another colour that fades over `size` metres, `soft` when it says none. */
const dyed = (colourOf: (palette: Palette) => string, soft: number): Draw => (item, { soil: { position: p, color } }, place) => {
  const line = lineOf(item, place), edge = [...line, line[0]], dye = new Color(colourOf(place.palette)).toArray(), { size = soft } = item;
  for (let i = 0, k = 0; i < p.length; i += 3, k += 4) if (spans([line], [1, 0], p[i + 2]).some(([a, b]) => p[i] > a && p[i] < b)) {
    const t = Math.min(1, nearest([p[i], p[i + 2]], edge).far / size);
    for (let c = 0; c < 3; c++) color[k + c] = lerp(color[k + c], dye[c] * 255, t);
  }
};

const KINDS: Record<string, Draw> = {
  /* on the ground */
  yard(item, heaps, place) { lay(place.ground, pen(heaps.earth, place.palette.earth, 0), smooth(lineOf(item, place), true), 1.3); },
  /** `undergrowth` on the fine ground of a village on levels, which takes its colour itself: no triangle more, and it holds on the slopes as far as the rock. It fades over 14 metres, to be no dark patch seen from the line. */
  heath: dyed(({ grass }) => grass ?? LEAVES.lawn[0], 14), // in the colour of the lawns of its style
  /** The same for the bare earth between the rows of a vineyard, that fades over `size` metres. */
  dug: dyed(({ track }) => track, 1.5),
  /** The ground under trees, or a lawn: dry grass and dead leaves, that fade into the fields over `size` metres. */
  undergrowth(item, heaps, place) { lay(place.ground, pen(heaps.earth, place.palette.grass ?? LEAVES.lawn[0], item.size! > 6 ? -2 : 0), lineOf(item, place), item.size ?? 9); }, // -2, the great lawn of a halt: see `earth` in scene/materials.ts
  /** The dug earth of a kitchen garden, and its cabbages, each so many metres wide. */
  tilled(item, heaps, place) { lay(place.ground, pen(heaps.earth, '#8f6a48', 0), lineOf(item, place), 0.25); },
  cabbage: each((at, wide, { low }, rnd) => ball(low, at.clone().setY(at.y + wide * 0.3), wide / 2, rnd() < 0.2 ? LEAVES.rust : LEAVES.cabbage, rnd)),
  /** Flagstones along a way, `size` metres wide, in rows with broken joints, over the bare earth that shows between them. */
  flags(item, heaps, { ground, to, rnd, palette }) {
    const { size = 2.6 } = item, line = (item.line ?? []).map(to), n = Math.round(size / 0.6);
    walk(line, () => 0.5, (x, z, yaw, long) => {
      const [dx, dz] = [Math.cos(yaw), -Math.sin(yaw)], joint = 0.012, off = rnd() * 0.5, at = (u: number, v: number): P => [x + dx * u - dz * v, z + dz * u + dx * v];
      for (let i = -1; i < n; i++) {
        const [a, b] = [i + off, i + 1 + off].map(k => (clamp(k / n, 0, 1) - 0.5) * size), half = long / 2 - joint / 2;
        if (b - a > 0.12) fill(ground, [[at(-half, a + joint), at(half, a + joint), at(half, b), at(-half, b)]], LIFT, pen(heaps.earth, `#${new Color(palette.stone[1]).multiplyScalar(lerp(0.86, 1.12, rnd())).getHexString()}`, 0), () => [1]);
      }
    });
  },
  /** Setts inside its outline, in rows with broken joints, `rows` degrees to the right of the front, over the earth that shows between them. */
  setts(item, { earth }, place) {
    const { height, rnd } = place, { size = 0.45, rows = 0 } = item, line = lineOf(item, place), a = place.yaw - rows * Math.PI / 180, [ux, uz] = [Math.sin(a), Math.cos(a)], sides = line.map(([x, z]) => z * ux - x * uz), joint = size * 0.12, [dark, light] = place.palette.setts ?? SETTS;
    for (let v = Math.min(...sides); v < Math.max(...sides); v += size) for (const [from, to] of spans([line], [ux, uz], v + size / 2)) for (let u = from, long = 0; u < to - 0.15; u += long) {
      long = Math.min(size * lerp(0.7, 1.4, rnd()), to - u);
      const corners = [[u, v], [u, v + size - joint], [u + long - joint, v + size - joint], [u + long - joint, v]].map(([b, c]): P => [b * ux - c * uz, b * uz + c * ux]), tone = new Color(dark).lerp(new Color(light), rnd()), heap = earth.at(corners[0][0], corners[0][1]);
      for (const k of [0, 1, 2, 0, 2, 3]) { const [x, z] = corners[k]; put(heap, x, height(x, z), z, tone); heap.uv.push(1, 0); } // two triangles each, not cut along the ground: for a flat place
    }
  },
  /** Raked gravel: straight edges, that end at once. `court`: inside an outline. `alley`: `size` metres wide. */
  court(item, heaps, place) { lay(place.ground, pen(heaps.earth, place.palette.earth, 0), lineOf(item, place), 0.25); },
  alley(item, heaps, place) { wear(place.ground, heaps, lineOf(item, place), Math.max(0.05, (item.size ?? 1.2) / 2 - 0.1), 0.25, place.palette.earth); },
  /** Large flat stones inside an outline, in broken rows, with the bare earth of the yard between them. */
  slabs(item, heaps, place) {
    const { ground, palette, rnd } = place, line = lineOf(item, place), use = pen(heaps.earth, palette.earth, 0), zs = line.map(p => p[1]);
    for (let z = Math.min(...zs), deep = 0; z < Math.max(...zs); z += deep) {
      deep = lerp(0.6, 1.05, rnd());
      for (const [a, b] of spans([line], [1, 0], z + deep / 2)) for (let x = a, long = 0; x < b - 0.3; x += long) {
        long = Math.min(b - x, lerp(0.6, 1.5, rnd())); const e = 0.03, slab: P[] = [[x + e, z + e], [x + long - e, z + e], [x + long - e, z + deep - e], [x + e, z + deep - e]];
        fill(ground, [slab], LIFT, { ...use, colour: new Color(palette.stone[1]).multiplyScalar(lerp(0.9, 1.12, rnd())) }, () => [1]);
      }
    }
  },
  /** Large flagstones over bare earth, inside an outline, for a flat place: two triangles each, laid at the height of its first point and not cut along the ground. Rows of uneven depth with broken joints, `rows` degrees to the right of the front. */
  flagstones(item, { earth }, place) {
    const { height, rnd, palette } = place, line = lineOf(item, place), a = place.yaw - (item.rows ?? 0) * Math.PI / 180, [ux, uz] = [Math.sin(a), Math.cos(a)], sides = line.map(([x, z]) => z * ux - x * uz), up = height(line[0][0], line[0][1]), soil = new Color(palette.earth), joint = new Color(palette.track).multiplyScalar(0.74);
    const lay = (corners: P[], tone: Color, lift: number) => { const heap = earth.at(corners[0][0], corners[0][1]); for (const [x, z] of corners) { put(heap, x, up + lift, z, tone); heap.uv.push(1, 0); } };
    for (const t of triangles([line])) lay(signedArea(t) < 0 ? t : [...t].reverse(), joint, LIFT - 0.02);
    for (let v = Math.min(...sides), deep = 0; v < Math.max(...sides); v += deep) {
      deep = lerp(0.5, 0.95, rnd());
      for (const [from, to] of spans([line], [ux, uz], v + deep / 2)) for (let u = from, long = 0; u < to - 0.2; u += long) {
        long = Math.min(to - u, lerp(0.55, 1.6, rnd())); const [e, f, g, h] = [0.03, 0.07, 0.07, 0.03].map(most => most * (0.4 + rnd())), corners = [[u + e, v + f], [u + g, v + deep - e], [u + long - h, v + deep - f], [u + long - e, v + h]].map(([b, c]): P => [b * ux - c * uz, b * uz + c * ux]);
        lay([0, 1, 2, 0, 2, 3].map(k => corners[k]), new Color(palette.stone[1]).lerp(soil, rnd() * 0.5).multiplyScalar(lerp(0.86, 1.1, rnd())), LIFT);
      }
    }
  },
  /** `size` metres wide. */
  path(item, heaps, place) { const line = smooth(lineOf(item, place), false), wide = item.size ?? 2.5; wear(place.ground, heaps, line, wide / 2 - 0.3, wide > 2 ? 0.8 : 0.5, place.palette.earth); if (wide > 2) ruts(place, heaps, line); },
  ruts(item, heaps, place) { ruts(place, heaps, smooth(lineOf(item, place), false)); },
  /** Flat stones of all shapes, laid in the earth: along the line, `size` metres wide, or inside the outline when it says no `size`. Fewer towards the edge. */
  paving(item, heaps, place) {
    const { height, rnd, palette } = place, line = lineOf(item, place), half = (item.size ?? 0) / 2, tone = new Color(palette.earth);
    if (half) wear(place.ground, heaps, line, half - 0.1, 0.3, palette.track);
    for (const [x, z] of half ? strewnAlong(line, half, 0.36, rnd) : strewn(line, 0.6, rnd)) {
      const wide = half ? lerp(0.2, 0.29, rnd()) : lerp(0.2, 0.38, rnd()), turn = rnd() * 7, paint = stoneOf(rnd, palette).lerp(tone, half ? 0.45 : 0.3), lift = half ? 0.07 : 0.11, top = height(x, z) + lift; // under that, the earth would come over them, sooner on a wide yard seen from afar
      slab(heaps.low, Array.from({ length: 6 }, (_, k) => { const a = turn + (k + rnd() * 0.5) / 6 * 2 * Math.PI, r = wide * lerp(0.8, 1.2, rnd()), [u, v] = [x + Math.cos(a) * r, z - Math.sin(a) * r]; return new Vector3(u, Math.max(top, height(u, v) + lift), v); }), paint);
    }
  },
  /** The shadow under a roof or at the foot of walls, inside its outline and `size` metres around it. */
  shade(item, heaps, { ground, height, to }) { const line = (item.line ?? []).map(to), [x, z] = line[0]; lay(ground, dim(heaps), line, item.size ?? 0.6, height(x, z) - ground.height(x, z)); },
  /** Loose stones and low tufts, strewn along a line, one every `size` metres or so. */
  rubble(item, { fine: low }, place) {
    const { height, rnd, palette } = place;
    const every = item.size ?? 1.4;
    walk(lineOf(item, place), () => every * lerp(0.5, 1.5, rnd()), (x, z) => {
      const a = x + (rnd() - 0.5) * 1.5, b = z + (rnd() - 0.5) * 1.5, at = new Vector3(a, height(a, b) - 0.03, b);
      if (rnd() < 0.55) { const size = lerp(0.1, 0.34, rnd() ** 2); block(low, at, [size, size * 0.6, size * 0.8], stoneOf(rnd, palette), rnd, { yaw: rnd() * 7, rough: 0.35, foot: 0.6 }); }
      else tuft(low, at, lerp(0.2, 0.42, rnd()), 0.45, new Color(rnd() < 0.5 ? LEAVES.dusty[0] : '#a58c4e').lerp(new Color(LEAVES.dusty[1]), rnd()), rnd, 'leaf', 5);
    });
  },

  /* built */
  /** Bare earth `size` metres over the ground, held by a plain wall, and by dry stone over it towards the front. */
  terrace(item, heaps, place) {
    const { size = 1.4 } = item, { ground, rnd, palette, on } = place, line = lineOf(item, place), low = { ...place, height: (x: number, z: number) => ground.height(x, z) }, front = on(0, 1).sub(on(0, 0)), way = Math.sign(signedArea(line));
    fill(ground, [line], size, pen(heaps.earth, palette.earth, 0), () => [1]);
    for (const t of triangles([line])) slab(heaps.solid, t.map(([x, z]) => new Vector3(x, ground.height(x, z) + size - 0.15, z)), new Color(palette.earth)); // the earth is blended, and hides nothing of the water under it
    line.forEach((p, i) => {
      const q = line[(i + 1) % line.length], out = new Vector3(q[1] - p[1], 0, p[0] - q[0]).multiplyScalar(way / lengthOf([p, q]));
      if (front.dot(out) > 0.3 && size > 1.6) quay(heaps, place, p, q, out, size);
      else if (front.dot(out) > 0.3) stones(heaps, low, [p, q], size, 0.25);
      walk([p, q], () => 99, (x, z, yaw, long) => block(heaps.solid, new Vector3(x, ground.height(x, z) - 0.2, z), [long, size + 0.2, 0.3], palette.stone[0], rnd, { yaw }));
    });
    const deep = line.map(p => p[1]), inside: P[] = []; // every 2 m: she flies over all of it, not over its corners alone
    for (let z = Math.min(...deep) + 1; z < Math.max(...deep); z += 2) for (const [from, to] of spans([line], [1, 0], z)) for (let x = from + 1; x < to; x += 2) inside.push([x, z]);
    heaps.crowns.push({ foot: [...line, ...inside], top: Math.max(...line.map(([x, z]) => ground.height(x, z))) + size });
  },
  /** Dry stone, `size` metres high: under 0.4, a single course; from 1.4 on, what holds a terrace, of larger stones, at whose foot the ground is already darker. */
  wall(item, heaps, place) { const line = lineOf(item, place); if (item.size! >= 1.4 && place.palette.rubble) return masonry(heaps, place, line, item.size!, place.palette.rubble); if (item.size! >= 0.4 && item.size! < 1.4) strip(place.ground, line, [-0.6, 0, 0.6], 0, k => [k % 2], LIFT, dim(heaps)); stones(heaps, place, line, item.size ?? 0.6, item.size! >= 1.4 ? 0.36 : undefined); },
  /** A rampart of bricks and pale stone, `size` metres high, and on its spots its buttresses, each so many metres high. */
  rampart(item, heaps, place) {
    const line = lineOf(item, place); rampart(heaps, place, line, item.size ?? 3);
    for (const [right, front, high] of item.spots ?? []) {
      const at = place.on(right, front), far = line.slice(1).map((q, i) => nearest([at.x, at.z], [line[i], q]).far), i = far.indexOf(Math.min(...far)); buttress(heaps, place, at, Math.atan2(line[i][1] - line[i + 1][1], line[i + 1][0] - line[i][0]), 1.4, high);
    }
  },
  /** The same, `size` metres high, for a long wall that is seen from afar only: its two faces and its uneven top, whose stones the material draws. */
  dyke(item, { low }, place) {
    const { height, rnd, palette } = place, { size = 1.5 } = item, tone = new Color(palette.stone[0]).lerp(new Color(palette.stone[1]), 0.8), half = 0.35, ends: { middle: Vector3; side: Vector3; top: number }[] = [];
    const end = (x: number, z: number, yaw: number) => ends.push({ middle: new Vector3(x, height(x, z) - 0.2, z), side: new Vector3(Math.sin(yaw), 0, Math.cos(yaw)), top: size * lerp(0.75, 1.1, rnd()) + 0.2 });
    walk(lineOf(item, place), () => lerp(5, 8, rnd()), (x, z, yaw, long) => { const [dx, dz] = [Math.cos(yaw) * long / 2, -Math.sin(yaw) * long / 2]; if (!ends.length) end(x - dx, z - dz, yaw); end(x + dx, z + dz, yaw); });
    const at = ({ middle, side, top }: typeof ends[number], way: number, up: 0 | 1) => middle.clone().addScaledVector(side, way * half).add(new Vector3(0, up * top, 0));
    for (let i = 1; i < ends.length; i++) { const [a, b] = [ends[i - 1], ends[i]]; for (const way of [-1, 1]) rubble(low, [at(a, way, 0), at(b, way, 0), at(b, way, 1), at(a, way, 1)], a.side.clone().multiplyScalar(way), tone, 0.5, 0.6, 1); rubble(low, [at(a, 1, 1), at(b, 1, 1), at(b, -1, 1), at(a, -1, 1)], new Vector3(0, 1, 0), tone, 0.5, 1.1, 1.1); }
  },
  /** A low wall of large stones, `size` metres high up to the top of its merlons, one every two metres or so. */
  battlement(item, heaps, place) {
    const { height, rnd, palette } = place, { size = 0.9 } = item, line = lineOf(item, place), foot = size * 0.56;
    stones(heaps, place, line, foot, 0.24);
    walk(line, () => lerp(1.6, 2.2, rnd()), (x, z, yaw, long) => block(heaps.solid, new Vector3(x, height(x, z) + foot - 0.05, z), [long * lerp(0.55, 0.68, rnd()), size - foot + 0.05, 0.6], stoneOf(rnd, palette).lerp(new Color(palette.stone[1]), 0.5), rnd, { yaw: yaw + (rnd() - 0.5) * 0.06, rough: 0.08, worn: true, foot: 0.8 }));
  },
  /** A wall of small squared sandstones in courses, `size` metres high, under a thick coping: two triangles a stone, over the dark face that shows in its joints. It holds what is on its left as one walks: there, only its last two courses are faced. Tufts here and there at its foot. */
  sandstone(item, { low }, place) {
    const { height, rnd, palette } = place, { size: high = 1 } = item, line = lineOf(item, place), half = 0.27, cap = 0.2, courses = Math.max(1, Math.round((high - cap) / 0.4)), each = (high - cap) / courses, beds = Array.from({ length: courses + 1 }, (_, c) => each * (c + (c % courses ? (rnd() - 0.5) * 0.45 : 0))), dark = new Color(palette.stone[0]).multiplyScalar(0.5);
    const tone = () => new Color(palette.stone[0]).lerp(new Color(palette.stone[1]), rnd() ** 0.7).multiplyScalar(lerp(0.78, 1.12, rnd()));
    line.slice(1).forEach((q, i) => {
      const p = line[i], yaw = Math.atan2(p[1] - q[1], q[0] - p[0]), long = lengthOf([p, q]), along = new Vector3(Math.cos(yaw), 0, -Math.sin(yaw)), right = new Vector3(Math.sin(yaw), 0, Math.cos(yaw));
      const at = (u: number, up: number, out: number) => { const t = clamp(u / long, 0, 1), x = lerp(p[0], q[0], t), z = lerp(p[1], q[1], t); return new Vector3(x, height(x, z) + up, z).addScaledVector(along, u - t * long).addScaledVector(right, out); };
      for (const way of [1, -1]) {
        const out = right.clone().multiplyScalar(way), first = way > 0 ? 0 : Math.max(0, courses - 2), face = (a: number, b: number, from: number, to: number, off: number) => { const rim = [at(a, from, way * off), at(b, from, way * off), at(b, to, way * off), at(a, to, way * off)]; return way > 0 ? rim : [rim[1], rim[0], rim[3], rim[2]]; };
        slab(low, face(-0.1, long + 0.1, first * each - (first ? 0 : 0.3), high - 0.05, half - 0.05), dark, out);
        for (let c = first, taken: P[] = []; c < courses; c++) { // `taken`: where a stone of the course below stands two courses high
          const tall: P[] = [];
          for (let u = -0.12 + (c % 2 ? -0.2 * rnd() : 0); u < long + 0.05;) {
            const over = taken.find(([a, b]) => u > a - 0.2 && u < b - 0.01); if (over) { u = over[1]; continue; }
            const end = Math.min(u + lerp(0.42, 1.2, rnd() ** 1.4), long + 0.14, ...taken.filter(([a]) => a > u).map(([a]) => a)), high = c + 1 < courses && end - u > 0.4 && rnd() < 0.22 ? 2 : 1; if (end - u < 0.1) break;
            stoneFace(low, face(u + 0.02, end - 0.02, beds[c] + 0.015, beds[c + high] - 0.02, half + (rnd() - 0.4) * 0.07).map(v => v.add(new Vector3(0, (rnd() - 0.5) * 0.03, 0))), tone(), out);
            if (high > 1) tall.push([u, end]); u = end;
          }
          taken = tall;
        }
      }
      for (const [u, way] of [[-0.12, -1], [long + 0.12, 1]]) if (way < 0 ? i === 0 : i === line.length - 2) for (let c = 0; c < courses; c++) stoneFace(low, [at(u, beds[c] - (c ? 0 : 0.3), -way * half), at(u, beds[c] - (c ? 0 : 0.3), way * half), at(u, beds[c + 1], way * half), at(u, beds[c + 1], -way * half)], tone(), along.clone().multiplyScalar(way)); // its two ends
    });
    walk(line, () => lerp(0.5, 1, rnd()), (x, z, yaw, long) => block(low, new Vector3(x, height(x, z) + high - cap - 0.02, z), [long * 0.98, cap + rnd() * 0.07, half * 2 + 0.1 + rnd() * 0.08], tone().multiplyScalar(1.06), rnd, { yaw: yaw + (rnd() - 0.5) * 0.06, rough: 0.14, foot: 0.7 }));
    walk(line, () => lerp(1.6, 4.5, rnd()), (x, z, yaw) => { const a = x + Math.sin(yaw) * (half + 0.2), b = z + Math.cos(yaw) * (half + 0.2); if (rnd() < 0.7) tuft(low, new Vector3(a, height(a, b) - 0.1, b), lerp(0.35, 0.8, rnd()), 0.6, new Color(greenOf(rnd, palette)[1]), rnd, 'leaf', 3); });
  },
  /** The same, `size` metres high, under a flat coping. */
  parapet(item, heaps, place) {
    const { height, rnd, palette } = place, { size = 0.6 } = item, line = lineOf(item, place);
    stones(heaps, place, line, size - 0.08, 0.11);
    walk(line, () => lerp(0.7, 1.1, rnd()), (x, z, yaw, long) => block(heaps.solid, new Vector3(x, height(x, z) + size - 0.1, z), [long * 0.99, 0.08, 0.5], new Color(palette.stone[1]).multiplyScalar(lerp(0.92, 1.05, rnd())), rnd, { yaw, rough: 0.04, under: true }));
  },
  /** A wall of cut stone, `size` metres high from its line, that climbs with it: courses with broken joints under a flat coping that juts out. Under 0.3 m, one course and no coping: a step, an edging. */
  ashlar(item, { solid }, place) {
    const { height, rnd, palette } = place, { size = 1 } = item, cap = size < 0.3 ? 0 : 0.13, courses = Math.max(1, Math.round((size - cap) / 0.4)), each = (size - cap) / courses, line = lineOf(item, place);
    const lay = (long: number, up: number, high: number, deep: number, more = {}) => { let first = true; walk(line, () => { const step = long * lerp(0.75, 1.2, rnd()) * (first ? rnd() * 0.6 + 0.4 : 1); first = false; return step; }, (x, z, yaw, l) => {
      const [dx, dz] = [Math.cos(yaw) * l / 2, -Math.sin(yaw) * l / 2], rise = height(x + dx, z + dz) - height(x - dx, z - dz);
      block(solid, new Vector3(x, height(x, z) + up, z), [l * 1.005, high, deep], new Color(palette.stone[0]).lerp(new Color(palette.stone[1]), lerp(0.55, 1, rnd())), rnd, { yaw, roll: Math.atan2(rise, l), cut: true, ...more });
    }); };
    for (let c = 0; c < courses; c++) lay(1.45, c * each, each * 1.01, 0.42 + rnd() * 0.02, { foot: c ? 0.86 : 0.66 });
    if (cap) lay(1.5, size - cap, cap, 0.56, { under: true });
  },
  /** Square stone piers under a flat cap, `size` metres wide, each so many metres high. */
  pier({ spots = [], size = 0.6 }, { solid }, { on, yaw, rnd, palette }) {
    for (const [right, front, high] of spots) { block(solid, on(right, front, -0.1), [size, high, size], palette.stone[1], rnd, { yaw, foot: 0.7, cut: true }); block(solid, on(right, front, high - 0.12), [size * 1.32, 0.13, size * 1.32], palette.stone[1], rnd, { yaw, under: true, cut: true }); }
  },
  /** Stone pillars under a ball, each `size` metres high, as wide as it takes to hang a gate. */
  pillar({ spots = [] }, { solid }, { on, yaw, rnd, palette }) {
    for (const [right, front, size] of spots) {
      const tone = palette.stone[1], wide = size * 0.36; block(solid, on(right, front, -0.1), [wide, size * 0.72 + 0.1, wide], tone, rnd, { yaw, rough: 0.03, foot: 0.7 });
      block(solid, on(right, front, size * 0.72), [wide * 1.4, size * 0.09, wide * 1.4], tone, rnd, { yaw, under: true }); knob(solid, on(right, front, size * 0.9), size * 0.12, tone);
    }
  },
  /** Iron bars between the two points of its line, `size` metres high. */
  grille({ size = 1, line = [] }, { solid }, { on }) {
    const [[r0, f0], [r1, f1]] = line, n = Math.max(2, Math.round(Math.hypot(r1 - r0, f1 - f0) / 0.14)), at = (t: number, up: number) => on(lerp(r0, r1, t), lerp(f0, f1, t), up);
    for (let i = 0; i <= n; i++) rod(solid, at(i / n, 0.05), at(i / n, size * (1 - 0.18 * Math.sin(i / n * Math.PI))), 0.014, 0.01, 3, IRON); for (const up of [0.12, size * 0.68]) rod(solid, at(0, up), at(1, up), 0.018, 0.018, 3, IRON);
  },
  /** A floor of planks between two opposite corners, `size` metres over the foot of the piece. */
  deck({ line = [], size = 0 }, { solid }, { hung, yaw, rnd, palette }) {
    const [[r0, f0], [r1, f1]] = line, n = Math.round(Math.abs(f1 - f0) / 0.24);
    for (let i = 0; i < n; i++) block(solid, hung((r0 + r1) / 2, size, lerp(f0, f1, (i + 0.5) / n)), [Math.abs(r1 - r0), 0.05, 0.225], new Color(palette.planks).lerp(new Color('#f0c39c'), lerp(0.55, 0.8, rnd())), rnd, { yaw, cut: true });
  },
  fence(item, { solid }, place) {
    const { height, rnd } = place, line = lineOf(item, place), high = item.size ?? 1, post = (x: number, z: number, yaw: number) => block(solid, new Vector3(x, height(x, z) - 0.2, z), [0.12, high + 0.2 + rnd() * 0.08, 0.12], WOOD, rnd, { yaw, pitch: (rnd() - 0.5) * 0.08, roll: (rnd() - 0.5) * 0.08, rough: 0.12, foot: 0.7 });
    walk(line, () => lengthOf(line) / Math.ceil(lengthOf(line) / 1.6), (x, z, yaw, long) => {
      const [dx, dz] = [Math.cos(yaw) * long / 2, -Math.sin(yaw) * long / 2]; post(x - dx, z - dz, yaw);
      for (const up of [0.42, 0.82]) rod(solid, new Vector3(x - dx * 1.08, height(x - dx, z - dz) + high * (up + (rnd() - 0.5) * 0.05), z - dz * 1.08), new Vector3(x + dx * 1.08, height(x + dx, z + dz) + high * (up + (rnd() - 0.5) * 0.05), z + dz * 1.08), 0.045, 0.036, 5, WOOD);
    });
    const [[a, b], [x, z]] = line.slice(-2); post(x, z, Math.atan2(b - z, x - a));
  },
  /** A field gate, shut, between the two points of its line, `size` metres high. */
  gate(item, { solid }, place) {
    const { height, rnd } = place, high = (item.size ?? 1.2) / 1.2, [[x0, z0], [x1, z1]] = lineOf(item, place), yaw = Math.atan2(z0 - z1, x1 - x0), at = (t: number, up: number) => { const x = lerp(x0, x1, t), z = lerp(z0, z1, t); return new Vector3(x, height(x, z) + up * high, z); }, bar = (a: Vector3, b: Vector3, r = 0.04) => rod(solid, a, b, r, r, 4, GREY_WOOD);
    for (const t of [0, 1]) block(solid, at(t, -0.2), [0.16, 1.4 * high, 0.16], GREY_WOOD, rnd, { yaw, rough: 0.12, foot: 0.7 });
    for (const up of [0.25, 0.55, 0.85, 1.08]) bar(at(0.04, up), at(0.96, up));
    bar(at(0.05, 0.25), at(0.95, 1.05)); for (const t of [0.05, 0.95]) bar(at(t, 0.15), at(t, 1.15), 0.05);
  },
  /** Seven stones around each spot. */
  ring({ spots = [] }, { low: solid }, { on, rnd, palette }) { for (const [right, front, size] of spots) for (let i = 0; i < 7; i++) { const a = (i + rnd() * 0.5) / 7 * 2 * Math.PI, wide = lerp(0.2, 0.34, rnd()); block(solid, on(right + Math.cos(a) * size, front + Math.sin(a) * size, -0.05), [wide * 1.3, wide * 0.8, wide], stoneOf(rnd, palette), rnd, { yaw: rnd() * 7, rough: 0.3, worn: true, foot: 0.55 }); } },
  /** A stone on its end, `size` metres high. */
  menhir({ spots = [] }, { solid }, { on, rnd, palette }) { for (const [right, front, size] of spots) block(solid, on(right, front, -0.1), [size * 0.32, size + 0.1, size * 0.24], stoneOf(rnd, palette), rnd, { yaw: rnd() * 7, roll: (rnd() - 0.5) * 0.12, rough: 0.35, foot: 0.65 }); },
  /** Boulders of the rock of the village: one on each spot, as high as it says, `size` times as wide when it is given, then deep in the ground, for a slope; and one after the other along the line, about `size` metres high. */
  rock(item, { soil, crowns }, place) {
    const { height, on, rnd } = place, { spots = [], line = [], size = 1 } = item;
    const deep = spots.length > 0 && item.size !== undefined, wide = deep ? size : 1, foot = deep ? 0.1 : 0.4;
    const one = (at: Vector3, h: number, yaw: number) => { boulder(soil, at.clone().add(new Vector3(0, h * foot, 0)), new Vector3(h * wide * lerp(0.6, 0.8, rnd()), h * (1 - foot), h * wide * lerp(0.5, 0.65, rnd())), yaw, rnd, deep ? 0.4 : 0); if (h > 2) crowns.push({ foot: [[at.x, at.z]], top: at.y + h }); };
    for (const [right, front, h] of spots) one(on(right, front), h, rnd() * 7);
    if (line.length) walk(lineOf(item, place), () => size * lerp(0.75, 1.1, rnd()), (x, z, yaw) => one(new Vector3(x, height(x, z), z), size * lerp(0.7, 1.15, rnd()), yaw + (rnd() - 0.5) * 0.8));
  },
  /** The pillars of a limestone cliff, one after the other along its line, about `size` metres wide, each as high as the line says there, with grass on some and bushes in the clefts. */
  bluff(item, { soil, low }, place) {
    const { height, rnd, palette } = place, { size = 2 } = item, green = new Color(palette.verge ?? LEAVES.lawn[1]);
    walk(lineOf(item, place), () => size * lerp(0.6, 1.15, rnd()), (x, z, yaw, long) => {
      const out = (rnd() - 0.5) * size * 0.9, u = x + Math.sin(yaw) * out, v = z + Math.cos(yaw) * out, top = new Vector3(u, height(x, z) - rnd() ** 2 * size * 1.3, v);
      column(soil, top, long * lerp(0.6, 0.78, rnd()), 13, rnd, rnd() < 0.4 ? green : undefined);
      if (rnd() < 0.45) thicket(low, top.clone().add(new Vector3((rnd() - 0.5) * long, rnd() < 0.6 ? -0.2 : -size * lerp(0.5, 1.6, rnd()), (rnd() - 0.5) * long)), lerp(0.7, 1.5, rnd()), greenOf(rnd, palette), rnd);
    });
  },
  /** A bar of limestone that comes out of a hillside and goes back into it, seen from afar only: buttresses and clefts along its line, no two as wide, whose points say how high its top is. Each face goes down `size` metres, in uneven ledges, into the slope; from the top, grass goes back into the hill. */
  scarp(item, { soil }, place) {
    const { height, rnd, palette } = place, { size = 24 } = item, green = new Color(palette.verge ?? LEAVES.lawn[1]), white = new Color('#ffffff'), rows = [0, 0.05, 0.3, 0.58, 1], posts: { rings: Vector3[]; back: Vector3; deep: number }[] = [];
    let cleft = false;
    walk(lineOf(item, place), () => size * lerp(0.04, 0.24, rnd() ** 1.3), (x, z, yaw) => {
      cleft = !cleft && rnd() < 0.6; const out = size * (cleft ? -lerp(0.04, 0.16, rnd()) : lerp(-0.03, 0.1, rnd())), top = height(x, z) - rnd() ** 2 * size * (cleft ? 0.4 : 0.2), side = new Vector3(Math.sin(yaw), 0, Math.cos(yaw));
      posts.push({ deep: cleft ? 0.5 : lerp(0.75, 1, rnd()), back: new Vector3(x, top + size * 0.06, z).addScaledVector(side, -size * 0.7), rings: rows.map((t, i) => new Vector3(x + (rnd() - 0.5) * size * 0.03, top - (t + (i && t < 1 ? (rnd() - 0.5) * 0.12 : 0)) * size, z).addScaledVector(side, out * (i ? 1 : 0.4) + size * (t * 0.14 + (rnd() - 0.5) * 0.07))) });
    });
    const face = (a: Vector3, b: Vector3, c: Vector3, shades: number[], grass = false) => { const n = b.clone().sub(a).cross(c.clone().sub(a)).normalize(); [a, b, c].forEach((p, k) => { put(soil, p.x, p.y, p.z, grass ? green : white); soil.uv.push(grass ? 1.1 : -1, shades[k]); soil.flow.push(n.x, n.y, n.z, 0); }); };
    for (let i = 1; i < posts.length; i++) {
      const [p, q] = [posts[i - 1], posts[i]]; face(p.rings[0], q.rings[0], q.back, [1, 1, 1], true); face(p.rings[0], q.back, p.back, [1, 1, 1], true);
      for (let k = 1; k < rows.length; k++) { const [a, b, c, d] = [p.rings[k], q.rings[k], q.rings[k - 1], p.rings[k - 1]]; face(a, b, c, [p.deep, q.deep, q.deep]); face(a, c, d, [p.deep, q.deep, p.deep]); }
    }
  },
  /** Upright blocks of the rock of the village, about `size` metres across, each so many metres high, with a lower one against the big ones. With an `up`, they stand in the water, at that height, and foam runs around them. */
  crag({ spots = [], size = 2.4, up }, { soil, earth, crowns }, { on, rnd }) {
    const one = (at: Vector3, wide: number, h: number) => {
      const rim = crag(soil, at, wide, h, Math.max(3.5, size > 4 ? size * 1.6 : 0), rnd), lap = up === undefined ? [] : rim.map(p => { const out = p.clone().sub(at).setY(0).normalize(); return [p.clone().addScaledVector(out, -0.1), p.clone().addScaledVector(out, lerp(0.15, 0.9, rnd() ** 2))]; }), heap = earth.at(at.x, at.z);
      lap.forEach(([a, b], i) => { const [c, d] = lap[(i + 1) % lap.length]; if (rnd() < 0.65) for (const [p, share] of [[a, 0.75], [d, 0], [b, 0], [a, 0.75], [c, 0.75], [d, 0]] as const) { put(heap, p.x, at.y + 0.06, p.z, FROTH); heap.uv.push(share, -1); } });
    };
    for (const [right, front, h] of spots) {
      const at = on(right, front), wide = size * lerp(0.75, 1.25, rnd()), turn = rnd() * 7; one(at, wide, h);
      if (size > 2.5) one(at.clone().add(new Vector3(Math.cos(turn) * wide * 0.5, 0, Math.sin(turn) * wide * 0.5)), wide * lerp(0.5, 0.7, rnd()), h * lerp(0.4, 0.75, rnd()));
      if (h > 2) crowns.push({ foot: [[at.x, at.z]], top: at.y + h });
    }
  },
  /** The scree at the foot of a cliff, seen from afar: stones of the village strewn inside its outline, whose points say how high it is, the largest about `size` metres across, few and sunk in the slope. */
  scree(item, { soil }, place) {
    const { height, rnd } = place, { size = 3 } = item;
    for (const [x, z] of strewn(lineOf(item, place), size * 0.9, rnd)) { const wide = size * lerp(0.25, 1, rnd() ** 2); if (rnd() < 0.6) crag(soil, new Vector3(x, height(x, z), z), wide, wide * lerp(0.25, 0.5, rnd()), size, rnd); }
  },
  /** Long low rocks of the village, one after the other along the line, about `size` metres high and three times as long. */
  ledge(item, { soil }, place) {
    const { height, rnd } = place, { size = 1 } = item;
    walk(lineOf(item, place), () => size * lerp(1.1, 2.4, rnd()), (x, z, yaw, long) => { const h = size * lerp(0.7, 1.15, rnd()); boulder(soil, new Vector3(x, height(x, z) + h * 0.3, z), new Vector3(long * 0.72, h * 0.7, h * lerp(0.75, 1.1, rnd())), yaw + (rnd() - 0.5) * 0.35, rnd); });
  },
  /** A wall of squared rubble, `size` metres high from its line, seen from its right as one walks: two triangles a stone, in courses that wander, over the wall that shows in the joints, under a coping of worn slabs. */
  masonry(item, { solid, low }, place) {
    const { height, rnd, palette } = place, { size = 1.5 } = item, line = lineOf(item, place), along = (step: () => number, use: Parameters<typeof walk>[2]) => { for (let i = 0; i + 1 < line.length; i++) walk([line[i], line[i + 1]], step, use); }, { blocks = 0.3 } = palette, courses = Math.max(2, Math.round((size - 0.16) / blocks)), each = (size - 0.16) / courses;
    along(() => 2.4, (x, z, yaw, long) => block(solid, new Vector3(x, height(x, z) - 0.2, z), [long * 1.02, size + 0.06, 0.4], new Color(palette.stone[0]).multiplyScalar(0.8), rnd, { yaw, foot: 0.8 }));
    for (let c = 0; c < courses; c++) { let first = true; along(() => { const step = lerp(0.28, 0.85, rnd()) * (blocks / 0.3) * (first ? 0.6 : 1); first = false; return step; }, (x, z, yaw, long) => {
      const u = long / 2 - 0.018, out = new Vector3(Math.sin(yaw), 0, Math.cos(yaw)), off = 0.215 + rnd() * 0.06, foot = height(x, z) + c * each, tall = each - 0.03, at = (k: number, up: number) => new Vector3(x + Math.cos(yaw) * k, foot + up + (rnd() - 0.5) * 0.035, z - Math.sin(yaw) * k).addScaledVector(out, off);
      slab(low, [at(-u, 0), at(u, 0), at(u, tall), at(-u, tall)], stoneOf(rnd, palette).multiplyScalar(c ? lerp(0.86, 1.06, rnd()) : 0.7), out.add(new Vector3((rnd() - 0.5) * 0.3, (rnd() - 0.4) * 0.35, (rnd() - 0.5) * 0.3)).normalize());
    }); }
    for (let i = 0; i + 1 < line.length; i++) for (const way of [-1, 1]) { // the stones of its two ends, that a corner or a head of wall shows
      const [from, to] = way > 0 ? [line[i], line[i + 1]] : [line[i + 1], line[i]], out = new Vector3(to[0] - from[0], 0, to[1] - from[1]).normalize(), side = new Vector3(-out.z, 0, out.x).multiplyScalar(-1);
      for (let c = 0; c < courses; c++) { const foot = height(to[0], to[1]) + c * each, at = (k: number, up: number) => new Vector3(to[0], foot + up, to[1]).addScaledVector(side, k).addScaledVector(out, 0.05 + 0.02 * (c % 2)); slab(low, [at(-0.215, 0), at(0.215, 0), at(0.215, each - 0.03), at(-0.215, each - 0.03)], stoneOf(rnd, palette).multiplyScalar(c ? lerp(0.86, 1.06, rnd()) : 0.7), out); }
    }
    along(() => lerp(0.5, 1.05, rnd()), (x, z, yaw, long) => block(solid, new Vector3(x + Math.sin(yaw) * 0.03, height(x, z) + size - 0.17, z + Math.cos(yaw) * 0.03), [long * 0.98, lerp(0.15, 0.24, rnd()), 0.56], stoneOf(rnd, palette).multiplyScalar(1.05), rnd, { yaw: yaw + (rnd() - 0.5) * 0.04, rough: 0.08 }));
  },
  /** White foam where the water meets the rock, `size` metres wide at most and missing here and there: a ribbon along the contour of the fine ground at the height its `up` says, inside its outline (marching squares). */
  foam(item, { earth }, place) {
    const { finer } = place.ground.grid; if (!finer) return;
    const { grid: { x: west, y: south, step, cols, rows, z: h } } = finer, line = lineOf(item, place), [x0, z0] = line[0], level = place.height(x0, z0), left = west - place.ground.grid.x, back = place.ground.grid.y - south - (rows - 1) * step, { size = 1 } = item;
    const strong = (x: number, z: number) => 0.55 + 0.45 * Math.sin(x * 0.83 + 2 * Math.sin(z * 0.47)) * Math.sin(z * 0.71 + 1.7 * Math.sin(x * 0.39));
    for (let j = 0; j + 2 < rows; j += 2) for (let i = 0; i + 2 < cols; i += 2) { // squares of a metre
      const at = [[0, 0], [2, 0], [2, 2], [0, 2]].map(([u, v]) => ({ x: left + (i + u) * step, z: back + (j + v) * step, up: h[(j + v) * cols + i + u] - level })), ends = at.flatMap((a, k) => { const b = at[(k + 1) % 4]; return a.up < 0 === b.up < 0 ? [] : [[lerp(a.x, b.x, a.up / (a.up - b.up)), lerp(a.z, b.z, a.up / (a.up - b.up))]]; });
      if (ends.length !== 2 || !spans([line], [1, 0], ends[0][1]).some(([a, b]) => ends[0][0] > a && ends[0][0] < b)) continue;
      const sx = at[0].up + at[3].up - at[1].up - at[2].up, sz = at[0].up + at[1].up - at[2].up - at[3].up, l = Math.hypot(sx, sz) || 1, rim = ends.flatMap(([x, z]) => { const wide = size * lerp(0.4, 1, strong(x + 40, z)); return [[x - sx / l * 0.35, z - sz / l * 0.35, strong(x, z)], [x + sx / l * wide, z + sz / l * wide, 0]]; });
      const turn = (rim[2][0] - rim[0][0]) * sz - (rim[2][1] - rim[0][1]) * sx > 0 ? [0, 1, 2, 2, 1, 3] : [0, 2, 1, 2, 3, 1], heap = earth.at(ends[0][0], ends[0][1]);
      for (const k of turn) { const [x, z, share] = rim[k]; put(heap, x, level + 0.05, z, FROTH); heap.uv.push(share, -1); }
    }
  },
  /** A small beacon of white stone, `size` metres high: a shaft, four short posts, a cap, and a lamp between them at night. */
  borne({ spots = [] }, heaps, { on, yaw, rnd, palette }) {
    for (const [right, front, h] of spots) {
      const wide = h * 0.4, tone = () => new Color(palette.stone[1]).multiplyScalar(lerp(0.94, 1.08, rnd())), turn = yaw + (rnd() - 0.5) * 0.3, at = (u: number, up: number, v: number) => new Vector3(u, 0, v).applyAxisAngle(new Vector3(0, 1, 0), turn).add(on(right, front, up)), stone = (u: number, up: number, v: number, w: number, tall: number, more = {}) => block(heaps.solid, at(u, up, v), [w, tall, w], tone(), rnd, { yaw: turn, rough: 0.05, ...more });
      stone(0, -0.25, 0, wide * 1.2, h * 0.12 + 0.25, { foot: 0.7 }); stone(0, h * 0.12, 0, wide, h * 0.44);
      for (const [u, v] of AROUND) stone(u * wide * 0.34, h * 0.56, v * wide * 0.34, wide * 0.3, h * 0.24);
      stone(0, h * 0.8, 0, wide * 1.16, h * 0.09, { under: true }); stone(0, h * 0.89, 0, wide * 0.7, h * 0.09);
      bulb(heaps, at(0, h * 0.67, 0), h * 0.13, 1.5 + 1.6 * h, 3);
    }
  },
  /** Lamps on buoys far on the water, each so many metres high, red or green, and the streak that each one throws back. */
  redBuoy: buoy('#ff3a2a'),
  greenBuoy: buoy('#35ff9a'),
  /** A quay of planks, that go down `size` metres from its line, on its left as one walks, and the stakes that hold them, one every two metres or so. On its spots, great stakes that stand alone, each as high as it says. */
  piling(item, { solid, low }, place) {
    const { height, rnd, on } = place, { size = 1.2 } = item, grey = () => new Color('#7f6f60').multiplyScalar(lerp(0.75, 1.15, rnd()));
    const along = (step: () => number, out: number, box: (long: number) => [number, number, number], over: number, heap: Heap) => walk(lineOf(item, place), step, (x, z, yaw, long) => { const u = x + Math.sin(yaw) * out, v = z + Math.cos(yaw) * out; block(heap, new Vector3(u, height(x, z) - size, v), box(long).map((k, i) => (i === 1 ? k + over : k)) as [number, number, number], grey(), rnd, { yaw, foot: 0.45 }); });
    for (const [right, front, h] of item.spots ?? []) block(solid, on(right, front), [0.32, h, 0.32], grey(), rnd, { yaw: place.yaw + rnd() * 0.3, rough: 0.06, worn: true, foot: 0.5 });
    along(() => 0.4, 0.3, long => [long * 0.96, size, 0.08], -0.05 + rnd() * 0.02, low);
    along(() => 2.1, 0.42, () => [0.26, size, 0.26], 0.3, solid);
    along(() => 4, 0.36, long => [long, size, 0.05], -0.02, solid);
  },
  /** Even steps of cut stone, `size` metres wide, from the foot of its line to its head, whose heights it says, between two low walls that climb with them. */
  steps(item, { low }, { to, height, rnd, palette }) {
    const { size = 1.6 } = item, line = (item.line ?? []).map(to), tone = (k: number) => new Color(palette.stone[0]).lerp(new Color(palette.stone[1]), lerp(0.55, 0.95, rnd())).multiplyScalar(k);
    line.slice(1).forEach((b, i) => {
      const a = line[i], long = lengthOf([a, b]), base = height(a[0], a[1]), rise = height(b[0], b[1]) - base, n = Math.max(1, Math.round(rise / 0.15)), yaw = Math.atan2(a[1] - b[1], b[0] - a[0]);
      for (let k = 0; k < n; k++) { const t = (k + 0.5) / n; block(low, new Vector3(lerp(a[0], b[0], t), base + rise * k / n - 0.27, lerp(a[1], b[1], t)), [long / n * 1.1, rise / n + 0.35, size], tone(k % 2 ? 0.86 : 1.04), rnd, { yaw, rough: 0.03, foot: 0.45 }); }
      const m = Math.max(1, Math.round(long / 0.8));
      for (const side of [-1, 1]) for (let k = 0; k < m; k++) { const t = (k + 0.5) / m, off = side * (size / 2 + 0.14); block(low, new Vector3(lerp(a[0], b[0], t) + Math.sin(yaw) * off, base + rise * t - 0.7, lerp(a[1], b[1], t) + Math.cos(yaw) * off), [long / m * 1.02, 0.96 + rnd() * 0.14, 0.32], tone(lerp(0.85, 1.05, rnd())), rnd, { yaw, rough: 0.08, foot: 0.5 }); }
    });
  },
  stairs: flight(false),
  litStairs: flight(true),
  /** A stake driven in, `size` metres out of the ground. */
  post: each((at, h, { solid }, rnd) => block(solid, at.setY(at.y - 0.3), [0.1 + 0.04 * h, h + 0.3, 0.1 + 0.04 * h], new Color(GREY_WOOD).multiplyScalar(lerp(0.85, 1.2, rnd())), rnd, { yaw: rnd() * 7, pitch: (rnd() - 0.5) * 0.06, roll: (rnd() - 0.5) * 0.06, rough: 0.15, worn: true, foot: 0.6 })),
  /** An iron post to moor boats, `size` metres high, under a round head. */
  bollard: each((at, h, { solid }) => { for (const [from, to, a, b] of [[-0.1, 0.12, 0.34, 0.34], [0.12, 0.7, 0.2, 0.17], [0.7, 0.88, 0.17, 0.3], [0.88, 1, 0.3, 0.1]]) rod(solid, at.clone().setY(at.y + from * h), at.clone().setY(at.y + to * h), a * h, b * h, 8, '#3b3632'); disc(solid, at.clone().setY(at.y + h * 0.99), 0.1 * h, '#3b3632'); }),
  /** A rowing boat on the water, from its bow to its stern. */
  boat({ line = [] }, { solid }, { on, to, rnd }) {
    const [bow, stern] = line, [[x0, z0], [x1, z1]] = [to(bow), to(stern)], long = Math.hypot(x1 - x0, z1 - z0), yaw = Math.atan2(z0 - z1, x1 - x0), wide = long * 0.28, foot = on(...(bow.slice(0, 2) as Spot)).lerp(on(...(stern.slice(0, 2) as Spot)), 0.5);
    const board = (u: number, up: number, v: number, box: [number, number, number], turn = 0) => block(solid, foot.clone().add(new Vector3(Math.cos(yaw) * u + Math.sin(yaw) * v, up, Math.cos(yaw) * v - Math.sin(yaw) * u)), box, new Color(GREY_WOOD).multiplyScalar(lerp(0.9, 1.3, rnd())), rnd, { yaw: yaw + turn, foot: 0.5, under: up > 0.1 });
    board(long * 0.08, 0.02, 0, [long * 0.76, 0.05, wide * 0.9]); board(long * 0.48, 0, 0, [0.06, 0.42, wide * 0.8]);
    for (const side of [-1, 1]) { board(long * 0.14, 0, side * wide / 2, [long * 0.7, 0.42, 0.06], side * 0.06); board(-long * 0.35, 0, side * wide * 0.27, [long * 0.34, 0.5, 0.06], -side * Math.atan(wide * 0.5 / (long * 0.3))); }
    for (const u of [-0.12, 0.12, 0.34]) board(long * u, 0.28, 0, [0.26, 0.05, wide]);
  },
  /** A great winch of beams, `size` metres high, between the two ends of its line: a trestle at each one, the beam that they carry, and the drums and the wheels under it. */
  winch({ line = [], size = 4.6 }, { solid }, { on, to, rnd }) {
    const [a, b] = line, [[x0, z0], [x1, z1]] = [to(a), to(b)], long = Math.hypot(x1 - x0, z1 - z0), [dx, dz] = [(x1 - x0) / long, (z1 - z0) / long], wood = () => new Color('#5d5046').multiplyScalar(lerp(0.85, 1.25, rnd()));
    const at = (end: Spot | High, along: number, aside: number, up: number) => on(end[0], end[1], up).add(new Vector3(dx * along - dz * aside, 0, dz * along + dx * aside)), beam = (p: Vector3, q: Vector3, r = 0.2) => rod(solid, p, q, r, r, 4, wood());
    for (const [end, out] of [[a, -1], [b, 1]] as [Spot, number][]) {
      beam(at(end, 0, 0, -0.1), at(end, 0, 0, size), 0.26);
      for (const side of [-1, 1]) { beam(at(end, 0, side * size * 0.4, -0.1), at(end, 0, side * 0.1, size * 0.86)); beam(at(end, side * size * 0.32, 0, -0.1), at(end, side * 0.1, 0, size * 0.72), 0.15); }
      beam(at(end, 0, -size * 0.32, size * 0.16), at(end, 0, size * 0.32, size * 0.16), 0.15);
      beam(at(end, out * size * 0.28, 0, size * 0.22), at(end, -out * size * 0.42, 0, size * 0.22), size * 0.11);
      for (const k of [0.2, 0.36]) { const middle = at(end, -out * size * k, 0, size * 0.22), rim = 12; for (let i = 0; i < rim; i++) { const p = [i, i + 1].map(j => middle.clone().add(new Vector3(-dz * Math.cos(j / rim * 2 * Math.PI), Math.sin(j / rim * 2 * Math.PI), dx * Math.cos(j / rim * 2 * Math.PI)).multiplyScalar(size * 0.21))); beam(p[0], p[1], 0.09); if (i % 3 === 0) beam(middle, p[0], 0.06); } }
    }
    beam(at(a, -size * 0.45, 0, size), at(b, size * 0.45, 0, size), 0.24);
  },
  /** An open crate, `size` metres wide, of three boards a side. */
  crate({ spots = [] }, { low }, { on, yaw, rnd }) {
    for (const [right, front, size] of spots) {
      const turn = yaw + (rnd() - 0.5) * 0.5, foot = on(right, front), board = (x: number, up: number, z: number, box: [number, number, number]) => block(low, foot.clone().add(new Vector3(x, up, z).multiplyScalar(size).applyAxisAngle(new Vector3(0, 1, 0), turn)), box.map(v => v * size) as [number, number, number], new Color(WOOD).multiplyScalar(lerp(0.8, 1.2, rnd())), rnd, { yaw: turn, foot: 0.8 });
      board(0, 0, 0, [0.92, 0.08, 0.66]);
      for (let k = 0; k < 3; k++) for (const side of [-1, 1]) { board(0, 0.03 + k * 0.2, side * 0.34, [1, 0.17, 0.04]); board(side * 0.48, 0.03 + k * 0.2, 0, [0.04, 0.17, 0.66]); }
    }
  },
  /** The booth of a market: a cloth of raw cotton on four posts, `size` metres high, one at each point of its line, and under it tables, benches and crates, some with melons. */
  stall({ size = 2, line = [] }, heaps, { on, rnd }) {
    const { solid, low } = heaps, at = (s: number, t: number, up = 0) => { const [a, b, c, d] = line, mix = (k: 0 | 1) => lerp(lerp(a[k], b[k], s), lerp(d[k], c[k], s), t); return on(mix(0), mix(1), up); };
    const wood = () => new Color(WOOD).multiplyScalar(lerp(0.7, 1.15, rnd())), tops = line.map(([right, front]) => on(right, front, size * lerp(0.94, 1.06, rnd()))), way = at(1, 0.5).sub(at(0, 0.5)), turn = Math.atan2(-way.z, way.x), wide = way.length(), deep = at(0.5, 1).distanceTo(at(0.5, 0));
    tops.forEach((top, k) => rod(solid, on(line[k][0], line[k][1], -0.2), top.clone().setY(top.y + 0.12), 0.05, 0.04, 5, GREY_WOOD));
    cloth(solid, tops, 0.28, new Color('#f3e2cb'), 0.2);
    for (const t of [0.2, 0.62]) for (const s of [0.18, 0.5, 0.82]) {
      const long = wide * 0.27, foot = at(s + (rnd() - 0.5) * 0.04, t + (rnd() - 0.5) * 0.06), piece = (x: number, up: number, z: number, box: [number, number, number]) => block(low, foot.clone().add(new Vector3(x, up, z).applyAxisAngle(new Vector3(0, 1, 0), turn)), box, wood(), rnd, { yaw: turn + (rnd() - 0.5) * 0.08, under: true, foot: 0.7 });
      piece(0, 0.62, 0, [long, 0.07, 0.62]); for (const side of [-1, 1]) piece(side * long * 0.4, 0, 0, [0.08, 0.62, 0.5]);
      piece(0, 0.3, deep * 0.17, [long, 0.06, 0.26]); piece(0, 0, deep * 0.17, [long * 0.7, 0.3, 0.12]);
      for (let k = 0; k < 2; k++) { const x = (k - 0.5) * long * 0.5; if (rnd() < 0.6) piece(x, 0.69, 0, [0.42, 0.2, 0.36]); if (rnd() < 0.7) for (const side of [-0.1, 0.1]) fruit(low, foot.clone().add(new Vector3(x + side, 0.9, side * 0.5).applyAxisAngle(new Vector3(0, 1, 0), turn)), 0.12, melonOf(rnd)); }
      if (rnd() < 0.7) bulb(heaps, foot.clone().add(new Vector3(0, 0.98, 0)), 0.045, 1.8);
    }
  },
  /** A shed of poles under leaves, `size` metres high, one pole at each point of its line. */
  arbour({ size = 1.8, line = [] }, { solid }, { on, rnd }) {
    const [a, b, c, d] = line.map(([right, front]) => { const top = on(right, front, size); rod(solid, on(right, front, -0.2), top, 0.06, 0.05, 5, GREY_WOOD); return top; }), across = b.clone().sub(a), deep = d.clone().sub(a);
    for (const [from, to] of [[a, b], [b, c], [c, d], [d, a]]) rod(solid, from, to, 0.05, 0.05, 4, GREY_WOOD);
    const middle = a.clone().add(b).add(c).add(d).multiplyScalar(0.25), way = across.clone().cross(deep).y < 0 ? [deep, across] : [across, deep];
    patch(solid, middle, way[0], way[1], 34, 0.75, LEAVES.vine, rnd);
  },
  /** The way of the bees through the air: small lights on a wire, from the first point of its line to the last one, each over the foot of the village by its third number, closer and smaller as they go. Their glass shows by day too. */
  lightway({ line = [], size = 0.12 }, heaps, { on }) {
    const [a, b] = line.map(([right, front]) => on(right, front)), n = 26, at = (k: number) => a.clone().lerp(b, 1 - (1 - k / n) ** 1.5);
    for (let k = 0; k < n; k++) { rod(heaps.solid, at(k), at(k + 1), 0.012, 0.012, 3, IRON); const r = size * lerp(1, 0.35, k / n); if (k) { fruit(heaps.solid, at(k), r, new Color('#ffffff')); bulb(heaps, at(k), r * 0.7, 0, 3); } }
  },
  /** A ropeway of the bees: a cable that sags from the first point of its line to the last one, each over the foot of the village by its third number, and the lanterns that hang from it, `rows` of them, no two as long nor as far apart, smaller as they go. */
  ropeway({ line = [], rows = 10, size = 1 }, heaps, { on, rnd }) {
    const [a, b] = line.map(([right, front]) => on(right, front)), sag = a.distanceTo(b) * 0.05, at = (t: number) => a.clone().lerp(b, t).add(new Vector3(0, -4 * sag * t * (1 - t), 0));
    for (let k = 0; k < 10; k++) rod(heaps.solid, at(k / 10), at((k + 1) / 10), 0.03, 0.03, 3, IRON);
    for (let k = 0; k < rows; k++) {
      const t = (k + 0.4 + rnd() * 0.7) / (rows + 0.4), top = at(t), tall = size * lerp(1, 0.55, t) * lerp(0.6, 1, rnd()), hung = top.clone().add(new Vector3(0, -tall * lerp(0.8, 1.7, rnd()), 0));
      rod(heaps.solid, top, hung, 0.02, 0.02, 3, IRON); block(heaps.solid, hung.clone().add(new Vector3(0, -tall * 0.6, 0)), [tall * 0.42, tall * 0.62, tall * 0.42], '#4a3a2a', rnd, { yaw: rnd() * 7, rough: 0.3, under: true }); fruit(heaps.solid, hung.clone().add(new Vector3(0, tall * 0.08, 0)), tall * 0.15, new Color('#b0402a'));
      bulb(heaps, hung.clone().add(new Vector3(0, tall * 0.2, 0)), 0.17 * tall * lerp(0.7, 1.4, rnd()), 0, lerp(3, 4.5, rnd()));
    }
  },
  /** Masts of wood on the ground, each so many metres high, a short arm across its head for a cable, and a red light over it. */
  mast({ spots = [] }, heaps, { on, yaw, rnd }) {
    for (const [right, front, high] of spots) {
      const top = on(right, front, high), arm = new Vector3(Math.sin(yaw), 0, Math.cos(yaw)).multiplyScalar(0.7); rod(heaps.solid, on(right, front, -0.5), top, 0.17, 0.09, 5, '#6a6055');
      for (const up of [0.5, 1.6]) block(heaps.solid, top.clone().add(new Vector3(0, -up, 0)), [0.12, 0.14, 1.6], '#6a6055', rnd, { yaw, under: true }); for (const side of [-1, 1]) rod(heaps.solid, top.clone().add(new Vector3(0, -3, 0)), top.clone().addScaledVector(arm, side).add(new Vector3(0, -1.6, 0)), 0.05, 0.05, 3, '#6a6055');
      fruit(heaps.solid, top, 0.16, new Color('#c03a2a')); for (const [r, strength] of [[0.6, 0.5], [0.16, 1]]) shine(heaps, [top, top, top, top], '#ff4426', strength, AROUND, AROUND.map(([a, b]) => [a * r, b * r]));
    }
  },
  cairn({ spots = [] }, { solid }, { on, rnd, palette }) { for (const [right, front, size] of spots) for (let i = 0, up = -0.05; i < 6; i++) { const wide = size * lerp(0.62, 0.24, i / 5), tall = size * 0.19; block(solid, on(right, front, up), [wide, tall, wide * 0.85], stoneOf(rnd, palette), rnd, { yaw: rnd() * 7, rough: 0.3, foot: 0.7 }); up += tall * 0.88; } },

  /* against a building */
  pot({ spots = [] }, { low: solid }, { on, rnd }) {
    for (const [right, front, size] of spots) {
      const foot = on(right, front), rim = foot.clone().add(new Vector3(0, size, 0)), high = foot.clone().add(new Vector3(0, size * 0.82, 0));
      rod(solid, foot, high, size * 0.27, size * 0.4, 8, CLAY); rod(solid, high, rim, size * 0.46, size * 0.46, 8, '#b5643a');
      bush(solid, rim.clone().add(new Vector3(0, -0.08, 0)), size * 1.1, LEAVES.vine, rnd); if (rnd() < 0.7) tuft(solid, rim, size * 0.9, size, new Color('#ffc4d2'), rnd, 'blossom', 3);
    }
  },
  /** Tubs of dark oak, each so many metres wide, full of leaves and of red and pale flowers. */
  tub({ spots = [] }, { low }, { on, rnd, palette }) {
    for (const [right, front, wide] of spots) {
      const foot = on(right, front), rim = foot.clone().setY(foot.y + wide * 0.62); rod(low, foot, rim, wide * 0.42, wide * 0.5, 9, new Color('#5d4029').multiplyScalar(lerp(0.85, 1.15, rnd()))); disc(low, rim.clone().setY(rim.y - 0.02), wide * 0.47, '#3a2c1c');
      thicket(low, rim.clone().setY(rim.y - wide * 0.12), wide * lerp(0.75, 1, rnd()), greenOf(rnd, palette), rnd); tuft(low, rim, wide * 0.8, wide * 0.7, new Color(rnd() < 0.5 ? '#d8604a' : '#f3c9b4'), rnd, 'blossom', 3);
    }
  },
  /** A long table of planks and a bench on each side, each `size` metres long, turned as the item is. */
  trestle({ spots = [] }, { low }, { on, yaw, rnd }) {
    const wood = () => new Color('#6a4a30').multiplyScalar(lerp(0.85, 1.2, rnd()));
    for (const [right, front, size] of spots) {
      const board = (u: number, up: number, v: number, box: [number, number, number]) => block(low, on(right, front, up).add(new Vector3(u, 0, v).applyAxisAngle(new Vector3(0, 1, 0), yaw)), box, wood(), rnd, { yaw, under: true, foot: 0.8 });
      for (const v of [-0.27, 0, 0.27]) board(0, 0.72, v, [size, 0.06, 0.26]);
      for (const v of [-0.85, 0.85]) board(0, 0.42, v, [size, 0.06, 0.3]);
      for (const u of [-0.36, 0.36]) { board(u * size, 0, 0, [0.1, 0.72, 0.7]); for (const v of [-0.85, 0.85]) board(u * size, 0, v, [0.08, 0.42, 0.26]); }
    }
  },
  /** Round tables of iron, each `size` metres wide, and their three chairs. */
  table({ spots = [] }, { low }, { on, rnd }) {
    for (const [right, front, size] of spots) {
      const turn = rnd() * 7, high = size * 0.66; rod(low, on(right, front), on(right, front, high), 0.05, 0.035, 5, IRON); rod(low, on(right, front, high), on(right, front, high + 0.04), size / 2, size / 2, 10, '#6b5038'); disc(low, on(right, front, high + 0.04), size / 2, '#8a6a4a');
      for (let k = 0; k < 3; k++) {
        const a = turn + k * 2.1 + rnd() * 0.4, [c, s] = [Math.cos(a), Math.sin(a)], seat = size * 0.4, at = (out: number, side: number, up: number) => on(right + c * out - s * side, front + s * out + c * side, up), near = size * 0.62, far = near + size * 0.42;
        for (const side of [-0.15, 0.15]) { rod(low, at(near, side, 0), at(near, side, seat), 0.016, 0.016, 3, IRON); rod(low, at(far, side, 0), at(far + 0.05, side, seat * 2.05), 0.016, 0.016, 3, IRON); }
        disc(low, at((near + far) / 2, 0, seat), size * 0.24, '#5a4632'); rod(low, at(far + 0.05, -0.16, seat * 1.9), at(far + 0.05, 0.16, seat * 1.9), 0.035, 0.035, 3, IRON);
      }
    }
  },
  /** A table of planks between two opposite corners, the front one last, `size` metres high, and the trays that cool on it: a sheet of nougat in a rim of pale wood. */
  trays({ line = [], size = 0.75 }, { low }, { on, yaw, rnd }) {
    const [[x0, back], [x1, front]] = line, wide = x1 - x0, deep = front - back, n = Math.max(1, Math.round(wide / 1.2)), piece = (right: number, up: number, ahead: number, box: [number, number, number], colour = GREY_WOOD) => block(low, on(right, ahead, up), box, new Color(colour).multiplyScalar(lerp(0.85, 1.15, rnd())), rnd, { yaw, foot: 0.8, under: up > 0 });
    for (let k = 0; k < 4; k++) piece((x0 + x1) / 2, size - 0.06, lerp(back, front, (k + 0.5) / 4), [wide, 0.06, deep / 4 * 0.97]);
    for (const right of [x0 + 0.08, x1 - 0.08]) for (const ahead of [back + 0.08, front - 0.08]) piece(right, 0, ahead, [0.09, size - 0.06, 0.09]);
    for (let i = 0; i < n; i++) {
      const middle = lerp(x0, x1, (i + 0.5) / n), w = wide / n * 0.86, d = deep * 0.8, ahead = (back + front) / 2;
      piece(middle, size, ahead, [w, 0.05, d], '#d59a3e');
      for (const side of [-1, 1]) { piece(middle, size, ahead + side * d / 2, [w + 0.06, 0.09, 0.05], '#a9845a'); piece(middle + side * w / 2, size, ahead, [0.05, 0.09, d], '#a9845a'); }
    }
  },
  /** An oil jar, `size` metres high. */
  jar({ spots = [] }, { low }, { on }) { for (const [right, front, size] of spots) [[0, 0.16], [0.35, 0.34], [0.65, 0.33], [0.88, 0.17], [1, 0.21]].reduce(([a, r], [b, q]) => { rod(low, on(right, front, a * size), on(right, front, b * size), r * size, q * size, 8, '#5d4a3b'); return [b, q]; }); },
  /** A ball of box in a pot, `size` metres high in all: on a stem when it is taller than a metre. */
  boxPot({ spots = [] }, { low }, { on, rnd }) { for (const [right, front, size] of spots) { const pot = Math.min(size * 0.45, 0.5); rod(low, on(right, front), on(right, front, pot * 0.9), pot * 0.38, pot * 0.55, 8, CLAY); rod(low, on(right, front, pot * 0.86), on(right, front, pot), pot * 0.6, pot * 0.6, 8, '#b5643a'); if (size > 1) rod(low, on(right, front, pot), on(right, front, size * 0.6), 0.05, 0.04, 5, '#54432f'); ball(low, on(right, front, size * 0.73), size * 0.29, LEAVES.box, rnd); } },
  /** `size` metres long, its back to the wall. */
  bench({ size = 1.7 }, { low: solid }, { on, yaw, rnd }) {
    const plank = (right: number, up: number, front: number, [w, h, d]: [number, number, number]) => block(solid, on(right, front, up), [w, h, d], new Color(WOOD).multiplyScalar(lerp(0.85, 1.1, rnd())), rnd, { yaw, under: true, foot: 0.8 });
    for (const front of [-0.13, 0.03, 0.19]) plank(0, 0.44, front, [size, 0.05, 0.14]);
    for (const side of [-1, 1]) { plank(side * size * 0.38, 0, 0.02, [0.09, 0.44, 0.4]); plank(side * size * 0.38, 0.44, -0.24, [0.07, 0.42, 0.06]); }
    plank(0, 0.68, -0.21, [size, 0.14, 0.04]);
  },
  /** A two-wheeled hand cart, its shafts on the ground, along the item. */
  cart(_, { low: solid }, { on, yaw, rnd }) {
    const wood = (right: number, up: number, front: number, w: number, h: number, d: number, more = {}) => block(solid, on(right, front, up), [w, h, d], new Color(GREY_WOOD).multiplyScalar(lerp(0.85, 1.15, rnd())), rnd, { yaw, under: true, ...more });
    for (const front of [-0.32, 0, 0.32]) wood(0, 0.62, front, 1.5, 0.05, 0.3);
    for (const front of [-0.46, 0.46]) { for (const up of [0.74, 0.9]) wood(0, up, front, 1.5, 0.08, 0.04); for (const right of [-0.7, 0, 0.7]) wood(right, 0.6, front, 0.06, 0.42, 0.06); }
    for (const front of [-0.3, 0.3]) rod(solid, on(-0.6, front, 0.62), on(-1.75, front * 0.8, 0.08), 0.04, 0.03, 5, GREY_WOOD);
    for (const front of [-0.6, 0.6]) for (let i = 0; i < 10; i++) {
      const rim = (k: number, r: number) => on(0.1 + Math.cos(k / 10 * 2 * Math.PI) * r, front, 0.42 + Math.sin(k / 10 * 2 * Math.PI) * r);
      rod(solid, rim(i, 0.42), rim(i + 1, 0.42), 0.04, 0.04, 4, GREY_WOOD); if (i % 2 === 0) rod(solid, rim(i, 0.05), rim(i, 0.4), 0.025, 0.02, 3, GREY_WOOD);
    }
    rod(solid, on(0.1, -0.66, 0.42), on(0.1, 0.66, 0.42), 0.05, 0.05, 5, GREY_WOOD);
  },
  /** A drying rack, `size` metres high, between two opposite corners, the front one last: boards on legs, under a carpet of bunches laid with their heads to the front. */
  rack(item, { low }, { on, hung, yaw, rnd }) {
    const [[x0, back], [x1, front]] = item.line!, up = item.size ?? 0.7, x = (x0 + x1) / 2, wide = on(x1, front).distanceTo(on(x0, front)), deep = on(x, back).distanceTo(on(x, front)), n = Math.ceil(wide / 1.2);
    block(low, hung(x, up - 0.07, (back + front) / 2), [wide, 0.07, deep], GREY_WOOD, rnd, { yaw });
    for (let i = 0; i <= n; i++) block(low, on(lerp(x0 + 0.05, x1 - 0.05, i / n), front - 0.08), [0.08, hung(x, up - 0.07, front).y - on(x, front).y, 0.08], WOOD, rnd, { yaw });
    const middle = hung(x, up, (back + front) / 2), across = hung(x1, up, front).sub(hung(x0, up, front)), way = hung(x, up, front).sub(hung(x, up, back));
    for (const [sprig, colours] of [['lavender', ['#6b4a34', '#b0907c']], ['straw', ['#5c4026', '#a07c50']]] as const) patch(low, middle, way.clone().multiplyScalar(0.85), across, Math.round(wide * deep * 4.5), 0.55, colours, rnd, sprig);
  },
  /** A beam under the edge of a roof, along its line, its top `size` metres over the foot of the piece, and the ends of the rafters over it. */
  beam(item, { low }, { hung, yaw, rnd }) {
    const [[x0, z], [x1]] = item.line!, up = item.size ?? 2.3, a = hung(x0, up, z), wide = hung(x1, up, z).distanceTo(a), n = Math.round(wide / 0.5), wood = () => new Color('#a5713f').multiplyScalar(lerp(0.8, 1.1, rnd()));
    block(low, hung((x0 + x1) / 2, up, z).add(new Vector3(0, -0.2, 0)), [wide, 0.2, 0.2], wood(), rnd, { yaw, under: true });
    for (let i = 0; i < n; i++) block(low, hung(lerp(x0, x1, (i + 0.5) / n), up, z + 0.12), [0.09, 0.1, 0.4], wood(), rnd, { yaw, under: true });
  },
  /** Leaves that climb a wall, `size` metres high. */
  vine({ size = 2.4 }, { low: solid }, { on, hung, rnd }) {
    const a = hung(0, size * 0.55, 0), across = hung(size * 0.36, size * 0.55, 0).sub(a), up = new Vector3(0, size * 0.95, 0);
    for (const side of [-0.05, 0.08]) rod(solid, on(side, 0.05, -0.1), hung(side * 3, size * 0.8, 0.03), 0.035, 0.015, 4, '#5b4632');
    patch(solid, a, across, up, 24, 0.55, LEAVES.vine, rnd); patch(solid, a, across, up, 5, 0.4, LEAVES.pink, rnd, 'blossom');
  },
  /** 0.6 × 0.9 m, its two shutters open, lit at night, `size` metres over the foot of the piece. */
  window({ size = 1.05 }, heaps, place) {
    const { low: solid, lamps } = heaps, { yaw, rnd, palette } = place, sill = place.hung(0, size, 0).y - place.hung(0, 1.05, 0).y, hung: Place['hung'] = (right, up, front) => { const p = place.hung(right, up, front); return p.setY(p.y + sill); }, put = (right: number, up: number, front: number, w: number, h: number, d: number, colour: Color | string, rough = 0) => block(solid, hung(right, up, front), [w, h, d], colour, rnd, { yaw, rough });
    put(0, 1.05, 0.01, 0.6, 0.9, 0.03, PANE);
    put(0, 1.95, 0.03, 0.98, 0.19, 0.12, stoneOf(rnd, palette), 0.12); put(0, 0.94, 0.06, 0.94, 0.11, 0.2, stoneOf(rnd, palette), 0.12);
    for (const side of [-1, 1]) { for (const up of [1.05, 1.5]) put(side * 0.38, up, 0.03, 0.16, 0.44, 0.1, stoneOf(rnd, palette), 0.12); for (const k of [0, 1]) put(side * (0.55 + k * 0.16), 1.06, 0.08, 0.15, 0.88, 0.035, new Color(palette.shutter).multiplyScalar(lerp(0.85, 1.05, rnd()))); }
    put(0, 1.05, 0.03, 0.035, 0.9, 0.02, palette.shutter); put(0, 1.5, 0.03, 0.6, 0.035, 0.02, palette.shutter);
    panes(heaps, { ...place, hung }, [0, 1.05, 0.055], 0.6, 0.9, 2);
    const { x, y, z } = hung(0, 1.5, 0.35); lamps.push([x, y, z, 1.5]);
  },
  /** The light between two shutters of a model, `size` metres tall, over its foot. */
  lit({ size = 1.5 }, heaps, place) { panes(heaps, place, [0, 0.45, 0], size * 0.4, size, 4); },
  /** Small panes lit at night in the holes of a model: each spot so many metres over its foot. */
  pane({ spots = [], size }, heaps, place) { for (const [right, front, up] of spots) panes(heaps, place, [right, up, front], size ? size * 0.48 : 0.56, size ?? 0.5, size ? Math.round(size / 0.28) : 2); },
  /** The same behind a wide bay under an arch, `size` metres wide: each spot so many metres over its foot. */
  bay({ spots = [], size = 1.6 }, heaps, place) {
    for (const [right, front, up] of spots) {
      const { hung } = place, tall = size * 0.92, n = 8, rim = (k: number) => hung(right + Math.cos(k / n * Math.PI) * size * 0.47, up + tall + 0.08 + Math.sin(k / n * Math.PI) * size * 0.42, front);
      for (const side of [-1, 1]) panes(heaps, place, [right + side * size / 4, up, front], size / 2 - 0.08, tall, 3);
      for (let k = 0; k < n; k++) { const heart = hung(right, up + tall + 0.08, front); shine(heaps, [heart, rim(k + 0.06), rim(k + 0.94), heart], '#ffc46b', 0.85); }
    }
  },
  /** Planks between two jambs, `size` metres tall, and the steps down to the ground. */
  door({ size = 1.7 }, heaps, place) {
    const { solid } = heaps, { hung, on, yaw, rnd, palette } = place, sill = 0.64, put = (right: number, up: number, front: number, w: number, h: number, d: number, colour: Color | string, more = {}) => block(solid, hung(right, up, front), [w, h, d], colour, rnd, { yaw, ...more });
    for (let i = 0; i < 4; i++) put((i - 1.5) * 0.225, sill, 0.06, 0.215, size - 0.12 * Math.abs(i - 1.5) ** 1.5, 0.06, new Color(palette.planks).multiplyScalar(lerp(0.8, 1.15, rnd())));
    for (const side of [-1, 1]) for (let k = 0; k < 5; k++) put(side * 0.56, sill + k * (size - 0.2) / 5, 0, 0.24 + 0.06 * rnd(), (size - 0.2) / 5, 0.32, stoneOf(rnd, palette), { rough: 0.14 });
    for (let k = 0; k < 5; k++) { const a = (k + 0.5) / 5 * Math.PI; put(Math.cos(a) * 0.56, sill + size - 0.28 + Math.sin(a) * 0.3, 0, 0.26, 0.26, 0.32, stoneOf(rnd, palette), { roll: a - Math.PI / 2, rough: 0.14, under: true }); }
    for (let k = 0; k < 4; k++) { const top = hung(0, sill - k * 0.16, 0.36 + k * 0.28), foot = on(0, 0.36 + k * 0.28, -0.3); block(solid, foot, [1.25 + k * 0.08, top.y - foot.y, 0.32], stoneOf(rnd, palette), rnd, { yaw, rough: 0.06, foot: 0.6 }); }
    bulb(heaps, hung(0, sill + size + 0.42, 0.32), 0.09, 2.4);
  },
  /** Planks over the door of a model, `size` metres tall: painted blue, then plain. */
  blueDoor({ size = 1.95 }, { solid }, { hung, yaw, rnd, palette }) { for (let i = 0; i < 5; i++) block(solid, hung((i - 2) * 0.19, 0.2, 0), [0.184, size, 0.04], new Color(palette.door).multiplyScalar(lerp(0.88, 1.08, rnd())), rnd, { yaw, foot: 0.85 }); },
  woodenDoor({ size = 1.95 }, { solid }, { hung, yaw, rnd, palette }) { for (let i = 0; i < 5; i++) block(solid, hung((i - 2) * 0.19, 0.2, 0), [0.184, size, 0.04], new Color(palette.planks).multiplyScalar(lerp(0.85, 1.2, rnd())), rnd, { yaw, foot: 0.85 }); },
  /** A stone before a door, `size` metres wide, and the two that keep the wheels off its sides. */
  step({ size = 2.4 }, { solid }, { on, yaw, rnd, palette }) { for (const side of [-1, 1]) block(solid, on(side * size * 0.4, -0.68, -0.1), [0.42, 0.72, 0.9], stoneOf(rnd, palette), rnd, { yaw, rough: 0.14, worn: true, foot: 0.7 }); for (let i = 0; i < 3; i++) block(solid, on((i - 1) * size / 3, 0, -0.2), [size / 3 * 1.01, 0.32, 0.55 + rnd() * 0.08], stoneOf(rnd, palette), rnd, { yaw, rough: 0.07 }); },
  /** A small roof of tiles on two pillars, `size` metres along the wall. */
  awning({ size = 2 }, { solid }, { hung, on, yaw, rnd, palette }) {
    const deep = 1.35, high = 2.12, low = 1.74, n = Math.round(size / 0.17);
    for (let i = 0; i < n; i++) { const right = (i + 0.5) / n * size - size / 2; for (let k = 0; k < 2; k++) rod(solid, hung(right, lerp(high, low, k / 2) + 0.05, deep * k / 2), hung(right, lerp(high, low, (k + 1.08) / 2) + 0.03, deep * (k + 1.08) / 2), 0.085, 0.1, 5, new Color(palette.tile).multiplyScalar(lerp(0.78, 1.2, rnd()))); }
    rod(solid, hung(-size / 2, low - 0.08, deep - 0.12), hung(size / 2, low - 0.08, deep - 0.12), 0.07, 0.07, 5, GREY_WOOD);
    for (const side of [-1, 1]) { const right = side * (size / 2 - 0.15), foot = on(right, deep - 0.12, -0.15), tall = hung(right, low - 0.12, 0).y - foot.y; for (let k = 0; k < 6; k++) block(solid, foot.clone().add(new Vector3(0, k * tall / 6, 0)), [0.28, tall / 6 * 1.02, 0.28], stoneOf(rnd, palette), rnd, { yaw: yaw + (rnd() - 0.5) * 0.1, rough: 0.14, foot: k ? 0.9 : 0.6 }); }
  },
  /** A low wing against a wall, `size` metres along it: a roof of tiles that goes on down, over three walls of stone. */
  annex({ size = 3 }, { solid }, { hung, on, yaw, rnd, palette }) {
    const deep = 1.6, high = 2.42, low = 1.98, n = Math.round(size / 0.19), wall = (u0: number, v0: number, u1: number, v1: number) => { // courses of large stones
      const long = Math.hypot(u1 - u0, v1 - v0), stones = Math.ceil(long / 0.5), rise = lerp(low, high, 1 - (v0 + v1) / 2 / deep) - 0.05, turn = yaw + Math.atan2(v0 - v1, u1 - u0);
      for (let c = 0; c < 5; c++) for (let k = 0; k < stones; k++) { const t = (k + 0.5) / stones, u = lerp(u0, u1, t), v = lerp(v0, v1, t), foot = on(u, v, c ? 0 : -0.15), tall = hung(u, rise, v).y - on(u, v).y; block(solid, foot.setY(foot.y + c * tall / 5), [long / stones * 1.03, tall / 5 * 1.04 + (c ? 0 : 0.15), 0.26 + rnd() * 0.05], stoneOf(rnd, palette), rnd, { yaw: turn, rough: 0.1 }); }
    };
    wall(-size / 2 + 0.13, deep - 0.15, size / 2 - 0.13, deep - 0.15); for (const side of [-1, 1]) wall(side * (size / 2 - 0.13), 0, side * (size / 2 - 0.13), deep - 0.2);
    for (let i = 0; i < n; i++) { const right = (i + 0.5) / n * size - size / 2; rod(solid, hung(right, high, -0.1), hung(right, low, deep + 0.12), 0.1, 0.115, 5, new Color(palette.tile).multiplyScalar(lerp(0.78, 1.2, rnd()))); }
  },
  /** A small house against others, `size` metres wide and as high under its steep roof of slate, whose ridge runs along its line. */
  lodge({ line = [], size = 4 }, { solid }, { on, to, rnd, palette }) {
    const [a, b] = [line[0], line[1]].map(([right, front]) => on(right, front)), [[x0, z0], [x1, z1]] = [line[0], line[1]].map(to), long = Math.hypot(x1 - x0, z1 - z0), yaw = Math.atan2(z0 - z1, x1 - x0), half = size * 0.54;
    block(solid, a.clone().lerp(b, 0.5).setY(Math.min(a.y, b.y) - 0.2), [long, size + 0.2, size], palette.stone[1], rnd, { yaw, foot: 0.7, cut: true });
    for (const p of [a, b]) p.setY(Math.min(a.y, b.y) + size - 0.05);
    for (const [p, q] of [[a, b], [b, a]]) rod(solid, p, p.clone().lerp(q, -0.01), half, 0, 4, palette.stone[1]);
    const middle = a.clone().lerp(b, 0.5), rows = 9, slope = half * Math.SQRT2 / rows; // the slates, row over row, on two slopes of 45 degrees
    for (const side of [-1, 1]) for (let i = 0; i < rows; i++) { const down = half * (1 - (i + 0.5) / rows), out = half - down; block(solid, new Vector3(middle.x + Math.sin(yaw) * side * out, middle.y + down, middle.z + Math.cos(yaw) * side * out), [long + 0.1, 0.05, slope * 1.25], new Color(palette.tile).multiplyScalar(lerp(0.85, 1.1, rnd())), rnd, { yaw, pitch: side * Math.PI / 4, cut: true }); }
  },
  /** A pointed roof on four sides, `size` metres from its middle to its corners, and the iron point over it, whose tip is so many metres up. `size` 0: the point alone. */
  spire({ spots = [], size = 1.1 }, { solid }, { hung, palette }) { for (const [right, front, tip] of spots) { const foot = tip - (size ? size * 1.1 : 1.1); if (size) rod(solid, hung(right, foot - size * 2.7, front), hung(right, foot, front), size, 0.05, 4, palette.tile); rod(solid, hung(right, foot - 0.1, front), hung(right, tip, front), 0.045, 0.012, 4, IRON); } },
  /** Its top is `size` metres over the foot of the piece. */
  chimney({ size = 3.9 }, { solid }, { hung, yaw, rnd, palette }) {
    for (let k = 0; k < 6; k++) block(solid, hung(0, lerp(size - 1.4, size, k / 6), 0), [0.46, 1.4 / 6 * 1.02, 0.46], stoneOf(rnd, palette), rnd, { yaw, rough: 0.1 });
    block(solid, hung(0, size, 0), [0.6, 0.07, 0.6], stoneOf(rnd, palette), rnd, { yaw, under: true }); for (const side of [-0.13, 0.13]) rod(solid, hung(side, size + 0.17, -0.28), hung(side, size + 0.17, 0.28), 0.1, 0.1, 5, palette.tile);
  },

  /* plants */
  bush: each((at, h, { solid }, rnd, palette) => bush(solid, at, h, palette.leaf ? greenOf(rnd, palette) : rnd() < 0.3 ? LEAVES.dusty : LEAVES.bush, rnd)),
  /** The same, as gold as broom or mastic in the sun. */
  goldenBush: each((at, h, { solid }, rnd) => bush(solid, at, h, LEAVES.golden, rnd)),
  /** Box cut square along a line, `size` metres high. */
  hedge(item, heaps, place) { clipped(item.size! < 0.4 ? heaps.low : heaps.solid, place, lineOf(item, place), item.size ?? 0.6); },
  /** A bed of a French garden: short grass inside a low edge of box, with a ball of it at two corners, a band of white flowers and grey leaves along its middle, and a few more strewn. `size`: how high its edge is. */
  parterre(item, heaps, place) {
    const { height, rnd } = place, line = lineOf(item, place), tuftOf = (x: number, z: number) => tuft(heaps.fine, new Vector3(x, height(x, z), z), lerp(0.14, 0.28, rnd()), 0.34, new Color(rnd() < 0.4 ? '#fff6e6' : '#b9bd96').multiplyScalar(lerp(0.8, 1, rnd())), rnd, rnd() < 0.4 ? 'blossom' : 'leaf', 3);
    const heart = [0, 1].map(k => line.reduce((sum, p) => sum + p[k], 0) / line.length) as P;
    for (const [k, share] of (area(line) > 20 ? [1, 0.78, 0.5, 0.2] : [1]).entries()) { // the embroidery of a large one: box, grass and gravel by turns
      const ring = line.map(([x, z]): P => [lerp(heart[0], x, share), lerp(heart[1], z, share)]);
      lay(place.ground, pen(heaps.earth, k % 2 ? place.palette.earth : LEAVES.lawn[1], 0), ring, 0.05); clipped(heaps.low, place, [...ring, ring[0]], k ? 0.22 : item.size ?? 0.25);
    }
    const inner = line.map(([x, z]): P => [lerp(heart[0], x, 0.5), lerp(heart[1], z, 0.5)]), few = area(line) < 20;
    walk([...inner, inner[0]], () => 0.5, (x, z) => tuft(heaps.low, new Vector3(x, height(x, z), z), lerp(0.24, 0.4, rnd()), 0.5, new Color(rnd() < 0.6 ? '#fffaf0' : '#a3ad98').multiplyScalar(lerp(0.85, 1, rnd())), rnd, rnd() < 0.6 ? 'blossom' : 'leaf', 3));
    if (few) for (const k of [0, line.length >> 1]) { const [x, z] = [0, 1].map(i => lerp(heart[i], line[k][i], 0.86)); ball(heaps.low, new Vector3(x, height(x, z) + 0.3, z), 0.26, LEAVES.box, rnd); }
    for (const [x, z] of strewn(line, few ? 0.62 : 0.9, rnd)) if (nearest([x, z], [...line, line[0]]).far > 0.3) tuftOf(x, z);
  },
  /** A wood inside an outline, seen from above: the crowns of oaks about `size` metres high, that touch one another. */
  grove(item, { wood, crowns }, place) {
    const { height, rnd, palette } = place, { size = 5 } = item, line = lineOf(item, place), pitch = size * 0.92, zs = line.map(p => p[1]);
    for (let z = Math.min(...zs) + pitch / 2, odd = 0; z < Math.max(...zs); z += pitch * 0.87, odd = 0.5 - odd) for (const [a, b] of spans([line], [1, 0], z)) for (let x = a + pitch * (0.3 + odd); x < b; x += pitch) {
      const u = x + (rnd() - 0.5) * pitch * 0.5, v = z + (rnd() - 0.5) * pitch * 0.5, h = size * lerp(0.72, 1.2, rnd()), foot = new Vector3(u, height(u, v), v);
      crown(wood, foot, h, greenOf(rnd, palette), rnd); if (h > 3.5) crowns.push({ foot: [[u, v]], top: foot.y + h });
    }
  },
  oak: each((at, h, { solid, crowns }, rnd, palette) => { oak(solid, at, h, greenOf(rnd, palette), rnd); if (h > 3.5) crowns.push({ foot: [[at.x, at.z]], top: at.y + h }); }),
  /** The bushes of a wood: the tall ones are young oaks, the small ones cast nothing. */
  shrub: each((at, h, { solid, low }, rnd, palette) => (h < 1.6 ? thicket(low, at, h, greenOf(rnd, palette), rnd) : oak(solid, at.clone().setY(at.y - h * 0.18), h * 1.15, greenOf(rnd, palette), rnd))),
  /** Roses against the grass: a low bush, and its flowers. */
  roses: each((at, h, { low }, rnd) => { bush(low, at, h * 0.8, LEAVES.vine, rnd); for (let k = 0; k < 3; k++) tuft(low, at.clone().add(new Vector3((rnd() - 0.5) * h, h * 0.15, (rnd() - 0.5) * h)), h * lerp(0.7, 0.95, rnd()), h * 0.8, new Color(LEAVES.pink[rnd() < 0.5 ? 0 : 1]), rnd, 'blossom', 3); }),
  /** Thickets of any height, too many to cast. */
  copse: each((at, h, { wood }, rnd, palette) => thicket(wood, at.setY(at.y - h * 0.12), h, greenOf(rnd, palette), rnd)),
  /** The trees of a hillside seen from afar only: each stands for a few, a dozen triangles. */
  clump: each((at, h, { wood }, rnd, palette) => clump(wood, at, h, greenOf(rnd, palette), rnd)),
  olive: orchard(LEAVES.olive, 'leaf', '#6d5c49', 8),
  /** An olive tree of dry terraces: silver, and round from near its foot. */
  silverOlive: orchard(LEAVES.silver, 'leaf', '#6d5c49', 6, true),
  /** A mastic tree in the sun, the same shape in gold. */
  goldenTree: orchard(LEAVES.golden, 'leaf', '#54432f', 8, true),
  /** A carob tree of the gardens: a broad dense crown, open below on its limbs. */
  carob: orchard(LEAVES.carob, 'leaf', '#5d4c3a', 12, true),
  /** A leafy tree that stands alone. */
  tree: each((at, h, { solid, crowns }, rnd) => { oak(solid, at, h, LEAVES.tree, rnd); if (h > 3.5) crowns.push({ foot: [[at.x, at.z]], top: at.y + h }); }),
  /** An apple tree in its autumn: a low round crown, and its red fruit all over it. */
  apple: each((at, h, { solid, crowns }, rnd, palette) => {
    oak(solid, at, h, greenOf(rnd, palette), rnd); if (h > 3.5) crowns.push({ foot: [[at.x, at.z]], top: at.y + h });
    for (let k = 0; k < 34; k++) { const a = rnd() * 7, up = lerp(-0.7, 0.8, rnd()), out = h * 0.45 * Math.sqrt(1 - up * up); fruit(solid, at.clone().add(new Vector3(Math.cos(a) * out, h * (0.6 + up * 0.38), Math.sin(a) * out)), lerp(0.07, 0.1, rnd()), new Color('#c8321e').lerp(new Color('#e8923a'), rnd() * 0.6)); }
  }),
  /** Rows of vines along a line, one every metre or so, `size` metres high: a bare trunk under a clump of drooping shoots. */
  vineyard(item, { low }, place) {
    const { height, rnd } = place, { size = 1.4 } = item;
    walk(lineOf(item, place), () => lerp(0.75, 1.1, rnd()), (x, z, yaw) => vine(low, new Vector3(x, height(x, z), z), size * lerp(0.82, 1.12, rnd()), yaw, LEAVES.vineyard, rnd));
  },
  /** A row of old vines along its line, `size` metres high: stocks that stand apart, each on its own bare trunk. */
  vinerow(item, { low }, place) {
    const { height, rnd } = place, { size = 1.4 } = item;
    walk(lineOf(item, place), () => lerp(1.1, 1.45, rnd()), (x, z, yaw, long) => stock(low, new Vector3(x, height(x, z), z), size * lerp(0.86, 1.14, rnd()), long, yaw, LEAVES.goldVine, rnd));
  },
  /** The same on a whole slope, inside its outline: rows `size` metres apart, `rows` degrees to the right of the front, that climb with the ground. Every other one goes with the distance. */
  vineslope(item, { wood, low }, place) {
    const { height, rnd } = place, { size = 2.6, rows = 0 } = item, line = lineOf(item, place), a = place.yaw - rows * Math.PI / 180, [ux, uz] = [Math.sin(a), Math.cos(a)], sides = line.map(([x, z]) => z * ux - x * uz);
    for (let v = Math.min(...sides) + size / 2, k = 0; v < Math.max(...sides); v += size, k++) for (const [from, to] of spans([line], [ux, uz], v)) {
      const n = Math.max(1, Math.round((to - from) / 3)), at = (i: number) => { const u = lerp(from, to, i / n), x = u * ux - v * uz, z = u * uz + v * ux; return new Vector3(x, height(x, z) - 0.05, z); };
      for (let i = 0; i < n; i++) vineBand(k % 2 ? low : wood, at(i), at(i + 1), lerp(1.35, 1.75, rnd()), LEAVES.goldVine, rnd);
    }
  },
  /** Vines on their wires, seen from some way off, inside its outline: rows `size` metres apart, `rows` degrees to the right of the front, that climb with the ground. Each is one ridge without a gap; within 90 metres of the village, leaves break its edge. */
  vines(item, { wood }, place) {
    const { height, rnd, to } = place, { size = 2.4, rows = 0 } = item, line = lineOf(item, place), a = place.yaw - rows * Math.PI / 180, [ux, uz] = [Math.sin(a), Math.cos(a)], sides = line.map(([x, z]) => z * ux - x * uz), near = nearest(to([0, 0]), [...line, line[0]]).far < 90;
    for (let v = Math.min(...sides) + size / 2; v < Math.max(...sides); v += size) for (const [from, end] of spans([line], [ux, uz], v)) {
      const n = Math.ceil((end - from) / (near ? 3 : 7)), at = Array.from({ length: n + 1 }, (_, k) => { const u = lerp(from, end, k / n), x = u * ux - v * uz, z = u * uz + v * ux; return { foot: new Vector3(x, height(x, z) - 0.05, z), high: lerp(1.2, 1.75, rnd()) }; });
      for (let k = 0; k < n; k++) trellis(wood, at[k].foot, at[k + 1].foot, at[k].high, at[k + 1].high, LEAVES.trellis, rnd, near);
    }
  },
  /** Pines that the wind has laid over to the right of the village. */
  windswept({ spots = [] }, { solid, crowns }, { on, rnd }) {
    const lee = on(1, 0).sub(on(0, 0)).setY(0).normalize();
    for (const [right, front, h] of spots) { const at = on(right, front); windswept(solid, at, h, lee, LEAVES.pine, rnd); crowns.push({ foot: [0, 0.3, 0.6].map((k): P => [at.x + lee.x * h * k, at.z + lee.z * h * k]), top: at.y + h }); }
  },
  /** Wild bushes that never look like balls, in the greens of the style: some golden, some in the shade, with yellow grass at the foot of half of them. The tall ones cast a shadow. */
  scrub: each((at, h, { solid, low }, rnd, palette) => {
    const kind = rnd(), tone = lerp(0.8, 1.15, rnd()), [dark, light] = kind < 0.4 ? LEAVES.golden : kind < 0.75 ? palette.leaf ?? LEAVES.oak : LEAVES.shade; scrub(h < 1.2 ? low : solid, at, h, [dark, light].map(c => `#${new Color(c).multiplyScalar(tone).getHexString()}`) as [string, string], rnd);
    if (rnd() < 0.5) tuft(low, at.clone().add(new Vector3((rnd() - 0.5) * h, -0.05, (rnd() - 0.5) * h)), h * 0.6, h * 0.55, HAY.clone().multiplyScalar(lerp(0.75, 1.1, rnd())), rnd, 'straw', 3);
  }),
  /** Garrigue: bushes of four sorts (shrubOf), no two alike. Each is wider than high, of lobes that run into one another under a few shoots, with a tuft of dry grass at its edge. The tall ones cast a shadow. */
  garrigue({ spots = [] }, { solid, low }, { on, rnd }) {
    for (const [right, front, h] of spots) {
      const at = on(right, front), heap = h < 1.3 ? low : solid, first = rnd(), turn = rnd() * 7;
      for (let k = 0; k < (h < 1.1 ? 1 : 3); k++) { const a = turn + k * 2.4 + rnd(), out = k ? h * lerp(0.5, 0.8, rnd()) : 0; thicket(heap, at.clone().add(new Vector3(Math.cos(a) * out, -h * (k ? 0.18 : 0.1), Math.sin(a) * out)), h * (k ? lerp(0.5, 0.75, rnd()) : 0.85), shrubOf(k === 2 ? rnd() : first, rnd), rnd); }
      scrub(heap, at, h, shrubOf(first, rnd), rnd);
      tuft(low, at.clone().add(new Vector3(Math.cos(turn) * h, -0.05, Math.sin(turn) * h)), lerp(0.35, 0.6, rnd()), lerp(0.6, 1, rnd()), HAY.clone().multiplyScalar(lerp(0.8, 1.1, rnd())), rnd, 'straw', 3);
    }
  },
  /** The same all over a slope that is seen from afar, inside its outline: plain bushes about `size` metres high, that gather here and leave the ground bare there, and one stone for every twenty of them. Under 0.8 m, a third of them are dry grass, seen from close by. */
  brush(item, { wood, soil, low }, place) {
    const { height, rnd } = place, { size = 1.3 } = item, thick = (x: number, z: number) => 0.5 + 0.5 * Math.sin(x * 0.17 + 2 * Math.sin(z * 0.11)) * Math.sin(z * 0.15 + 1.7 * Math.sin(x * 0.09));
    for (const [x, z] of strewn(lineOf(item, place), size * 1.5, rnd)) {
      if (rnd() > 0.35 + thick(x, z)) continue;
      const h = size * lerp(0.55, 1.5, rnd() ** 1.7), at = new Vector3(x, height(x, z), z);
      if (rnd() < 0.05) boulder(soil, at, new Vector3(h * lerp(0.4, 0.8, rnd()), Math.min(h * 0.4, 0.39), h * lerp(0.35, 0.6, rnd())), rnd() * 7, rnd, 0.3); else if (size < 0.8 && rnd() < 0.35) tuft(low, at, h * 0.8, h * 0.9, HAY.clone().multiplyScalar(lerp(0.75, 1.1, rnd())), rnd, 'straw', 2); else mound(wood, at, h, shrubOf(rnd(), rnd), rnd);
    }
  },
  /** Tufts of tall yellow grass. */
  hay: each((at, h, { low }, rnd) => tuft(low, at, h, h * 0.9, HAY.clone().multiplyScalar(lerp(0.7, 1.1, rnd())), rnd, 'straw', 4)),
  /** Dry grass. */
  tuft: each((at, h, { low }, rnd) => tuft(low, at, h, h * 1.1, new Color(LEAVES.dusty[1]).multiplyScalar(lerp(0.75, 1, rnd())), rnd, 'leaf', 5)),
  /** A copper beech, or a maple in its autumn. */
  copperTree: orchard(LEAVES.copper, 'leaf', '#4a382c', 5, true),
  /** A small lime or a service tree, already gold. */
  amberTree: orchard(LEAVES.amber, 'leaf', '#5a4632', 6, true),
  /** Garrigue on a slope: each spot a clump of low bushes that run into one another, so many metres high at most, wider than high, with a tuft of dry grass at its edge. */
  maquis: each((at, h, { low }, rnd, palette) => {
    const count = h < 1.5 ? 2 : 3, turn = rnd() * 7;
    for (let k = 0; k < count; k++) { const a = turn + k * 2.1 + rnd(), out = h * 0.42 * (k ? 1 : 0.2); thicket(low, at.clone().add(new Vector3(Math.cos(a) * out, k ? -h * 0.16 : -0.1, Math.sin(a) * out)), h * (k ? lerp(0.45, 0.75, rnd()) : 0.85), greenOf(rnd, palette), rnd); }
    tuft(low, at.clone().add(new Vector3(Math.cos(turn) * h * 0.75, -0.1, Math.sin(turn) * h * 0.75)), h * 0.5, h * 0.6, new Color('#d8c890').multiplyScalar(lerp(0.75, 1, rnd())), rnd, 'leaf', 3);
  }),
  /** The same on a clear trunk, for a paved yard. */
  greyOlive: orchard(LEAVES.silver, 'leaf', '#7a6a55', 8),
  /** An oleander in flower: a dense green bush, under a wider crown of pink. */
  oleander: each((at, h, { solid }, rnd, palette) => { bush(solid, at, h * 0.72, greenOf(rnd, palette), rnd); tree(solid, at, h, { colours: LEAVES.oleander, sprig: 'blossom', bark: '#5d4c3a', cards: 5 }, rnd); }),
  almond: orchard(LEAVES.almond, 'blossom', '#4c3a30', 6),
  cypress: each((at, h, { solid, crowns }, rnd) => { cypress(solid, at, h, LEAVES.cypress, rnd); crowns.push({ foot: [[at.x, at.z]], top: at.y + h }); }),
  /** A broad one, ragged by the wind. */
  fullCypress: each((at, h, { solid, crowns }, rnd) => { cypress(solid, at, h, LEAVES.fullCypress, rnd, 0.15); crowns.push({ foot: [[at.x, at.z]], top: at.y + h }); }),
  /** A fir that stands alone. */
  fir: each((at, h, { solid, crowns }, rnd) => { const old = rnd(); fir(solid, at, h, [0, 1].map(k => `#${new Color(LEAVES.fir[k]).multiplyScalar(lerp(0.75, 1.15, old)).getHexString()}`) as [string, string], rnd); if (h > 3.5) crowns.push({ foot: [[at.x, at.z]], top: at.y + h }); }),
  /** The firs of a far slope, too far to be drawn one by one by the land, and only from the village: along its line, whose points carry their heights, about `size` metres high, a broad golden tree among them now and then, their tips over the crowns of the real wood. */
  firs(item, { low }, place) {
    const { height, rnd } = place, { size = 14 } = item;
    walk(lineOf(item, place), () => size * lerp(0.26, 0.42, rnd()), (x, z, yaw) => {
      const off = (rnd() - 0.5) * size * 1.4, tone = lerp(0.75, 1.2, rnd()), leafy = rnd() < 0.16, [dark, light] = LEAVES[leafy ? 'farLeaf' : 'farFir'].map(c => `#${new Color(c).multiplyScalar(tone).getHexString()}`);
      (leafy ? clump : farFir)(low, new Vector3(x + Math.sin(yaw) * off, height(x, z) + (rnd() - 0.5) * 2, z + Math.cos(yaw) * off), size * (leafy ? 0.72 : lerp(0.72, 1.2, rnd())), [dark, light], rnd);
    });
  },
  /** A yew cut in a cone. */
  yew: each((at, h, { solid, crowns }, rnd) => { cypress(solid, at, h, LEAVES.box, rnd, 0.19); if (h > 3.5) crowns.push({ foot: [[at.x, at.z]], top: at.y + h }); }),
  /** A bed inside its outline, about `size` metres high: lavender, some of it past its flower, and small grey leaves at its feet. */
  bed(item, { low, fine }, place) {
    const { height, rnd, palette } = place, { bloom } = palette;
    for (const [x, z] of strewn(lineOf(item, place), bloom ? 0.42 : 0.56, rnd)) {
      const at = new Vector3(x, height(x, z), z), h = (item.size ?? 0.7) * lerp(0.7, 1.2, rnd()), kind = rnd();
      if (bloom) { // heather: spikes and flowers of its two tones, in the grass of the moor
        const pink = new Color(bloom[0]).lerp(new Color(bloom[1]), rnd());
        if (kind < 0.36) tuft(low, at, h, h * 0.8, ofStraw(pink), rnd, 'straw', 3, fine);
        else if (kind < 0.76) tuft(low, at, h * 0.8, h, pink, rnd, 'leaf', 3, fine);
        else if (kind < 0.82) bush(low, at, h * 0.9, greenOf(rnd, palette), rnd);
        else tuft(low, at, h * 0.8, h, new Color(greenOf(rnd, palette)[1]), rnd, 'leaf', 3, fine);
      } else if (kind < 0.44) tuft(low, at, h, h * 1.05, lavender(rnd), rnd, 'lavender', 5, fine);
      else if (kind < 0.65) bush(low, at, h * 0.8, LEAVES.bush, rnd);
      else if (kind < 0.86) tuft(low, at, h * 0.8, h, new Color(LEAVES.dusty[1]).multiplyScalar(lerp(0.7, 1, rnd())), rnd, 'leaf', 5, fine);
      else tuft(fine, at, h * 0.75, h, new Color('#fff4e2'), rnd, 'blossom', 4);
    }
  },
  /** Wild grass inside its outline, dry, about `size` metres high, with small bushes and a few white and pink flowers. */
  meadow(item, { low, fine }, place) {
    const { height, rnd, palette } = place, size = item.size ?? 0.4, { bloom } = palette;
    for (const [x, z] of strewn(lineOf(item, place), bloom ? 0.42 : 0.5, rnd)) {
      const at = new Vector3(x, height(x, z) - 0.03, z), h = size * lerp(0.6, 1.3, rnd()), kind = rnd();
      if (bloom) { // the short grass of a moor, green and gold, and a little heather
        if (kind < 0.05) bush(low, at, h * 1.1, greenOf(rnd, palette), rnd);
        else if (kind < 0.8) tuft(low, at, h * 1.2, h, ofStraw(new Color(greenOf(rnd, palette)[1]).lerp(new Color(palette.verge), rnd())).multiplyScalar(lerp(0.75, 1.15, rnd())), rnd, 'straw', 3, fine);
        else tuft(low, at, h, h, new Color(bloom[0]).lerp(new Color(bloom[1]), rnd()), rnd, 'leaf', 3, fine);
        continue;
      }
      if (palette.leaf && kind < 0.86) { if (kind < 0.08) bush(low, at, h * 1.1, greenOf(rnd, palette), rnd); else if (kind < 0.3) tuft(low, at, h * 0.9, h, new Color(greenOf(rnd, palette)[1]), rnd, 'leaf', 4, fine); else tuft(low, at, h * 1.2, h * 1.1, new Color('#c6ffa6').multiplyScalar(lerp(0.6, 0.95, rnd())), rnd, 'straw', 5, fine); continue; } // a green land
      if (kind < 0.12) bush(low, at, h * 1.3, rnd() < 0.5 ? LEAVES.dusty : LEAVES.bush, rnd);
      else if (kind < 0.52) tuft(low, at, h * 1.1, h, new Color(rnd() < 0.5 ? '#c8d0ff' : '#aebfe0') /* the picture of the straw is orange: a blue tint makes it pale */.multiplyScalar(lerp(0.7, 1, rnd())), rnd, 'straw', 4, fine);
      else if (kind < 0.86) tuft(low, at, h, h * 1.4, new Color(LEAVES.dusty[1]).multiplyScalar(lerp(0.6, 0.95, rnd())), rnd, 'leaf', 4, fine);
      else tuft(low, at, h * 0.9, h * 0.7, new Color(['#fff4e2', '#ecc9d0', '#d8c4d6'][Math.floor(rnd() * 3)]), rnd, 'blossom', 3, fine);
    }
  },
  /** A bed of lavender alone. */
  lavenderBed(item, { low, fine }, place) { const { height, rnd } = place, size = item.size ?? 0.7; for (const [x, z] of strewn(lineOf(item, place), 0.62, rnd)) { const h = size * lerp(0.75, 1.15, rnd()); tuft(low, new Vector3(x, height(x, z), z), h, h * 1.15, lavender(rnd), rnd, 'lavender', 5, fine); } },
  /** Rows of round tufts, `size` metres high, `rows` degrees to the right of the front. */
  lavenderField(item, heaps, place) {
    const { height, rnd } = place;
    const { size = 0.7 } = item, wide = size * 1.45;
    field(item, heaps, place, '#b98a5a', size * 2.1, () => size * lerp(0.83, 1.08, rnd()), (x, z) => tuft(heaps.low, new Vector3(x, height(x, z), z), size * lerp(0.8, 1.15, rnd()), wide, lavender(rnd), rnd, 'lavender', 3, heaps.fine));
  },
  /** Rows of melons, `rows` degrees to the right of the front: large leaves, and pale fruit along them. */
  melonField(item, heaps, place) {
    const { height, rnd } = place, { size = 0.42 } = item;
    field(item, heaps, place, '#a38b68', 2.4, () => lerp(0.72, 1.08, rnd()), (x, z) => {
      const a = x + (rnd() - 0.5) * 0.5, b = z + (rnd() - 0.5) * 0.5; if (rnd() < 0.06) return; // a few have failed
      melonPlant(heaps.low, new Vector3(a, height(a, b), b), size * lerp(0.75, 1.2, rnd()), LEAVES.melon, rnd);
      if (rnd() < 0.45) { const r = lerp(0.2, 0.31, rnd()), u = a + (rnd() - 0.5) * 1.5, v = b + (rnd() - 0.5) * 1.5; fruit(heaps.low, new Vector3(u, height(u, v) + r * 0.75, v), r, melonOf(rnd)); }
    });
  },
  wheatField(item, heaps, place) {
    const { height, rnd, palette } = place, { size = 0.9 } = item, [ear, floor] = palette.wheat ?? ['#ffffff', '#cf9a58'];
    let n = 0;
    field(item, heaps, place, floor, 0.5, () => lerp(0.45, 0.72, rnd()), (x, z) => { const a = x + (rnd() - 0.5) * 0.45, b = z + (rnd() - 0.5) * 0.45; straw((n++ % 3 ? heaps.fine : heaps.low), new Vector3(a, height(a, b), b), size * lerp(0.85, 1.15, rnd()), 1.15, new Color(ear).multiplyScalar(lerp(0.82, 1, rnd())), rnd); });
  },

  /* light */
  /** The beam of a lighthouse, from the first point of its line to the second one, where it is `size` metres wide on each side and fades: three additive planes around its axis, with no volume to march (light shaft billboards). */
  searchlight({ line = [], size = 1.6 }, heaps, { on }) {
    const [a, b] = line.map(([right, front]) => on(right, front)), way = b.clone().sub(a).normalize(), side = new Vector3(0, 1, 0).cross(way).normalize(), other = way.clone().cross(side); bulb(heaps, a, 0.3, 0, 3);
    for (let k = 0; k < 3; k++) { const out = side.clone().multiplyScalar(Math.cos(k * Math.PI / 3)).addScaledVector(other, Math.sin(k * Math.PI / 3)), at = (p: Vector3, wide: number) => p.clone().addScaledVector(out, wide); shine(heaps, [at(a, -0.12), at(a, 0.12), at(b, size), at(b, -size)], '#fff0cc', 0.3, [[-1, 0], [1, 0], [1, 1], [-1, 1]]); }
  },
  /** On the ground: a bulb, and what it lights around it, `size` metres far. */
  lamp({ spots = [] }, heaps, place) { const { to, on, grow } = place; for (const [right, front, size] of spots) { bulb(heaps, on(right, front, 0.22 * grow), 0.07 * grow, size * grow * 1.3); pool(heaps, place, to([right, front]), size * grow, 0.5); } },
  /** Lanterns on their foot, each as high as its spot says: a cage of iron, on a post when it is high. */
  lantern({ spots = [] }, heaps, place) {
    const { on, to, yaw, rnd } = place, { low } = heaps, iron = '#2b231b';
    for (const [right, front, h] of spots) {
      const head = clamp(h * 0.4, 0.2, 0.42), half = head * 0.3, foot = on(right, front), at = (x: number, up: number, z: number) => new Vector3(x, up, z).applyAxisAngle(new Vector3(0, 1, 0), yaw).add(foot);
      if (h > head * 1.2) rod(low, at(0, -0.1, 0), at(0, h - head, 0), 0.035, 0.028, 5, iron);
      for (const [x, z] of AROUND) rod(low, at(x * half, h - head, z * half), at(x * half, h - head * 0.25, z * half), 0.012, 0.012, 3, iron);
      block(low, at(0, h - head, 0), [head * 0.72, head * 0.08, head * 0.72], iron, rnd, { yaw, under: true });
      block(low, at(0, h - head * 0.25, 0), [head * 0.8, head * 0.25, head * 0.8], iron, rnd, { yaw, under: true, rough: 0.35 });
      bulb(heaps, at(0, h - head * 0.58, 0), head * 0.24, 1.2 + h, 3); pool(heaps, place, to([right, front]), 1 + 0.8 * h, 0.45);
    }
  },
  /** Lanterns on a wall, a bulb under a hood: each so many metres over the foot of the piece. The light on that wall is a lamp of its model: build/styles.ts. */
  sconces({ spots = [] }, heaps, { hung, yaw, rnd }) { for (const [right, front, up] of spots) { bulb(heaps, hung(right, up, front), 0.13, 1.3, 3); block(heaps.low, hung(right, up + 0.13, front - 0.08), [0.13, 0.05, 0.3], '#1c1712', rnd, { yaw }); } },
  /** The light that falls out of a door, `size` metres far: the further, the fainter. */
  spill({ size = 2 }, heaps, place) { pool(heaps, place, place.to([0, 0]), size * place.grow, Math.min(0.42, 1.2 / size)); },
  /** What a lamp throws back on still water, a long shimmering streak towards the eye: over each spot, how high the lamp hangs above the water. `rows`: how many thinner ones each breaks into, no two alike, on water that moves. See `glow` in scene/materials.ts. */
  gleam({ spots = [], size = 0.5, rows = 0 }, heaps, { on, rnd }) {
    for (const [right, front, high] of spots) {
      const foot = on(right, front); if (!rows) shine(heaps, [foot, foot, foot, foot], '#ff9a3a', size, AROUND, AROUND.map(([a, b]) => [a * 0.3, b]), high);
      for (let k = 0; k < rows; k++) { const at = foot.clone().add(new Vector3((rnd() - 0.5) * 0.7, 0, (rnd() - 0.5) * 0.7)), [wide, long] = [lerp(0.07, 0.26, rnd() ** 2), lerp(0.45, 1.5, rnd())]; shine(heaps, [at, at, at, at], rnd() < 0.4 ? '#ffb45a' : '#ff9a3a', size * lerp(0.5, 1.4, rnd()), AROUND, AROUND.map(([a, b]) => [a * wide, b * long]), high * lerp(0.8, 1.25, rnd())); }
    }
  },
  /** The same on small waves, seen from above: `rows` short dashes across the way to the eye, no two as long, as wide or as bright, the denser the nearer to the foot of the lamp. */
  glints({ spots = [], size = 0.5, rows = 16 }, heaps, { on, rnd }) {
    for (const [right, front, high] of spots) for (let k = 0; k < rows; k++) {
      const t = (k + rnd()) / rows, at = on(right, front).add(new Vector3((rnd() - 0.5) * 1.1, 0, (rnd() - 0.5) * 1.1)), [wide, long] = [lerp(0.1, 0.42, rnd() ** 1.5), lerp(0.018, 0.045, rnd())];
      shine(heaps, [at, at, at, at], rnd() < 0.35 ? '#ffc070' : '#ff9a3a', size * lerp(0.5, 1.3, rnd()) * lerp(1.1, 0.5, t), AROUND, AROUND.map(([a, b]) => [a * wide, b * long]), high * lerp(0.08, 2.6, t ** 1.4));
    }
  },
  /** The same broken into many short glints, one behind the other, narrower towards the ends: over each spot, how high the lamp hangs above the water. */
  shimmer({ spots = [], size = 0.5 }, heaps, { on, rnd }) {
    for (const [right, front, high] of spots) for (let k = 0, n = 30; k < n; k++) { const t = (k + rnd()) / n, foot = on(right + (rnd() - 0.5) * 0.5, front), wide = lerp(0.15, 0.7, rnd()) * (1 - Math.abs(2 * t - 0.9) * 0.6); shine(heaps, [foot, foot, foot, foot], '#ffbe5c', size * lerp(0.35, 1.2, rnd()), AROUND, AROUND.map(([a, b]) => [a * wide, b * lerp(0.022, 0.05, t)]), high * lerp(0.15, 1.9, t)); }
  },
  /** The moon on the water, along its line: `rows` pale dashes across the way to the eye, that spread over about `size` metres in the middle (glitter path). */
  moonpath({ line = [], size = 8, rows = 60 }, heaps, { on, rnd }) {
    const [[right, front], [far, deep]] = line;
    for (let k = 0; k < rows; k++) {
      const t = (k + rnd()) / rows, swell = Math.sin(Math.PI * t), at = on(lerp(right, far, t) + (rnd() + rnd() - 1) * size * lerp(0.35, 0.6, swell), lerp(front, deep, t)), [wide, long] = [size * lerp(0.008, 0.045, rnd() ** 1.5), lerp(0.03, 0.09, rnd())];
      shine(heaps, [at, at, at, at], rnd() < 0.4 ? '#dfeaff' : '#8fb4f0', lerp(0.25, 0.9, rnd()) * lerp(0.4, 1, swell), AROUND, AROUND.map(([a, b]) => [a * wide, b * long]), 0.01); // flat on the water, where it is
    }
  },
  /** Bulbs on a wire, each so many metres over the foot of the piece. */
  bulbs({ spots = [], size = 0.05 }, heaps, { hung }) { for (const [right, front, up] of spots) bulb(heaps, hung(right, up, front), size, size * 18); },
};
/** What is draped on the relief as it is: when it stands against a piece, its line and its light grow with that piece, not how wide a path is nor how tall a plant. All else grows whole. */
const FLAT = /^(yard|court|slabs|alley|path|ruts|shade|lamp|spill)$|Field$/;
/** The ground of a field, then what grows along its rows, every `step()` metres. */
function field(item: Item, heaps: Heaps, place: Place, soil: string, gap: number, step: () => number, plant: (x: number, z: number) => void): void {
  const outline = lineOf(item, place), a = place.yaw - (item.rows ?? 0) * Math.PI / 180, [ux, uz] = [Math.sin(a), Math.cos(a)], sides = outline.map(([x, z]) => z * ux - x * uz);
  lay(place.ground, pen(heaps.earth, soil, 0), outline, 0.5);
  for (let v = Math.min(...sides) + gap * 0.6; v < Math.max(...sides); v += gap) for (const [from, to] of spans([outline], [ux, uz], v)) for (let u = from + 0.4; u < to - 0.3; u += step()) { const off = v + (place.rnd() - 0.5) * 0.14; plant(u * ux - off * uz, u * uz + off * ux); }
}

/** All that dresses a village, at most one mesh of each sort: `flow` holds the normal and the light of the lamps, and in `glow` how far a corner is from the middle of its bulb. `soil`: its own ground, when its land has levels, and its boulders. `pieces`: its buildings, in the order of decor.json. */
export function dress(decor: Decor, ground: Ground, pieces: Placed[]): Dress {
  const { size, land } = decor;
  if (!size || !land) return dressed(decor, ground, pieces);
  // Drawn at the size of its plan, in the middle of a flat tile of its own: the edge of the real one cuts nothing. Then grown whole, and put in its place.
  const M = SIDE / 2, [x0, z0] = localAt(decor, ground, [0, 0]), y0 = zeroOf(decor, () => 0), back = (x: number, z: number): P => [(x - x0) / size + M, (z - z0) / size - M], grown = (x: number, y: number, z: number): Triple => [x0 + (x - M) * size, y0 + y * size, z0 + (z + M) * size];
  const { meshes, crowns } = dressed({ ...decor, x: M, y: M, land: { ...land, z: 0 } }, new Ground(new Grid(0, 0, SIDE, 2, new Float32Array(4))), pieces.map(piece => { const [x, z] = back(piece.x, piece.z); return { ...piece, x, y: (piece.y - y0) / size, z, scale: piece.scale / size, sides: piece.sides.map(v => v / size) as Triple, top: (piece.top - y0) / size, foot: piece.foot.map(([a, b]) => back(a, b)) }; }));
  for (const [name, mesh] of Object.entries(meshes)) {
    const { position: p, flow, sphere: [x, y, z, radius] } = mesh;
    for (let i = 0; i < p.length; i += 3) p.set(grown(p[i], p[i + 1], p[i + 2]), i);
    if (name === 'glow') for (let i = 0; i < flow!.length; i++) flow![i] *= size; // the halos
    mesh.sphere = [...grown(x, y, z), radius * size]; mesh.box = mesh.box.map(v => v * size) as Triple;
  }
  return { meshes, crowns: crowns.map(({ foot, top }) => ({ foot: foot.map(([a, b]) => { const [x, , z] = grown(a, 0, b); return [x, z]; }), top: y0 + top * size })) };
}
type Dress = { meshes: Partial<Record<'earth' | 'solid' | 'wood' | 'low' | 'fine' | 'glow' | 'soil', MeshData>>; crowns: Heaps['crowns'] };
function dressed(decor: Decor, ground: Ground, pieces: Placed[]): Dress {
  const { palette, pieces: cards, few } = STYLES[decor.style];
  const sheets = { earth: new Sheet('sheet', SIDE), solid: new Sheet('sheet', SIDE), wood: new Sheet('sheet', SIDE), low: new Sheet('sheet', SIDE), fine: new Sheet('sheet', SIDE), glow: new Sheet('sheet', SIDE), soil: new Sheet('ground', SIDE) }, [x0, z0] = localAt(decor, ground, [0, 0]);
  const heaps: Heaps = { ...sheets, solid: sheets.solid.at(x0, z0), wood: sheets.wood.at(x0, z0), low: sheets.low.at(x0, z0), fine: (few ? sheets.low : sheets.fine).at(x0, z0), soil: sheets.soil.at(x0, z0), lamps: [], crowns: [] };
  const items = decor.dressing.map(item => {
    const { kind, at: [right, front] = [0, 0], turn = 0, on } = item, piece = on === undefined ? null : pieces[on], flat = FLAT.test(kind), grow = piece?.scale ?? 1, sides = piece?.sides ?? [1, 1, 1], a = turn * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    if (!Object.hasOwn(KINDS, kind)) throw new Error(`no shape for « ${kind} »`);
    const to = ([u, v]: Spot | High): P => {
      const r = (right + u * c + v * s) * sides[0] / grow, f = (front - u * s + v * c) * sides[2] / grow;
      if (!piece) return localAt(decor, ground, [r, f]);
      const [pc, ps] = [Math.cos, Math.sin].map(way => way(piece.yaw) * (flat ? grow : 1)); return [piece.x + r * pc + f * ps, piece.z + f * pc - r * ps];
    };
    return { item, piece, to, yaw: piece ? piece.yaw + a : yawAt(decor, turn), grow, times: flat ? 1 : grow };
  });
  const bare = items.filter(({ item }) => /^yard|^court|^alley|^path|^terrace|Field$/.test(item.kind)).map(({ item: { kind, line = [], size = 2.5 }, to }) => {
    const way = line.map(to), edge = kind === 'yard' ? smooth(way, true) : way, up = kind === 'terrace' ? size : LIFT;
    return { up, under: kind === 'path' || kind === 'alley' ? (p: P) => nearest(p, way).far < size / 2 : ([x, z]: P) => spans([edge], [1, 0], z).some(([a, b]) => x > a && x < b) };
  });
  soil(ground, sheets.soil, palette.verge, palette.sheer, decor.land?.moor && moorOf(palette));
  const laid = (x: number, z: number) => bare.reduce((most, { up, under }) => (up > most && under([x, z]) ? up : most), 0);
  const drawn = [...new Set([heaps.solid, heaps.low, sheets.glow.at(x0, z0), heaps.fine, heaps.wood, heaps.soil])]; // once each: `few` makes one of two
  items.forEach(({ item, piece, to, yaw, grow, times }, n) => {
    // What says how high it is leaves the ground: only the earth laid there still raises it, not a terrace.
    const { up = 0, line = [] } = item, says = item.up !== undefined || line.some(spot => spot.length > 2), way = line.map(spot => [...to(spot), spot[2] ?? up]);
    const own = says ? ground.like({ height: (x, z) => zeroOf(decor, () => ground.height(x, z)) + (way.length > 1 ? nearest([x, z], way).up : up) }) : ground, height = (x: number, z: number) => own.height(x, z) + (says ? Math.min(LIFT, laid(x, z)) : laid(x, z));
    // What grows whole is drawn as large as its model, over a ground brought to that size, then grown `times` around the foot of its piece.
    const { x: px, y: py, z: pz } = piece ?? { x: 0, y: 0, z: 0 }, grown = (v: number, from: number, by = times) => v + (v - from) * (by - 1); // exactly v by 1
    const under = (x: number, z: number) => grown(height(grown(x, px), grown(z, pz)), py, 1 / times), over = (up: number, [x, z]: P, foot = under(x, z)) => new Vector3(x, foot + up, z);
    const before = drawn.map(({ position }) => position.length), [lamps, crowns] = [heaps.lamps.length, heaps.crowns.length];
    KINDS[item.kind](item, heaps, { to, on: (u, v, up = 0) => over(up, to([u, v])), hung: (u, up, v) => over(up * (piece ? piece.sides[1] / grow : 1), to([u, v]), piece?.y), yaw, ground: own, height: under, rnd: mulberry32(n * 7919 + 1), palette, grow });
    if (times === 1) return;
    drawn.forEach(({ position: p }, k) => { for (let i = before[k]; i < p.length; i += 3) { p[i] = grown(p[i], px); p[i + 1] = grown(p[i + 1], py); p[i + 2] = grown(p[i + 2], pz); } });
    for (let i = before[2] / 3 * 4, { flow } = drawn[2]; i < flow.length; i++) flow[i] *= times; // the halos
    for (const lamp of heaps.lamps.slice(lamps)) { const [x, y, z, reach] = lamp; lamp.splice(0, 4, grown(x, px), grown(y, py), grown(z, pz), reach * times); }
    for (const crown of heaps.crowns.slice(crowns)) { crown.foot = crown.foot.map(([x, z]) => [grown(x, px), grown(z, pz)]); crown.top = grown(crown.top, py); }
  });
  // No earth holds on the cliffs of a village: it thins out where the ground falls within half a metre.
  if (ground.grid.finer) {
    for (const heap of sheets.earth.heaps.values()) {
      const { position: p, uv } = heap;
      for (let i = 0; i < p.length; i += 3) {
        if (uv[i / 3 * 2 + 1] < 0) continue; // the foam, that lies on the water
        const [x, z] = [p[i], p[i + 2]];
        if (p[i + 1] > ground.height(x, z) + 0.5) continue; // the top of a terrace
        const fall = Math.hypot(ground.height(x + 0.5, z) - ground.height(x - 0.5, z), ground.height(x, z + 0.5) - ground.height(x, z - 0.5));
        uv[i / 3 * 2] *= 1 - smoothstep(0.15, 0.5, fall);
      }
      keep(heap, corner => uv[2 * corner] > 0.06);
    }
    for (const heap of sheets.soil.heaps.values()) { const { position: p, uv } = heap; keep(heap, corner => uv[2 * corner] >= 0 || p[3 * corner] < 0 || p[3 * corner + 2] > 0 || p[3 * corner + 1] > ground.height(p[3 * corner], p[3 * corner + 2]) - 0.05); } // what a boulder has inside the cliff
  }
  for (const { name, x, y, z, yaw, scale, sides: [wide, high, deep] } of pieces) { const c = Math.cos(yaw), s = Math.sin(yaw); for (const [a, up, b, reach] of cards[name].lamps) heaps.lamps.push([x + a * wide * c + b * deep * s, y + up * high, z + b * deep * c - a * wide * s, reach * scale * 1.6]); }
  for (const heap of new Set([heaps.solid, heaps.wood, heaps.low, heaps.fine, heaps.soil])) bake(heap, heaps.lamps);
  return { meshes: Object.fromEntries(Object.entries(sheets).filter(([, sheet]) => sheet.triangles).map(([name, sheet]) => [name, sheet.meshes()[0]])), crowns: heaps.crowns };
}
/** Leaves out the triangles without a single corner to be seen. */
function keep(heap: Heap, seen: (corner: number) => boolean): void {
  const n = heap.position.length / 9, shown = Array.from({ length: n }, (_, t) => [0, 1, 2].some(k => seen(3 * t + k)));
  for (const name of ['position', 'color', 'uv', 'flow'] as const) { const size = heap[name].length / n; heap[name] = heap[name].filter((_, i) => shown[Math.floor(i / size)]); }
}
/** Light baking: how much of the lamps each corner gets, by its distance and by the way it faces. */
function bake({ position: p, flow }: Heap, lamps: Lamp[]): void {
  for (let i = 0, k = 0; i < p.length; i += 3, k += 4) for (const [x, y, z, reach] of lamps) {
    const dx = x - p[i], dy = y - p[i + 1], dz = z - p[i + 2], far = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (far < reach) flow[k + 3] += (1 - far / reach) ** 2 * clamp((flow[k] * dx + flow[k + 1] * dy + flow[k + 2] * dz) / Math.max(far, 0.05) + 0.6, 0, 1);
  }
}
