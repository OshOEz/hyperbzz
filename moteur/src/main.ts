import type { Line, Place } from '../../commun/line.ts';
import { t } from '../../commun/i18n.ts';
import type { Plateau } from '../../commun/plateau.ts';
import { BEE_SPEED, JULY, LAST_KILOMETRES, createBench, julyNoon, type Director } from './bench.ts';
import { texts } from './language.ts';
import { isRealistic, onLook, visitLook } from './look.ts';
import { SKIES, createSkies } from './pages/ciels.ts';
import { createDemo } from './pages/demo.ts';
import { openGame } from './pages/game.ts';
import { createTrial } from './pages/plateau.ts';
import { createRenderer, fitToWindow } from './renderer.ts';
import { createScene, readData, type FreeMoment, type Moment, type View } from './scene/scene.ts';
import { bindTouch } from './touch.ts';

const query = new URLSearchParams(location.search), status = document.querySelector<HTMLElement>('#engine')!;
visitLook(query.get('rendu')); // `?rendu=realiste` or `?rendu=facettes`, for this visit
const say = (key: string) => { status.textContent = t(texts, key); status.hidden = false; };

/** The way back to the usual view, on the picture once the player has turned it. */
const recentre = Object.assign(document.createElement('button'), { id: 'recentre', hidden: true, ariaLabel: t(texts, 'buttons.recentre'), innerHTML: '<svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="7.5" /><path d="M15 2.5V10M15 20V27.5M2.5 15H10M20 15H27.5" /></svg>' });

/** What flies, and the view it chose: the landscape when it has no say. */
type Player = Director & { view?(): View };
const viewOf = (director: Player): View => director.view?.() ?? 'vision';

/** The last six kilometres at 25 km/h, again and again. */
function wander(line: Line): Director {
  let flown = Number(query.get('depart') ?? 0);
  return { next(seconds) { flown = (flown + BEE_SPEED * seconds) % LAST_KILOMETRES; return { s: line.length - LAST_KILOMETRES + flown, t: julyNoon(), weather: JULY }; } };
}

const visible = () => new Promise<void>(done => { if (document.hidden) document.addEventListener('visibilitychange', () => done(), { once: true }); else done(); });

/** Opens an engine and a scene, and keeps them drawing until the graphics card is lost, or the player asks for the other look. False when nothing can be drawn at all. */
async function open(line: Line, director: Player, last: { moment?: Moment | FreeMoment }): Promise<boolean> {
  const old = document.querySelector<HTMLCanvasElement>('#stage')!, canvas = old.cloneNode() as HTMLCanvasElement; // a canvas that lost its card never gets another one
  delete canvas.dataset.tiles;
  canvas.hidden = true; // until everything is compiled
  say('scene.loading');
  old.replaceWith(canvas);
  let engine: Awaited<ReturnType<typeof createRenderer>>;
  try { engine = await createRenderer(canvas); } catch (error) {
    console.error(error);
    say(last.moment ? 'scene.failed' : 'engine.none'); // a browser that has drawn once can: the card is not back
    return false;
  }
  const { renderer, backend } = engine;
  const resize = () => fitToWindow(renderer);
  let lost = false, deaf = () => {};
  const loss = new Promise<void>(done => {
    const stop = () => { lost = true; done(); };
    renderer.onDeviceLost = stop; deaf = onLook(stop);
  });
  addEventListener('resize', resize);
  try {
    resize();
    director.engine?.(backend);
    const scene = await createScene(renderer, line, isRealistic()), unbind = bindTouch(canvas, scene.touch, scene.turn);
    recentre.onclick = () => { scene.recentre(); document.querySelector<HTMLElement>('#vision')?.focus(); }; // the button that had it goes
    let before = 0;
    if (last.moment) scene.show(last.moment, viewOf(director), 0);
    status.hidden = true;
    canvas.hidden = false;
    renderer.setAnimationLoop((time: number) => {
      if (lost) return;
      const seconds = before ? (time - before) / 1000 : 0;
      before = time;
      last.moment = director.next(seconds);
      scene.show(last.moment, viewOf(director), seconds > 1 || last.moment.cut ? 0 : seconds);
      const { triangles, drawCalls } = renderer.info.render; // read at once: the counters start again with the next picture
      director.drawn?.(scene, seconds, { triangles, drawCalls });
      if (recentre.hidden === scene.turned) recentre.hidden = !scene.turned;
      const tiles = scene.pending ? 'loading' : 'ready';
      if (canvas.dataset.tiles !== tiles) canvas.dataset.tiles = tiles; // outils/capture.mjs waits for it
    });
    await loss;
    unbind(); scene.dispose();
  } catch (error) {
    if (!lost) { console.error(error); say('scene.failed'); return false; }
  } finally {
    removeEventListener('resize', resize); deaf();
    renderer.dispose().catch(console.error); // or its loop would run for ever, and hold the lost engine
  }
  return true;
}

/** A phone takes the graphics card back when the page sleeps, and another look is another set of shaders: then everything opens again, where she is now. */
async function play(line: Line, director: Player): Promise<void> {
  const last: { moment?: Moment | FreeMoment } = {}, strip = document.querySelector('#news, #demo');
  if (strip) strip.after(recentre); else document.body.append(recentre); // under what the page says at the top
  while (await open(line, director, last)) { await visible(); await new Promise(done => setTimeout(done, 500)); }
}

say('scene.loading');
try {
  /** The measure, under the weather of one of the skies: `&ciel=pluie`, for the cost of what falls (choix de l'agent). */
  const bench = (line: Line): Director => {
    const measure = createBench(texts, line, Number(query.get('depart') ?? 0), query.get('km')), sky = SKIES[query.get('ciel') ?? ''];
    return sky ? { ...measure, next: seconds => ({ ...measure.next(seconds), weather: sky.weather }) } : measure;
  };
  // A private page may not get a query string, but it keeps a plain #name (choix de l'agent).
  const page = query.get('page') ?? (['#demo', '#ciels'].includes(location.hash) ? location.hash.slice(1) : import.meta.env.MODE === 'page' ? 'mesure' : query.has('depart') ? 'vol' : '');
  const line = page ? await readData<Line>('lignes/lyon-valensole/ligne.json') : null;
  if (!line) { const game = await openGame(texts); await play(game.line, game.director); } // the server says which version of the line it wants
  else await play(line, page === 'demo' ? createDemo(texts, line, await readData<Place[]>('lignes/lyon-valensole/lieux.json')) : page === 'mesure' ? bench(line) : page === 'ciels' ? createSkies(texts, line, query.get('depart')) : page === 'plateau' ? createTrial(texts, await readData<Plateau>('lignes/lyon-valensole/plateau.json'), Number(query.get('depart') ?? 0)) : wander(line));
} catch (error) {
  console.error(error);
  say('scene.failed');
}
