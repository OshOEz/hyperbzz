// Fields: what the engine makes of each crop code, their floor and their rows.
import { BufferAttribute, BufferGeometry, Color, Vector3 } from 'three';
import { SIDE, cellAt, clamp, fill, hash, lerp, mulberry32, pen, spans, boundsOf, type Cell, type Ground, type Local, type P, type Sheet, type Sphere, type Triple } from './ground.ts';

/** Things drawn many times: one matrix each, and four numbers. Rows: colour and height. Trees: size, phase, moment of the last touch, and what the season does to them (see habitOf in trees.ts). */
/** The last one only casts shadows: see `withShades` in trees.ts. */
export type Shape = 'row' | 'broadleaf' | 'broadleafWide' | 'fruit' | 'conifer' | 'fir' | 'shrub' | 'shade';
export type InstanceData = { shape: Shape; cell: Cell; sphere: Sphere; box: Triple; matrices: Float32Array; data: Float32Array };
export const INSTANCE_CELL = 125; // metres
const ROW_CELL = INSTANCE_CELL / 2; // rows are the heaviest thing in view: finer cells leave out more of what is beside it

const THIN = 450; // stretches of row: a cell with fewer gives them to one twice as wide, for fewer draw calls (choix de l'agent). A full cell holds 470, and stays fine

export const ROW_STEP = 2.3, SEGMENT = 3.6; // metres
/** The `contrast` of a ground that nobody tills: no stripes, but tufts and bare rock strewn by the material (`wild` in scene/surfaces.ts). */
export const WILD = 2;
type Crop = { codes: string[]; floor: string; contrast: number; rows?: { colour: string; width: number; height: number } };
// RPG codes, by the look they get. `contrast`: how much bare soil shows between the stripes of the floor. `rows` are drawn as geometry.
const CROPS: Crop[] = [
  { codes: ['LAV', 'PRF'], floor: '#6d4bc0', contrast: 1, rows: { colour: '#a274fb', width: 1.75, height: 1.15 } },
  { codes: ['BTH', 'BDH', 'AVH', 'ORH', 'TTH', 'SGH', 'EPE'], floor: '#f6d067', contrast: 0.12, rows: { colour: '#fddc70', width: 2.6, height: 0.95 } },
  { codes: ['PME', 'ARP', 'AAR'], floor: '#8fa67a', contrast: 0.7, rows: { colour: '#a3bd86', width: 1.6, height: 0.7 } },
  { codes: ['VIG'], floor: '#a1965a', contrast: 0.5 }, // under the vines of a village of ours, that its dressing draws: those of the IGN say VRC, and stay green
  { codes: ['VIT'], floor: '#a88a68', contrast: 0.2 }, // the same on bare earth
  { codes: ['TRN'], floor: '#d6ba36', contrast: 0.15 },
  { codes: ['SAI', 'LUZ', 'MLG', 'VES', 'PHI', 'PCH', 'FVL', 'MDI'], floor: '#86ad48', contrast: 0.04 },
  { codes: ['OLI', 'VRG', 'PVT', 'PFR', 'TRU', 'PEV'], floor: '#c2b06c', contrast: 0.25 },
  { codes: ['VRC', 'VRN'], floor: '#a9bd5a', contrast: 0.45 }, // vines: the grass between their rows
  { codes: ['JAC', 'SNE'], floor: '#d6c27c', contrast: 0 },
  { codes: ['GAR'], floor: '#b48a54', contrast: WILD }, // garrigue: no code of the RPG, only villages of ours lay it, over their whole land
];
const MEADOW: Crop = { codes: [], floor: '#a9bd5a', contrast: 0 }; // meadows, field edges, and every code not listed: green rather than a hole
const SOIL = new Color('#c98d5a');
export const cropOf = (code: string) => CROPS.find(c => c.codes.includes(code.slice(0, 3))) ?? MEADOW; // LAV/002: the end is the variety

/** Mean colour of a field seen from far: what its stripes melt into. */
export function floorOf(code: string): Color {
  const { floor, contrast } = cropOf(code), c = new Color(floor);
  return c.lerp(SOIL, contrast * 0.2);
}

/** What tells one field from the next, of the same crop: how bright it is. Both parts of a field cut by the edge of a tile have the same axis, and so the same look. */
export const parcel = (axis: number): number => lerp(0.86, 1.1, hash(Math.round(axis * 1000), 17));

// Rows follow the axis measured on the aerial photograph. Their phase comes from absolute Lambert-93 coordinates, so a field cut by the edge of a tile goes on beyond it.
type Axis = { way: P; side: number; run: number }; // unit vector, and what to add to local distances to make them absolute
export function axisOf(ground: Ground, degrees: number): Axis {
  const a = (degrees * Math.PI) / 180, [ux, uz] = [Math.cos(a), -Math.sin(a)], { x, y } = ground.grid;
  return { way: [ux, uz], side: -y * ux - x * uz, run: x * ux - y * uz };
}

export function fields(ground: Ground, crops: Local['crops'], sheet: Sheet): void {
  for (const { code, axis, rings } of crops) {
    const { floor, contrast } = cropOf(code), { way: [ux, uz], side } = axisOf(ground, axis), base = Math.floor(side / ROW_STEP);
    fill(ground, rings, 0.1, pen(sheet, `#${new Color(floor).multiplyScalar(parcel(axis)).getHexString()}`, contrast), ([x, z]) => [(z * ux - x * uz + side) / ROW_STEP - base]); // a row sits on every whole value
  }
}

const EDGE = 0.8; // metres left free at both ends of a row
const WEAK = 0.035; // share of the stretches of a planted row that grow badly (choix de l'agent)
export function rows(ground: Ground, crops: Local['crops']): InstanceData[] {
  const heaps = new Map<string, { cell: Cell; matrices: number[]; data: number[] }>(), ex = new Vector3(), ey = new Vector3(), ez = new Vector3(), up = new Vector3(0, 1, 0), c = new Color();
  /** The field goes on in the next tile, or in the one that a village of ours has cut from it, half a metre further: no free end there. */
  const goesOn = (field: Local['crops'][number], [x, z]: P, [u, v]: P) => Math.min(x, SIDE - x, -z, z + SIDE) < 0.6 || crops.some(one => one !== field && Math.abs(one.axis - field.axis) < 0.05 && one.code === field.code && spans(one.rings, [1, 0], z + v / 2).some(([a, b]) => x + u / 2 > a && x + u / 2 < b));
  for (const field of crops) {
    const { code, axis, rings } = field, look = cropOf(code).rows;
    if (!look) continue;
    const { way: [ux, uz], side, run } = axisOf(ground, axis), bright = parcel(axis), sides = rings[0].map(([x, z]) => z * ux - x * uz);
    for (let k = Math.ceil((Math.min(...sides) + side) / ROW_STEP); k * ROW_STEP - side < Math.max(...sides); k++) {
      const v = k * ROW_STEP - side, at = (u: number): P => [u * ux - v * uz, u * uz + v * ux];
      for (const [a, b] of spans(rings, [ux, uz], v)) {
        const from = goesOn(field, at(a), [-ux, -uz]) ? a : a + EDGE, to = goesOn(field, at(b), [ux, uz]) ? b : b - EDGE;
        for (let i = Math.floor((from + run) / SEGMENT); i * SEGMENT - run < to; i++) {
          const u0 = Math.max(from, i * SEGMENT - run), u1 = Math.min(to, (i + 1) * SEGMENT - run), long = u1 - u0;
          if (long < 0.3) continue;
          const [x, z] = at((u0 + u1) / 2);
          if (x < 0 || x >= SIDE || z > 0 || z <= -SIDE) continue; // a field of a village of ours may go on over the next tile, that draws its own part
          const [x0, z0] = at(u0), [x1, z1] = at(u1), luck = hash(i, k), weak = look.width < 2 && hash(i + 7, k) < WEAK, size = look.height * (weak ? lerp(0.3, 0.6, luck) : lerp(0.96, 1.04, luck));
          ex.set(x1 - x0, ground.height(x1, z1) - ground.height(x0, z0), z1 - z0).normalize();
          ez.crossVectors(ex, up).normalize(); ey.crossVectors(ez, ex);
          const cell = cellAt(x, z, ROW_CELL), key = `${cell.x}|${cell.z}`;
          let heap = heaps.get(key);
          if (!heap) heaps.set(key, heap = { cell, matrices: [], data: [] });
          const l = long * 1.03, w = look.width * lerp(1.1, 0.9, luck), y = ground.height(x, z);
          const back = hash(k + 3, i) < 0.5 ? -1 : 1; // turned end for end, or every stretch would show the same outline
          heap.matrices.push(ex.x * l * back, ex.y * l * back, ex.z * l * back, 0, ey.x * size, ey.y * size, ey.z * size, 0, ez.x * w * back, ez.y * w * back, ez.z * w * back, 0, x, y + 0.05, z, 1);
          c.set(look.colour).multiplyScalar(bright * lerp(0.97, 1.03, hash(k, i)) * (weak ? 0.93 : 1));
          heap.data.push(c.r, c.g, c.b, size);
          cell.top = Math.max(cell.top, y + size);
        }
      }
    }
  }
  for (const [key, { cell, matrices, data }] of [...heaps]) if (data.length < THIN * 4) {
    const wide = cellAt(cell.x, cell.z, INSTANCE_CELL), name = `${wide.x}|${wide.z}|wide`, to = heaps.get(name) ?? { cell: wide, matrices: [], data: [] };
    heaps.delete(key); heaps.set(name, to);
    for (const v of matrices) to.matrices.push(v);
    for (const v of data) to.data.push(v);
    wide.top = to.cell.top = Math.max(to.cell.top, cell.top);
  }
  return [...heaps.values()].map(({ cell, matrices, data }) => ({ shape: 'row', cell, ...boundsOf(matrices, SEGMENT), matrices: Float32Array.from(matrices), data: Float32Array.from(data) }));
}

/** One stretch of a planted row, 1 m long, wide and high: a ridge pinched between its tufts. Its grey is multiplied by the colour of the crop. */
function rowSegment(tufts: number): BufferGeometry {
  const rnd = mulberry32(9), count = Math.max(1, tufts * 2), position: number[] = [], color: number[] = [];
  const ring = (s: number) => {
    const k = tufts ? (s % 2 ? 1 : 0.7) : 0.95, j = s === 0 || s === count ? 0 : 0.035, x = s / count - 0.5 + (rnd() - 0.5) * j * 2;
    return [[-0.5, 0], [0, 1], [0.5, 0]].map(([z, y]) => [x, y * k, z * lerp(1, k, 0.75) + (rnd() - 0.5) * j * 2]);
  };
  const rings = Array.from({ length: count + 1 }, (_, s) => ring(s));
  for (let s = 0; s < count; s++) for (let i = 0; i + 1 < rings[s].length; i++) {
    const [a, b, d, e] = [rings[s][i], rings[s][i + 1], rings[s + 1][i], rings[s + 1][i + 1]];
    for (const tri of [[a, b, d], [b, e, d]]) {
      const grey = lerp(0.6, 1, Math.min(1, ((tri[0][1] + tri[1][1] + tri[2][1]) / 3) * 1.5)) * (1 + (rnd() - 0.5) * 0.28);
      for (const v of tri) { position.push(...v); color.push(clamp(grey * 235, 0, 255), clamp(grey * 235, 0, 255), clamp(grey * 255, 0, 255), 255); }
    }
  }
  return new BufferGeometry().setAttribute('position', new BufferAttribute(Float32Array.from(position), 3)).setAttribute('color', new BufferAttribute(Uint8Array.from(color), 4, true));
}
/** Near shape, then far shape. */
export const rowShapes = (): [BufferGeometry, BufferGeometry] => [rowSegment(2), rowSegment(0)];
