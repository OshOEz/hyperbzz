// Procedural textures, computed once when the dressing is built: no image is downloaded.
import * as THREE from 'three/webgpu';
import { clamp, lerp, mulberry32, smoothstep } from './tile.js';

function fbm(size, octaves, seed) { // tileable value noise, about 0 to 1
  const rnd = mulberry32(seed), h = new Float32Array(size * size);
  for (const [cells, amp] of octaves) {
    const v = Float32Array.from({ length: cells * cells }, rnd);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const a = (x / size) * cells, b = (y / size) * cells, i = Math.floor(a), j = Math.floor(b), s = smoothstep(0, 1, a - i), t = smoothstep(0, 1, b - j), q = (m, n) => v[(n % cells) * cells + (m % cells)];
      h[y * size + x] += amp * lerp(lerp(q(i, j), q(i + 1, j), s), lerp(q(i, j + 1), q(i + 1, j + 1), s), t);
    }
  }
  return h;
}
const wrapped = (t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return smooth(t); };
const smooth = (t) => { t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };

// A tiling material: R and G = slopes of the relief, B = height, A = tone of the blade or stone.
function material(size, h, tone, relief) {
  const d = new Uint8Array(size * size * 4), at = (x, y) => h[((y + size) % size) * size + ((x + size) % size)], byte = (v) => clamp(Math.round(v), 0, 255);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) d.set([byte(128 + (at(x + 1, y) - at(x - 1, y)) * relief), byte(128 + (at(x, y + 1) - at(x, y - 1)) * relief), byte(at(x, y) * 255), byte(tone[y * size + x] * 255)], (y * size + x) * 4);
  return wrapped(new THREE.DataTexture(d, size, size));
}
/** Dry grass: thousands of overlapping blades, each with its own tone. */
export function grassTexture(size = 512) {
  const rnd = mulberry32(11), h = fbm(size, [[8, 0.12], [40, 0.1]], 3), tone = new Float32Array(size * size).fill(0.3);
  for (let k = 0; k < 11000; k++) {
    const x = rnd() * size, y = rnd() * size, a = rnd() * 6.283, l = lerp(9, 30, rnd()), t = rnd(), w = rnd() < 0.3 ? 2 : 1, bend = (rnd() - 0.5) * 0.08;
    for (let s = 0; s < l; s++) for (let q = 0; q < w; q++) {
      const b = a + s * bend, i = ((Math.floor(y + Math.sin(b) * s + Math.cos(a) * q) % size + size) % size) * size + (Math.floor(x + Math.cos(b) * s - Math.sin(a) * q) % size + size) % size, up = 0.25 + 0.7 * (s / l) * (0.5 + t * 0.5);
      if (up > h[i]) { h[i] = up; tone[i] = t; }
    }
  }
  return material(size, h, tone, 150);
}
/** Earth with stones set in it. `count` and `radius` tell a ploughed field from the pebbles of a conglomerate. */
export function stonyTexture(size, count, [small, big], seed) {
  const rnd = mulberry32(seed), h = fbm(size, [[7, 0.2], [23, 0.14], [71, 0.12], [170, 0.08]], seed), tone = Float32Array.from(h, (v) => 0.25 + v * 0.7);
  for (let k = 0; k < count; k++) {
    const x = rnd() * size, y = rnd() * size, r = lerp(small, big, rnd() ** 3), sq = lerp(0.6, 1, rnd()), a = rnd() * 3.14, t = lerp(0.45, 1, rnd()), c = Math.cos(a), s = Math.sin(a), lift = 0.25 + 0.5 * (r / big);
    for (let v = -Math.ceil(r); v <= r; v++) for (let u = -Math.ceil(r); u <= r; u++) {
      const p = u * c + v * s, q = (v * c - u * s) / sq, e = 1 - (p * p + q * q) / (r * r); if (e <= 0) continue;
      const i = ((Math.floor(y + v) + size) % size) * size + (Math.floor(x + u) + size) % size, up = 0.3 + lift * Math.sqrt(e); if (up > h[i]) { h[i] = up; tone[i] = t; }
    }
  }
  return material(size, h, tone, 230);
}

/** Flower heads side by side, seen from outside the plant: the relief of a row whose tufts are too far to be drawn. */
export function flowerTexture(size = 512) {
  const rnd = mulberry32(19), h = fbm(size, [[9, 0.12], [31, 0.1]], 8), tone = new Float32Array(size * size).fill(0.12);
  for (let k = 0; k < 2100; k++) {
    const x = rnd() * size, y = rnd() * size, long = lerp(9, 17, rnd()), thin = lerp(3.4, 5.4, rnd()), a = 1.57 + (rnd() - 0.5) * 1.5, t = lerp(0.2, 1, rnd()), lift = lerp(0.3, 0.75, rnd()), c = Math.cos(a), s = Math.sin(a), r = Math.ceil(long);
    for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) {
      const p = (u * c + v * s) / long, q = (v * c - u * s) / thin, e = 1 - p * p - q * q; if (e <= 0) continue;
      const i = ((Math.floor(y + v) + size) % size) * size + (Math.floor(x + u) + size) % size, up = 0.15 + lift * Math.sqrt(e) * (0.8 + 0.2 * Math.cos(p * long * 1.1)); if (up > h[i]) { h[i] = up; tone[i] = t * (0.75 + 0.25 * e); }
    }
  }
  return material(size, h, tone, 200);
}

/* ---------- alpha masks: cards drawn with a canvas ---------- */
// The colour under transparent texels is replaced by the mean colour, otherwise the mipmaps draw a dark fringe.
function card(w, h, draw) {
  const canvas = Object.assign(document.createElement('canvas'), { width: w, height: h }), g = canvas.getContext('2d', { willReadFrequently: true }); draw(g);
  const { data } = g.getImageData(0, 0, w, h), out = new Uint8Array(w * h * 4), mean = [0, 0, 0]; let n = 0;
  for (let i = 0; i < data.length; i += 4) if (data[i + 3] > 200) { for (let c = 0; c < 3; c++) mean[c] += data[i + c]; n++; }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, o = ((h - 1 - y) * w + x) * 4, solid = data[i + 3] > 100; for (let c = 0; c < 3; c++) out[o + c] = solid ? data[i + c] : mean[c] / n; out[o + 3] = data[i + 3]; } // row 0 of a data texture is the bottom
  const t = smooth(new THREE.DataTexture(out, w, h)); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const tint = (rnd, [r, g, b], spread) => { const k = 1 + (rnd() - 0.5) * spread; return `rgb(${r * k | 0},${g * k | 0},${b * k | 0})`; };
function stalks(kind, count, stemColour, head) { // stems fanning out from the bottom centre
  return card(256, 256, (g) => {
    const rnd = mulberry32(kind.length + 7); g.lineCap = 'round';
    for (let k = 0; k < count; k++) {
      const x0 = 128 + (rnd() - 0.5) * 60, x1 = 128 + (rnd() - 0.5) * 226, top = lerp(14, 105, rnd() ** 1.4), at = (t) => [lerp(x0, x1, t * t * 0.6 + t * 0.4), lerp(256, top, t)];
      g.strokeStyle = tint(rnd, stemColour, 0.5); g.lineWidth = head ? 2.6 : 4.5; g.beginPath(); g.moveTo(...at(0)); for (let t = 0.1; t <= 1.001; t += 0.1) { if (!head) { g.lineWidth = lerp(6, 1.6, t); g.lineTo(...at(t)); g.stroke(); g.beginPath(); g.moveTo(...at(t)); } else g.lineTo(...at(t)); } g.stroke();
      head?.(g, rnd, at);
    }
  });
}
const lavenderHead = (g, rnd, at) => { for (let t = 0.58; t <= 1; t += 0.036) for (const s of [-1, 1]) { const [x, y] = at(t), r = lerp(5.2, 2.8, (t - 0.58) / 0.42); g.fillStyle = tint(rnd, rnd() < 0.25 ? [168, 146, 214] : rnd() < 0.35 ? [84, 66, 140] : [120, 98, 180], 0.35); g.beginPath(); g.ellipse(x + s * r * 0.6, y, r, r * 0.8, s * 0.6, 0, 6.3); g.fill(); } };
const wheatHead = (g, rnd, at) => { for (let t = 0.8; t <= 1; t += 0.03) for (const s of [-1, 1]) { const [x, y] = at(t); g.fillStyle = tint(rnd, [214, 178, 104], 0.35); g.beginPath(); g.ellipse(x + s * 3.5, y, 3.4, 6, s * 0.5, 0, 6.3); g.fill(); g.strokeStyle = 'rgb(226,198,130)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + s * 11, y - 20); g.stroke(); } };
const herbHead = (g, rnd, at) => { for (let t = 0.25; t <= 1; t += 0.075) for (const s of [-1, 1]) { const [x, y] = at(t); g.fillStyle = tint(rnd, [134, 148, 104], 0.45); g.beginPath(); g.ellipse(x + s * 6, y - 3, 8, 3, s * -0.6, 0, 6.3); g.fill(); } };
export const lavenderCard = () => stalks('lavande', 52, [104, 112, 80], lavenderHead);
export const wheatCard = () => stalks('blé', 34, [196, 164, 96], wheatHead);
export const herbCard = () => stalks('aromatique', 26, [116, 126, 88], herbHead);
export const grassCard = () => stalks('herbe', 46, [176, 160, 100], null);

/** Foliage atlas: on the left a cluster of broad leaves, on the right a cluster of pine needles. Grey-green, tinted by the vertices. */
export const leafAtlas = () => card(512, 256, (g) => {
  const rnd = mulberry32(77); g.lineCap = 'round';
  for (let k = 0; k < 760; k++) { // the last leaves drawn are the lit ones
    const a = rnd() * 6.283, r = 112 * Math.sqrt(rnd()) * (0.86 + 0.14 * Math.sin(a * 5)), x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, l = lerp(0.42, 1, k / 760) * lerp(0.8, 1.15, rnd());
    g.fillStyle = `rgb(${190 * l | 0},${215 * l | 0},${165 * l | 0})`; g.save(); g.translate(x, y); g.rotate(a + (rnd() - 0.5) * 2.2); g.beginPath(); g.ellipse(0, 0, lerp(5, 8.5, rnd()), lerp(2.6, 4.2, rnd()), 0, 0, 6.3); g.fill(); g.restore();
  }
  for (let k = 0; k < 46; k++) {
    const a = rnd() * 6.283, r = 88 * Math.sqrt(rnd()), x = 384 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, l = lerp(0.45, 1, k / 46);
    for (let q = 0; q < 26; q++) { const b = rnd() * 6.283, s = lerp(16, 34, rnd()); g.strokeStyle = tint(rnd, [185 * l, 210 * l, 168 * l], 0.25); g.lineWidth = 1.9; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(b) * s, y + Math.sin(b) * s); g.stroke(); }
  }
});
