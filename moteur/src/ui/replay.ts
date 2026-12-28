// An instant of the journey, drawn again: thirty seconds from what she noted there, until the player comes back to the present.
import { t, type Texts } from '../../../commun/i18n.ts';
import { isDay, type Sample } from '../../../commun/flight.ts';
import type { Line, Village } from '../../../commun/line.ts';
import type { Sites } from '../../../commun/kinds.ts';
import { villageAt } from '../../../commun/villages.ts';
import { haltOf } from '../scene/station.ts';
import type { Moment } from '../scene/scene.ts';

/** Replays a sample. `landed`: her flight ended there. `words`: what the player touched. */
export type Show = (sample: Sample, landed: boolean, words: string) => void;

const LONG = 30; // seconds
const PATIENCE = 30; // seconds before it starts on a landscape that is not all there (choix de l'agent)

/** The picture `seconds` after a sample: she goes on at the speed she had, as `liveS` does. At the end she hovers, in air that still moves (choix de l'agent). */
export function replayAt(line: Line, { t, s, speed, weather }: Sample, landed: boolean, seconds: number): Moment {
  const air = t + seconds * 1000, flown = Math.min(seconds, LONG);
  if (landed) return { s, t: air, weather, rest: s >= line.length ? 'arrived' : isDay(line, s, t) ? 'coffee' : 'sleep' };
  return { s: Math.min(line.length, s + speed / 3600 * flown * 1000), t: t + flown * 1000, air, weather, speed: seconds < LONG ? speed : 0 };
}

export type Replay = {
  bar: HTMLElement; readonly on: boolean; play: Show; stop(): void;
  /** The picture to draw, null when it is the present's turn. `seconds` since the last one. */
  next(seconds: number): Moment | null;
  /** True once, for the first picture of the present after a replay. */
  back(): boolean;
  /** After each picture: the tiles it still waited for. */
  drawn(pending: number): void;
};
/** style.css reads `data-replay` on the body, and leaves only the picture and this bar. `road`: read at each use, another bee flies another one. */
export function createReplay(texts: Texts, road: { line: Line; villages: Village[] }, sites: Sites): Replay {
  const bar = document.createElement('section'), add = <K extends 'p' | 'button'>(tag: K) => bar.appendChild(document.createElement(tag));
  const told = add('p'), leave = add('button'), status = add('p');
  let shown: { sample: Sample; landed: boolean } | null = null, seconds = 0, waited = 0, ready = false, cut = false;
  bar.id = 'replay'; bar.hidden = true;
  status.setAttribute('role', 'status');
  leave.textContent = t(texts, 'replay.back');
  const stop = () => {
    if (!shown) return;
    shown = null; cut = true; bar.hidden = true;
    delete document.body.dataset.replay;
    document.querySelector<HTMLElement>('#logbook:not([hidden]), #vision')?.focus(); // the button that had it is gone; the logbook has none over the landscape
  };
  leave.onclick = stop;
  return {
    bar, stop,
    get on() { return !!shown; },
    play(sample, landed, words) {
      shown = { sample, landed }; seconds = waited = 0; ready = false; cut = true;
      told.textContent = words; status.textContent = t(texts, 'scene.loading'); bar.hidden = false;
      document.body.dataset.replay = '';
      leave.focus();
    },
    next(since) {
      if (!shown) return null;
      const step = Math.min(since, 1); // a page that slept goes on where it was
      if (ready) seconds += step; else waited += step;
      const moment = replayAt(road.line, shown.sample, shown.landed, seconds), village = shown.landed && moment.rest !== 'arrived' ? villageAt(road.villages, moment.s) : null;
      if (village) moment.station = haltOf(village, sites);
      if (cut) { cut = false; moment.cut = true; }
      return moment;
    },
    back() { const was = cut && !shown; if (was) cut = false; return was; },
    drawn(pending) {
      if (!shown || ready || (pending && waited < PATIENCE)) return;
      ready = true; status.textContent = '';
    },
  };
}
