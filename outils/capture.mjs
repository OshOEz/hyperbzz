// Opens the built site in a headless Chromium, takes pictures and fails on any console error.
//   npm run build && node outils/capture.mjs [--page mesure] [--perte-gpu]
// Needs a Chromium: CHROMIUM=<path>, or the one Playwright finds. Pictures go to fabrique/bruts/captures/, which git ignores.
// --perte-gpu takes the graphics card away once the picture is there, and checks that the page draws again.
// Software rendering, and no WebGPU without a screen: this sees the WebGL 2 fallback, and its frame times are not those of a phone.
import { mkdirSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

const { values: options } = parseArgs({ options: { page: { type: 'string' }, 'perte-gpu': { type: 'boolean' } } });
const PLACES = [600, 3600, 5700]; // metres from the start of the last six kilometres: woods, fields, the village
const SCREENS = { telephone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, bureau: { viewport: { width: 1280, height: 800 } } };

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url)), folder = path('../fabrique/bruts/captures/');
mkdirSync(folder, { recursive: true });
const server = await preview({ configFile: path('../moteur/vite.config.ts'), preview: { port: 0, host: '127.0.0.1' } });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
const problems = [];

async function open(screen, from) {
  const page = await (await browser.newContext({ ...SCREENS[screen], locale: 'fr-FR' })).newPage();
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  page.on('pageerror', (e) => problems.push(e.stack ?? e.message));
  page.on('requestfailed', (r) => { if (!r.failure()?.errorText.includes('ABORTED')) problems.push(`${r.url()}: ${r.failure()?.errorText}`); });
  await page.addInitScript(() => {
    // Keeps the graphics card within reach, to take it away.
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { const context = get.call(this, kind, ...rest); if (kind === 'webgl2') globalThis.card = context; return context; };
    // Software rendering is slower than the frame loop: without this brake the queue grows until the graphics process dies.
    const next = globalThis.requestAnimationFrame.bind(globalThis), pixel = new Uint8Array(4);
    globalThis.requestAnimationFrame = (draw) => next((time) => { draw(time); const gl = globalThis.card; if (gl && !gl.isContextLost()) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel); });
  });
  await page.goto(`${server.resolvedUrls.local[0]}?${new URLSearchParams({ ...(options.page && { page: options.page }), depart: from })}`);
  await ready(page);
  return page;
}
const ready = async (page) => { await page.waitForSelector('#stage[data-tiles=ready]', { timeout: 180_000 }).catch(() => problems.push(`the tiles never came: ${page.url()}`)); await page.waitForTimeout(3000); };
/** How many different colours a coarse reading of the picture finds: an empty canvas has one. */
const colours = async (page) => {
  const png = (await page.screenshot({ timeout: 120_000 })).toString('base64');
  return page.evaluate(async (data) => {
    const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width: 40, height: 40 }), context = canvas.getContext('2d');
    context.drawImage(image, 0, 0, 40, 40);
    const seen = new Set(), { data: p } = context.getImageData(0, 0, 40, 20); // the upper half: the panel may cover the lower one
    for (let i = 0; i < p.length; i += 4) seen.add((p[i] >> 4) * 256 + (p[i + 1] >> 4) * 16 + (p[i + 2] >> 4));
    return seen.size;
  }, png);
};

if (options['perte-gpu']) {
  const page = await open('telephone', PLACES[1]);
  await page.evaluate(() => { globalThis.lost = globalThis.card; globalThis.lost.getExtension('WEBGL_lose_context').loseContext(); });
  await page.waitForFunction(() => globalThis.card !== globalThis.lost, null, { timeout: 30_000 }).catch(() => problems.push('no new engine after the loss'));
  await ready(page);
  const seen = await colours(page);
  if (seen < 8) problems.push(`after the loss, the picture has ${seen} colour(s)`);
  await page.screenshot({ path: `${folder}perte-gpu.png`, timeout: 120_000 });
  console.log(`perte-gpu: ${seen} colours after the loss`);
} else {
  for (const screen of Object.keys(SCREENS)) for (const from of PLACES) {
    const page = await open(screen, from), name = `${options.page ?? 'vol'}-${screen}-${from}`;
    if (await colours(page) < 8) problems.push(`${name}: the picture is empty`);
    await page.screenshot({ path: `${folder}${name}.png`, timeout: 120_000 });
    console.log(name, (await page.locator('#bench').innerText().catch(() => '')).replace(/\s*\n\s*/g, ' | '));
    await page.context().close();
  }
}
await browser.close();
await server.close();
if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exit(1); }
console.log('console: no error');
