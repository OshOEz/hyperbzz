// The page of the skies: one place under ten weathers, chosen by buttons. A trial page: its weathers are made up.
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Line } from '../../../commun/line.ts';
import { CALM, type Weather } from '../../../commun/weather.ts';
import type { Director } from '../bench.ts';

const PLACE = 5200; // metres into the last six kilometres: lavender under her, and the village ahead (choix de l'agent)

/** The weather of each sky and its instant, in milliseconds since 1970: a name in traductions/ for each, « skies.<name> ». Choix de l'agent. */
const sky = (month: number, day: number, hour: number, weather: Partial<Weather>) => ({ t: Date.UTC(2026, month - 1, day, hour), weather: { ...CALM, ...weather } });
export const SKIES: Record<string, { t: number; weather: Weather }> = {
  soleil: sky(6, 21, 9, { cloudCover: 5, windSpeed: 8, windFrom: 200, gusts: 12, code: 0 }),
  nuages: sky(6, 21, 9, { cloudCover: 50, windSpeed: 15, windFrom: 200, gusts: 25, code: 2 }),
  couvert: sky(5, 20, 9, { temperature: 14, cloudCover: 100, windSpeed: 12, windFrom: 200, gusts: 22, code: 3 }),
  pluie: sky(5, 20, 9, { temperature: 12, precipitation: 4, cloudCover: 100, windSpeed: 22, windFrom: 200, gusts: 40, code: 63 }),
  orage: sky(8, 20, 16, { temperature: 22, precipitation: 9, cloudCover: 100, windSpeed: 35, windFrom: 230, gusts: 75, code: 95 }),
  brouillard: sky(10, 25, 8, { temperature: 6, cloudCover: 100, windSpeed: 3, gusts: 5, code: 45 }),
  neige: sky(1, 15, 11, { temperature: -1, precipitation: 1.4, snowfall: 1, snowDepth: 4, cloudCover: 100, windSpeed: 12, windFrom: 340, gusts: 20, code: 73 }),
  'neige-au-sol': sky(1, 16, 11, { temperature: -3, snowDepth: 15, cloudCover: 10, windSpeed: 5, windFrom: 340, gusts: 8, code: 0 }),
  mistral: sky(10, 22, 10, { temperature: 9, cloudCover: 15, windSpeed: 55, windFrom: 340, gusts: 90, code: 1 }),
  nuit: sky(12, 21, 19, { temperature: 2, cloudCover: 15, windSpeed: 5, windFrom: 340, gusts: 8, code: 0 }),
};

/** She flies on the spot, in air that moves. `from`: metres into the last six kilometres, null for the usual place. */
export function createSkies(texts: Texts, line: Line, from: string | null): Director {
  const page = document.createElement('section'), title = page.appendChild(document.createElement('h1'));
  let { t: at, weather } = SKIES.soleil, cut = true;
  page.id = 'skies'; title.className = 'unseen';
  title.textContent = t(texts, 'skies.title');
  const buttons = Object.entries(SKIES).map(([name, chosen]) => {
    const button = page.appendChild(document.createElement('button'));
    button.type = 'button'; button.textContent = t(texts, `skies.${name}`);
    button.setAttribute('aria-pressed', String(chosen.weather === weather));
    button.onclick = () => {
      ({ t: at, weather } = chosen); cut = true; // another day: nothing glides from one to the other
      for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
    };
    return button;
  });
  document.body.append(page);
  const s = line.length - 6000 + Number(from ?? PLACE);
  return {
    next(seconds) {
      at += Math.min(seconds, 1) * 1000;
      const moment = { s, t: at, weather, speed: 0, cut };
      cut = false;
      return moment;
    },
  };
}
