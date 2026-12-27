// Headless check: node outils/capture.mjs <url> <folder> <width> <height> '{ "webgpu": false, "shots": [{ "name", "at", "paused", "panel", "model", "flat", "hat", "boots", "yaw", "pitch", "zoom", "top", "bare", "wait", "eval" }] }'
// Needs CHROMIUM = path of a Chromium, and the playwright-core of ../e1-rendu (npm install there).
// Prints every console message, every error and the live counters. Writes one PNG per shot.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
const { chromium } = createRequire(new URL('../../e1-rendu/package.json', import.meta.url))('playwright-core');
const [url, folder, w = '390', h = '844', json = '{"shots":[{"name":"essai"}]}'] = process.argv.slice(2), o = JSON.parse(json);
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM,
  args: o.webgpu ? ['--enable-unsafe-webgpu', '--use-webgpu-adapter=swiftshader'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: o.dpr ?? (+w < 600 ? 2 : 1), hasTouch: +w < 600, isMobile: +w < 600 });
// Presenting a WebGPU canvas crashes the software GPU process of this Chromium, although WebGPU itself works. So the
// canvas texture is swapped for an ordinary one, read back below: the page runs its real WebGPU path, unchanged.
if (o.webgpu) await page.addInitScript(() => {
  const P = globalThis.GPUCanvasContext?.prototype; if (!P) return;
  P.configure = function (c) { this.cfg = c; }; P.unconfigure = function () { this.cfg = null; };
  P.getCurrentTexture = function () {
    const { width, height } = this.canvas, t = this.tex;
    if (!t || t.width !== width || t.height !== height || this.dev !== this.cfg.device) { this.dev = this.cfg.device; this.tex = this.dev.createTexture({ size: [width, height], format: this.cfg.format, usage: 0x10 | 0x1 | 0x4 | 0x2 }); }
    globalThis.fakeCanvas = this; return this.tex;
  };
  globalThis.readBack = async () => {
    const { tex, dev, cfg } = globalThis.fakeCanvas, w = tex.width, h = tex.height, row = Math.ceil((w * 4) / 256) * 256;
    const buf = dev.createBuffer({ size: row * h, usage: 0x1 | 0x8 }), enc = dev.createCommandEncoder();
    enc.copyTextureToBuffer({ texture: tex }, { buffer: buf, bytesPerRow: row }, [w, h]); dev.queue.submit([enc.finish()]); await buf.mapAsync(1);
    const src = new Uint8Array(buf.getMappedRange()), img = new ImageData(w, h), swap = cfg.format.startsWith('bgra');
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = y * row + x * 4, b = (y * w + x) * 4; img.data[b] = src[a + (swap ? 2 : 0)]; img.data[b + 1] = src[a + 1]; img.data[b + 2] = src[a + (swap ? 0 : 2)]; img.data[b + 3] = 255; }
    const c = Object.assign(document.createElement('canvas'), { width: w, height: h }); c.getContext('2d').putImageData(img, 0, 0); return c.toDataURL('image/png').split(',')[1];
  };
});
// Software rendering is slower than the frame loop: without this brake the queue grows until the GPU process dies.
await page.addInitScript(() => {
  const raf = globalThis.requestAnimationFrame.bind(globalThis), px = new Uint8Array(4);
  globalThis.requestAnimationFrame = (cb) => raf(async (t) => {
    await globalThis.fakeCanvas?.dev?.queue.onSubmittedWorkDone();
    cb(performance.now());
    const gl = globalThis.essai?.renderer?.backend?.gl; if (gl) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  });
});
const log = []; page.on('console', (m) => log.push(`${m.type()}: ${m.text().slice(0, 1200)}`)); page.on('pageerror', (e) => log.push(`pageerror: ${e.stack?.slice(0, 1500)}`)); page.on('requestfailed', (r) => log.push(`requestfailed: ${r.url()}`));
await page.goto(url);
await page.waitForFunction(() => globalThis.essai || document.querySelector('#loading:not(.done) p')?.textContent.startsWith('Le '), null, { timeout: 170000 }).catch((e) => log.push(`timeout: ${e.message}`));
for (const shot of await page.evaluate(() => !!globalThis.essai) ? o.shots : []) {
  await page.evaluate((s) => {
    const E = globalThis.essai, el = (id) => document.getElementById(id), box = (id, on) => { if (on != null && el(id).checked !== on) el(id).click(); };
    if (s.paused != null && s.paused !== E.state.paused) el('pause').click();
    if (s.panel != null && s.panel === el('panel').hidden) el('toggle-panel').click();
    if (s.model) document.querySelector(`input[value="${s.model}"]`).click();
    box('flat', s.flat); box('hat', s.hat); box('boots', s.boots);
    if (s.at != null) { E.state.travelled = E.state.shown = s.at; E.state.anchor = null; }
    for (const k of ['yaw', 'pitch']) if (s[k] != null) E.state[k] = s[k];
    if (s.zoom) E.state.wantedZoom = E.state.zoom = s.zoom;
    for (const e of document.querySelectorAll('header, nav, #hint, #credit')) e.style.visibility = s.bare ? 'hidden' : '';
    if (s.top) { // the whole tile from above, to lay next to controle.jpg
      E.world.scene.traverse((m) => { if (m.isInstancedMesh && m.count === 26 && !m.frustumCulled) m.visible = false; }); // clouds
      const cam = new E.THREE.OrthographicCamera(-1000, 1000, 500, -500, 10, 3000), world = E.world; cam.position.set(0, 1500, 0); cam.up.set(0, 0, -1); cam.lookAt(0, 0, 0); cam.updateMatrixWorld();
      E.renderer.setAnimationLoop(() => { world.scene.fogNode = null; world.update(0, cam, new E.THREE.Vector3()); E.renderer.render(world.scene, cam); });
    }
  }, shot);
  await page.waitForTimeout(shot.wait ?? 5000);
  if (shot.eval) console.log('eval', JSON.stringify(await page.evaluate(shot.eval)));
  console.log(shot.name, JSON.stringify(await page.evaluate(() => ({ webgpu: globalThis.essai.renderer.backend.isWebGPUBackend === true, pose: globalThis.essai.bee.pose, ...globalThis.essai.info }))));
  if (o.webgpu) writeFileSync(`${folder}/${shot.name}.png`, Buffer.from(await page.evaluate(() => globalThis.readBack()), 'base64'));
  else await page.screenshot({ path: `${folder}/${shot.name}.png`, timeout: 120000 }).catch((e) => log.push(e.message));
}
console.log([...new Set(log)].join('\n') || 'console: clean');
await browser.close();
