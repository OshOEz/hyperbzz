// Headless check of the bench, on the WebGL2 fallback: node outils/bench-check.mjs
// Needs `npm install` and a Chromium: set CHROMIUM to its path. The page is unchanged, but its long timers are shortened and
// nothing is drawn once it is ready: software rendering takes over a second an image, and this checks the bench, not the picture.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { chromium } from 'playwright-core';

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' };
const site = new URL('../site/', import.meta.url), three = new URL('../node_modules/three/', import.meta.url);
const server = createServer(async (q, r) => {
  const path = new URL(q.url, 'http://x').pathname.slice(1) || 'index.html';
  try { const body = await readFile(new URL(path, site)); r.writeHead(200, { 'content-type': TYPES[extname(path)] }).end(body); } catch { r.writeHead(404).end(); }
}).listen(0, '127.0.0.1');
await new Promise((ok) => server.once('listening', ok));
const url = `http://127.0.0.1:${server.address().port}/?webgl`;
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

async function open(init) {
  const page = await (await browser.newContext({ viewport: { width: 240, height: 320 } })).newPage();
  page.setDefaultTimeout(400000); page.errors = []; page.on('pageerror', (e) => page.errors.push(e.message));
  await page.route('https://cdn.jsdelivr.net/npm/three@0.188.0/**', async (r) => r.fulfill({ contentType: 'text/javascript', body: await readFile(new URL(new URL(r.request().url()).pathname.replace('/npm/three@0.188.0/', ''), three)) }));
  await page.addInitScript(() => {
    const later = globalThis.setTimeout.bind(globalThis), raf = globalThis.requestAnimationFrame.bind(globalThis), px = new Uint8Array(4);
    globalThis.setTimeout = (f, ms, ...a) => later(f, ms >= 1000 ? ms / 3 : ms, ...a);
    // Software rendering is slower than the frame loop: reading a pixel back keeps the queue from growing.
    globalThis.requestAnimationFrame = (cb) => raf((t) => { cb(t); const gl = globalThis.hyperbzz?.renderer?.backend?.gl; if (gl) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); });
    navigator.clipboard.writeText = async (t) => { globalThis.copied = t; };
  });
  if (init) await page.addInitScript(init);
  await page.goto(url); await ready(page); return page;
}
const ready = async (page) => { await page.waitForFunction(() => globalThis.hyperbzz?.world && document.querySelector('#loading.done')); await page.evaluate(() => { globalThis.hyperbzz.renderer.render = () => {}; }); await page.click('#toggle-panel'); };
const copy = async (page) => { await page.click('#copy'); return page.evaluate(() => globalThis.copied); };
const reach = (page, step) => page.waitForFunction((n) => globalThis.hyperbzz.results?.step >= n || globalThis.hyperbzz.results?.reason, step);
const rows = (text) => text.split('\n').filter((l) => /^[a-z]+ \| -?\d/.test(l)).length;

try {
  // (a) A whole bench.
  let page = await open(), text = await copy(page);
  assert.match(text, /Mesure par technique : pas encore lancée\.$/);
  await page.evaluate(() => { const e = document.getElementById('scale'); e.value = 3; e.oninput(); }); // close enough to the 6 Mpx limit to reach it
  await page.click('#bench'); await reach(page, 2);
  assert.match(await copy(page), /Mesure par technique : en cours \(\d+ sur 13\)/);
  await page.waitForFunction(() => !document.getElementById('bench').disabled);
  text = await copy(page); console.log(`--- a\n${text}`);
  assert.match(text, /Mesure par technique : terminée\./); assert.match(text, /Départ \(/); assert.match(text, /En charge \((5\.9|6\.0)\d Mpx/); assert.match(text, /La cadence (n’)?est/);
  assert.equal(rows(text), 11); assert.equal(await page.evaluate(() => sessionStorage.length), 0); assert.deepEqual(page.errors, []);
  await page.context().close();

  // (b) The page leaves the screen: the bench waits, then takes the sample again and goes on.
  page = await open(); await page.click('#bench'); await reach(page, 4);
  const hide = (on) => page.evaluate((v) => { Object.defineProperty(document, 'hidden', { configurable: true, value: v }); document.dispatchEvent(new Event('visibilitychange')); }, on);
  await hide(true); const at = await page.evaluate(() => globalThis.hyperbzz.results.step); await page.waitForTimeout(6000);
  assert.equal(await page.evaluate(() => globalThis.hyperbzz.results.step), at, 'the bench must wait while the page is hidden');
  await hide(false); await reach(page, at + 1); text = await copy(page); console.log(`--- b\n${text}`);
  assert.match(text, /en cours/); assert.match(text, /Échantillons repris après une sortie de la page : 1/);

  // (c) The page reloads in the middle of that same bench: the reason and the rows survive.
  await page.reload(); await ready(page); text = await copy(page); console.log(`--- c\n${text}`);
  assert.match(text, /interrompue : la page a été rechargée pendant la mesure, à l’étape \d+ sur 13/); assert.ok(rows(text) >= at - 2);
  assert.deepEqual(page.errors, []); await page.context().close();

  // (d) The graphics card is lost: the reason is copied, on the spot and after the reload the page asks for.
  page = await open(); await page.click('#bench'); await reach(page, 4);
  await page.evaluate(() => globalThis.hyperbzz.renderer.backend.gl.getExtension('WEBGL_lose_context').loseContext());
  await page.waitForFunction(() => globalThis.hyperbzz.results.reason); text = await copy(page); console.log(`--- d\n${text}`);
  assert.match(text, /interrompue : le moteur a perdu la carte graphique \(.+\), à l’étape \d+ sur 13/); assert.ok(rows(text) >= 1);
  await page.reload(); await ready(page); assert.match(await copy(page), /perdu la carte graphique/);
  assert.deepEqual(page.errors, []); await page.context().close();

  // (e) The storage is refused, as in an isolated frame: the bench still runs.
  page = await open(() => Object.defineProperty(globalThis, 'sessionStorage', { get() { throw new DOMException('refused', 'SecurityError'); } }));
  await page.click('#bench'); await reach(page, 3); assert.match(await copy(page), /en cours \(\d+ sur 13\)/); assert.deepEqual(page.errors, []);
  console.log('bench-check: all good');
} finally { await browser.close(); server.close(); }
