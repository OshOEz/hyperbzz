// The measurement page: six kilometres, the last ones or any other, at bee speed, then twenty times faster to force the tiles to load.
import { t, type Texts } from '../../commun/i18n.ts';
import type { Line } from '../../commun/line.ts';
import type { Weather } from '../../commun/weather.ts';
import { keepAwake } from './awake.ts';
import type { FreeMoment, GameScene, Moment, News } from './scene/scene.ts';

/** What a page flies, and what it wants to know of each picture. */
export type Director = {
  /** `seconds` since the last picture. */
  next(seconds: number): Moment | FreeMoment;
  drawn?(scene: GameScene, seconds: number, info: { triangles: number; drawCalls: number }): void;
  engine?(backend: 'webgpu' | 'webgl2'): void;
};
export const JULY: Weather = { temperature: 27, precipitation: 0, snowfall: 0, snowDepth: 0, cloudCover: 35, windSpeed: 15, windFrom: 315, gusts: 25, code: 1 }; // the test pages keep one weather and one light, at any hour (choix de l'agent)
export const julyNoon = (): number => Date.UTC(2026, 6, 1, 12) + performance.now();
export const LAST_KILOMETRES = 6000; // metres
export const BEE_SPEED = 25 / 3.6; // m/s

const LONG = 50; // milliseconds: the threshold of the measure

/** Frame times of a whole flight, as a histogram: 14 minutes of pictures are too many to sort every second. */
export class FrameTimes {
  private readonly bins = new Uint32Array(10_000); // 0.1 ms each
  count = 0; longest = 0; slow = 0;
  private total = 0; private bared = 0;
  /** `bare`: this picture showed nothing of some tile. */
  push(ms: number, bare = false): void {
    this.bins[Math.min(this.bins.length - 1, Math.round(ms * 10))]++;
    this.count++;
    this.longest = Math.max(this.longest, ms);
    if (ms > LONG) this.slow++;
    this.total += ms;
    if (bare) this.bared += ms;
  }
  /** The share of the time during which tiles were missing: the bare far relief stood in their place. */
  get missing(): number { return this.total && this.bared / this.total; }
  quantile(q: number): number {
    let left = q * this.count;
    for (let i = 0; i < this.bins.length; i++) { left -= this.bins[i]; if (left <= 0 && this.bins[i]) return i / 10; }
    return 0;
  }
}

/**
 * `at`: seconds since the start of the measure. `km`: on the whole line. `back`: the page had just come back from the background.
 * `pipelines` and `bytes` of buffers: what the page asked of the graphics card since the last picture.
 */
type Frame = { at: number; speed: number; km: number; ms: number; back: boolean; pipelines: number; bytes: number };
/** The longest frames of a measure, longest first, each with what appeared then, and what was being prepared. */
export class LongFrames {
  private static readonly ROWS = 30;
  private before: News = { tiles: [], gone: [], preparing: [], kinds: [], update: 0, render: 0 };
  private count = 0;
  longest: (Frame & News)[] = [];
  /** `news`: what is new in this picture. `frame`: the time since the last picture, when it is measured. */
  push(news: News, frame?: Frame): void {
    if (frame && frame.ms > LONG) {
      this.count++;
      const { before } = this, tiles = [...before.tiles, ...news.tiles]; // the time since the last picture holds the work of the last picture
      // What this picture orders was not at work yet, and a tile that it shows is not named twice.
      const preparing = before.preparing.filter(({ key, level }) => !tiles.some(tile => tile.key === key && tile.level === level));
      this.longest.push({
        ...frame, tiles, preparing, gone: [...before.gone, ...news.gone], kinds: [...before.kinds, ...news.kinds], size: news.size ?? before.size,
        update: before.update, render: before.render, // those of this picture fall into the next interval
      });
      this.longest = this.longest.sort((a, b) => b.ms - a.ms).slice(0, LongFrames.ROWS);
    }
    this.before = news;
  }
  /** How many are not in the list. */
  get more(): number { return this.count - this.longest.length; }
}

/** Counts what the page asks of the graphics card, whichever way it draws. On this page only: the game does without. */
function countAsked(): { pipelines: number; bytes: number } {
  const asked = { pipelines: 0, bytes: 0 };
  const count = (type: { prototype: object } | undefined, name: string, note: (...given: any[]) => void) => {
    const card = type?.prototype as Record<string, (...given: unknown[]) => unknown> | undefined, ask = card?.[name];
    if (ask) card[name] = function (...given) { note(...given); return ask.apply(this, given); };
  };
  const pipeline = () => { asked.pipelines++; }, { GPUDevice, WebGL2RenderingContext } = globalThis as Record<string, any>;
  for (const name of ['createRenderPipeline', 'createRenderPipelineAsync', 'createComputePipeline', 'createComputePipelineAsync']) count(GPUDevice, name, pipeline);
  count(GPUDevice, 'createBuffer', ({ size }) => { asked.bytes += size; });
  count(WebGL2RenderingContext, 'linkProgram', pipeline);
  count(WebGL2RenderingContext, 'bufferData', (_target, data) => { asked.bytes += data?.byteLength ?? data; });
  return asked;
}

/** How long the tiles took to be all there, each time the engine opened: at first, and when a phone had taken the graphics card back. In milliseconds.
 * While she is near a tile given up the scenery is not complete: nothing is noted before she has left it behind. */
export class Arrivals {
  readonly seconds: number[] = [];
  private since: number | null = null;
  opened(now: number): void { this.since = now; }
  slept(ms: number): void { if (this.since !== null) this.since += ms; }
  drawn(now: number, complete: boolean): void { if (this.since !== null && complete) { this.seconds.push((now - this.since) / 1000); this.since = null; } }
}

/** The highest count of a flight, with the place and the size of the picture that had it. */
type Peak = { count: number; km: number; size: string };
type Run = { speed: number; times: FrameTimes; triangles: Peak; drawCalls: Peak };
const SETTLE = 2; // seconds after the tiles are there, before counting (choix de l'agent): the first pictures are not the flight
const BACK = 2000; // milliseconds after a return from the background during which a long frame is marked as such (choix de l'agent)

/** Metres on the line where the measure starts, and how many it flies. `km`: the kilometre asked, or null for the last six. */
export function stretchAt(line: Line, km: string | null): { start: number; length: number } {
  const start = km === null ? line.length - LAST_KILOMETRES : Math.min(line.length - 1000, Math.max(0, Number(km) * 1000 || 0));
  return { start, length: Math.min(LAST_KILOMETRES, line.length - start) };
}

/** `from`: metres to skip at the start, for the captures. `km`: see `stretchAt`; the slider changes it. */
export function createBench(texts: Texts, line: Line, from: number, km: string | null): Director {
  const language = document.documentElement.lang, number = (v: number, digits = 0) => v.toLocaleString(language, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const noPeak = (): Peak => ({ count: 0, km: 0, size: '' }), fresh = (): Run[] => [1, 20].map(speed => ({ speed, times: new FrameTimes(), triangles: noPeak(), drawCalls: noPeak() }));
  let runs = fresh(), log = new LongFrames(), stretch = stretchAt(line, km);
  let now = 0, flown = from, settled = 0, engine = '', openings = 0, opened = Date.now(), hiddenAt = opened, sleeps = 0, slept = false, alone = false, written = 0, began = 0, returned = -Infinity;
  const asked = countAsked(), arrivals = new Arrivals();
  let made = { ...asked };

  const panel = document.body.appendChild(document.createElement('section')), add = <K extends keyof HTMLElementTagNameMap>(tag: K, parent: HTMLElement = panel) => parent.appendChild(document.createElement(tag));
  panel.id = 'bench';
  add('h1').textContent = t(texts, 'bench.title');
  const state = add('p'), slider = add('label'), startsAt = add('span', slider), place = add('input', slider), awake = add('p'), table = add('table'), more = add('p'), limits = add('p'), buttons = add('div'), skip = add('button', buttons), copy = add('button', buttons), said = add('p'), text = add('textarea'), logged = add('div'); // the list comes last: it is long, and the button that copies it must stay in sight
  state.setAttribute('role', 'status'); awake.id = 'awake'; awake.hidden = true; awake.setAttribute('role', 'status'); awake.textContent = t(texts, 'bench.awake'); said.setAttribute('role', 'status');
  limits.textContent = t(texts, 'bench.limits');
  skip.textContent = t(texts, 'bench.skip'); copy.textContent = t(texts, 'bench.copy');
  Object.assign(place, { type: 'range', min: 0, max: (line.length - 1000) / 1000, step: 0.1, value: stretch.start / 1000 });
  text.readOnly = true; text.hidden = true; text.setAttribute('aria-label', t(texts, 'bench.text'));

  const letSleep = keepAwake(held => { awake.hidden = held; }); // a locked phone stops the flight
  document.addEventListener('visibilitychange', () => {
    slept = true;
    if (document.hidden) { sleeps++; hiddenAt = Date.now(); } else { opened += Date.now() - hiddenAt; arrivals.slept(Date.now() - hiddenAt); returned = performance.now(); }
  });

  const ms = (v: number) => t(texts, 'bench.ms', { value: number(v, 1) });
  const peak = ({ count, km, size }: Peak) => (count ? t(texts, 'bench.peak', { count: number(count), km: number(km, 2), size }) : '–');
  const rows = (): string[][] => [
    ['', ...runs.map(r => t(texts, r.speed === 1 ? 'bench.slow' : 'bench.fast'))],
    [t(texts, 'bench.median'), ...runs.map(({ times }) => (times.count ? t(texts, 'bench.rate', { value: number(times.quantile(0.5), 1), rate: number(1000 / times.quantile(0.5)) }) : '–'))],
    [t(texts, 'bench.p95'), ...runs.map(({ times }) => (times.count ? ms(times.quantile(0.95)) : '–'))],
    [t(texts, 'bench.longest'), ...runs.map(({ times }) => (times.count ? ms(times.longest) : '–'))],
    [t(texts, 'bench.over'), ...runs.map(({ times }) => (times.count ? `${number(times.slow)} / ${number(times.count)}` : '–'))],
    [t(texts, 'bench.triangles'), ...runs.map(r => peak(r.triangles))],
    [t(texts, 'bench.calls'), ...runs.map(r => peak(r.drawCalls))],
    [t(texts, 'bench.missing'), ...runs.map(({ times }) => (times.count ? t(texts, 'bench.share', { value: number(times.missing * 100, 1) }) : '–'))],
  ];
  const progress = () => (now === runs.length ? t(texts, 'bench.done') : t(texts, settled < SETTLE ? 'bench.loading' : now ? 'bench.flyingFast' : 'bench.flying', { km: number(flown / 1000, 1), total: (Math.round(stretch.length / 100) / 10).toLocaleString(language) }));
  const facts = () => {
    const seconds = Math.round((Date.now() - opened) / 1000);
    return [engine && t(texts, `engine.${engine}`), t(texts, 'bench.open', { minutes: Math.floor(seconds / 60), seconds: seconds % 60 }), arrivals.seconds.length && t(texts, 'bench.arrivals', { seconds: arrivals.seconds.map(s => number(s, 1)).join(' / ') }), sleeps && t(texts, 'bench.slept', { count: sleeps }), openings > 1 && (openings === 2 ? t(texts, 'bench.reopenedOnce') : t(texts, 'bench.reopened', { count: openings - 1 })), alone && t(texts, 'bench.alone')].filter(Boolean) as string[];
  };
  const frames = (): string[] => [
    t(texts, log.longest.length ? 'bench.frames' : 'bench.noFrame'),
    ...log.longest.map(({ at, speed, km, ms: long, back, tiles, gone, preparing, kinds, size, update, render, pipelines, bytes }) => [
      t(texts, 'bench.frame', { ms: ms(long), at: number(at, 1), speed: t(texts, speed === 1 ? 'bench.slow' : 'bench.fast'), km: number(km, 2) }),
      t(texts, 'bench.frameWork', { update: ms(update), render: ms(render), pipelines: number(pipelines), megabytes: number(bytes / 1e6, 1) }),
      back && t(texts, 'bench.frameBack'),
      size && t(texts, 'bench.frameSize', { size }),
      ...tiles.map(({ key, level, from }) => (from === undefined ? t(texts, 'bench.frameTile', { key, level }) : t(texts, 'bench.frameSwap', { key, from, level }))),
      ...gone.map(({ key }) => t(texts, 'bench.frameGone', { key })),
      ...preparing.map(({ key, level }) => t(texts, 'bench.framePreparing', { key, level })),
      !tiles.length && !gone.length && !preparing.length && t(texts, 'bench.frameNoTile'),
      kinds.length && t(texts, 'bench.frameKinds', { kinds: [...new Set(kinds)].map(kind => t(texts, `kind.${kind}`)).join(', ') }),
    ].filter(Boolean).join(' · ')),
    ...(log.more ? [t(texts, 'bench.moreFrames', { count: number(log.more) })] : []),
  ];
  const write = () => {
    state.textContent = progress();
    startsAt.textContent = t(texts, 'bench.start', { km: number(Number(place.value), 1), total: number(line.length / 1000, 1) });
    more.textContent = facts().join(' · ');
    table.replaceChildren(...rows().map((cells, i) => { const row = document.createElement('tr'); cells.forEach((cell, j) => { add(i && j ? 'td' : 'th', row).textContent = cell; }); return row; }));
    skip.disabled = now !== 0; place.disabled = now === runs.length;
  };
  const start = (run: number) => { now = run; flown = 0; settled = 0; write(); };
  const finish = () => {
    now = runs.length; flown = stretch.length;
    letSleep(); awake.hidden = true;
    write();
    for (const line of frames()) add('p', logged).textContent = line;
  };
  skip.onclick = () => start(1);
  place.oninput = write;
  place.onchange = () => { stretch = stretchAt(line, place.value); runs = fresh(); log = new LongFrames(); began = 0; start(0); }; // a new place is a new measure
  copy.onclick = async () => {
    text.value = [t(texts, 'bench.title'), ...facts(), progress(), ...rows().map(cells => cells.join(' | ')), ...frames(), limits.textContent, `${innerWidth} × ${innerHeight} × ${devicePixelRatio}`, navigator.userAgent].join('\n');
    try { await navigator.clipboard.writeText(text.value); said.textContent = t(texts, 'bench.copied'); text.hidden = true; }
    catch { said.textContent = t(texts, 'bench.refused'); text.hidden = false; text.focus(); text.select(); }
  };
  write();

  return {
    engine(backend) { engine = backend; openings++; arrivals.opened(performance.now()); settled = 0; write(); }, // after a loss too, the first pictures are not the flight
    next(seconds) {
      made = { ...asked };
      asked.pipelines = asked.bytes = 0;
      if (now < runs.length && settled >= SETTLE && !slept) {
        flown += BEE_SPEED * runs[now].speed * seconds;
        if (flown >= stretch.length) { if (now + 1 < runs.length) start(now + 1); else finish(); }
      }
      return { s: stretch.start + flown, t: julyNoon(), weather: JULY };
    },
    drawn(scene, seconds, info) {
      alone = scene.onMainThread;
      const counts = seconds > 0 && !slept, measured = settled >= SETTLE && now < runs.length; // a page that slept drew nothing
      const time = performance.now(), back = slept || time - returned < BACK;
      slept = false;
      arrivals.drawn(time, scene.complete);
      if (measured) began ||= time;
      const km = (stretch.start + flown) / 1000;
      log.push(scene.news, measured ? { at: (time - began) / 1000, speed: runs[now].speed, km, ms: seconds * 1000, back, ...made } : undefined);
      if (settled < SETTLE) { if (!scene.pending && counts) settled += seconds; }
      else if (measured && counts) {
        const run = runs[now];
        run.times.push(seconds * 1000, scene.absent > 0);
        for (const count of ['triangles', 'drawCalls'] as const) if (info[count] > run[count].count) run[count] = { count: info[count], km, size: `${innerWidth}\u00a0×\u00a0${innerHeight}` };
      }
      if (now < runs.length && time - written > 1000) { written = time; write(); } // once finished the page stays still, or it could not be selected
    },
  };
}
