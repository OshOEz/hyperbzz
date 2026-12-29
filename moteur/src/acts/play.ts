// Plays an act over the landscape, on the clock of the pictures. It has the shape of ui/replay.ts: the scene draws what `next` gives until it gives null.
import { t, type Texts } from '../../../commun/i18n.ts';
import { AXIS, VEIL, WAY, pulled, stagedAt, stretched, veilAt, type Cue, type Framing, type Staged } from './act.ts';

/** `stills`: the player asked for less motion, so each cue is a still picture. `pull`: seconds that the tube takes, after the last cue, to bring her to where she truly is; 0 for none. `dark`: it is night there, and so is the veil. `cuts`: false when it goes on from the picture before. */
export type Act = { cues: Cue[]; stills: boolean; pull: number; dark?: boolean; cuts?: boolean };
export type Picture = { staged: Staged; cut: boolean };
export type Player = {
  /** Covers the screen during an act, and takes the finger. */
  box: HTMLElement;
  /** Over the picture and under the box. */
  veil: HTMLElement;
  readonly on: boolean;
  /** Seconds of the act, 0 while it waits for the landscape. */
  readonly at: number;
  /** `name`: of the village, for the words. `done`: called once, when it ends by itself. */
  start(act: Act, name: string | null, done?: () => void): void;
  /** The veil goes up, then the act is over, as if it had played. */
  skip(): void;
  /** Another bee is on show: the last words were about the one before. */
  hush(): void;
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
const DOUBLE = 0.7; // seconds: a touch as early as that is the end of the double touch that began the act, as in ui/moment.ts
/** She goes, and the view is late, for the first share of the pull. It comes behind her at once: beside her, it would go through the door and the sign. */
export const BEHIND: Framing = { turn: -0.3, tilt: 0, back: 12 };
const LATE = 0.35;
const LIGHT = 42, TUBE = 72, ASTERN = -8; // metres a second that the light of the rings runs ahead of her, metres to where it has left the tube, and from where it starts
const TOO_FAR = 300; // metres: more than the tube can make her go through before the end

/** style.css reads `data-act` on the body, and leaves only the picture, the veil and the box. */
export function createPlayer(texts: Texts): Player {
  const box = document.createElement('section'), veil = document.createElement('div'), button = box.appendChild(document.createElement('button')), words = box.appendChild(document.createElement('p'));
  let act: Act | null = null, done: (() => void) | undefined, village: string | null = null, seconds = 0, waited = 0, ready = false, cut = false, before = '', takenAt = NaN, waits = false;
  let said = 0, left = NaN, since = VEIL; // `said`: cues begun. `left`: seconds before the veil is up and the act over, NaN when nobody skips. `since`: seconds since it was over
  box.id = 'act'; veil.id = 'veil'; button.type = 'button'; button.hidden = true; button.textContent = t(texts, 'act.skip');
  words.className = 'unseen'; words.setAttribute('role', 'status'); // it stays in the page after the act: a screen reader says nothing of what is hidden, and the last words come at the end
  const show = (opacity: number) => { veil.style.opacity = String(opacity); };
  const leave = (cuts: boolean, veiled = false) => { act = null; cut = cuts; button.hidden = true; delete document.body.dataset.act; since = veiled ? 0 : VEIL; show(veilAt(since)); };
  const end = (cuts: boolean, veiled = false) => { if (act) say(act, Infinity); leave(cuts, veiled); done?.(); return null; };
  /** `until`: seconds. Past the end, the last words are heard however she got there. */
  const say = ({ cues }: Act, until = seconds) => {
    for (; cues[said] && cues[said].at <= until; said++) { const key = cues[said].say; if (key) words.textContent = t(texts, key === 'act.exit.out' && !village ? 'act.exit.camp' : key, { name: village ?? '' }); }
  };
  /** Of stills: from one place to the next, and at the end. */
  const between = ({ cues }: Act) => Math.max(...cues.map(({ at, place }, i) => i === cues.length - 1 || (i && String(place) !== String(cues[i - 1].place)) ? veilAt(seconds - at) : 0));
  const skip = () => { if (act && Number.isNaN(left)) left = VEIL; };
  box.onclick = button.onclick = () => { if (seconds + waited >= DOUBLE) skip(); };
  addEventListener('keydown', ({ key, repeat, target }) => { // a dialog that is open and a field that is written in have it first; the one that has just closed a dialog may still be held down
    if (key === 'Escape' && !repeat && !document.querySelector('dialog[open]') && !(target as Element | null)?.closest?.('input, textarea, select')) skip();
  });
  show(0);
  return {
    box, veil, skip,
    get on() { return !!act; },
    get at() { return seconds; },
    start(next, name, whenDone) {
      act = next; done = whenDone; village = name; seconds = waited = said = 0; ready = waits = false; cut = next.cuts ?? true; takenAt = left = NaN;
      veil.className = next.dark ? 'dark' : '';
      show(0); button.hidden = false; document.body.dataset.act = '';
      button.focus();
    },
    hush() { words.textContent = ''; },
    stop() { if (act) leave(true); },
    next(passed, real = 0) {
      if (!act) { if (since < VEIL) show(veilAt(since += passed)); return null; }
      if (ready && passed > 1) return end(true); // the page slept
      const { cues, stills, pull } = act, last = cues.at(-1)!.at, step = Math.min(passed, 1);
      if (ready) seconds += step; else waited += step;
      say(act);
      left -= step;
      if (left < 1e-9) return end(true, true);
      const skipped = !Number.isNaN(left);
      let staged = stagedAt(cues, seconds, stills);
      if (seconds >= last) {
        if (!pull && !skipped) return end(stills, stills);
        if (pull && real >= 0 && Number.isNaN(takenAt)) { if (real > TOO_FAR) skip(); else takenAt = seconds; }
        const taken = seconds - takenAt; // NaN: the tube would take her before she is truly at the door, so she waits
        if (taken >= pull && !skipped) return end(false);
        if (Number.isNaN(taken)) { staged = { ...staged, wave: null }; waits = true; } // the light goes with her, or it would hang there
        const from = waits ? ASTERN : staged.wave ?? 0;
        if (taken >= 0) staged = { ...staged, place: [AXIS[0], AXIS[1], pulled(taken, pull, real)], posture: { name: 'cruise', at: taken }, view: taken < pull * LATE ? BEHIND : WAY, wave: from + Math.max(LIGHT, (TUBE - from) / pull) * taken, long: stretched(taken, pull) };
      }
      show(Math.max(skipped ? veilAt(left) : 0, stills ? between(act) : 0));
      const place = String(staged.place), cuts = cut || (stills && place !== before);
      cut = false; before = place;
      return { staged, cut: cuts };
    },
    back() { const was = cut && !act; if (was) cut = false; return was; },
    drawn(pending) { if (act && (!pending || waited >= PATIENCE)) ready = true; },
  };
}
