// node outils/check.mjs : the movement, the touch control and the breath detection, without a browser.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { RULES, advance, newBee, opponentPush, topSpeed, Rhythm } from '../site/js/race.js';
import { BlowMeter, features } from '../site/js/blow.js';

const near = (a, b, tolerance, what) => assert.ok(Math.abs(a - b) <= tolerance, `${what}: ${a}, expected ${b} ± ${tolerance}`);
const race = (push, hz = 60, rules = RULES) => { const bee = newBee(); while (bee.finish === null && bee.time < 120) advance(bee, push(bee.time), 1 / hz, rules); return bee.finish; };

// --- movement
near(topSpeed(RULES) * 3.6, 54, 1e-9, 'top speed, km/h');
{
  const bee = { ...newBee(), v: 10 }; for (let i = 0; i < 1386; i++) advance(bee, 0, 0.001, RULES);
  near(bee.v, 5, 0.01, 'speed halves in 1.386 s');
}
near(race(() => 1), 8.64, 0.01, '100 m at full push');
near(race(() => 1, 30), race(() => 1, 120), 1e-4, 'the frame rate does not change the time');
assert.equal(race(() => 0), null, 'no breath, no arrival');
assert.equal(race(() => 1, 60, { ...RULES, longestBlow: 5 }), null, 'with the breath limit, a fan that never pauses stops short of the line');

// --- breath against touch, with simulated players
let seed = 7; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const gauss = () => Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random());
const tapper = (spread) => { let sum = 0; for (let n = 0; n < 200; n++) { const r = new Rhythm(RULES); let next = 0, when = gauss() * spread; sum += race((t) => { while (t >= when) { r.touch(when); next++; when = next * RULES.beat + gauss() * spread; } return r.at(t); }); } return sum / 200; };
const breather = (level, blow, pause) => race((t) => (t > 0.3 && (t - 0.3) % (blow + pause) < blow ? level : 0));
const times = { 'souffle plein, sans pause': race(() => 1), 'souffle 90 %, 4 s puis 0,8 s de pause': breather(0.9, 4, 0.8), 'souffle 80 %, 3 s puis 1 s de pause': breather(0.8, 3, 1), 'souffle 60 %, 2 s puis 1 s de pause': breather(0.6, 2, 1), 'toucher, écart 40 ms': tapper(0.04), 'toucher, écart 80 ms': tapper(0.08), 'toucher, écart 150 ms': tapper(0.15), 'adversaire à 85 %': race((t) => opponentPush(t, 0.85)) };
for (const [name, t] of Object.entries(times)) console.log(`${name.padEnd(42)} ${t.toFixed(1)} s`);
near(times['toucher, écart 80 ms'], times['souffle 90 %, 4 s puis 0,8 s de pause'], 0.7, 'touch and breath are balanced');
{
  const r = new Rhythm(RULES); let best = 0;
  for (let t = 0; t < 4; t += 0.05) { r.touch(t); best = Math.max(best, r.push); }
  assert.ok(r.last <= 5, 'hammering gives one push per beat');
}

// --- two phones: how far the opponent is drawn from where it really is, when its phone sends { x, v, push } at a given rate
// and ours moves it on with the same model. Delay: one-way, phone to server to phone.
const drawnError = (hz, delay, r = RULES) => {
  const push = (t) => (t > 0.3 && (t - 0.3) % 3.8 < 3 ? 0.85 + 0.1 * Math.sin(t * 5) : 0), real = newBee(), log = [], errors = [];
  while (real.finish === null) { advance(real, push(real.time), 0.005, r); log.push({ ...real, push: push(real.time) }); }
  for (const now of log) {
    const sent = Math.floor((now.time - delay) * hz + 1e-6) / hz; if (sent <= 0) continue;
    const from = log[Math.max(0, Math.round(sent / 0.005) - 1)], guess = { ...newBee(), x: from.x, v: from.v };
    advance(guess, from.push, now.time - from.time, r); errors.push(Math.abs(guess.x - now.x));
  }
  errors.sort((a, b) => a - b); return { p95: errors[Math.floor(errors.length * 0.95)], max: errors.at(-1) };
};
console.log('\nerreur de dessin de l’adversaire, en mètres (95 % du temps / pire)');
for (const hz of [2, 5, 10, 20]) console.log(`${String(hz).padStart(2)} envois/s   ${[0.05, 0.15, 0.3].map((d) => { const e = drawnError(hz, d); return `retard ${d * 1000} ms : ${e.p95.toFixed(2)} / ${e.max.toFixed(2)}`; }).join('   ')}`);
assert.ok(drawnError(10, 0.15).max < 0.5, 'ten messages a second keep the opponent within half a bee');

// --- detection on made-up sounds
const RATE = 48000, noise = () => random() * 2 - 1;
const db = (v) => 10 ** (v / 20);
const scale = (make, level) => { const s = Float32Array.from({ length: RATE * 3 }, make()); let e = 0; for (const v of s) e += v * v; const k = e && db(level) / Math.sqrt(e / s.length); return s.map((v) => v * k); };
// Blow = white noise through two one-pole low-pass filters at 200 Hz: most of its energy is bass, like air hitting a microphone.
const lowpassed = (hz) => () => { let a = 0, b = 0; const k = 1 - Math.exp((-2 * Math.PI * hz) / RATE); return () => (b += k * ((a += k * (noise() - a)) - b)); };
const voice = (pitch) => () => (_, i) => { let v = 0; for (let h = 1; h * pitch < 4000; h++) v += Math.sin((2 * Math.PI * h * pitch * i) / RATE) / h; return v; };
const sounds = {
  'silence numérique': [() => () => 0, -90], 'pièce calme (bruit blanc)': [() => noise, -62], 'souffle fort': [lowpassed(200), -12], 'souffle moyen': [lowpassed(200), -25],
  'sifflement (bruit blanc)': [() => noise, -12], 'son pur 200 Hz': [() => (_, i) => Math.sin((2 * Math.PI * 200 * i) / RATE), -12], 'son pur 1 000 Hz': [() => (_, i) => Math.sin((2 * Math.PI * 1000 * i) / RATE), -12],
  'voix simulée 120 Hz': [voice(120), -12], 'voix simulée 220 Hz': [voice(220), -12], 'cri simulé 700 Hz': [voice(700), -6], 'grondement lointain': [lowpassed(200), -48],
};
const frames = (s) => { const F = []; for (let i = 0; i + 2048 <= s.length; i += 800) F.push(features(s.subarray(i, i + 2048), RATE)); return F; };
const meter = () => { const m = new BlowMeter(); m.setFloor(frames(scale(...sounds['pièce calme (bruit blanc)']))); assert.equal(m.setTop(frames(scale(...sounds['souffle fort']))), null); return m; };
console.log('');
const mean = {};
for (const [name, [make, level]] of Object.entries(sounds)) {
  const m = meter(); let sum = 0; const kinds = {}, F = frames(scale(make, level)); let half = null;
  F.forEach((f, i) => { sum += m.update(f, 1 / 60); kinds[m.kind] = (kinds[m.kind] ?? 0) + 1; if (half === null && m.push > 0.5) half = i; });
  mean[name] = sum / F.length;
  console.log(`${name.padEnd(28)} poussée ${mean[name].toFixed(2)}  ${Object.entries(kinds).map(([k, v]) => `${k} ${Math.round((100 * v) / F.length)} %`).join(', ')}`);
}
assert.ok(mean['souffle fort'] > 0.85); assert.ok(mean['souffle moyen'] > 0.3 && mean['souffle moyen'] < mean['souffle fort'] - 0.15);
for (const n of Object.keys(sounds)) if (!n.startsWith('souffle')) assert.ok(mean[n] < 0.05, `${n} pushes the bee: ${mean[n]}`);
{ // delay between the first sample of a full blow and half push
  const m = meter(), s = new Float32Array(RATE), blow = scale(...sounds['souffle fort']); s.set(blow.subarray(0, RATE / 2), RATE / 2);
  let when = null; for (let i = 2048; i < s.length && when === null; i += 800) if (m.update(features(s.subarray(i - 2048, i), RATE), 1 / 60) > 0.5) when = i;
  const delay = (when - RATE / 2) / RATE * 1000; console.log(`\nretard du calcul, du souffle à la demi-poussée : ${delay.toFixed(0)} ms`); assert.ok(delay < 100);
  const bad = new BlowMeter(); bad.setFloor(frames(scale(...sounds['pièce calme (bruit blanc)'])));
  assert.equal(bad.setTop(frames(scale(...sounds['voix simulée 120 Hz']))), 'voix', 'a voice cannot be used to calibrate');
  assert.equal(bad.setTop(frames(scale(lowpassed(200), -66))), 'faible', 'a faint blow cannot be used to calibrate');
  const shy = meter(); shy.top = shy.floor + 25; for (const f of frames(blow)) shy.update(f, 1 / 60); assert.ok(shy.top > meter().top - 3, 'a timid calibration catches up');
}

// --- privacy: the sound has no way out of the page
for (const file of ['blow.js', 'mic.js', 'main.js', 'race.js', 'scene.js']) {
  const code = readFileSync(new URL(`../site/js/${file}`, import.meta.url), 'utf8');
  const leak = code.match(/\bfetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|RTCPeerConnection|MediaRecorder|\.destination\b|localStorage|indexedDB/);
  assert.equal(leak, null, `${file} contains ${leak?.[0]}`);
}
console.log('\ncontrôle : tout est bon');
