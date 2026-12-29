// Sheets of paper over the game: the credits, and what a value of the flight deck means.
import { t, type Texts } from '../../../commun/i18n.ts';
import { DOUBLE } from './moment.ts';

type Sheet = {
  body: HTMLElement; readonly on: boolean; open(): void; close(): void;
  /** `closed`: called once it is, whatever closed it. */
  read(write: (body: HTMLElement) => void, closed?: () => void): void;
  /** Opens at once, and writes what was asked for when it comes: unless the sheet was closed meanwhile, or shows something else. */
  load<T>(asked: Promise<T>, write: (body: HTMLElement, found: T) => void): Promise<void>;
};
/** A sheet that covers the page until it is closed: by its button, by Escape, or by a tap beside it. `kind`: one more class, for style.css. `leave`: the key of what its button says. */
export function createSheet(texts: Texts, kind = '', leave = 'buttons.close'): Sheet {
  const sheet = document.body.appendChild(document.createElement('dialog')), body = sheet.appendChild(document.createElement('div')), close = sheet.appendChild(document.createElement('button'));
  let shown = 0, since = 0; // how many times something was written here, and when it last opened
  sheet.className = `paper ${kind}`.trim();
  Object.assign(body, { tabIndex: -1, autofocus: true }); // or the first link would take the focus
  close.textContent = t(texts, leave);
  close.onclick = () => sheet.close();
  sheet.onclick = event => { if (event.target === sheet && performance.now() - since > DOUBLE) sheet.close(); }; // the backdrop, or the empty space beside the button
  /** Opens on what `write` puts there, and forgets it once closed: it can be the secret number. */
  const read: Sheet['read'] = (write, closed) => {
    shown++;
    body.replaceChildren(); write(body); if (!sheet.open) { sheet.showModal(); since = performance.now(); }
    sheet.onclose = () => { if (!sheet.open) { body.replaceChildren(); closed?.(); } }; // the event comes later: it may be open again
  };
  return {
    body, read,
    get on() { return sheet.open; },
    open: () => sheet.showModal(),
    close: () => sheet.close(),
    async load(asked, write) {
      read(() => { body.appendChild(document.createElement('p')).textContent = t(texts, 'news.wait'); });
      const mine = shown, found = await asked;
      if (sheet.open && shown === mine) read(() => write(body, found));
    },
  };
}
/** To call with the thing to do now: when it changes, these sheets close. They speak of the moment before. */
export function followMoment(...sheets: Pick<Sheet, 'close'>[]): (action: string | null) => void {
  let last: string | null = null;
  return action => { if (action !== last) for (const sheet of sheets) sheet.close(); last = action; };
}

/** Writes a text whose links look like [label](address). */
function writeLinks(parent: HTMLElement, text: string): void {
  for (const part of text.split(/(\[[^\]]+\]\([^)]+\))/)) {
    const [, label, address] = /^\[(.+)\]\((.+)\)$/.exec(part) ?? [];
    if (!address) { parent.append(part); continue; }
    parent.append(Object.assign(document.createElement('a'), { href: address, textContent: label, target: '_blank', rel: 'noopener' }));
  }
}

/** Returns what opens the page of credits: the only place where the player reads whose weather this is, which the licence asks for (OshOEz, 2026-12-27). */
export function createCredits(texts: Texts): () => void {
  const { body, open } = createSheet(texts), add = (tag: 'h2' | 'h3' | 'p') => body.appendChild(document.createElement(tag));
  add('h2').textContent = t(texts, 'buttons.credits');
  for (const part of ['weather', 'land', 'models', 'music', 'fonts', 'code']) {
    add('h3').textContent = t(texts, `credits.${part}`);
    writeLinks(add('p'), t(texts, `credits.${part}Text`));
  }
  return open;
}
