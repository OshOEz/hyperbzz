// A line that the page has to say about itself, over the picture and out of the way of the bee: it stops nothing, and waits for one of its buttons.
import { t, type Texts } from '../../../commun/i18n.ts';

/** `show`: keys of the lines to say, then the key of each button with what it does; any of them closes the notice. */
export function createNotice(texts: Texts): { box: HTMLElement; show(lines: string[], buttons: [string, () => void][]): void; hide(): void } {
  const box = document.body.appendChild(document.createElement('aside')), said = box.appendChild(document.createElement('div')), row = box.appendChild(document.createElement('div'));
  let nth = 0; // what was said last: a notice that waits for a sheet to close goes when another comes, or when it is over
  const hide = () => { nth++; box.hidden = true; };
  const show = (lines: string[], buttons: [string, () => void][]): void => {
    const mine = ++nth, sheet = document.querySelector('dialog[open]');
    if (sheet) { sheet.addEventListener('close', () => { if (mine === nth) show(lines, buttons); }, { once: true }); return; } // under a sheet nobody hears it, nor can press it
    box.hidden = false; // first: a screen reader hears what changes in a page it can see
    said.replaceChildren(); row.replaceChildren();
    for (const line of lines) said.appendChild(document.createElement('p')).textContent = t(texts, line);
    for (const [key, act] of buttons) row.appendChild(Object.assign(document.createElement('button'), { textContent: t(texts, key) })).onclick = () => { hide(); act(); };
  };
  box.id = 'notice'; box.hidden = true;
  said.setAttribute('role', 'status');
  return { box, show, hide };
}

/** The strip of the news of the page. It is never hidden, only empty: a screen reader does not read a status that comes with its words. */
export function createNews(): { line: HTMLElement; tell(text: string): void } {
  const line = Object.assign(document.createElement('p'), { id: 'news' });
  line.setAttribute('role', 'status');
  return { line, tell(text) { if (line.textContent !== text) line.textContent = text; } };
}
