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
/** Touches the oldest circle `delay` ms after its best moment, `times` times. */
async function strike(p, delay, times) {
  for (let i = 0; i < times; i++) {
    const at = await p.page.waitForFunction(({ delay, seen }) => { const f = essai.state.fight; if (!f || f.outcome) return 'fini'; const z = essai.aimed && !seen.includes(essai.aimed.at) ? essai.aimed : f.zones.filter((q) => !seen.includes(q.at)).sort((a, b) => a.at - b.at)[0]; essai.aimed = z; const left = z && z.at + delay - (essai.state.clock + performance.now() - essai.state.last); return z && left < 25 ? [...essai.slot(z.place), z.at] : null; }, { delay, seen: strike.seen ?? [] }, { polling: 4, timeout: 90000 }).then((h) => h.jsonValue());
    if (at === 'fini') return; (strike.seen ??= []).push(at[2]); await p.tap(at[0], at[1]);
  }
}
const fightOf = (p) => p.page.evaluate(() => { const f = essai.fights.at(-1).fight; return { outcome: f.outcome, hits: f.hits, misses: f.misses, best: f.best, energy: f.energy, combo: f.combo, log: f.log.map((q) => [q.result, q.err && Math.round(q.err), q.px, +(q.handler ?? 0).toFixed(1)]) }; });

const SCENARIOS = {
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
  if (only.length && !only.includes(name)) continue; strike.seen = [];
  const p = name === 'bureau' ? null : await open(); try { await run(p); console.log(`ok ${name}`); } catch (e) { bad++; console.log(`RATÉ ${name}: ${e.message}`); await p?.shot(`rate-${name}`).catch(() => {}); } await p?.page.close();
}
console.log([...new Set(log)].join('\n') || 'console: clean'); await browser.close(); process.exit(bad ? 1 : 0);
