import { setConsoleFunction } from 'three/webgpu';
import type { Sites } from '../../commun/kinds.ts';
import { lineAsked, type Line, type Place, type Village } from '../../commun/line.ts';
import { t } from '../../commun/i18n.ts';
import type { Plateau } from '../../commun/plateau.ts';
import type { TileIndex } from '../../commun/tile.ts';
import { BEE_SPEED, JULY, LAST_KILOMETRES, createBench, julyNoon, type Director } from './bench.ts';
import { DECORS } from './build/decor.ts';
import { createFrameWatch } from './frames.ts';
import { aroundPerch, type Around } from './free/around.ts';
import { texts } from './language.ts';
import { chooseLook, isForced, isTexture, keepTexture, onLook, visitLook } from './look.ts';
import { keepOpen, watchOpening } from './opening.ts';
import { createActs } from './pages/animations.ts';
import { SKIES, createSkies } from './pages/ciels.ts';
import { createDemo } from './pages/demo.ts';
import { PLATEAU, openGame } from './pages/game.ts';
import { createTrial } from './pages/plateau.ts';
import { createVisit } from './pages/village.ts';
import { createRenderer, fitToWindow } from './renderer.ts';
import { perchOf } from './scene/perch.ts';
import { createScene, readData, type FreeMoment, type Moment, type View } from './scene/scene.ts';
import { key, loading } from './start.ts';
import { bindTouch, createIdle } from './touch.ts';
import { createNotice } from './ui/notice.ts';
import { createRadio } from './ui/radio.ts';

loading.arrived('engine'); // this file, with three.js
const query = new URLSearchParams(location.search), status = document.querySelector<HTMLElement>('#engine')!;
visitLook(query.get('rendu')); // `?rendu=texture` or `?rendu=poly`, for this visit
const say = (key: string) => { status.textContent = t(texts, key); status.hidden = false; };

/** The way back to the usual view, on the picture once the player has turned it. The view takes it by itself once the gauge around it is full. */
const recentre = Object.assign(document.createElement('button'), { id: 'recentre', hidden: true, ariaLabel: t(texts, 'buttons.recentre'), innerHTML: '<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="7.5" /><path d="M15 2.5V10M15 20V27.5M2.5 15H10M20 15H27.5" /></svg>' });

/** Gives the focus back, when the button that had it goes. */
const refocus = () => document.querySelector<HTMLElement>('body[data-free] #free button, body:not([data-free]) #vision')?.focus();

/** What the page has to say about the look. It goes when the look changes by another way. */
const notice = createNotice(texts), tooSlow = createFrameWatch();
onLook(notice.hide);

/** What is flown. The line may change while the page is open: an engine that opens again draws the one of the moment. */
type Road = { readonly line: Line };
/** What flies, and the view it chose: the landscape when it has no say. */
type Player = Director & { view?(): View };
const viewOf = (director: Player): View => director.view?.() ?? 'vision';

/** The last six kilometres at 25 km/h, again and again. */
function wander(line: Line): Director {
  let flown = Number(query.get('depart') ?? 0);
  return { next(seconds) { flown = (flown + BEE_SPEED * seconds) % LAST_KILOMETRES; return { s: line.length - LAST_KILOMETRES + flown, t: julyNoon(), weather: JULY }; } };
}

const visible = () => new Promise<void>(done => { if (document.hidden) document.addEventListener('visibilitychange', () => done(), { once: true }); else done(); });

/** Opens an engine and a scene, and keeps them drawing until the graphics card is lost, or the player asks for the other look. False when nothing can be drawn at all. Throws when the scenery cannot open, calls `opened` once it has. */
async function open({ line }: Road, director: Player, last: { moment?: Moment | FreeMoment }, opened: () => void): Promise<boolean> {
  const old = document.querySelector<HTMLCanvasElement>('#stage')!, canvas = old.cloneNode() as HTMLCanvasElement; // a canvas that lost its card never gets another one
  delete canvas.dataset.tiles;
  canvas.hidden = true; // until everything is compiled
  say('scene.loading');
  old.replaceWith(canvas);
  let engine: Awaited<ReturnType<typeof createRenderer>>;
  try { engine = await createRenderer(canvas); } catch (error) {
    console.error(error);
    if (last.moment) loading.fail(); // a browser that has drawn once can: the card is not back
    else { loading.leave(); say('engine.none'); } // to load the page again would change nothing
    return false;
  }
  loading.arrived('card');
  const { renderer, backend } = engine;
  const resize = () => fitToWindow(renderer);
  const textured = isTexture(), opening = watchOpening(textured && !isForced(), opened);
  const idle = createIdle();
  let lost = false, held = false, touched = false, deaf = () => {}, unbind = () => {};
  const loss = new Promise<void>(done => {
    const stop = () => { lost = true; done(); };
    // A card lost by a page on show, before anything was drawn: Texture may be too much for it. A phone that sleeps takes it back too, and that is no failure.
    renderer.onDeviceLost = () => { if (textured && opening.on && !document.hidden) opening.fail(new Error('the graphics card was lost before the first pictures')); else stop(); };
    deaf = onLook(stop);
  });
  if (textured) setConsoleFunction((type, message, ...more) => { console[type](message, ...more); if (type === 'error') opening.fail(new Error(message)); }); // three.js only writes down a shader that the card refuses
  addEventListener('resize', resize);
  let made: ReturnType<typeof createScene> | undefined;
  try {
    resize();
    director.engine?.(backend);
    const scene = await Promise.race([made = createScene(renderer, line, textured, { station: t(texts, 'station.sign'), platform: t(texts, 'station.platform'), pull: t(texts, 'station.pull'), push: t(texts, 'station.push'), nofly: t(texts, 'station.nofly'), step: t(texts, 'station.step'), floor0: t(texts, 'station.floor.0'), floor1: t(texts, 'station.floor.1'), floor2: t(texts, 'station.floor.2'), floor3: t(texts, 'station.floor.3'), rucher: t(texts, 'station.rucher') }, loading.arrived), opening.failed]);
    unbind = bindTouch(canvas, scene.touch, scene.turn, scene.zoom, down => { held = down; touched = true; });
    recentre.onclick = () => { scene.recentre(); refocus(); };
    let before = 0;
    if (last.moment) scene.show(last.moment, viewOf(director), 0);
    status.hidden = true;
    canvas.hidden = false;
    renderer.setAnimationLoop((time: number) => {
      if (lost) return;
      const seconds = before ? (time - before) / 1000 : 0;
      before = time;
      try {
        last.moment = director.next(seconds);
        scene.show(last.moment, viewOf(director), seconds > 1 || last.moment.cut ? 0 : seconds);
      } catch (error) { if (!opening.on) throw error; opening.fail(error as Error); return; }
      opening.drawn();
      loading.finish();
      const { triangles, drawCalls } = renderer.info.render; // read at once: the counters start again with the next picture
      director.drawn?.(scene, seconds, { triangles, drawCalls });
      const landscape = 'view' in document.body.dataset && ('pose' in last.moment || viewOf(director) !== 'tunnel'); // not on the pages of the tests, which only measure
      if (tooSlow(seconds, { landscape, loading: scene.pending > 0, hidden: document.hidden })) notice.show(['offer.slow', 'offer.later'], [['offer.poly', () => { chooseLook(false); refocus(); }], ['offer.keep', () => { keepTexture(); refocus(); }]]);
      const gauge = idle(seconds, { turned: scene.turned, touched: touched || held, paused: scene.turned && !!document.querySelector('dialog[open]') });
      touched = false;
      if (gauge === 1) { scene.recentre(true); if (document.activeElement === recentre) refocus(); }
      if (scene.turned) recentre.style.setProperty('--gauge', String(gauge));
      if (recentre.hidden === scene.turned) recentre.hidden = !scene.turned;
      const tiles = scene.pending ? 'loading' : 'ready';
      if (canvas.dataset.tiles !== tiles) canvas.dataset.tiles = tiles; // outils/capture.mjs waits for it
    });
    await Promise.race([loss, opening.failed]);
    scene.dispose();
  } catch (error) {
    made?.then(scene => scene.dispose()).catch(() => {}); // it may still come
    if (!lost) throw error;
  } finally {
    removeEventListener('resize', resize); deaf(); unbind(); opening.stop(); setConsoleFunction(null!); // null: three.js writes in the console by itself again
    renderer.dispose().catch(console.error); // or its loop would run for ever, and hold the lost engine
  }
  return true;
}

/** A phone takes the graphics card back when the page sleeps, and another look is another set of shaders: then everything opens again, where she is now. */
async function play(road: Road, director: Player): Promise<void> {
  const last: { moment?: Moment | FreeMoment } = {}, strip = document.querySelector('#news, #demo');
  if (strip) strip.after(notice.box, createRadio(texts)); // under what the page says at the top
  document.body.append(recentre);
  await keepOpen(opened => open(road, director, last, opened), async () => { await visible(); await new Promise(done => setTimeout(done, 500)); }, {
    fell: () => notice.show(['look.fell'], [['buttons.close', refocus]]),
    failed: loading.fail,
  });
}

try {
  /** The measure, under the weather of one of the skies: `&ciel=pluie`, for the cost of what falls (choix de l'agent). */
  const bench = (line: Line): Director => {
    const measure = createBench(texts, line, Number(query.get('depart') ?? 0), query.get('km')), sky = SKIES[query.get('ciel') ?? ''];
    return sky ? { ...measure, next: seconds => ({ ...measure.next(seconds), weather: sky.weather }) } : measure;
  };
  /** Where the trial flight is: over the plateau, or around a village of ours, `&village=zinc`, by its style or its halt, on the line of `&ligne=`. */
  const trialPlace = async (line: Line): Promise<Around> => {
    const asked = query.get('village');
    if (!asked) return readData<Plateau>(PLATEAU);
    const decor = DECORS.find(({ style, halt }) => asked === style || asked === halt), perch = decor && perchOf(decor), around = perch && aroundPerch(new Set(Object.keys((await readData<TileIndex>(`lignes/${line.id}/carreaux.json`)).tiles)), perch);
    if (!around) throw new Error(`no free flight around ${asked} on ${line.id}`);
    return around;
  };
  const trialSky = () => { const name = query.get('ciel') ?? '', sky = Object.hasOwn(SKIES, name) ? SKIES[name] : undefined; return sky && { ...sky, night: name === 'nuit' }; };
  // A private page may not get a query string, but it keeps a plain #name (choix de l'agent).
  const page = query.get('page') ?? (['#demo', '#ciels'].includes(location.hash) ? location.hash.slice(1) : import.meta.env.MODE === 'page' ? 'mesure' : query.has('depart') || query.has('ligne') ? 'vol' : '');
  const line = page ? await readData<Line>(`lignes/${lineAsked(query.get('ligne'))}/ligne.json`) : null;
  if (line) loading.arrived('line');
  if (!line) { const game = await openGame(texts, loading.arrived, key); await play(game.road, game.director); } // the server says which bee, and so which line
  else await play({ line }, page === 'demo' ? createDemo(texts, line, await readData<Place[]>(`lignes/${line.id}/lieux.json`)) : page === 'mesure' ? bench(line) : page === 'ciels' ? createSkies(texts, line, query.get('depart')) : page === 'animations' ? createActs(texts, line, await readData<Village[]>(`lignes/${line.id}/villages.json`), await readData<Sites>(`lignes/${line.id}/sites.json`), query) : page === 'plateau' ? createTrial(texts, await trialPlace(line), Number(query.get('depart') ?? 0), trialSky()) : page === 'village' ? await createVisit(query.get('nom'), query.get('ciel'), query.get('place'), readData) : wander(line));
} catch (error) {
  console.error(error);
  loading.fail();
}
