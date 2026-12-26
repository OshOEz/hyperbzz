// Self-check of the rhythm, the energy and the flight, without a browser: node outils/check.mjs
// Runs the tests of the two modes of pass 3 (gestures, exchange, stances, key poses).
// Then plays whole fights in the page, picture by picture, when CHROMIUM and PLAYWRIGHT are set (see essai.mjs), in the WebGL2 fallback.
// Then prints what the rules of section 8 give for simulated players.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEFAULTS, Fight, PLACES, WAVES, timing, touchStats } from '../site/js/rhythm.js';
import { CEILING, createPilot, pilot, wrap } from '../site/js/pilot.js';
import { decode, mulberry32 } from '../site/js/tile.js';

/** Runs a fight at 60 images per second. `aim(zone)` gives the error of the touch in ms, or null for no touch. */
function play(rules, energy, aim, seed = 1) {
  const events = [], rnd = mulberry32(seed), f = new Fight({ ...DEFAULTS, ...rules }, energy, (type, data) => events.push({ type, ...data }), rnd), plan = new Map(); let t = 0, most = 0;
  while (!f.outcome && t < 900000) {
    t += 1000 / 60; f.advance(t); most = Math.max(most, f.zones.length);
    for (const z of f.zones) if (!plan.has(z.n + z.at)) plan.set(z.n + z.at, aim(z, rnd));
    for (const z of [...f.zones]) { const e = plan.get(z.n + z.at); if (e !== null && f.zones.includes(z) && !z.armed && z.at + e <= t) f.tap(z.at + e, z.place); }
  }
  assert.ok(f.outcome, 'the fight must end'); return { f, events, t, most };
}
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);

// Tolerance window: both edges are inside, one millisecond more is outside.
for (const [err, result] of [[0, 'parfait'], [60, 'parfait'], [61, 'réussi'], [-150, 'réussi'], [150, 'réussi'], [-151, 'trop tôt'], [151, 'trop tard']]) {
  const f = new Fight(DEFAULTS, 100); f.advance(2600); const z = f.zones[0]; assert.ok(z, 'a circle after the breath'); f.tap(z.at + err, z.place);
  assert.equal(f.log[0].result, result, `${err} ms`); assert.equal(f.energy, result.startsWith('trop') ? 97 : 100); assert.equal(f.combo, result.startsWith('trop') ? 0 : 1);
}
// A touch far too early, or beside the zone, is ignored; no touch at all is a miss, and a late touch is then measured, not counted twice.
{ const f = new Fight(DEFAULTS, 100); f.advance(2600); const z = f.zones[0]; assert.equal(f.tap(z.at - 700, z.place), 'rien'); assert.equal(f.tap(z.at, (z.place + 1) % PLACES), 'rien'); f.advance(z.at + 151); assert.equal(f.misses, 1); assert.equal(f.tap(z.at + 240, z.place), 'tard'); near(f.log[0].err, 240); assert.equal(f.energy, 97); }
// The delay setting moves the whole window.
{ const f = new Fight({ ...DEFAULTS, lag: 80 }, 100); f.advance(2600); const z = f.zones[0]; f.advance(z.at + 229); f.tap(z.at + 229, z.place); assert.equal(f.log[0].result, 'réussi'); near(f.log[0].err, 149); }
// Timings of the rules: 1.2 s to 0.8 s, 0.7 s for the queen; the wide tempo doubles the tolerance.
near(timing(DEFAULTS, 1).shrink, 1200); near(timing(DEFAULTS, WAVES).shrink, 800); near(timing({ ...DEFAULTS, foe: 'reine' }, 1).shrink, 700);
{ const T = timing({ ...DEFAULTS, command: 'tempo-large' }, 1); near(T.shrink, 1800); near(T.tolerance, 300); assert.equal(T.zones, 1); }
// Perfect play: combos, won, no energy lost, never more than two circles.
{ const { f, events, most } = play({}, 100, () => 0); assert.equal(f.outcome, 'gagnee'); assert.equal(f.energy, 100); assert.equal(f.best, f.hits); assert.equal(most, 2);
  const hits = events.filter((e) => e.type === 'coup'); assert.deepEqual(hits.slice(0, 6).map((e) => e.double), [false, false, true, false, false, true]);
  assert.ok(events.some((e) => e.type === 'salve')); assert.ok(events.some((e) => e.type === 'grace')); }
// No touch at all: the fight takes 50 at most; from 40 it puts her to bed at zero, never below.
{ const { f } = play({}, 100, () => null); assert.equal(f.outcome, 'perdue'); assert.equal(f.lost, 50); assert.equal(f.energy, 50); }
{ const { f } = play({}, 40, () => null); assert.equal(f.outcome, 'couchee'); assert.equal(f.energy, 0); assert.equal(f.misses, 14); }
// Without timing: touching as soon as the circle appears lands every blow, never "perfect".
{ const { f } = play({ command: 'sans-chrono' }, 100, (z) => z.born - z.at + 100); assert.equal(f.outcome, 'gagnee'); assert.equal(f.perfects, 0); assert.equal(f.misses, 0); }
{ const { f } = play({ foe: 'reine' }, 100, () => 0); assert.equal(f.outcome, 'gagnee'); }
{ const s = touchStats([{ err: 40 }, { err: 60 }, { err: 170 }, { err: null, result: 'sans toucher' }]); assert.deepEqual([s.n, s.median, s.untouched], [3, 60, 1]); near(s.within[2].raw, 2 / 3); near(s.within[2].centred, 1); }

// Flight: the real relief, one simulated minute for each kind of order and random fingers.
const tile = decode(JSON.parse(readFileSync(new URL('../site/data/troncon-valensole.json', import.meta.url)))), world = { floor: (x, z) => tile.ground.height(x, z), w: tile.w, d: tile.d, speed: 9 };
for (const kind of ['stick', 'drag', 'tap']) {
  const rnd = mulberry32(7), s = createPilot(900, tile.ground.height(900, 0) + 5, 0, Math.PI / 2); let back = false, order = kind === 'stick' ? { turn: 0, climb: 0 } : kind === 'drag' ? { yaw: s.yaw, pitch: 0 } : { goal: { x: -200, y: tile.ground.height(-200, 50) + 3, z: 50 } };
  for (let i = 0; i < 60 * 240; i++) {
    if (kind === 'stick' && i > 900 && i % 90 === 0) order = { turn: rnd() * 2 - 1, climb: rnd() * 2 - 1 };
    if (kind === 'drag' && i > 900 && i % 90 === 0) { order.yaw += rnd() * 3 - 1.5; order.pitch = rnd() * 2 - 1; }
    pilot(s, order, 1 / 60, world); back ||= s.back; const h = s.y - world.floor(s.x, s.z);
    assert.ok(Math.abs(s.x) <= tile.w / 2 && Math.abs(s.z) <= tile.d / 2 && h >= 0.39 && h <= CEILING + 0.01, `${kind} left the world: ${s.x} ${h} ${s.z}`);
  }
  if (kind === 'tap') assert.ok(Math.hypot(s.x + 200, s.z - 50) < 1, 'she must reach the place'); else assert.ok(back, `${kind}: the U-turn must have been needed`);
}
{ const s = createPilot(0, 600, 0, 0); for (let i = 0; i < 30; i++) pilot(s, { turn: 1, climb: 0 }, 1 / 60, { ...world, floor: () => 590 }); assert.ok(wrap(s.yaw) < 0, 'stick to the right turns right, which is a falling yaw'); }
{ const run = spawnSync(process.execPath, ['--test', '--test-reporter=spec', 'test/*.test.mjs'], { cwd: fileURLToPath(new URL('.', import.meta.url)), encoding: 'utf8' }); assert.equal(run.status, 0, run.stdout + run.stderr); console.log(run.stdout.match(/^ℹ pass .*$/m)[0]); }
console.log('ok');

// Simulated players: a normal spread around a constant delay. The players are an assumption, the rules are not.
const gauss = (r) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(6.283 * r());
const table = (title, rules, players) => { console.log(`\n${title}\nretard dispersion | réussis % | gagnés % | énergie perdue | durée s | cercles`); for (const [delay, sd] of players) { let hit = 0, all = 0, won = 0, lost = 0, time = 0; const N = 300;
  for (let i = 0; i < N; i++) { const { f, t } = play(rules, 100, (z, r) => delay + sd * gauss(r), i + 1); hit += f.hits; all += f.hits + f.misses; won += f.outcome === 'gagnee'; lost += f.lost; time += t; }
  console.log(`${String(delay).padStart(4)} ms ${String(sd).padStart(4)} ms | ${((hit / all) * 100).toFixed(0).padStart(5)} | ${((won / N) * 100).toFixed(0).padStart(5)} | ${(lost / N).toFixed(0).padStart(5)} | ${(time / N / 1000).toFixed(0).padStart(4)} | ${(all / N).toFixed(0)}`); } };
const players = [[0, 40], [0, 70], [0, 100], [80, 70], [120, 70]];
table('Valeurs des règles', {}, players);
table('Les mêmes, retard compensé de 80 ms', { lag: 80 }, [[80, 70]]);
table('Tolérance 200 ms', { tolerance: 200 }, players);
table('Tempo large', { command: 'tempo-large' }, players);
{ const { t, f } = play({}, 100, () => null); console.log(`\nSans un seul toucher : ${(t / 1000).toFixed(0)} s, ${f.misses} cercles, ${f.lost} points perdus`); }

// The page: a whole fight in "duel" and in "fixe", the same beats with and without hit stop, and a camera at rest with "Moins de mouvement".
if (process.env.CHROMIUM && process.env.PLAYWRIGHT) {
  const site = fileURLToPath(new URL('../site/', import.meta.url)), types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json' }, folder = mkdtempSync(join(tmpdir(), 'e9-'));
  const server = createServer((q, a) => { const path = new URL(q.url, 'http://x').pathname; try { const body = readFileSync(join(site, path === '/' ? 'index.html' : path)); a.writeHead(200, { 'content-type': types[extname(path) || '.html'] ?? 'application/octet-stream' }).end(body); } catch { a.writeHead(404).end(); } });
  await new Promise((r) => server.listen(0, '127.0.0.1', r)); console.log('\nPage, repli WebGL2 :');
  const code = await new Promise((r) => spawn(process.execPath, [fileURLToPath(new URL('essai.mjs', import.meta.url)), `http://127.0.0.1:${server.address().port}/`, folder, 'mise', 'doigt', 'passe3'], { stdio: 'inherit' }).on('exit', r));
  server.close(); rmSync(folder, { recursive: true }); assert.equal(code, 0, 'the page scenario failed'); console.log('ok page');
} else console.log('\nPage non jouée : CHROMIUM ou PLAYWRIGHT absent.');
