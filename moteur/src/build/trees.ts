// Trees: their shapes, where they stand, and the canopy that stands for them far away.
import { BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, IcosahedronGeometry, Quaternion, SphereGeometry, Vector3 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Cover, SIDE, along, area, cellAt, clamp, hash, lengthOf, lerp, mulberry32, put, spans, boundsOf, type Cell, type Ground, type Local, type Sheet } from './ground.ts';
import { crowdAt, nearArrival } from './decor.ts';
import { INSTANCE_CELL, type InstanceData, type Shape } from './crops.ts';

type Tree = Exclude<Shape, 'row' | 'shade'>;
export const COLOURS: Record<Tree, [low: string, high: string]> = {
  broadleaf: ['#2f6a35', '#8fc04c'], broadleafWide: ['#28603a', '#7fb552'], fruit: ['#5f8450', '#b3c67a'], conifer: ['#1f4f3a', '#5a9150'], fir: ['#1c3f2e', '#64904a'], shrub: ['#35682f', '#7fae4c'],
};
/**
 * What the season does to a plant, one number that goes with its colour, near and far: 0 for an evergreen, which never changes; from 0.2 to 0.8
 * for what turns, from yellow to russet by `luck`, then loses its leaves; 1 for all the rest, where only the grass pales.
 */
const habitOf = (shape: Tree, luck: number) => (shape === 'conifer' || shape === 'fir' ? 0 : lerp(0.2, 0.8, luck));
const luckAt = (x: number, z: number) => hash(Math.round(x * 4), Math.round(z * 4)); // the same for a tree and for the facets that stand for it far away

type Wood = { floor: string; mix: Tree[] };
const LEAFY: Tree[] = ['broadleaf'], FIRS: Tree[] = ['fir'];
export const FIR_WOOD = 'Sapinière'; // not of BD TOPO: a village with `conifers` gives it to the woods around
const WOODS: Record<string, Wood> = { // by the nature BD TOPO gives
  'Verger': { floor: '#c2b06c', mix: ['fruit'] },
  'Forêt fermée mixte': { floor: '#5f8240', mix: ['broadleaf', 'conifer'] },
  'Forêt fermée de conifères': { floor: '#5f8240', mix: ['conifer'] },
  [FIR_WOOD]: { floor: '#5f8240', mix: FIRS },
  'Lande ligneuse': { floor: '#8f9c4e', mix: LEAFY },
  'Forêt ouverte': { floor: '#7f9a4c', mix: LEAFY },
};
const woodOf = (kind: string): Wood => WOODS[kind] ?? { floor: '#5f8240', mix: LEAFY };
export const woodFloor = (kind: string) => new Color(woodOf(kind).floor);

/* ---------- shapes, 1 m tall ---------- */
const lightness = ({ r, g, b }: Color) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
/** Paints facet by facet. `crown`, which Texture alone reads: where a corner is from the middle of its blob of leaves, whose radius is 1, or 0 for wood; then what makes the paint of its facet a gradient without steps. */
function paint(geometry: BufferGeometry, colour: (y: number, luck: number) => Color, vary: number, seed: number): BufferGeometry {
  const g = geometry.index ? geometry.toNonIndexed() : geometry, rnd = mulberry32(seed), p = g.getAttribute('position'), out = new Uint8Array(p.count * 4), leaves = g.getAttribute('crown'), crown = leaves ?? new BufferAttribute(Float32Array.from({ length: p.count * 4 }, (_, i) => Number(i % 4 === 3)), 4);
  for (const name of Object.keys(g.attributes)) if (name !== 'position') g.deleteAttribute(name);
  for (let i = 0; i < p.count; i += 3) {
    const c = colour((p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, rnd()).multiplyScalar(1 + (rnd() - 0.5) * 2 * vary);
    for (let k = i; k < i + 3; k++) { out.set([c.r, c.g, c.b, 1].map(v => Math.min(255, v * 255)), k * 4); if (leaves) crown.setW(k, lightness(colour(p.getY(k), 0.5)) / lightness(c)); }
  }
  return g.setAttribute('color', new BufferAttribute(out, 4, true)).setAttribute('crown', crown);
}
type Triple = [number, number, number];
function blob(r: number, detail: number, jitter: number, seed: number, at: Triple, squash: Triple, g: BufferGeometry = new IcosahedronGeometry(1, detail)): BufferGeometry {
  const p = g.getAttribute('position'), crown = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) { // the shift is hashed from the direction, so shared corners stay joined
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = r * (1 + (hash(Math.round(x * 50) * 512 + Math.round(y * 50), Math.round(z * 50) + seed * 512) - 0.5) * 2 * jitter);
    p.setXYZ(i, x * k * squash[0] + at[0], y * k * squash[1] + at[1], z * k * squash[2] + at[2]);
    crown.set([x, y, z, 0].map(v => v * k / r), i * 4);
  }
  return g.setAttribute('crown', new BufferAttribute(crown, 4));
}
function stick(a: Vector3, b: Vector3, ra: number, rb: number, sides: number): BufferGeometry {
  const d = b.clone().sub(a), g = new CylinderGeometry(rb, ra, d.length(), sides, 1, true);
  return g.applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.clone().normalize())).translate(a.x + d.x / 2, a.y + d.y / 2, a.z + d.z / 2);
}
const bark = () => new Color('#7a5a42');
const shaded = ([low, high]: [string, string], from: number, to: number) => (y: number, luck: number) =>
  new Color(low).lerp(new Color(high), clamp((y - from) / (to - from) + (luck - 0.5) * 0.25, 0, 1));
const merge = (parts: BufferGeometry[]) => mergeGeometries(parts);
/** What a blob surely fills: an ellipsoid inside its facets. `detail` and `jitter`: those of the blob. */
type Core = { at: Triple; squash: Triple; r: number };
const coreOf = (r: number, detail: number, jitter: number, at: Triple, squash: Triple): Core => ({ at, squash, r: r * (1 - jitter) * (detail ? 0.9 : 0.79) });
/** The same without the triangles that lie inside a blob: nobody sees them (hidden surface removal). */
function hollow(g: BufferGeometry, cores: Core[]): BufferGeometry {
  const p = g.getAttribute('position'), color = g.getAttribute('color'), crown = g.getAttribute('crown'), kept: number[] = [];
  for (let i = 0; i < p.count; i += 3) if (!cores.some(({ at, squash, r }) => [i, i + 1, i + 2].every(k => Math.hypot((p.getX(k) - at[0]) / squash[0], (p.getY(k) - at[1]) / squash[1], (p.getZ(k) - at[2]) / squash[2]) < r))) kept.push(i, i + 1, i + 2);
  const take = <T extends Float32Array | Uint8Array>(from: ArrayLike<number>, size: number, to: T): T => { kept.forEach((k, i) => { for (let n = 0; n < size; n++) to[i * size + n] = from[k * size + n]; }); return to; };
  return new BufferGeometry().setAttribute('position', new BufferAttribute(take(p.array, 3, new Float32Array(kept.length * 3)), 3)).setAttribute('color', new BufferAttribute(take(color.array, 4, new Uint8Array(kept.length * 4)), 4, true)).setAttribute('crown', new BufferAttribute(take(crown.array, 4, new Float32Array(kept.length * 4)), 4));
}

/** Fractal tree: recursive branching, one blob of leaves per last twig. */
function fractalTree(o: {
  colours: [string, string]; depth: number; kids: number; spread: number; length: number; leaf: number; squash: Triple;
  crown?: { r: number; y: number }; seed: number;
}): BufferGeometry {
  const rnd = mulberry32(o.seed), wood: BufferGeometry[] = [], leaves: BufferGeometry[] = [], cores: Core[] = [], leaf = (r: number, detail: number, jitter: number, seed: number, at: Triple) => { leaves.push(blob(r, detail, jitter, seed, at, o.squash)); cores.push(coreOf(r, detail, jitter, at, o.squash)); };
  const grow = (base: Vector3, way: Vector3, length: number, r: number, depth: number) => {
    const tip = base.clone().addScaledVector(way, length);
    wood.push(stick(base, tip, r, r * 0.6, 4));
    if (depth === 0) { leaf(o.leaf * lerp(0.85, 1.15, rnd()), 0, 0.16, o.seed + leaves.length, [tip.x, tip.y, tip.z]); return; }
    const turn = rnd() * 6.28;
    for (let i = 0; i < o.kids; i++) {
      const a = turn + (i / o.kids) * 6.283 + (rnd() - 0.5) * 0.5, s = o.spread * lerp(0.8, 1.2, rnd());
      grow(tip, way.clone().add(new Vector3(Math.cos(a) * s, 0.12, Math.sin(a) * s)).normalize(), length * lerp(0.62, 0.8, rnd()), r * 0.62, depth - 1);
    }
  };
  grow(new Vector3(0, -0.05, 0), new Vector3(0, 1, 0), o.length, 0.045, o.depth);
  if (o.crown) leaf(o.crown.r, 1, 0.13, o.seed + 40, [0, o.crown.y, 0]);
  const crown = merge(leaves);
  crown.computeBoundingBox();
  const { min, max } = crown.boundingBox!;
  return hollow(merge([paint(merge(wood), bark, 0.12, o.seed), paint(crown, shaded(o.colours, min.y, max.y), 0.1, o.seed)]), cores).scale(1 / max.y, 1 / max.y, 1 / max.y);
}
const spike = (y: number) => new ConeGeometry(0.036, y + 0.05, 3, 1, true).translate(0, y / 2 - 0.025, 0); // a trunk in three triangles: its thin end is in the crown
const farTree = (tree: Tree, y: number, r: number, squash: Triple, seed: number) => merge([
  paint(spike(y), bark, 0.12, 1),
  paint(blob(r, 0, 0.12, seed, [0, y, 0], squash), shaded(COLOURS[tree], y - r * 0.8, y + r * 0.8), 0.1, seed),
]);

/** Firs: closed cones one above the other, each cut as a ball of leaves is, so that the edge of its boughs is ragged. */
const firTree = (tiers: number, sides: number) => merge([paint(spike(0.3), bark, 0.12, 1), paint(merge(Array.from({ length: tiers }, (_, i) => {
  const t = tiers > 1 ? i / (tiers - 1) : 0, foot = lerp(0.08, tiers > 2 ? 0.72 : 0.4, t), r = lerp(0.29, tiers > 2 ? 0.1 : 0.19, t), // two cones alone overlap by a third: apart, the upper one would float over the lower one
    tall = i === tiers - 1 ? 1 - foot : lerp(1.7, 1.45, t) * 0.6 / tiers, g = new ConeGeometry(1, 1, sides, 1).rotateY(i * 2.4), p = g.getAttribute('position'), crown = new Float32Array(p.count * 4);
  for (let k = 0; k < p.count; k++) {
    const x = p.getX(k), z = p.getZ(k), out = Math.hypot(x, z) > 0.5, up = p.getY(k) > 0, far = out ? 1 + (hash(Math.round(x * 50) * 512 + i, Math.round(z * 50)) - 0.5) * 0.3 : 0;
    p.setXYZ(k, x * r * far, foot + (up ? tall : out ? (far - 1) * -0.12 : tall * 0.3), z * r * far); // the longer a bough, the lower it hangs
    crown.set(out ? [x * far, 0, z * far] : [0, up ? 0.8 : -0.8, 0], k * 4);
  }
  return g.setAttribute('crown', new BufferAttribute(crown, 4));
})), shaded(COLOURS.fir, 0.1, 1.1), 0.12, 5)]);

/** What casts the shadow of a tree (shadow proxy): a double pyramid of six sides over a trunk, fifteen triangles in the place of the twenty-three of its far shape. */
const shade = () => merge([
  paint(new ConeGeometry(0.05, 1.12, 3, 1, true).translate(0, 0.06, 0), bark, 0, 1), // it starts under the ground, for a conifer, whose shade is raised
  paint(blob(0.45, 0, 0, 3, [0, 0.62, 0], [1.1, 0.9, 1.1], new SphereGeometry(1, 6, 2)), shaded(COLOURS.broadleaf, 0, 1), 0, 3), // as wide a shadow as the far shape
]);

/** Near shape, then far shape with the same outline (discrete LOD). What only casts has one shape, the plainest. */
export function treeShapes(): Record<Tree, [BufferGeometry, BufferGeometry]> & Record<'shade', [BufferGeometry]> {
  const shrub = () => paint(blob(0.55, 0, 0.2, 2, [0, 0.35, 0], [1.25, 0.9, 1.25]), shaded(COLOURS.shrub, 0.1, 1), 0.12, 4);
  return {
    broadleaf: [
      fractalTree({ depth: 1, kids: 3, spread: 1.1, length: 0.42, leaf: 0.27, squash: [1.1, 0.85, 1.1], colours: COLOURS.broadleaf, crown: { r: 0.4, y: 0.78 }, seed: 3 }),
      farTree('broadleaf', 0.62, 0.42, [1.1, 0.9, 1.1], 3),
    ],
    broadleafWide: [
      fractalTree({ depth: 1, kids: 4, spread: 1.4, length: 0.36, leaf: 0.26, squash: [1.15, 0.8, 1.1], colours: COLOURS.broadleafWide, crown: { r: 0.36, y: 0.7 }, seed: 8 }),
      farTree('broadleafWide', 0.6, 0.43, [1.15, 0.9, 1.1], 8),
    ],
    fruit: [
      fractalTree({ depth: 2, kids: 2, spread: 0.85, length: 0.36, leaf: 0.24, squash: [1, 0.85, 1], colours: COLOURS.fruit, seed: 21 }),
      farTree('fruit', 0.65, 0.38, [1.1, 0.9, 1.1], 21),
    ],
    conifer: [
      fractalTree({ depth: 1, kids: 4, spread: 1, length: 0.55, leaf: 0.22, squash: [1.3, 0.6, 1.3], colours: COLOURS.conifer, crown: { r: 0.3, y: 0.98 }, seed: 13 }),
      farTree('conifer', 0.74, 0.36, [1.15, 0.7, 1.15], 13),
    ],
    fir: [firTree(6, 7), firTree(2, 5)],
    shrub: [shrub(), shrub()],
    shade: [shade()],
  };
}

/** A cloud of seven blobs, about 3 m wide: it lives here with the other faceted shapes. */
export function cloudShape(): BufferGeometry {
  const puffs = [[0, 0, 0, 1], [0.95, -0.12, 0.1, 0.72], [-0.9, -0.1, -0.1, 0.78], [0.35, 0.42, -0.1, 0.7], [-0.35, 0.3, 0.2, 0.66], [1.6, -0.25, 0, 0.45], [-1.55, -0.22, 0.1, 0.5]];
  return hollow(paint(merge(puffs.map(([x, y, z, r], i) => blob(r, 1, 0.09, i, [x, y, z], [1, 0.72, 1]))), y => new Color('#cdd3ee').lerp(new Color('#ffffff'), clamp(y + 0.7, 0, 1)), 0.03, 1), puffs.map(([x, y, z, r]) => coreOf(r, 1, 0.09, [x, y, z], [1, 0.72, 1])));
}

/* ---------- where they stand ---------- */
export type Stand = { shape: Tree; x: number; z: number; height: number; unreal?: boolean };
export const slim = (height: number) => lerp(1, 0.62, clamp((height - 4) / 16, 0, 1)); // tall trees have narrower crowns

const TALLEST = 42, LEAN = 4, RAIL = 3; // metres, measured on five lines (choix de l'agent): above, most are pylons; into the water, a crown still leans from the bank; beside the roadway of a bridge, lamps and railings are still read as trees
const AROUND = [[0, 0], [LEAN, 0], [-LEAN, 0], [0, LEAN], [0, -LEAN], [3, 3], [3, -3], [-3, 3], [-3, -3]];
/** Whether a tree may stand at a place: neither in the water, away from the bank, nor on a bridge. The same as `footing` in fabrique/line.py, to the last square: change both. */
function footing({ basins, roads }: Pick<Local, 'basins' | 'roads'>): (x: number, z: number) => boolean {
  const WATER = 1, BRIDGE = 2, cover = new Cover();
  for (const { rings } of basins) cover.fill(rings, WATER);
  for (const { width, level, line } of roads) if (level > 0) for (let i = 1; i < line.length; i++) {
    const [[a, b], [c, d]] = [line[i - 1], line[i]], long = Math.sqrt((c - a) * (c - a) + (d - b) * (d - b)), k = ((width || 3) / 2 + RAIL) / long, x = (d - b) * k, z = (a - c) * k; // a path has no width: 3 m
    cover.fill([[[a + x, b + z], [c + x, d + z], [c - x, d - z], [a - x, b - z]]], BRIDGE);
  }
  return (x, z) => cover.at(x, z) !== BRIDGE && !AROUND.every(([a, b]) => cover.at(x + a, z + b));
}
/** Which lone trees are real: the LiDAR also reads as trees what stands on the water, on a bridge or on a pylon. The same as `real_trees` in fabrique/line.py, to the last tree. */
export const realTrees = (local: Pick<Local, 'trees' | 'basins' | 'roads'>, holds = footing(local)): boolean[] => local.trees.map(({ x, z, height }) => height <= TALLEST && holds(x, z));

/** Single trees, and trees of the woods and hedges in their real number and median height, at places drawn from `rnd`. The `unreal` ones too, as a wood of the BD TOPO goes over its river: nobody shows them, but they take their random numbers, or a village 400 m away would get other crowns, and other places for its homes. */
export function stands(local: Local, busy: Cover, rnd: () => number): { trees: Stand[]; closed: Stand[] } {
  const { trees, woods, hedges } = local, lone = local.firs ? FIRS : LEAFY, holds = footing(local), real = realTrees(local, holds), out: Stand[] = [], closed: Stand[] = [], pick = (mix: Tree[]) => mix[Math.floor(rnd() * mix.length)];
  trees.forEach((tree, i) => out.push({ shape: pick(lone), ...tree, unreal: !real[i] })); // the species is unknown
  for (const { kind, rings, height, trees: count } of woods) {
    if (!count) continue;
    const { mix } = woodOf(kind), list = isClosed(rings, count) ? closed : out, pitch = Math.sqrt((area(rings[0]) - rings.slice(1).reduce((sum, r) => sum + area(r), 0)) / count);
    // Jittered grid, turned at random: one tree per square of the mean surface a tree has.
    const angle = rnd() * 3.14, [ux, uz] = [Math.cos(angle), Math.sin(angle)], sides = rings[0].map(([x, z]) => z * ux - x * uz), last = Math.max(...sides);
    for (let v = Math.min(...sides) + rnd() * pitch; v < last; v += pitch) for (const [a, b] of spans(rings, [ux, uz], v)) for (let u = a + rnd() * pitch; u < b; u += pitch) {
      const p = u + (rnd() - 0.5) * 0.7 * pitch, q = v + (rnd() - 0.5) * 0.7 * pitch, x = p * ux - q * uz, z = p * uz + q * ux;
      if (!busy.at(x, z)) list.push({ shape: pick(mix), x, z, height: height * lerp(0.75, 1.15, rnd()), unreal: !holds(x, z) });
    }
  }
  for (const { line, height, trees: count } of hedges) { // a continuous foot of shrubs, and the counted trees at even steps
    const free = ([x, z]: number[]) => !busy.at(x, z);
    for (const [x, z] of along(line, 2.4).filter(free)) out.push({ shape: 'shrub', x, z, height: clamp(height * 0.35, 1.6, 3.4) * lerp(0.8, 1.2, rnd()), unreal: !holds(x, z) });
    if (count) for (const [x, z] of along(line, lengthOf(line) / count).filter(free)) out.push({ shape: pick(lone), x, z, height: height * lerp(0.8, 1.15, rnd()), unreal: !holds(x, z) });
  }
  return { trees: out, closed };
}
const isClosed = (rings: number[][][], count: number) => area(rings[0]) / count < 200; // square metres per tree: beyond, one sees between them

const THICK = 125; // trees of one shape but a fruit tree: once their looks are drawn, a cell with more is cut in four too, so that fewer keep their near shape (choix de l'agent). The draw calls are those that whole cells of shades leave free
const FEW = 30; // trees of one shape: a cell with fewer gives them to a cell twice as wide, for fewer draw calls (choix de l'agent)
const MANY: Partial<Record<Tree, number>> & { others: number } = { fruit: 230, others: 170 }, BESIDE = { ...MANY, conifer: 80, broadleafWide: 90 }; // trees of one shape: a cell with more is cut in four, to leave out what is beside the view and what is not near. A fruit tree is lighter; `BESIDE`: around the village of an arrival, where the two heaviest are cut sooner (choix de l'agent)
type Heap = { shape: Tree; cell: Cell; list: Stand[] };
export function treeInstances(ground: Ground, list: Stand[], rnd: () => number): InstanceData[] {
  const heaps = new Map<string, Heap>();
  const gather = (shape: Tree, cell: Cell, list: Stand[]) => {
    const key = `${shape}|${cell.x}|${cell.z}`, heap = heaps.get(key);
    if (heap) heap.list.push(...list); else heaps.set(key, { shape, cell, list });
  };
  for (const tree of list) {
    const cell = cellAt(tree.x, tree.z, tree.shape === 'shrub' ? 2 * INSTANCE_CELL : INSTANCE_CELL); // a shrub is light, and the same near and far
    const wide = cellAt(cell.x, cell.z, 2 * INSTANCE_CELL);
    gather(tree.shape === 'broadleaf' && hash(wide.x, wide.z) < 0.5 ? 'broadleafWide' : tree.shape, cell, [tree]); // one broad-leaved shape per cell, and per larger cell: fewer draw calls
  }
  for (const [key, { shape, cell, list }] of [...heaps]) if (list.length < FEW && cell.half < INSTANCE_CELL) { heaps.delete(key); gather(shape, cellAt(cell.x, cell.z, 2 * INSTANCE_CELL), list); }
  for (const [key, { shape, cell, list }] of [...heaps]) if (list.length > ((nearArrival(ground.grid, cell) ? BESIDE : MANY)[shape] ?? MANY.others) && shape !== 'shrub') { heaps.delete(key); for (const tree of list) gather(shape, cellAt(tree.x, tree.z, cell.half), [tree]); }
  const groups = [...heaps.values()].flatMap(({ shape, cell, list }) => {
    const grown = list.map(tree => ({ ...tree, girth: lerp(0.88, 1.12, rnd()), turn: rnd() * 6.28 })).filter(({ unreal }) => !unreal), crowd = crowdAt(ground.grid, cell), whole = shape === 'shrub' || grown.length <= Math.min(MANY[shape] ?? (crowd === Infinity ? THICK : crowd), crowd); // their looks are drawn before the cut, which then moves none
    return [...Map.groupBy(grown, ({ x, z }) => { const { x: right, z: down } = cellAt(x, z, cell.half); return whole ? '' : `${right}|${down}`; }).values()].map(list => ({ shape, cell: whole ? cell : cellAt(list[0].x, list[0].z, cell.half), list }));
  });
  return withShades(ground, groups.map(({ shape, cell, list }) => {
    const matrices = new Float32Array(list.length * 16), data = new Float32Array(list.length * 4);
    let tallest = 0;
    list.forEach(({ x, z, height, girth, turn }, i) => {
      const wide = height * slim(height) * girth, c = Math.cos(turn) * wide, s = Math.sin(turn) * wide, y = ground.height(x, z) - 0.1;
      matrices.set([c, 0, -s, 0, 0, height, 0, 0, s, 0, c, 0, x, y, z, 1], i * 16);
      data.set([height, turn, -100, habitOf(shape, luckAt(x, z))], i * 4);
      cell.top = Math.max(cell.top, y + height); tallest = Math.max(tallest, height);
    });
    return { shape, cell, ...boundsOf(matrices, tallest), matrices, data };
  }));
}

const RAISED: Partial<Record<Tree, readonly [width: number, low: number]>> = { conifer: [0.9, 0.33], fir: [0.55, 0] }; // of the shade of a broad-leaved tree as tall: how wide that of a conifer is, and how far up it starts
const CROWD = 300; // trees: around the village of an arrival, a cell of shades with more is cut in four (choix de l'agent)
/** Adds what casts the shadows of the trees: every kind of tree together, in cells twice as wide, for far fewer draw calls of the shadow map. */
function withShades(ground: Ground, trees: InstanceData[]): InstanceData[] {
  type Pool = { cell: Cell; from: [InstanceData, number][] };
  const pools = new Map<string, Pool>();
  const add = (cell: Cell, from: [InstanceData, number]) => { const key = `${cell.x}|${cell.z}|${cell.half}`, pool = pools.get(key); if (pool) pool.from.push(from); else pools.set(key, { cell, from: [from] }); };
  const at = ([{ matrices }, k]: [InstanceData, number], side: number) => cellAt(matrices[k * 16 + 12], matrices[k * 16 + 14], side);
  for (const tree of trees) if (tree.shape !== 'shrub') for (let k = 0; k < tree.matrices.length / 16; k++) add(at([tree, k], 2 * INSTANCE_CELL), [tree, k]);
  for (const [key, { cell, from }] of [...pools]) if (from.length > CROWD && nearArrival(ground.grid, cell)) { pools.delete(key); for (const tree of from) add(at(tree, INSTANCE_CELL), tree); }
  return [...trees, ...[...pools.values()].map(({ cell, from }) => {
    const matrices = new Float32Array(from.length * 16), data = new Float32Array(from.length * 4);
    let tallest = 0;
    from.forEach(([tree, k], i) => {
      matrices.set(tree.matrices.subarray(k * 16, k * 16 + 16), i * 16); data.set(tree.data.subarray(k * 4, k * 4 + 4), i * 4);
      const raised = RAISED[tree.shape as Tree]; if (raised) { const [width, low] = raised; for (const n of [0, 2, 8, 10]) matrices[i * 16 + n] *= width; matrices[i * 16 + 5] *= 1 - low; matrices[i * 16 + 13] += low * tree.data[k * 4]; } // a narrower crown, higher up
      tallest = Math.max(tallest, tree.data[k * 4]); cell.top = Math.max(cell.top, tree.cell.top);
    });
    return { shape: 'shade' as const, cell, ...boundsOf(matrices, tallest), matrices, data };
  })];
}

/* ---------- far away: the canopy ---------- */
const SQUARE = 20; // metres
const crownColour = (shape: Tree, luck: number) => new Color(COLOURS[shape][0]).lerp(new Color(COLOURS[shape][1]), lerp(0.3, 0.75, luck));

const CLUMP = 12; // metres: from afar, the trees of one square that size are one crown, as high as the tallest and as wide as all of them (choix de l'agent)
type Crown = Stand & { r: number };
function clumps(trees: Crown[]): Crown[] {
  const squares = new Map<string, Crown[]>();
  for (const tree of trees) { const key = `${Math.floor(tree.x / CLUMP)}|${Math.floor(tree.z / CLUMP)}`, there = squares.get(key); if (there) there.push(tree); else squares.set(key, [tree]); }
  return [...squares.values()].map(all => {
    const tallest = all.reduce((a, b) => (b.height > a.height ? b : a)), x = all.reduce((sum, tree) => sum + tree.x, 0) / all.length, z = all.reduce((sum, tree) => sum + tree.z, 0) / all.length;
    return { ...tallest, x, z, r: Math.max(...all.map(tree => tree.r + Math.hypot(tree.x - x, tree.z - z))) };
  });
}
/** Closed woods as one faceted surface over their crowns, with walls at the edge of the wood; the other trees as eight facets each, or three when `plain`: a pyramid, longer; hedges as a ridge. */
export function canopy(ground: Ground, { woods, hedges }: Local, open: Stand[], sheet: Sheet, plain: boolean): void {
  const colour = new Color(), n = SIDE / SQUARE, height = new Float32Array(n * n), what: Tree[][] = [];
  for (const { kind, rings, height: tall, trees } of woods) if (trees && isClosed(rings, trees)) {
    for (let j = 0; j < n; j++) for (const [a, b] of spans(rings, [1, 0], (j + 0.5) * SQUARE - SIDE))
      for (let i = Math.max(0, Math.round(a / SQUARE)); i < Math.min(n, Math.round(b / SQUARE)); i++) {
        height[j * n + i] = tall;
        what[j * n + i] = woodOf(kind).mix;
      }
  }
  const at = (i: number, j: number) => height[clamp(j, 0, n - 1) * n + clamp(i, 0, n - 1)], { x: kx, y: ky } = ground.grid;
  const node = (i: number, j: number) => { // hashed from Lambert-93 metres: two tiles agree on their shared edge
    const X = kx + i * SQUARE, Y = ky + (n - j) * SQUARE, around = [at(i - 1, j - 1), at(i, j - 1), at(i - 1, j), at(i, j)], tall = Math.max(...around), rim = around.includes(0);
    const shift = (k: number, edge: boolean) => (edge ? 0 : (hash(X + k, Y) - 0.5) * 11), x = i * SQUARE + shift(1, i === 0 || i === n), z = j * SQUARE - SIDE + shift(2, j === 0 || j === n);
    return [x, ground.height(x, z) + tall * (rim ? 0.62 : 0.8 + 0.3 * hash(X, Y + 3)), z];
  };
  let habit = 1;
  const face = (a: number[], b: number[], c: number[]) => {
    const heap = sheet.at((a[0] + b[0] + c[0]) / 3, (a[2] + b[2] + c[2]) / 3);
    for (const v of [a, b, c]) put(heap, v[0], v[1], v[2], colour, habit);
  };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const mix = what[j * n + i];
    if (!mix) continue;
    const nw = node(i, j), ne = node(i + 1, j), sw = node(i, j + 1), se = node(i + 1, j + 1),
      luck = (k: number) => hash(kx + i * 7 + k, ky + j * 13),
      shape = mix[Math.floor(luck(1) * mix.length)], c = crownColour(shape, luck(2)),
      foot = (p: number[]) => [p[0], ground.height(p[0], p[2]) - 1, p[2]];
    habit = habitOf(shape, luck(4));
    colour.copy(c); face(nw, se, ne);
    colour.copy(c).multiplyScalar(lerp(0.86, 1.1, luck(3))); face(nw, sw, se);
    colour.copy(c).multiplyScalar(0.7);
    for (const [p, q, beyond] of [[ne, nw, at(i, j - 1)], [nw, sw, at(i - 1, j)], [sw, se, at(i, j + 1)], [se, ne, at(i + 1, j)]] as const)
      if (!beyond) { face(p, foot(p), q); face(q, foot(p), foot(q)); }
  }
  const alone = open.filter(({ shape }) => shape !== 'shrub').map(tree => ({ ...tree, r: tree.height * slim(tree.height) * 0.46 }));
  for (const { shape, x, z, height: tall, r } of plain ? clumps(alone) : alone) {
    habit = habitOf(shape, luckAt(x, z));
    const y = ground.height(x, z),
      ring = (plain ? [[r, 0], [-r / 2, -0.87 * r], [-r / 2, 0.87 * r]] : [[r, 0], [0, -r], [-r, 0], [0, r]]).map(([a, b]) => [x + a, y + tall * (plain ? 0.2 : 0.55), z + b]),
      top = [x, y + tall, z], low = [x, y + tall * 0.12, z],
      c = crownColour(shape, hash(Math.round(x * 4), Math.round(z * 4)));
    ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; colour.copy(c); face(p, q, top); if (!plain) { colour.copy(c).multiplyScalar(0.7); face(q, p, low); } });
  }
  for (const { line, height: tall } of hedges) {
    const h = clamp(tall * 0.35, 1.6, 3.4);
    for (let i = 1; i < line.length; i++) {
      const [[x0, z0], [x1, z1]] = [line[i - 1], line[i]], l = Math.hypot(x1 - x0, z1 - z0) || 1, [a, b] = [(-(z1 - z0) / l) * 1.3, ((x1 - x0) / l) * 1.3];
      const point = (x: number, z: number, up: number) => [x, ground.height(x, z) + up, z],
        ridge = [point(x0, z0, h), point(x1, z1, h)],
        right = [point(x0 + a, z0 + b, 0), point(x1 + a, z1 + b, 0)],
        left = [point(x0 - a, z0 - b, 0), point(x1 - a, z1 - b, 0)];
      colour.copy(crownColour('shrub', hash(i, Math.round(x0)))); habit = habitOf('shrub', luckAt(x0, z0));
      face(ridge[0], right[0], right[1]); face(ridge[0], right[1], ridge[1]); face(ridge[1], left[1], left[0]); face(ridge[1], left[0], ridge[0]);
    }
  }
}
