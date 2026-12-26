// Plays the page with real touch events in a headless Chromium: node outils/essai.mjs <url> <folder> [scenario ...]
// Needs CHROMIUM = path of a Chromium, PLAYWRIGHT = folder that holds playwright-core, and THREE_DIR = a copy of three 0.188 (optional, to do without the network).
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const { chromium } = createRequire(`${process.env.PLAYWRIGHT}/`)('playwright-core');
const [url, folder, ...only] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const log = [];
async function open(width = 390, height = 844) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: width < 600, isMobile: width < 600 });
  if (process.env.THREE_DIR) await page.route('https://cdn.jsdelivr.net/npm/three@0.188.0/**', (r) => { const f = process.env.THREE_DIR + new URL(r.request().url()).pathname.replace('/npm/three@0.188.0', ''); return existsSync(f) ? r.fulfill({ body: readFileSync(f), contentType: 'text/javascript', headers: { 'access-control-allow-origin': '*' } }) : r.continue(); });
  // Software rendering is slower than the frame loop: without this brake the queue grows until the GPU process dies.
  await page.addInitScript(() => { const raf = requestAnimationFrame.bind(globalThis), px = new Uint8Array(4); globalThis.requestAnimationFrame = (cb) => raf(() => { cb(performance.now()); const gl = globalThis.essai?.renderer?.backend?.gl; if (gl) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }); });
  page.on('console', (m) => log.push(`${m.type()}: ${m.text().slice(0, 900)}`)); page.on('pageerror', (e) => log.push(`pageerror: ${e.stack?.slice(0, 1200)}`)); page.on('requestfailed', (r) => log.push(`requestfailed: ${r.url()}`));
  await page.goto(url); await page.waitForFunction(() => globalThis.essai || document.querySelector('#loading p').textContent.startsWith('Le '), null, { timeout: 170000 });
  assert.ok(await page.evaluate(() => !!globalThis.essai), log.join('\n')); await page.waitForTimeout(2500);
  const cdp = await page.context().newCDPSession(page), send = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y]) => ({ x, y })) });
  return {
    page, shot: async (name) => { await page.evaluate(() => { const r = essai.renderer; if (r.draw) { r.skip = r.render; r.render = r.draw; } }); await page.waitForTimeout(700); await page.screenshot({ path: `${folder}/${name}.jpg`, type: 'jpeg', quality: 80, timeout: 120000 }); await page.evaluate(() => { const r = essai.renderer; if (r.draw) r.render = r.skip; }); }, send,
    tap: async (x, y) => { await send('touchStart', [[x, y]]); await send('touchEnd', []); },
    drag: async (from, to, hold = 0) => { await send('touchStart', [from]); for (let i = 1; i <= 8; i++) await send('touchMove', [from.map((v, k) => v + ((to[k] - v) * i) / 8)]); await page.waitForTimeout(hold); },
    set: (values) => page.evaluate((v) => { for (const [k, x] of Object.entries(v)) (k in essai.rules ? essai.rules : k in essai.options ? essai.options : essai.state)[k] = x; }, values),
    light: (on = true) => page.evaluate((skip) => { const r = essai.renderer; r.draw ??= r.render; r.render = skip ? () => {} : r.draw; }, on), // no 3D picture during the timed runs: here it takes 0.4 s, on a phone 0.016 s
    click: (id) => page.tap(`#${id}`),
  };
}
/** Touches the oldest circle `delay` ms after its best moment, `times` times. A circle it reached too late is let go. In real time, so a busy machine makes it miss: run `coups` again on a quiet one. */
async function strike(p, delay, times) {
  for (let i = 0; i < times; i++) {
    const at = await p.page.waitForFunction(({ delay, seen }) => { const f = essai.state.fight; if (!f || f.outcome) return 'fini'; const left = (q) => q.at + delay - (essai.state.clock + performance.now() - essai.state.last), open = (q) => q && !seen.includes(q.at) && left(q) > -40, z = open(essai.aimed) ? essai.aimed : f.zones.filter(open).sort((a, b) => a.at - b.at)[0]; essai.aimed = z; return z && left(z) < 25 ? [...essai.slot(z.place), z.at] : null; }, { delay, seen: strike.seen ?? [] }, { polling: 4, timeout: 90000 }).then((h) => h.jsonValue());
    if (at === 'fini') return; (strike.seen ??= []).push(at[2]); await p.tap(at[0], at[1]);
  }
}
const fightOf = (p) => p.page.evaluate(() => { const f = essai.fights.at(-1).fight; return { outcome: f.outcome, hits: f.hits, misses: f.misses, best: f.best, energy: f.energy, combo: f.combo, log: f.log.map((q) => [q.result, q.err && Math.round(q.err), q.px, +(q.handler ?? 0).toFixed(1)]) }; });

/** Runs inside the page: the loop is stopped and pictures are asked for one by one, 16.7 ms apart, so nothing depends on the speed of this machine. */
const STEPPER = () => {
  const E = essai, r = E.renderer; r.setAnimationLoop(null); r.draw ??= r.render; const mute = (on) => { r.render = on ? () => {} : r.draw; };
  const random = (n) => () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const plan = new Map(); let hand = random(5), miss = 0;
  /** One picture, after the simulated finger has done what it had to do. */
  E.step = (gap = 1000 / 60) => { const f = E.state.fight; for (const z of f && !f.outcome ? [...f.zones] : []) { if (!plan.has(z)) plan.set(z, hand() < miss ? null : (hand() - 0.5) * 160); const e = plan.get(z); if (e !== null && f.zones.includes(z) && E.state.clock >= z.at + e) f.tap(z.at + e, z.place); } E.advance(gap); };
  E.begin = (values, misses = 0) => { miss = misses; hand = random(5); plan.clear(); E.state.rnd = random(11); E.state.energy = 100; for (const [k, v] of Object.entries(values)) (k in E.rules ? E.rules : E.options)[k] = v; mute(true); E.startFight(); return E.state.fight; };
  E.show = () => { mute(false); E.advance(0.001); mute(true); };
  E.whole = (values, misses) => { // a fight from end to end, and what the staging did meanwhile
    const f = E.begin(values, misses), out = { phases: {}, roll: 0, jolt: 0, fov: 0, late: 0, casting: 0, turn: 0, bad: 0, lost: 0 }, at = new E.THREE.Vector3(); let last = null, before = 0;
    for (let i = 0; i < 60 * 120 && !f.outcome; i++) {
      E.step(); if (i % 400 === 0) E.show(); const s = E.duel.state; if (!s) continue; const name = s.phase.name; if (name !== last) { out.phases[name] = (out.phases[name] ?? 0) + 1; last = name; }
      out.roll = Math.max(out.roll, Math.abs(s.roll)); out.jolt = Math.max(out.jolt, s.jolt); out.fov = Math.max(out.fov, s.fov); out.late = Math.max(out.late, s.lag); if (s.cast.size !== f.foes.length && !f.foes.some((q) => !s.cast.has(q.id))) out.casting++;
      if (![...E.camera.position.toArray(), ...E.bee.group.position.toArray(), s.psi].every(Number.isFinite)) out.bad++; if (Math.abs(at.copy(E.bee.group.position).project(E.camera).x) > 1) out.lost++; if (i > 90) out.turn = Math.max(out.turn, Math.abs(Math.atan2(Math.sin(s.psi - before), Math.cos(s.psi - before))) * 60 * 57.3); before = s.psi;
    }
    return { ...out, outcome: f.outcome, hits: f.hits, misses: f.misses, best: f.best, score: f.score, energy: f.energy, seconds: Math.round(f.t / 100) / 10, beats: f.log.map((q) => [Math.round(q.at * 1000) / 1000, q.place, q.err === null ? null : Math.round(q.err * 1000) / 1000]) };
  };
};
/** The two modes of pass 3, played with pointer events dated on the trial's own clock. `faults` is the share of beats played wrong. */
const THUMB = () => {
  const E = essai, el = E.renderer.domElement, random = (n) => () => { n = (n + 0x6d2b79f5) | 0; let t = Math.imul(n ^ (n >>> 15), 1 | n); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let queue = [], hand = random(5), faults = 0, spread = 0, seen = 0; const planned = new Set(), WAY = { balayage: [1, 0], uppercut: [0, -1], pique: [0, 1] }, WRONG = { direct: 'pique', rafale: 'uppercut', balayage: 'direct', uppercut: 'direct', pique: 'direct' };
  const send = (type, at, x, y) => { const e = new PointerEvent(`pointer${type}`, { pointerId: 7, pointerType: 'touch', clientX: x, clientY: y, bubbles: true, cancelable: true }); Object.defineProperty(e, 'timeStamp', { value: E.state.last + at - E.state.clock }); el.dispatchEvent(e); };
  E.stroke = (kind, at, dir = 1) => {
    const x = innerWidth / 2, y = innerHeight * 0.62, add = (type, t, a, b) => queue.push({ type, at: t, x: a, y: b });
    if (WAY[kind]) { const [dx, dy] = WAY[kind].map((v) => v * 90 * dir); add('down', at, x, y); for (let i = 1; i <= 6; i++) add('move', at + i * 16, x + (dx * i) / 6, y + (dy * i) / 6); add('up', at + 110, x + dx, y + dy); }
    else for (const i of kind === 'rafale' ? [0, 1, 2] : [0]) { add('down', at + i * 120, x, y); add('up', at + i * 120 + 60, x, y); }
  };
  const RIGHT = { garde: ['balayage', 'pique'], dessus: ['uppercut'], ouvert: ['rafale', 'direct', 'uppercut'], attaque: ['balayage'] };
  E.thumbStep = (gap = 1000 / 60) => {
    const f = E.state.fight, now = E.state.clock, play = (kind, at) => { const r = hand(), err = (hand() - 0.5) * 2 * spread, dir = hand() < 0.5 ? -1 : 1; if (r < faults / 3) return; E.stroke(r < (2 * faults) / 3 ? WRONG[kind] : kind, at + (r < faults && r >= (2 * faults) / 3 ? 210 : err), kind === 'balayage' ? dir : 1); };
    if (f && !f.outcome && f.beats && f.phase === 'saisie' && f.exchanges !== seen) { seen = f.exchanges; for (const b of f.beats) play(b.wanted, b.at); }
    if (f && !f.outcome && f.stance) { const z = f.zones[0]; if (z && !planned.has(z.at) && z.at - now < 90) { planned.add(z.at); const list = RIGHT[f.stance]; play(list[Math.floor(hand() * list.length)], z.at); } }
    queue.sort((a, b) => a.at - b.at); while (queue.length && queue[0].at <= now + gap) { const q = queue.shift(); send(q.type, q.at, q.x, q.y); } E.advance(gap);
  };
  E.thumbBegin = (values, { miss = 0, err = 0, seed = 11 } = {}) => { faults = miss; spread = err; seen = 0; queue = []; planned.clear(); hand = random(5); E.state.rnd = random(seed); E.state.energy = 100; for (const [k, v] of Object.entries(values)) (k in E.rules ? E.rules : E.options)[k] = v; E.renderer.render = () => {}; E.startFight(); };
  /** A whole ambush, and what the staging did meanwhile. */
  E.thumbWhole = (values, how) => {
    E.thumbBegin(values, how); const f = E.state.fight, out = { bad: 0, lost: 0, gone: 0, frames: 0, jolt: 0, roll: 0, fov: 0, speeds: [1, 0], phases: {}, kinds: {} }, at = new E.THREE.Vector3(); let first = null, moved = 0, act = null;
    for (let i = 0; i < 60 * 200 && !f.outcome; i++) {
      E.thumbStep(); if (i % 400 === 0) E.show(); const s = E.duel.state; if (!s) continue; out.frames++; out.phases[s.phase.name] = (out.phases[s.phase.name] ?? 0) + 1; if (s.act && s.act !== act) { act = s.act; out.kinds[act.kind] = (out.kinds[act.kind] ?? 0) + 1; }
      if (![...E.camera.position.toArray(), ...E.bee.group.position.toArray(), s.psi].every(Number.isFinite)) out.bad++; at.copy(E.bee.group.position).project(E.camera); if (Math.abs(at.x) > 1 || Math.abs(at.y) > 1) out.lost++;
      if (s.target && s.phase.name === 'melee') { at.copy(s.target.group.position).project(E.camera); if (Math.abs(at.x) > 1 || Math.abs(at.y) > 1) out.gone++; }
      out.jolt = Math.max(out.jolt, s.jolt); out.roll = Math.max(out.roll, Math.abs(s.roll)); out.fov = Math.max(out.fov, s.fov); if (f.speed !== undefined) out.speeds = [Math.min(out.speeds[0], f.speed), Math.max(out.speeds[1], f.speed)];
      if (i > 240) { first ??= s.psi; moved = Math.max(moved, Math.abs(Math.atan2(Math.sin(s.psi - first), Math.cos(s.psi - first)))); }
    }
    return { ...out, turned: moved, outcome: f.outcome, hits: f.hits, perfects: f.perfects, misses: f.misses, score: f.score, energy: f.energy, best: f.best, exchanges: f.exchanges, seconds: Math.round(f.t / 100) / 10, reasons: f.log.map((q) => q.reason ?? null).filter(Boolean), got: f.log.map((q) => q.got).filter(Boolean) };
  };
};
const clean = () => { const bad = log.filter((l) => /^(error|pageerror|requestfailed)/.test(l)); assert.equal(bad.length, 0, bad.join('\n')); };
const brief = ({ beats, ...rest }) => JSON.stringify({ ...rest, late: Math.round(rest.late), turn: Math.round(rest.turn), roll: +rest.roll.toFixed(3), fov: +rest.fov.toFixed(1), jolt: +rest.jolt.toFixed(1), cercles: beats.length });

const SCENARIOS = {
  /** The five captures of the duel, each stopped on its picture. Several pictures make one strip. */
  async duel(p) {
    await p.page.evaluate(STEPPER); let n = 0; const begin = (v = {}, misses = 0) => p.page.evaluate(([v, m]) => { essai.begin(v, m); }, [v, misses]);
    const until = (test, more = 0) => p.page.evaluate(([test, more]) => { const f = essai.state.fight, ok = new Function('s', 'f', 'E', `return ${test}`); for (let i = 0; i < 6000 && !ok(essai.duel.state, f, essai); i++) essai.step(); const to = essai.state.clock + more; while (essai.state.clock < to - 1) essai.step(); return [essai.duel.state.phase.name, Math.round(essai.state.clock), essai.info]; }, [test, more]);
    const snap = async () => { await p.page.evaluate(() => essai.show()); return (await p.page.screenshot({ type: 'jpeg', quality: 80 })).toString('base64'); };
    const save = async (name, shots) => { const q = await browser.newPage({ viewport: { width: 390 * shots.length, height: 844 } }); await q.setContent(`<body style="margin:0;display:flex">${shots.map((s) => `<img width=390 src="data:image/jpeg;base64,${s}">`).join('')}`); await q.waitForTimeout(200); await q.screenshot({ path: `${folder}/${name}.jpg`, type: 'jpeg', quality: 80 }); await q.close(); console.log(name, ++n); };
    await begin(); await until('f.zones.length === 1'); await until('s.phase.name === "dash"'); let strip = [await snap()]; for (const ms of [250, 140, 150]) { await until('true', ms); strip.push(await snap()); } await save('duel-pivot', strip);
    console.log(await until('f.hits === 1', 33)); strip = [await snap()]; for (const ms of [83, 83]) { await until('true', ms); strip.push(await snap()); } await save('duel-impact', strip);
    console.log(await until('f.combo === 3', 330)); await save('duel-palier', [await snap()]);
    console.log(await until('s.phase.name === "lock" && s.d > 6.8 && !s.carry && f.zones.length === 2 && !s.up')); await save('duel-poursuite', [await snap()]);
    console.log(await until('s.target?.die')); strip = [await snap()]; await until('E.duel.sparks.count > 45', 60); strip.push(await snap()); await until('true', 260); strip.push(await snap()); await save('duel-mort', strip);
    await p.page.waitForTimeout(100); await begin({}, 1); await until('s.phase.name === "thrown"', 80); await save('duel-manque', [await snap()]); clean();
  },
  /** A strip of pictures `every` ms, to look at the choreography: FILM="from count every" in ms. */
  async film(p) {
    const [from, count, every] = (process.env.FILM ?? '2600 12 100').split(' ').map(Number); await p.page.evaluate(STEPPER); await p.page.evaluate(([v, m]) => essai.begin(v, m), [JSON.parse(process.env.RULES ?? '{}'), +(process.env.MISSES ?? 0)]);
    await p.page.evaluate((ms) => { while (essai.state.clock < ms) essai.step(); }, from);
    for (let i = 0; i < count; i++) { await p.page.evaluate(() => essai.show()); await p.page.screenshot({ path: `${folder}/film-${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 70 }); await p.page.evaluate((ms) => { const to = essai.state.clock + ms; while (essai.state.clock < to - 1) essai.step(); }, every); }
  },
  /** Whole fights, picture by picture: same beats whatever the staging, no error, and a camera at rest with "Moins de mouvement". */
  async mise(p) {
    await p.page.evaluate(STEPPER); const run = async (name, values, misses) => { const o = await p.page.evaluate(([v, m]) => essai.whole(v, m), [values, misses]); console.log(name, brief(o)); await p.page.waitForTimeout(1100); assert.equal(o.bad, 0, 'a position is not a number'); assert.equal(o.casting, 0, 'as many hornets on screen as in the rules'); assert.equal(o.lost, 0, 'the bee has left the picture'); return o; };
    for (const misses of [0, 0.15]) {
      const fixe = await run('fixe', { staging: 'fixe', calm: false }, misses), duel = await run('duel', { staging: 'duel', calm: false }, misses), calm = await run('duel, moins de mouvement', { staging: 'duel', calm: true }, misses), { stop, bigStop, deathStop } = await p.page.evaluate(() => { const d = { ...essai.DUEL }; Object.assign(essai.DUEL, { stop: 0, bigStop: 0, deathStop: 0 }); return d; });
      const bare = await run('duel, sans hit stop', { staging: 'duel', calm: false }, misses); await p.page.evaluate((v) => Object.assign(essai.DUEL, v), { stop, bigStop, deathStop });
      for (const o of [duel, calm, bare]) { assert.deepEqual(o.beats, fixe.beats, 'a beat has moved'); for (const k of ['outcome', 'hits', 'misses', 'best', 'score', 'energy', 'seconds']) assert.equal(o[k], fixe[k], k); }
      assert.ok(duel.late > 90 && bare.late === 0, 'the bodies must have been held, and only by the hit stop'); assert.ok(duel.phases.dash >= 3 && duel.phases.melee >= 3 && duel.phases.leave >= 1, 'passes must have been played');
      assert.ok(duel.roll > 0.2 && duel.jolt > 2 && duel.fov > 75, 'roll, shake and FOV kick at work'); assert.deepEqual([calm.roll, calm.jolt, Math.round(calm.fov * 100)], [0, 0, 6000], 'nothing of them with less movement');
    }
    await run('Reine', { staging: 'duel', calm: false, foe: 'reine' }, 0.1); await run('Tempo large', { staging: 'duel', foe: 'frelons', command: 'tempo-large' }, 0.05); clean();
  },
  /** Pass 3, through the real buttons and real touch events: the mode is chosen at the start of the ambush, a swipe and a tap are read, the edges are left alone. No instant is asked for, so a busy machine changes nothing. */
  async doigt(p) {
    await p.light(); await p.page.tap('[data-style=gestes]'); await p.click('go'); await p.page.waitForFunction(() => essai.state.fight); const read = () => p.page.evaluate(() => ({ ...essai.state.read })), swipe = async (from, to) => { await p.send('touchStart', [from]); await p.send('touchMove', [to]); await p.send('touchEnd', []); };
    await swipe([200, 500], [300, 505]); await p.page.waitForTimeout(700); await swipe([200, 500], [205, 380]); await p.page.waitForTimeout(700); await p.tap(200, 500); await p.page.waitForTimeout(700); await swipe([10, 500], [120, 500]); await p.page.keyboard.press('ArrowDown'); await p.page.waitForTimeout(100);
    assert.deepEqual(await read(), { direct: 1, rafale: 0, balayage: 1, uppercut: 1, pique: 1 }); await p.click('leave'); assert.equal(await p.page.evaluate(() => essai.fights.at(-1).style), 'gestes'); await p.click('card-close'); await p.click('toggle-panel'); await p.page.tap('label:has(#style-enchaine)'); assert.equal(await p.page.evaluate(() => essai.options.style), 'enchaine'); assert.match(await p.page.textContent('#totals'), /Gestes lus : direct 1, rafale 0, balayage 1/); clean();
  },
  /** Pass 3: whole ambushes in the two new modes, then their pictures and their records. */
  async passe3(p) {
    await p.page.evaluate(STEPPER); await p.page.evaluate(THUMB);
    const run = async (name, values, how) => { const o = await p.page.evaluate(([v, h]) => essai.thumbWhole(v, h), [values, how]), { reasons, got, ...rest } = o; console.log(name, JSON.stringify({ ...rest, instant: reasons.filter((r) => r === 'instant').length, geste: reasons.filter((r) => r === 'geste').length, bloqué: reasons.filter((r) => r === 'bloqué').length, esquives: got.filter((g) => g === 'esquive').length })); await p.page.waitForTimeout(1300); assert.equal(o.bad, 0, 'a position is not a number'); assert.ok(o.lost < o.frames * 0.02, `the bee has left the picture ${o.lost} times`); assert.ok(o.gone < o.frames * 0.02, `the hornet has left the picture ${o.gone} times`); return o; };
    for (const style of ['enchaine', 'gestes']) {
      const clear = await run(`${style}, sans faute`, { style, calm: false }, { err: 40 }), some = await run(`${style}, un battement sur quatre raté`, { style }, { err: 80, miss: 0.25 }), calm = await run(`${style}, moins de mouvement`, { style, calm: true }, { err: 40 });
      assert.deepEqual([clear.outcome, clear.misses, clear.energy, clear.perfects], ['gagnee', 0, 100, clear.hits]); assert.ok(some.misses > 3 && some.reasons.some((r) => r !== 'instant') && some.reasons.includes('instant'));
      assert.deepEqual([calm.score, calm.hits], [clear.score, clear.hits], 'less movement changes nothing to the rules'); assert.deepEqual([calm.jolt, calm.roll, Math.round(calm.fov * 100)], [0, 0, 6000]); assert.ok(calm.turned < 0.01, `the camera has turned by ${calm.turned}`); assert.ok(clear.jolt > 2);
      await run(`${style}, Reine`, { style, calm: false, foe: 'reine' }, { err: 60, miss: 0.1 }); for (const command of ['tempo-large', 'sans-chrono']) { const o = await run(`${style}, ${command}`, { style, foe: 'frelons', command }, { err: 40 }); assert.equal(o.outcome, 'gagnee'); } await p.page.evaluate(() => { essai.rules.command = 'rythme'; });
    }
    console.log(await p.page.evaluate(() => essai.report())); clean();
  },
  /** A contact sheet of a new mode, to look at a move: SHEET='{"values":{"style":"gestes"},"how":{"err":20},"until":"f.hits === 1","more":0,"count":8,"every":50,"name":"x"}', or a list of them. `do` is run once the moment is reached, `each[i]` before picture i, and `wait` lets real time go by. */
  async planche(p) {
    await p.page.evaluate(STEPPER); await p.page.evaluate(THUMB);
    for (const q of [JSON.parse(process.env.SHEET)].flat()) {
      const { width = 390, count = 8, every = 50, more = 0, name = 'planche', wide = 6, each = [], wait = 0 } = q; await p.page.evaluate((q) => { essai.thumbBegin(q.values, q.how); const ok = new Function('s', 'f', 'E', `return ${q.until}`); for (let i = 0; i < 9000 && !ok(essai.duel.state, essai.state.fight, essai); i++) essai.thumbStep(); if (q.do) new Function('s', 'f', 'E', q.do)(essai.duel.state, essai.state.fight, essai); const to = essai.state.clock + (q.more ?? 0); while (essai.state.clock < to - 1) essai.thumbStep(); }, q);
      const shots = []; for (let i = 0; i < count; i++) { if (each[i]) await p.page.evaluate(([code, ms]) => { new Function('s', 'f', 'E', code)(essai.duel.state, essai.state.fight, essai); const to = essai.state.clock + ms; while (essai.state.clock < to - 1) essai.thumbStep(); }, [each[i], every]); await p.page.waitForTimeout(wait); await p.page.evaluate(async () => { essai.show(); document.querySelector('#hud').getContext('2d').getImageData(0, 0, 1, 1); for (let k = 0; k < 3; k++) await new Promise((r) => requestAnimationFrame(r)); }); shots.push((await p.page.screenshot({ type: 'jpeg', quality: 85 })).toString('base64')); if (i < count - 1 && !each[i + 1]) await p.page.evaluate((ms) => { const to = essai.state.clock + ms; while (essai.state.clock < to - 1) essai.thumbStep(); }, every); }
      const cols = Math.min(wide, count), tall = Math.round((width * 844) / 390), page = await browser.newPage({ viewport: { width: width * cols, height: tall * Math.ceil(count / cols) } }); await page.setContent(`<body style="margin:0;display:flex;flex-wrap:wrap">${shots.map((x) => `<img width=${width} height=${tall} src="data:image/jpeg;base64,${x}">`).join('')}`); await page.waitForTimeout(200); await page.screenshot({ path: `${folder}/${name}.jpg`, type: 'jpeg', quality: 82 }); await page.close(); console.log(name, await p.page.evaluate(() => { const f = essai.state.fight; return f && JSON.stringify([f.phase ?? f.stance, f.beats?.map((b) => b.wanted), Math.round(essai.state.clock), f.hits, f.misses]); }));
      await p.page.evaluate(() => { document.querySelector('#leave').click(); document.querySelector('#card-close').click(); });
    } clean();
  },
  async apercu(p) { await p.shot('accueil'); await p.click('toggle-panel'); await p.page.waitForTimeout(1500); await p.shot('reglages'); console.log('largeur', await p.page.evaluate(() => [document.documentElement.scrollWidth, document.querySelector('#panel').scrollWidth, essai.info])); await p.click('toggle-panel');
    await p.set({ first: 2500, last: 2500 }); await p.click('go'); await p.page.waitForFunction(() => essai.state.fight?.zones.length === 2, null, { timeout: 60000 }); await p.page.waitForTimeout(500); await p.shot('combat'); console.log('combat', await p.page.evaluate(() => essai.info)); },
  async coups(p) { await p.light(); await p.set({ tolerance: 250, first: 1600, last: 1600 }); await p.click('go'); await strike(p, 0, 6); let f = await fightOf(p); console.log('réussis', JSON.stringify(f)); await p.shot('combo'); assert.ok(f.best >= 5 && f.energy === 100, 'a combo of five');
    await strike(p, -500, 1); await strike(p, 330, 1); await p.page.waitForTimeout(100); await p.shot('manque'); f = await fightOf(p); console.log('manqué', JSON.stringify(f.log.slice(6))); assert.ok(f.log.some(([r]) => r === 'trop tôt') && f.log.some(([r, e]) => r === 'trop tard' && e > 250) && f.energy < 100, 'a miss costs energy');
    await strike(p, 0, 80); await p.page.waitForSelector('#card:not([hidden])', { timeout: 90000 }); await p.shot('fin-gagnee'); console.log('fin', (await fightOf(p)).outcome); console.log(await p.page.evaluate(() => essai.report()));
    await p.click('toggle-panel'); await p.click('use-lag'); console.log(await p.page.textContent('#status'), await p.page.evaluate(() => essai.rules.lag)); await p.click('copy'); await p.page.waitForTimeout(300); console.log(await p.page.textContent('#status')); await p.click('defaults'); assert.deepEqual(await p.page.evaluate(() => [essai.rules.tolerance, essai.rules.lag]), [150, 0]); },
  async couchee(p) { await p.light(); await p.set({ energy: 6 }); await p.click('go'); await p.page.waitForFunction(() => essai.state.bed?.k === 1, null, { timeout: 90000 }); await p.light(false); await p.page.waitForTimeout(4000); await p.shot('couchee'); const f = await fightOf(p); assert.equal(f.outcome, 'couchee'); assert.equal(f.energy, 0);
    await p.click('card-close'); await p.page.waitForTimeout(800); await p.shot('couchee-2'); await p.click('go'); await p.page.waitForTimeout(500); assert.equal(await p.page.evaluate(() => essai.state.energy), 100); },
  async commandes(p) { await p.light(); await p.set({ command: 'sans-chrono' }); await p.click('go'); await strike(p, -1200, 3); await p.page.waitForTimeout(3000); let f = await fightOf(p); console.log('sans chrono', JSON.stringify(f.log)); assert.ok(f.hits >= 3); await p.click('leave'); await p.click('card-close');
    await p.set({ command: 'tempo-large', anywhere: true }); await p.click('go'); await p.page.waitForFunction(() => essai.state.fight.zones.length); await p.page.waitForFunction(() => { const z = essai.state.fight.zones[0]; return z && z.at - (essai.state.clock + performance.now() - essai.state.last) < 40; }, null, { polling: 4 }); await p.tap(195, 300); await p.page.waitForTimeout(400); f = await fightOf(p); console.log('tempo large, n’importe où', JSON.stringify(f.log)); assert.equal(f.hits, 1); },
  async reine(p) { await p.set({ foe: 'reine', queen: 2000 }); await p.click('go'); await p.page.waitForFunction(() => essai.state.fight?.zones.length === 2, null, { timeout: 60000 }); await p.page.waitForTimeout(600); await p.shot('reine'); },
  async vol(p) {
    const where = () => p.page.evaluate(() => { const { x, y, z, yaw, pitch, pace } = essai.self; return { x, y, z, yaw, pitch, pace }; });
    await p.click('mode-vol'); await p.page.waitForTimeout(1500); await p.shot('vol-depart'); let a = await where();
    await p.drag([290, 640], [335, 600], 2500); await p.shot('vol-manette'); let b = await where(); await p.send('touchEnd', []); console.log('manette', a, b); assert.ok(Math.sin(b.yaw - a.yaw) < -0.1 && b.y > a.y, 'stick right and up: turns right and climbs');
    await p.page.tap('[data-scheme=glisser]'); await p.page.waitForTimeout(600); a = await where(); await p.drag([250, 600], [170, 560], 1500); await p.shot('vol-glisser'); b = await where(); await p.send('touchEnd', []); console.log('glisser', a, b); assert.ok(Math.sin(b.yaw - a.yaw) > 0.2 && b.pitch > 0.1, 'drag left and up: turns left and climbs');
    await p.page.tap('[data-scheme=toucher]'); await p.page.waitForTimeout(600); await p.tap(120, 520); await p.page.waitForTimeout(300); const goal = await p.page.evaluate(() => essai.order.goal); await p.shot('vol-toucher'); await p.page.waitForFunction(() => { const { goal } = essai.order, s = essai.self; return Math.hypot(goal.x - s.x, goal.z - s.z) < 1.5; }, null, { timeout: 120000 }); console.log('toucher', goal, await where());
  },
  async parcours(p) { // a simulated thumb steers towards each hoop, so the course can be finished in every scheme
    await p.light(); await p.click('mode-vol');
    for (const scheme of ['manette', 'glisser', 'toucher']) {
      await p.page.tap(`[data-scheme=${scheme}]`); await p.page.waitForTimeout(300);
      await p.send('touchStart', [[195, 600]]); if (scheme === 'toucher') await p.send('touchEnd', []); let at = [195, 600];
      for (let i = 0; i < 900; i++) {
        const s = await p.page.evaluate(() => { const c = essai.course, h = c.hoops[c.next]; if (!h) return null; const q = h.userData.home, s = essai.self, w = Math.atan2(q.x - s.x, q.z - s.z) - s.yaw; return { turn: Math.atan2(Math.sin(w), Math.cos(w)), climb: Math.atan2(q.y - s.y, Math.hypot(q.x - s.x, q.z - s.z)), pitch: s.pitch, q: [q.x, q.y, q.z] }; });
        if (!s) break;
        if (scheme === 'manette') { at = [195 - Math.max(-56, Math.min(56, s.turn * 90)), 600 - Math.max(-56, Math.min(56, s.climb * 75))]; await p.send('touchMove', [at]); }
        if (scheme === 'glisser') { at = [at[0] - s.turn * 40, at[1] - (s.climb - s.pitch) * 40]; await p.send('touchMove', [at]); }
        if (scheme === 'toucher') await p.page.evaluate((q) => { essai.order.goal = { x: q[0], y: q[1], z: q[2] }; }, s.q);
        await p.page.waitForTimeout(60);
      }
      if (scheme !== 'toucher') await p.send('touchEnd', []); const runs = await p.page.evaluate((k) => essai.flights[k].runs, scheme); console.log('parcours', scheme, JSON.stringify(runs)); assert.equal(runs.length, 1);
    }
    await p.shot('parcours');
  },
  async bureau() { const p = await open(1280, 800); await p.set({ first: 2500 }); await p.page.click('#go'); await p.page.waitForFunction(() => essai.state.fight?.zones.length === 2, null, { timeout: 60000 }); await p.page.waitForTimeout(500); await p.shot('bureau'); await p.page.close(); },
};
let bad = 0;
for (const [name, run] of Object.entries(SCENARIOS)) {
  if (only.length ? !only.includes(name) : name === 'film' || name === 'planche') continue; strike.seen = [];
  const p = name === 'bureau' ? null : await open(); try { await run(p); console.log(`ok ${name}`); } catch (e) { bad++; console.log(`RATÉ ${name}: ${e.message}`); await p?.shot(`rate-${name}`).catch(() => {}); } await p?.page.close();
}
console.log([...new Set(log)].join('\n') || 'console: clean'); await browser.close(); process.exit(bad ? 1 : 0);
