// Headless check with a made-up microphone.
// CHROMIUM=/path/to/chrome node outils/capture.mjs <mic|touch|refus> <sound.wav or -> <folder for the PNG files or ->
// Uses the playwright-core and three.js of ../e1-rendu (npm install there). Prints the measures of the race and every console error.
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { extname, resolve } from 'node:path';
const e1 = new URL('../../e1-rendu/package.json', import.meta.url), { chromium } = createRequire(e1)('playwright-core');
const [control = 'touch', wav = '-', folder = '-', width = '390', height = '844'] = process.argv.slice(2);
const site = new URL('../site/', import.meta.url), types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = createServer((q, r) => { try { const f = new URL(`.${q.url === '/' ? '/index.html' : q.url}`, site); r.setHeader('content-type', types[extname(f.pathname)] ?? 'text/plain'); r.end(readFileSync(f)); } catch { r.statusCode = 404; r.end(); } }).listen(0);
const args = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--use-fake-device-for-media-stream', ...(control === 'refus' ? ['--deny-permission-prompts'] : ['--use-fake-ui-for-media-stream'])];
if (wav !== '-') args.push(`--use-file-for-fake-audio-capture=${resolve(wav)}`);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args });
const page = await browser.newPage({ viewport: { width: +width, height: +height }, hasTouch: true, isMobile: +width < 600 });
const log = []; page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !/GPU stall/.test(m.text()) && log.push(m.text())); page.on('pageerror', (e) => log.push(e.stack));
await page.route('https://cdn.jsdelivr.net/npm/three@0.188.0/**', (r) => r.fulfill({ contentType: 'text/javascript', body: readFileSync(new URL(`node_modules/three/${new URL(r.request().url()).pathname.split('three@0.188.0/')[1]}`, e1)) }));
const shot = (name) => folder !== '-' && page.screenshot({ path: `${folder}/${name}.png` });
const phase = (name) => page.waitForFunction((n) => globalThis.essai.state.phase === n, name, { timeout: 90000 });
await page.goto(`http://localhost:${server.address().port}/`); await page.waitForTimeout(1500); await shot(`${control}-1-accueil`);
console.log('débordement horizontal :', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'px');
await page.click(control === 'touch' ? '#use-touch' : '#use-mic');
if (control === 'refus' || /muet/.test(wav)) { await page.waitForSelector('#problem:not([hidden])', { timeout: 20000 }); await shot(`${control}-2-message`); console.log(await page.textContent('#problem')); }
else {
  if (control === 'mic') { await page.waitForTimeout(700); await shot('mic-2-reglage'); }
  await phase('ready'); await shot(`${control}-3-pret`); await page.click('#go');
  // One touch per beat, 40 ms late, sent from inside the page: slow software rendering must not decide the result.
  if (control === 'touch') await page.evaluate(() => { let n = -1; const tick = () => { const { state, set } = globalThis.essai; if (state.phase !== 'race') return; const beat = Math.floor((state.me.time - 0.04) / set.beat); if (state.me.time > 0.04 && beat > n) { n = beat; document.getElementById('stage').dispatchEvent(new PointerEvent('pointerdown')); } setTimeout(tick, 5); }; tick(); });
  await page.waitForTimeout(1500); await shot(`${control}-4-compte`); await page.waitForTimeout(6500); await shot(`${control}-5-course`);
  await page.waitForFunction(() => globalThis.essai.state.race, null, { timeout: 90000 }); await page.waitForTimeout(1300); await shot(`${control}-6-arrivee`);
  await phase('result'); await page.waitForTimeout(300); await shot(`${control}-7-resultat`); console.log(await page.evaluate(() => globalThis.essai.measures()));
  if (control === 'mic') { await page.click('#back'); console.log('micro coupé après la course :', await page.evaluate(() => globalThis.essai.mic.stream === null)); }
}
console.log(log.length ? [...new Set(log)].join('\n') : 'console : aucune erreur');
await browser.close(); server.close();
