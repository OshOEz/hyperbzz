// Takes the pictures of an act, at chosen instants, on the trial page of the animations: one sheet for each village.
//   npm run build && node outils/capture-animations.mjs --acte sortie|retour [--version longue|clin|courte|eclair|premiere|calme] [--village sarras]... [--heure jour|nuit]
//     [--ligne lille-amiens] [--ecran telephone|bureau] [--rendu texture|poly] [--langue fr|en] [--vitesse 25] [--instants 2.4,4,4.8] [--tour 0,90,-90]
// --tour: then, once she sits, the same picture with the view turned by these degrees, positive to her right, as a finger does; it stops where the site says so.
// --village tous: the sixteen villages with a station. Sheets go to fabrique/bruts/captures/animations/, which git ignores.
// Every picture is 100 ms after the last one, whatever the machine takes. At an instant asked for, nothing is drawn until the picture is taken: a picture of no step would be a cut.
// It fails on an error of the console, on an empty picture, on a shader compiled after the first picture, and on an act that goes over the budget of the engine. Needs a Chromium, as capture.mjs does.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { chromium } from 'playwright-core';
import { preview } from 'vite';
import { mostOf } from '../moteur/src/budget.ts';

const { values: options } = parseArgs({ options: { ligne: { type: 'string', default: 'lyon-valensole' }, acte: { type: 'string', default: 'sortie' }, version: { type: 'string', default: 'longue' }, village: { type: 'string', multiple: true, default: ['lyon'] }, heure: { type: 'string', default: 'jour' }, ecran: { type: 'string', default: 'telephone' }, rendu: { type: 'string', default: 'texture' }, langue: { type: 'string', default: 'fr' }, vitesse: { type: 'string', default: '25' }, instants: { type: 'string' }, tour: { type: 'string' } } });
const INSTANTS = { sortie: '2.4,4.9,7.2,8,9.2,10.4,11.2,12.8', retour: '1.75,3.6,4.7,5.9,7,8.4,9.3,10.5' }; // the beats of the long versions, above a village
const SCREENS = { telephone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true }, bureau: { viewport: { width: 1280, height: 800 } } };
const path = (relative) => fileURLToPath(new URL(relative, import.meta.url)), folder = path('../fabrique/bruts/captures/animations/');
const known = JSON.parse(readFileSync(path(`../referentiel/lignes/${options.ligne}/villages.json`), 'utf8')).map(({ id }) => id).slice(0, -1); // the end of the line has no station
const villages = options.village.includes('tous') ? known : options.village, instants = (options.instants ?? INSTANTS[options.acte] ?? '').split(',').map(Number);
for (const [name, values] of Object.entries({ acte: Object.keys(INSTANTS), version: ['longue', 'clin', 'courte', 'eclair', 'premiere', 'calme'], heure: ['jour', 'nuit'], ecran: Object.keys(SCREENS), rendu: ['texture', 'poly'], langue: ['fr', 'en'] })) if (!values.includes(options[name])) throw new Error(`--${name} wants ${values.join(', ')}`);
if (villages.some((id) => !known.includes(id))) throw new Error(`--village wants tous, or ${known.join(', ')}`);
if (!instants.every((at, i) => at >= 0 && (!i || at > instants[i - 1]))) throw new Error('--instants wants seconds in order, such as 2.4,4,4.8');
const turns = (options.tour ?? '').split(',').filter(Boolean).map(Number);
if (turns.some(Number.isNaN)) throw new Error('--tour wants degrees, such as 0,90,-90');
mkdirSync(folder, { recursive: true });

const server = await preview({ configFile: path('../moteur/vite.config.ts'), preview: { port: 0, host: '127.0.0.1' } });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-dev-shm-usage'] });
const problems = new Set(), report = (text) => { if (!problems.has(text)) console.error(text); problems.add(text); };

/** Runs in the page, before it: a clock of its own, that stops at the instants asked for. */
function hold(instants) {
  const get = HTMLCanvasElement.prototype.getContext, link = WebGL2RenderingContext.prototype.linkProgram, next = globalThis.requestAnimationFrame.bind(globalThis), pixel = new Uint8Array(4), waiting = new Set();
  let card = null, last = 0, clock = 0, played = false;
  Object.assign(globalThis, { late: 0, held: false, instants });
  HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { const context = get.call(this, kind, ...rest); if (kind === 'webgl2') card = context; return context; };
  WebGL2RenderingContext.prototype.linkProgram = function (program) { if (!document.querySelector('#stage').hidden) globalThis.late++; return link.call(this, program); };
  globalThis.requestAnimationFrame = (draw) => {
    const id = ++last, serve = () => {
      if (globalThis.held) return next(serve);
      if (!waiting.delete(id)) return;
      draw(clock += 100);
      if (card && !card.isContextLost()) card.readPixels(0, 0, 1, 1, card.RGBA, card.UNSIGNED_BYTE, pixel); // the brake: software rendering is slower than the loop
      const { at } = document.body.dataset; // empty once the act is over
      if (at) played = true;
      if (instants.length && (at ? Number(at) >= instants[0] : played)) { instants.shift(); globalThis.held = true; }
    };
    waiting.add(id); next(serve);
    return id;
  };
  globalThis.cancelAnimationFrame = (id) => { waiting.delete(id); };
}
/** Runs in the page: the pictures side by side, each under its instant. Gives the sheet, and how many colours the poorest picture has. */
async function sheet([pictures, labels, width, height]) {
  const band = 28, paper = Object.assign(document.createElement('canvas'), { width: pictures.length * width, height: height + band }), ink = paper.getContext('2d', { willReadFrequently: true });
  ink.fillStyle = '#fff'; ink.fillRect(0, 0, paper.width, paper.height);
  ink.fillStyle = '#2b1d4a'; ink.font = 'bold 18px sans-serif';
  let poorest = Infinity;
  for (const [i, data] of pictures.entries()) {
    const image = new Image(), seen = new Set(); image.src = `data:image/png;base64,${data}`; await image.decode();
    ink.fillText(labels[i], i * width + 8, 20); ink.drawImage(image, i * width, band, width, height);
    const { data: p } = ink.getImageData(i * width, band, width, height);
    for (let k = 0; k < p.length; k += 4 * 97) seen.add((p[k] >> 4) * 256 + (p[k + 1] >> 4) * 16 + (p[k + 2] >> 4));
    poorest = Math.min(poorest, seen.size);
  }
  return [paper.toDataURL('image/png').split(',')[1], poorest];
}

const { width, height } = SCREENS[options.ecran].viewport;
for (const village of villages) {
  const name = [options.acte, options.version, village, options.heure, options.ecran, options.rendu, ...(options.langue === 'fr' ? [] : [options.langue]), ...(options.vitesse === '25' ? [] : [options.vitesse])].join('-'), page = await (await browser.newContext({ ...SCREENS[options.ecran], locale: options.langue === 'fr' ? 'fr-FR' : 'en-GB' })).newPage();
  page.on('console', (m) => { if (m.type() === 'error' || /given up/.test(m.text())) report(`${name}: ${m.text()}`); });
  page.on('pageerror', (e) => report(`${name}: ${e.stack ?? e.message}`));
  page.on('requestfailed', (r) => { if (!r.failure()?.errorText.includes('ABORTED')) report(`${r.url()}: ${r.failure()?.errorText}`); });
  await page.addInitScript(hold, instants);
  await page.goto(new URL(`?${new URLSearchParams({ page: 'animations', ligne: options.ligne, acte: options.acte, version: options.version, village, heure: options.heure, rendu: options.rendu, vitesse: options.vitesse })}`, server.resolvedUrls.local[0]).href);
  const pictures = [];
  try {
    for (const _ of instants) {
      await page.waitForFunction(() => globalThis.held, null, { polling: 100, timeout: 180_000 });
      pictures.push((await page.screenshot({ timeout: 120_000 })).toString('base64'));
      await page.evaluate(() => { globalThis.held = false; });
    }
    if (turns.length) await page.waitForFunction(() => document.body.dataset.at === '', null, { polling: 100, timeout: 180_000 }); // the act is over
    for (const [i, degrees] of turns.entries()) {
      const slides = (degrees - (i ? turns[i - 1] : 0)) * Math.PI / 180 / 0.0065, steps = Math.ceil(Math.abs(slides) / 150); // pixels: SLIDE in moteur/src/camera.ts
      for (let k = 0; k < steps; k++) await page.evaluate((dx) => { // a finger, on the picture alone: the buttons are over it
        const at = (type, x) => document.querySelector('canvas').dispatchEvent(new PointerEvent(type, { pointerId: 1, isPrimary: true, clientX: x, clientY: 200, bubbles: true }));
        Element.prototype.setPointerCapture = () => {}; at('pointerdown', 195); at('pointermove', 195 + dx); at('pointerup', 195 + dx);
      }, slides / steps);
      await page.waitForTimeout(1500);
      pictures.push((await page.screenshot({ timeout: 120_000 })).toString('base64'));
    }
    const [data, colours] = await page.evaluate(sheet, [pictures, [...instants.map((at) => `${at} s`), ...turns.map((degrees) => `${degrees}°`)], width, height]), { late, cost } = await page.evaluate(() => ({ late: globalThis.late, cost: document.body.dataset.cost }));
    if (colours < 8) report(`${name}: a picture is empty`);
    const [triangles, calls] = (cost ?? '').split(' ').map(Number), most = mostOf(options.rendu === 'texture');
    if (!(triangles <= most.triangles && calls <= most.drawCalls)) report(`${name}: ${triangles} triangles and ${calls} draw calls, over the budget`);
    if (late) report(`${name}: ${late} shader(s) compiled after the first picture`);
    writeFileSync(`${folder}${name}.png`, Buffer.from(data, 'base64'));
    console.log(`${folder}${name}.png, at most ${cost?.replace(' ', ' triangles and ')} draw calls`);
  } catch (error) { report(`${name}: ${error.message}`); }
  await page.context().close();
}
await browser.close();
await server.close();
if (problems.size) { console.error(`${problems.size} problem(s), told above`); process.exit(1); }
console.log('console: no error');
