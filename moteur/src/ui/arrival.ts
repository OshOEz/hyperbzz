// The arrival, as simple as it can be: when, how far, how long, under the postmark of Valensole; and what keeps her in the tube.
import type { State } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Line } from '../../../commun/line.ts';
import { holdsBack } from '../../../commun/plateau.ts';
import { days } from '../../../commun/sun.ts';
import type { Weather } from '../../../commun/weather.ts';
import { clock, type Language } from './format.ts';

/** The postmark of a day. `id`: of its arc, one for each postmark in the page. `text`: along the arc, from traductions/. */
export function postmark(id: string, text: string, t: number, lang: Language): string {
  const date = new Intl.DateTimeFormat(lang === 'fr' ? 'fr' : 'en-GB', { timeZone: 'Europe/Paris', day: 'numeric', month: 'short', year: 'numeric' }).format(t), year = date.slice(-4);
  return `<svg class="postmark" viewBox="0 0 150 92" role="img" aria-label="${date}"><path d="M88 26q10-7 20 0t20 0t20 0M90 42q10-7 20 0t20 0t18 0M88 58q10-7 20 0t20 0t20 0" />
  <circle cx="46" cy="46" r="43" /><circle cx="46" cy="46" r="27" /><path id="${id}" class="arc" d="M14.5 46a31.5 31.5 0 0 1 63 0" />
  <text class="place"><textPath href="#${id}" startOffset="50%">${text}</textPath></text><text class="day" x="46" y="44">${date.slice(0, -4).replace(/,? $/, '')}</text><text class="year" x="46" y="58">${year}</text></svg>`;
}

/** Why she cannot come out yet, with the real values; null when nothing holds her back. A value never shows the threshold it does not reach. */
export function heldBack(texts: Texts, lang: Language, weather: Weather, elevation: number): string | null {
  const reasons = holdsBack(weather, elevation), { temperature, precipitation, snowfall, windSpeed } = weather;
  const one = (v: number) => Math.max(0.1, v).toLocaleString(lang, { maximumFractionDigits: 1 });
  const words = {
    night: () => t(texts, 'out.night'), cold: () => t(texts, 'out.cold', { degrees: Math.min(9, Math.round(temperature)) || 0 }),
    rain: () => (snowfall > 0 ? t(texts, 'out.snow', { cm: one(snowfall) }) : t(texts, 'out.rain', { mm: one(precipitation) })), wind: () => t(texts, 'out.wind', { speed: Math.round(windSpeed) }),
  };
  return reasons.length ? t(texts, reasons.includes('night') ? 'out.dark' : 'out.day', { reasons: reasons.map(reason => words[reason]()).join(', ') }) : null;
}

/** What the bee who waits in the tube is told. Null when nobody waits, or when the server has yet to say what the sky is where she has just arrived. */
export function wayOut(texts: Texts, lang: Language, { sister, plateau, flight }: State): { open: boolean; words: string } | null {
  if (!plateau || plateau.outAt !== null || (flight.phase === 'arrived' && plateau.sister !== sister)) return null;
  const held = heldBack(texts, lang, plateau.weather, plateau.elevation);
  return { open: !held, words: held ?? t(texts, 'out.go') };
}

/** `sendSister`: a sister may leave before this one has come out, or a winter would stop the journeys (choix de l'agent). `waits`: she has not come out. */
export function createArrival(texts: Texts, lang: Language, line: Line, sendSister: () => void): { panel: HTMLElement; show(state: State, waits: boolean): void } {
  const panel = document.createElement('section');
  panel.className = 'sheet panel arrival';
  panel.innerHTML = '<div></div><h2></h2><p class="stub"></p><button class="plain"></button>';
  const write = (selector: string, text: string) => { const node = panel.querySelector(selector)!; if (node.textContent !== text) node.textContent = text; };
  const sister = panel.querySelector('button')!;
  Object.assign(sister, { textContent: t(texts, 'moment.sister') }).onclick = sendSister;
  let stamped = NaN;
  return {
    panel,
    show({ flight, tookOffAt }, waits) {
      if (sister.hidden === waits) sister.hidden = !waits;
      const time = clock(flight.t, lang), count = days(tookOffAt ?? flight.t, flight.t);
      write('h2', t(texts, 'arrival.title', { time: time.replaceAll(' ', '\u00a0') }));
      write('.stub', t(texts, count > 1 ? 'arrival.days' : 'arrival.day', { km: Math.round(line.length / 1000), days: count }));
      if (stamped !== flight.t) { stamped = flight.t; panel.querySelector('div')!.innerHTML = postmark('postmark-arc', t(texts, 'arrival.place').toUpperCase(), flight.t, lang); }
    },
  };
}
