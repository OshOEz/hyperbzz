// What grows in the fields that have no tufts of their own, in the look « Texture »: cereals, meadows, sunflowers, maize and vines, as crossed cards. See tufts.ts, which plants them.
import { Color } from 'three/webgpu';
import { uniform } from 'three/tsl';
import { Grid } from '../../../commun/tile.ts';
import { ROW_STEP, axisOf, cropOf, parcel } from '../build/crops.ts';
import { Ground, SIDE, bare, hash, lerp, type Triple } from '../build/ground.ts';
import { UNTILLED, type Sown } from '../build/index.ts';

/** `codes`: of the RPG. `card`: its picture, when it is not the one of its rank. `many`: plants for each square metre near the eye. `high`: metres. `step`: metres between its rows, if any. `own`: its picture has its own colours, and takes nothing of the field. All of it is the choix de l'agent. */
type Kind = { codes: string[]; many: number; high: number; step?: number; own?: true; card?: number };
/** Their order is that of their pictures, after those of lavender. */
const KINDS: Kind[] = [
  { codes: ['BTH', 'BDH', 'AVH', 'ORH', 'TTH', 'SGH', 'EPE'], many: 5, high: 1.2 },
  { codes: [], many: 5.5, high: 0.5 }, // grass: meadows, fodder, fallow, and every code not listed
  { codes: ['TRN'], many: 4.5, high: 1.6, step: ROW_STEP / 3, own: true },
  { codes: ['MIS', 'MIE', 'SOG'], many: 3.2, high: 1.9, step: ROW_STEP / 3 },
  { codes: ['VRC', 'VRN'], many: 4, high: 1.4, step: ROW_STEP },
  { codes: [], many: 4, high: 0.42, card: 1 }, // the dry grass of bare ground
];
const WILD = KINDS.length - 1;
export const SOWN_CARDS = KINDS.length - 1;
/** Lavender and the aromatics have tufts on their rows; vines and garrigue of a village of ours are drawn by its dressing. */
const BARE = ['LAV', 'PRF', 'PME', 'ARP', 'AAR', 'VIG', 'VIT', 'GAR'];
const kindOf = (code: string): number => { const k = KINDS.findIndex(({ codes }) => codes.includes(code.slice(0, 3))); return k < 0 ? 1 : k; };

/** Metres from the eye where a plant has wholly gone, by its own number, 0 to 1 (stochastic LOD): the field thins out little by little, and no edge shows. The material works out the same. `share`: less than 1 beside the tufts of the rows, or on a wide screen, where there are not enough triangles for all. */
export const REACH = { full: 22, far: 0.22, share: uniform(1) } as const;
export const reachOf = (own: number): number => REACH.share.value * REACH.full / (own + REACH.far);

/* ---------- where they stand ---------- */
export const SOWN_CELL = 10; // metres
const MOST = Math.max(...KINDS.map(({ many }) => many)) * SOWN_CELL ** 2;
const grounds = new WeakMap<Sown, Ground>();
/** A grid that comes from the worker has lost its methods. */
const revived = ({ x, y, step, cols, z, finer }: Grid): Grid => new Grid(x, y, step, cols, z, finer && { ...finer, grid: revived(finer.grid) });
/** The plants of a cell, eight numbers each, as those of tufts.ts, the last one being the number of its kind, from 1, plus its own. They follow a low-discrepancy sequence, so that they stay evenly spread however many have gone. Always the same ones. */
export function sownIn(sown: Sown, i: number, j: number): Float32Array {
  let ground = grounds.get(sown);
  if (!ground) grounds.set(sown, ground = new Ground(revived(sown.grid)));
  const out: number[] = [], n = Math.sqrt(sown.what.length), x0 = i * SOWN_CELL, z0 = -j * SOWN_CELL, a = hash(i, j), b = hash(j + 7, i), looks = new Map<number, { kind: number; dye: Color; way: number[]; side: number } | null>();
  const fieldAt = (x: number, z: number) => (x < 0 || x >= SIDE || z >= 0 || z < -SIDE ? 0 : sown.what[Math.floor((z + SIDE) / SIDE * n) * n + Math.floor(x / SIDE * n)]);
  for (let k = 0; k < MOST; k++) {
    let x = x0 + ((a + k * 0.7548777) % 1) * SOWN_CELL, z = z0 - ((b + k * 0.5698403) % 1) * SOWN_CELL;
    const field = fieldAt(x, z);
    if (!field) continue;
    let look = looks.get(field);
    if (look === undefined) {
      const { code, axis } = sown.crops[field - 1] ?? { code: '', axis: 0 }, kind = field === UNTILLED ? WILD : kindOf(code), crop = cropOf(code);
      looks.set(field, look = BARE.includes(code.slice(0, 3)) ? null : { kind, dye: new Color(KINDS[kind].own ? '#ffffff' : crop.rows?.colour ?? crop.floor).multiplyScalar(parcel(axis)), ...axisOf(ground, axis) });
    }
    if (!look) continue;
    const { many, high, step } = KINDS[look.kind], luck = hash(k, i * 131 + j), own = (k + luck) / (many * SOWN_CELL ** 2);
    if (own >= 1) continue;
    if (step) { // onto the nearest row, the one that the floor paints
      const [ux, uz] = look.way, v = z * ux - x * uz, off = Math.round((v + look.side) / step) * step - look.side - v + (luck - 0.5) * 0.12;
      x -= off * uz; z += off * ux;
      if (fieldAt(x, z) !== field) continue;
    }
    const tone = lerp(0.8, 1.16, (luck * 7) % 1), y = ground.height(x, z);
    if (look.kind === WILD) bare(look.dye, Math.hypot(ground.height(x + 4, z) - ground.height(x - 4, z), ground.height(x, z + 4) - ground.height(x, z - 4)) / 8, y);
    const { r, g, b: blue } = look.dye;
    out.push(x, y + 0.04, z, high * lerp(0.84, 1.14, (luck * 13) % 1), r * tone, g * tone, blue * tone, (KINDS[look.kind].card ?? look.kind) + 1 + Math.min(own, 0.999));
  }
  return Float32Array.from(out);
}

/* ---------- their pictures ---------- */
/** An ellipse on a square of `size` texels: its middle, its half lengths, its turn, how light, its colour: 1 leaves that of the field as it is. */
export type Dab = (x: number, y: number, long: number, thin: number, turn: number, light: number, colour: Triple) => void;
export function paintSown(kind: number, size: number, rnd: () => number, dab: Dab): void {
  const between = (a: number, b: number) => lerp(a, b, rnd()), M = size / 2;
  const line = (x0: number, y0: number, x1: number, y1: number, thin: number, light: number, colour: Triple) => dab((x0 + x1) / 2, (y0 + y1) / 2, Math.hypot(x1 - x0, y1 - y0) / 2 + 1, thin, Math.atan2(y1 - y0, x1 - x0), light, colour);
  /** A blade that bends over sideways, by pieces, wide at its foot and pointed. */
  const blade = (x: number, y: number, side: number, up: number, thin: number, light: (t: number) => number, colour: Triple, fall = 0) => {
    const at = (t: number) => [x + side * t ** 1.6, y + up * t - fall * t * t] as const;
    for (let t = 0; t < 0.99; t += 0.125) line(...at(t), ...at(t + 0.14), Math.max(1, thin * (1 - t * 0.75)), light(t), colour);
  };
  const painters = [
    () => { // ears over straw
      const straw: Triple = [0.9, 0.84, 0.66], ear: Triple = [1.12, 1.02, 0.86];
      for (let k = 0; k < 70; k++) blade(between(14, size - 14), 0, between(-26, 26), size * between(0.45, 0.8), 2.6, t => between(0.4, 0.7) + 0.3 * t, straw);
      for (let k = 0; k < 20; k++) { // larger than life, or none would show from where she flies
        const x = 12 + (size - 24) * (k + rnd()) / 20, top = size * between(0.58, 0.8), lean = between(-0.5, 0.5), light = between(0.72, 1.3), tip = [x + Math.sin(lean) * 26, top + Math.cos(lean) * 26] as const;
        line(x - lean * 12, 0, x, top, 1.3, light * 0.9, straw);
        for (const side of [-1, 0, 1]) line(...tip, tip[0] + Math.sin(lean + side * 0.3) * 22, tip[1] + Math.cos(lean + side * 0.3) * 18, 1, light * 1.1, ear); // its awns
        for (let g = 0; g < 7; g++) for (const side of [-1, 1]) dab(x + Math.sin(lean) * g * 6 + side * 3.4, top + Math.cos(lean) * g * 6, 5.4, 3.4, Math.PI / 2 - lean - side * 0.4, light * between(0.82, 1.15), ear);
      }
    },
    () => { // blades of grass, a few of them gone to seed
      for (let k = 0; k < 64; k++) { const x = between(30, size - 30), tone = between(0.62, 1.28); blade(x, 0, (x - M) * 0.3 + between(-46, 46), size * between(0.3, 0.97) * (1 - 0.35 * Math.abs(x / M - 1)), 3, t => tone * (0.6 + 0.6 * t), rnd() < 0.15 ? [1.25, 1.02, 0.8] : [1, 1, 1]); }
      for (let k = 0; k < 9; k++) { const x = between(50, size - 50), y = size * between(0.78, 0.9); line(M + (x - M) * 0.7, 0, x, y, 1.1, 0.95, [1.15, 1, 0.8]); dab(x, y + 9, 11, 2.4, Math.PI / 2 + between(-0.3, 0.3), 1.1, [1.3, 1.02, 0.85]); }
    },
    () => { // sunflowers: their colours are their own
      for (const u of [0.5, 0.2, 0.8, 0.36, 0.65]) {
        const x = size * u + between(-6, 6), top = size * between(0.74, 0.88), tone = between(0.85, 1.15);
        line(x, 0, x, top, 2.4, tone, [0.2, 0.32, 0.09]);
        for (let k = 0; k < 9; k++) { const side = k % 2 ? 1 : -1, y = lerp(size * 0.18, top - 20, k / 8); dab(x + side * 12, y - 3, 13, 8, side * -0.35, tone * between(0.75, 1.2), [0.15, 0.3, 0.07]); }
        for (let k = 0; k < 18; k++) { const a = k / 18 * Math.PI * 2; dab(x + Math.cos(a) * 18, top + Math.sin(a) * 17, 10, 4.2, a, tone * between(0.85, 1.12), [1, 0.7, 0.02]); }
        dab(x, top, 10.5, 10, 0, tone, [0.13, 0.065, 0.02]);
      }
    },
    () => { // maize: long leaves that fall over, and a tassel
      for (const u of [0.5, 0.18, 0.82, 0.34, 0.66]) {
        const x = size * u + between(-6, 6), top = size * between(0.78, 0.86), tone = between(0.8, 1.12);
        line(x, 0, x, top, 2.6, tone * 0.9, [0.62, 0.8, 0.5]);
        for (let k = 0; k < 11; k++) { const side = (k % 2 ? 1 : -1) * between(30, 46); blade(x, lerp(8, top - 18, k / 10), Math.max(6 - x, Math.min(size - 6 - x, side)), 44, 4.8, t => tone * (0.72 + 0.35 * t), [0.56, 0.78, 0.44], between(22, 52)); }
        for (const lean of [-0.5, -0.2, 0.1, 0.4]) line(x, top, x + Math.sin(lean) * 26, top + Math.cos(lean) * 26, 1.4, 1, [1.25, 1.02, 0.85]);
      }
    },
    () => { // a vine: its foot, then a wall of leaves
      for (const u of [0.45, 0.55]) line(size * u, 0, size * u + 4, size * 0.42, 3.6, 0.5, [0.75, 0.5, 0.5]);
      for (let k = 0; k < 420; k++) {
        const up = (k + rnd()) / 420, y = size * lerp(0.3, 0.9, up) + between(-8, 8), half = M * (0.26 + 0.1 * Math.sin(up * 3)), x = M + between(-half, half);
        dab(x, y, between(7, 12), between(5, 8), between(0, Math.PI), between(0.45, 0.75) + 0.5 * up, rnd() < 0.15 ? [0.42, 0.6, 0.24] : [0.22, 0.42, 0.18]);
      }
      for (let k = 0; k < 14; k++) { const x = between(M * 0.75, M * 1.25); for (let t = 0; t < 4; t++) dab(x + t * 2, size * 0.88 + t * 6, 5, 3.6, between(0, 3), 1.1, [0.42, 0.6, 0.24]); } // young shoots
    },
  ];
  painters[kind]();
}
