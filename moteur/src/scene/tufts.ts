// The tufts of the look « Texture »: stems and heads in the place of the near rows, in a ring that follows the eye (instanced cards, cut out by their alpha). Poly never loads any.
import { BufferAttribute, BufferGeometry, DataTexture, DynamicDrawUsage, type Frustum, Group, InstancedBufferAttribute, LinearFilter, LinearMipmapLinearFilter, Mesh, Sphere, Vector3, type Material } from 'three/webgpu';
import { TUFTS } from '../budget.ts';
import { SEGMENT, type InstanceData } from '../build/crops.ts';
import { SIDE, clamp, hash, lerp, mulberry32, type Triple } from '../build/ground.ts';
import type { Sown } from '../build/index.ts';
import { REACH, SOWN_CARDS, SOWN_CELL, paintSown, reachOf, sownIn, type Dab } from './sown.ts';

/** Metres from the eye: where the last whole tuft stands, and the last plain one. Each one leaves by itself, up to `fade` metres sooner, and grows over `grow` metres: no edge shows. The plain ones stay under the whole ones until they are `hidden` metres away. */
export const RING = { near: 50, far: 95, fade: 24, grow: 12, hidden: 14 } as const;
/** Cells of the picture: two of lavender, which every row that has tufts takes with its own colour, then those of sown.ts. */
export const LAVENDER = 2, CARDS = LAVENDER + SOWN_CARDS;
const CELL = 256;

/** Red: how light, half for 1. Green: 1 for a head, 0 for a stem. Blue: which head, from the darkest to the palest. Alpha cuts them out. In the cells of sown.ts the three are a colour, half for 1. Painted once, by code. */
export function cardTexture(): DataTexture {
  const data = new Uint8Array(CARDS * CELL * CELL * 4), rnd = mulberry32(53), between = (a: number, b: number) => lerp(a, b, rnd());
  for (let cell = 0; cell < CARDS; cell++) {
    /** An ellipse, lit from above its middle. */
    let pale = 0.5;
    const stamp = (x: number, y: number, long: number, thin: number, turn: number, ink: (light: number) => Triple) => {
      const c = Math.cos(turn), s = Math.sin(turn), r = Math.ceil(long) + 1;
      for (let v = Math.max(0, Math.floor(y - r)); v <= Math.min(CELL - 4, y + r); v++) for (let u = Math.max(3, Math.floor(x - r)); u <= Math.min(CELL - 4, x + r); u++) {
        const p = ((u - x) * c + (v - y) * s) / long, q = ((v - y) * c - (u - x) * s) / thin, e = p * p + q * q;
        if (e <= 1) data.set([...ink(128 * (1.1 - 0.35 * e + 0.15 * q)), 255], (v * CARDS * CELL + cell * CELL + u) * 4);
      }
    }, dab = (x: number, y: number, long: number, thin: number, turn: number, light: number, head: number) => stamp(x, y, long, thin, turn, lit => [clamp(light * lit, 1, 255), head * 255, pale * 255]);
    const coloured: Dab = (x, y, long, thin, turn, light, colour) => stamp(x, y, long, thin, turn, lit => colour.map(c => clamp(c * light * lit, 1, 255)) as Triple);
    const line = (x0: number, y0: number, x1: number, y1: number, thin: number, light: number, head = 0) => dab((x0 + x1) / 2, (y0 + y1) / 2, Math.hypot(x1 - x0, y1 - y0) / 2 + 0.5, thin, Math.atan2(y1 - y0, x1 - x0), light, head);
    if (cell >= LAVENDER) paintSown(cell - LAVENDER, CELL, rnd, coloured);
    else for (let i = 0; i < 90; i++) { const x = CELL / 2 + between(-70, 70), y = between(0, 74) * (1 - ((x / CELL - 0.5) * 2) ** 2); line(x, y, x + (x - CELL / 2) * 0.35 + between(-6, 6), y + between(26, 52), 2.1, between(0.55, 1.05)); } // its narrow leaves
    if (cell < LAVENDER) for (let i = 0; i < 36; i++) {
      const s = clamp((i + between(0.1, 0.9)) / 18 - 1, -1, 1), x0 = CELL * (0.5 + s * 0.16), x1 = CELL * (0.5 + s * 0.44) + between(-6, 6), y1 = CELL * (0.97 - 0.2 * s * s - 0.27 * rnd()), at = (t: number) => [lerp(x0, x1, t ** 1.5), y1 * t] as const, light = between(0.72, 1.2);
      pale = rnd();
      for (let t = 0; t < 0.96; t += 0.16) line(...at(t), ...at(t + 0.2), 1.5, light * 0.95); // each piece runs into the next: their pointed ends would cut the stem
      const whorls = 7 + Math.floor(rnd() * 4), lean = Math.atan2(at(1)[1] - at(0.9)[1], at(1)[0] - at(0.9)[0]);
      for (let k = 0; k < whorls; k++) { // the head: whorls of small flowers, looser at its foot and pointed at its tip
        const t = 1 - (whorls - 1 - k) * 0.025 - (k ? 0 : 0.02), [x, y] = at(t), wide = 3.9 * (k === whorls - 1 ? 0.6 : k === 0 ? 0.75 : 1);
        for (const side of [-1, 0, 1]) dab(x + side * wide * 0.6 * Math.sin(lean) + between(-0.9, 0.9), y - side * wide * 0.6 * Math.cos(lean) + between(-0.9, 0.9), wide * between(0.6, 0.95), 1.7, lean + side * between(0.35, 1.1), light * between(0.72, 1.28), 1);
      }
    }
    // What lies between them has the mean of its height, or the mipmaps would darken every edge.
    for (let v = 0; v < CELL; v++) {
      const sum = [0, 0, 0, 0], row = Array.from({ length: CELL }, (_, u) => (v * CARDS * CELL + cell * CELL + u) * 4);
      for (const i of row) if (data[i + 3]) { sum[0] += data[i]; sum[1] += data[i + 1]; sum[2]++; sum[3] += data[i + 2]; }
      for (const i of row) if (!data[i + 3]) { data[i] = sum[2] ? sum[0] / sum[2] : 128; data[i + 1] = sum[2] ? sum[1] / sum[2] : 255; data[i + 2] = sum[2] ? sum[3] / sum[2] : 128; }
    }
  }
  return Object.assign(new DataTexture(data, CARDS * CELL, CELL), { magFilter: LinearFilter, minFilter: LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
}

type Card = { at: [number, number]; turn: number; lean: number; curl: number; wide: number; high: number; cell: number };
/** One plant, 1 m high, its cards lit as the dome they make (normal transfer). `steps`: how many times a card may bend. `plain`: 1 for the one seen from afar, which the material raises where the others leave. */
function plant(cards: Card[], steps: number, plain: number): BufferGeometry {
  const position: number[] = [], normal: number[] = [], uv: number[] = [], index: number[] = [], out = new Vector3(), n = new Vector3();
  for (const { at, turn, lean, curl, wide, high, cell } of cards) {
    const first = position.length / 3, [c, s] = [Math.cos(turn), Math.sin(turn)];
    let along = 0, up = 0;
    for (let k = 0; k <= steps; k++) {
      for (const side of [-0.5, 0.5]) {
        out.set(at[0] + c * along - s * side * wide, up, at[1] + s * along + c * side * wide);
        position.push(...out.toArray()); normal.push(...n.copy(out).multiply({ x: 1, y: 0.5, z: 1 }).add({ x: 0, y: 0.45, z: 0 }).normalize().toArray());
        uv.push((cell + side + 0.5) / CARDS, k / steps);
      }
      const angle = lean + curl * ((k + 0.5) / steps - 0.5); along += Math.sin(angle) * high / steps; up += Math.cos(angle) * high / steps;
      if (k < steps) { const i = first + k * 2; index.push(i, i + 1, i + 3, i, i + 3, i + 2); }
    }
  }
  return new BufferGeometry().setAttribute('position', new BufferAttribute(Float32Array.from(position), 3)).setAttribute('normal', new BufferAttribute(Float32Array.from(normal), 3)).setAttribute('uv', new BufferAttribute(Float32Array.from(uv), 2))
    .setAttribute('plain', new BufferAttribute(new Float32Array(position.length / 3).fill(plain), 1)).setIndex(index);
}
const GOLDEN = 2.39996;
/** A bush of lavender, the plain one that stands for two of them, and the three crossed cards of sown.ts. */
export function plantShapes(): [BufferGeometry, BufferGeometry, BufferGeometry] {
  const rnd = mulberry32(31), near = (_: number, lean: number): number => lean + (rnd() - 0.5) * 0.16;
  return [
    plant(Array.from({ length: 17 }, (_, k) => { const t = ((k * 5) % 17) / 16; return { at: [0, 0], turn: k * GOLDEN, lean: near(k, lerp(0.06, 1.1, t)), curl: -0.5 * t, wide: 0.9, high: lerp(1.04, 0.92, t), cell: k % 2 }; }), 2, 0),
    plant(Array.from({ length: 5 }, (_, k) => ({ at: [0, 0], turn: k * Math.PI * 0.4 + 0.3, lean: k % 2 ? 0.35 : 0.85, curl: 0, wide: 1.25, high: 1, cell: k % 2 })), 1, 1),
    plant(Array.from({ length: 3 }, (_, k) => ({ at: [0, 0], turn: k * Math.PI / 3, lean: k % 2 ? -0.2 : 0.2, curl: 0, wide: 1, high: 1, cell: 0 })), 1, 1),
  ];
}

/** Eight numbers for each plant: where it stands, its height, its colour, then its own number, 0 to 1. */
const SIZE = 8;
/** The plants of a cell of rows, the whole tufts then the plain ones, in the axes of its tile: always the same ones. None for the cereals, by their hue: too few to cover a field, they let its ridges show between them. The material of the rows knows them by it too. */
export function plantsOf({ matrices: m, data }: Pick<InstanceData, 'matrices' | 'data'>): [near: Float32Array, far: Float32Array] {
  const all: [number[], number[]] = [[], []];
  for (let i = 0; i < data.length / 4; i++) {
    const at = i * 16, [r, g, b, size] = data.subarray(i * 4, i * 4 + 4), long = Math.hypot(m[at], m[at + 1], m[at + 2]) / SEGMENT, rnd = mulberry32(hash(Math.round(m[at + 12] * 20), Math.round(m[at + 14] * 20)) * 2 ** 32);
    if (r > 2 * b) continue;
    for (const [to, full] of [[all[0], 5], [all[1], 3]] as const) for (let k = 0, count = Math.max(1, Math.round(full * long)); k < count; k++) {
      const u = (k + 0.5 + (rnd() - 0.5) * 0.55) / count - 0.5, v = (rnd() - 0.5) * 0.13, tall = size * lerp(0.82, 1.16, rnd()), tone = lerp(0.84, 1.14, rnd()), own = rnd() * 0.999;
      if (to === all[0] && own < 0.02) continue; // a plant is missing
      to.push(m[at + 12] + m[at] * u + m[at + 8] * v, m[at + 13] + m[at + 1] * u - 0.06, m[at + 14] + m[at + 2] * u + m[at + 10] * v, tall, r * tone, g * tone, b * tone, own);
    }
  }
  return [Float32Array.from(all[0]), Float32Array.from(all[1])];
}

const SLACK = 2, HALF = SOWN_CELL / 2; // metres: the radius of a plant that leans, and how far the view may go before the ring is planted again
/** A cell of rows, or what is sown on a tile, and where that tile is. */
export type Bed = { data: InstanceData; dx: number; dz: number };
export type Plot = { sown: Sown; dx: number; dz: number };
export function createTufts(material: Material) {
  const group = Object.assign(new Group(), { name: 'tufts' }), known = new WeakMap<InstanceData, ReturnType<typeof plantsOf>>(), cells = new WeakMap<Sown, Map<number, Float32Array>>(), ball = new Sphere(new Vector3(), SLACK), cellBall = new Sphere(), shapes = plantShapes(), eye = new Vector3(NaN), look = new Vector3(), way = new Vector3();
  const beds = shapes.map((shape, k) => {
    const size = shape.index!.count / 3, most = Math.floor([TUFTS.triangles - TUFTS.plain, TUFTS.plain, TUFTS.triangles][k] / size), [root, dye] = [0, 1].map(() => new InstancedBufferAttribute(new Float32Array(most * 4), 4).setUsage(DynamicDrawUsage) as InstancedBufferAttribute);
    shape.setAttribute('root', root).setAttribute('dye', dye);
    const mesh = Object.assign(new Mesh(shape, material), { frustumCulled: false, receiveShadow: true, matrixAutoUpdate: false, count: 2 }); // never one: three.js would compile another shader for it
    group.add(mesh);
    return { mesh, size, most, root, dye };
  });
  /** Plants what is sown in view, the nearest cells first, and says how many would stand there, `most` or not. */
  const sow = (plots: Iterable<Plot>, view: Frustum, { root: { array: root }, dye: { array: dye } }: (typeof beds)[number], most: number): number => {
    const near: { away: number; sown: Sown; i: number; j: number; dx: number; dz: number }[] = [], reach = reachOf(0);
    for (const { sown, dx, dz } of plots) {
      const x = eye.x - dx, z = dz - eye.z, [i0, i1, j0, j1] = [x - reach, x + reach, z - reach, z + reach].map(v => clamp(Math.floor(v / SOWN_CELL), 0, SIDE / SOWN_CELL - 1));
      if (x < -reach || x > SIDE + reach || z < -reach || z > SIDE + reach) continue;
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
        const away = Math.hypot((i + 0.5) * SOWN_CELL - x, (j + 0.5) * SOWN_CELL - z);
        if (away < reach + HALF * 1.5) near.push({ away, sown, i, j, dx, dz });
      }
    }
    let count = 0;
    for (const { sown, i, j, dx, dz } of near.sort((a, b) => a.away - b.away)) {
      let all = cells.get(sown); if (!all) cells.set(sown, all = new Map());
      let plants = all.get(i * 1000 + j);
      if (!plants) all.set(i * 1000 + j, plants = sownIn(sown, i, j));
      if (!plants.length || !view.intersectsSphere(cellBall.set(cellBall.center.set((i + 0.5) * SOWN_CELL + dx, plants[1], dz - (j + 0.5) * SOWN_CELL), HALF * 2.2))) continue;
      for (let k = 0; k < plants.length; k += SIZE) {
        const x = plants[k] + dx, y = plants[k + 1], z = plants[k + 2] + dz;
        if (Math.hypot(x - eye.x, y - eye.y, z - eye.z) > reachOf(plants[k + 7] % 1)) continue;
        const at = count++ * 4;
        if (count > most) continue;
        root[at] = x; root[at + 1] = y; root[at + 2] = z; root[at + 3] = plants[k + 3];
        for (let c = 0; c < 4; c++) dye[at + c] = plants[k + 4 + c];
      }
    }
    return count;
  };
  return {
    group,
    /** Plants the ring again once the view has gone or turned a little, or when `changed`: the rows are others. `view`: that of the picture. `outside`: false where no landscape shows. */
    show(rows: () => Iterable<Bed>, plots: () => Iterable<Plot>, from: { position: Vector3; getWorldDirection(to: Vector3): Vector3 }, view: Frustum, outside: boolean, changed: boolean): void {
      group.visible = outside;
      from.getWorldDirection(way);
      if (!outside || (!changed && eye.distanceTo(from.position) < SLACK / 3 && way.dot(look) > 0.9995)) return;
      const leapt = !(eye.distanceTo(from.position) < 20);
      eye.copy(from.position); look.copy(way);
      const found: { away: number; plants: Float32Array; i: number; dx: number; dz: number }[][] = [[], []];
      let left: number = TUFTS.triangles;
      for (const { data, dx, dz } of rows()) {
        const { cell: { x, z, half } } = data;
        if (Math.hypot(Math.max(0, Math.abs(eye.x - dx - x) - half), Math.max(0, Math.abs(eye.z - dz - z) - half)) > RING.far) continue;
        let both = known.get(data);
        if (!both) known.set(data, both = plantsOf(data));
        both.forEach((plants, far) => {
          const [from, to] = far ? [RING.hidden, RING.far] : [0, RING.near];
          for (let i = 0; i < plants.length; i += SIZE) {
            const away = ball.center.set(plants[i] + dx, plants[i + 1] + 0.5, plants[i + 2] + dz).distanceTo(eye);
            if (away >= from - SLACK && away < to - (far ? 40 : RING.fade) * plants[i + 7] + SLACK && view.intersectsSphere(ball)) found[far].push({ away, plants, i, dx, dz });
          }
        });
      }
      const fill = ({ mesh, root, dye }: (typeof beds)[number], count: number) => {
        mesh.visible = count > 0; mesh.count = Math.max(2, count);
        if (count === 1) root.array[7] = 0; // the second one has no height
        for (const list of [root, dye]) { list.clearUpdateRanges(); list.addUpdateRange(0, mesh.count * 4); list.needsUpdate = true; }
      };
      found.forEach((found, k) => {
        const bed = beds[k], { most, root, dye } = bed, list = found.sort((a, b) => a.away - b.away), count = Math.min(list.length, most); // the nearest first: they hide the others, and the farthest are those that go when there are too many
        for (let n = 0; n < count; n++) { const { plants, i, dx, dz } = list[n]; root.array.set(plants.subarray(i, i + 4), n * 4); root.array[n * 4] += dx; root.array[n * 4 + 2] += dz; dye.array.set(plants.subarray(i + 4, i + 8), n * 4); }
        fill(bed, count); left -= Math.max(2, count) * bed.size;
      });
      // What is sown takes what the rows leave. When that is too little every plant leaves sooner, by a share that changes little by little: a ring without the last ones would show.
      const crowd = beds[2], most = Math.min(crowd.most, Math.floor(left / crowd.size)), { share } = REACH;
      const planted = () => { const count = sow(plots(), view, crowd, most); return { count, wanted: clamp(share.value * Math.sqrt(most / Math.max(1, count)) * 0.99, 0.05, 1) }; };
      if (leapt) { share.value = 1; share.value = planted().wanted; }
      const { count, wanted } = planted();
      fill(crowd, Math.min(most, count));
      share.value += clamp(wanted - share.value, -0.04, 0.02); // a plant that this brings in has no height yet
    },
    dispose(): void { for (const shape of shapes) shape.dispose(); },
  };
}
