// The flight bulletin, open at the inn as long as she can leave: where she rests, her gauge as it climbs, how far it goes, the wind to come.
import type { State } from '../../../commun/api.ts';
import { GAUGE, REST_PER_HOUR } from '../../../commun/dosage.ts';
import { energyAt } from '../../../commun/flight.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import { DAY, HOUR } from '../../../commun/sun.ts';
import { atLeast, clock, type Language } from './format.ts';
import { giftOf, isInReach } from './halts.ts';
import { createMeter, writeText } from './nectar.ts';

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

/** What the inn says, one sentence each. `coffee` is '' when there is none or when the gauge has no room for it, `reach` when the page does not know: she has landed without the server. */
export function innWords(texts: Texts, { now, halt, stops, coffee, flight }: State): { where: string; gauge: string; coffee: string; reach: string } {
  const say = (key: string, values?: Record<string, string | number>) => t(texts, `bulletin.${key}`, values);
  const energy = energyAt(flight, now), gift = giftOf(energy, coffee), near = stops.filter(stop => isInReach(stop, now));
  return {
    where: halt ? say('inn', { name: halt.name }) : say('camp'),
    gauge: energy < GAUGE ? say('gauge', { energy: Math.floor(energy), time: atLeast((GAUGE - energy) / REST_PER_HOUR * HOUR) }) : say('full', { energy }),
    coffee: gift ? say('coffee', { points: gift }) : '',
    reach: !stops.length ? '' : near.length > 1 ? say('reachMany', { count: near.length, name: near.at(-1)!.name }) : near.length ? say('reachOne', { name: near[0].name })
      : say('reachNone', { name: stops[0].name.replaceAll('-', '-\u2060'), time: atLeast(stops[0].readyAt! - now) }), // the word joiner: no line ends in her name. Two villages are never further apart than a full gauge
  };
}

const COLUMN = 7, AXIS = 46, TALLEST = 28; // in the drawing, which is as wide as 48 hours
/** Hour by hour: up it pushes, down it brakes, grey where it is night. */
export function drawWind(texts: Texts, { wind48, sunrise, sunset }: State): string {
  const strongest = (way: 1 | -1) => Math.max(0, ...wind48.map(({ along }) => along * way)), scale = TALLEST / Math.max(10, strongest(1), strongest(-1)), bottom = AXIS + TALLEST;
  const legend = (key: string, way: 1 | -1) => { const speed = Math.round(strongest(way)); return speed ? t(texts, key, { speed }) : t(texts, `${key}Never`); };
  const night = (at: number) => ![0, 1, 2].some(day => at >= sunrise + day * DAY && at <= sunset + day * DAY); // tomorrow's sun is a minute or two off
  const columns = wind48.map(({ t: at, along }, i) => {
    const x = i * COLUMN, side = sideOf(along), height = Math.max(1.5, Math.abs(along) * scale), hour = clock(at, 'en').slice(0, 2);
    return `${night(at + HOUR / 2) ? `<rect class="night" x="${x}" y="${AXIS - TALLEST}" width="${COLUMN}" height="${2 * TALLEST}" />` : ''}
      ${side === 'none' ? '' : `<rect class="${side}" x="${x + 1}" y="${side === 'push' ? AXIS - height : AXIS}" width="${COLUMN - 2}" height="${height}" />`}
      ${Number(hour) % 6 ? '' : `<path d="M${x} ${bottom}v4" /><text x="${Math.min(Math.max(x, 13), 48 * COLUMN - 13)}" y="${bottom + 15}" text-anchor="middle">${t(texts, 'bulletin.hour', { hour: Number(hour) })}</text>`}`;
  });
  return `${columns.join('')}<path d="M0 ${AXIS}H${48 * COLUMN}" /><text class="side" y="12">${legend('bulletin.push', 1)}</text><text class="side" y="${bottom + 32}">${legend('bulletin.brake', -1)}</text>`;
}

/** `openPassport`: shows the passport of the hive again. `name`: of the bee, as on her portrait. */
export function createBulletin(texts: Texts, lang: Language, openPassport: () => void): { panel: HTMLElement; show(state: State, name: string): void } {
  const panel = document.createElement('section'), say = (key: string, values?: Record<string, string | number>) => t(texts, `bulletin.${key}`, values);
  panel.className = 'sheet panel bulletin';
  panel.innerHTML = '<h2></h2><button class="plain"></button><p class="where"></p><p class="points"></p><p class="reach"></p><p class="coffee"></p><h3></h3><svg class="wind" role="img"></svg>';
  const [title, hive, where, gauge, reach, coffee, wind, strip] = [...panel.children] as HTMLElement[], write = (node: Element, text: string) => { if (node.textContent !== text) node.textContent = text; };
  title.textContent = say('title'); wind.textContent = say('wind');
  hive.onclick = openPassport;
  const meter = createMeter(t(texts, 'nectar.name')), said = t(texts, 'nectar.said');
  reach.before(meter.box); // then what the nectar is worth, seen without scrolling: the wind may wait
  let drawn: State['wind48'] | null = null;
  return {
    panel,
    show(state, name) {
      const { pseudo, wind48 } = state, words = innWords(texts, state), hour = (at: number) => clock(at, lang).replaceAll(' ', '\u00a0');
      write(hive, say('hive', { name, pseudo }));
      writeText(where, words.where); writeText(gauge, words.gauge, said); writeText(coffee, words.coffee, said); writeText(reach, words.reach);
      meter.show(Math.floor(energyAt(state.flight, state.now)));
      if (drawn === wind48) return;
      drawn = wind48;
      strip.setAttribute('viewBox', wind48.length ? `0 0 ${48 * COLUMN} ${AXIS + TALLEST + 36}` : '0 0 336 20');
      if (wind48.length) strip.innerHTML = drawWind(texts, state); else { strip.innerHTML = '<text y="14"></text>'; strip.firstElementChild!.textContent = say('noWind'); }
      strip.setAttribute('aria-label', wind48.length ? windRuns(wind48).map(({ side, from, to }) => say(`run.${side}`, { from: hour(from), to: hour(to) })).join(', ') : say('noWind'));
    },
  };
}
