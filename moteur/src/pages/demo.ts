// The demonstration: a day of flight in less than a minute, against a recorded wind, then without wind, again and again.
import { t, type Texts } from '../../../commun/i18n.ts';
import { advance, forecast, wake, type Flight, type WeatherLookup } from '../../../commun/flight.ts';
import { pointAt, type Line, type Place } from '../../../commun/line.ts';
import { DAY, HOUR, MINUTE, sunTimes } from '../../../commun/sun.ts';
import { CALM, cellOf, groundSpeed, parseOpenMeteo, weatherAt } from '../../../commun/weather.ts';
import windyDays from '../../../serveur/scenarios/vent-de-face.json' with { type: 'json' };
import { keepAwake } from '../awake.ts';
import { LAST_KILOMETRES, type Director } from '../bench.ts';
import { liveS, type Reading } from '../live.ts';
import type { View } from '../scene/scene.ts';
import { createButtons } from '../ui/buttons.ts';
import { createCredits } from '../ui/credits.ts';
import { createDeck } from '../ui/deck.ts';
import { clock, type Language } from '../ui/format.ts';

// Times real time (choix de l'agent, for the durations that demo.test.ts checks).
const MAP_SPEED = 4800; // outside the last kilometres, where there is only the line seen from above
const LANDSCAPE_SPEED = 30; // while she flies over the landscape
const REST_SPEED = 2400; // once she has landed or arrived, until dusk
// Choix de l'agent: the longest day, and a morning at kilometre 89.2, so that the headwind stops her a good
// kilometre short of Valensole, where there is a landscape to see. The wind is the one of 18 December, at the same hours: it grows until noon.
const NOON = Date.UTC(2026, 5, 21, 12), RECORDED = Date.UTC(2026, 11, 18, 12), START = 89_200;
const DUSK = 1.5 * HOUR; // after sunset, before the other day starts (choix de l'agent)

/** A stretch of the day, in milliseconds since 1970, and how many times faster than real it is shown. */
type Part = { from: number; to: number; speed: number };

/** The bee as she takes off at sunrise, the weather of her day, and its three parts: the map, the landscape, the rest until dusk. */
export function demoDay(line: Line, windy: boolean): { flight: Flight; weather: WeatherLookup; parts: Part[] } {
  const { lon, lat } = pointAt(line, START), { sunrise } = sunTimes(lon, lat, NOON), series = parseOpenMeteo(windyDays, 'vent-de-face');
  const asleep: Flight = { phase: 'resting', s: START, t: sunrise, stage: 1, wokenAt: null, landing: 'sunset', energy: 100 };
  const { flight } = wake(line, asleep, sunrise) as { flight: Flight };
  const weather: WeatherLookup = windy ? (_, at) => weatherAt(series, at - NOON + RECORDED) : () => CALM;

  // Minute by minute until she is over the landscape, then back to the place where it begins.
  const gate = line.length - LAST_KILOMETRES;
  let before = flight, after = flight;
  while (after.s < gate) {
    if (after.phase !== 'flying') throw new Error(`the day ends at ${after.s} m, before the landscape`);
    before = after;
    after = advance(line, before, before.t + MINUTE, weather).flight;
  }
  const entry = Math.ceil(before.t + (gate - before.s) / (after.s - before.s) * (after.t - before.t));
  const { t: rest, s } = advance(line, flight, sunrise + DAY, weather).events.at(-1)!, place = pointAt(line, s);
  return {
    flight, weather,
    parts: [
      { from: sunrise, to: entry, speed: MAP_SPEED },
      { from: entry, to: rest, speed: LANDSCAPE_SPEED },
      { from: rest, to: sunTimes(place.lon, place.lat, NOON).sunset + DUSK, speed: REST_SPEED },
    ],
  };
}

/** The instant of the day after `elapsed` milliseconds of demonstration, and its speed. Null when the day is over. */
export function clockAt(parts: Part[], elapsed: number): { now: number; speed: number } | null {
  for (const { from, to, speed } of parts) {
    const lasts = (to - from) / speed;
    if (elapsed < lasts) return { now: from + elapsed * speed, speed };
    elapsed -= lasts;
  }
  return null;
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

/** The flight deck and the buttons of the game, fed by the journey of the day. Under the band, a strip of its own: the hour, the speed of the clock, the other day. */
export function createDemo(texts: Texts, line: Line, places: Place[]): Director & { view(): View } {
  const language = document.documentElement.lang as Language;
  const whole = (v: number) => Math.round(v).toLocaleString(language);
  const deck = createDeck(texts, language, line, places), buttons = createButtons(texts, createCredits(texts));
  const page = document.createElement('section'), strip = document.createElement('div');
  const add = <K extends keyof HTMLElementTagNameMap>(tag: K, parent: HTMLElement = strip) => parent.appendChild(document.createElement(tag));
  page.id = 'demo';
  deck.band.after(page);
  const moveOnMap = drawMap(texts, line, page); // seen in vision mode, where there is no landscape yet
  page.append(strip);
  const title = add('h1'), state = add('p'), hour = add('time'), pace = add('span'), other = add('button'), said = add('p');
  title.textContent = t(texts, 'demo.title');
  state.setAttribute('role', 'status');
  title.className = state.className = 'unseen'; // the deck says it already

  let windy: boolean, day: ReturnType<typeof demoDay>, elapsed: number, ahead: ReturnType<typeof forecast>;
  /** The recorded wind ends with the day: past it, `forecast` counts on calm air. */
  const lookAhead = () => { ahead = forecast(line, day.flight, day.weather, day.parts[2].to); };
  const start = (withWind: boolean) => {
    windy = withWind; day = demoDay(line, windy); elapsed = 0;
    lookAhead();
    said.textContent = t(texts, windy ? 'demo.windyDay' : 'demo.calmDay');
    other.textContent = t(texts, windy ? 'demo.seeCalm' : 'demo.seeWindy');
    show(day.flight.t);
  };
  other.onclick = () => start(!windy);

  const show = (now: number) => {
    const { flight } = day, { lon, lat, heading } = pointAt(line, flight.s), weather = day.weather(cellOf(lon, lat), flight.phase === 'flying' ? flight.t : now);
    const reading: Reading = { serverNow: now, receivedAt: now, flight, speed: flight.phase === 'flying' ? groundSpeed(weather, heading) : 0, landsAt: ahead.landsAt };
    const s = liveS(reading, now, line);
    deck.show(reading, { weather, stagesLeft: ahead.stagesLeft }, now);
    const news = t(texts, flight.phase === 'flying' ? 'demo.flying' : flight.phase === 'arrived' ? 'demo.arrived' : 'demo.landed', flight.phase === 'resting' ? { km: whole((line.length - s) / 1000) } : {});
    if (state.textContent !== news) state.textContent = news; // a screen reader says it once
    hour.textContent = clock(now, language);
    hour.dateTime = clock(now, 'en');
    page.className = s < line.length - LAST_KILOMETRES ? 'far' : 'near';
    moveOnMap(s);
    return { s, weather, speed: reading.speed };
  };
  start(true);
  keepAwake(); // a phone locks before the end of the day

  return {
    view: () => buttons.view,
    next(seconds) {
      elapsed += Math.min(seconds, 1) * 1000; // a page that slept goes on where it was
      let instant = clockAt(day.parts, elapsed);
      if (!instant) { start(!windy); instant = clockAt(day.parts, 0)!; } // the other day, by itself
      const { now, speed: factor } = instant, [{ from: began }, { from: entry }] = day.parts, { phase } = day.flight;
      pace.textContent = t(texts, 'demo.pace', { factor: whole(factor) });
      day.flight = advance(line, day.flight, now, day.weather).flight;
      if (day.flight.phase !== phase) lookAhead();
      // Behind the map the scene waits at the first kilometre it can draw, so that its tiles are there when she comes.
      // The air of the picture follows the time of the picture, and the wind it had when she came: hours pass in a second, and the
      // clouds would swing with each turn of the wind (choix de l'agent). The deck gives the real one.
      const { s, weather, speed } = show(now), { lon, lat } = pointAt(line, s), { windSpeed, windFrom } = day.weather(cellOf(lon, lat), entry);
      return { s: Math.max(s, line.length - LAST_KILOMETRES), t: now, weather: { ...weather, windSpeed, windFrom }, air: began + elapsed, speed };
    },
  };
}
