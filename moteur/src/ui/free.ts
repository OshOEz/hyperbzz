// What stands over the free flight: the way home, the three ways of flying her, and the stick under the thumb. All at the top: the thumb has the rest.
import { t, type Texts } from '../../../commun/i18n.ts';
import { clamp } from '../build/ground.ts';
import type { Thumb } from '../free/controls.ts';
import { FREE, SCHEMES, choose, scheme } from '../free/settings.ts';
import { settingsButton } from './settings.ts';

/** `leave`: null when there is nowhere to go back to. */
export function createFreePanel(texts: Texts, leave: (() => void) | null): { panel: HTMLElement; show(said: string | null, thumb: Thumb | null, way?: { angle: number; at: string; over: string } | null): void; tell(text: string): void } {
  const panel = document.body.appendChild(document.createElement('section')), bar = panel.appendChild(document.createElement('div'));
  const add = <K extends keyof HTMLElementTagNameMap>(tag: K, parent: HTMLElement) => parent.appendChild(document.createElement(tag));
  panel.id = 'free'; panel.hidden = true;
  if (leave) Object.assign(add('button', bar), { className: 'home', textContent: t(texts, 'free.leave') }).onclick = leave;
  bar.append(settingsButton(texts)); // before what wraps and what comes and goes: it never moves
  const choice = add('div', bar);
  choice.setAttribute('role', 'group'); choice.setAttribute('aria-label', t(texts, 'free.schemes'));
  const buttons = SCHEMES.map(one => {
    const button = Object.assign(add('button', choice), { textContent: t(texts, `free.scheme.${one}`) });
    button.onclick = () => { choose(one); draw(); };
    return button;
  });
  const draw = () => buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(SCHEMES[i] === scheme())));
  draw();
  const status = add('p', bar), stick = add('i', panel), knob = add('i', stick);
  Object.assign(add('p', bar), { className: 'keys', textContent: t(texts, leave ? 'free.keysHome' : 'free.keys') });
  status.setAttribute('role', 'status');
  // The way home, under the bar: a turning arrow, how far, and how much higher. A screen reader is not told at each picture: it asks, with the key G.
  const home = add('p', panel), arrow = add('i', home), at = add('b', home), over = add('small', home), asked = add('p', panel);
  home.className = 'way'; home.hidden = true; home.setAttribute('aria-hidden', 'true');
  asked.className = 'unseen'; asked.setAttribute('role', 'status');
  stick.id = 'stick'; stick.hidden = true;
  stick.style.width = stick.style.height = `${2 * FREE.reach}px`;
  return {
    panel,
    tell(text) { asked.textContent = ''; setTimeout(() => { asked.textContent = text; }, 100); }, // emptied first, or the same words asked again are not told
    /** Once a picture. `said`: the key of what the page has to say. */
    show(said, thumb, way = null) {
      const text = said ? t(texts, said) : '';
      if (status.textContent !== text) status.textContent = text;
      if (home.hidden !== !way) home.hidden = !way;
      if (way) { arrow.style.rotate = `${way.angle.toFixed(2)}rad`; if (at.textContent !== way.at) at.textContent = way.at; if (over.textContent !== way.over) over.textContent = way.over; }
      if (stick.hidden !== !thumb) stick.hidden = !thumb;
      if (!thumb) return;
      const dx = thumb.x - thumb.fromX, dy = thumb.y - thumb.fromY;
      stick.style.translate = `${thumb.fromX - FREE.reach}px ${thumb.fromY - FREE.reach}px`;
      knob.style.translate = `${clamp(dx, -FREE.reach, FREE.reach)}px ${clamp(dy, -FREE.reach, FREE.reach)}px`; // each axis has its own order
    },
  };
}
