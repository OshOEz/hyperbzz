// The trees of the look « Texture »: limbs, and lobes of foliage cards around them (alpha masking, normal transfer), in the place of the balls of build/trees.ts, which Poly keeps.
// Each shape weighs no more triangles than the one it stands for: the budget counts those of Poly.
import { BufferAttribute, BufferGeometry, Color, Vector3 } from 'three';
import { clamp, lerp, mulberry32 } from './ground.ts';
import { FULL, boughs, card, core, rod, type Heap, type Rnd } from './shapes.ts';
import { COLOURS, treeShapes } from './trees.ts';

type Shapes = ReturnType<typeof treeShapes>;
type Colours = [low: string, high: string];
const BARK = '#6f6152', SWAY = 1; // over 0 in a heap: a leaf, or what stands for leaves

/** The heap as a shape 1 m tall. `crown`: the way a leaf is lit from, or 0 for wood, as in `paint` of build/trees.ts. What has no surface is left out: the tip of a stick. */
function shapeOf({ position: p, color, uv, flow }: Heap): BufferGeometry {
  const kept: number[] = [], at = (k: number) => new Vector3().fromArray(p, k * 3), tall = p.reduce((most, v, i) => (i % 3 === 1 ? Math.max(most, v) : most), 0);
  for (let k = 0; k < p.length / 3; k += 3) if (at(k + 1).sub(at(k)).cross(at(k + 2).sub(at(k))).length() > 1e-9) kept.push(k, k + 1, k + 2);
  const take = (size: number, of: (k: number) => number[]) => new BufferAttribute(Float32Array.from(kept.flatMap(of)), size);
  return new BufferGeometry().setAttribute('position', take(3, k => at(k).divideScalar(tall).toArray())).setAttribute('uv', take(2, k => uv.slice(k * 2, k * 2 + 2)))
    .setAttribute('crown', take(4, k => [...flow.slice(k * 3 + k, k * 3 + k + 3).map(v => (color[k * 4 + 3] ? v : 0)), 1]))
    .setAttribute('color', new BufferAttribute(Uint8Array.from(kept.flatMap(k => [...color.slice(k * 4, k * 4 + 3), 255])), 4, true));
}
const made = (grow: (heap: Heap) => void): BufferGeometry => { const heap: Heap = { cell: { x: 0, z: 0, half: 0, top: 0 }, position: [], color: [], uv: [], flow: [] }; grow(heap); return shapeOf(heap); };
const lit = (middle: Vector3) => (p: Vector3) => p.clone().sub(middle).normalize().add(new Vector3(0, 0.3, 0)).normalize();

type Lobe = { at: Vector3; r: number };
type Leafy = {
  colours: Colours; seed: number;
  fork: number; // how high the trunk parts
  heart: number; wide: number; // the middle of the crown, and how far its lobes stand from the trunk
  lobes: number; r: [number, number]; flat: number; // how large each one is, and its height for a width of 1
  rise: [number, number]; // how high the lobes stand, from the heart
  middle: number; cards: number; size: number; // cards around the heart, those of each lobe, and how wide they are
  filled: boolean; // a dark core hides what is behind the crown
};
/** A broad-leaved tree or a pine, from near then from afar: the same lobes, so that one takes the place of the other without a jump of its outline. */
function leafy(o: Leafy): [BufferGeometry, BufferGeometry] {
  const grow = (near: boolean) => made(heap => {
    const rnd = mulberry32(o.seed), turn = rnd() * 7, fork = new Vector3((rnd() - 0.5) * 0.06, o.fork, (rnd() - 0.5) * 0.06), heart = new Vector3(0, o.heart, 0), round = lit(heart.clone().setY(o.heart - 0.08));
    const lobes: Lobe[] = Array.from({ length: o.lobes }, (_, i) => { // the golden angle: no two lobes of one height side by side
      const a = turn + i * 2.4 + (rnd() - 0.5) * 0.7, t = (i + rnd() * 0.8) / o.lobes, out = o.wide * lerp(0.75, 1.15, rnd()) * lerp(1, 0.55, t * t);
      return { at: new Vector3(Math.cos(a) * out, o.heart + lerp(...o.rise, t), Math.sin(a) * out), r: lerp(...o.r, rnd()) };
    });
    if (!near) {
      rod(heap, new Vector3(0, -0.05, 0), heart, 0.036, 0, 3, BARK, { shade: 0.8 });
      for (const { at, r } of lobes.slice(0, 10)) bough(heap, at.clone().lerp(heart, 0.12), r * 3.1, r * 2.9 * lerp(o.flat, 1, 0.35), o.colours, heart, o.rise, rnd, round);
      for (let k = Math.min(10, lobes.length); k < 10; k++) { const a = turn + k * 2.4, r = lerp(...o.r, 0.8); bough(heap, heart.clone().add(new Vector3(Math.cos(a) * o.wide * 0.3, lerp(...o.rise, (k - lobes.length + 0.5) / (10 - lobes.length)) * 0.8, Math.sin(a) * o.wide * 0.3)), r * 3, r * 2.9 * lerp(o.flat, 1, 0.35), o.colours, heart, o.rise, rnd, round); }
      return;
    }
    rod(heap, new Vector3(0, -0.05, 0), fork, 0.042, 0.03, 4, BARK, { shade: 0.85 });
    for (const { at } of lobes.slice(0, LIMBS)) rod(heap, fork, at.clone().lerp(heart, 0.1), 0.02, 0.008, 3, BARK, { shade: 0.75 });
    if (o.filled) core(heap, heart, new Vector3(o.wide * 0.95, (o.rise[1] - o.rise[0]) * 0.42, o.wide * 0.95), new Color(o.colours[0]), SWAY);
    if (o.middle) boughs(heap, heart, new Vector3(o.wide, (o.rise[1] - o.rise[0]) * 0.6, o.wide), o.middle, o.size * 1.15, o.colours, rnd, SWAY, round);
    for (const { at, r } of lobes) boughs(heap, at, new Vector3(r, r * o.flat, r), o.cards, o.size, o.colours, rnd, SWAY, round);
  });
  return [grow(true), grow(false)];
}
const LIMBS = 4;
/** One lobe as one upright card, `wide` and `tall`, turned at random: lighter as it stands higher. */
function bough(heap: Heap, middle: Vector3, wide: number, tall: number, [low, high]: Colours, heart: Vector3, [from, to]: [number, number], rnd: Rnd, round: (p: Vector3) => Vector3): void {
  const a = rnd() * Math.PI, t = clamp((middle.y - heart.y - from) / (to - from), 0, 1);
  card(heap, middle.clone().setY(middle.y - tall / 2), new Vector3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(wide), new Vector3(0, tall, 0), new Color(low).lerp(new Color(high), clamp(t + (rnd() - 0.5) * 0.3, 0, 1)), rnd, { sprig: 'bough', low: lerp(0.75, 0.95, t), high: lerp(0.85, 1, t), sway: [SWAY, SWAY], round });
}

/** Firs: boughs that droop around cones, in whorls of so many. From afar the cones are nearly as wide as the boughs: these alone would melt into a pole. */
const firOf = (whorls: number[], cones: [foot: number, top: number, r: number][], sides: number) => made(heap => {
  const rnd = mulberry32(5), colours = COLOURS.fir, round = (p: Vector3) => new Vector3(p.x, 0, p.z).normalize().add(new Vector3(0, 0.5, 0)).normalize(), tint = (t: number) => new Color(colours[0]).lerp(new Color(colours[1]), clamp(t, 0, 1));
  rod(heap, new Vector3(0, -0.05, 0), new Vector3(0, 0.2, 0), 0.03, 0, 3, BARK, { shade: 0.8 });
  for (const [foot, top, r] of cones) rod(heap, new Vector3(0, foot, 0), new Vector3(0, top, 0), r, 0, sides, tint(foot * 0.6 + 0.1), { shade: 0.9, sway: [SWAY, SWAY] });
  whorls.forEach((count, w) => {
    const t = w / whorls.length, reach = 0.33 * (1 - t) ** 0.85 + 0.03;
    for (let i = 0; i < count; i++) {
      const a = w * 0.9 + (i + (rnd() - 0.5) * 0.5) / count * 2 * Math.PI, out = new Vector3(Math.cos(a), 0, Math.sin(a)), long = reach * lerp(0.85, 1.15, rnd()), lean = lerp(0.6, 0.2, t) + (rnd() - 0.5) * 0.3, up = out.clone().multiplyScalar(Math.cos(lean)).setY(-Math.sin(lean)), side = new Vector3(-out.z, 0, out.x), roll = (rnd() - 0.5) * 0.9;
      card(heap, out.clone().multiplyScalar(0.02).setY(lerp(0.2, 0.9, t) + 0.05 * rnd()), side.multiplyScalar(Math.cos(roll)).addScaledVector(up.clone().cross(side), Math.sin(roll)).multiplyScalar(Math.max(long * (count < 5 ? 1.5 : 1.05), 0.12)), up.multiplyScalar(long), tint(rnd() * 0.6 + t * 0.4), rnd, { sprig: 'needle', low: 0.6, high: 1.15, sway: [SWAY, SWAY], round });
    }
  });
  if (cones.length < 2) for (const a of [0.4, 1.97]) card(heap, new Vector3(0, 0.5, 0), new Vector3(Math.cos(a), 0, Math.sin(a)).multiplyScalar(0.26), new Vector3(0, 0.52, 0), tint(0.6), rnd, { sprig: 'needle', tip: 0.6, low: 0.8, high: 1.1, sway: [SWAY, SWAY], round });
});
const shrub = () => made(heap => { const heart = new Vector3(0, 0.38, 0); boughs(heap, heart, new Vector3(0.62, 0.42, 0.62), 10, 0.72, COLOURS.shrub, mulberry32(4), SWAY, lit(heart.clone().setY(0.1))); });

/** The same record as `treeShapes`, for the material of Texture, which reads `uv`: where a corner is in the picture of the sprigs (scene/foliage.ts), or a white place of it. */
export function leafyShapes(): Shapes {
  const [shade] = treeShapes().shade;
  return {
    broadleaf: leafy({ colours: COLOURS.broadleaf, seed: 3, fork: 0.34, heart: 0.62, wide: 0.24, lobes: 7, r: [0.13, 0.2], flat: 0.85, rise: [-0.2, 0.27], middle: 15, cards: 6, size: 0.27, filled: true }),
    broadleafWide: leafy({ colours: COLOURS.broadleafWide, seed: 8, fork: 0.28, heart: 0.58, wide: 0.31, lobes: 9, r: [0.13, 0.2], flat: 0.75, rise: [-0.2, 0.26], middle: 18, cards: 6, size: 0.26, filled: true }),
    fruit: leafy({ colours: COLOURS.fruit, seed: 21, fork: 0.24, heart: 0.58, wide: 0.26, lobes: 6, r: [0.12, 0.19], flat: 0.9, rise: [-0.14, 0.26], middle: 4, cards: 8, size: 0.25, filled: false }),
    conifer: leafy({ colours: COLOURS.conifer, seed: 13, fork: 0.52, heart: 0.74, wide: 0.24, lobes: 7, r: [0.13, 0.21], flat: 0.4, rise: [-0.2, 0.2], middle: 0, cards: 11, size: 0.19, filled: false }),
    fir: [firOf([8, 7, 6, 5, 4, 3], [[0.07, 0.98, 0.17]], 4), firOf([3, 2], [[0.07, 0.72, 0.25], [0.36, 1, 0.17]], 5)], shrub: [shrub(), shrub()],
    shade: [shade.setAttribute('uv', new BufferAttribute(new Float32Array(shade.getAttribute('position').count * 2).fill(FULL), 2))],
  };
}
