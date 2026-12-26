// The measurement page: the last six kilometres at bee speed, then twenty times faster to force the tiles to load.
import { t, type Texts } from '../../commun/i18n.ts';
import type { Line } from '../../commun/line.ts';
import type { Weather } from '../../commun/weather.ts';
import type { GameScene, Moment } from './scene/scene.ts';

/** What a page flies, and what it wants to know of each picture. */
export type Director = {
  /** `seconds` since the last picture. */
  next(seconds: number): Moment;
  drawn?(scene: GameScene, seconds: number, info: { triangles: number; drawCalls: number }): void;
  engine?(backend: 'webgpu' | 'webgl2'): void;
};
export const JULY: Weather = { temperature: 27, precipitation: 0, snowfall: 0, snowDepth: 0, cloudCover: 35, windSpeed: 15, windFrom: 315, gusts: 25, code: 1 }; // the test pages keep one weather and one light, at any hour (choix de l'agent)
export const julyNoon = (): number => Date.UTC(2026, 6, 1, 12) + performance.now();
export const LAST_KILOMETRES = 6000; // metres: the part of the line that has tiles
export const BEE_SPEED = 25 / 3.6; // m/s

/** Frame times of a whole flight, as a histogram: 14 minutes of pictures are too many to sort every second. */
export class FrameTimes {
  private readonly bins = new Uint32Array(10_000); // 0.1 ms each
  count = 0; longest = 0; slow = 0;
  push(ms: number): void {
    this.bins[Math.min(this.bins.length - 1, Math.round(ms * 10))]++;
    this.count++;
    this.longest = Math.max(this.longest, ms);
    if (ms > 50) this.slow++;
  }
  quantile(q: number): number {
    let left = q * this.count;
    for (let i = 0; i < this.bins.length; i++) { left -= this.bins[i]; if (left <= 0 && this.bins[i]) return i / 10; }
    return 0;
  }
}

type Run = { speed: number; times: FrameTimes; triangles: number; drawCalls: number };
const SETTLE = 2; // seconds after the tiles are there, before counting (choix de l'agent): the shaders of the first picture are not the flight

/** `from`: metres to skip at the start, for the captures. */
export function createBench(texts: Texts, line: Line, from: number): Director {
  const language = document.documentElement.lang, number = (v: number, digits = 0) => v.toLocaleString(language, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const runs: Run[] = [1, 20].map(speed => ({ speed, times: new FrameTimes(), triangles: 0, drawCalls: 0 }));
  let now = 0, flown = from, settled = 0, engine = '', openings = 0, opened = Date.now(), hiddenAt = opened, sleeps = 0, slept = false, alone = false, written = 0;

  const panel = document.body.appendChild(document.createElement('section')), add = <K extends keyof HTMLElementTagNameMap>(tag: K, parent: HTMLElement = panel) => parent.appendChild(document.createElement(tag));
  panel.id = 'bench';
  add('h1').textContent = t(texts, 'bench.title');
  const state = add('p'), awake = add('p'), table = add('table'), more = add('p'), limits = add('p'), buttons = add('div'), skip = add('button', buttons), copy = add('button', buttons), said = add('p'), text = add('textarea');
  state.setAttribute('role', 'status'); awake.id = 'awake'; awake.hidden = true; awake.setAttribute('role', 'status'); awake.textContent = t(texts, 'bench.awake'); said.setAttribute('role', 'status');
  limits.textContent = t(texts, 'bench.limits');
  skip.textContent = t(texts, 'bench.skip'); copy.textContent = t(texts, 'bench.copy');
  text.readOnly = true; text.hidden = true; text.setAttribute('aria-label', t(texts, 'bench.text'));

  // A locked phone stops the flight. An isolated frame may refuse the wake lock, and some browsers grant it only after a touch.
  let lock: WakeLockSentinel | undefined;
  const stayAwake = async () => {
    if (document.hidden || now === runs.length || (lock && !lock.released)) return;
    try { lock = await navigator.wakeLock.request('screen'); awake.hidden = true; } catch { awake.hidden = false; }
  };
  document.addEventListener('visibilitychange', () => {
    slept = true;
    if (document.hidden) { sleeps++; hiddenAt = Date.now(); } else opened += Date.now() - hiddenAt;
    stayAwake();
  });
  document.addEventListener('click', stayAwake);
  stayAwake();

  const ms = (v: number) => t(texts, 'bench.ms', { value: number(v, 1) });
  const rows = (): string[][] => [
    ['', ...runs.map(r => t(texts, r.speed === 1 ? 'bench.slow' : 'bench.fast'))],
    [t(texts, 'bench.median'), ...runs.map(({ times }) => (times.count ? t(texts, 'bench.rate', { value: number(times.quantile(0.5), 1), rate: number(1000 / times.quantile(0.5)) }) : '–'))],
    [t(texts, 'bench.p95'), ...runs.map(({ times }) => (times.count ? ms(times.quantile(0.95)) : '–'))],
    [t(texts, 'bench.longest'), ...runs.map(({ times }) => (times.count ? ms(times.longest) : '–'))],
    [t(texts, 'bench.over'), ...runs.map(({ times }) => (times.count ? `${number(times.slow)} / ${number(times.count)}` : '–'))],
    [t(texts, 'bench.triangles'), ...runs.map(r => (r.triangles ? number(r.triangles) : '–'))],
    [t(texts, 'bench.calls'), ...runs.map(r => (r.drawCalls ? number(r.drawCalls) : '–'))],
  ];
  const progress = () => (now === runs.length ? t(texts, 'bench.done') : t(texts, settled < SETTLE ? 'bench.loading' : now ? 'bench.flyingFast' : 'bench.flying', { km: number(flown / 1000, 1), total: LAST_KILOMETRES / 1000 }));
  const facts = () => {
    const seconds = Math.round((Date.now() - opened) / 1000);
    return [engine && t(texts, `engine.${engine}`), t(texts, 'bench.open', { minutes: Math.floor(seconds / 60), seconds: seconds % 60 }), sleeps && t(texts, 'bench.slept', { count: sleeps }), openings > 1 && t(texts, 'bench.reopened', { count: openings - 1 }), alone && t(texts, 'bench.alone')].filter(Boolean) as string[];
  };
  const write = () => {
    state.textContent = progress();
    more.textContent = facts().join(' · ');
    table.replaceChildren(...rows().map((cells, i) => { const row = document.createElement('tr'); cells.forEach((cell, j) => { add(i && j ? 'td' : 'th', row).textContent = cell; }); return row; }));
    skip.disabled = now !== 0;
  };
  const start = (run: number) => { now = run; flown = 0; settled = 0; write(); };
  skip.onclick = () => start(1);
  copy.onclick = async () => {
    text.value = [t(texts, 'bench.title'), ...facts(), progress(), ...rows().map(cells => cells.join(' | ')), limits.textContent, `${innerWidth} × ${innerHeight} × ${devicePixelRatio}`, navigator.userAgent].join('\n');
    try { await navigator.clipboard.writeText(text.value); said.textContent = t(texts, 'bench.copied'); text.hidden = true; }
    catch { said.textContent = t(texts, 'bench.refused'); text.hidden = false; text.focus(); text.select(); }
  };
  write();

  return {
    engine(backend) { engine = backend; openings++; settled = 0; write(); }, // after a loss too, the first pictures are not the flight
    next(seconds) {
      if (now < runs.length && settled >= SETTLE && !slept) {
        flown += BEE_SPEED * runs[now].speed * seconds;
        if (flown >= LAST_KILOMETRES) { if (now + 1 < runs.length) start(now + 1); else { now = runs.length; flown = LAST_KILOMETRES; lock?.release(); awake.hidden = true; write(); } }
      }
      return { s: line.length - LAST_KILOMETRES + flown, t: julyNoon(), weather: JULY };
    },
    drawn(scene, seconds, info) {
      alone = scene.onMainThread;
      const counts = seconds > 0 && !slept; // a page that slept drew nothing
      slept = false;
      if (settled < SETTLE) { if (!scene.pending && counts) settled += seconds; }
      else if (now < runs.length && counts) {
        const run = runs[now];
        run.times.push(seconds * 1000);
        run.triangles = Math.max(run.triangles, info.triangles); run.drawCalls = Math.max(run.drawCalls, info.drawCalls);
      }
      if (performance.now() - written > 1000) { written = performance.now(); write(); }
    },
  };
}
