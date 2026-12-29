import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import type { Network } from './network.ts';
import { MOTIFS, nearestTown, type Coat, type Town } from './towns.ts';

const read = <T>(path: string): T => JSON.parse(readFileSync(join(import.meta.dirname, '../referentiel', path), 'utf8'));
const towns = read<Town[]>('villes.json'), network = read<Network>('reseau.json'), catalogue = read<{ id: string }[]>('accessoires.json');

test('the 36 towns: 20 and 16, each with a bee and an item of its own, on the network', () => {
  assert.deepEqual([towns.filter(x => x.tier === 'main').length, towns.filter(x => x.tier === 'rare').length], [20, 16]);
  for (const key of ['id', 'name', 'bee', 'item'] as const) assert.equal(new Set(towns.map(x => x[key])).size, 36, key);
  for (const { id, name, lon, lat, item } of towns) {
    assert.match(id, /^[a-z]+(-[a-z]+)*$/);
    assert.deepEqual(network.towns[name], [lon, lat], name);
    assert.ok(catalogue.some(x => x.id === item), item);
  }
  assert.equal(new Set(towns.map(x => x.region)).size, 13);
});

/** To CIELAB (D65), as one sees who has all three cones, no red ones or no green ones: Machado, Oliveira and Fernandes, 2009, severity 1. */
const SIGHTS = {
  normal: [1, 0, 0, 0, 1, 0, 0, 0, 1],
  protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
};
type Lab = [L: number, a: number, b: number];
function labOf(hex: string, sight: number[]): Lab {
  const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const [r, g, b] = [0, 3, 6].map(i => Math.min(1, Math.max(0, sight[i] * rgb[0] + sight[i + 1] * rgb[1] + sight[i + 2] * rgb[2]))), f = (t: number) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  const x = f((0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047), y = f(0.2126729 * r + 0.7151522 * g + 0.072175 * b), z = f((0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
/** CIEDE2000, as Sharma, Wu and Dalal write it, 2005. */
function deltaE([L1, a1, b1]: Lab, [L2, a2, b2]: Lab): number {
  const rad = Math.PI / 180, grey = (c: number) => Math.sqrt(c ** 7 / (c ** 7 + 25 ** 7)), wide = 1.5 - 0.5 * grey((Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2), c1 = Math.hypot(a1 * wide, b1), c2 = Math.hypot(a2 * wide, b2);
  const hue = (b: number, a: number) => (Math.atan2(b, a) / rad + 360) % 360, h1 = hue(b1, a1 * wide), h2 = hue(b2, a2 * wide), turn = c1 * c2 ? ((h2 - h1 + 540) % 360) - 180 : 0, L = (L1 + L2) / 2, C = (c1 + c2) / 2, h = c1 * c2 ? h1 + turn / 2 : h1 + h2;
  const T = 1 - 0.17 * Math.cos((h - 30) * rad) + 0.24 * Math.cos(2 * h * rad) + 0.32 * Math.cos((3 * h + 6) * rad) - 0.2 * Math.cos((4 * h - 63) * rad), at = (h + 360) % 360;
  const l = (L2 - L1) / (1 + 0.015 * (L - 50) ** 2 / Math.sqrt(20 + (L - 50) ** 2)), c = (c2 - c1) / (1 + 0.045 * C), H = 2 * Math.sqrt(c1 * c2) * Math.sin(turn / 2 * rad) / (1 + 0.015 * C * T);
  return Math.sqrt(l * l + c * c + H * H - 2 * grey(C) * Math.sin(60 * rad * Math.exp(-(((at - 275) / 25) ** 2))) * c * H);
}
/** What each part of her takes of the view of the game, counted on a picture: her soles, the fur of her body, the back of her head, her hands and feet, the tip of her abdomen, her other bands. */
const SHARES = [0.155, 0.14, 0.285, 0.142, 0.048, 0.23];
const partsOf = ({ fur, bands, motif, mark = fur }: Coat) => [motif === 'socks' ? mark : fur, fur, motif === 'hood' ? mark : bands, motif === 'socks' ? mark : bands, motif === 'tip' ? mark : bands, bands];

test('each town has a coat, told from every other one in the view of the game, by colour-blind players too', () => {
  assert.deepEqual(([[[50, 2.6772, -79.7751], [50, 0, -82.7485]], [[22.7233, 20.0904, -46.694], [23.0331, 14.973, -42.5619]], [[50, 2.5, 0], [58, 24, 15]]] as [Lab, Lab][]).map(([a, b]) => +deltaE(a, b).toFixed(4)), [2.0425, 2.0373, 19.4535]); // from the table of Sharma
  for (const { id, coat } of towns) {
    assert.ok(coat, id);
    for (const colour of [coat.fur, coat.bands, ...(coat.motif ? [coat.mark!] : [])]) assert.match(colour, /^#[0-9a-f]{6}$/, id);
    assert.ok(coat.motif ? MOTIFS.includes(coat.motif) : !('mark' in coat), id);
  }
  const first = new Set(['marseille', 'lyon', 'nice', 'montpellier', 'saint-etienne', 'dijon', 'clermont-ferrand', 'limoges', 'besancon', 'toulon', 'grenoble', 'annecy', 'paris']); // the thirteen of docs/explorations/c5-allures.md, whatever opens later
  for (const [name, sight] of Object.entries(SIGHTS)) {
    const seen = towns.map(({ id, coat }) => ({ id, parts: partsOf(coat!).map(hex => labOf(hex, sight)) }));
    seen.forEach((a, i) => { for (const b of seen.slice(i + 1)) {
      const apart = SHARES.reduce((sum, share, k) => sum + share * deltaE(a.parts[k], b.parts[k]), 0);
      assert.ok(apart >= (first.has(a.id) && first.has(b.id) ? 15 : 12), `${a.id} and ${b.id}, ${name}: ${apart.toFixed(1)}`);
    } });
  }
});

test('until the other lines are flown, bees leave from twenty-three towns only', () => {
  assert.deepEqual(towns.filter(x => x.open).map(x => x.id), ['paris', 'marseille', 'lyon', 'toulouse', 'nice', 'montpellier', 'lille', 'toulon', 'reims', 'saint-etienne', 'dijon', 'grenoble', 'nimes', 'aix-en-provence', 'clermont-ferrand', 'amiens', 'annecy', 'limoges', 'perpignan', 'besancon', 'rouen', 'mulhouse', 'nancy']); // each line that enters the game changes this list
});

test('the nearest open town: a closed one is never given', () => {
  const all = towns.map(x => ({ ...x, open: x.id !== 'ajaccio' }));
  assert.equal(nearestTown(all, 5.45, 43.2).id, 'marseille');
  assert.equal(nearestTown(all, 8.74, 41.92).id, 'nice');       // in Corsica, before its line
  assert.equal(nearestTown(all, -4.1, 48.0).id, 'brest');       // Quimper: a rare one counts too
  assert.throws(() => nearestTown(all.map(x => ({ ...x, open: false })), 5, 45), /no town is open/);
});
