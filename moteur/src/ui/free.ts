// What stands over the free flight: the way home, the three ways of flying her, and the stick under the thumb. All at the top: the thumb has the rest.
import { t, type Texts } from '../../../commun/i18n.ts';
import { clamp } from '../build/ground.ts';
import type { Thumb } from '../free/controls.ts';
import { FREE, SCHEMES, choose, scheme } from '../free/settings.ts';
import { weatherLink } from './credits.ts';
import { lookSwitch } from './look.ts';

/** `leave`: null when there is nowhere to go back to. */
export function createFreePanel(texts: Texts, leave: (() => void) | null): { panel: HTMLElement; show(said: string | null, thumb: Thumb | null): void } {
  const panel = document.body.appendChild(document.createElement('section')), bar = panel.appendChild(document.createElement('div'));
  const add = <K extends keyof HTMLElementTagNameMap>(tag: K, parent: HTMLElement) => parent.appendChild(document.createElement(tag));
  panel.id = 'free'; panel.hidden = true;
  if (leave) Object.assign(add('button', bar), { className: 'home', textContent: t(texts, 'free.leave') }).onclick = leave;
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
  bar.append(lookSwitch(texts));
  if (leave) bar.append(weatherLink(texts)); // the licence wants it beside the sky she flies under; the trial page makes its own
  status.setAttribute('role', 'status');
  stick.id = 'stick'; stick.hidden = true;
  stick.style.width = stick.style.height = `${2 * FREE.reach}px`;
  return {
    panel,
    /** Once a picture. `said`: the key of what the page has to say. */
    show(said, thumb) {
      const text = said ? t(texts, said) : '';
      if (status.textContent !== text) status.textContent = text;
      if (stick.hidden !== !thumb) stick.hidden = !thumb;
      if (!thumb) return;
      const dx = thumb.x - thumb.fromX, dy = thumb.y - thumb.fromY;
      stick.style.translate = `${thumb.fromX - FREE.reach}px ${thumb.fromY - FREE.reach}px`;
      knob.style.translate = `${clamp(dx, -FREE.reach, FREE.reach)}px ${clamp(dy, -FREE.reach, FREE.reach)}px`; // each axis has its own order
    },
  };
}
