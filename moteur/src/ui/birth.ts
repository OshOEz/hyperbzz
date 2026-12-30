// Where a hive begins, or opens again: a pseudo and a town, her card, then the passport to keep; or a passport kept before (conception of the collection, sections 5 and 6).
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Town } from '../../../commun/towns.ts';
import { daysFrom } from '../journeys.ts';
import { forgetKey } from '../key.ts';
import type { Net } from '../net.ts';
import { postmark } from './arrival.ts';
import type { Language } from './format.ts';
import { writePassport } from './passport.ts';
import { createPlace, type Outline } from './place.ts';
import { writeScan } from './scan.ts';

const HIVE = 'hyperbzz.hive'; // on this device: has it ever held a hive? Its passport is then asked for first (choix de l'agent)
const knew = (): boolean => { try { return localStorage.getItem(HIVE) === '1'; } catch { return false; } };
const remember = (): void => { try { localStorage.setItem(HIVE, '1'); } catch { /* a private window: a birth is offered first */ } };

/** The words for a code of the server. */
export const wrong = (texts: Texts, code: string, values?: Record<string, string>): string => t(texts, Object.hasOwn(texts, `error.${code}`) ? `error.${code}` : 'error.server', values);

type Add = <K extends keyof HTMLElementTagNameMap>(tag: K, text?: string) => HTMLElementTagNameMap[K];
/** Adds one element after another to `parent`, each with its text. */
export const adder = (parent: HTMLElement): Add => (tag, text = '') => Object.assign(parent.appendChild(document.createElement(tag)), { textContent: text });

/** The secret number, four digits at a time, what losing it means, and « Copier ». */
export function writeNumber(texts: Texts, parent: HTMLElement, secret: string): void {
  const add = adder(parent), number = add('p', secret.replace(/(\d{4})(?=\d)/g, '$1 ')), copy = add('button', t(texts, 'number.copy')), said = add('p');
  number.className = 'number'; said.setAttribute('role', 'status');
  add('p', t(texts, 'number.only'));
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(secret); said.textContent = t(texts, 'number.copied'); } catch { getSelection()?.selectAllChildren(number); said.textContent = t(texts, 'number.refused'); }
  };
}

type Step = 'new' | 'number' | 'kept' | 'card' | 'passport';
/** `towns`: all those of the collection. `outline`: of France, asked for with a position. `fail`: says over the game why a link did not open. */
export function createBirth(texts: Texts, lang: Language, net: Net, towns: Town[], outline: () => Promise<Outline>, fail: (code: string | null) => void = () => {}): { panel: HTMLElement; update(): boolean; open(key: string): Promise<string | null>; readonly town: string } {
  const panel = document.createElement('section'), add = adder(panel), say = (key: string, values?: Record<string, string>) => t(texts, `birth.${key}`, values), place = createPlace(texts, towns, outline, () => { if (asking) asking.textContent = ''; });
  panel.className = 'sheet panel birth'; panel.hidden = true;
  let step: Step | null = null, pseudo = '', busy = false, known = knew(), leave = () => {}, waiting: string | null = null, before: Net['state'] = null, asking: HTMLElement | null = null; // `asking`: where the first screen says what went wrong. `leave`: closes the camera. `waiting`: the key of a link opened without network. `before`: the state of that moment

  /** Starts a step: a clean sheet, and its title, which a screen reader reads. */
  const begin = (next: Step) => {
    const moved = step !== null || next === 'kept'; // that one can come over the game
    leave(); leave = () => {};
    for (let sheet; (sheet = document.querySelector<HTMLDialogElement>('dialog[open]'));) sheet.close(); // it would cover the panel
    step = next; panel.replaceChildren(); panel.hidden = false;
    const title = add('h2', say(`${next}.title`));
    title.tabIndex = -1;
    if (moved) title.focus();
  };
  const close = () => { leave(); leave = () => {}; step = null; waiting = null; panel.hidden = true; panel.replaceChildren(); }; // the number does not stay in the page
  /** Sends once: until the answer, other touches do nothing. `send` gives the code of what went wrong, null when all is well. */
  async function start(button: HTMLElement, error: HTMLElement, send: () => Promise<string | null>): Promise<void> {
    if (busy) return;
    busy = true; button.ariaBusy = 'true'; error.textContent = '';
    const code = await send();
    busy = false; button.ariaBusy = 'false';
    if (code) error.textContent = wrong(texts, code);
  }
  const link = (text: string, act: (button: HTMLElement) => void) => { const button = add('button', text); button.className = 'plain'; button.onclick = () => act(button); };

  /** One field, `more` under it, one button. Gives back where to say what went wrong. */
  function ask(name: 'new' | 'number', field: Partial<HTMLInputElement>, send: (value: string) => Promise<string | null>, ...more: HTMLElement[]): HTMLElement {
    const form = add('form'), put = adder(form), label = put('label', say(`${name}.label`)), input = label.appendChild(document.createElement('input'));
    form.append(...more);
    const go = put('button', say(`${name}.send`)), error = put('p');
    Object.assign(input, { required: true, autocomplete: 'off', spellcheck: false, ...field });
    go.className = 'go'; error.setAttribute('role', 'alert');
    form.onsubmit = event => { event.preventDefault(); start(go, error, () => send(input.value)); };
    return error;
  }
  function askPseudo(): void {
    begin('new');
    add('p', say('new.note'));
    asking = ask('new', { value: pseudo, maxLength: 60, enterKeyHint: 'go' }, async typed => { pseudo = typed; place.show(); return place.town ? bear(false) : 'no-town'; }, place.box); // the server counts the characters
    link(say('new.other'), () => askNumber());
  }
  /** The camera, an image, or the 16 digits. `typed` and `code`: a link that did not open, and why. */
  function askNumber(typed = '', code: string | null = null): void {
    begin('number');
    add('p', say('number.note'));
    leave = writeScan(texts, panel, (key, button, said) => start(button, said, () => reopen(key)));
    const error = ask('number', { value: typed, inputMode: 'numeric', enterKeyHint: 'go' }, reopen);
    if (code) error.textContent = wrong(texts, code);
    link(say('number.other'), askPseudo);
  }
  async function reopen(key: string): Promise<string | null> {
    waiting = null;
    const code = await over(await net.open(key), 'kept.other', () => net.open(key, true));
    if (code !== 'offline' && code !== 'too-many') forgetKey(); // neither says a word about the key
    return code;
  }
  async function openKey(key: string): Promise<string | null> {
    const code = await reopen(key);
    if (code === 'offline') { waiting = key; before = net.state; }
    if (!code || net.hive === 'open') return code;
    askNumber(key, code);
    return null;
  }

  async function bear(replace: boolean): Promise<string | null> {
    const { town } = place, born = await net.create(pseudo, town, replace);
    if ('secret' in born) { giveCard(towns.find(({ id }) => id === town)!, born.secret); return null; }
    return over(born.error, 'kept.replace', () => bear(true));
  }
  /**
   * The phone already opens another hive, which would be lost with its passport. That one is then shown, and `replace` waits for a yes, the
   * button `yes`. Gives back any other code.
   */
  async function over(code: string | null, yes: string, replace: () => Promise<string | null>): Promise<string | null> {
    if (code !== 'has-hive') return code;
    const [secret] = await Promise.all([net.secret(), net.readPlayer()]), { player } = net;
    if (!secret || !player) return 'offline';
    begin('kept');
    writePassport(texts, panel, { ...player, secret });
    add('p', say('kept.text'));
    const keep = add('button', say('kept.open')), error = add('p');
    keep.className = 'done'; error.setAttribute('role', 'alert');
    const choose = (button: HTMLElement, act: () => Promise<string | null>) => start(button, error, async () => { const code = await act(); if (!code && step === 'kept') close(); return code; });
    keep.onclick = () => choose(keep, net.reopen);
    link(say(yes), button => choose(button, replace));
    return null;
  }
  /** She is born: her identity card, the first of the album. */
  function giveCard({ id, name, bee, item }: Town, secret: string): void {
    begin('card');
    const card = add('div'), put = adder(card), stamp = put('div'), next = add('button', say('card.next'));
    card.className = 'identity'; stamp.setAttribute('aria-hidden', 'true'); // the town is written beside it
    stamp.innerHTML = postmark('card-arc', name.toUpperCase(), Date.now(), lang);
    put('b', bee); put('i', [name, daysFrom(texts, id)].filter(Boolean).join(', ')); put('p', say('card.item', { item: t(texts, `item.${item}`) }));
    next.className = 'go'; next.onclick = () => givePassport(secret);
  }
  function givePassport(secret: string): void {
    begin('passport');
    writePassport(texts, panel, { pseudo: pseudo.trim(), level: 1, secret });
    const done = add('button', say('passport.done'));
    done.className = 'done'; done.onclick = close;
  }

  return {
    panel,
    /** The town that is chosen, '' as long as none is. */
    get town() { return place.town; },
    /** Opens when this browser has no hive. The questions close once there is a bee to show, what is shown waits for the player. True while it is there. */
    update() {
      if (net.hive === 'none' && step === null) { if (known) askNumber(); else askPseudo(); }
      if (net.hive === 'open' && !known) { known = true; remember(); }
      if ((net.state || net.outdated !== null) && (step === 'new' || step === 'number') || waiting && step === null && net.state && net.state !== before) { const key = waiting; close(); if (key) openKey(key).then(fail); } // the network is back, and this phone had a hive: the link asks as any other
      return step !== null;
    },
    /** The key of a link. Gives back the code of what went wrong when the page goes on with the hive it had; without one, the number is asked for again. */
    open: openKey,
  };
}
