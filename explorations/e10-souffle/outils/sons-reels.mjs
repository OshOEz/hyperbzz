// CHROMIUM=/path/to/chrome node outils/sons-reels.mjs : runs the detector on real recordings, downloaded for the time of the test and never kept.
// The 48 sounds are CC0 previews from freesound.org (page of a sound: https://freesound.org/s/<number>/). Uses the playwright-core of ../e1-rendu to decode MP3.
// Worst case on purpose: every sound is played as loud as the player's own full blow.
import { createRequire } from 'node:module';
import { BlowMeter, features, quantile } from '../site/js/blow.js';
const { chromium } = createRequire(new URL('../../e1-rendu/package.json', import.meta.url))('playwright-core');
const SOUNDS = {
  'souffle dans le micro': '727945_13933004 875162_19181807 825880_15636277',
  'vent dans le micro': '760989_4977295 382591_313780',
  'souffle à distance': '346237_5150944 237394_1502374 370227_2402876 533883_11387034 533884_11387034 533885_11387034 533886_11387034 671503_5632532 720065_15619185 391927_7066974 432170_2273357 326047_3972580',
  'ventilateur, sèche-cheveux': '842521_18352821 371815_5302340 543838_6605732 774375_16683644 213910_1068580',
  'voix parlée': '790476_16393410 402132_6623543 383406_7153326 469125_4996003 246318_2609215 343049_922322 569579_10713160',
  chant: '423444_6253486 464239_8472935 424661_8345255 849096_18539930 770323_340588',
  cri: '873716_9285510 697439_15129210 467309_7137780 235592_3396115 556976_12497831 485802_10379085',
  'stade, applaudissements': '274516_177850 397434_4019029 629884_612689 862957_15375955 733614_15430596 130568_2024417',
  'brouhaha de voix': '845919_17462872 267250_5052946',
};
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM }), page = await browser.newPage();
async function decode(name) {
  const mp3 = await fetch(`https://cdn.freesound.org/previews/${Math.floor(parseInt(name) / 1000)}/${name}-lq.mp3`); if (!mp3.ok) throw new Error(`${name}: ${mp3.status}`);
  const text = await page.evaluate(async (s) => {
    const a = await new OfflineAudioContext(1, 1, 48000).decodeAudioData(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer), m = new Float32Array(a.length);
    for (let c = 0; c < a.numberOfChannels; c++) a.getChannelData(c).forEach((v, i) => { m[i] += v / a.numberOfChannels; });
    const o = new Uint8Array(m.buffer); let t = ''; for (let i = 0; i < o.length; i += 32768) t += String.fromCharCode(...o.subarray(i, i + 32768)); return btoa(t);
  }, Buffer.from(await mp3.arrayBuffer()).toString('base64'));
  const b = Buffer.from(text, 'base64'); return new Float32Array(new Uint8Array(b).buffer);
}
console.log('| Son | Fichiers | Poussée moyenne | Par fichier | Pris pour un souffle |\n|---|---|---|---|---|');
for (const [label, names] of Object.entries(SOUNDS)) {
  const pushes = [], shares = [];
  for (const name of names.split(' ')) {
    const s = await decode(name), F = []; for (let i = 0; i + 2048 <= s.length; i += 800) F.push(features(s.subarray(i, i + 2048), 48000));
    const loudest = quantile(F.map((f) => f.level), 0.95), m = new BlowMeter(); m.floor = -55; m.top = -12;
    let n = 0, sum = 0, taken = 0;
    for (const f of F) { const p = m.update({ ...f, level: f.level - loudest - 12, low: f.low - loudest - 12 }, 1 / 60); if (f.level > loudest - 20) { n++; sum += p; taken += m.kind === 'souffle'; } }
    pushes.push(sum / n); shares.push(taken / n);
  }
  const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
  console.log(`| ${label} | ${pushes.length} | ${mean(pushes).toFixed(2)} | ${pushes.map((p) => p.toFixed(2)).sort().join(' ')} | ${Math.round(mean(shares) * 100)} % |`);
}
await browser.close();
