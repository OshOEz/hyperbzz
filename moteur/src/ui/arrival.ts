// The end of the line, as simple as it can be: since when, how far, how long, and the weather that waits for her outside. Her card is stamped by the scene that tells her arrival (ui/scenes.ts).
import type { State } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Line } from '../../../commun/line.ts';
import { dayOf, days } from '../../../commun/sun.ts';
import type { Weather } from '../../../commun/weather.ts';
import { calendarDay, clock, skyOf, type Language } from './format.ts';

/** The postmark of a day. `id`: of its arc, one for each postmark in the page. `text`: along the arc, from traductions/. */
export function postmark(id: string, text: string, t: number, lang: Language): string {
  const date = new Intl.DateTimeFormat(lang === 'fr' ? 'fr' : 'en-GB', { timeZone: 'Europe/Paris', day: 'numeric', month: 'short', year: 'numeric' }).format(t), year = date.slice(-4);
  return `<svg class="postmark" viewBox="0 0 150 92" role="img" aria-label="${date}"><path d="M88 26q10-7 20 0t20 0t20 0M90 42q10-7 20 0t20 0t18 0M88 58q10-7 20 0t20 0t20 0" />
  <circle cx="46" cy="46" r="43" /><circle cx="46" cy="46" r="27" /><path id="${id}" class="arc" d="M14.5 46a31.5 31.5 0 0 1 63 0" />
  <text class="place"><textPath href="#${id}" startOffset="50%">${text}</textPath></text><text class="day" x="46" y="44">${date.slice(0, -4).replace(/,? $/, '')}</text><text class="year" x="46" y="58">${year}</text></svg>`;
}

/** What the bee who waits in the tube is told of the weather outside, null when nobody knows it: it never holds her back. */
export const outside = (texts: Texts, weather: Weather | null): string => (weather
  ? t(texts, 'arrival.out', { degrees: Math.round(weather.temperature) || 0, sky: t(texts, `sky.${skyOf(weather.code)}`), speed: Math.round(weather.windSpeed) })
  : t(texts, 'arrival.unknown'));

/** Since when she is there: the hour, and the day too once it is over. */
export function since(texts: Texts, lang: Language, t0: number, now: number): string {
  const time = clock(t0, lang).replaceAll(' ', '\u00a0');
  return dayOf(t0) === dayOf(now) ? t(texts, 'arrival.title', { time }) : t(texts, 'arrival.titleDay', { time, day: calendarDay(t0, lang).replaceAll(' ', '\u00a0') });
}

/** `sendSister`: a sister may leave before this one has come out (choix de l'agent). `waits`: she has not come out. `road`: read at each use, another bee flies another one. */
export function createArrival(texts: Texts, lang: Language, road: { line: Line }, sendSister: () => void): { panel: HTMLElement; show(state: State, waits: boolean): void } {
  const panel = document.createElement('section');
  panel.className = 'sheet panel arrival';
  panel.innerHTML = '<h2></h2><p class="stub"></p><p class="outside"></p><button class="plain"></button>';
  const write = (selector: string, text: string) => { const node = panel.querySelector(selector)!; if (node.textContent !== text) node.textContent = text; };
  const sister = panel.querySelector('button')!;
  Object.assign(sister, { textContent: t(texts, 'moment.sister') }).onclick = sendSister;
  return {
    panel,
    show({ now, flight, tookOffAt, weather, skyKnown }, waits) {
      if (sister.hidden === waits) sister.hidden = !waits;
      const count = days(tookOffAt ?? flight.t, flight.t);
      write('h2', since(texts, lang, flight.t, now));
      write('.stub', t(texts, count > 1 ? 'arrival.days' : 'arrival.day', { km: Math.round(road.line.length / 1000), days: count }));
      write('.outside', waits ? outside(texts, skyKnown ? weather : null) : '');
    },
  };
}
