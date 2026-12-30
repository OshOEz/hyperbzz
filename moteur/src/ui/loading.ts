// The loading screen: nineteen cells that fill as things really arrive, and a word that turns below. index.html draws it before any script, loading.css moves it.
import { t, type Texts } from '../../../commun/i18n.ts';

/** How many cells each thing fills once it is there. A thing without a measure of its own, as the warm-up, fills nothing until it is over (choix de l'agent). */
export const CELLS = { words: 1, engine: 1, state: 1, line: 1, places: 1, plateau: 1, card: 1, index: 1, bee: 1, far: 8, warm: 1, picture: 1 };
export type Step = keyof typeof CELLS;
/** `part`: from 0 to 1, for what comes in many files. */
export type Arrived = (step: Step, part?: number) => void;
const STEPS = Object.keys(CELLS) as Step[], TOTAL = STEPS.reduce((sum, step) => sum + CELLS[step], 0);
const PATIENCE = 20_000; // milliseconds without anything new, before the page says to load it again (choix de l'agent)
const TURN = 1800, FADE = 400; // milliseconds: a word, and what loading.css takes to leave, at most (choix de l'agent)

/** Every word once in a random order, then again in another one, and never the same twice in a row. */
export function* turning(words: string[], random = Math.random): Generator<string, never> {
  for (let last = ''; ;) {
    const left = [...words];
    while (left.length) {
      const at = Math.floor(random() * left.length), pick = left[at] === last && left.length > 1 ? (at + 1) % left.length : at;
      [last] = left.splice(pick, 1);
      yield last;
    }
  }
}

export type Loading = ReturnType<typeof createLoading>;
/** `box`: the loading screen of index.html. `calm`: the player asked for less motion, so one sentence stays, with the share. */
export function createLoading(texts: Texts, box: HTMLElement, calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const [, comb, said] = box.children as unknown as HTMLElement[], parts = new Map<Step, number>();
  const write = (parent: HTMLElement, tag: string, text: string) => Object.assign(parent.appendChild(document.createElement(tag)), { textContent: text });
  const words = turning(Object.keys(texts).filter(key => key.startsWith('loading.word.')).map(key => texts[key]));
  let over = false, share: HTMLElement | undefined, silence: ReturnType<typeof setTimeout> | undefined;

  function fill(done: number): void {
    const percent = Math.round(done / TOTAL * 100);
    box.dataset.done = String(done);
    comb.setAttribute('aria-valuenow', String(percent));
    if (share) share.textContent = t(texts, 'loading.share', { value: percent });
  }
  const turn = () => { said.replaceChildren(); write(said, 'p', words.next().value).setAttribute('aria-hidden', 'true'); }; // a new node, which comes in
  comb.setAttribute('aria-label', t(texts, 'scene.loading'));
  if (calm) {
    const still = write(said, 'p', t(texts, 'scene.loading'));
    still.setAttribute('aria-hidden', 'true'); // the comb says it already
    share = write(still, 'small', '');
  } else turn();
  const timer = calm ? undefined : setInterval(turn, TURN);
  /** Something came: a file that hangs never fails, so only its silence tells. The sentence shows, and the loading goes on. */
  const heard = () => { delete box.dataset.late; clearTimeout(silence); silence = setTimeout(() => { box.dataset.late = ''; }, PATIENCE); };
  heard();
  const stop = () => { over = true; clearInterval(timer); clearTimeout(silence); delete box.dataset.late; };
  const arrived: Arrived = (step, part = 1) => {
    if (over) return;
    heard();
    parts.set(step, Math.max(part, parts.get(step) ?? 0)); // a scene that opens again after a failure does not empty the comb
    fill(STEPS.reduce((sum, one) => sum + Math.floor(CELLS[one] * (parts.get(one) ?? 0)), 0));
  };

  return {
    arrived,
    /** The first picture is drawn: the comb is full, and leaves. A page of the tests asks for less than the game, and fills the rest here. */
    finish(): void {
      if (over) return;
      const seen = getComputedStyle(box).opacity !== '0'; // it waits before it shows: a quick opening never sees it
      stop();
      fill(TOTAL);
      box.dataset.state = 'done';
      if (seen && !calm) setTimeout(() => { if (box.dataset.state === 'done') box.hidden = true; }, FADE); else box.hidden = true;
    },
    /** Nothing more will come: says so, over all the page, even long after the loading. */
    fail(): void {
      if (over) fill(0);
      stop();
      for (let sheet; (sheet = document.querySelector<HTMLDialogElement>('dialog[open]'));) sheet.close(); // modal, it would keep the button out of reach
      box.dataset.state = 'failed';
      box.hidden = false;
      said.replaceChildren();
      const alert = said.appendChild(document.createElement('div'));
      alert.setAttribute('role', 'alert');
      write(alert, 'p', t(texts, 'loading.failed'));
      write(alert, 'small', t(texts, 'scene.failed'));
      write(said, 'button', t(texts, 'loading.reload')).onclick = () => location.reload();
    },
    /** Makes room for what the page has to say itself. */
    leave(): void { stop(); box.hidden = true; },
  };
}
