// Opens the built site in a headless Chromium, takes pictures and fails on any console error.
//   npm run build && node outils/capture.mjs [--page mesure [--ligne chartres-paris] [--tous-les 5km [--ecran telephone] | --km 19.8,92] | --page demo [--vue tunnel] [--vue vision] [--vue vision-tube]] [--perte-gpu | --veille | --webgpu]
//   npm run build && node outils/capture.mjs --page ciels
//   npm run build && node outils/capture.mjs --page village [--style valensole] [--place 0,40,10,0,8 [--ciel nuit]...]... [--ecran telephone]
//   npm run build && node outils/capture.mjs --page rangee
//   npm run build && node outils/capture.mjs --page chargement
//   node outils/capture.mjs --page tenues [--tenue acc-bob+acc-echarpe]... [--pose virage]... [--angle face]... [--pres] [--vers apres]
//   node outils/capture.mjs --page tenues --allure toutes | --allure lyon [--allure dijon]... [--angle dos]...
//   npm run build && node outils/capture.mjs --parcours matin
//   npm run build && node outils/capture.mjs --parcours soir
//   npm run build && node outils/capture.mjs --parcours objet
//   npm run build && node outils/capture.mjs --parcours auberge
//   npm run build && node outils/capture.mjs --parcours plateau
//   npm run build && node outils/capture.mjs --rendu paires
//   npm run build && node outils/capture.mjs --parcours vue
//   npm run build && node outils/capture.mjs --parcours reglages
//   npm run build && node outils/capture.mjs --parcours carte
//   npm run build && node outils/capture.mjs --parcours route [--langue en]
//   npm run build && node outils/capture.mjs --parcours animations
//   npm run build && node outils/capture.mjs --parcours passeport
//   npm run build && node outils/capture.mjs --parcours album
//   npm run build && node outils/capture.mjs --parcours collection
//   npm run build && node outils/capture.mjs --parcours trajets
//   node outils/capture.mjs --url https://jeu.example [the same options, but --parcours]
// Needs a Chromium: CHROMIUM=<path>, or the one Playwright finds. Pictures go to fabrique/bruts/captures/, which git ignores.
// --perte-gpu takes the graphics card away twice, and checks that the page draws again with one animation loop alive.
// --carte draws on the graphics card of a Mac, with Metal: ten times faster than in software, but not the pictures of another machine. For looking, not for comparing.
// --veille puts the measurement page to sleep for 20 seconds, and checks that the bee did not fly meanwhile.
// --page mesure --tous-les 5km flies the measurement page a moment every 5 km, from Lyon to Valensole, and holds each place to the budget, on a phone
// then on a desktop, or on the one that --ecran names. It also says what the page still holds in memory at each place.
// --km flies it at these kilometres only, on a desktop. --ligne takes another line than lyon-valensole, for both of these.
// --page demo follows the demonstration through both days, on a phone and on a desktop, and checks where each one ends. Before each picture
// of the landscape the day stands still until every tile is there: at ×30 she flies on faster than software rendering prepares them.
// --page demo --vue <view> takes one picture of each view given, over the landscape, and says how long the switch to it took.
// --page ciels takes one place under its ten skies, on a phone, then puts the ten pictures on one contact sheet, ciels.png, and looks at the windows of the village at night.
// --page village looks at a village of ours, named by its style, without the bee: framed as the picture it is made after, by day, at night and under the snow, then from behind and from its yard.
// --place takes other places: metres to its right, to its front and over its ground, then degrees that the view turns away from its middle, and that it looks down; a sixth number is the angle of the lens, for a picture taken from afar. --place tour: her, at rest on the ledge of its tower. --place abeille,9,-3,90,20,8,6: her, on the ground at these metres to its right and its front, turned 90 degrees from its front, the view 20 degrees around her, 8 down and 6 m back. --style also takes the id of a halt, with its --ligne. --ciel: under which skies, by their names in moteur/src/pages/ciels.ts.
// --page rangee reads the rectangles of the row of buttons, in French and in English, on every size of screen and for each thing to do: the button of the view and the bag must be
// at the same place on the card and over the landscape, to a pixel, « Recentrer » in the free flight and in a replay too, and nothing over the landscape meets another: the row, the small map, « Recentrer », the button of the moment and the offer of Poly. It draws nothing, so it takes a few seconds. The pictures it leaves have no landscape.
// --page chargement follows the loading screen: every cell in its turn, then a script, a line and a bee that are missing, and a file that hangs for 20 s. Each time the game must open in the end.
// --rendu texture, or poly, with any of the others: every page opens with that look of the landscape; Texture when it is absent. The address says it, so a slow machine is offered nothing.
// --rendu paires takes a few places of the line at one instant, in Poly then in Texture, and puts them on one contact sheet, rendu.png.
// --page tenues dresses the bee on a bench of its own (moteur/tenues.html, not built), and writes contact sheets in fabrique/bruts/accessoires/: an outfit for each row,
// an angle for each column, larger when there are three or fewer. Without --tenue, each item that has a model, alone, and a sheet for each anchor. --pres frames the picture on what she wears.
// --allure puts the coats of towns on one contact sheet instead, allures.png, six to a row: « toutes » takes the 36, « aucune » the bee without a town. With --objet, each one wears the object of her town.
// --webgpu flies the measurement page in WebGPU, turns the phone on its side and back, and fails if the graphics card is asked for a
// pipeline or a shader while the picture is on show, or for anything at all while no tile is on its way.
// --parcours matin plays a whole journey against a server ten minutes a second fast: birth, the furthest halt in reach each time, the sheet of the first stage, a departure in the night, the coffee of the morning, arrival, sister (nobody comes out); then a bee born at night, who leaves at once.
// --parcours soir stops the clock on the fastest instant of a day, then in the evening, at the inn: the sheet of the stage, the logbook, and that instant replayed, compared with the live picture.
// --parcours objet stops the clock around the first object: it takes back a turned view, then far, near and lit on its spot, touched, the first answer lost, its stamp, the trunk, and what she puts on.
// --parcours plateau plays an arrival: the little hive, on a phone and on a desktop, the way out in the cold, onto the ledge of the mill, then the free flight in the game, there, over the plateau while a sister waits, around the tower of Lyon, back on its yellow zone where the choice opens, and the trial page with real touches: one flight for each scheme, a U-turn at the edge. It checks that nothing of a flight is sent.
// --parcours auberge puts her at rest in Orange, two hours after she landed: the bulletin by day and by night, then at an inn of fortune and in the village with the longest name, with the coffee of the morning, then with no halt in reach, then on a desktop. It says which sentences of the bulletin take two lines.
// --parcours vue drags the picture on a phone and on a desktop, while she waits at an inn of fortune and while she flies: the view must turn around her, and the button at the bottom left bring it back, or ten seconds without a gesture. Then it opens the credits from the settings.
// --parcours reglages opens the game as a player does, without a look in the address, on a phone 360 px wide: the settings, both looks, the bag, the zoom by fingers, wheel and keys, the offer of Poly on
// frames of 0.9 s, the zoom of the free flight, then a graphics card that refuses the shaders of Texture. Each picture is 1.2 s after the last one, which the frame watch takes for a sleep.
// --parcours carte puts her at rest in Orange, with 64 points: the big map is then the choice of her next halt, on each size of screen, by day and by night, a halt touched on the picture is picked, and she leaves by the keyboard alone. Then it puts her on her third day: the small map over the landscape, on a phone upright and on its side and on a desktop, then the map that guides, in a bend, on the whole line and in an instant replayed. It checks that nothing covers the small map, and that Escape closes the big one, and that it stands and follows her through a change of look.
// --parcours route tells the way from one inn to the next, on a phone, in French or in English: the inn, the choice, the departure, the flight, the arrival, the sheet, the logbook, then the night and the longest bulletins. It fails on a hole left open in a sentence, and on a line cut by its box.
// --parcours animations plays the two acts in the game itself, a picture every 100 ms: a departure from the ledge of Lyon chosen on the map, an arrival under the player's eyes, one cut short by a reload, one that nobody saw, one skipped, one on the tower of Montélimar and a departure from its yellow zone there,
// the headwind that leaves her at 5 km/h, the night on a desktop, and less motion. The clock of the page and that of the server go on with the pictures. It checks that nothing more than usual is asked of the server. The other journeys skip every act.
// --parcours passeport is born on a phone that gives its position, saves the passport, and is born on a desktop that refuses it; there a link with the key of the first hive shows the one it would replace, and a new phone
// opens the first hive again from the image alone. It checks that neither the position nor, in an address, the key is ever sent. The first bee changes town before she leaves; an image without network blames the network; and a link whose page fails to load opens the hive after a reload.
// --parcours album opens nearly every town, on the server and in the page: an empty bag, an arrival, the profile and its badges, the album, a sister sent from her card, another bee sent, and the bag with what
// the sister wears, taken after a yes; then the same screens on a desktop. It fails when a card sends nobody, and when the key is on the profile.
// --parcours collection plays a hive of several bees, on a phone 360 px wide then on a desktop, with every town open: a level won at an inn, the talk and its card, a second bee, from one portrait to the other, an arrival and its scenes, a page loaded again where none comes back, then five bees. The other journeys pass every scene and every talk.
// --parcours trajets is born in Saint-Étienne, sends a bee from Lyon, passes from one to the other ten times and reads what the graphics card holds before and after, follows the first one over the join at Vienne, then looks at both on the map, on a phone and on a desktop.
// --parcours villes looks at every open town: its first inn, then 300 m past each join of its journey that no town before it has shown.
// The journey is served by the game's own server, under its content security policy.
// --url looks at a site already in place, first the game as a newcomer finds it. It creates no hive there.
// Software rendering: its frame times are not those of a phone. Without --webgpu, this sees the WebGL 2 fallback.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { createServer, preview } from 'vite';
import { caught } from '../commun/draws.ts';
import { lineAsked } from '../commun/line.ts';
import { HOUR } from '../commun/sun.ts';
import { CALM } from '../commun/weather.ts';
import { mostOf } from '../moteur/src/budget.ts';

const JOURNEYS = ['matin', 'soir', 'objet', 'auberge', 'plateau', 'vue', 'carte', 'reglages', 'route', 'animations', 'passeport', 'album', 'collection', 'trajets', 'villes'];
const { values: options } = parseArgs({ options: { page: { type: 'string' }, 'perte-gpu': { type: 'boolean' }, veille: { type: 'boolean' }, carte: { type: 'boolean' }, webgpu: { type: 'boolean' }, vue: { type: 'string', multiple: true }, parcours: { type: 'string' }, langue: { type: 'string', default: 'fr' }, url: { type: 'string' }, 'tous-les': { type: 'string' }, ecran: { type: 'string' }, km: { type: 'string' }, ligne: { type: 'string' }, rendu: { type: 'string' }, tenue: { type: 'string', multiple: true }, pose: { type: 'string', multiple: true }, angle: { type: 'string', multiple: true }, pres: { type: 'boolean' }, ciel: { type: 'string', multiple: true }, style: { type: 'string' }, place: { type: 'string', multiple: true }, vers: { type: 'string', default: '' }, objet: { type: 'boolean' }, allure: { type: 'string', multiple: true } } });
const every = options['tous-les'] && Number(/^(\d+(?:\.\d+)?)km$/.exec(options['tous-les'])?.[1]);
if (every !== undefined && !(every > 0 && options.page === 'mesure')) throw new Error('--tous-les wants a distance such as 5km, and --page mesure');
const asked = options.km?.split(',').map(Number);
if (asked && !(asked.every(km => km >= 0) && options.page === 'mesure')) throw new Error('--km wants kilometres such as 19.8,92, and --page mesure');
const line = lineAsked(options.ligne ?? null);
if (options.ligne !== undefined && options.ligne !== line) throw new Error('--ligne wants the name of a line such as chartres-paris');
if (options.ligne !== undefined && (options.page === 'demo' || options.parcours)) throw new Error('--page demo and --parcours only know lyon-valensole: not with --ligne');
if (options.page === 'mesure' && line !== 'lyon-valensole' && !every && !asked && !options['perte-gpu'] && !options.veille && !options.webgpu) throw new Error('--page mesure measures the end of lyon-valensole: --ligne wants --km or --tous-les with it');
if (options.rendu && !['texture', 'poly', 'paires'].includes(options.rendu)) throw new Error('--rendu wants texture, poly or paires');
if (!['fr', 'en'].includes(options.langue) || (options.langue === 'en' && options.parcours !== 'route')) throw new Error('--langue wants fr or en, and --parcours route');
if (options.parcours !== 'reglages') options.rendu ??= 'texture';
if (options.rendu === 'paires') options.page = 'ciels'; // a place, and time that stands still
const PAIRS = { lavande: 4850, village: -63605, foret: -36105, vallee: -236005 }; // metres from the start of the last six kilometres
const PLACES = [600, 3600, 5700]; // metres from the start of the last six kilometres: woods, fields, the village
const SCREENS = { telephone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }, bureau: { viewport: { width: 1280, height: 800 } } };

if (options.parcours === 'animations') SCREENS.telephone.deviceScaleFactor = 1;
if (['reglages', 'collection'].includes(options.parcours)) SCREENS.telephone.viewport = { width: 360, height: 740 };
const path = (relative) => fileURLToPath(new URL(relative, import.meta.url)), folder = path('../fabrique/bruts/captures/');
mkdirSync(folder, { recursive: true });
if (options.ecran && !((every || options.page === 'village') && options.ecran in SCREENS)) throw new Error(`--ecran wants ${Object.keys(SCREENS).join(' or ')}, and --tous-les or --page village`);
if (options.url && options.parcours) throw new Error('--parcours plays on a fast server of its own: not with --url');
const OPENED = ['album', 'collection'].includes(options.parcours); // these open every town but Ajaccio
if (options.parcours && !JOURNEYS.includes(options.parcours)) throw new Error(`--parcours wants ${JOURNEYS.join(', ')}`);
const game = options.parcours && await startGame();
const bench = options.page === 'tenues', configFile = path('../moteur/vite.config.ts');
const server = !options.url && !game && await (bench ? createServer({ configFile, server: { port: 0, host: '127.0.0.1', hmr: false, watch: null } }).then((s) => s.listen()) : preview({ configFile, preview: { port: 0, host: '127.0.0.1' } }));
const site = options.url ?? (game ? `http://127.0.0.1:${game.port}/` : server.resolvedUrls.local[0]);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: [...(options.webgpu ? ['--enable-unsafe-webgpu', '--use-webgpu-adapter=swiftshader'] : [...(options.carte ? ['--use-angle=metal', '--enable-gpu'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']), '--ignore-gpu-blocklist']), '--disable-dev-shm-usage'] });
const problems = new Set();
let expected = false; // true while the browser's own errors are the point of the test
/** Said at once: a long visit that is stopped must not lose what it found. */
const report = (text) => { if (expected || problems.has(text)) return; problems.add(text); console.error(text); };

/** `at`: `depart`, in metres from the start of the last six kilometres, `km` on the whole line, or 'jeu', the game as a newcomer finds it. */
async function open(screen, at, trial = options.page, held = options.page === 'demo', more = {}) { // `held`: the picture opens with time standing still, see `paused`. `more`: what the browser allows
  const page = await (await browser.newContext({ ...SCREENS[screen], ...more, locale: options.langue === 'en' ? 'en-GB' : 'fr-FR' })).newPage();
  page.on('console', async (m) => {
    if (/\/finds\/\d/.test(m.location().url) && /\b409\b/.test(m.text())) return; // `objet` loses an answer on purpose, and the browser logs the next one
    if (/given up/.test(m.text())) report(`${page.url()}: ${m.text()}`); // a tile given up is only a warning on a phone
    else if (m.type() === 'error' && !((options.parcours || options.url) && /\b401\b/.test(m.text()) && !(await page.context().cookies()).length)) report(`${page.url()}: ${m.text()}`);
  });
  page.on('pageerror', (e) => report(e.stack ?? e.message));
  page.on('requestfailed', (r) => { if (!r.failure()?.errorText.includes('ABORTED')) report(`${r.url()}: ${r.failure()?.errorText}`); });
  await page.addInitScript(() => {
    // Keeps the graphics card within reach, to take it away.
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) { const context = get.call(this, kind, ...rest); if (kind === 'webgl2') globalThis.card = context; return context; };
    // A shader compiled while the picture is on show would stop a phone: `late` counts them. Not those asked of a card already lost, by a tile that was on its way.
    const link = WebGL2RenderingContext.prototype.linkProgram;
    globalThis.late = 0;
    globalThis.__THREE_DEVTOOLS__ = new EventTarget(); // three.js shows its renderer there: its counters are read by `trajets`
    globalThis.__THREE_DEVTOOLS__.addEventListener('observe', ({ detail }) => { if (detail.info) globalThis.renderer = detail; });
    globalThis.buffers = 0; // on the graphics card
    for (const [name, step] of [['createBuffer', 1], ['deleteBuffer', -1]]) { const old = WebGL2RenderingContext.prototype[name]; WebGL2RenderingContext.prototype[name] = function (...given) { globalThis.buffers += step; return old.apply(this, given); }; }
    WebGL2RenderingContext.prototype.linkProgram = function (program) { if (!document.querySelector('#stage').hidden && !this.isContextLost()) globalThis.late++; return link.call(this, program); };
    // Software rendering is slower than the frame loop: without this brake the queue grows until the graphics process dies.
    // Each loop has exactly one request waiting, and three.js adds some while it compiles. `asleep` holds them all, as a locked phone does;
    // `paused` goes on drawing the same instant.
    const next = globalThis.requestAnimationFrame.bind(globalThis), pixel = new Uint8Array(4), waiting = globalThis.waiting = new Set();
    let last = 0, before = 0, stood = 0, began = false, seconds = 0;
    const looped = new WeakSet(); // the loop asks for the same function every time
    globalThis.stops = [];
    /** Counts the seconds of an act once its landscape is there, and holds the page at each of `stops`, or at its end. */
    const watch = () => {
      const acts = 'act' in document.body.dataset;
      if (acts && began) seconds += globalThis.step / 1000; else if (acts) began = document.querySelector('#stage').dataset.tiles === 'ready';
      if (globalThis.stops.length && (acts ? began && seconds >= globalThis.stops[0] - 1e-6 : began)) { globalThis.stops.shift(); globalThis.asleep = true; }
      if (!acts) { began = false; seconds = 0; }
    };
    globalThis.drawn = 0; // pictures: what a slow machine takes longer to reach, but not more of
    globalThis.requestAnimationFrame = (draw) => {
      const id = ++last, serve = (time) => {
        if (globalThis.asleep) return next(serve);
        if (!waiting.delete(id)) return;
        if (globalThis.paused) stood += time - before;
        else if (globalThis.step && before) stood += time - before - globalThis.step; // milliseconds from one picture to the next, whatever the machine takes
        before = time;
        if (globalThis.step && globalThis.still && looped.has(draw)) globalThis.still += globalThis.flows ?? 0;
        draw(time - stood); globalThis.drawn++;
        if (looped.has(draw)) watch();
        looped.add(draw);
        const gl = globalThis.card; if (gl && !gl.isContextLost()) gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
      };
      waiting.add(id); next(serve);
      return id;
    };
    globalThis.cancelAnimationFrame = (id) => { waiting.delete(id); };
    Object.defineProperty(document, 'hidden', { get: () => !!globalThis.asleep });
    const running = Date.now;
    Date.now = () => globalThis.still ?? running(); // a clock that can be stopped, to look twice at one instant
    // Refused at first, as in an isolated frame, then granted.
    const request = async () => { if (!globalThis.granted) throw new DOMException('refused', 'NotAllowedError'); return Object.assign(new EventTarget(), { released: false, release: async () => {} }); };
    Object.defineProperty(navigator, 'wakeLock', { value: { request } });
  });
  if (options.parcours !== 'animations') await page.addInitScript(() => { setInterval(() => { if (document.body && 'act' in document.body.dataset) dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); }, 50); }); // the acts are skipped, as a player would
  if (OPENED) await page.route('**/assets/*.js', async (route) => { // the page too has the towns of `startGame`: they are built in it, and so are their journeys
    const answer = await route.fetch(), body = (await answer.text()).replace(/(\bid:.(?!ajaccio)[\w-]+.,name:[^{}]*?tier:[^{}]*?open:)!1/g, '$1!0').replace(/\{id:.lyon.(,version:\d+,parts:\[[^\]]*\]\})/, (whole, rest) => [whole, ...game.borrowed.map((id) => `{id:"${id}"${rest}`)].join());
    await route.fulfill({ response: answer, body });
  });
  if (options.parcours !== 'collection') await page.addInitScript(() => { setInterval(() => { // the scenes and the talks are passed too, never over an act or a picture that is held
    if (globalThis.asleep || 'act' in document.body.dataset) return;
    const moment = document.querySelector('#moment button');
    if (!document.querySelector('dialog[open]') && /^(Parler|Talk)$/.test(moment?.textContent)) moment.click();
    document.querySelector('dialog.scene[open] > button, dialog.talk[open]:has(h2) > button')?.click();
  }, 50); });
  if (options.webgpu) await page.addInitScript(watchWebGPU);
  if (held) await page.addInitScript(() => { globalThis.paused = true; });
  const whole = (options.parcours && !at) || at === 'jeu'; // the game itself, not one of its trial pages
  const look = options.rendu && options.rendu !== 'paires' && { rendu: options.rendu }, query = new URLSearchParams({ ...(!whole && options.page !== 'demo' && { ...(trial && { page: trial }), ...(options.ligne && { ligne: options.ligne }), ...at }), ...look });
  await page.goto(new URL(`${query.size ? `?${query}` : ''}${options.page === 'demo' ? '#demo' : ''}`, site).href);
  if (at === 'jeu') { await page.waitForSelector('body[data-game=birth] #stage:not([hidden])', { timeout: 180_000 }); await page.waitForTimeout(3000); }
  else if (whole) await page.waitForSelector('#stage:not([hidden])', { timeout: 180_000 }); // the journey waits for each of its screens
  else await ready(page);
  await page.waitForSelector('#loading', { state: 'hidden', timeout: 5000 }).catch(() => report(`the loading screen still covers the game: ${page.url()}`));
  return page;
}
/** Pictures of a phone on one sheet, read from left to right. */
async function contactSheet(page, pictures, columns, name, { width, height } = SCREENS.telephone.viewport) {
  const sheet = await page.evaluate(async ([pictures, columns, width, height]) => {
    const canvas = Object.assign(document.createElement('canvas'), { width: columns * width, height: Math.ceil(pictures.length / columns) * height }), context = canvas.getContext('2d');
    for (const [i, data] of pictures.entries()) { const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode(); context.drawImage(image, (i % columns) * width, Math.floor(i / columns) * height, width, height); }
    return canvas.toDataURL('image/png').split(',')[1];
  }, [pictures, columns, width, height]);
  writeFileSync(`${folder}${name}.png`, Buffer.from(sheet, 'base64'));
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
/** The real server, on a day of June with the wind of another one. Its clock runs ten minutes a second fast in the morning, and in the others it stands where `clock.t` puts it. */
async function startGame() {
  const [{ createHttp }, { openLocal }, { openStore }, { recorded }, { createWorld }, { openSite }, { readJourneys }] = await Promise.all(['http', 'database', 'store', 'weather', 'world', 'static', 'journeys'].map((name) => import(`../serveur/${name}.ts`)));
  const still = options.parcours !== 'matin', cold = ['plateau', 'animations'].includes(options.parcours), clock = { t: Date.parse('2026-06-21T13:00Z') }, began = Date.now(), noon = Date.parse('2026-06-21T12:00Z'), pace = still ? 1 : 600;
  const now = still ? () => clock.t : () => Math.floor(noon + (Date.now() - began) * pace);
  const [accessories, towns] = ['accessoires', 'villes'].map((name) => JSON.parse(readFileSync(path(`../referentiel/${name}.json`), 'utf8'))), store = await openStore(await openLocal());
  const known = readJourneys(), lyon = known.get('lyon'), { line, villages } = lyon, borrowed = OPENED ? towns.filter(({ id }) => !known.has(id)).map(({ id }) => id) : []; // these towns have no line yet, and take the one of Lyon
  const journeys = new Map([...known, ...borrowed.map((id) => [id, lyon])].map(([id, journey]) => [id, options.parcours === 'reglages' ? { ...journey, spots: [] } : journey]));
  const sky = { now: { ...CALM, temperature: 5, cloudCover: 60 } }, everywhere = async (cell) => ({ cell, start: (Math.floor(now() / HOUR) - 240) * HOUR, hours: Array.from({ length: 288 }, () => sky.now) });
  const open = (store) => createWorld({ store, source: cold ? everywhere : recorded(path('../serveur/scenarios/vent-de-dos.json'), now), now, pace, random: OPENED ? () => 0 : ['objet', 'reglages'].includes(options.parcours) ? () => 0.2 : Math.random, journeys, towns: OPENED ? towns.map((town) => ({ ...town, open: town.id !== 'ajaccio' })) : towns, accessories }); // 0.2: the draw after the first is an object too. The settings meet none: it would come or not with the pace of the machine
  const world = await open(store);
  const http = createHttp({ store, world, pepper: 'x'.repeat(32), now, site: openSite({ '/': path('../moteur/dist'), '/referentiel/': path('../referentiel') }) }).listen(0, '127.0.0.1');
  await new Promise((done) => http.once('listening', done));
  http.unref();
  const heard = []; // all that reaches the server, whatever the page used to send it
  http.on('request', ({ method, url }) => heard.push(`${method} ${url.split('?')[0]}`));
  return { heard, borrowed, journeys, port: http.address().port, now, clock, sky, store, line, villages, accessories, twin: async () => open(await openStore(await openLocal())) };
}
const checkShaders = async (page, name) => { const late = await page.evaluate(() => globalThis.late); if (late) report(`${name}: ${late} shader(s) compiled after the first picture`); };
const ready = async (page) => { await page.waitForSelector('#stage[data-tiles=ready]', { timeout: 180_000 }).catch(() => report(`the tiles never came: ${page.url()}`)); await page.waitForTimeout(3000); };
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

if (options.page === 'rangee') {
  const ROOM = { '320 × 568': {}, '360 × 640': {}, '360 × 740': {}, '390 × 844': { top: 47, bottom: 34 }, '402 × 874': {}, '430 × 932': {}, '768 × 1024': {}, '667 × 375': {}, '740 × 360': {}, '844 × 390': { left: 47, right: 47, bottom: 21 }, '1280 × 800': {} }; // what the phone keeps for itself
  for (const locale of ['fr-FR', 'en-GB']) for (const [size, insets] of Object.entries(ROOM)) {
    const [width, height] = size.split(' × ').map(Number), page = await (await browser.newContext({ viewport: { width, height }, locale })).newPage(), texts = JSON.parse(readFileSync(path(`../traductions/${locale.slice(0, 2)}.json`), 'utf8'));
    await page.addInitScript(() => { HTMLCanvasElement.prototype.getContext = () => null; Object.defineProperty(navigator, 'gpu', { value: undefined }); }); // no engine: the page stays as it is put
    await page.route('**/api/**', (route) => route.fulfill({ status: 401, body: '{}' }));
    await page.route('https://www.youtube-nocookie.com/**', (route) => route.fulfill({ contentType: 'text/html', body: '' })); // its place is read, nothing is played
    await (await page.context().newCDPSession(page)).send('Emulation.setSafeAreaInsetsOverride', { insets });
    await page.goto(site);
    await page.waitForFunction(() => document.querySelector('nav') && /3D/.test(document.querySelector('#engine').textContent), null, { timeout: 180_000 });
    for (const [game, plateau, told] of [['deck'], ['deck', true], ['deck', false, ['moment.glimmer']], ['deck', false, ['moment.glimmer', 'offer.slow', 'offer.later', 'offer.poly', 'offer.keep']], ['deck', false, ['moment.glimmer', 'look.fell', '', 'buttons.close']], ['waiting'], ['arrived', true]]) {
      const [card, landscape, free, replay] = await page.evaluate(async ([game, plateau, told]) => {
        await document.fonts.ready;
        document.body.dataset.game = game; document.querySelector('#engine').hidden = true;
        const [moment, notice] = ['#moment', '#notice'].map((id) => document.querySelector(id)), write = (parent, tag, text) => Object.assign(parent.appendChild(document.createElement(tag)), { textContent: text });
        document.querySelector('#recentre').hidden = false; moment.hidden = !told; notice.hidden = !(told?.length > 1);
        if (!document.querySelector('#player') === notice.hidden) { const radio = document.querySelector('#radio'); radio.value = notice.hidden ? 'christmas' : 'off'; radio.dispatchEvent(new Event('change')); } // its longest name, and the player of the radio, but with a notice: small screens have no room for both, and a notice does not stay
        if (told) { moment.querySelector('button').textContent = told[0]; for (const [i, tag] of ['p', 'button'].entries()) { notice.children[i].replaceChildren(); for (const text of told.slice(1 + 2 * i, 3 + 2 * i).filter(Boolean)) write(notice.children[i], tag, text); } } // as ui/notice.ts does
        const read = () => [...document.querySelectorAll('nav > *, #minimap, #recentre, #radio, #player, #moment, #notice, .band, #replay button')].filter((node) => node.checkVisibility({ visibilityProperty: true })).map((node) => [node.id || node.classList[0] || 'back', node.getBoundingClientRect()]).filter(([, box]) => box.width).map(([id, { left, top, right, bottom }]) => [id, ...[left, top, right, bottom].map((v) => Math.round(v * 10) / 10)]);
        document.querySelector('#plateau').hidden = !plateau;
        const card = read(); document.querySelector('#vision').click();
        const landscape = read(); document.querySelector('#vision').click();
        document.querySelector('#plateau').hidden = !plateau;
        const [free, replay] = ['free', 'replay'].map((id) => { const panel = document.querySelector(`#${id}`); document.body.dataset[id] = ''; panel.hidden = false; const row = read().filter(([id]) => id !== 'radio' && id !== 'player'); panel.hidden = true; delete document.body.dataset[id]; return row; });
        return [card, landscape, free, replay];
      }, [game, plateau, told?.map((key) => texts[key])]);
      const name = `rangee, ${locale.slice(0, 2)}, ${size}, ${game}${plateau ? ', plateau' : ''}${told ? `, ${told[1] ?? told[0]}` : ''}`, tell = (row) => row.map(([id, ...box]) => `${id} ${box.map(Math.round).join(' ')}`).join(' | ');
      console.log(`${name}\n  card      ${tell(card)}\n  landscape ${tell(landscape)}\n  free      ${tell(free)}\n  replay    ${tell(replay)}`);
      const corners = [card, landscape, free, replay].map((row) => row.find(([id]) => id === 'recentre')?.slice(1).join(' '));
      if (!corners[0] || new Set(corners).size > 1) report(`${name}: « Recentrer » is not at the same place in every view: ${corners.join(' | ')}`);
      for (const id of ['vision', 'trunk']) {
        const [here, there] = [card, landscape].map((row) => row.find(([name]) => name === id));
        if (!here || !there || here.slice(1).some((v, i) => Math.abs(v - there[i + 1]) > 1)) report(`${name}: « ${id} » is not at the same place in both views`);
      }
      const [strip, above] = ['notice', 'band'].map((id) => card.find(([name]) => name === id));
      if (strip && Math.abs(strip[3] - above[3]) > 1) report(`${name}: the strip of the notice ends at ${strip[3]} px, and the band above it at ${above[3]} px`);
      const paper = [strip, above]; // they go to the edge of the screen, under a notch: their padding keeps the words clear of it
      for (const row of [card, landscape, free, replay]) for (const [i, [id, left, top, right, bottom]] of row.entries()) {
        if (!paper.includes(row[i]) && (left < (insets.left ?? 0) || right > width - (insets.right ?? 0) || bottom > height - (insets.bottom ?? 0))) report(`${name}: « ${id} » goes out of the screen`);
        const size = [right - left, bottom - top].map((v) => Math.round(v * 10) / 10); // tenths, as they were read: a difference of two of them is 43.99999999999997
        if (Math.min(...size) < 44) report(`${name}: « ${id} » is ${size.join(' × ')} px`);
        // On purpose, see style.css: the player of the radio is over the band of the smallest phones, and the room of its line for the finger is over the top of every band.
        for (const [other, l, t, r, b] of row.slice(i + 1)) if (left < r && l < right && top < b && t < bottom && !(id === 'band' && (other === 'radio' || (other === 'player' && height <= 576)))) report(`${name}: « ${id} » and « ${other} » overlap`);
      }
      if (locale === 'fr-FR') for (const view of ['card', 'landscape']) {
        await page.screenshot({ path: `${folder}rangee-${size.replaceAll(' × ', 'x')}-${game}${plateau ? '-plateau' : ''}${told ? `-${told[1] ?? told[0]}` : ''}-${view}.png` });
        await page.evaluate(() => document.querySelector('#vision').click());
      }
    }
    await page.context().close();
  }
} else if (options.page === 'chargement') {
  const start = async (block) => {
    const page = await (await browser.newContext({ ...SCREENS.telephone, locale: 'fr-FR' })).newPage();
    page.on('pageerror', (e) => report(e.stack ?? e.message));
    await page.addInitScript(() => { globalThis.cells = []; new MutationObserver(() => { const done = document.querySelector('#loading')?.dataset.done; if (done && done !== cells.at(-1)) cells.push(done); }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-done'] }); });
    await page.route('**/api/**', (route) => route.fulfill({ status: 401, body: '{}' }));
    if (block) await page.route(...block);
    await page.goto(new URL('?rendu=poly', site).href);
    return page;
  };
  const opens = (page, name) => page.waitForSelector('body[data-game=birth] #stage:not([hidden])', { timeout: 120_000 }).then(() => page.waitForSelector('#loading', { state: 'hidden', timeout: 5000 })).catch(() => report(`${name}: the game never shows`));
  const whole = await start();
  await opens(whole, 'whole');
  const cells = await whole.evaluate(() => cells.join(' ')), every = Array.from({ length: 19 }, (_, i) => i + 1).join(' ');
  if (cells !== every) report(`the cells filled as ${cells}, not one by one`);
  await whole.context().close();
  for (const [name, files] of Object.entries({ script: '**/assets/main-*.js', line: '**/ligne.json*', bee: '**/abeille-*.glb' })) { // caught by start.ts, by main.ts, and by keepOpen
    const page = await start([files, (route) => route.abort()]);
    if (!await page.locator('#loading [role=alert]', { hasText: 'Panne de miel' }).waitFor({ timeout: 180_000 }).then(() => true, () => false)) report(`${name} is missing, and the page does not say so`);
    await page.unroute(files);
    await page.locator('#loading button').click();
    await opens(page, `${name}, once reloaded`);
    await page.context().close();
  }
  let release; // a file that hangs, then comes after all
  const page = await start(['**/carreaux.json*', async (route) => { await new Promise((done) => { release = done; }); await route.continue(); }]), late = page.locator('#loading .late [lang=fr] a');
  await page.waitForTimeout(15_000);
  if (await late.isVisible()) report('the way out shows before 20 s');
  await late.waitFor({ timeout: 30_000 }).catch(() => report('a file hangs, and the page offers no way out'));
  await page.screenshot({ path: `${folder}chargement-suspendu.png` });
  release();
  await opens(page, 'a late file');
  console.log(`chargement: ${cells}`);
} else if (options['perte-gpu']) {
  const page = await open('telephone', { depart: PLACES[1] });
  for (const time of ['first', 'second']) {
    await page.evaluate(() => { globalThis.lost = globalThis.card; globalThis.lost.getExtension('WEBGL_lose_context').loseContext(); });
    await page.waitForFunction(() => globalThis.card !== globalThis.lost, null, { timeout: 30_000 }).catch(() => report(`no new engine after the ${time} loss`));
    await ready(page);
  }
  // three.js asks for frames of its own while it compiles, to pause or to poll a shader. They come and go, a loop always has its
  // request waiting: the smallest of several counts is the number of loops.
  const loops = await page.evaluate(async () => { let least = Infinity; for (let i = 0; i < 40; i++) { least = Math.min(least, waiting.size); await new Promise((done) => setTimeout(done, 100)); } return least; });
  if (loops !== 1) report(`after two losses, ${loops} animation loops are alive`);
  await checkShaders(page, 'perte-gpu');
  const seen = await colours(page);
  if (seen < 8) report(`after two losses, the picture has ${seen} colour(s)`);
  await page.screenshot({ path: `${folder}perte-gpu.png`, timeout: 120_000 });
  // A third loss, and no card any more: the page must say so. The browser's own errors are expected here.
  expected = true;
  await page.evaluate(() => { HTMLCanvasElement.prototype.getContext = () => null; globalThis.card.getExtension('WEBGL_lose_context').loseContext(); });
  const told = await page.locator('#loading', { hasText: 'pas pu s’ouvrir' }).waitFor({ timeout: 30_000 }).then(() => true, () => false);
  expected = false;
  if (!told) report('no engine after a loss, and the page does not say so');
  console.log(`perte-gpu: ${seen} colours and ${loops} animation loop(s) after two losses`);
} else if (options.veille) {
  options.page = 'mesure';
  const page = await open('telephone'), warning = page.locator('#awake'), state = page.locator('#bench [role=status]').first();
  const km = async () => Number(/([\d,]+) km/.exec(await state.innerText())?.[1].replace(',', '.'));
  if (!await warning.isVisible()) report('the wake lock is refused, and the page does not say so');
  await page.locator('#bench button').first().click();
  await page.waitForFunction(() => /×20\s:/.test(document.querySelector('#bench [role=status]').textContent), null, { polling: 500, timeout: 180_000 });
  const before = await km();
  await page.evaluate(() => { globalThis.asleep = true; document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(20_000); // 2.8 km at ×20
  await page.evaluate(() => { globalThis.asleep = false; globalThis.granted = true; document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(3000);
  const flown = await km() - before;
  if (!(flown < 1.5)) report(`she flew ${flown} km around a sleep of 20 s`);
  if (await warning.isVisible()) report('the wake lock is granted, and the page still asks for it');
  console.log(`veille: ${flown.toFixed(1)} km around the sleep |`, (await page.locator('#bench').innerText()).replace(/\s*\n\s*/g, ' | '));
} else if (options.webgpu) {
  options.page = 'mesure';
  Object.assign(SCREENS.telephone, { viewport: { width: 390, height: 651 }, deviceScaleFactor: 1 }); // few pixels: nothing here depends on them
  // The last kilometre, for its village and its woods, then the six kilometres at ×20.
  const page = await open('telephone', { depart: 5000 }), state = page.locator('#bench [role=status]').first(), size = page.viewportSize();
  if (!/WebGPU/.test(await page.locator('#bench').innerText())) report('webgpu: the page draws with another engine');
  const several = (list) => Object.entries(Object.groupBy(list, (what) => what)).map(([what, all]) => `${all.length} ${what}`).join(', ');
  const turn = async (to) => { // Leaves the textures of the new size out of the count: a picture of another size needs them.
    await page.evaluate(() => { asked.turning = true; asked.emptied = 0; });
    await page.setViewportSize(to);
    await page.waitForFunction((from) => asked.pictures > from + 4, await page.evaluate(() => asked.pictures), { polling: 200, timeout: 180_000 });
    const emptied = await page.evaluate(() => { dispatchEvent(new Event('resize')); asked.turning = false; return asked.emptied; });
    if (emptied !== 1) report(`webgpu: a turn to ${to.width} × ${to.height} empties the canvas ${emptied} times`);
  };
  await turn({ width: 844, height: 340 });
  await turn(size);
  const picture = (await page.evaluate(() => readPicture())).split(',')[1];
  writeFileSync(`${folder}webgpu.png`, Buffer.from(picture, 'base64'));
  if (await colours(page, picture) < 8) report('webgpu: the picture is empty');
  await page.waitForFunction(() => /terminée/.test(document.querySelector('#bench [role=status]').textContent), null, { polling: 500, timeout: 900_000 }).catch(() => report('webgpu: the measure never ended'));
  const { shaders, idle, pictures, checked } = await page.evaluate(() => asked);
  if (shaders.length) report(`webgpu: compiled while the picture is on show: ${several(shaders)}`);
  if (idle.length) report(`webgpu: created while no tile was on its way: ${several(idle)}`);
  if (checked < 50) report(`webgpu: no tile was on its way in ${checked} of ${pictures} pictures only: the other objects were hardly checked`);
  console.log(`webgpu: ${shaders.length} shader(s) or pipeline(s) out of place in ${pictures} pictures, ${idle.length} other object(s) in the ${checked} with no tile on its way |`, await state.innerText(), '|', (await page.locator('#bench').innerText()).replace(/\s*\n\s*/g, ' | '));
} else if (options.parcours) {
  let page = await open('telephone');
  const click = (selector) => page.evaluate((selector) => document.querySelector(selector).click(), selector); // Playwright's own click waits for a frame
  let nth = 0;
  /** Waits until the page shows the screen `game` and says `text`, holds the frames there, takes the picture and lets go. */
  const picture = async (name, game, text, settle = 0) => {
    const file = `${options.parcours}${options.langue === 'en' ? '-en' : ''}-${++nth}-${name}`, there = await page.waitForFunction(([game, text]) => globalThis.asleep = document.body.dataset.game === game && new RegExp(text).test(document.body.innerText.replace(/[\u00a0\u202f]/g, ' ')), [game, text], { polling: 20, timeout: 400_000 }).catch(() => null);
    if (settle) { await page.evaluate(() => { globalThis.asleep = false; }); await page.waitForTimeout(settle); await page.evaluate(() => { globalThis.asleep = true; }); }
    console.log(file, (await page.locator('body').innerText()).replace(/\s*\n\s*/g, ' | '));
    if (!there) report(`${file}: never came`);
    if (await colours(page) < 8) report(`${file}: the picture is empty`);
    await page.screenshot({ path: `${folder}${file}.png`, timeout: 120_000 });
    const badly = await page.evaluate((file) => {
      const wide = document.documentElement.scrollWidth - innerWidth, seen = [...document.querySelectorAll('button, a:not(p a), input')].map((node) => (node.matches('[type=radio], [type=checkbox]') ? node.closest('label') ?? node : node)).map((node) => [node, node.getBoundingClientRect()]).filter(([, box]) => box.width); // the whole line of a choice takes the finger
      const link = /credits/.test(file) || ![...document.querySelectorAll('a[href*="open-meteo.com"]')].some((node) => node.getBoundingClientRect().width) ? [] : [`${file}: the weather link is on the screen, and its place is in the credits`];
      return [...link, ...(wide > 0 ? [`${file}: the page is ${wide} px too wide`] : []), ...seen.filter(([, box]) => Math.min(box.width, box.height) < 44).map(([node, box]) => `${file}: « ${node.textContent} » is ${Math.round(box.width)} × ${Math.round(box.height)} px`)];
    }, file);
    badly.forEach(report);
    await page.evaluate(() => { globalThis.asleep = false; document.dispatchEvent(new Event('visibilitychange')); });
  };
  const birth = async (pseudo) => {
    await page.waitForSelector('.birth input', { timeout: 120_000 });
    await page.evaluate((pseudo) => { document.querySelector('.birth input').value = pseudo; document.querySelector('.birth fieldset .plain').click(); document.querySelector('.birth select').value = 'lyon'; document.querySelector('.birth form').requestSubmit(); }, pseudo);
    await page.waitForSelector('.identity'); await click('.birth .go'); await page.waitForSelector('.passport img:not([hidden])');
  };
  /** Puts both clocks at an instant, and has the page read the state. */
  const goTo = async (t) => {
    game.clock.t = t;
    for (let left = 3; left--;) { // on a busy machine the page may still be busy with an answer that has come: its next question is that one, and nothing more is asked
      const read = page.waitForResponse(/api\/bees\/\d+$/, { timeout: 20_000 }).catch((error) => { if (!left) throw error; });
      await page.evaluate(() => { globalThis.still = Date.now() + 5000; document.dispatchEvent(new Event('visibilitychange')); });
      if (await read) return;
    }
  };
  /** Through the birth, to the inn of the start. */
  const settles = async (pseudo) => {
    await birth(pseudo);
    await click('.birth .done');
    await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 });
  };
  /** `from`: the button of the moment, or the way out of the free flight around a tower, which opens the choice on its yellow zone. */
  const openChoice = async (from = '#moment button') => { await click(from); await page.waitForSelector('dialog.map.choice[open] .halts .list button', { timeout: 180_000 }); };
  /** From the inn, by the big map: to the halt of this name, or to the furthest one in reach. Two touches, one flight. */
  const leaveFor = async (name) => {
    await page.waitForTimeout(1000); // the button ignores a touch that comes too soon after a change
    await openChoice();
    const to = await page.evaluate((name) => { const rows = [...document.querySelectorAll('.halts .list button')], row = name ? rows.find((row) => row.querySelector('b').textContent === name) : rows.findLast((row) => !row.matches('.far')), go = document.querySelector('.halts .go'); row.click(); go.click(); go.click(); return row.textContent; }, name);
    console.log(`she leaves for ${to}`);
    await page.waitForSelector('body[data-game=deck]', { timeout: 180_000 });
    if (await page.evaluate(() => document.querySelector('dialog.map').open)) report('she has left, and the map is still open');
  };
  /** Through the birth and the first take-off. */
  const takeOff = async (halt = 'Gradins-Dorés') => { await settles('Miellette'); await leaveFor(halt); };
  const seated = async () => { await page.waitForTimeout(6000); await ready(page); };
  const started = game.clock.t;
  /** At rest: `ago` hours after she landed at `s` metres with `energy` points. `left`: hours since she took off; the day before, the coffee is offered. */
  const rests = async (hive, s, left, ago = 2, energy = 44) => {
    game.clock.t = started;
    const { id, flight } = await game.store.bee(hive);
    await game.store.save(id, { flight: { ...flight, s, t: started - ago * HOUR, stage: 2, wokenAt: started - left * HOUR, energy }, samples: [], events: [] });
    await goTo(started); await page.waitForTimeout(2500); await goTo(started); await seated(); // her landing is rewarded after the first read only: the scene and the talk that follow the second are passed meanwhile
  };
  /** The bee that `rests` puts at an inn has no sheet of her stage: it says so, and gives way to the choice. */
  const noSheet = async () => {
    expected = true; await click('#moment button'); await page.waitForFunction(() => /n’a pas de feuille/.test(document.querySelector('dialog[open]')?.textContent), null, { timeout: 180_000 }); expected = false; // nothing was written of this stage: a 404, which the browser logs
    await closeSheet(); await page.waitForTimeout(500);
    if (await page.evaluate(() => document.querySelector('#moment button').textContent) !== 'Choisir la prochaine halte') report('a stage without a sheet keeps her from the choice');
  };
  /** A finger of the phone, from the browser's own door: `type` is touchStart, touchMove, touchEnd or touchCancel. */
  const fingers = async (page) => { const door = await page.context().newCDPSession(page); return (type, x, y) => door.send('Input.dispatchTouchEvent', { type, touchPoints: /End|Cancel/.test(type) ? [] : [{ x, y, id: 1 }] }); };
  /** The upper part of the picture, where nothing is written. */
  const landscape = async () => (await page.screenshot({ clip: { x: 0, y: 0, width: page.viewportSize().width, height: 520 }, timeout: 120_000 })).toString('base64');
  /** How far two of them are: levels out of 255 on average, and the share of the points over 24. */
  const apart = (...pictures) => page.evaluate(async (pictures) => {
    const [a, b] = await Promise.all(pictures.map(async (data) => {
      const image = new Image(); image.src = `data:image/png;base64,${data}`; await image.decode();
      const context = Object.assign(document.createElement('canvas'), { width: image.width, height: image.height }).getContext('2d');
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, image.width, image.height).data;
    }));
    let sum = 0, over = 0;
    for (let i = 0; i < a.length; i += 4) { const gap = Math.max(...[0, 1, 2].map((k) => Math.abs(a[i + k] - b[i + k]))); sum += gap; if (gap > 24) over++; }
    return [sum / (a.length / 4), over / (a.length / 4)];
  }, pictures);
  /** One drag of a finger, or of a mouse, across the picture, from its middle or from `high` of its height. */
  const drag = async (touch, across, down, high = 0.5) => {
    const { width, height } = page.viewportSize(), x = width / 2, y = height * high, under = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.id, [x, y]);
    if (under !== 'stage') report(`${options.parcours}: « ${under} » lies where the drag starts`);
    const steps = [0.1, 0.4, 0.7, 1].map((k) => [x + across * k, y + down * k]);
    if (touch) { await touch('touchStart', x, y); for (const at of steps) await touch('touchMove', ...at); await touch('touchEnd'); }
    else { await page.mouse.move(x, y); await page.mouse.down(); for (const at of steps) await page.mouse.move(...at); await page.mouse.up(); }
  };
  /** On the narrowest phone, the row of the buttons holds in the page, and none covers another. */
  const rowFits = async (name) => {
    const size = page.viewportSize();
    await page.setViewportSize({ width: 360, height: 740 }); await page.waitForTimeout(500);
    const row = await page.evaluate(() => [...document.querySelectorAll('nav button')].map((button) => [button.id, button.getBoundingClientRect()]).filter(([, box]) => box.width).map(([id, { left, top, right, bottom }]) => [id, ...[left, top, right, bottom].map(Math.round)]));
    console.log(`${name}: 360 px wide, the row is ${row.map((one) => one.join(' ')).join(', ')}`);
    if (row.some(([, left, top, right, bottom], i) => left < 8 || right > page.viewportSize().width - 8 || row.slice(i + 1).some(([, l, t, r, b]) => left < r && l < right && top < b && t < bottom))) report(`${name}: the row does not hold on a screen 360 px wide`);
    await page.setViewportSize(size); await page.waitForTimeout(500);
  };
  /** Changes the look by the settings, open on the card: 0 for Texture, 1 for Poly. The engine closes, and comes back. */
  const reopened = async (choice) => {
    await page.evaluate((choice) => { const radio = document.querySelectorAll('.settings input')[choice]; globalThis.old = document.querySelector('#stage'); radio.focus(); radio.click(); }, choice);
    await page.waitForFunction(() => document.querySelector('#stage') !== globalThis.old && !document.querySelector('#stage').hidden, null, { timeout: 180_000 }); await ready(page);
  };
  const openSettings = () => page.evaluate(() => { document.querySelector('#settings').focus(); document.querySelector('#settings').click(); }), closeSheet = () => click('dialog[open] > button');
  /** The sentences of the bulletin that take more than one line. */
  const lines = async (name) => { const long = await page.evaluate(() => [...document.querySelectorAll('.bulletin p')].filter((p) => p.clientHeight > 1.5 * parseFloat(getComputedStyle(p).lineHeight)).map((p) => p.textContent)); console.log(`${name}: on two lines: ${long.join(' / ') || 'nothing'}`); };
  /** From one portrait to another, until her landscape is there. */
  const passTo = async (nth, name) => { await page.evaluate((nth) => document.querySelectorAll('#portraits button')[nth].click(), nth); await page.waitForFunction((name) => !('pass' in document.body.dataset) && document.querySelector('#portraits [aria-current=true]').ariaLabel.startsWith(name), name, { timeout: 180_000 }); await ready(page); };
  if (options.parcours === 'route') {
    const texts = JSON.parse(readFileSync(path(`../traductions/${options.langue}.json`), 'utf8')), START = 'Traboule-Miel', HALT = 'Tuile-Rousse';
    const says = (key, values = {}) => texts[key].replace(/[⌂¤]/g, '\0').replace(/\{(\w+)\}/g, (_, hole) => values[hole] ?? '\0').replace(/[.*+?()[\]|]/g, '\\$&').replace(/\s/g, '\\s').replaceAll('\0', '[^]*');
    /** A picture whose every word is there: no hole left open, no line cut by its box. */
    const told = async (name, game, text, settle = 1500) => {
      await picture(name, game, text, settle);
      const wrong = await page.evaluate(() => {
        const holes = document.body.innerText.match(/\{\w+\}/g) ?? [], cut = [...document.querySelectorAll('body :is(p, b, i, small, span, button, h2, h3, dt, dd, time)')].filter((node) => node.checkVisibility() && !node.closest('.unseen') && node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== 'inline');
        return [...holes, ...cut.map((node) => `« ${node.textContent} » is cut`)];
      });
      for (const one of wrong) report(`${name}: ${one}`);
    };
    const row = (name) => page.evaluate((name) => [...document.querySelectorAll('.halts .list button')].find((row) => row.querySelector('b').textContent === name).click(), name), top = () => page.evaluate(() => { document.querySelector('dialog[open]').scrollTop = 0; });
    await settles('Miellette'); await seated();
    await told('auberge', 'waiting', says('bulletin.inn', { name: START })); await lines('auberge');
    await openChoice(); await told('choix', 'waiting', says('halts.pick'));
    await row(HALT); await told('choisie', 'waiting', says('halts.leave', { name: HALT }));
    await click('.halts .go'); await page.waitForSelector('body[data-game=deck]', { timeout: 180_000 });
    await click('#vision'); await ready(page); await told('depart', 'deck', says('deck.label'));
    await goTo(started + 0.8 * HOUR); await seated(); await told('vol', 'deck', says('deck.label'));
    await click('#minimap'); await told('suivre', 'deck', says('deck.bound', { name: HALT })); await click('dialog.map .close');
    await click('#vision'); await told('tableau', 'deck', `${says('deck.bound', { name: HALT })}[^]*${texts['nectar.name']}\\s+\\d+\\s+(?!\\s|${texts['nectar.said']})`); // a screen reader hears the word once
    await goTo(started + 3 * HOUR); await seated(); await told('arrivee', 'waiting', `${says('moment.sheet')}[^]*${says('bulletin.inn', { name: HALT })}`); await lines('arrivee');
    await click('#moment button'); await page.waitForSelector('dialog[open] .entry', { timeout: 180_000 }); await top(); await told('feuille', 'waiting', `${says('sheet.of', { name: 'Lucie', stage: 1 })}[^]*${START} – ${HALT}`);
    await page.evaluate(() => document.querySelector('dialog[open] h3').scrollIntoView()); await told('feuille-moments', 'waiting', says('sheet.landing'));
    await closeSheet(); await click('#logbook'); await page.waitForSelector('dialog[open] .entry', { timeout: 180_000 }); await told('carnet', 'waiting', says('logbook.landed')); await closeSheet();
    await goTo(started + 8 * HOUR); await seated(); await told('nuit', 'waiting', says('moment.depart')); // 23 h in France
    await openChoice(); await told('nuit-choix', 'waiting', says('halts.pick')); await click('dialog.map .close');
    for (const [name, text, ...where] of [['nom-long', says('bulletin.coffee'), 201_423, 26], ['fortune', says('bulletin.camp'), 190_000, 26], ['sans-portee', says('bulletin.reachNone').split('\\s')[0], 186_400, 5, 0.5, 2]]) { await rests(1, ...where); await told(name, 'waiting', text); await lines(name); }
    await checkShaders(page, 'route');
  } else if (options.parcours === 'passeport') {
    const HERE = { longitude: 4.8512, latitude: 45.7603 }, sent = [], hear = () => page.on('request', (asked) => sent.push([asked.url(), asked.postData() ?? '', JSON.stringify(asked.headers())])), kept = `${folder}passeport-image.png`;
    /** A pseudo, « Me localiser », and what the list then says. */
    const locates = async (pseudo, sentence, name) => {
      await page.waitForSelector('.birth input', { timeout: 120_000 }); await picture(`${name}-pseudo`, 'birth', 'Me localiser', 3000);
      await page.evaluate((pseudo) => { document.querySelector('.birth input').value = pseudo; document.querySelector('.birth fieldset button').click(); }, pseudo);
      await picture(`${name}-ville`, 'birth', sentence);
      await page.evaluate(() => { document.querySelector('.birth select').value ||= 'lyon'; document.querySelector('.birth form').requestSubmit(); }); // refused, the list waits for a choice
      await page.waitForSelector('.identity'); await picture(`${name}-carte`, 'birth', 'Lucie[^]*Lyon[^]*Lumignon');
      await click('.birth .go'); await page.waitForSelector('.passport img:not([hidden])'); await picture(`${name}-passeport`, 'birth', 'Enregistrer l’image');
    };
    const number = () => page.evaluate(() => document.querySelector('.number').textContent.replaceAll(' ', '')), foot = () => page.evaluate(() => { const panel = document.querySelector('.birth'); panel.scrollTop = panel.scrollHeight; });
    await page.context().close();
    page = await open('telephone', undefined, options.page, false, { geolocation: HERE, permissions: ['geolocation'] }); hear();
    await locates('Miellette', 'La plus proche : Lyon', 'telephone');
    const secret = await number(), saved = page.waitForEvent('download');
    await foot(); await picture('telephone-numero', 'birth', 'C’est gardé');
    await click('.passport .go'); await (await saved).saveAs(kept);
    await click('.birth .done'); await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 });
    await click('.bulletin .plain'); await page.waitForSelector('dialog[open] .passport img:not([hidden])'); await picture('telephone-mon-passeport', 'waiting', 'Mon passeport');
    await click('dialog[open] > button'); await click('#profile'); await picture('telephone-profil', 'waiting', 'Changer de ville');
    await page.evaluate(() => [...document.querySelectorAll('dialog.profile .plain')].find((button) => button.textContent === 'Changer de ville').click()); await click('dialog.profile fieldset .plain'); await picture('telephone-changer-de-ville', 'waiting', 'Partir de cette ville');
    await page.evaluate(() => { document.querySelector('dialog.profile select').value = 'saint-etienne'; document.querySelector('dialog.profile .go').click(); }); await picture('telephone-autre-ville', 'waiting', 'Puits-de-Propolis', 3000);
    await page.context().close();

    page = await open('bureau'); hear(); // no permission: the browser refuses
    await locates('Butineuse', 'Position refusée', 'bureau');
    await click('.birth .done'); await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 });
    expected = true; // the browser logs the 409
    await page.evaluate((secret) => { location.hash = `bzz=${secret}`; }, secret); await page.waitForSelector('.passport img:not([hidden])');
    expected = false;
    if (await page.evaluate(() => location.hash)) report('passeport: the key stays in the address');
    if (await number() === secret) report('passeport: the passport on show is not the one of the hive that would be lost');
    await foot(); await picture('bureau-garder', 'birth', 'Garder cette ruchée');
    await click('.birth .done'); await picture('bureau-gardee', 'waiting', 'ruchée de Butineuse', 2000);
    await page.context().close();

    page = await open('telephone'); hear();
    await page.waitForSelector('.birth form ~ .plain', { timeout: 120_000 }); await click('.birth form ~ .plain'); await picture('telephone-rouvrir', 'birth', 'Importer l’image');
    expected = true; await page.route('**/assets/jsQR-*.js', (route) => route.abort('aborted')); await page.setInputFiles('.birth input[type=file]', kept); await picture('telephone-sans-reseau', 'birth', 'Pas de réseau. Réessaie'); await page.unroute('**/assets/jsQR-*.js'); expected = false; // before the reader has come: it is kept then
    await page.setInputFiles('.birth input[type=file]', { name: 'autre.png', mimeType: 'image/png', buffer: readFileSync(path('../moteur/public/apple-touch-icon.png')) }); await picture('telephone-autre-image', 'birth', 'Aucun QR code');
    await page.setInputFiles('.birth input[type=file]', kept); await picture('telephone-rouverte', 'waiting', 'ruchée de Miellette', 3000);
    await page.context().close();

    page = await open('bureau', undefined, options.page, false, {}); await page.waitForSelector('.birth form ~ .plain', { timeout: 120_000 }); await click('.birth form ~ .plain'); await picture('bureau-rouvrir', 'birth', 'Importer l’image');
    hear(); expected = true; await page.route('**/assets/main-*.js', (route) => route.abort('aborted')); await page.goto('about:blank'); await page.goto(`${site}#bzz=${secret}`); // the engine is cut: the page fails with the key in hand
    await page.waitForSelector('#loading[data-state=failed]', { timeout: 180_000 }); if (await page.evaluate(() => location.hash)) report('passeport: the key stays in the address of a page that failed');
    await page.unroute('**/assets/main-*.js'); await click('#loading button'); await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 }); expected = false;
    await picture('bureau-lien-repris', 'waiting', 'ruchée de Miellette', 3000);
    if (await page.evaluate(() => sessionStorage.length)) report('passeport: the key stays in the tab once the hive is open');
    if (sent.some((asked) => asked.some((text) => /4\.85|45\.76/.test(text)))) report('passeport: the position was sent');
    if (sent.some(([url, , headers]) => (url + headers).includes(secret))) report('passeport: the key was sent in an address or a header');
    console.log(`passeport: ${sent.length} requests read, ${sent.filter(([, body]) => body.includes(secret)).length} with the key in its body`);
  } else if (options.parcours === 'album') {
    const { store, journeys, clock } = game, SACK = '.trunk .item', press = (words, among = 'dialog[open] button') => page.evaluate(([words, among]) => [...document.querySelectorAll(among)].find((button) => button.textContent.includes(words)).click(), [words, among]);
    const openProfile = async () => { await click('#profile'); await page.waitForSelector('dialog.profile .families li', { timeout: 180_000 }); }, openSack = async () => { await click('#trunk'); await page.waitForSelector('dialog.trunk h3', { timeout: 180_000 }); };
    const down = (selector) => page.evaluate((selector) => document.querySelector(selector).scrollIntoView(), selector), wears = (sister, items) => page.evaluate(([sister, items]) => fetch(`/api/bees/${sister}/outfit`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items }) }).then(({ status }) => status), [sister, items]);
    /** On the last kilometres, then at the end of the line. */
    const arrives = async (sister) => { const { id, town, flight } = await store.bee(1, sister), { line } = journeys.get(town); await store.save(id, { flight: { ...flight, phase: 'flying', s: line.length - 3000, t: clock.t, stage: 3, wokenAt: clock.t - HOUR, destination: line.length }, samples: [], events: [] }); await goTo(clock.t + HOUR); };
    const sent = async (town, sister) => { const bee = await store.bee(1, sister); if (bee?.town !== town || bee.flight.phase !== 'resting') report(`album: nobody has left from ${town}`); };
    await settles('Miellette'); await openSack(); await picture('sac-vide', 'waiting', 'Rien dans le Sac', 1000); await closeSheet();
    await arrives(1); await page.waitForSelector('body[data-game=arrived]', { timeout: 240_000 });
    await page.waitForFunction(() => !document.querySelector('dialog[open]') && document.querySelector('#moment button')?.textContent === 'Sortir du tube', null, { timeout: 120_000 }); // she has told what the level gives: its card waits for that
    await openProfile(); await picture('profil', 'arrived', 'Voyageuse[^]*Niveau 2', 1000);
    if (await page.evaluate(() => /\d{4} \d{4}/.test(document.querySelector('dialog.profile').innerText))) report('album: the key is on the profile');
    await down('.levels'); await picture('badges', 'arrived', 'La Rassembleuse');
    await press('Album'); await picture('album', 'arrived', 'Ramenées : 1 sur 20');
    await press('Lucie'); await picture('carte', 'arrived', 'Faire partir une sœur'); await press('Faire partir'); await picture('soeur', 'waiting', 'Lucie 2, ruchée de', 8000); await sent('lyon', 2);
    await openProfile(); await press('Album'); await press('Flo'); await picture('carte-flo', 'waiting', 'Pas encore partie'); await press('Faire partir'); await picture('flo', 'waiting', 'Flo, ruchée de Miellette', 8000); await sent('paris', 3);
    for (const item of ['acc-beret', 'acc-echarpe', 'acc-basket-montante']) await store.addItem(1, item, 'given', 0);
    if (await wears(2, ['acc-beret']) !== 204) report('album: the sister cannot be dressed');
    await openSack(); await picture('sac', 'waiting', 'Tenue de Flo[^]*Porté par', 1000);
    await press('Béret', SACK); await picture('sac-demande', 'waiting', 'Le lui prendre', 500);
    await press('Prendre'); await page.waitForLoadState('networkidle'); await picture('sac-pris', 'waiting', 'Tenue de Flo', 3000);
    if (!(await store.bee(1, 3)).outfit.includes('acc-beret') || (await store.bee(1, 2)).outfit.length) report('album: the beret did not go from one to the other');
    await closeSheet(); await openProfile(); await press('Album'); await press('Mélissa'); await picture('refus', 'waiting', 'Toutes tes places sont prises');
    const cookies = await page.context().cookies(), status = await page.evaluate(() => fetch('/api/player').then((answer) => answer.json()));
    console.log(`album: level ${status.level}, ${status.bees.length} bees, cards ${status.cards.map(({ town }) => town).join(', ')}`);
    await checkShaders(page, 'album, telephone'); await page.context().close();

    await store.setLevel(1, 3); await store.addCard(1, 'nice', 'talk', clock.t); await store.addCard(1, 'annecy', 'talk', clock.t);
    page = await open('bureau'); await page.context().addCookies(cookies); await page.reload(); await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 }); await ready(page);
    await arrives(3); // Flo, on show
    await openProfile(); await picture('bureau-profil', 'arrived', 'Miellette[^]*Globe-butineuse', 1000); await down('.families'); await picture('bureau-badges', 'arrived', 'La Rassembleuse');
    await press('Album'); await picture('bureau-album', 'arrived', 'Ramenées : 2 sur 20'); await down('.profile ul ~ ul'); await picture('bureau-rares', 'arrived', 'Coralie');
    await press('Lucie'); await picture('bureau-carte', 'arrived', 'déjà en route'); await closeSheet();
    await openSack(); await picture('bureau-sac', 'arrived', 'sa tenue ne change plus', 1000); await closeSheet();
    await checkShaders(page, 'album, bureau');
  } else if (options.parcours === 'objet') {
    const target = () => page.evaluate(() => { const { x, y, width, height } = document.querySelector('#find').getBoundingClientRect(); return { x: Math.round(x + width / 2), y: Math.round(y + height / 2), width: Math.round(width), height: Math.round(height) }; });
    const signal = async (t) => { const told = page.waitForResponse(/\/presence$/, { timeout: 180_000 }); await goTo(t); return (await (await told).json()).glimmer; };
    /** The instant when she is `seconds` before the object, by the server's clock. */
    const before = async (seconds) => { const glimmer = await signal(game.clock.t); await goTo(Math.round(glimmer.passesAt - seconds * 1000)); };
    const drawn = page.waitForResponse(/\/presence$/, { timeout: 120_000 });
    await settles('Miellette'); // a player from before the collection: she has the twenty that every hive was given, and the five that are left can be found
    const kept = ['acc-canotier', 'acc-masque-concombre', 'acc-sac-a-dos', 'acc-ordinateur', 'acc-botte'], given = game.accessories.filter(({ id, model }) => model && !kept.includes(id)), toFind = `À trouver : ${game.accessories.length - given.length - 1}`; // she catches one
    for (const { id } of given) await game.store.addItem(1, id, 'given', 0);
    await leaveFor('Gradins-Dorés');
    const { glimmer } = await (await drawn).json();
    console.log(`objet: ${glimmer.item} on ${glimmer.spot.id}, in ${Math.round((glimmer.passesAt - game.clock.t) / 1000)} s`);
    // The view is turned, then the object comes in reach: the view goes back to it by itself. Turned again, it stays so and the page asks for nothing, until « Une lueur… » is pressed.
    const touch = await fingers(page), told = () => page.evaluate(() => ({ asks: /Touche la lueur/.test(document.body.innerText), zone: !document.querySelector('#find').hidden, turned: !document.querySelector('#recentre').hidden }));
    const isTold = async (name, asks, turned) => { const now = await told(); console.log(`${name}: ${JSON.stringify(now)}`); if (now.asks !== asks || now.zone !== asks || now.turned !== turned) report(`${name}: the page should ${asks ? '' : 'not '}ask for the glow, in a view ${turned ? '' : 'not '}turned`); };
    await before(60);
    await click('#vision');
    await page.waitForTimeout(3000); await ready(page);
    await drag(touch, 190, 40, 0.7); await page.waitForTimeout(3000);
    await isTold('turned, nothing in reach', false, true);
    await picture('tournee-avant', 'deck', 'Tableau de vol');
    await before(27);
    await picture('tournee-a-portee', 'deck', 'Touche la lueur');
    await page.waitForTimeout(4000);
    await isTold('in reach', true, false);
    await drag(touch, 190, 40, 0.7); await page.waitForTimeout(3000);
    await isTold('turned again', false, true);
    await picture('retournee', 'deck', 'Tableau de vol');
    await click('#vision');
    await before(27);
    await picture('signal', 'deck', 'Une lueur au bord du chemin', 1500);
    await click('#moment button');
    for (const [name, seconds] of [['loin', 25], ['pres', 6]]) {
      await before(seconds);
      await page.waitForTimeout(4000); await ready(page); // the view turns towards it
      await picture(name, 'deck', 'Touche la lueur', 500);
      const { width, height, ...at } = await target();
      if (name === 'loin') await isTold('after « Une lueur… »', true, false);
      console.log(`${name}: ${seconds} s before, a zone of ${width} × ${height} px around ${at.x}, ${at.y}`);
      if (Math.min(width, height) < 44) report(`${name}: the zone to touch is ${width} × ${height} px`);
      if (await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.id, at) !== 'find') report(`${name}: something covers the object`);
    }
    let asked = 0; // the first answer gets lost, and the phone asks again once the object is out of reach: it is hers, and she gets its stamp
    await page.route('**/api/bees/*/finds/*', async (route) => { if (asked++) return route.continue(); await route.fetch(); game.clock.t += 30_000; await route.abort('aborted'); });
    const again = page.waitForResponse(/\/finds\/\d/, { timeout: 120_000 });
    await page.evaluate(() => document.querySelector('#find').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })));
    await picture('tampon', 'deck', 'Masque aux concombres[^]*Trouvé à');
    console.log(`objet: asked ${asked} times, the last answer is ${(await again).status()}`);
    if (asked !== 2 || (await again).status() !== 409) report('objet: the lost answer was not asked again');
    await page.evaluate(() => document.querySelector('dialog[open] .go').click());
    await picture('sac', 'deck', toFind, 2000);
    await page.evaluate(() => document.querySelector('.missing').scrollIntoView());
    await picture('a-trouver', 'deck', toFind);
    await page.evaluate(() => document.querySelector('dialog[open] h2').scrollIntoView());
    for (const name of ['Masque aux concombres', 'Béret', 'Écharpe', 'Bottes', 'Baskets']) await page.evaluate((name) => [...document.querySelectorAll('.trunk .item')].find((button) => button.textContent.includes(name))?.click(), name); // the boots are not hers yet
    await page.waitForLoadState('networkidle');
    await picture('habillee', 'deck', 'Masque aux concombres', 4000);
    const worn = await page.evaluate(() => [...document.querySelectorAll('.trunk .item[aria-pressed=true]')].map((button) => button.querySelector('b').textContent));
    console.log(`objet: she wears ${worn.join(', ')}`);
    if (worn.length !== 5) report(`she wears ${worn.length} items, not 5 with her candle`);
    await page.evaluate(() => document.querySelector('dialog[open] > button').click());
    await picture('paysage', 'deck', 'Vision|Tableau de vol', 3000);
    await click('#trunk'); // the row of the landscape has it too
    await page.waitForSelector('.trunk .item', { state: 'attached', timeout: 180_000 });
    await page.evaluate(() => [...document.querySelectorAll('.trunk .item')].find((button) => button.textContent.includes('Béret')).click());
    await page.waitForLoadState('networkidle');
    await picture('sac-paysage', 'deck', toFind, 3000);
    await page.evaluate(() => document.querySelector('dialog[open] > button').click());
    await picture('paysage-sans-beret', 'deck', 'Tableau de vol', 4000);
    await click('#vision');
    await click('#trunk');
    await picture('sac-tube', 'deck', toFind, 3000);
    await page.evaluate(() => document.querySelector('dialog[open] > button').click());
    await click('#logbook');
    await picture('carnet', 'deck', 'Trouvé : Masque aux concombres');
    await checkShaders(page, 'objet');
  } else if (options.parcours === 'soir') {
    const DUSK = Date.parse('2026-06-21T20:30Z'), { clock } = game, twin = await game.twin(), other = await twin.create('twin', 'Jumelle', 'lyon');
    await twin.depart(other, 1, 'tain'); // the same flight, flown before: it says when she will be the fastest
    clock.t = DUSK;
    const { moments, title } = await twin.sheet(other, 1, 1), peak = moments.find((m) => m.slot === 'peak') ?? moments[1];
    clock.t = started;
    const settled = () => page.evaluate(() => new Promise((done) => { // held on the very picture where the tiles are all there: a replay starts with the next one
      const stage = document.querySelector('#stage'); let gone = stage.dataset.tiles !== 'ready';
      const watch = new MutationObserver(() => { if (stage.dataset.tiles !== 'ready') gone = true; else if (gone) { globalThis.asleep = true; watch.disconnect(); done(); } });
      watch.observe(stage, { attributeFilter: ['data-tiles'] });
      setTimeout(done, 180_000);
    }));
    await takeOff('Vigne-Bourdonne');
    await click('#vision');
    const there = settled();
    await goTo(peak.t);
    await there;
    await page.evaluate(() => { globalThis.asleep = false; });
    await page.waitForTimeout(5000); await ready(page); // the view eases towards her
    const live = await landscape();
    await click('#vision');
    await goTo(DUSK);
    await picture('soir', 'waiting', 'La Feuille d’étape', 4000);
    const focusOn = async (id) => { const at = await page.evaluate(() => (document.activeElement.checkVisibility() ? document.activeElement.id : 'a hidden element')); console.log(`focus after the replay: ${at}`); if (at !== id) report(`the focus is on ${at || 'nothing'}, not on ${id}`); };
    await click('#vision');
    await click('#moment button');
    await page.waitForSelector('dialog[open] .entry', { timeout: 180_000 });
    await click('dialog[open] .entry');
    await click('#replay button');
    await focusOn('vision'); // over the landscape the logbook has no button
    await click('#vision');
    await picture('lue', 'waiting', 'Choisir la prochaine halte'); // the sheet is read: the choice comes
    await click('#logbook');
    await page.waitForSelector('dialog[open] ol + button', { timeout: 180_000 });
    await click('dialog[open] ol + button');
    await page.waitForFunction(() => document.querySelectorAll('dialog[open]').length === 2, null, { polling: 100, timeout: 30_000 });
    await picture('feuille', 'waiting', `Lucie, étape 1[^]*${title.from} – ${title.to}[^]*à revoir`);
    await page.evaluate(() => [...document.querySelectorAll('dialog[open]')].at(-1).querySelector('h3').scrollIntoView());
    await picture('feuille-moments', 'waiting', 'à revoir');
    await page.evaluate(() => { for (const sheet of document.querySelectorAll('dialog[open]')) sheet.querySelector(':scope > button').click(); });
    await click('#logbook');
    await picture('carnet', 'waiting', 'Carnet de bord[^]*Feuille de l’étape 1');
    await page.evaluate(() => document.querySelector('dialog[open] ol + button').click()); // the sheet, over the logbook
    await page.waitForFunction(() => document.querySelectorAll('dialog[open]').length === 2, null, { polling: 100, timeout: 30_000 });
    const again = settled();
    await page.evaluate((nth) => [...document.querySelectorAll('dialog[open]')].at(-1).querySelectorAll('.entry')[nth].click(), moments.indexOf(peak)); // the sheet has a row for each moment, in the same order
    await again;
    const replayed = await landscape();
    const [mean, far] = await apart(live, replayed);
    console.log(`rejeu: ${mean.toFixed(2)} levels out of 255 apart from the live picture on average, ${(far * 100).toFixed(2)} % of the points over 24`);
    if (far > 0.02) report('the replay does not look like the instant that was lived');
    for (const [name, data] of [['vecu', live], ['rejoue', replayed]]) writeFileSync(`${folder}soir-${name}.png`, Buffer.from(data, 'base64'));
    await page.evaluate(() => { globalThis.asleep = false; });
    await picture('rejeu', 'waiting', 'Revenir au direct');
    await click('#replay button');
    await picture('retour', 'waiting', 'Choisir la prochaine halte', 3000);
    if (await page.evaluate(() => 'replay' in document.body.dataset)) report('the replay never ended');
    await focusOn('logbook');
    await page.route('**/api/bees/*/log', async (route) => { await new Promise((done) => { setTimeout(done, 5000); }); await route.continue(); });
    const late = page.waitForResponse(/\/log$/, { timeout: 180_000 });
    await click('#logbook');
    await picture('attente', 'waiting', 'Un instant');
    await page.evaluate(() => document.querySelector('dialog[open] > button').click());
    await late; await page.waitForTimeout(1000);
    if (await page.evaluate(() => !!document.querySelector('dialog[open]'))) report('a late answer opened the logbook again');
    await checkShaders(page, 'soir');
  } else if (options.parcours === 'auberge') {
    await settles('Miellette');
    await rests(1, 186_400, 5);
    await picture('telephone-jour', 'waiting', 'À l’auberge : Arc-en-Cire\\.[^]*64\\s*de nectar · plein dans 3\\sh\\s36[^]*3 haltes à portée, jusqu’à Rive-Bourdonnante');
    await lines('telephone-jour');
    await goTo(started + 8 * HOUR); await seated(); // 23 h in France
    await picture('telephone-nuit', 'waiting', 'À l’auberge : Arc-en-Cire\\.[^]*100\\s*de nectar · plein');
    await rests(1, 190_000, 26);
    await picture('fortune', 'waiting', 'Auberge de fortune, au bord de la ligne\\.[^]*à portée[^]*Café : \\+10\\s*de nectar');
    await lines('fortune');
    await rests(1, 201_423, 26);
    await picture('nom-long', 'waiting', 'À l’auberge : Entre-deux-Nectars\\.[^]*à portée[^]*Café : \\+10\\s*de nectar');
    await lines('nom-long');
    await rests(1, 186_400, 5, 0.5, 2);
    await picture('sans-portee', 'waiting', 'Aucune halte à portée\\.\\sEntre-.*49\\smin\\sde\\srepos\\.');
    await lines('sans-portee');
    await checkShaders(page, 'auberge, telephone');
    await page.context().close();
    page = await open('bureau');
    await settles('Butineuse');
    await rests(2, 186_400, 5);
    await picture('bureau-jour', 'waiting', 'À l’auberge : Arc-en-Cire\\.[^]*64\\s*de nectar');
    await checkShaders(page, 'auberge, bureau');
  } else if (options.parcours === 'animations') {
    const { clock, store, sky, line } = game, texts = JSON.parse(readFileSync(path('../traductions/fr.json'), 'utf8'));
    let from = Infinity; // milliseconds that the clock of the page is ahead of that of the server
    /** Both clocks go on with the pictures: the server is told what the page has counted before each question. */
    const wind = async () => {
      from = Infinity;
      await page.route('**/api/**', async (route) => { const still = await page.evaluate(() => globalThis.still).catch(() => null); if (still) clock.t = Math.max(clock.t, still - from); await route.continue(); });
    };
    /** Holds the pictures of the act at each instant, then the first one after it. */
    const film = async (name, instants, { shots = [] } = {}) => {
      for (const [i, at] of [...instants, 'after'].entries()) {
        const there = await page.waitForFunction(() => globalThis.asleep && globalThis.drawn, null, { polling: 50, timeout: 240_000 }).catch(() => null);
        if (!there) { report(`${name}: the picture at ${at} never came`); break; }
        const acts = await page.evaluate(() => 'act' in document.body.dataset);
        if (acts !== (at !== 'after')) report(`${name}: at ${at} the act ${acts ? 'still plays' : 'is over'}`);
        const shot = (await page.screenshot({ timeout: 120_000 })).toString('base64');
        if (await colours(page, shot) < 6) report(`${name}: the picture at ${at} is empty`);
        shots.push(shot);
        if (i === instants.length) break;
        await page.evaluate(() => { globalThis.asleep = false; });
      }
      await contactSheet(page, shots, shots.length, `animations-${name}`, page.viewportSize());
      await page.evaluate(() => { globalThis.asleep = false; });
      console.log(`${name}: ${shots.length} pictures`);
      return shots;
    };
    const stops = (instants) => page.evaluate((instants) => { globalThis.stops = [...instants, 1e9]; }, instants), acting = () => page.evaluate(() => 'act' in document.body.dataset);
    /** Waits for pictures, not for time. */
    const pictures = (count) => page.evaluate((count) => new Promise((done) => { const from = globalThis.drawn, wait = () => (globalThis.drawn >= from + count ? done() : setTimeout(wait, 20)); wait(); }), count);
    const steps = () => page.evaluate(() => { globalThis.step = 100; globalThis.flows = 100; }), escape = async () => { await page.keyboard.press('Escape'); await page.waitForFunction(() => !('act' in document.body.dataset), null, { polling: 50, timeout: 30_000 }).catch(() => report('Escape does not end the act')); };
    /** Puts both clocks at an instant. */
    const jump = async (t) => { await goTo(t); from = await page.evaluate(() => globalThis.still) - t; await steps(); };
    const chooses = async (name, from) => { await page.waitForTimeout(1000); await openChoice(from); await page.evaluate((name) => { [...document.querySelectorAll('.halts .list button')].find((row) => row.querySelector('b').textContent === name).click(); document.querySelector('.halts .go').click(); }, name); };
    /** Three seconds before she lands, over a landscape that is there. */
    const arrives = async (landing) => { await jump(landing - 60_000); await ready(page); await jump(landing - 3000); };
    const flight = async (hive) => (await store.bee(hive)).flight, lands = async () => (await page.evaluate(async () => (await (await fetch('/api/bees/1')).json()).forecast.landsAt));
    const focus = async (name, wanted) => { const at = await page.evaluate(() => document.activeElement.closest('[id]')?.id); console.log(`${name}: the focus is on ${at}`); if (at !== wanted) report(`${name}: the focus is on ${at}, not on ${wanted}`); };
    /** What was asked of the server since `began`, the reads and the signals of the player apart. */
    const asked = (began) => game.heard.slice(began).filter((line) => !/^GET |presence|\/admin/.test(line));
    const story = [];
    sky.now = { ...CALM, temperature: 21, cloudCover: 20 }; await wind();

    await settles('Miellette'); await jump(clock.t); await ready(page);
    const leaves = [0.1, 0.8, 1.7, 2.5, 4.4, 5.8, 7, 8.4, 9.8]; await stops(leaves); // from the ledge of the tower to the tube
    const began = game.heard.length; await chooses('Gradins-Dorés');
    const away = await film('depart-telephone', leaves); story.push(away[1], away[2], away[5], away[7]);
    await focus('depart', 'vision');
    if (String(asked(began)) !== 'POST /api/bees/1/depart' || (await flight(1)).phase !== 'flying') report(`a departure asked ${asked(began)}`);

    const landing = await lands(), before = game.heard.length; const seen = [0.1, 2.4, 4.1, 5.8, 7.2, 8.6, 9.7, 10.1, 10.4, 10.7, 10.8]; await stops(seen); await arrives(landing); // the last ones: she must be in the picture when the sheet comes back
    const home = await film('arrivee-telephone', seen); story.push(home[2], home[4], home[5]);
    await page.waitForFunction((sheet) => !document.querySelector('dialog[open]') && document.querySelector('#moment button').textContent === sheet, texts['moment.sheet'], { polling: 50, timeout: 180_000 }).catch(() => report('arrivee: the talk was not passed')); // then the button has the focus back
    await focus('arrivee', 'moment');
    if (asked(before).some((line) => !/bees\/1\/talk$/.test(line))) report(`an arrival asked ${asked(before)}`); // the talk is passed for her
    await picture('bulletin', 'waiting', `${texts['moment.sheet']}[^]*À l’auberge : Gradins-Dorés`, 2500);
    story.push((await page.screenshot({ timeout: 120_000 })).toString('base64')); await contactSheet(page, story, 4, 'animations-histoire');

    /** Opens the sheet of the stage and closes it once its answer has come: the button then says the choice, however long that takes. */
    const readsSheet = async () => { await page.waitForFunction((choice) => {
      const button = document.querySelector('#moment button'), sheet = document.querySelector('dialog[open]');
      if (button.textContent === choice) { sheet?.querySelector(':scope > button').click(); return true; }
      if (!sheet) button.click(); // it ignores a touch that comes too soon after a change
    }, texts['moment.depart'], { polling: 300, timeout: 120_000 }).catch(() => report('the sheet of the stage never gives way to the choice')); await ready(page); }; // an act does not wait long for its landscape, and `stops` counts from a landscape that is there
    /** From the inn to the next one, the act of the departure skipped, up to three seconds before she lands. */
    const goesTo = async (name) => {
      await readsSheet();
      await chooses(name); await page.waitForSelector('body[data-act]', { state: 'attached', timeout: 180_000 }).catch(() => report(`${name}: the departure plays nothing`));
      await escape(); await pictures(3);
      if ((await flight(1)).phase !== 'flying') report(`${name}: she has not left`);
      return lands();
    };
    await jump(clock.t + 4 * HOUR); const second = await goesTo('Tuile-Rousse'); await stops([2.1]); await arrives(second); await page.waitForFunction(() => globalThis.asleep, null, { polling: 50, timeout: 240_000 });
    if (!await acting()) report('the second arrival plays nothing');
    const t = clock.t = Math.max(clock.t, await page.evaluate(() => globalThis.still) - from);
    await page.reload(); await page.waitForSelector('#stage:not([hidden])', { timeout: 180_000 }); await jump(t + 2000); await ready(page); await pictures(5);
    if (await acting()) report('a page loaded again in the middle of an arrival plays it again');
    await picture('rechargee', 'waiting', 'À l’auberge : Tuile-Rousse', 500);

    await jump(clock.t + 8 * HOUR); const unseen = await goesTo('Boucle-d’Ambre') + 2 * HOUR;
    await page.goto('about:blank'); clock.t = unseen; from = Date.now() - unseen;
    await page.addInitScript(() => { globalThis.step = 100; globalThis.stops = [0.1, 2.6, 4, 5.2, 1e9]; });
    await page.goto(site); await film('sans-temoin-telephone', [0.1, 2.6, 4, 5.2]);
    await picture('sans-temoin', 'waiting', 'À l’auberge : Boucle-d’Ambre', 2500);

    // Two kilometres before Montélimar: she lands on the ledge of its tower, then takes off, comes back by the button, where the choice opens by itself, and leaves from the yellow zone.
    const { id, flight: slept } = await store.bee(1), woke = clock.t - HOUR;
    await store.save(id, { flight: { ...slept, phase: 'flying', s: 146_000, t: clock.t, stage: slept.stage + 1, wokenAt: woke, destination: 148_115, energy: 60 }, samples: [{ t: woke, s: 121_000, speed: 25, weather: CALM }], events: [{ t: woke, kind: 'wake', s: 121_000 }] });
    await jump(clock.t + 1000); await page.waitForSelector('body[data-game=deck]', { timeout: 180_000 });
    const down = [0.1, 2.6, 4.7, 6.4, 8, 9.4, 10.2]; await stops(down); await arrives(await lands()); await film('arrivee-tour', down);
    await picture('tour', 'waiting', 'Pose le doigt sur l’image[^]*À l’auberge : Nougat-la-Ruche', 2500);
    await readsSheet(); await page.keyboard.down('ArrowUp'); await page.waitForSelector('body[data-free]', { timeout: 60_000 }); await pictures(45); await page.keyboard.up('ArrowUp');
    await picture('en-l-air', 'waiting', 'Rentrer[^]*Zone jaune \\d+ m');
    const off = [0.1, 0.8, 2.5, 4.4, 6, 7, 7.8]; await stops(off); await chooses('Trois-Alvéoles', '#free .home'); await film('depart-zone', off);
    if ((await flight(1)).phase !== 'flying' || await page.evaluate(() => 'free' in document.body.dataset)) report('from the yellow zone she has not left, or the free flight goes on');
    await checkShaders(page, 'animations, telephone'); await page.context().close();

    // At night, on a desktop; then a headwind that leaves her at 5 km/h: she waits before the door until she is truly there.
    clock.t = started; page = await open('bureau'); await wind();
    await settles('Butineuse'); await jump(Date.parse('2026-06-21T22:00Z')); await ready(page);
    const night = [0.1, 0.8, 2.5, 4.4, 5.8, 7.5, 9.8]; await stops(night); await chooses('Gradins-Dorés'); await film('depart-bureau-nuit', night);
    await click('#vision'); const lit = [0.1, 2.4, 4.1, 5.8, 7.2, 8.6, 9.7]; await stops(lit); await arrives(await lands()); await film('arrivee-bureau-nuit', lit);
    await click('#vision'); await picture('bureau-nuit', 'waiting', 'À l’auberge : Gradins-Dorés', 2500);
    const heading = line.points.find(({ s }) => s >= 25_100).heading; sky.now = { ...CALM, temperature: 12, windSpeed: 45, windFrom: heading };
    await jump(clock.t + 13 * HOUR); await jump(clock.t + 60_000); await readsSheet();
    const slow = [0.4, 2.2, 3, 4.5, 6, 6.8, 7.6]; await stops(slow); await chooses('Tuile-Rousse'); await film('vent-de-face-bureau', slow);
    const speed = await page.evaluate(async () => (await (await fetch('/api/bees/1')).json()).speed); console.log(`vent de face: ${speed} km/h`); if (speed !== 5) report(`she flies at ${speed} km/h, not at 5`);
    await checkShaders(page, 'animations, bureau'); await page.context().close();

    // Less motion: still pictures.
    sky.now = { ...CALM, temperature: 21, cloudCover: 20 }; clock.t = started; SCREENS.telephone.reducedMotion = 'reduce'; page = await open('telephone'); await wind();
    await settles('Calme'); await jump(clock.t); await ready(page);
    await stops([0.3, 1.6, 2.3]); await chooses('Gradins-Dorés'); await film('depart-calme', [0.3, 1.6, 2.3]);
    await stops([0.3, 1.6, 2.3]); await arrives(await lands()); await film('arrivee-calme', [0.3, 1.6, 2.3]);
    await checkShaders(page, 'animations, calme');
  } else if (options.parcours === 'vue') {
    const pictures = (count) => page.evaluate((count) => new Promise((done) => { const from = globalThis.drawn, wait = () => (globalThis.drawn >= from + count ? done() : setTimeout(wait, 20)); wait(); }), count);
    /** Where the way back is, under the strip of the portraits on a phone. Null when it is not shown. */
    const wayBack = () => page.evaluate(() => {
      const button = document.querySelector('#recentre'), box = button?.getBoundingClientRect();
      if (!box?.width) return null;
      const x = box.x + box.width / 2, y = box.y + box.height / 2;
      return { x, y, left: box.left, bottom: innerHeight - box.bottom, name: button.ariaLabel, free: button.contains(document.elementFromPoint(x, y)) };
    });
    /** From the usual view and back: `press` takes the way back. `soon`: in how many pictures the usual view must be there again, when it does not ease. */
    const round = async (name, when, touch, press, soon) => {
      await page.waitForTimeout(6000); await ready(page);
      if (await wayBack()) report(`${name}: the way back shows before the view has moved`);
      await picture(`${name}-defaut`, when, 'Tableau de vol');
      const usual = await landscape();
      await drag(touch, 190, 40); await pictures(3);
      const [, turned] = await apart(usual, await landscape()), back = await wayBack();
      console.log(`${name}: the drag changes ${(turned * 100).toFixed(1)} % of the points; the way back: ${JSON.stringify(back)}`);
      if (turned < 0.2) report(`${name}: the drag does not turn the view`);
      await picture(`${name}-tournee`, when, 'Tableau de vol');
      if (!back) return report(`${name}: no way back to the usual view`);
      if (back.name !== 'Recentrer' || !back.free || back.left > 40 || back.bottom > 80) report(`${name}: the way back is not a free button at the bottom left`);
      await press(back);
      if (soon) await pictures(soon); else await page.waitForTimeout(12_000);
      const [, left] = await apart(usual, await landscape());
      console.log(`${name}: ${(left * 100).toFixed(1)} % of the points still differ once it is taken`);
      if (left > 0.05) report(`${name}: the view is not back`);
      if (await wayBack()) report(`${name}: the way back is still there`);
      await picture(`${name}-recentree`, when, 'Tableau de vol');
    };
    /** The same in the tube, where the card leaves less of the picture. */
    const inTube = async (name, when, text = 'Carnet') => {
      await drag(touch, 190, 0); await pictures(3);
      const back = await wayBack();
      await picture(name, when, text);
      if (!back?.free) return report(`${name}: no way back to the usual view, or something covers it`);
      await tap(back); await pictures(2);
      if (await wayBack()) report(`${name}: the way back is still there`);
    };
    /** At an inn of fortune, the one place where she rests and the finger turns the view: at a halt it sends her off. */
    const waits = async (hive) => { await settles('Miellette'); await rests(hive, 190_000, 5); await noSheet(); await click('#vision'); };
    const touch = await fingers(page), tap = async ({ x, y }) => { await touch('touchStart', x, y); await touch('touchEnd'); };
    await waits(1);
    await round('telephone-attend', 'waiting', touch, tap);
    await click('#vision');
    await picture('telephone-tunnel', 'waiting', 'Bulletin', 3000);
    const upright = page.viewportSize();
    await page.setViewportSize({ width: 844, height: 390 }); await page.waitForTimeout(2000);
    await inTube('telephone-couche', 'waiting', 'Vision');
    await page.setViewportSize(upright); await page.waitForTimeout(1000);
    await leaveFor('Pollen-les-Melons');
    await goTo(game.clock.t + 60_000);
    await picture('telephone-carte', 'deck', 'Carnet', 2000);
    await rowFits('vue, the card');
    await inTube('telephone-carte-tournee', 'deck');
    await click('#settings'); await click('.settings .plain');
    await picture('telephone-credits', 'deck', 'Open-Meteo\\.com');
    await page.evaluate(() => document.querySelectorAll('dialog[open] > button').forEach((button) => button.click()));
    await click('#vision');
    await round('telephone-vole', 'deck', touch, async () => { // nobody presses it
      await page.waitForFunction(() => globalThis.asleep = document.querySelector('#recentre').style.getPropertyValue('--gauge') > 0.45, null, { polling: 50, timeout: 120_000 }).catch(() => report('the gauge of the way back does not fill'));
      await picture('telephone-jauge', 'deck', 'Tableau de vol');
      await page.waitForFunction(() => document.querySelector('#recentre').hidden, null, { polling: 50, timeout: 120_000 }).catch(() => report('the view does not go back by itself'));
    });
    await rowFits('vue, the landscape');
    await checkShaders(page, 'vue, telephone');
    await page.context().close();
    SCREENS.bureau.reducedMotion = 'reduce'; // the view then comes back at once
    page = await open('bureau');
    await waits(2);
    await round('bureau-attend', 'waiting', null, async () => {
      await page.evaluate(() => document.querySelector('#recentre').focus()); await page.keyboard.press('Enter');
      const focus = await page.evaluate(() => document.activeElement.id);
      if (focus !== 'vision') report(`after the way back the focus is on ${focus || 'nothing'}, not on vision`);
    }, 2);
    await click('#vision'); await leaveFor('Pollen-les-Melons');
    await picture('bureau-carte', 'deck', 'Carnet', 2000);
    await checkShaders(page, 'vue, bureau');
  } else if (options.parcours === 'reglages') {
    const pictures = (count, on = page) => on.evaluate((count) => new Promise((done) => { const from = globalThis.drawn, wait = () => (globalThis.drawn >= from + count ? done() : setTimeout(wait, 20)); wait(); }), count);
    /** Two fingers, `from` px apart, which end `apart` px from each other around a point of the page. */
    const pinch = async (on, apart, x, y, from = 100) => {
      const door = await on.context().newCDPSession(on), at = (gap) => [{ x: x - gap / 2, y, id: 1 }, { x: x + gap / 2, y, id: 2 }];
      await door.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(from).slice(0, 1) });
      await door.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(from) });
      for (const k of [0.25, 0.5, 0.75, 1]) await door.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(from + (apart - from) * k) });
      await door.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await pictures(3, on);
      const scale = await on.evaluate(() => visualViewport.scale);
      if (scale !== 1) report(`a pinch around ${Math.round(x)}, ${Math.round(y)} enlarges the page ${scale} times`);
    };
    const moved = (on = page) => on.evaluate(() => document.querySelector('#recentre').getBoundingClientRect().width > 0);
    const isMoved = async (name, wanted, on = page) => { if (await moved(on) !== wanted) report(`${name}: « Recentrer » should ${wanted ? '' : 'not '}be there`); };
    const kept = () => page.evaluate(() => ['hyperbzz.realistic', 'hyperbzz.keepTexture'].map((key) => localStorage.getItem(key)));
    await page.evaluate(() => { globalThis.step = 1200; });
    await takeOff(); await goTo(game.clock.t + 60_000); await ready(page);
    await picture('carte', 'deck', 'Vision');
    await openSettings();
    await picture('parametres', 'deck', 'Affichage[^]*Texture : herbe');
    await click('#vision'); // under the panel: the look is seen behind it
    await reopened(1); console.log(`reglages: Poly chosen, the device keeps ${await kept()}`); await picture('parametres-poly', 'deck', 'Affichage');
    await reopened(0); console.log(`reglages: Texture chosen, the device keeps ${await kept()}`);
    await page.evaluate(() => document.querySelector('dialog[open] > button').click());
    await click('#vision'); await openSettings(); await page.keyboard.press('Escape');
    if (await page.evaluate(() => document.querySelector('dialog[open]') || document.activeElement.id !== 'settings')) report('Escape does not close the settings, or the gear does not get the focus back');
    await click('#vision'); await ready(page);
    await isMoved('at first', false);
    await picture('paysage', 'deck', 'Tableau de vol');
    const usual = await landscape(), back = async (name) => {
      await isMoved(name, true); await click('#recentre'); await page.waitForTimeout(500); await pictures(4); await isMoved(`${name}, back`, false);
      const [, left] = await apart(usual, await landscape()); console.log(`${name}: ${(left * 100).toFixed(1)} % of the points differ once it is centred`); if (left > 0.05) report(`${name}: the view is not back`);
    };
    await pinch(page, 260, 180, 330); await picture('zoom-pres', 'deck', 'Tableau de vol'); await back('two fingers apart');
    await page.mouse.move(180, 330); await page.mouse.wheel(0, 600); await pictures(3); await picture('zoom-loin', 'deck', 'Tableau de vol'); await back('the wheel');
    await page.keyboard.press('+'); await pictures(3); await back('the key +');
    for (const id of ['#trunk', '#minimap']) { // what starts on a button does nothing to the view
      const box = await page.evaluate((id) => { const { x, y, width, height } = document.querySelector(id)?.getBoundingClientRect() ?? {}; return width && { x: x + width / 2, y: y + height / 2, width }; }, id);
      if (!box) { report(`reglages: ${id} is not on the page`); continue; }
      await page.mouse.move(box.x, box.y); await page.mouse.wheel(0, 600); await pictures(3); await isMoved(`a wheel on ${id}`, false);
      const from = Math.min(100, box.width * 0.7); // both fingers start on it, and the browser takes no notice of a short pinch
      for (const apart of [from * 0.4, 260]) { await pinch(page, apart, box.x, box.y, from); await isMoved(`a pinch on ${id}`, false); await page.evaluate(() => document.querySelector('dialog[open] button')?.click()); }
    }
    await click('#trunk'); await picture('sac-a-dos', 'deck', 'Le Sac à dos'); await page.evaluate(() => document.querySelector('dialog[open] > button').click());
    if (await page.evaluate(() => !document.querySelector('#notice').hidden)) report('Poly is offered before any slow frame');
    await page.evaluate(() => { globalThis.step = 900; });
    await page.waitForSelector('#notice:not([hidden])', { timeout: 120_000 }).catch(() => report('two windows of slow frames, and Poly is not offered'));
    await page.evaluate(() => { globalThis.step = 1200; });
    await picture('avis', 'deck', 'Passer en Poly[^]*Garder Texture');
    await page.evaluate(() => document.querySelectorAll('#notice button')[1].click());
    console.log(`reglages: Texture kept, the device keeps ${await kept()}`);
    if ((await kept())[1] !== '1' || await page.evaluate(() => !document.querySelector('#notice').hidden)) report('« Garder Texture » is not remembered, or the offer stays');
    await checkShaders(page, 'reglages');
    await page.context().close();

    const noon = () => page.evaluate(() => { performance.now = () => 600_000; }); // the trial page counts its hour from it, for the wings and the sun
    page = await open('telephone', {}, 'plateau', true); // she stands still: the same pictures on any machine
    await noon(); await pictures(3);
    await pinch(page, 40, 180, 500); await isMoved('the free flight', true);
    await page.screenshot({ path: `${folder}reglages-libre-loin.png`, timeout: 120_000 });
    await click('#recentre'); await pictures(3); await isMoved('the free flight, back', false);
    await pinch(page, 260, 180, 500); await page.screenshot({ path: `${folder}reglages-libre-pres.png`, timeout: 120_000 });
    await click('#free .gear'); await page.screenshot({ path: `${folder}reglages-libre-parametres.png`, timeout: 120_000 });
    await page.context().close();

    // The card refuses every program of the first engine, which wears Texture.
    expected = true;
    page = await (await browser.newContext({ ...SCREENS.telephone, locale: 'fr-FR' })).newPage();
    await page.addInitScript(() => {
      const next = globalThis.requestAnimationFrame.bind(globalThis); let first;
      globalThis.requestAnimationFrame = (draw) => next((time) => draw(first ??= time)); // she stands still here too
      const read = WebGL2RenderingContext.prototype.getProgramParameter; let broken;
      WebGL2RenderingContext.prototype.getProgramParameter = function (program, what) { broken ??= this; return what === this.LINK_STATUS && this === broken ? false : read.call(this, program, what); };
    });
    await page.goto(new URL('?page=plateau', site).href);
    const told = await page.waitForSelector('#notice:not([hidden])', { timeout: 180_000 }).then((box) => box.innerText(), () => 'nothing');
    await page.waitForSelector('#stage[data-tiles=ready]', { timeout: 180_000 }).catch(() => report('Texture breaks, and Poly never opens'));
    await noon(); await page.waitForTimeout(3000);
    expected = false;
    const [remembered, seen] = [await page.evaluate(() => localStorage.getItem('hyperbzz.realistic')), await colours(page)];
    console.log(`reglages: the card refuses Texture, the page says « ${told.replace(/\s+/g, ' ')} », shows ${seen} colours and keeps ${remembered}`);
    if (told === 'nothing' || remembered !== null || seen < 8) report('the safety net under Texture does not hold');
    await page.screenshot({ path: `${folder}reglages-filet.png`, timeout: 120_000 });
  } else if (options.parcours === 'carte') {
    const { store, clock, line, villages } = game, noon = clock.t;
    /** Her third day, `s` metres from the start: she slept at kilometres 61 and 124. She flies to the next halt: the one she left for is behind her. */
    const fly = async (hive, s) => {
      const { id, flight } = await store.bee(hive);
      await store.save(id, { flight: { ...flight, phase: 'flying', s, t: clock.t, stage: 3, wokenAt: noon - 8 * HOUR, destination: villages.find((v) => v.s > s)?.s ?? line.length }, samples: [], events: [] });
      await goTo(clock.t + 60_000);
      await page.waitForTimeout(6000); await ready(page);
    };
    const past = async (hive) => {
      const { id, flight } = await store.bee(hive), days = [[56, 0, 61_000], [32, 61_000, 124_000]].map(([ago, from, to]) => [noon - ago * HOUR, from, to]), sample = (t, s) => ({ t, s, speed: 25, weather: CALM });
      await store.save(id, { flight, samples: days.flatMap(([t, from, to]) => [sample(t, from), sample(t + 14 * HOUR, to)]), events: days.flatMap(([t, from, to]) => [{ t, kind: 'wake', s: from }, { t: t + 14 * HOUR, kind: 'landed', s: to }]) });
    };
    /** What covers the small map, or what it covers. */
    const alone = async (name) => {
      const met = await page.evaluate(() => {
        const box = (node) => node.getBoundingClientRect(), map = box(document.querySelector('#minimap')), over = document.elementFromPoint(map.x + map.width / 2, map.y + map.height / 2)?.id;
        const others = [...document.querySelectorAll('nav button, #recentre, #moment, #news, #replay')].filter((node) => { const { left, right, top, bottom, width } = box(node); return width && left < map.right && right > map.left && top < map.bottom && bottom > map.top; });
        return [...(map.width < 96 || over !== 'minimap' ? [`the small map is under ${over}, ${map.width} px wide`] : []), ...others.map((node) => `the small map meets « ${node.textContent} »`)];
      });
      for (const text of met) report(`${name}: ${text}`);
    };
    /** The big map is over everything, the buttons included. */
    const covers = async (name) => { if (!await page.evaluate(() => { const { x, y, width, height } = document.querySelector('nav #vision').getBoundingClientRect(); return width && document.elementFromPoint(x + width / 2, y + height / 2)?.closest('dialog.map'); })) report(`${name}: the button of the view is not under the map`); };
    const escape = async () => { // the browser's own way out of a dialog
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('dialog.map').open && document.activeElement.id === 'minimap', null, { polling: 50, timeout: 30_000 }).catch(() => report('Escape does not close the map, or the focus is not back on the small one'));
    };
    const size = (width, height) => page.setViewportSize({ width, height });
    /** A finger that starts on the small map leaves the view as it is. One on the picture turns it: « Recentrer » comes, clear of the map, and the map does not move. */
    const steer = async (name) => {
      const touch = await fingers(page), look = () => page.evaluate(() => { const { x, y, right, bottom, width } = document.querySelector('#minimap').getBoundingClientRect(), back = document.querySelector('#recentre'), box = back.getBoundingClientRect(); return { map: { x, y, right, bottom, width }, open: document.querySelector('dialog.map').open, turned: back.checkVisibility(), back: { x: box.x, y: box.y } }; });
      const before = await look(), x = before.map.x + before.map.width / 2, y = before.map.y + before.map.width / 2;
      await touch('touchStart', x, y); for (const k of [40, 90, 140]) await touch('touchMove', x + k, y + k / 4); await touch('touchEnd');
      await page.waitForTimeout(3000);
      const slid = await look();
      if (slid.turned || slid.open) report(`${name}: a drag from the small map ${slid.open ? 'opened it' : 'turned the view'}`);
      await drag(touch, 110, 20); await page.waitForTimeout(3000);
      const after = await look();
      console.log(`${name}: the small map ends ${after.map.bottom} px down, « Recentrer » starts at ${after.back.x} px, ${after.back.y} px down`);
      if (!after.turned || after.back.y - after.map.bottom < 8) report(`${name}: « Recentrer » does not show, or touches the small map`);
      if (after.map.y !== before.map.y) report(`${name}: the small map moved from ${before.map.y} to ${after.map.y} px when « Recentrer » came`);
    };
    /** The choice on the screen: no name over another, or over a halt, and the departure seen without scrolling. */
    const tidy = async (name) => {
      const { told, wrong } = await page.evaluate(() => {
        const box = (node) => { const { left, right, top, bottom } = node.getBoundingClientRect(), air = node.matches('.name') ? (bottom - top) * 0.15 : 0; return { left, right, top: top + air, bottom: bottom - air, x: left, y: top, width: right - left, height: bottom - top }; }, chart = box(document.querySelector('.map .chart')), meet = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
        const names = [...document.querySelectorAll('.map .chart .name')], hives = [...document.querySelectorAll('.map .chart .hive')], dots = [...document.querySelectorAll('.map .chart .stop')].filter((dot) => meet(box(dot), chart)), go = document.querySelector('.halts .go'), at = box(go);
        const list = [...names, ...dots, ...hives], out = names.flatMap((a, i) => list.slice(i + 1).filter((b) => meet(box(a), box(b))).map((b) => `« ${a.textContent} » meets « ${b.textContent || b.getAttribute('class')} »`));
        if (!go.contains(document.elementFromPoint(at.x + at.width / 2, at.y + at.height / 2)) || at.bottom > innerHeight) out.push('the departure is not on the screen');
        return { told: `${dots.length} halts in the picture, named: ${names.map((name) => name.textContent).join(', ')}`, wrong: [...out, ...(names.length ? [] : ['no halt has its name'])] };
      });
      console.log(`${name}: ${told}`);
      for (const text of wrong) report(`${name}: ${text}`);
    };
    /** The first halt in reach is touched on the picture of the map itself, not in the list: the list then shows it, and she can leave. `touch`: a finger, or a mouse. */
    const pickOnMap = async (name, touch) => {
      const at = await page.evaluate(() => { const nth = [...document.querySelectorAll('.map .chart .stop')].findIndex((dot) => !dot.matches('.far')), { x, y, width, height } = document.querySelectorAll('.map .chart .stop')[nth].getBoundingClientRect(); return { nth, x: x + width / 2, y: y + height / 2 }; });
      await touch(at.x, at.y); await page.waitForTimeout(500);
      const { picked, go, free } = await page.evaluate(() => { const go = document.querySelector('.halts .go'); return { picked: [...document.querySelectorAll('.halts .list button')].flatMap((row, i) => (row.ariaPressed === 'true' ? [i] : [])), go: go.textContent, free: !go.disabled }; });
      console.log(`${name}: a touch on halt ${at.nth} of the map, at ${Math.round(at.x)}, ${Math.round(at.y)}: « ${go} »`);
      if (picked.join() !== String(at.nth) || !free) report(`${name}: a touch on halt ${at.nth} of the map picks ${picked.join() || 'nothing'}`);
    };
    const IN_REACH = 'À l’auberge[^]*Arc-en-Cire[^]*64\\s*de nectar[^]*Entre-deux-Nectars[^]*Partir';
    await settles('Miellette'); await rests(1, 186_400, 5); await noSheet();
    await click('#vision'); await click('#minimap'); // from the landscape: at the inn it is the choice too
    await picture('choix-telephone', 'waiting', IN_REACH, 1500); await tidy('choix-telephone');
    for (const [name, ...view] of [['petit', 360, 640], ['couche', 844, 390], ['bureau', 1280, 800]]) { await size(...view); await picture(`choix-${name}`, 'waiting', IN_REACH, 2500); await tidy(`choix-${name}`); }
    await size(390, 844); await page.waitForTimeout(1500);
    await pickOnMap('choix-touche', (x, y) => page.touchscreen.tap(x, y));
    await picture('choix-touche', 'waiting', 'Partir vers Entre-deux-Nectars', 500);
    await page.evaluate(() => [...document.querySelectorAll('.halts .list button')].find((row) => /Rive/.test(row.textContent)).click());
    await picture('choix-pris', 'waiting', 'Partir vers Rive-Bourdonnante', 1500); await tidy('choix-pris');
    await click('.map .turn'); await picture('choix-ligne', 'waiting', 'Recentrer', 1500); await tidy('choix-ligne');
    const { id: tired, flight: rested } = await store.bee(1); // on the server she has nothing left, and the page does not know yet
    await store.save(tired, { flight: { ...rested, t: clock.t, energy: 0 }, samples: [], events: [] });
    const refused = page.waitForResponse(/\/depart$/, { timeout: 180_000 });
    expected = true; await click('.halts .go'); const status = (await refused).status(); await page.waitForTimeout(500); expected = false; // the browser logs a 409
    if (status !== 409) report(`a departure out of reach is answered ${status}`);
    await picture('choix-refus', 'waiting', 'Départ impossible\\.', 1500); await tidy('choix-refus');
    await escape();
    await rests(1, 186_400, 5, 0.5, 2);
    await goTo(started + 9 * HOUR); await seated(); // midnight in France
    await click('#minimap');
    await picture('choix-nuit', 'waiting', '97\\s*de nectar[^]*Partir', 1500); await tidy('choix-nuit');
    await page.evaluate(() => [...document.querySelectorAll('.halts .list button')].find((row) => row.matches('.far')).click());
    await picture('choix-trop-loin', 'waiting', 'Partir vers', 1500);
    if (await page.evaluate(() => !document.querySelector('.halts .go').disabled)) report('she could leave for a halt that is out of reach');
    const onto = async (what) => { for (let i = 0; i < 40; i++) { await page.keyboard.press('Tab'); const at = await page.evaluate(() => document.activeElement.textContent); if (what.test(at)) return console.log(`keyboard: on « ${at} » after ${i + 1} Tab`); } report(`keyboard: ${what} is never reached`); };
    if (!/^Entre-deux/.test(await page.evaluate(() => { document.querySelector('dialog.map .close').click(); return new Promise((done) => setTimeout(() => { document.querySelector('#minimap').click(); setTimeout(() => done(document.activeElement.matches('.list button') && document.activeElement.textContent), 1500); }, 1000)); }))) report('the map does not open on its first halt');
    await page.keyboard.press('Shift+Tab'); await onto(/^Entre-deux/); await page.keyboard.press('Enter'); await onto(/^Partir vers Entre/); await page.keyboard.press('Enter');
    await picture('depart', 'deck', 'Tableau de vol', 4000);
    const gone = (await store.bee(1)).flight;
    if (gone.phase !== 'flying' || gone.destination !== 201_423 || await page.evaluate(() => document.querySelector('dialog.map').open)) report(`by the keyboard she did not leave: ${JSON.stringify(gone)}`);
    await checkShaders(page, 'carte, choix');
    await page.context().close();

    clock.t = noon; page = await open('telephone');
    await takeOff(); await past(2);
    await click('#vision');
    await fly(2, 132_000);
    await picture('paysage', 'deck', 'Tableau de vol'); await alone('paysage');
    await click('#minimap');
    await picture('suivre', 'deck', 'Montélimar, dans \\d', 500); await covers('suivre');
    const [deck, map] = await page.evaluate(() => ['.band', '.map'].map((from) => ['.over', '.commune'].map((name) => document.querySelector(`${from} ${name}`).textContent).join(' ')));
    if (deck !== map) report(`the deck says « ${deck} », and the map « ${map} »`);
    await click('.map .turn');
    await picture('ligne', 'deck', 'Recentrer', 500);
    await escape();
    await size(844, 390);
    await picture('paysage-couche', 'deck', 'Tableau de vol', 4000); await alone('paysage-couche');
    await click('#minimap');
    await picture('suivre-couche', 'deck', 'Montélimar, dans \\d', 1500); await covers('suivre-couche');
    await click('.map .turn');
    await picture('ligne-couche', 'deck', 'Recentrer', 500);
    await escape();
    await size(360, 640);
    /** Where the small map is, once the page has nothing to say above it: a slow machine makes it say that the network is gone, and that strip pushes the map down. */
    const spot = async () => { await goTo(clock.t); await page.waitForSelector('#news:empty', { state: 'attached', timeout: 180_000 }); return page.evaluate(() => { const { x, y, width } = document.querySelector('#minimap').getBoundingClientRect(); return [x, y, width].join(' '); }); }, stood = await spot();
    const worn = options.rendu === 'poly' ? 1 : 0;
    /** By the card, where the settings are, and back over the landscape. */
    const wear = async (choice) => { await click('#vision'); await openSettings(); await reopened(choice); await closeSheet(); await click('#vision'); };
    await wear(1 - worn); // the engine opens again, and she flies on
    await fly(2, 296_500);
    await picture('autre-rendu', 'deck', 'Volx[^]*Tableau de vol'); await alone('autre-rendu');
    const stands = await spot();
    console.log(`autre-rendu: the small map was at ${stood}, and is at ${stands}`);
    if (stands !== stood) report('the small map moved when the look changed');
    await wear(worn);
    await page.waitForTimeout(6000); await ready(page);
    await picture('paysage-petit', 'deck', 'Tableau de vol'); await alone('paysage-petit');
    const door = await page.context().newCDPSession(page), notch = (top) => door.send('Emulation.setSafeAreaInsetsOverride', { insets: { top } });
    await notch(47);
    await steer('tournee-encoche');
    await picture('tournee-encoche', 'deck', 'Tableau de vol'); await alone('tournee-encoche');
    await click('#recentre'); await notch(0);
    await click('#minimap');
    await picture('suivre-virage', 'deck', 'Manosque, dans \\d', 500);
    await escape();
    await click('#vision');
    await click('#logbook');
    await page.waitForSelector('dialog[open] .entry', { timeout: 180_000 });
    await click('dialog[open] .entry'); // the last line, at kilometre 131: she is far ahead of it by now
    await page.waitForTimeout(4000); await ready(page);
    await picture('rejeu', 'deck', 'Revenir au direct'); await alone('rejeu');
    await click('#minimap');
    await picture('rejeu-suivre', 'deck', 'Montélimar, dans \\d', 500);
    await escape();
    await click('#replay button');
    const { id, flight } = await store.bee(2), t = clock.t, s = game.line.length;
    await store.save(id, { flight: { ...flight, phase: 'arrived', s, t: t + HOUR, destination: null }, samples: [[t, s - 25_000], [t + HOUR, s]].map(([t, s]) => ({ t, s, speed: 25, weather: CALM })), events: [{ t, kind: 'wake', s: s - 25_000 }, { t: t + HOUR, kind: 'arrived', s }] }); // a last stage of one hour
    await goTo(t + 2 * HOUR);
    await click('#logbook');
    await page.waitForFunction(() => [...document.querySelectorAll('dialog[open] .entry')].find((row) => /au bout de la ligne/.test(row.textContent))?.click() ?? !document.querySelector('#replay').hidden, null, { polling: 500, timeout: 180_000 });
    await page.waitForTimeout(4000); await ready(page);
    await click('#minimap');
    await picture('arrivee-rejouee', 'arrived', 'Valensole[^]*À Valensole', 500);
    await escape();
    await checkShaders(page, 'carte');
    await page.context().close();
    page = await open('bureau');
    await settles('Miellette'); await page.waitForTimeout(1000); await openChoice(); await page.waitForTimeout(1500);
    await pickOnMap('choix-souris', (x, y) => page.mouse.click(x, y));
    await picture('choix-souris', 'waiting', 'Partir vers', 500);
    await click('.map .close'); await leaveFor('Gradins-Dorés'); await past(3);
    await click('#vision');
    await fly(3, 236_000);
    await picture('paysage-bureau', 'deck', 'Tableau de vol'); await alone('paysage-bureau');
    await click('#minimap');
    await picture('suivre-bureau', 'deck', 'Mallemort, dans \\d', 500);
    await click('.map .turn');
    await picture('ligne-bureau', 'deck', 'Recentrer', 500);
  } else if (options.parcours === 'collection') {
    const { store, journeys, clock } = game, next = () => click('dialog.scene > button'), wayOf = async (sister) => journeys.get((await store.bee(1, sister)).town);
    const put = async (sister, changes) => { const { id, flight } = await store.bee(1, sister); await store.save(id, { flight: { ...flight, ...changes }, samples: [], events: [] }); };
    /** On the last kilometres, then at the end of the line. */
    const arrives = async (sister) => { const { line } = await wayOf(sister); await put(sister, { phase: 'flying', s: line.length - 3000, t: clock.t, stage: 3, wokenAt: clock.t - HOUR, destination: line.length }); await goTo(clock.t + HOUR); };
    const sends = (town) => page.evaluate(async (town) => (await fetch('/api/bees', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ town }) })).status, town).then((status) => { if (status !== 201) report(`${town}: ${status}`); });
    const strip = () => page.evaluate(() => [...document.querySelectorAll('#portraits button:not(.seat, #plateau)')].map((button) => `${button.ariaLabel}${button.ariaCurrent === 'true' ? ' *' : ''}`)), holds = async (name, wanted) => { let seen; for (let i = 0; i < 40 && String(seen) !== String(wanted); i++) { await page.waitForTimeout(500); seen = await strip(); } console.log(`${name}: ${seen.join(' / ')}`); if (String(seen) !== String(wanted)) report(`${name}: the strip shows ${seen}`); };
    const talks = async (name, answer) => {
      await page.waitForTimeout(1000); await click('#moment button');
      await picture(`${name}-dialogue`, 'waiting', 'J’y vais', 500);
      await page.evaluate((nth) => document.querySelectorAll('dialog.talk div > button')[nth].click(), answer);
      await picture(`${name}-carte`, 'waiting', answer ? 'Sa carte est à toi' : 'Ses voyages[^]*Pas encore partie', 500); await closeSheet(); // the question shows the card, « J’y vais ! » opens the one of the album
    };
    /** At the inn: the nectar, how far it goes and the button, seen without scrolling. */
    const inSight = async (name) => {
      const [panel, gauge, reach, button] = await page.evaluate(() => ['.bulletin', '.bulletin .points', '.bulletin .reach', '#moment button'].map((one) => { const { top, bottom } = document.querySelector(one).getBoundingClientRect(); return { top, bottom }; }));
      console.log(`${name}: the nectar from ${Math.round(gauge.top)} px, how far it goes down to ${Math.round(reach.bottom)}, the button from ${Math.round(button.top)}`);
      if (!(gauge.top >= panel.top && reach.bottom > reach.top && reach.bottom <= button.top && button.bottom <= page.viewportSize().height)) report(`${name}: the nectar, how far it goes and the button are not all in sight`);
    };
    await settles('Miellette');
    await rests(1, (await wayOf(1)).villages.find(({ id }) => id === 'orange').s, 5);
    await picture('niveau', 'waiting', 'NIVEAU SUPÉRIEUR[^]*Voyageuse[^]*Quelqu’un l’apporte à Lucie, à Arc-en-Cire', 500);
    await click('dialog.scene .plain'); await page.waitForSelector('.passport img:not([hidden])'); await picture('niveau-passeport', 'waiting', 'Mon passeport', 500); await page.evaluate(() => [...document.querySelectorAll('dialog[open]')].find((sheet) => sheet.querySelector('.passport')).close()); await next();
    await picture('auberge', 'waiting', 'Parler', 500); await inSight('one bee and a seat');
    await click('#portraits .seat'); await picture('place-libre', 'waiting', 'Ramenées', 500); await closeSheet();
    await talks('auberge', 1);
    await sends('paris'); await goTo(clock.t); await page.waitForTimeout(1000);
    await holds('two bees', ['Lucie, peut partir *', 'Flo, peut partir']);
    expected = true; await click('#moment button'); await page.waitForSelector('dialog[open]'); await page.waitForTimeout(1000); await closeSheet(); expected = false; // the sheet of a stage she has not flown
    await leaveFor(); await ready(page);
    await goTo(clock.t + 10_000); // the first object is 35 s ahead, and it shines 30 s before she passes
    await picture('en-vol', 'deck', 'Flo[^]*Une lueur');
    await click('#vision'); await picture('paysage', 'deck', 'Lucie', 3000); await click('#vision');
    await store.saveDraws(1, 1, caught((await store.hive(1)).draws, clock.t)); // or a second object shines the same day, and takes the place of « Voir Flo »
    await goTo(clock.t + 40 * 60_000); await picture('voir', 'deck', 'Voir Flo');
    await page.waitForTimeout(1000); await click('#moment button'); await page.waitForSelector('body[data-game=waiting]:not([data-pass])', { timeout: 180_000 }); await ready(page); await picture('flo', 'waiting', 'Choisir la première halte'); await holds('Flo', ['Lucie, en vol', 'Flo, peut partir *']);
    await passTo(0, 'Lucie');
    await arrives(1);
    await picture('arrivee', 'arrived', 'Lucie est arrivée[^]*Dans le Sac à dos[^]*Tu la retrouveras au Plateau', 500); await next();
    await picture('roulette-tourne', 'arrived', 'La roulette');
    await picture('roulette', 'arrived', 'Sa carte : Mélissa, à Marseille', 500); await next();
    await picture('terminus', 'arrived', 'Sortir du tube[^]*Au Terminus depuis', 500);
    await page.waitForTimeout(500);
    if ((await store.scenes(1)).length) report('the server has not heard that the scenes were seen');
    await page.reload(); await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 }); await ready(page);
    if (await page.evaluate(() => !!document.querySelector('dialog[open]'))) report('a scene comes back after the page is loaded again');
    await holds('she has arrived, and all is told', ['Flo, peut partir *']);
    await store.setLevel(1, 5);
    for (const town of ['toulouse', 'nice', 'nantes']) await store.addCard(1, town, 'talk', clock.t);
    for (const town of ['marseille', 'toulouse', 'nice', 'nantes']) await sends(town);
    await put(3, { s: (await wayOf(3)).villages[4].s, stage: 1, t: clock.t - HOUR, wokenAt: clock.t - 5 * HOUR }); await put(4, { phase: 'flying', s: 90_000, stage: 1, t: clock.t, wokenAt: clock.t - HOUR, destination: 185_900 }); await put(5, { s: 185_900, stage: 1, t: clock.t, wokenAt: clock.t - 5 * HOUR, energy: 0 });
    await goTo(clock.t); await page.waitForTimeout(1000);
    await picture('cinq', 'waiting', 'Aurore', 500);
    await passTo(1, 'Mélissa'); await picture('cinq-auberge', 'waiting', 'Parler'); await inSight('five bees and the plateau');
    const kept = await page.evaluate(() => (document.querySelector('.bulletin').getBoundingClientRect().top - document.querySelector('.band').getBoundingClientRect().bottom) / innerHeight);
    console.log(`five bees: the picture keeps ${Math.round(kept * 100)} % of the height`);
    if (kept < 1 / 3) report('five bees at the inn: the picture keeps less than a third of the screen');
    const over = await page.evaluate(() => { const bar = document.querySelector('#portraits'); return bar.scrollWidth - bar.clientWidth; });
    if (over > 0) report(`five bees: the strip is ${over} px too wide on a phone of 360`);
    await click('#vision'); await picture('cinq-paysage', 'waiting', 'Aurore', 3000);
    const cookies = await page.context().cookies();
    await checkShaders(page, 'collection, telephone'); await page.context().close();
    page = await open('bureau'); await page.context().addCookies(cookies); await page.reload();
    await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 }); await ready(page);
    await passTo(1, 'Mélissa'); await picture('bureau-auberge', 'waiting', 'Parler');
    await talks('bureau', 0);
    await arrives(3);
    await picture('bureau-arrivee', 'arrived', 'Mélissa est arrivée', 500); await next();
    await picture('bureau-roulette', 'arrived', 'Sa carte :', 2500); await next();
    await picture('bureau-terminus', 'arrived', 'Au Terminus depuis', 1000);
    await click('#vision'); await picture('bureau-paysage', 'arrived', 'Flo', 3000);
    await checkShaders(page, 'collection, bureau');
  } else if (options.parcours === 'trajets') {
    const { store, clock, journeys } = game, { line } = journeys.get('saint-etienne'), NODE = line.parts[1].s, NAME = JSON.parse(readFileSync(path('../referentiel/villes.json'), 'utf8')).find(({ id }) => id === 'saint-etienne').bee;
    const put = async (sister, s) => { const { id, town, flight } = await store.bee(1, sister), way = journeys.get(town).villages; await store.save(id, { flight: { ...flight, phase: 'flying', s, t: clock.t, stage: 2, wokenAt: clock.t - HOUR, destination: (way.find((v) => v.s > s && !v.end) ?? way.at(-1)).s }, samples: [], events: [] }); };
    const memory = () => page.evaluate(() => { const { geometries, textures, attributes, indexAttributes, programs, total } = globalThis.renderer.info.memory; return { geometries, textures, attributes, indexAttributes, programs, total, buffers: globalThis.buffers }; });
    /** Each of her bees is on the map, inside the picture. */
    const both = async (name) => { const seen = await page.evaluate(() => { const chart = document.querySelector('dialog.map .chart').getBoundingClientRect(); return [...document.querySelectorAll('dialog.map .bee')].filter((bee) => { const { x, y } = bee.getBoundingClientRect(); return x > chart.left && x < chart.right && y > chart.top && y < chart.bottom; }).length; }); if (seen !== 2) report(`${name}: ${seen} bee(s) on the map`); };
    await page.waitForSelector('.birth input', { timeout: 120_000 });
    await page.evaluate(() => { document.querySelector('.birth input').value = 'Miellette'; document.querySelector('.birth fieldset .plain').click(); document.querySelector('.birth select').value = 'saint-etienne'; });
    await picture('naissance', 'birth', 'Saint-Étienne, ≈ 4\\s*jours', 500);
    await page.evaluate(() => document.querySelector('.birth form').requestSubmit());
    await page.waitForSelector('.identity'); await picture('carte', 'birth', 'Saint-Étienne, ≈ 4\\s*jours', 500);
    await click('.birth .go'); await page.waitForSelector('.passport img:not([hidden])'); await click('.birth .done');
    await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 }); await seated();
    await picture('saint-etienne', 'waiting', 'Puits-de-Propolis');
    await click('#vision'); await picture('saint-etienne-paysage', 'waiting', '', 3000); await click('#vision');
    await store.setLevel(1, 3); await store.addCard(1, 'lyon', 'talk', clock.t);
    const status = await page.evaluate(async () => (await fetch('/api/bees', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ town: 'lyon' }) })).status);
    if (status !== 201) report(`trajets: the bee of Lyon is answered ${status}`);
    await leaveFor(); await put(1, 12_000); await put(2, 40_000); await goTo(clock.t + 60_000); await seated();
    await click('#vision'); await picture('vol', 'deck', 'Lucie', 1000);
    await page.evaluate(() => { globalThis.same = true; });
    const held = [await memory()], took = [];
    for (let i = 0; i < 10; i++) {
      for (const [nth, name] of [[1, 'Lucie'], [0, NAME]]) {
        const began = Date.now(); await page.evaluate((nth) => document.querySelectorAll('#portraits button')[nth].click(), nth);
        await page.waitForFunction((name) => !('pass' in document.body.dataset) && document.querySelector('#portraits [aria-current=true]').ariaLabel.startsWith(name), name, { polling: 20, timeout: 180_000 });
        took.push(Date.now() - began); await ready(page);
        if (!i && name === 'Lucie') await picture('lyon', 'deck', 'Lucie');
      }
      held.push(await memory());
    }
    for (const [i, one] of held.entries()) console.log(`memory after ${i} round trips: ${JSON.stringify(one)}`);
    console.log(`from the touch to her picture, ms: ${took.join(' ')}`);
    for (const what of ['geometries', 'textures', 'attributes', 'buffers']) if (held.at(-1)[what] > held[1][what]) report(`trajets: ${held[1][what]} ${what} after one round trip, ${held.at(-1)[what]} after ten`);
    if (!await page.evaluate(() => globalThis.same)) report('trajets: the page was loaded again');
    for (const [name, s] of [['avant', NODE - 300], ['noeud', NODE - 5], ['apres', NODE + 300]]) { await put(1, s); await goTo(clock.t); await seated(); await picture(`vienne-${name}`, 'deck', '', 1000); }
    await put(1, 30_000); await goTo(clock.t); await seated();
    await click('#minimap'); await picture('carte-suivre', 'deck', 'Tout voir', 1500);
    await click('.map .turn'); await picture('carte-toutes', 'deck', 'Recentrer', 1500); await both('carte-toutes');
    const at = await page.evaluate(() => { const { x, y, width, height } = document.querySelector('dialog.map .other').getBoundingClientRect(); return [x + width / 2, y + height / 2]; });
    await page.touchscreen.tap(...at);
    await page.waitForFunction(() => !('pass' in document.body.dataset) && document.querySelector('#portraits [aria-current=true]').ariaLabel.startsWith('Lucie'), null, { timeout: 180_000 }).catch(() => report('trajets: a touch on the other bee of the map does not pass to her'));
    await ready(page); await click('#minimap'); await page.waitForTimeout(500); await click('.map .turn'); await picture('carte-de-lyon', 'deck', 'Recentrer', 1500); await both('carte-de-lyon'); await click('.map .close');
    const cookies = await page.context().cookies();
    await checkShaders(page, 'trajets, telephone'); await page.context().close();
    page = await open('bureau'); await page.context().addCookies(cookies); await page.reload();
    await page.waitForSelector('body[data-game=deck]', { timeout: 180_000 }); await ready(page);
    await passTo(0, NAME); await click('#vision'); await picture('bureau-saint-etienne', 'deck', NAME, 3000);
    await click('#minimap'); await page.waitForTimeout(500); await click('.map .turn'); await picture('bureau-carte', 'deck', 'Recentrer', 1500); await both('bureau-carte'); await click('.map .close');
    await checkShaders(page, 'trajets, bureau');
  } else if (options.parcours === 'villes') {
    const { store, clock, journeys } = game;
    await settles('Miellette');
    const { id, flight } = await store.bee(1), save = (facts) => store.save(id, { flight: { ...flight, ...facts }, samples: [], events: [] }), shows = async (phase) => { await page.reload(); await page.waitForSelector(`body[data-game=${phase}]`, { timeout: 180_000 }); await ready(page); await click('#vision'); };
    const seen = new Set();
    for (const [town, { line, villages }] of journeys) { // the same bee, who has never flown, changes town
      await save({ t: clock.t });
      const status = await page.evaluate(async (town) => (await fetch('/api/first-town', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ town }) })).status, town);
      if (status !== 200) report(`villes: ${town} is answered ${status}`);
      await shows('waiting'); await picture(`${town}-auberge`, 'waiting', villages[0].place, 1500);
      for (const [i, part] of (line.parts ?? []).entries()) {
        const join = i && `${line.parts[i - 1].id}+${part.id}`, s = part.s + 300;
        if (!join || seen.has(join)) continue;
        seen.add(join);
        await save({ phase: 'flying', s, t: clock.t, stage: 2, wokenAt: clock.t - HOUR, destination: (villages.find((v) => v.s > s && !v.end) ?? villages.at(-1)).s });
        await shows('deck'); await picture(`raccord-${join}`, 'deck', '', 1500);
      }
    }
    await checkShaders(page, 'villes');
  } else if (options.parcours === 'plateau') {
    const { store, line, clock, sky } = game;
    /** Has the page read the state of the server. */
    const read = async () => { // the page asks at most once every two seconds, by its own clock
      let come = false;
      const answer = page.waitForResponse(/api\/bees\/\d+$/, { timeout: 180_000 }).then(() => { come = true; });
      while (!come) { await page.evaluate(() => { document.dispatchEvent(new Event('visibilitychange')); }); await Promise.race([answer, page.waitForTimeout(1000)]); }
    };
    const said = (page, text) => page.waitForFunction((text) => new RegExp(text).test(document.querySelector('#free').innerText), text, { polling: 50, timeout: 180_000 }).then(() => true, () => { report(`${page.url()}: « ${text} » was never said`); return false; });
    await settles('Miellette');
    const { id, flight } = await store.bee(1);
    await store.save(id, { flight: { ...flight, phase: 'arrived', s: line.length, stage: 4, wokenAt: clock.t - 7 * HOUR, t: clock.t - HOUR }, samples: [], events: [{ t: clock.t - 75 * HOUR, kind: 'wake', s: 0 }] });
    await read(); await page.waitForTimeout(2500); await read(); await page.waitForTimeout(4000); // written by hand, her landing is rewarded after the first read only: then the scenes and the talk are passed
    await picture('sortie', 'arrived', 'Sortir du tube[^]*Dehors : 5 °C, ', 8000);
    // The little hive, seen from the end of the line until she comes out: she is alone there with her deck, then five of the nine others who have arrived are there too, on a phone and on a desktop.
    await click('#vision'); await picture('rucher-seule', 'arrived', '', 4000); await click('#vision');
    const { flight: over } = await store.bee(1), wear = ['acc-bob', 'acc-canotier', 'acc-casquette', 'acc-couronne-miel', 'acc-lunettes-aviateur', 'acc-sac-a-dos', 'acc-pot-miel', 'acc-bonnet-pompon', 'acc-echarpe'];
    for (const item of wear) await store.addBee(1, { town: 'lyon', outfit: [item] }, line.version, { ...over, t: over.t - 24 * HOUR });
    /** Shows the first one again: the page opens on the last that arrived. */
    const hive = async (name) => { await page.reload(); await page.waitForSelector('body[data-game=arrived]', { timeout: 180_000 }); await ready(page); await click('#vision'); await picture(`${name}-cinq`, 'arrived', '', 4000); await click('#vision'); };
    await hive('rucher');
    const cookies = await page.context().cookies(), phone = page;
    page = await open('bureau'); await page.context().addCookies(cookies); await hive('bureau-rucher'); await checkShaders(page, 'plateau, bureau'); await page.context().close();
    page = phone;
    await page.waitForTimeout(1000); // the button ignores a touch that comes too soon after a change
    await click('#moment button');
    await picture('replat', 'arrived', 'Faire partir une sœur[^]*Pose le doigt sur l’image', 8000);
    const before = game.heard.length, touch = await fingers(page);
    /** A finger that rests, then lifts, sends her off. */
    const takesOff = async () => { await touch('touchStart', 195, 300); await touch('touchEnd'); await page.waitForSelector('body[data-free]', { timeout: 60_000 }); };
    await takesOff();
    await said(page, 'Pose le pouce');
    await picture('premiere', 'arrived', 'Pose le pouce'); // what she sees first
    await touch('touchStart', 120, 640); await touch('touchMove', 96, 610);
    await page.waitForTimeout(8000);
    await picture('vol', 'arrived', 'Rentrer');
    if (await page.evaluate(() => document.querySelector('#recentre').checkVisibility())) report('the way back to the usual view shows in the free flight, where the finger flies her');
    await touch('touchEnd');
    await read(); // the page goes on reading the state while she flies
    await page.evaluate(() => document.querySelector('#free .home').click());
    const asked = game.heard.slice(before);
    console.log(`plateau: ${asked.length} request(s) reached the server during the flight: ${[...new Set(asked.map((line) => line.replace(/\d+_\d+/, '…')))].join(', ')}`);
    if (asked.some((line) => !line.startsWith('GET ')) || !asked.length) report(`the free flight was sent something, or nothing was seen: ${asked.join(', ')}`);
    await picture('retour', 'arrived', 'Faire partir une sœur', 2000);
    const focus = await page.evaluate(() => document.activeElement.closest('[id]')?.id);
    if (focus !== 'moment') report(`after the flight the focus is on ${focus || 'nothing'}, not on moment`);
    clock.t += 9 * HOUR; await read(); // the night, and she takes off all the same
    await page.keyboard.press('ArrowUp');
    await picture('nuit', 'arrived', 'Rentrer', 6000);
    await page.keyboard.press('Escape');
    if (await page.evaluate(() => 'free' in document.body.dataset)) report('Escape does not bring her home');
    await page.waitForTimeout(1000);
    await click('#moment button');
    await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 });
    await picture('soeur', 'waiting', 'Plateau[^]*Choisir la première halte', 4000);
    await rowFits('plateau, the four buttons');
    await click('#plateau'); await picture('visite', 'waiting', 'Rentrer', 6000); await page.keyboard.press('Escape'); // over the plateau, and back at Lyon
    await page.waitForTimeout(3000); await ready(page); await takesOff();
    await touch('touchStart', 120, 640); await touch('touchMove', 96, 640); await page.waitForTimeout(8000); await touch('touchEnd');
    const inBar = async () => { if (await page.evaluate(() => document.querySelector('#free .home + button').checkVisibility())) report('over a village the choice is still in the bar of the flight'); };
    await picture('village', 'waiting', 'Rentrer[^]*Zone jaune \\d+ m'); await inBar();
    await openChoice('#free .home'); await picture('zone-choix-nuit', 'waiting', 'Partir', 2000);
    await page.keyboard.press('Escape'); await page.waitForTimeout(1500);
    if (await page.evaluate(() => 'free' in document.body.dataset || !!document.querySelector('dialog[open]'))) report('the choice closed without a halt does not leave her on the yellow zone');
    await picture('village-retour', 'waiting', 'Choisir la première halte[^]*Pose le doigt sur l’image', 4000);
    clock.t += 12 * HOUR; await read(); await picture('zone-jour', 'waiting', 'Pose le doigt sur l’image', 4000); // the same by day; a few pictures of her way, then she leaves from the zone
    await page.keyboard.press('ArrowUp'); await page.waitForFunction(() => +/Zone jaune (\d+) m/.exec(document.querySelector('#free').innerText)?.[1] >= 70, null, { polling: 50, timeout: 240_000 }).catch(() => report('she never gets 70 m away from the yellow zone')); // level: a key held would take her up
    await page.evaluate(() => { let held = ''; const key = (type, key) => key && document.dispatchEvent(new KeyboardEvent(type, { key })), homing = setInterval(() => { // the hand of a player who follows the arrow
      const way = document.querySelector('#free .way'), angle = parseFloat(way.querySelector('i').style.rotate), wanted = document.querySelector('dialog[open]') || !way.checkVisibility() || Math.abs(angle) < 0.1 ? '' : angle > 0 ? 'ArrowRight' : 'ArrowLeft';
      if (wanted !== held) { key('keyup', held); key('keydown', held = wanted); }
      if (document.querySelector('dialog[open]')) clearInterval(homing);
    }, 20); });
    await page.waitForFunction(() => Math.abs(parseFloat(document.querySelector('#free .way i').style.rotate)) < 0.1, null, { polling: 20, timeout: 240_000 }).catch(() => report('she never turns to the yellow zone')); await page.waitForTimeout(1500);
    await picture('zone-de-loin', 'waiting', 'Rentrer[^]*Zone jaune \\d+ m'); await inBar();
    await page.waitForSelector('dialog.map.choice[open]', { timeout: 120_000 }).catch(() => report('straight on to the yellow zone, she never lands, or the choice does not open by itself'));
    await picture('zone-choix', 'waiting', 'Partir', 2000);
    await page.evaluate(() => { document.querySelector('.halts .list button:not(.far)').click(); document.querySelector('.halts .go').click(); }); await page.waitForSelector('body[data-game=deck]', { timeout: 180_000 }).catch(() => report('from the yellow zone she does not leave'));
    await checkShaders(page, 'plateau');
    await page.context().close();

    // The trial page, a fresh one for each scheme, where the lavender starts.
    const numbers = (page) => page.evaluate(() => [...document.querySelectorAll('#free .flown p')].map((row) => { const [, minutes, seconds, count] = /(\d+) min (\d+) s de vol, (\d+)/.exec(row.textContent); return [minutes * 60 + +seconds, +count]; }));
    /** Holds the frames for the picture, and lets go. */
    const shot = async (page, name) => { const file = `plateau-${name}`; await page.evaluate(() => { globalThis.asleep = true; }); if (await colours(page) < 8) report(`${file}: the picture is empty`); await page.screenshot({ path: `${folder}${file}.png`, timeout: 120_000 }); console.log(file, (await page.locator('body').innerText()).replace(/\s*\n\s*/g, ' | ')); await page.evaluate(() => { globalThis.asleep = false; }); };
    for (const [nth, name] of ['manette', 'glisser', 'toucher'].entries()) {
      const page = await open('telephone', { depart: 290 }, 'plateau'), touch = await fingers(page), sent = [];
      page.on('request', (request) => { if (request.method() !== 'GET') sent.push(request.url()); });
      await page.evaluate((nth) => document.querySelectorAll('#free [role=group] button')[nth].click(), nth);
      await touch('touchStart', 200, 600); await touch('touchMove', 200, 610); await touch('touchMove', 188, 640); // down and a little to the left: along the rows
      if (name === 'toucher') { await touch('touchEnd'); await touch('touchStart', 210, 520); await touch('touchEnd'); }
      await page.waitForTimeout(12_000);
      await shot(page, name);
      if (name !== 'toucher') await touch('touchEnd');
      await touch('touchStart', 200, 300); await touch('touchCancel');
      await page.waitForTimeout(1500);
      const flown = await numbers(page);
      if (!(flown[nth][0] > 0) || flown[nth][1] < 2) report(`${name}: ${JSON.stringify(flown)}`);
      if (sent.length) report(`${name}: sent to ${sent.join(', ')}`);
      await page.context().close();
    }
    // The line where she turns back is some 2,340 m straight ahead of the start: 25 m are left, some thirty pictures of 0.1 s. Held until the tiles are there, or she would turn before.
    const edge = await open('telephone', { depart: 2315 }, 'plateau', true), drawn = () => edge.evaluate(() => globalThis.drawn), there = await drawn();
    console.log(`plateau: the tiles at the edge are there within ${there} pictures`);
    await edge.evaluate(() => { globalThis.paused = false; });
    if (await said(edge, 'Bord du plateau')) {
      const turning = await drawn();
      await edge.waitForFunction((count) => globalThis.drawn >= count, turning + 4, { polling: 50, timeout: 180_000 }); // well into the turn, which lasts thirteen
      await shot(edge, 'demi-tour');
      await edge.waitForFunction(() => !/Bord du plateau/.test(document.querySelector('#free').innerText), null, { polling: 50, timeout: 180_000 }); await shot(edge, 'demi-tour-fini');
      console.log(`plateau: the U-turn begins ${turning - there} pictures later, and is over ${await drawn() - turning} after that`);
    }
  } else {
  await birth('Miellette');
  await picture('naissance', 'birth', 'Perdue, ta ruchée est perdue', 5000); // the number comes before the state, and the backdrop then follows the hour of this machine
  await click('.birth .done');
  await page.waitForSelector('body[data-game=waiting]', { timeout: 180_000 });
  const said = () => page.evaluate(() => document.querySelector('#moment button').textContent), until = async (hour) => { while (new Date(game.now()).getUTCHours() !== hour) await new Promise((done) => setTimeout(done, 200)); };
  /** At the next inn: opens the sheet of the stage, and closes it. */
  const readSheet = async () => { await page.waitForFunction(() => /La Feuille/.test(document.querySelector('#moment button').textContent), null, { polling: 100, timeout: 400_000 }); await page.waitForTimeout(1000); await click('#moment button'); await page.waitForSelector('dialog[open] .entry', { timeout: 180_000 }); };
  await leaveFor();
  await picture('vol', 'deck', '(3[01]|2\\d)\\d km\\.');
  await readSheet();
  await picture('etape', 'waiting', 'Lucie, étape 1[^]*à revoir');
  await closeSheet();
  await until(23); // 1 in France: she has rested enough to fly for an hour, and leaves long before the sunrise even on a busy machine, or there is no coffee
  await picture('nuit', 'waiting', 'Choisir la prochaine halte', 3000);
  await leaveFor(); // in the middle of the night
  await picture('vol-de-nuit', 'deck', 'Dans ');
  await readSheet(); await closeSheet();
  await picture('matin', 'waiting', 'Café : \\+10\\s*de nectar');
  await leaveFor();
  for (let stage = 4; stage < 9; stage++) { // rests until the gauge is full, then the furthest halt
    await readSheet(); await closeSheet();
    await page.waitForFunction(() => document.body.dataset.game === 'waiting' && /· plein(?! dans)/.test(document.body.innerText), null, { polling: 200, timeout: 200_000 });
    await leaveFor();
    if ((await game.store.bee(1)).flight.destination === game.line.length) break;
  }
  await picture('arrivee', 'arrived', 'Sortir du tube[^]*Au Terminus depuis');
  await page.evaluate(() => { const sister = document.querySelector('.arrival .plain'); sister.click(); sister.click(); }); // two touches, one sister: in one go, or the answer to the first may come between them
  await picture('soeur', 'waiting', 'Lucie 2, ruchée de', 8000); // she sits down
  if (!(await said()).startsWith('Choisir la première halte')) report(`the sister waits for something: « ${await said()} »`);
  await checkShaders(page, 'matin');
  await page.context().close();
  await until(22);
  page = await open('telephone');
  await settles('Butineuse');
  await picture('nee-la-nuit', 'waiting', 'Choisir la première halte');
  await leaveFor(); // nobody waits for the sun
  await picture('envol-de-nuit', 'deck', 'Dans ');
  }
} else if (options.page === 'demo' && options.vue) {
  const page = await open('telephone');
  await page.evaluate(() => { globalThis.paused = false; });
  await page.waitForFunction(() => globalThis.paused = document.querySelector('#demo time').dateTime >= '10:15', null, { polling: 20, timeout: 400_000 }).catch(() => report('she never came over the landscape'));
  await ready(page);
  await page.evaluate(() => { globalThis.asleep = true; });
  for (const view of options.vue) {
    const name = `demo-telephone-${view}`;
    const took = await page.evaluate(async (view) => {
      const press = (id, when) => { if (when) document.querySelector(id).click(); }, began = performance.now();
      press('#vision', (document.body.dataset.view === 'tunnel') !== (view === 'tunnel'));
      press('#settings', true); press('.settings [role=switch]', document.querySelector('.settings [role=switch]').checked !== (view === 'vision-tube')); press('dialog[open] > button', true);
      globalThis.asleep = false;
      await new Promise(requestAnimationFrame); // served after the picture of the same frame
      globalThis.asleep = true;
      return performance.now() - began;
    }, view);
    if (await colours(page) < 8) report(`${name}: the picture is empty`);
    await page.screenshot({ path: `${folder}${name}.png`, timeout: 120_000 });
    await checkShaders(page, name);
    console.log(name, `${Math.round(took)} ms to the first picture |`, (await page.locator('body').innerText()).replace(/\s*\n\s*/g, ' | '));
  }
} else if (every || asked) {
  const { length } = JSON.parse(readFileSync(path(`../referentiel/lignes/${line}/ligne.json`), 'utf8')), heaviest = { triangles: 0, drawCalls: 0 };
  SCREENS.telephone.deviceScaleFactor = 1; // a quarter of the pixels, and the same triangles: the visit takes hours otherwise
  const HELD = 200; // MB: twice what the heaviest places of the line hold; a page that keeps the tiles it leaves goes over within 15 km of flight (choix de l'agent)
  /** What the page still holds once the garbage is out: it must not grow from place to place. */
  const memory = async (page, name) => {
    const devtools = await page.context().newCDPSession(page);
    await devtools.send('HeapProfiler.collectGarbage');
    const { usedSize, backingStorageSize = 0 } = await devtools.send('Runtime.getHeapUsage');
    await devtools.detach();
    const held = Math.round((usedSize + backingStorageSize) / 2 ** 20);
    if (held > HELD) report(`${name}: the page still holds ${held} MB, over ${HELD}: what does it keep of the tiles that left?`);
    return `${held} MB in ${await page.evaluate(() => globalThis.buffers)} buffers`;
  };
  const seen = async (page, name) => {
    await page.waitForFunction(() => /\d/.test(document.querySelector('#bench tr:nth-child(6) td')?.textContent), null, { polling: 500, timeout: 120_000 }).catch(() => report(`${name}: nothing was measured`));
    const [triangles, drawCalls] = await page.evaluate(() => [6, 7].map(row => Number(document.querySelector(`#bench tr:nth-child(${row}) td`).textContent.split('(')[0].replace(/\D/g, ''))));
    for (const [what, value] of Object.entries({ triangles, drawCalls })) {
      heaviest[what] = Math.max(heaviest[what], value);
      const most = mostOf(options.rendu !== 'poly')[what];
      if (value > most) report(`${name}: ${value} ${what}, over the budget of ${most}`);
    }
    if (await colours(page) < 8) report(`${name}: the picture is empty`);
    await page.screenshot({ path: `${folder}${name}.png`, timeout: 120_000 });
    console.log(name, `${triangles} triangles, ${drawCalls} draw calls, ${await memory(page, name)}`);
  };
  /** Slides to a place, and looks at it. */
  const visit = async (page, km, name) => {
    await page.evaluate((to) => { const slider = document.querySelector('#bench input'); slider.value = to; slider.dispatchEvent(new Event('change')); }, km);
    await page.waitForFunction(() => document.querySelector('#stage').dataset.tiles === 'loading', null, { polling: 20, timeout: 30_000 }).catch(() => report(`${name}: the slider moves nothing`));
    await ready(page);
    await seen(page, name);
  };
  const stops = asked ?? Array.from({ length: Math.ceil((length / 1000 - 1) / every) }, (_, i) => i * every), prefix = line === 'lyon-valensole' ? 'ligne' : `reseau-${line}`;
  for (const screen of asked ? ['bureau'] : Object.keys(SCREENS).filter((name) => name === (options.ecran ?? name))) {
    let page, crash; // one page for the whole line: the slider takes it from place to place, as a player would, and nothing may pile up on the way
    for (const km of stops) {
      const name = `${prefix}-${screen}-${String(km).padStart(3, '0')}`;
      try {
        if (page) await Promise.race([crash, visit(page, km, name)]); else {
          page = await open(screen, { km });
          crash = new Promise((_, fail) => page.once('crash', () => fail(new Error('the page crashed')))); // or its next call would wait for ever
          crash.catch(() => {});
          await Promise.race([crash, seen(page, name)]);
        }
      } catch (error) { // a page that dies is a failure, but not the end of the visit
        report(`${name}: ${error.message}`);
        page?.context().close().catch(() => {}); // not waited for: a dead page may never answer
        page = undefined;
      }
    }
    if (page) await checkShaders(page, `ligne-${screen}`);
    await page?.context().close();
  }
  console.log(`ligne: at most ${heaviest.triangles} triangles and ${heaviest.drawCalls} draw calls`);
} else if (options.rendu === 'paires') {
  const pictures = [];
  for (const [name, depart] of Object.entries(PAIRS)) for (const rendu of ['poly', 'texture']) {
    const page = await open('telephone', { depart, rendu }, 'ciels', true);
    await page.addStyleTag({ content: '#skies { display: none }' });
    const picture = (await page.screenshot({ path: `${folder}rendu-${name}-${rendu}.png`, timeout: 120_000 })).toString('base64');
    if (await colours(page, picture) < 8) report(`rendu-${name}-${rendu}: the picture is empty`);
    await checkShaders(page, `rendu-${name}-${rendu}`);
    console.log(`rendu-${name}-${rendu}`);
    pictures.push(picture);
    await page.context().close();
  }
  const sheet = await browser.newPage();
  await contactSheet(sheet, pictures, 4, 'rendu');
  await sheet.close();
} else if (options.page === 'ciels') {
  const page = await open('telephone'), pictures = [], buttons = page.locator('#skies button'), names = await buttons.allInnerTexts();
  for (const [i, name] of names.entries()) {
    await page.evaluate((i) => document.querySelectorAll('#skies button')[i].click(), i); // Playwright's own click waits for a frame
    await page.waitForTimeout(4000);
    const picture = (await page.screenshot({ path: `${folder}ciels-${i + 1}.png`, timeout: 120_000 })).toString('base64');
    if (await colours(page, picture) < 8) report(`ciels, ${name}: the picture is empty`);
    if (await buttons.nth(i).getAttribute('aria-pressed') !== 'true') report(`ciels: « ${name} » does not say that it is chosen`);
    pictures.push(picture);
    console.log(`ciels-${i + 1}`, name);
  }
  if (names.length !== 10) report(`ciels: ${names.length} skies`);
  const small = await page.evaluate(() => [...document.querySelectorAll('#skies button')].map((node) => node.getBoundingClientRect()).filter(({ width, height }) => Math.min(width, height) < 44).length);
  if (small) report(`ciels: ${small} button(s) under 44 px`);
  await checkShaders(page, 'ciels'); // rain, snow and lamps are compiled before the first picture
  await contactSheet(page, pictures, 5, 'ciels');
  await page.context().close();
  const village = await open('telephone', { depart: 5880 }); // the windows of the night, from close by
  await village.evaluate(() => document.querySelectorAll('#skies button')[9].click());
  await village.waitForTimeout(4000);
  await village.screenshot({ path: `${folder}ciels-fenetres.png`, timeout: 120_000 });
} else if (options.page === 'village') {
  // From where the picture that a village is made after was taken, then from behind and from its yard: metres to its right, to its front and up, degrees turned away from its middle and looking down.
  const PLACES = { photo: '-4,45.2,7.3,-5.1,7.4', arriere: '-10,-44,14,0,13', cour: '0,17,2.4,0,2' }, style = options.style ?? 'valensole';
  if (!options.ecran) SCREENS.bureau.viewport = { width: 1536, height: 864 }; // that of the picture
  const views = options.place?.flatMap((place) => (options.ciel ?? ['soleil']).map((ciel) => [`place-${place.replaceAll(',', '_')}`, place, ciel]))
    ?? [['photo', 'soleil'], ['photo', 'nuit'], ['photo', 'neige-au-sol'], ['arriere', 'soleil'], ['cour', 'soleil'], ['cour', 'nuit']].map(([name, ciel]) => [name, PLACES[name], ciel]);
  for (const [name, place, ciel] of views) {
    const page = await open(options.ecran ?? 'bureau', { nom: style, ciel, place }), file = `village-${style}-${name}-${ciel}${options.ecran ? `-${options.ecran}` : ''}`;
    await checkShaders(page, file); // those of its models and of what dresses it too
    if (await colours(page) < 8) report(`${file}: the picture is empty`);
    await page.screenshot({ path: `${folder}${file}.png`, timeout: 120_000 });
    console.log(file);
    await page.context().close();
  }
} else if (bench) {
  const POSES = { croisiere: {}, 'aile-haut': { seconds: 2.025 }, 'aile-bas': { seconds: 2.075 }, virage: { roll: 0.5 }, 'virage-droite': { roll: -0.5 }, surplace: { rest: 'arrived' }, cafe: { rest: 'coffee', seconds: 0 }, 'cafe-bu': { rest: 'coffee', seconds: 9 }, sommeil: { rest: 'sleep' } };
  const catalogue = JSON.parse(readFileSync(path('../referentiel/accessoires.json'), 'utf8')).filter((item) => item.model), poses = options.pose ?? ['croisiere'], to = path(`../fabrique/bruts/accessoires/${options.vers}/`);
  const outfits = options.tenue ? { tenues: options.tenue.map((text) => text.split('+').filter(Boolean)) } : Object.groupBy(catalogue.map((item) => [item.id]), ([id]) => catalogue.find((item) => item.id === id).anchor);
  mkdirSync(to, { recursive: true });
  const page = await (await browser.newContext()).newPage();
  page.on('console', (m) => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text())) report(m.text()); });
  page.on('pageerror', (e) => report(e.stack ?? e.message));
  await page.goto(new URL('tenues.html?moteur=webgl', site).href);
  await page.waitForFunction(() => globalThis.sheet, null, { timeout: 180_000 });
  if (options.allure) {
    const towns = JSON.parse(readFileSync(path('../referentiel/villes.json'), 'utf8')), asked = options.allure.includes('toutes') ? towns : options.allure.map((id) => (id === 'aucune' ? { name: 'sans ville', bee: 'Abeille' } : towns.find((town) => town.id === id)));
    writeFileSync(`${to}${options.objet ? 'allures-objets' : 'allures'}.png`, Buffer.from(await page.evaluate(([towns, size, angles]) => globalThis.coats(towns, size, angles), [asked.map((town) => ({ ...town, item: options.objet ? town.item : undefined })), asked.length <= 6 ? 420 : options.objet ? 300 : 230, options.angle]), 'base64'));
    console.log(`${to}${options.objet ? 'allures-objets' : 'allures'}.png`);
  } else for (const [name, list] of Object.entries(outfits)) {
    const rows = list.flatMap((items) => poses.map((pose) => ({ label: [items.map((id) => id.replace('acc-', '')).join(' + '), ...(poses.length > 1 ? [pose] : [])].join(' · '), items, ...POSES[pose] })));
    for (let i = 0; i < rows.length; i += 6) { // six rows: what a phone can still read
      const file = `${to}${[name, ...(options.tenue || poses.length === 1 ? [] : [poses.join('-')]), ...(options.pres ? ['pres'] : []), ...(rows.length > 6 ? [i / 6 + 1] : [])].join('-')}.png`;
      writeFileSync(file, Buffer.from(await page.evaluate(([rows, close, angles]) => globalThis.sheet(rows, angles && angles.length < 4 ? 480 : 320, close, angles), [rows.slice(i, i + 6), options.pres, options.angle]), 'base64'));
      console.log(file);
    }
  }
} else if (options.page === 'demo') {
  for (const screen of Object.keys(SCREENS)) {
    const page = await open(screen), text = () => page.locator('body').innerText();
    // Leaves the frames held after each picture: the day would go on in the meantime. `end`: what the page says then, over the landscape.
    const picture = async (name, hour, end) => {
      await page.evaluate(() => { globalThis.asleep = globalThis.paused = false; });
      const there = await page.waitForFunction(([hour, end]) => {
        const at = document.querySelector('#demo time').dateTime, view = document.querySelector('#demo').className;
        return globalThis.paused = at >= hour && (!end || (view === 'near' && document.querySelector('#demo [role=status]').textContent.includes(end)));
      }, [hour, end], { polling: 20, timeout: 400_000 }).catch(() => null);
      if (!there) report(`${screen}, ${name}: never came: ${await text()}`);
      if (end) await ready(page);
      await page.evaluate(() => { globalThis.asleep = true; });
      if (end && await colours(page) < 8) report(`${screen}, ${name}: the picture is empty`);
      await page.screenshot({ path: `${folder}demo-${screen}-${name}.png`, timeout: 120_000 });
      console.log(`demo-${screen}-${name}`, (await text()).replace(/\s*\n\s*/g, ' | '));
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (wide > 0) report(`${screen}: the page is ${wide} px too wide`);
    };
    await picture('vent-vol', '10:20', 'elle vole');
    await picture('vent-pose', '10:30', 'arrivée');
    await picture('vent-crepuscule', '21:45', 'arrivée');
    await page.evaluate(() => document.querySelector('#demo button').click()); // Playwright's own click waits for a frame
    await page.evaluate(() => document.querySelector('#vision').click()); // the map, then the landscape
    await picture('calme-carte', '07:30');
    await picture('calme-vol', '09:35', 'elle vole');
    await picture('calme-arrivee', '09:43', 'arrivée');
    await picture('calme-soir', '20:30', 'arrivée');
    await page.context().close();
  }
} else {
  for (const screen of Object.keys(SCREENS)) for (const from of [...(options.url && !options.page ? ['jeu'] : []), ...PLACES]) {
    const page = await open(screen, from === 'jeu' ? from : { depart: from }), name = `${options.page ?? 'vol'}-${screen}-${from}`;
    if (await colours(page) < 8) report(`${name}: the picture is empty`);
    await page.screenshot({ path: `${folder}${name}.png`, timeout: 120_000 });
    await checkShaders(page, name);
    console.log(name, (await page.locator('#bench').innerText().catch(() => '')).replace(/\s*\n\s*/g, ' | '));
    await page.context().close();
  }
  if (options.page === 'mesure') {
    // Fifty metres, then the six kilometres at ×20, to the end: every frame is long here, so the list must be full and stay still.
    const page = await open('telephone', { depart: 5950 }), list = page.locator('#bench p');
    await page.waitForFunction(() => /terminée/.test(document.querySelector('#bench [role=status]').textContent), null, { polling: 500, timeout: 400_000 }).catch(() => report('the measure never ended'));
    const rows = (await list.allInnerTexts()).filter((text) => /, km /.test(text));
    if (rows.length !== 30 || !rows.some((text) => /niveau \d( |$)/.test(text)) || !rows.some((text) => /en préparation/.test(text))) report(`the list of long frames is not complete: ${rows.join(' / ')}`);
    const peaks = (await page.locator('#bench tr').allInnerTexts()).filter((text) => /maximum/.test(text));
    if (peaks.length !== 2 || !peaks.every((text) => text.match(/\(km\s31\d,\d\d, 390\s×\s844\)/g)?.length === 2)) report(`the maxima do not say where they were met: ${peaks.join(' / ')}`);
    if (!/Décor complet après\s: \d/.test(await page.locator('#bench').innerText())) report('the measure does not say how long the tiles took');
    await page.screenshot({ path: `${folder}mesure-fin.png`, timeout: 120_000 });
    await checkShaders(page, 'mesure-fin');
    console.log('mesure-fin', (await page.locator('#bench').innerText()).replace(/\s*\n\s*/g, ' | '));
    await page.context().close();
  }
}
await browser.close();
if (server) await server.close();
if (problems.size) { console.error(`${problems.size} problem(s), told above`); process.exit(1); }
console.log('console: no error');
