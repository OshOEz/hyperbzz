// Where a hive begins, or opens again: a pseudo or a secret number, then the number to write down (rules, sections 10.3 and 13).
import { t, type Texts } from '../../../commun/i18n.ts';
import type { Net } from '../net.ts';

const HIVE = 'hyperbzz.hive'; // on this device: has it ever held a hive? Its number is then asked for first (choix de l'agent)
const knew = (): boolean => { try { return localStorage.getItem(HIVE) === '1'; } catch { return false; } };
const remember = (): void => { try { localStorage.setItem(HIVE, '1'); } catch { /* a private window: a birth is offered first */ } };

/** The words for a code of the server. */
export const wrong = (texts: Texts, code: string): string => t(texts, Object.hasOwn(texts, `error.${code}`) ? `error.${code}` : 'error.server');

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

type Step = 'new' | 'number' | 'kept' | 'secret';
/** `sunrise`: the hour she can be woken at, null by day, and as long as no state has come. */
export function createBirth(texts: Texts, net: Net, sunrise: () => string | null): { panel: HTMLElement; update(): boolean } {
  const panel = document.createElement('section'), add = adder(panel), say = (key: string) => t(texts, `birth.${key}`);
  panel.className = 'sheet panel birth'; panel.hidden = true;
  let step: Step | null = null, pseudo = '', busy = false, known = knew(), asleep: HTMLElement | null = null;

  /** Starts a step: a clean sheet, and its title, which a screen reader reads. */
  const begin = (next: Step) => {
    const moved = step !== null;
    step = next; asleep = null; panel.replaceChildren(); panel.hidden = false;
    const title = add('h2', say(`${next}.title`));
    title.tabIndex = -1;
    if (moved) title.focus();
  };
  const close = () => { step = null; asleep = null; panel.hidden = true; panel.replaceChildren(); }; // the number does not stay in the page
  /** Sends once: until the answer, other touches do nothing. `send` gives the code of what went wrong, null when all is well. */
  async function start(button: HTMLElement, error: HTMLElement, send: () => Promise<string | null>): Promise<void> {
    if (busy) return;
    busy = true; button.ariaBusy = 'true'; error.textContent = '';
    const code = await send();
    busy = false; button.ariaBusy = 'false';
    if (code) error.textContent = wrong(texts, code);
  }
  const link = (text: string, act: (button: HTMLElement) => void) => { const button = add('button', text); button.className = 'plain'; button.onclick = () => act(button); };

  /** One field, one button, and the way to the other question. */
  function ask(name: 'new' | 'number', field: Partial<HTMLInputElement>, send: (value: string) => Promise<string | null>): void {
    begin(name);
    add('p', say(`${name}.note`));
    const form = add('form'), put = adder(form), label = put('label', say(`${name}.label`)), input = label.appendChild(document.createElement('input')), go = put('button', say(`${name}.send`)), error = put('p');
    Object.assign(input, { required: true, autocomplete: 'off', spellcheck: false, ...field });
    go.className = 'go'; error.setAttribute('role', 'alert');
    form.onsubmit = event => { event.preventDefault(); start(go, error, () => send(input.value)); };
    link(say(`${name}.other`), name === 'new' ? askNumber : askPseudo);
  }
  const askPseudo = () => ask('new', { value: pseudo, maxLength: 60, enterKeyHint: 'go' }, async typed => { pseudo = typed; return bear(false); }); // the server counts the characters
  const askNumber = () => ask('number', { inputMode: 'numeric', enterKeyHint: 'go' }, typed => net.open(typed));

  async function bear(replace: boolean): Promise<string | null> {
    const born = await net.create(pseudo, replace);
    if ('secret' in born) { giveNumber(born.secret); return null; }
    if (born.error !== 'has-hive') return born.error;
    const secret = await net.secret();
    if (!secret) return 'offline';
    warn(secret);
    return null;
  }
  /** Another tab, or a cookie this page did not know of: the hive it opens would be lost with its number. */
  function warn(secret: string): void {
    begin('kept');
    writeNumber(texts, panel, secret);
    add('p', say('kept.text'));
    const open = add('button', say('kept.open')), error = add('p');
    open.className = 'go'; error.setAttribute('role', 'alert');
    open.onclick = () => start(open, error, net.reopen);
    link(say('kept.replace'), button => start(button, error, () => bear(true)));
  }
  function giveNumber(secret: string): void {
    begin('secret');
    writeNumber(texts, panel, secret);
    asleep = add('p'); asleep.setAttribute('role', 'status'); // the first state fills it in
    const done = add('button', say('secret.done'));
    done.className = 'go'; done.onclick = close;
  }

  return {
    panel,
    /** Opens when this browser has no hive, closes once there is a bee to show and the number has been read. True while it is there. */
    update() {
      if (net.hive === 'none' && step === null) { if (known) askNumber(); else askPseudo(); }
      if (net.hive === 'open' && !known) { known = true; remember(); }
      if ((net.state || net.outdated !== null) && step !== null && step !== 'secret') close();
      const time = asleep && sunrise();
      if (time && !asleep!.textContent) asleep!.textContent = t(texts, 'moment.asleep', { time });
      return step !== null;
    },
  };
}
