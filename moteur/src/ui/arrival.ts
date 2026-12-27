// The arrival, as simple as it can be: when, how far, how long, under the postmark of Valensole. The Way Out comes with lot 14.
import type { State } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Line } from '../../../commun/line.ts';
import { days } from '../../../commun/sun.ts';
import { clock, type Language } from './format.ts';

/** The postmark of a day. `id`: of its arc, one for each postmark in the page. `text`: along the arc, from traductions/. */
export function postmark(id: string, text: string, t: number, lang: Language): string {
  const date = new Intl.DateTimeFormat(lang, { timeZone: 'Europe/Paris', day: 'numeric', month: 'short', year: 'numeric' }).format(t), year = date.slice(-4);
  return `<svg class="postmark" viewBox="0 0 150 92" role="img" aria-label="${date}"><path d="M88 26q10-7 20 0t20 0t20 0M90 42q10-7 20 0t20 0t18 0M88 58q10-7 20 0t20 0t20 0" />
  <circle cx="46" cy="46" r="43" /><circle cx="46" cy="46" r="27" /><path id="${id}" class="arc" d="M14.5 46a31.5 31.5 0 0 1 63 0" />
  <text class="place"><textPath href="#${id}" startOffset="50%">${text}</textPath></text><text class="day" x="46" y="44">${date.slice(0, -4).replace(/,? $/, '')}</text><text class="year" x="46" y="58">${year}</text></svg>`;
}

export function createArrival(texts: Texts, lang: Language, line: Line): { panel: HTMLElement; show(state: State): void } {
  const panel = document.createElement('section');
  panel.className = 'sheet panel arrival';
  panel.innerHTML = '<div></div><h2></h2><p class="stub"></p>';
  const write = (selector: string, text: string) => { const node = panel.querySelector(selector)!; if (node.textContent !== text) node.textContent = text; };
  let stamped = NaN;
  return {
    panel,
    show({ flight, tookOffAt }) {
      const time = clock(flight.t, lang), count = days(tookOffAt ?? flight.t, flight.t);
      write('h2', t(texts, 'arrival.title', { time: time.replaceAll(' ', '\u00a0') }));
      write('.stub', t(texts, count > 1 ? 'arrival.days' : 'arrival.day', { km: Math.round(line.length / 1000), days: count }));
      if (stamped !== flight.t) { stamped = flight.t; panel.querySelector('div')!.innerHTML = postmark('postmark-arc', t(texts, 'arrival.place').toUpperCase(), flight.t, lang); }
    },
  };
}
