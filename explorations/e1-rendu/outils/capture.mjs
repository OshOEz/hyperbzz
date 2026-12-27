// Headless check: node outils/capture.mjs <url> <out.png> [width] [height] [json of { at, paused, hour, flags, wait, panel, yaw, pitch, zoom, webgpu }, or { shots: [{ name, ... }] }]
// Needs a Chromium: set CHROMIUM to its path. Prints every console warning, every error and the live counters.
import { chromium } from 'playwright-core';
import { writeFileSync } from 'node:fs';
const [url, out, w = '390', h = '844', json = '{}'] = process.argv.slice(2), o = JSON.parse(json);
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
// { fast: 4 } makes the page believe the machine is 4 times faster, to rehearse the bench without a real GPU.
if (o.fast) await page.addInitScript((k) => {
  const now = performance.now.bind(performance), later = globalThis.setTimeout.bind(globalThis);
  performance.now = () => now() / k; globalThis.setTimeout = (f, ms, ...a) => later(f, ms * k, ...a);
}, o.fast);
// Software rendering is slower than the frame loop: without this brake the queue grows until the GPU process dies.
await page.addInitScript(() => {
  const raf = globalThis.requestAnimationFrame.bind(globalThis), px = new Uint8Array(4);
  globalThis.requestAnimationFrame = (cb) => raf(async (t) => {
    await globalThis.fakeCanvas?.dev?.queue.onSubmittedWorkDone();
    cb(performance.now());
    const gl = globalThis.hyperbzz?.renderer?.backend?.gl; if (gl) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  });
});
const log = []; page.on('console', (m) => log.push(`${m.type()}: ${m.text().slice(0, 1200)}`)); page.on('pageerror', (e) => log.push(`pageerror: ${e.stack?.slice(0, 1500)}`)); page.on('requestfailed', (r) => log.push(`requestfailed: ${r.url()}`));
await page.goto(url);
const ready = await page.waitForFunction(() => globalThis.hyperbzz?.world || document.querySelector('#loading:not(.done) p')?.textContent.startsWith('Le '), null, { timeout: 170000 }).catch((e) => log.push(`timeout: ${e.message}`));
if (ready && await page.evaluate(() => !!globalThis.hyperbzz?.world)) {
  for (const shot of o.shots ?? [o]) {
    await page.evaluate((o2) => {
      const H = globalThis.hyperbzz, press = (id, on) => { const e = document.getElementById(id); if (on != null && on !== (e.getAttribute('aria-pressed') ?? e.getAttribute('aria-expanded') === 'true').toString().startsWith('t')) e.click(); };
      for (const k in o2.flags ?? {}) H.setTechnique(k, o2.flags[k]);
      if (o2.hour) { const e = document.getElementById('hour'); e.value = o2.hour; e.oninput(); }
      press('pause', o2.paused); press('toggle-panel', o2.panel);
      if (o2.at != null) { H.state.travelled = o2.at; H.state.anchor = null; }
      for (const k of ['yaw', 'pitch', 'speed']) if (o2[k] != null) H.state[k] = o2[k];
      if (o2.zoom) H.state.wantedZoom = H.state.zoom = o2.zoom;
      if (o2.scroll) document.getElementById('panel').scrollTop = o2.scroll;
      if (o2.bare) document.body.classList.add('bare'), document.head.insertAdjacentHTML('beforeend', '<style>.bare header,.bare nav,.bare #hint,.bare #credit{display:none}</style>');
    }, shot);
    await page.waitForTimeout(shot.wait ?? o.wait ?? 4000);
    if (shot.eval) console.log('eval', JSON.stringify(await page.evaluate(shot.eval)));
    console.log(shot.name ?? '', JSON.stringify(await page.evaluate(() => ({ webgpu: globalThis.hyperbzz.renderer.backend.isWebGPUBackend === true, ...globalThis.hyperbzz.stats }))));
    if (o.webgpu && shot.name) writeFileSync(`${out.replace(/[^/]*$/, '')}${shot.name}.png`, Buffer.from(await page.evaluate(() => globalThis.readBack()), 'base64'));
    else if (shot.name) await page.screenshot({ path: `${out.replace(/[^/]*$/, '')}${shot.name}.png`, timeout: 120000 }).catch((e) => log.push(e.message));
  }
}
if (!o.shots) await page.screenshot({ path: out, timeout: 120000 }).catch((e) => log.push(e.message));
console.log([...new Set(log)].join('\n') || 'console: clean');
await browser.close();
