// The flight deck: six values read without touching, drawn as a travel map (rules, sections 6.1 and 6.7).
import { PER_KM, REST_PER_HOUR } from '../../../commun/dosage.ts';
import { energyAt } from '../../../commun/flight.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { communeAt, pointAt, type Line, type Place } from '../../../commun/line.ts';
import type { Weather } from '../../../commun/weather.ts';
import { liveS, serverTime, type Reading } from '../live.ts';
import { createSheet } from './credits.ts';
import { clock, coordinates, duration, over, skyOf, speedSum, windSide, type Language } from './format.ts';
import { BIG_SIGN, HIVE_PATHS, createComb, writeText } from './nectar.ts';

// The drawings. No word here: they all come from traductions/.
const ROSE = `<svg class="rose" viewBox="-56 -56 112 112" aria-hidden="true">
  <circle r="54.5" class="sheet-of" /><circle r="40" class="ticks" />
  <g class="card"><path class="lavender" d="M0 0L17-17L8-2ZM0 0L17 17L2 8ZM0 0L-17 17L-8 2ZM0 0L-17-17L-2-8Z" /><path class="sheet-of" d="M0-29L5-5L29 0L5 5L0 29L-5 5L-29 0L-5-5Z" />
    <path class="ink" d="M0-29V0L5-5ZM29 0H0L5 5ZM0 29V0L-5 5ZM-29 0H0L-5-5Z" /><text>N</text><text>E</text><text>S</text><text>W</text></g>
  <path class="wind" d="M0-38L12-17H4.5V38L0 33L-4.5 38V-17H-12Z" /></svg>`;
export const MARKER = '<svg class="marker" viewBox="0 0 78 74" aria-hidden="true"><path d="M5 73V30C5 12 20 2 39 2S73 12 73 30V73Z" /><path class="cap-of" d="M5 31V30C5 12 20 2 39 2S73 12 73 30V31Z" /><text x="39" y="25" /><text class="big" x="39" y="62" /></svg>';
const CLOUD = '<path class="white" d="M8 18a5 5 0 0 1 0-10a7 7 0 0 1 13-1a5.500 5.500 0 0 1 1 11Z" />', DISC = (x: number, y: number, r: number) => `<circle class="honey" cx="${x}" cy="${y}" r="${r}" />`;
const SKIES: Record<ReturnType<typeof skyOf>, string> = (() => {
  const rain = `${CLOUD}<path d="M10 22l-2 5M16 22l-2 5M22 22l-2 5" />`, snow = `${CLOUD}<path d="M9 23v4M7 25h4M20 23v4M18 25h4" />`, veiled = `${DISC(20, 9, 6)}${CLOUD}`;
  return {
    clear: DISC(15, 15, 8), fair: veiled, cloudy: veiled, overcast: CLOUD, fog: `${CLOUD}<path d="M6 22H24M9 26H21" />`,
    drizzle: rain, rain, showers: rain, snow, snowShowers: snow, storm: `${CLOUD}<path class="honey" d="M16 19L11 25H15L13 29L20 23H16L18 19Z" />`,
  };
})();
const VILLAGE = `<g class="hive" transform="translate(1.8 1.8) scale(1.1)">${HIVE_PATHS}</g>`; // she lands at one
const icon = (name: string, drawing = '') => `<svg class="icon ${name}" viewBox="0 0 30 30" aria-hidden="true">${drawing}</svg>`;
const value = (name: string, inside: string) => `<button type="button" class="value ${name}" data-why="${name}">${inside}</button>`;

/** `weather`: where she is. `halt`: the name of the village where she rests or where she flies to, null when there is none. `windUnknown`: nobody knows the wind, and nothing is made up of it. */
export type Outlook = { weather: Weather; halt: string | null; windUnknown?: boolean };

/** What the deck writes of the commune she is over, counted from the edge where she enters it. The map has the same title. */
export function placeWords(texts: Texts, lang: Language, places: Place[], s: number): Record<'over' | 'commune' | 'department', string> {
  const { name, department } = communeAt(places, s), above = over(name!, lang);
  return { over: t(texts, above.key), commune: above.name, department: t(texts, 'deck.department', { name: t(texts, `department.${department}`) }) };
}

/** Her gauge at this very instant. */
const gaugeOf = (reading: Reading, line: Line, localNow: number): number => energyAt(reading.flight, serverTime(reading, localNow), liveS(reading, localNow, line));

/** What the deck writes of her journey: her speed, taken apart, what is left in kilometres, her halt, the sun, and her gauge. */
export function journeyWords(texts: Texts, lang: Language, line: Line, reading: Reading, halt: string | null, localNow: number): Record<'sum' | 'total' | 'left' | 'halt' | 'sun' | 'energy', string> {
  const { flight, speed, landsAt } = reading, flying = flight.phase === 'flying', there = flight.phase === 'arrived', { base, wind, total } = speedSum(speed);
  const say = (key: string, values?: Record<string, string | number>) => t(texts, key, values), unbroken = (time: string) => time.replaceAll(' ', '\u00a0');
  return {
    sum: flying && speed ? say('deck.sum', { base, sign: wind < 0 ? '−' : '+', wind: Math.abs(wind) }) : '',
    total: say('deck.speed', { speed: flying ? total : 0 }),
    left: (Math.round((line.length - liveS(reading, localNow, line)) / 1000) || 0).toLocaleString(lang),
    halt: there ? say('deck.there') : halt !== null ? say(flying ? 'deck.bound' : 'deck.inn', { name: halt }) : flying ? '' : say('deck.camp'),
    sun: there ? say('deck.arrived', { time: unbroken(clock(flight.t, lang)) }) : flying ? say(flight.destination === line.length ? 'deck.arrives' : 'deck.lands', { time: unbroken(duration(landsAt - serverTime(reading, localNow))) }) : say('deck.rests'),
    energy: say('nectar.count', { count: Math.floor(gaugeOf(reading, line, localNow)) }), // never a point she has not
  };
}

/** Fed by the demonstration in lot 7, by the server in lot 9. `band` is the top of the deck: a page may put its own strip under it. `sheet`: what a value means, to close when the deck goes. `road`: read at each picture, another bee flies another one. */
export function createDeck(texts: Texts, lang: Language, road: { line: Line; places: Place[] }): { band: HTMLElement; sheet: { close(): void }; show(reading: Reading, outlook: Outlook, localNow: number): void } {
  const whole = (v: number) => (Math.round(v) || 0).toLocaleString(lang), say = (key: string, values?: Record<string, string | number>) => t(texts, key, values);
  const said = say('nectar.said'), band = document.createElement('header'), sheet = document.createElement('section');
  band.className = 'band'; sheet.className = 'sheet'; sheet.setAttribute('aria-label', say('deck.label'));
  band.innerHTML = `${value('place', '<span class="over"></span><b class="commune"></b> <span class="department"></span>')}${value('speed', '<span class="sum"></span> <b class="total"></b><span class="cap"></span>')}${ROSE}`;
  sheet.innerHTML = `${value('rest', `${MARKER}<span><b class="left"></b> <span class="halt"></span></span>`)}
    ${value('sky', `${icon('sky-icon')}<b class="sky-now"></b>`)}${value('sun', `${icon('sun-icon', VILLAGE)}<b class="sun-now"></b>`)}
    ${value('energy', '<span><b class="energy-name"></b><b class="energy-now"></b></span>')}<p class="margin west"><span></span></p><p class="margin east"><span></span></p>`;
  document.body.append(band, sheet);
  const comb = createComb();
  sheet.querySelector('.energy')!.append(comb.node);
  const find = <T extends Element>(selector: string) => (band.querySelector<T>(selector) ?? sheet.querySelector<T>(selector))!;
  const write = (selector: string) => { const node = find(selector); return (text: string) => writeText(node, text, said); };
  const draw = (selector: string, name: string) => { const node = find(selector); return (drawn: string) => { if (node.getAttribute(name) !== drawn) node.setAttribute(name, drawn); }; };

  const why = createSheet(texts), reason = why.body.appendChild(document.createElement('p'));
  for (const button of [...band.querySelectorAll<HTMLElement>('.value'), ...sheet.querySelectorAll<HTMLElement>('.value')]) button.onclick = () => { writeText(reason, say(`why.${button.dataset.why}`, { perKm: PER_KM, perHour: REST_PER_HOUR }), said); why.open(); };
  write('.marker text')(say('deck.marker')); write('.energy-name')(say('nectar.name'));

  const points = [...band.querySelectorAll('.card text')];
  ['deck.north', 'deck.east', 'deck.south', 'deck.west'].forEach((key, i) => { points[i].textContent = say(key); });
  const [setOver, setCommune, setDepartment, setSum, setTotal, setWind, setMarker, setLeft, setHalt, setSky, setSun, setWest, setEast] =
    ['.over', '.commune', '.department', '.sum', '.total', '.cap', '.marker .big', '.left', '.halt', '.sky-now', '.sun-now', '.west span', '.east span'].map(write);
  const energyNow = find('.energy-now'), turnCard = draw('.card', 'transform'), turnWind = draw('.wind', 'transform'), hideWind = draw('.wind', 'visibility');
  let icons = '', turned = NaN;

  return {
    band, sheet: why,
    show(reading, { weather, halt, windUnknown = false }, localNow) {
      const { line, places } = road, s = liveS(reading, localNow, line), { lon, lat, heading } = pointAt(line, s);
      const where = placeWords(texts, lang, places, s), words = journeyWords(texts, lang, line, reading, halt, localNow);
      setOver(where.over); setCommune(where.commune); setDepartment(where.department);
      band.dataset.name = where.commune.length > 17 ? 'long' : 'short'; // a long one takes two lines, and at the inn a small phone has no room for them
      setWest(say('deck.latitude', { at: coordinates(lat) })); setEast(say('deck.longitude', { at: coordinates(lon) }));

      const side = windSide(weather, heading);
      setSum(words.sum); setTotal(words.total);
      setWind(windUnknown ? say('deck.wind.unknown') : side === 'none' ? say('deck.wind.none') : say(`deck.wind.${side}`, { speed: whole(weather.windSpeed) }));
      // The top of the rose is ahead of her, not north (E11, section 4): the card turns, and its letters stay upright.
      const degrees = Math.round(heading);
      if (degrees !== turned) {
        turned = degrees; turnCard(`rotate(${-degrees})`);
        points.forEach((point, i) => { point.setAttribute('transform', `rotate(${i * 90}) translate(0 -47.5) rotate(${degrees - i * 90})`); });
      }
      turnWind(`rotate(${Math.round(weather.windFrom + 180 - heading)})`); hideWind(windUnknown || side === 'none' ? 'hidden' : 'visible');

      setMarker(words.left); setLeft(say('deck.left', { km: words.left })); setHalt(words.halt);

      const sky = skyOf(weather.code);
      if (icons !== sky) { icons = sky; find('.sky-icon').innerHTML = SKIES[sky]; }
      setSky(say('deck.sky', { degrees: whole(weather.temperature), sky: say(`sky.${sky}`) }));
      setSun(words.sun);
      writeText(energyNow, words.energy, '', BIG_SIGN); comb.show(Math.floor(gaugeOf(reading, line, localNow)));
    },
  };
}
