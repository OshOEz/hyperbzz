// Sheets of paper over the game: the credits, and what a value of the flight deck means.
import { t, type Texts } from '../../../commun/i18n.ts';

/** A sheet that covers the page until it is closed: by its button, by Escape, or by a tap beside it. */
export function createSheet(texts: Texts): { body: HTMLElement; open(): void } {
  const sheet = document.body.appendChild(document.createElement('dialog')), body = sheet.appendChild(document.createElement('div')), close = sheet.appendChild(document.createElement('button'));
  sheet.className = 'paper';
  Object.assign(body, { tabIndex: -1, autofocus: true }); // or the first link would take the focus
  close.textContent = t(texts, 'buttons.close');
  close.onclick = () => sheet.close();
  sheet.onclick = event => { if (event.target === sheet) sheet.close(); }; // its padding belongs to `body` and `close`: only the backdrop is left
  return { body, open: () => sheet.showModal() };
}

/** Writes a text whose links look like [label](address). */
function writeLinks(parent: HTMLElement, text: string): void {
  for (const part of text.split(/(\[[^\]]+\]\([^)]+\))/)) {
    const [, label, address] = /^\[(.+)\]\((.+)\)$/.exec(part) ?? [];
    if (!address) { parent.append(part); continue; }
    parent.append(Object.assign(document.createElement('a'), { href: address, textContent: label, target: '_blank', rel: 'noopener' }));
  }
}

/** Returns what opens the page of credits. */
export function createCredits(texts: Texts): () => void {
  const { body, open } = createSheet(texts), add = (tag: 'h2' | 'h3' | 'p') => body.appendChild(document.createElement(tag));
  add('h2').textContent = t(texts, 'buttons.credits');
  for (const part of ['weather', 'land', 'models', 'fonts', 'code']) {
    add('h3').textContent = t(texts, `credits.${part}`);
    writeLinks(add('p'), t(texts, `credits.${part}Text`));
  }
  return open;
}
