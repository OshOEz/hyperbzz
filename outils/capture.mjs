// Opens the built site in a headless Chromium, takes pictures and fails on any console error.
//   npm run build && node outils/capture.mjs [--page mesure | --page demo] [--perte-gpu | --veille | --webgpu]
// Needs a Chromium: CHROMIUM=<path>, or the one Playwright finds. Pictures go to fabrique/bruts/captures/, which git ignores.
// --perte-gpu takes the graphics card away twice, and checks that the page draws again with one animation loop alive.
// --veille puts the measurement page to sleep for 20 seconds, and checks that the bee did not fly meanwhile.
// --page demo follows the demonstration through both days, on a phone and on a desktop, and checks where each one ends. Before each picture
// of the landscape the day stands still until every tile is there: at ×30 she flies on faster than software rendering prepares them.
// --webgpu flies the measurement page in WebGPU, turns the phone on its side and back, and fails if the graphics card is asked for a
// pipeline or a shader while the picture is on show, or for anything at all while no tile is on its way.
// Software rendering: its frame times are not those of a phone. Without --webgpu, this sees the WebGL 2 fallback.
import { mkdirSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

const { values: options } = parseArgs({ options: { page: { type: 'string' }, 'perte-gpu': { type: 'boolean' }, veille: { type: 'boolean' }, webgpu: { type: 'boolean' } } });
const PLACES = [600, 3600, 5700]; // metres from the start of the last six kilometres: woods, fields, the village
const SCREENS = { telephone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, bureau: { viewport: { width: 1280, height: 800 } } };

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url)), folder = path('../fabrique/bruts/captures/');
mkdirSync(folder, { recursive: true });
const server = await preview({ configFile: path('../moteur/vite.config.ts'), preview: { port: 0, host: '127.0.0.1' } });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: [...(options.webgpu ? ['--enable-unsafe-webgpu', '--use-webgpu-adapter=swiftshader'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']), '--disable-dev-shm-usage'] });
const problems = [];

async function open(screen, from) {
  const page = await (await browser.newContext({ ...SCREENS[screen], locale: 'fr-FR' })).newPage();
  page.on('console', (m) => { if (m.type() === 'error' || /given up after/.test(m.text())) problems.push(m.text()); }); // a tile given up is no error for the page, and it no longer waits for it
  page.on('pageerror', (e) => problems.push(e.stack ?? e.message));
  page.on('requestfailed', (r) => { if (!r.failure()?.errorText.includes('ABORTED')) problems.push(`${r.url()}: ${r.failure()?.errorText}`); });
  await page.addInitScript(() => {
    // Keeps the graphics card within reach, to take it away.
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { const context = get.call(this, kind, ...rest); if (kind === 'webgl2') globalThis.card = context; return context; };
    // A shader compiled while the picture is on show would stop a phone: `late` counts them.
    const link = WebGL2RenderingContext.prototype.linkProgram;
    globalThis.late = 0;
    WebGL2RenderingContext.prototype.linkProgram = function (program) { if (!document.querySelector('#stage').hidden) globalThis.late++; return link.call(this, program); };
    // Software rendering is slower than the frame loop: without this brake the queue grows until the graphics process dies.
    // Each loop has exactly one request waiting, and three.js adds some while it compiles. `asleep` holds them all, as a locked phone does;
    // `still` goes on drawing the same instant.
    const next = globalThis.requestAnimationFrame.bind(globalThis), pixel = new Uint8Array(4), waiting = globalThis.waiting = new Set();
    let last = 0, before = 0, stood = 0;
    globalThis.requestAnimationFrame = (draw) => {
      const id = ++last, serve = (time) => {
        if (globalThis.asleep) return next(serve);
        if (!waiting.delete(id)) return;
        if (globalThis.still) stood += time - before;
        before = time;
        draw(time - stood);
        const gl = globalThis.card; if (gl && !gl.isContextLost()) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      };
      waiting.add(id); next(serve);
      return id;
    };
    globalThis.cancelAnimationFrame = (id) => { waiting.delete(id); };
    Object.defineProperty(document, 'hidden', { get: () => !!globalThis.asleep });
    // Refused at first, as in an isolated frame, then granted.
    const request = async () => { if (!globalThis.granted) throw new DOMException('refused', 'NotAllowedError'); return Object.assign(new EventTarget(), { released: false, release: async () => {} }); };
    Object.defineProperty(navigator, 'wakeLock', { value: { request } });
  });
  if (options.webgpu) await page.addInitScript(watchWebGPU);
  if (options.page === 'demo') await page.addInitScript(() => { globalThis.still = true; });
  await page.goto(`${server.resolvedUrls.local[0]}${options.page === 'demo' ? '#demo' : `?${new URLSearchParams({ ...(options.page && { page: options.page }), depart: from })}`}`);
  await ready(page);
  return page;
}
/** Runs in the page, before it. Every picture is half a second after the last one: a flight then has the same pictures on any machine. */
function watchWebGPU() {
  const STEP = 500, context = GPUCanvasContext.prototype, asked = globalThis.asked = { pictures: 0, checked: 0, shaders: [], idle: [], emptied: 0 };
  let ours = false, frame = [];
  // Presenting a canvas kills the software GPU process, although WebGPU works: the page draws into an ordinary texture instead.
  context.configure = function (settings) { this.settings = settings; };
  context.unconfigure = () => {};
  context.getCurrentTexture = function () {
    const { width, height } = this.canvas, { device, format } = this.settings;
    if (this.device !== device || this.texture.width !== width || this.texture.height !== height) {
      ours = true;
      this.texture = device.createTexture({ size: [width, height], format, usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC | GPUTextureUsage.TEXTURE_BINDING });
      ours = false;
      this.device = globalThis.gpu = device;
      globalThis.shown = this.texture;
    }
    return this.texture;
  };
  const stage = () => document.querySelector('#stage'), onShow = () => stage() && !stage().hidden;
  for (const name of Object.getOwnPropertyNames(GPUDevice.prototype).filter((key) => /^create(?!CommandEncoder|RenderBundle)/.test(key))) {
    const create = GPUDevice.prototype[name];
    GPUDevice.prototype[name] = function (what) {
      if (!ours && onShow()) (/Pipeline(Async)?$|Shader/.test(name) ? asked.shaders : frame).push(`${name} ${what?.label ?? ''}`.trim());
      return create.call(this, what);
    };
  }
  const width = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'width');
  Object.defineProperty(HTMLCanvasElement.prototype, 'width', { ...width, set(value) { if (this.id === 'stage' && onShow()) asked.emptied++; width.set.call(this, value); } });
  const next = globalThis.requestAnimationFrame;
  const known = new WeakSet();
  let time = 0, idle = false;
  globalThis.requestAnimationFrame = (draw) => next(async () => {
    await globalThis.gpu?.queue.onSubmittedWorkDone(); // the brake
    if (known.has(draw)) { // the loop asks for the same function every time, a tile being compiled for a new one
      // Everything since the last picture, when no tile was on its way before nor after: nothing had to be created.
      const ready = stage()?.dataset.tiles === 'ready';
      if (idle && ready && !asked.turning) { asked.checked++; asked.idle.push(...frame); }
      idle = ready; frame = []; time += STEP; asked.pictures++;
    }
    known.add(draw);
    draw(time);
  });
  /** The picture as a data URL. */
  globalThis.readPicture = async () => {
    const { shown, gpu } = globalThis, { width, height } = shown, row = Math.ceil(width / 64) * 256, image = new ImageData(width, height), swapped = shown.format.startsWith('bgra');
    ours = true;
    const buffer = gpu.createBuffer({ size: row * height, usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ });
    ours = false;
    const encoder = gpu.createCommandEncoder();
    encoder.copyTextureToBuffer({ texture: shown }, { buffer, bytesPerRow: row }, [width, height]); gpu.queue.submit([encoder.finish()]); await buffer.mapAsync(GPUMapMode.READ);
    const from = new Uint8Array(buffer.getMappedRange());
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) { const a = y * row + x * 4; image.data.set([from[a + (swapped ? 2 : 0)], from[a + 1], from[a + (swapped ? 0 : 2)], 255], (y * width + x) * 4); }
    const canvas = Object.assign(document.createElement('canvas'), { width, height }); canvas.getContext('2d').putImageData(image, 0, 0);
    return canvas.toDataURL();
  };
}
const checkShaders = async (page, name) => { const late = await page.evaluate(() => globalThis.late); if (late) problems.push(`${name}: ${late} shader(s) compiled after the first picture`); };
const ready = async (page) => { await page.waitForSelector('#stage[data-tiles=ready]', { timeout: 180_000 }).catch(() => problems.push(`the tiles never came: ${page.url()}`)); await page.waitForTimeout(3000); };
/** How many different colours a coarse reading of the picture finds: an empty canvas has one. */
const colours = async (page, png) => {
  png ??= (await page.screenshot({ timeout: 120_000 })).toString('base64');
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
  for (const time of ['first', 'second']) {
    await page.evaluate(() => { globalThis.lost = globalThis.card; globalThis.lost.getExtension('WEBGL_lose_context').loseContext(); });
    await page.waitForFunction(() => globalThis.card !== globalThis.lost, null, { timeout: 30_000 }).catch(() => problems.push(`no new engine after the ${time} loss`));
    await ready(page);
  }
  // three.js asks for frames of its own while it compiles, to pause or to poll a shader. They come and go, a loop always has its
  // request waiting: the smallest of several counts is the number of loops.
  const loops = await page.evaluate(async () => { let least = Infinity; for (let i = 0; i < 40; i++) { least = Math.min(least, waiting.size); await new Promise((done) => setTimeout(done, 100)); } return least; });
  if (loops !== 1) problems.push(`after two losses, ${loops} animation loops are alive`);
  await checkShaders(page, 'perte-gpu');
  const seen = await colours(page);
  if (seen < 8) problems.push(`after two losses, the picture has ${seen} colour(s)`);
  await page.screenshot({ path: `${folder}perte-gpu.png`, timeout: 120_000 });
  // A third loss, and no card any more: the page must say so. The browser's own errors are expected here.
  const known = problems.length;
  await page.evaluate(() => { HTMLCanvasElement.prototype.getContext = () => null; globalThis.card.getExtension('WEBGL_lose_context').loseContext(); });
  const told = await page.locator('#engine', { hasText: 'pas pu s’ouvrir' }).waitFor({ timeout: 30_000 }).then(() => true, () => false);
  problems.length = known;
  if (!told) problems.push('no engine after a loss, and the page does not say so');
  console.log(`perte-gpu: ${seen} colours and ${loops} animation loop(s) after two losses`);
} else if (options.veille) {
  options.page = 'mesure';
  const page = await open('telephone', 0), warning = page.locator('#awake'), state = page.locator('#bench [role=status]').first();
  const km = async () => Number(/([\d,]+) km/.exec(await state.innerText())?.[1].replace(',', '.'));
  if (!await warning.isVisible()) problems.push('the wake lock is refused, and the page does not say so');
  await page.locator('#bench button').first().click();
  await page.waitForFunction(() => /×20 :/.test(document.querySelector('#bench [role=status]').textContent), null, { polling: 500, timeout: 60_000 });
  const before = await km();
  await page.evaluate(() => { globalThis.asleep = true; document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(20_000); // 2.8 km at ×20
  await page.evaluate(() => { globalThis.asleep = false; globalThis.granted = true; document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(3000);
  const flown = await km() - before;
  if (!(flown < 1.5)) problems.push(`she flew ${flown} km around a sleep of 20 s`);
  if (await warning.isVisible()) problems.push('the wake lock is granted, and the page still asks for it');
  console.log(`veille: ${flown.toFixed(1)} km around the sleep |`, (await page.locator('#bench').innerText()).replace(/\s*\n\s*/g, ' | '));
} else if (options.webgpu) {
  options.page = 'mesure';
  Object.assign(SCREENS.telephone, { viewport: { width: 390, height: 651 }, deviceScaleFactor: 1 }); // few pixels: nothing here depends on them
  // The last kilometre, for its village and its woods, then the six kilometres at ×20.
  const page = await open('telephone', 5000), state = page.locator('#bench [role=status]').first(), size = page.viewportSize();
  if (!/WebGPU/.test(await page.locator('#bench').innerText())) problems.push('webgpu: the page draws with another engine');
  const several = (list) => Object.entries(Object.groupBy(list, (what) => what)).map(([what, all]) => `${all.length} ${what}`).join(', ');
  const turn = async (to) => { // Leaves the textures of the new size out of the count: a picture of another size needs them.
    await page.evaluate(() => { asked.turning = true; asked.emptied = 0; });
    await page.setViewportSize(to);
    await page.waitForFunction((from) => asked.pictures > from + 4, await page.evaluate(() => asked.pictures), { polling: 200, timeout: 60_000 });
    const emptied = await page.evaluate(() => { dispatchEvent(new Event('resize')); asked.turning = false; return asked.emptied; });
    if (emptied !== 1) problems.push(`webgpu: a turn to ${to.width} × ${to.height} empties the canvas ${emptied} times`);
  };
  await turn({ width: 844, height: 340 });
  await turn(size);
  const picture = (await page.evaluate(() => readPicture())).split(',')[1];
  writeFileSync(`${folder}webgpu.png`, Buffer.from(picture, 'base64'));
  if (await colours(page, picture) < 8) problems.push('webgpu: the picture is empty');
  await page.waitForFunction(() => /terminée/.test(document.querySelector('#bench [role=status]').textContent), null, { polling: 500, timeout: 900_000 }).catch(() => problems.push('webgpu: the measure never ended'));
  const { shaders, idle, pictures, checked } = await page.evaluate(() => asked);
  if (shaders.length) problems.push(`webgpu: compiled while the picture is on show: ${several(shaders)}`);
  if (idle.length) problems.push(`webgpu: created while no tile was on its way: ${several(idle)}`);
  if (checked < 50) problems.push(`webgpu: no tile was on its way in ${checked} of ${pictures} pictures only: the other objects were hardly checked`);
  console.log(`webgpu: ${shaders.length} shader(s) or pipeline(s) out of place in ${pictures} pictures, ${idle.length} other object(s) in the ${checked} with no tile on its way |`, await state.innerText(), '|', (await page.locator('#bench').innerText()).replace(/\s*\n\s*/g, ' | '));
} else if (options.page === 'demo') {
  for (const screen of Object.keys(SCREENS)) {
    const page = await open(screen), text = () => page.locator('#demo div').innerText();
    // Leaves the frames held after each picture: the day would go on in the meantime. `end`: what the page says then, over the landscape.
    const picture = async (name, hour, end) => {
      await page.evaluate(() => { globalThis.asleep = globalThis.still = false; });
      const there = await page.waitForFunction(([hour, end]) => {
        const at = document.querySelector('#demo strong').textContent, view = document.querySelector('#demo').className;
        return globalThis.still = at >= hour && (!end || (view === 'near' && document.querySelector('#demo [role=status]').textContent.includes(end)));
      }, [hour, end], { polling: 20, timeout: 400_000 }).catch(() => null);
      if (!there) problems.push(`${screen}, ${name}: never came: ${await text()}`);
      if (end) await ready(page);
      await page.evaluate(() => { globalThis.asleep = true; });
      if (end && await colours(page) < 8) problems.push(`${screen}, ${name}: the picture is empty`);
      await page.screenshot({ path: `${folder}demo-${screen}-${name}.png`, timeout: 120_000 });
      console.log(`demo-${screen}-${name}`, (await text()).replace(/\s*\n\s*/g, ' | '));
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (wide > 0) problems.push(`${screen}: the page is ${wide} px too wide`);
    };
    await picture('vent-vol', '21:14', 'elle vole');
    await picture('vent-pose', '21:23', 'soleil est couché');
    await picture('vent-crepuscule', '22:00', 'soleil est couché');
    await page.evaluate(() => document.querySelector('#demo button').click()); // Playwright's own click waits for a frame
    await picture('calme-carte', '09:00');
    await picture('calme-vol', '14:52', 'elle vole');
    await picture('calme-arrivee', '15:00', 'arrivée');
    await picture('calme-soir', '20:30', 'arrivée');
    await page.context().close();
  }
} else {
  for (const screen of Object.keys(SCREENS)) for (const from of PLACES) {
    const page = await open(screen, from), name = `${options.page ?? 'vol'}-${screen}-${from}`;
    if (await colours(page) < 8) problems.push(`${name}: the picture is empty`);
    await page.screenshot({ path: `${folder}${name}.png`, timeout: 120_000 });
    await checkShaders(page, name);
    console.log(name, (await page.locator('#bench').innerText().catch(() => '')).replace(/\s*\n\s*/g, ' | '));
    await page.context().close();
  }
  if (options.page === 'mesure') {
    // Fifty metres, then the six kilometres at ×20, to the end: every frame is long here, so the list must be full and stay still.
    const page = await open('telephone', 5950), list = page.locator('#bench p');
    await page.waitForFunction(() => /terminée/.test(document.querySelector('#bench [role=status]').textContent), null, { polling: 500, timeout: 400_000 }).catch(() => problems.push('the measure never ended'));
    const rows = (await list.allInnerTexts()).filter((text) => /, km /.test(text));
    if (rows.length !== 30 || !rows.some((text) => /niveau \d( |$)/.test(text)) || !rows.some((text) => /en préparation/.test(text))) problems.push(`the list of long frames is not complete: ${rows.join(' / ')}`);
    const peaks = (await page.locator('#bench tr').allInnerTexts()).filter((text) => /maximum/.test(text));
    if (peaks.length !== 2 || !peaks.every((text) => text.match(/\(km\s31\d,\d\d, 390\s×\s844\)/g)?.length === 2)) problems.push(`the maxima do not say where they were met: ${peaks.join(' / ')}`);
    await page.screenshot({ path: `${folder}mesure-fin.png`, timeout: 120_000 });
    await checkShaders(page, 'mesure-fin');
    console.log('mesure-fin', (await page.locator('#bench').innerText()).replace(/\s*\n\s*/g, ' | '));
    await page.context().close();
  }
}
await browser.close();
await server.close();
if (problems.length) { console.error([...new Set(problems)].join('\n')); process.exit(1); }
console.log('console: no error');
