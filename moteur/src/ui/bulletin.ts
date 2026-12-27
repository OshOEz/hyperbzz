// The flight bulletin, open as long as she waits to be woken (rules, section 5.1): the time already lost, the wind to come, what is left of the day.
import type { State } from '../../../commun/api.ts';
import { lostKm } from '../../../commun/flight.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Line } from '../../../commun/line.ts';
import { DAY, HOUR } from '../../../commun/sun.ts';
import { clock, duration, type Language } from './format.ts';
import { emptyCups } from './moment.ts';

type Side = 'push' | 'brake' | 'none';
const sideOf = (along: number): Side => (along >= 0.5 ? 'push' : along <= -0.5 ? 'brake' : 'none');

/** The hours of the wind strip that go the same way, from one hour to the end of another. */
export function windRuns(wind48: State['wind48']): { side: Side; from: number; to: number }[] {
  const runs: ReturnType<typeof windRuns> = [];
  for (const { t, along } of wind48) {
    const side = sideOf(along), last = runs.at(-1);
    if (last?.side === side) last.to = t + HOUR; else runs.push({ side, from: t, to: t + HOUR });
  }
  return runs;
}

/** What the wait has cost, since sunrise or since a birth in daylight. Nothing in the first hour after a birth: no cup is empty yet (choix de l'agent). */
export function waitWords(texts: Texts, lang: Language, line: Line, { now, sunrise, sunset, waitsSince, flight }: State): string {
  const born = waitsSince > sunrise;
  if (born && !emptyCups(waitsSince, now)) return t(texts, 'bulletin.first', { time: clock(sunset, lang).replaceAll(' ', '\u00a0') });
  return t(texts, born ? 'bulletin.waits' : 'bulletin.late', { time: duration(now - waitsSince), km: lostKm(line, flight, waitsSince, now) });
}

const COLUMN = 7, AXIS = 46, TALLEST = 28; // in the drawing, which is as wide as 48 hours
/** Hour by hour: up it pushes, down it brakes, grey where it is night and she cannot fly. */
function drawWind(texts: Texts, { wind48, sunrise, sunset }: State): string {
  const strongest = (way: 1 | -1) => Math.max(0, ...wind48.map(({ along }) => along * way)), scale = TALLEST / Math.max(10, strongest(1), strongest(-1)), bottom = AXIS + TALLEST;
  const legend = (key: string, way: 1 | -1) => { const speed = Math.round(strongest(way)); return speed ? t(texts, key, { speed }) : t(texts, `${key}Never`); };
  const night = (at: number) => ![0, 1, 2].some(day => at >= sunrise + day * DAY && at <= sunset + day * DAY); // tomorrow's sun is a minute or two off
  const columns = wind48.map(({ t: at, along }, i) => {
    const x = i * COLUMN, side = sideOf(along), height = Math.max(1.5, Math.abs(along) * scale), hour = clock(at, 'en').slice(0, 2);
    return `${night(at + HOUR / 2) ? `<rect class="night" x="${x}" y="${AXIS - TALLEST}" width="${COLUMN}" height="${2 * TALLEST}" />` : ''}
      ${side === 'none' ? '' : `<rect class="${side}" x="${x + 1}" y="${side === 'push' ? AXIS - height : AXIS}" width="${COLUMN - 2}" height="${height}" />`}
      ${Number(hour) % 6 ? '' : `<path d="M${x} ${bottom}v4" /><text x="${Math.min(Math.max(x, 8), 48 * COLUMN - 12)}" y="${bottom + 15}" text-anchor="middle">${t(texts, 'bulletin.hour', { hour: Number(hour) })}</text>`}`;
  });
  return `${columns.join('')}<path d="M0 ${AXIS}H${48 * COLUMN}" /><text class="side" y="12">${legend('bulletin.push', 1)}</text><text class="side" y="${bottom + 32}">${legend('bulletin.brake', -1)}</text>`;
}

/** `openNumber`: shows the secret number of the hive again. */
export function createBulletin(texts: Texts, lang: Language, line: Line, openNumber: () => void): { panel: HTMLElement; show(state: State): void } {
  const panel = document.createElement('section'), say = (key: string, values?: Record<string, string | number>) => t(texts, `bulletin.${key}`, values);
  panel.className = 'sheet panel bulletin';
  panel.innerHTML = '<h2></h2><button class="plain"></button><p class="late"></p><h3></h3><svg class="wind" role="img"></svg><p class="left"></p>';
  const [title, hive, late, wind, strip, left] = [...panel.children] as HTMLElement[], write = (node: Element, text: string) => { if (node.textContent !== text) node.textContent = text; };
  title.textContent = say('title'); wind.textContent = say('wind');
  hive.onclick = openNumber;
  let drawn: State['wind48'] | null = null;
  return {
    panel,
    show(state) {
      const { now, pseudo, sister, flight, wind48, forecast: { landsAt, landsS } } = state, hour = (at: number) => clock(at, lang).replaceAll(' ', '\u00a0');
      write(hive, say(sister > 1 ? 'sister' : 'hive', { pseudo, sister }));
      write(late, waitWords(texts, lang, line, state));
      write(left, landsS < line.length ? say('left', { time: duration(landsAt - now), km: Math.round((landsS - flight.s) / 1000) }) : say('reach', { time: hour(landsAt) }));
      if (drawn === wind48) return;
      drawn = wind48;
      strip.setAttribute('viewBox', wind48.length ? `0 0 ${48 * COLUMN} ${AXIS + TALLEST + 36}` : '0 0 336 20');
      if (wind48.length) strip.innerHTML = drawWind(texts, state); else { strip.innerHTML = '<text y="14"></text>'; strip.firstElementChild!.textContent = say('noWind'); }
      strip.setAttribute('aria-label', wind48.length ? windRuns(wind48).map(({ side, from, to }) => say(`run.${side}`, { from: hour(from), to: hour(to) })).join(', ') : say('noWind'));
    },
  };
}
