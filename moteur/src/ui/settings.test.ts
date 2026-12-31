import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { chooseLook, fallBack, isTexture, visitLook } from '../look.ts';
import { fakePage } from './dom.fake.ts';
import { settingsButton } from './settings.ts';

/** The panel of a page whose player has chosen nothing. */
function opened() {
  const { page } = fakePage(); visitLook(null);
  const button = settingsButton(fr), dialog = page.body.all('dialog')[0];
  button.click();
  const said = () => dialog.all('label').map(label => [label.textContent, label.all('input')[0].checked]);
  return { page, button, dialog, said, choose: (nth: number) => dialog.all('input')[nth].onchange!() };
}
test('the gear says its name and opens the panel on the look that is worn', () => {
  const { button, dialog, said } = opened();
  assert.equal(button.ariaLabel, 'Paramètres');
  assert.equal(dialog.open, true);
  assert.match(dialog.textContent, /^ParamètresAffichage/);
  assert.deepEqual(said(), [['Texture', true], ['Poly (plus léger)', false]]);
});
test('a choice is the look of the game at once, and the panel stays open on it', () => {
  const { dialog, said, choose } = opened();
  choose(1); assert.equal(isTexture(), false);
  assert.deepEqual([dialog.open, said().map(([, checked]) => checked)], [true, [false, true]]);
  choose(0); assert.equal(isTexture(), true);
});
test('a look that changes by another way shows in an open panel, and the next opening says it too', () => {
  const { button, dialog, said } = opened(), checked = () => said().map(([, on]) => on);
  fallBack(); assert.deepEqual(checked(), [false, true]);
  dialog.close(); chooseLook(true); button.click(); assert.deepEqual(checked(), [true, false]);
});
test('the credits open over the settings, from every gear, and leave them open once closed', () => {
  const { dialog, page } = opened(), link = dialog.all('button').find(b => b.textContent === 'Crédits')!;
  link.click(); link.click();
  const sheets = page.body.all('dialog');
  assert.equal(sheets.length, 2); // made once
  assert.match(sheets[1].textContent, /Open-Meteo\.com.*IGN/s); assert.deepEqual(sheets.map(sheet => sheet.open), [true, true]);
  sheets[1].close(); assert.deepEqual(sheets.map(sheet => sheet.open), [true, false]);
});
