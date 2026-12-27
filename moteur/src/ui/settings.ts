// The settings: a sheet of paper, and the gear that opens it. One on the flight deck, one in the free flight.
import { t, type Texts } from '../../../commun/i18n.ts';
import { chooseLook, isTexture, onLook } from '../look.ts';
import { adder } from './birth.ts';
import { createSheet } from './credits.ts';

const TEETH = Array.from({ length: 8 }, (_, i) => `<path d="M16 3.500v5" transform="rotate(${i * 45} 16 16)" />`).join('');
const GEAR = `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="7.500" /><circle cx="16" cy="16" r="2.500" />${TEETH}</svg>`;

export function settingsButton(texts: Texts): HTMLButtonElement {
  const sheet = createSheet(texts, 'settings'), button = Object.assign(document.createElement('button'), { className: 'gear', ariaLabel: t(texts, 'settings.title'), innerHTML: GEAR });
  let radios: HTMLInputElement[] = [];
  const draw = () => radios.forEach((radio, i) => { radio.checked = isTexture() === !i; });
  onLook(draw);
  button.onclick = () => sheet.read(body => {
    const add = adder(body);
    add('h2', t(texts, 'settings.title'));
    const group = adder(add('fieldset'));
    group('legend', t(texts, 'settings.look'));
    radios = ['texture', 'poly'].map(look => {
      const label = group('label'), radio = label.appendChild(document.createElement('input'));
      Object.assign(radio, { type: 'radio', name: 'look' }).onchange = () => chooseLook(look === 'texture');
      label.append(t(texts, `settings.${look}`));
      return radio;
    });
    draw();
  });
  return button;
}
