// Where a hive begins, or opens again: a pseudo and a town, her card, then the number to write down; or a number kept before (conception of the collection, sections 5 and 6).
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Town } from '../../../commun/towns.ts';
import type { Net } from '../net.ts';
import { postmark } from './arrival.ts';
import type { Language } from './format.ts';
import { createPlace, type Outline } from './place.ts';

const HIVE = 'hyperbzz.hive'; // on this device: has it ever held a hive? Its number is then asked for first (choix de l'agent)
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

type Step = 'new' | 'number' | 'kept' | 'card' | 'secret';
/** `towns`: all those of the collection. `outline`: of France, asked for with a position. */
export function createBirth(texts: Texts, lang: Language, net: Net, towns: Town[], outline: () => Promise<Outline>): { panel: HTMLElement; update(): boolean } {
  const panel = document.createElement('section'), add = adder(panel), say = (key: string, values?: Record<string, string>) => t(texts, `birth.${key}`, values), place = createPlace(texts, towns, outline);
  panel.className = 'sheet panel birth'; panel.hidden = true;
  let step: Step | null = null, pseudo = '', busy = false, known = knew();

  /** Starts a step: a clean sheet, and its title, which a screen reader reads. */
  const begin = (next: Step) => {
    const moved = step !== null;
    step = next; panel.replaceChildren(); panel.hidden = false;
    const title = add('h2', say(`${next}.title`));
    title.tabIndex = -1;
    if (moved) title.focus();
  };
  const close = () => { step = null; panel.hidden = true; panel.replaceChildren(); }; // the number does not stay in the page
  /** Sends once: until the answer, other touches do nothing. `send` gives the code of what went wrong, null when all is well. */
  async function start(button: HTMLElement, error: HTMLElement, send: () => Promise<string | null>): Promise<void> {
    if (busy) return;
    busy = true; button.ariaBusy = 'true'; error.textContent = '';
    const code = await send();
    busy = false; button.ariaBusy = 'false';
    if (code) error.textContent = wrong(texts, code);
  }
  const link = (text: string, act: (button: HTMLElement) => void) => { const button = add('button', text); button.className = 'plain'; button.onclick = () => act(button); };

  /** One field, `more` under it, one button. */
  function ask(name: 'new' | 'number', field: Partial<HTMLInputElement>, send: (value: string) => Promise<string | null>, ...more: HTMLElement[]): void {
    const form = add('form'), put = adder(form), label = put('label', say(`${name}.label`)), input = label.appendChild(document.createElement('input'));
    form.append(...more);
    const go = put('button', say(`${name}.send`)), error = put('p');
    Object.assign(input, { required: true, autocomplete: 'off', spellcheck: false, ...field });
    go.className = 'go'; error.setAttribute('role', 'alert');
    form.onsubmit = event => { event.preventDefault(); start(go, error, () => send(input.value)); };
  }
  function askPseudo(): void {
    begin('new');
    add('p', say('new.note'));
    ask('new', { value: pseudo, maxLength: 60, enterKeyHint: 'go' }, async typed => { pseudo = typed; place.show(); return place.town ? bear(false) : 'no-town'; }, place.box); // the server counts the characters
    link(say('new.other'), askNumber);
  }
  function askNumber(): void {
    begin('number');
    add('p', say('number.note'));
    ask('number', { inputMode: 'numeric', enterKeyHint: 'go' }, async typed => over(await net.open(typed), 'kept.other', () => net.open(typed, true)));
    link(say('number.other'), askPseudo);
  }

  async function bear(replace: boolean): Promise<string | null> {
    const { town } = place, born = await net.create(pseudo, town, replace);
    if ('secret' in born) { giveCard(towns.find(({ id }) => id === town)!, born.secret); return null; }
    return over(born.error, 'kept.replace', () => bear(true));
  }
  /**
   * Another tab, or a cookie this page did not know of: the hive it opens would be lost with its number. It is then shown, and `replace` waits for a yes, the
   * button `yes`. Gives back any other code.
   */
  async function over(code: string | null, yes: string, replace: () => Promise<string | null>): Promise<string | null> {
    if (code !== 'has-hive') return code;
    const secret = await net.secret();
    if (!secret) return 'offline';
    begin('kept');
    writeNumber(texts, panel, secret);
    add('p', say('kept.text'));
    const open = add('button', say('kept.open')), error = add('p');
    open.className = 'go'; error.setAttribute('role', 'alert');
    open.onclick = () => start(open, error, net.reopen);
    link(say(yes), button => start(button, error, replace));
    return null;
  }
  /** She is born: her identity card, the first of the album. */
  function giveCard({ name, bee, item }: Town, secret: string): void {
    begin('card');
    const card = add('div'), put = adder(card), stamp = put('div'), next = add('button', say('card.next'));
    card.className = 'identity'; stamp.setAttribute('aria-hidden', 'true'); // the town is written beside it
    stamp.innerHTML = postmark('card-arc', name.toUpperCase(), Date.now(), lang);
    put('b', bee); put('i', name); put('p', say('card.item', { item: t(texts, `item.${item}`) }));
    next.className = 'go'; next.onclick = () => giveNumber(secret);
  }
  function giveNumber(secret: string): void {
    begin('secret');
    writeNumber(texts, panel, secret);
    const done = add('button', say('secret.done'));
    done.className = 'done'; done.onclick = close;
  }

  return {
    panel,
    /** Opens when this browser has no hive. It closes once there is a bee to show, and her card and the number have been read. True while it is there. */
    update() {
      if (net.hive === 'none' && step === null) { if (known) askNumber(); else askPseudo(); }
      if (net.hive === 'open' && !known) { known = true; remember(); }
      if ((net.state || net.outdated !== null) && step !== null && step !== 'card' && step !== 'secret') close();
      return step !== null;
    },
  };
}
