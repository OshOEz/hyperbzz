// The settings: a sheet of paper, and the gear that opens it. One on the flight deck, one in the free flight.
import { t, type Texts } from '../../../commun/i18n.ts';
import { chooseLook, isTexture, onLook } from '../look.ts';
import { adder } from './birth.ts';
import { createCredits, createSheet } from './credits.ts';

// An original drawing: a wheel with eight teeth, and its hole.
const GEAR = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M13.9 6.6L14.3 2.7L17.7 2.7L18.1 6.6L21.2 7.9L24.2 5.4L26.6 7.8L24.1 10.8L25.4 13.9L29.3 14.3L29.3 17.7L25.4 18.1L24.1 21.2L26.6 24.2L24.2 26.6L21.2 24.1L18.1 25.4L17.7 29.3L14.3 29.3L13.9 25.4L10.8 24.1L7.8 26.6L5.4 24.2L7.9 21.2L6.6 18.1L2.7 17.7L2.7 14.3L6.6 13.9L7.9 10.8L5.4 7.8L7.8 5.4L10.8 7.9z" /><circle cx="16" cy="16" r="4" /></svg>';

/** `tube`: is it shown over the landscape? Absent where there is no tube. */
export function settingsButton(texts: Texts, tube?: { shown(): boolean; show(shown: boolean): void }): HTMLButtonElement {
  const sheet = createSheet(texts, 'settings'), button = Object.assign(document.createElement('button'), { className: 'gear', ariaLabel: t(texts, 'settings.title'), innerHTML: GEAR });
  let radios: HTMLInputElement[] = [], credits: (() => void) | undefined;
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
    if (tube) {
      const label = group('label'), box = label.appendChild(document.createElement('input'));
      Object.assign(box, { type: 'checkbox', role: 'switch', checked: tube.shown() }).onchange = () => tube.show(box.checked);
      label.append(t(texts, 'settings.tube'));
    }
    Object.assign(add('button', t(texts, 'buttons.credits')), { className: 'plain' }).onclick = () => (credits ??= createCredits(texts))(); // over this sheet, which has the focus again after
    draw();
  });
  return button;
}
