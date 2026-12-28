// Plays an act over the landscape, on the clock of the pictures. It has the shape of ui/replay.ts: the scene draws what `next` gives until it gives null.
import type { Texts } from '../../../commun/i18n.ts';
import { AXIS, WAY, pulled, stagedAt, type Cue, type Staged } from './act.ts';

/** `stills`: the player asked for less motion, so each cue is a still picture. `pull`: seconds that the tube takes, after the last cue, to bring her to where she truly is; 0 for none. */
export type Act = { cues: Cue[]; stills: boolean; pull: number };
export type Picture = { staged: Staged; cut: boolean };
export type Player = {
  box: HTMLElement; readonly on: boolean;
  /** Seconds of the act, 0 while it waits for the landscape. */
  readonly at: number;
  /** `name`: of the village, for the words. `done`: called once, when it ends by itself. */
  start(act: Act, name: string | null, done?: () => void): void;
  /** At once: the hive is gone. */
  stop(): void;
  /** `real`: metres past the axis of the station, where she truly is. Null when it is the present's turn. */
  next(seconds: number, real?: number): Picture | null;
  /** True once, when the picture after the act must cut. */
  back(): boolean;
  /** After each picture: the tiles it still waited for. */
  drawn(pending: number): void;
};

const PATIENCE = 4; // seconds before it starts on a landscape that is not all there
const TOO_FAR = 300; // metres: more than the tube can make her go through before the end

/** style.css reads `data-act` on the body, and leaves only the picture and the box. */
export function createPlayer(_texts: Texts): Player { // shortcut: an empty box, until the act has a button and says its words
  const box = document.createElement('section');
  let act: Act | null = null, done: (() => void) | undefined, seconds = 0, waited = 0, ready = false, cut = false, before = '', takenAt = NaN;
  box.id = 'act'; box.hidden = true;
  const leave = (cuts: boolean) => { act = null; cut = cuts; box.hidden = true; delete document.body.dataset.act; };
  const end = (cuts: boolean) => { leave(cuts); done?.(); return null; };
  return {
    box,
    get on() { return !!act; },
    get at() { return seconds; },
    start(next, _name, whenDone) {
      act = next; done = whenDone; seconds = waited = 0; ready = false; cut = true; takenAt = NaN;
      box.hidden = false; document.body.dataset.act = '';
    },
    stop() { if (act) leave(true); },
    next(since, real = 0) {
      if (!act) return null;
      const { cues, stills, pull } = act, last = cues.at(-1)!.at, step = Math.min(since, 1);
      if (ready) seconds += step; else waited += step;
      let staged = stagedAt(cues, seconds, stills);
      if (seconds >= last) {
        if (!pull) return end(stills);
        if (real >= 0 && Number.isNaN(takenAt)) { if (real > TOO_FAR) return end(true); takenAt = seconds; }
        const taken = seconds - takenAt; // NaN: the tube would take her before she is truly at the door, so she waits
        if (taken >= pull) return end(false);
        if (taken >= 0) staged = { ...staged, place: [AXIS[0], AXIS[1], pulled(taken, pull, real)], posture: { name: 'cruise', at: taken }, view: WAY, wave: null };
      }
      const place = String(staged.place), cuts = cut || (stills && place !== before);
      cut = false; before = place;
      return { staged, cut: cuts };
    },
    back() { const was = cut && !act; if (was) cut = false; return was; },
    drawn(pending) { if (act && (!pending || waited >= PATIENCE)) ready = true; },
  };
}
