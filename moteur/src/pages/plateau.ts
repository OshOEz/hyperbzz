// The trial page of the free flight, ?page=plateau: at once, on a fine day, whatever the season, or under a sky of pages/ciels.ts. `&village=`: around a village of ours, from the ledge of its tower. It counts what each way of flying her was given.
import { t, type Texts } from '../../../commun/i18n.ts';
import { FrameTimes, JULY, julyNoon, type Director } from '../bench.ts';
import type { Weather } from '../../../commun/weather.ts';
import type { Around } from '../free/around.ts';
import { createFree } from '../free/free.ts';
import { SCHEMES } from '../free/settings.ts';
import { MAP } from './carte.ts';

/** `ahead`: metres to skip at the start, for the captures. `map`: she comes from the map of the villages, and goes back to it. */
export function createTrial(texts: Texts, around: Around, ahead: number, sky: { t: number; weather: Weather; night?: boolean } = { t: julyNoon(), weather: JULY }, map = false): Director {
  const free = createFree(texts, around, { ahead, home: false }), say = (key: string, values?: Record<string, string | number>) => t(texts, key, values);
  if (map) free.panel.querySelector('div')!.prepend(Object.assign(document.createElement('a'), { className: 'home', href: MAP, textContent: say('free.toMap') }));
  const counts = free.panel.appendChild(document.createElement('div')), measures = free.panel.appendChild(document.createElement('details')), line = (parent: HTMLElement) => parent.appendChild(document.createElement('p'));
  const rows = SCHEMES.map(() => line(counts)), frames = line(measures), heaviest = line(measures); // folded: they would hide where she goes
  counts.className = 'flown';
  measures.appendChild(document.createElement('summary')).textContent = say('free.measures'); // the browser puts it first
  document.body.dataset.view = 'vision';
  const times = new FrameTimes(), whole = (v: number) => Math.round(v).toLocaleString(document.documentElement.lang);
  let triangles = 0, drawCalls = 0, written = -Infinity;
  if (around.off) free.panel.hidden = false; else free.enter();

  return {
    next: seconds => free.next(seconds, { ...sky, air: sky.t + performance.now() })!, // what moves her wings and the water: the sun stands still
    drawn(scene, seconds, info) {
      free.drawn(scene, seconds);
      if (free.flying && seconds && seconds < 1) { // the flight alone, not the wait before it
        times.push(seconds * 1000);
        triangles = Math.max(triangles, info.triangles); drawCalls = Math.max(drawCalls, info.drawCalls);
      }
      if (performance.now() - written < 1000) return;
      written = performance.now();
      SCHEMES.forEach((one, i) => {
        const { seconds: s, touches } = free.flown[one];
        rows[i].textContent = say(touches === 1 ? 'free.flownOnce' : 'free.flown', { scheme: say(`free.scheme.${one}`), time: say('free.time', { minutes: Math.floor(s / 60), seconds: Math.floor(s % 60) }), count: touches });
      });
      frames.textContent = say('free.frames', { median: whole(times.quantile(0.5)), p95: whole(times.quantile(0.95)), longest: whole(times.longest), slow: times.slow });
      heaviest.textContent = say('free.heaviest', { triangles: whole(triangles), calls: whole(drawCalls) });
    },
  };
}
