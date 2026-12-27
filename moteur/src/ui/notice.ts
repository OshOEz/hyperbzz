// A line that the page has to say about itself, over the picture and out of the way of the bee: it stops nothing, and waits for one of its buttons.
import { t, type Texts } from '../../../commun/i18n.ts';

/** `show`: keys of the lines to say, then the key of each button with what it does; any of them closes the notice. */
export function createNotice(texts: Texts): { box: HTMLElement; show(lines: string[], buttons: [string, () => void][]): void; hide(): void } {
  const box = document.body.appendChild(document.createElement('aside')), said = box.appendChild(document.createElement('div')), row = box.appendChild(document.createElement('div'));
  const hide = () => { box.hidden = true; };
  box.id = 'notice'; box.hidden = true;
  said.setAttribute('role', 'status');
  return {
    box, hide,
    show(lines, buttons) {
      box.hidden = false; // first: a screen reader hears what changes in a page it can see
      said.replaceChildren(); row.replaceChildren();
      for (const line of lines) said.appendChild(document.createElement('p')).textContent = t(texts, line);
      for (const [key, act] of buttons) row.appendChild(Object.assign(document.createElement('button'), { textContent: t(texts, key) })).onclick = () => { hide(); act(); };
    },
  };
}
