// The arrival, as simple as it can be: when, how far, how long, under the postmark of Valensole. The Way Out comes with lot 14.
import type { State } from '../../../commun/api.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Line } from '../../../commun/line.ts';
import { days } from '../../../commun/sun.ts';
import { clock, type Language } from './format.ts';

const POSTMARK = `<svg class="postmark" viewBox="0 0 150 92" role="img"><path d="M88 26q10-7 20 0t20 0t20 0M90 42q10-7 20 0t20 0t18 0M88 58q10-7 20 0t20 0t20 0" />
  <circle cx="46" cy="46" r="43" /><circle cx="46" cy="46" r="27" /><path id="postmark-arc" class="arc" d="M14.5 46a31.5 31.5 0 0 1 63 0" />
  <text class="place"><textPath href="#postmark-arc" startOffset="50%"></textPath></text><text class="day" x="46" y="44"></text><text class="year" x="46" y="58"></text></svg>`;

export function createArrival(texts: Texts, lang: Language, line: Line): { panel: HTMLElement; show(state: State): void } {
  const panel = document.createElement('section'), day = new Intl.DateTimeFormat(lang, { timeZone: 'Europe/Paris', day: 'numeric', month: 'short', year: 'numeric' });
  panel.className = 'sheet panel arrival';
  panel.innerHTML = `${POSTMARK}<h2></h2><p class="stub"></p>`;
  const write = (selector: string, text: string) => { const node = panel.querySelector(selector)!; if (node.textContent !== text) node.textContent = text; };
  write('textPath', t(texts, 'arrival.place').toUpperCase());
  return {
    panel,
    show({ flight, tookOffAt }) {
      const time = clock(flight.t, lang), count = days(tookOffAt ?? flight.t, flight.t);
      write('h2', t(texts, 'arrival.title', { time: time.replaceAll(' ', '\u00a0') }));
      write('.stub', t(texts, count > 1 ? 'arrival.days' : 'arrival.day', { km: Math.round(line.length / 1000), days: count }));
      const date = day.format(flight.t), year = date.slice(-4);
      write('.day', date.slice(0, -4).replace(/,? $/, '')); write('.year', year);
      panel.querySelector('svg')!.setAttribute('aria-label', date);
    },
  };
}
