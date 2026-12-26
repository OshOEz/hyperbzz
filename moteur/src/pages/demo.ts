// The demonstration: a day of flight in a minute and a half, against a recorded wind, then without wind, again and again.
import { t, type Texts } from '../../../commun/i18n.ts';
import { advance, wake, type Flight, type WeatherLookup } from '../../../commun/flight.ts';
import { pointAt, type Line } from '../../../commun/line.ts';
import { HOUR, sunTimes } from '../../../commun/sun.ts';
import { CALM, cellOf, groundSpeed, headwind, parseOpenMeteo, weatherAt } from '../../../commun/weather.ts';
import windyDays from '../../../serveur/scenarios/vent-de-face.json' with { type: 'json' };
import { keepAwake } from '../awake.ts';
import { LAST_KILOMETRES, type Director } from '../bench.ts';

const SPEED = 600; // times real time
// Choix de l'agent: the longest day, and a morning at kilometre 89, so that the headwind stops her three kilometres short of
// Valensole, where there is a landscape to see. The wind is the one of 18 December, at the same hours: it grows until noon.
const NOON = Date.UTC(2026, 5, 21, 12), RECORDED = Date.UTC(2026, 11, 18, 12), START = 89_000;
const DUSK = 1.5 * HOUR; // after sunset, before the other day starts (choix de l'agent)

/** The bee as she takes off at sunrise, and the weather of her day. */
export function demoDay(line: Line, windy: boolean): { flight: Flight; weather: WeatherLookup } {
  const { lon, lat } = pointAt(line, START), { sunrise } = sunTimes(lon, lat, NOON), series = parseOpenMeteo(windyDays, 'vent-de-face');
  const asleep: Flight = { phase: 'resting', s: START, t: sunrise, stage: 1, wokenAt: null, landing: 'sunset', energy: 100 };
  return {
    flight: (wake(line, asleep, sunrise) as { flight: Flight }).flight,
    weather: windy ? (_, at) => weatherAt(series, at - NOON + RECORDED) : () => CALM,
  };
}

const svg = <K extends keyof SVGElementTagNameMap>(tag: K, parent: Element, attributes: Record<string, string | number>) => {
  const element = parent.appendChild(document.createElementNS('http://www.w3.org/2000/svg', tag));
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
  return element;
};

/** The whole line seen from above, in kilometres, north at the top. */
function drawMap(texts: Texts, line: Line, parent: Element): (s: number) => void {
  const at = (s: number) => { const { x, y } = pointAt(line, s); return [x / 1000, -y / 1000]; };
  const path = `M${line.points.filter((_, i) => i % 10 === 0).concat(line.points.at(-1)!).map(p => at(p.s)).join('L')}`;
  const xs = line.points.map(p => p.x / 1000);
  const ys = line.points.map(p => -p.y / 1000);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const margin = 14;
  const map = svg('svg', parent, { viewBox: [left - margin, top - margin, Math.max(...xs) - left + 2 * margin, Math.max(...ys) - top + 2 * margin].join(' '), 'aria-hidden': 'true' });
  svg('path', map, { d: path, class: 'line' });
  const flown = svg('path', map, { d: path, class: 'flown', pathLength: line.length }), [ax, ay] = at(0), [bx, by] = at(line.length);
  svg('circle', map, { cx: ax, cy: ay, r: 2.5 }); svg('circle', map, { cx: bx, cy: by, r: 2.5 });
  svg('text', map, { x: ax + 6, y: ay + 2 }).textContent = t(texts, 'demo.from');
  svg('text', map, { x: bx + margin - 2, y: by - 6, 'text-anchor': 'end' }).textContent = t(texts, 'demo.to');
  const bee = svg('circle', map, { r: 4, class: 'bee' });
  return s => { const [x, y] = at(s); bee.setAttribute('cx', String(x)); bee.setAttribute('cy', String(y)); flown.setAttribute('stroke-dasharray', `0 ${START} ${s - START} ${line.length}`); };
}

export function createDemo(texts: Texts, line: Line): Director {
  const language = document.documentElement.lang;
  const whole = (v: number) => Math.round(v).toLocaleString(language);
  const clock = new Intl.DateTimeFormat(language, { timeZone: 'Europe/Paris', hour: '2-digit', minute: '2-digit' });
  const page = document.body.appendChild(document.createElement('section'));
  const panel = document.createElement('div');
  const add = <K extends keyof HTMLElementTagNameMap>(tag: K, parent: HTMLElement = panel) => parent.appendChild(document.createElement(tag));
  page.id = 'demo';
  const moveOnMap = drawMap(texts, line, page);
  page.append(panel);
  add('h1').textContent = t(texts, 'demo.title');
  const state = add('p');
  const hour = add('strong');
  const facts = add('ul');
  const [km, speed, wind] = [0, 1, 2].map(() => add('li', facts));
  const note = add('p');
  const said = add('span', note);
  const source = add('a', note);
  const other = add('button');
  state.setAttribute('role', 'status');
  source.href = 'https://open-meteo.com/';
  source.target = '_blank';
  source.rel = 'noopener';
  source.textContent = t(texts, 'weather.source');

  let windy: boolean, day: ReturnType<typeof demoDay>, began: number, elapsed: number;
  const start = (withWind: boolean) => {
    windy = withWind; day = demoDay(line, windy); began = day.flight.t; elapsed = 0;
    said.textContent = t(texts, windy ? 'demo.windyDay' : 'demo.calmDay'); source.hidden = !windy;
    other.textContent = t(texts, windy ? 'demo.seeCalm' : 'demo.seeWindy');
    show(START, began);
  };
  other.onclick = () => start(!windy);

  const show = (s: number, now: number) => {
    const { flight, weather } = day, { lon, lat, heading } = pointAt(line, s), w = weather(cellOf(lon, lat), now), flying = flight.phase === 'flying';
    const against = headwind(w, heading), left = whole((line.length - s) / 1000);
    const news = t(texts, flying ? 'demo.flying' : flight.phase === 'arrived' ? 'demo.arrived' : 'demo.landed', flight.phase === 'resting' ? { km: left } : {});
    if (state.textContent !== news) state.textContent = news; // a screen reader says it once
    hour.textContent = clock.format(now);
    km.textContent = t(texts, 'demo.km', { km: whole(s / 1000), total: whole(line.length / 1000) });
    speed.textContent = t(texts, 'demo.speed', { speed: whole(flying ? groundSpeed(w, heading) : 0) });
    wind.textContent = windy ? t(texts, against > 0 ? 'demo.against' : 'demo.behind', { speed: whole(w.windSpeed), part: whole(Math.abs(against)) }) : t(texts, 'demo.noWind');
    page.className = s < line.length - LAST_KILOMETRES ? 'far' : 'near';
    moveOnMap(s);
    return w;
  };
  start(true);
  keepAwake(); // a phone locks before the end of the day

  return {
    next(seconds) {
      elapsed += Math.min(seconds, 1) * 1000; // a page that slept goes on where it was
      let now = began + elapsed * SPEED;
      const { lon, lat } = pointAt(line, day.flight.s);
      if (now > sunTimes(lon, lat, NOON).sunset + DUSK) { start(!windy); now = began; } // the other day, by itself
      day.flight = advance(line, day.flight, now, day.weather).flight;
      // `advance` flies whole minutes, a tenth of a second here: the rest of the minute at the speed of its start.
      const { s: from, t: since, phase } = day.flight, p = pointAt(line, from);
      const s = phase === 'flying' ? Math.min(line.length, from + groundSpeed(day.weather(cellOf(p.lon, p.lat), since), p.heading) / 3600 * (now - since)) : from;
      // Behind the map the scene waits at the first kilometre it can draw, so that its tiles are there when she comes.
      return { s: Math.max(s, line.length - LAST_KILOMETRES), t: now, weather: show(s, now), air: began + elapsed };
    },
  };
}
