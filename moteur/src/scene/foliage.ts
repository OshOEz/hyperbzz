// The picture of the sprigs that the cards of build/shapes.ts show, painted once by code: leaves, almond blossom, lavender, straw, boughs, needles. Its alpha cuts them out.
import { Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, SRGBColorSpace } from 'three/webgpu';
import { lerp, mulberry32 } from '../build/ground.ts';
import { ROWS, SPRIGS } from '../build/shapes.ts';

export const SIZE = 512;
const CELL = SIZE / 2;
type Dab = { x: number; y: number; long: number; thin: number; turn: number; colour: [number, number, number] };
/** Cells two by two. A place without a leaf has the mean colour of its cell, or the mipmaps would darken the edges. */
export function sprigTexture(): DataTexture {
  const data = new Uint8Array(SIZE * CELL * ROWS * 4), rnd = mulberry32(29), between = (a: number, b: number) => lerp(a, b, rnd());
  const hue = (hex: string, tone = 1): Dab['colour'] => { const c = new Color(hex); return c.convertLinearToSRGB().toArray().map(v => Math.min(255, v * tone * 255)) as Dab['colour']; };
  for (const [name, cell] of Object.entries(SPRIGS)) {
    const left = (cell % 2) * CELL, bottom = (cell >> 1) * CELL, sum = [0, 0, 0, 0];
    /** An ellipse, lit from above its middle. */
    const dab = ({ x, y, long, thin, turn, colour }: Dab) => {
      const c = Math.cos(turn), s = Math.sin(turn), r = Math.ceil(long) + 1;
      for (let v = Math.max(4, Math.floor(y - r)); v <= Math.min(CELL - 5, y + r); v++) for (let u = Math.max(4, Math.floor(x - r)); u <= Math.min(CELL - 5, x + r); u++) {
        const p = ((u - x) * c + (v - y) * s) / long, q = ((v - y) * c - (u - x) * s) / thin, e = p * p + q * q;
        if (e > 1) continue;
        const i = ((bottom + v) * SIZE + left + u) * 4, light = 1.08 - 0.3 * e + 0.12 * q;
        for (let k = 0; k < 3; k++) data[i + k] = Math.min(255, colour[k] * light);
        data[i + 3] = 255;
      }
    };
    /** Dabs along a line, from (x0, y0) to (x1, y1). */
    const line = (x0: number, y0: number, x1: number, y1: number, thin: number, colour: Dab['colour']) => { const long = Math.hypot(x1 - x0, y1 - y0); dab({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, long: long / 2, thin, turn: Math.atan2(y1 - y0, x1 - x0), colour }); };
    if (name === 'leaf') for (let i = 0; i < 210; i++) { // grey: the plant gives the colour
      const a = rnd() * 7, r = CELL * 0.43 * Math.sqrt(rnd()), turn = a + between(-0.9, 0.9), tone = between(0.62, 1);
      dab({ x: CELL / 2 + Math.cos(a) * r, y: CELL / 2 + Math.sin(a) * r, long: between(11, 17), thin: between(4, 6.5), turn, colour: [235 * tone, 245 * tone, 215 * tone] });
    }
    if (name === 'blossom') {
      for (let i = 0; i < 9; i++) { const a = rnd() * 7, r = CELL * between(0.25, 0.44); line(CELL / 2, CELL / 2, CELL / 2 + Math.cos(a) * r, CELL / 2 + Math.sin(a) * r, 2.2, hue('#5d4638')); }
      for (let i = 0; i < 78; i++) {
        const a = rnd() * 7, r = CELL * 0.42 * Math.sqrt(rnd()), x = CELL / 2 + Math.cos(a) * r, y = CELL / 2 + Math.sin(a) * r, size = between(7, 11), turn = rnd() * 7, white = rnd(), tone = between(0.86, 1);
        if (rnd() < 0.12) { dab({ x, y, long: 9, thin: 3.5, turn, colour: hue('#9aa86a') }); continue; }
        for (let k = 0; k < 5; k++) { const b = turn + k * 1.257; dab({ x: x + Math.cos(b) * size * 0.62, y: y + Math.sin(b) * size * 0.62, long: size * 0.62, thin: size * 0.5, turn: b, colour: hue(white < 0.25 ? '#f8dde0' : '#fffaf8', tone) }); }
        dab({ x, y, long: size * 0.26, thin: size * 0.26, turn: 0, colour: hue('#c0607a') });
      }
    }
    if (name === 'lavender') {
      for (let i = 0; i < 90; i++) { const x = between(0.12, 0.88) * CELL, y = between(0.03, 0.3) * CELL; line(x, y, x + (x / CELL - 0.5) * 30, y + between(18, 40), 2.4, hue('#94905f', between(0.65, 1.1))); } // its grey-green foot
      for (let i = 0; i < 46; i++) {
        const s = between(-1, 1), x0 = CELL * (0.5 + s * 0.3), x1 = CELL * (0.5 + s * 0.45), y1 = CELL * (0.96 - 0.3 * s * s - 0.24 * rnd()), y0 = CELL * 0.14, at = (t: number) => [lerp(x0, x1, t * t), lerp(y0, y1, t)] as const, tone = between(0.7, 1.12), colour = rnd() < 0.3 ? '#b49bd0' : '#8d6fb6';
        const [xm, ym] = at(0.55), [xe, ye] = at(0.7); line(x0, y0, xm, ym, 1.3, hue('#7d8c5c', tone)); line(xm, ym, xe, ye, 1.3, hue('#7d8c5c', tone));
        for (let t = 0.6; t <= 1; t += 0.05) { const [x, y] = at(t), wide = 6.2 * (1.15 - 0.6 * Math.abs(t - 0.75) / 0.25 * 0.6); dab({ x: x + between(-1.6, 1.6), y, long: wide, thin: 4.6, turn: between(-0.5, 0.5), colour: hue(colour, tone * between(0.82, 1.12)) }); }
      }
    }
    if (name === 'straw') for (let i = 0; i < 74; i++) {
      const x0 = between(0.05, 0.95) * CELL, x1 = x0 + between(-20, 20), y1 = CELL * between(0.62, 0.96), tone = between(0.8, 1.1);
      line(x0, 2, x1, y1, 1.7, hue('#dfb06a', tone));
      for (let k = 0; k < 6; k++) dab({ x: x1 + (k % 2 ? 2 : -2), y: y1 - k * 5.5, long: 6, thin: 2.8, turn: Math.PI / 2 + (k % 2 ? -0.35 : 0.35), colour: hue('#f8d18c', tone) });
    }
    if (name === 'bough') for (let k = 0; k < 13; k++) { // clumps, the lowest behind, each one dark at its foot
      const a = k * 2.4 + rnd(), r = CELL * 0.31 * Math.sqrt(rnd()), wide = CELL * between(0.12, 0.17), x = CELL / 2 + Math.cos(a) * r, y = CELL * (0.2 + 0.56 * k / 12) + Math.sin(a) * CELL * 0.07;
      for (let i = 0; i < 70; i++) {
        const b = rnd() * 7, far = Math.sqrt(rnd()), up = Math.sin(b) * far, tone = lerp(0.42, 1.1, (up + 1) / 2) * between(0.8, 1.1);
        dab({ x: x + Math.cos(b) * far * wide, y: y + up * wide * 0.8, long: between(5, 8.5), thin: between(2.8, 4.4), turn: rnd() * 7, colour: [235 * tone, 245 * tone, 205 * tone] });
      }
    }
    if (name === 'needle') { // a twig, and shorter ones on both sides that point to its tip, all in needles: broad near its foot, pointed at its end
      const needles = (x0: number, y0: number, x1: number, y1: number, long: number) => { const turn = Math.atan2(y1 - y0, x1 - x0), n = Math.hypot(x1 - x0, y1 - y0) / 3; for (let k = 0; k <= n; k++) for (const side of [-1, 1]) { const t = k / n, a = turn + side * between(0.5, 1), tone = between(0.6, 1.08); dab({ x: lerp(x0, x1, t) + Math.cos(a) * long * 0.8, y: lerp(y0, y1, t) + Math.sin(a) * long * 0.8, long, thin: 2.3, turn: a, colour: [225 * tone, 240 * tone, 205 * tone] }); } };
      for (let k = 0; k < 13; k++) { const t = k / 13, side = k % 2 ? 1 : -1, y = CELL * lerp(0.05, 0.84, t), long = CELL * lerp(0.46, 0.12, t) * between(0.8, 1.05), a = side * between(0.75, 1); needles(CELL / 2, y, CELL / 2 + Math.sin(a) * long, y + Math.cos(a) * long * 0.8, 8); }
      line(CELL / 2, 2, CELL / 2, CELL * 0.8, 2.4, hue('#8a6f52')); needles(CELL / 2, 4, CELL / 2, CELL * 0.92, 9);
    }
    for (let v = 0; v < CELL; v++) for (let u = 0; u < CELL; u++) { const i = ((bottom + v) * SIZE + left + u) * 4; if (data[i + 3]) { for (let k = 0; k < 3; k++) sum[k] += data[i + k]; sum[3]++; } }
    for (let v = 0; v < CELL; v++) for (let u = 0; u < CELL; u++) { const i = ((bottom + v) * SIZE + left + u) * 4; if (!data[i + 3]) for (let k = 0; k < 3; k++) data[i + k] = sum[k] / sum[3]; }
  }
  for (let v = 0; v < 4; v++) data.fill(255, v * SIZE * 4, v * SIZE * 4 + 16); // FULL
  return Object.assign(new DataTexture(data, SIZE, CELL * ROWS), { colorSpace: SRGBColorSpace, magFilter: LinearFilter, minFilter: LinearMipmapLinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
}
