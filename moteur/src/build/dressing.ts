// What dresses a village of ours: one small shape for each kind of its decor.json, gathered by material, so that a hundred things stay a few draw calls. Local axes: those of its tile.
import { BoxGeometry, CatmullRomCurve3, Color, Matrix4, Vector3 } from 'three';
import type { Decor, Item, Spot } from '../../../commun/decor.ts';
import { cropOf, type Shape } from './crops.ts';
import { localAt, yawAt } from './decor.ts';
import { SIDE, Sheet, fill, hash, mulberry32, pen, put, type Ground, type MeshData } from './ground.ts';
import { STYLES, type Lamp, type Style } from './styles.ts';
import { treeInstances, type Stand } from './trees.ts';

/** `earth`: flat things on the ground. `solid`: painted triangles that cast a shadow. `rows` and `trees`: planted with the shapes of the fields and of the woods. `lamps`: what they light, at most LAMPS of scene/materials.ts. */
type Heaps = { earth: Sheet; solid: Sheet; rows: { matrices: number[]; data: number[] }; trees: Stand[]; lamps: Lamp[] };
/** `to`: the local place of a point of the item, in metres to its right and to its front. `yaw`: how far it is turned, in radians around y. */
type Draw = (item: Item, heaps: Heaps, at: { to(spot: Spot): Spot; yaw: number; ground: Ground; style: Style }) => void;

const LIFT = 0.16; // metres: over the fields, that lie at 0.1
/** A box of one colour: its middle and its size, in metres, turned around y. */
function box(sheet: Sheet, [x, y, z]: number[], [w, h, d]: number[], yaw: number, colour: string): void {
  const p = new BoxGeometry(w, h, d).rotateY(yaw).translate(x, y, z).toNonIndexed().getAttribute('position'), c = new Color(colour), heap = sheet.at(x, z);
  for (let i = 0; i < p.count; i++) { put(heap, p.getX(i), p.getY(i), p.getZ(i), c); heap.uv.push(0, 0); }
}

const KINDS: Record<string, Draw> = {
  /** Bare earth inside a smooth outline, draped on the relief. */
  yard({ line = [] }, { earth }, { to, ground, style }) {
    const outline = new CatmullRomCurve3(line.map(spot => { const [x, z] = to(spot); return new Vector3(x, 0, z); }), true).getPoints(line.length * 5).slice(1);
    fill(ground, [outline.map(({ x, z }) => [x, z])], LIFT, pen(earth, style.earth, 0), () => [0]);
  },
  /** Two rows, `size` metres long, in the colour and the shape of the fields. */
  lavender({ at, size = 4 }, { rows }, { to, yaw, ground }) {
    const { colour, height } = cropOf('LAV').rows!, n = Math.ceil(size / 2.4), long = size / n, c = new Color(colour);
    for (const side of [-0.65, 0.65]) for (let i = 0; i < n; i++) {
      const [x, z] = to([(i + 0.5) * long - size / 2, side]), luck = hash(Math.round(at[0] * 10) + i, Math.round((at[1] + side) * 10)), tall = height * (0.55 + 0.25 * luck);
      rows.matrices.push(...new Matrix4().makeRotationY(yaw).scale(new Vector3(long * 1.05, tall, 1.45)).setPosition(x, ground.height(x, z) + LIFT / 2, z).elements);
      rows.data.push(...c.toArray().map(v => v * (0.9 + 0.15 * luck)), tall);
    }
  },
  /** `size` metres tall. */
  almond({ size = 4 }, { trees }, { to }) { const [x, z] = to([0, 0]); trees.push({ shape: 'fruit', x, z, height: size }); },
  /** A lantern on a low post. */
  lamp(_, { solid, lamps }, { to, yaw, ground }) {
    const [x, z] = to([0, 0]), y = ground.height(x, z);
    for (const [wide, high, up, colour] of [[0.1, 0.8, 0.35, '#6b4a32'], [0.2, 0.2, 0.84, '#f0d9ae'], [0.28, 0.05, 0.96, '#4a3526']] as const) box(solid, [x, y + up, z], [wide, high, wide], yaw, colour);
    lamps.push([x, y + 0.84, z, 1.9]);
  },
};

export type Plants = { shape: Exclude<Shape, 'shade'>; matrices: Float32Array; data: Float32Array };
/** All that dresses a village: at most one mesh of each sort, and one list for each shape of plant. */
export function dress(decor: Decor, ground: Ground): { earth?: MeshData; solid?: MeshData; plants: Plants[]; lamps: Lamp[] } {
  const heaps: Heaps = { earth: new Sheet('sheet', SIDE), solid: new Sheet('sheet', SIDE), rows: { matrices: [], data: [] }, trees: [], lamps: [] };
  for (const item of decor.dressing) {
    const { kind, at: [right, front], turn = 0 } = item, a = turn * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    if (!Object.hasOwn(KINDS, kind)) throw new Error(`no shape for « ${kind} »`);
    KINDS[kind](item, heaps, { to: ([u, v]) => localAt(decor, ground, [right + u * c + v * s, front - u * s + v * c]), yaw: yawAt(decor, turn), ground, style: STYLES[decor.style] });
  }
  const { earth, solid, rows, trees, lamps } = heaps, byShape = new Map<Plants['shape'], { matrices: number[]; data: number[] }>(rows.data.length ? [['row', rows]] : []);
  for (const { shape, matrices, data } of treeInstances(ground, trees, mulberry32(5))) if (shape !== 'shade') { // near shapes, which cast their own shadows
    const heap = byShape.get(shape) ?? { matrices: [], data: [] };
    byShape.set(shape, heap); heap.matrices.push(...matrices); heap.data.push(...data);
  }
  return { earth: earth.meshes()[0], solid: solid.meshes()[0], lamps, plants: [...byShape].map(([shape, { matrices, data }]) => ({ shape, matrices: Float32Array.from(matrices), data: Float32Array.from(data) })) };
}
