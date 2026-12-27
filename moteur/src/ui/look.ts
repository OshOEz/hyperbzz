// The switch between the two looks of the landscape. One in the row of the flight, one in the panel of the free flight: they always say the same.
import { t, type Texts } from '../../../commun/i18n.ts';
import { chooseLook, isRealistic, onLook } from '../look.ts';

export function lookSwitch(texts: Texts): HTMLButtonElement {
  const button = document.createElement('button'), draw = () => button.setAttribute('aria-checked', String(isRealistic()));
  Object.assign(button, { className: 'look', textContent: t(texts, 'buttons.look') }).onclick = () => chooseLook(!isRealistic());
  button.setAttribute('role', 'switch');
  button.append(document.createElement('i'));
  draw(); onLook(draw);
  return button;
}
