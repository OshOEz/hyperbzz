import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { createSheet, followMoment } from './credits.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';

const open = () => {
  const { page } = fakePage(), sheet = createSheet(fr), dialog = page.body.all('dialog')[0];
  const read = (text: string) => sheet.read(body => { body.appendChild(document.createElement('p')).textContent = text; });
  return { sheet, dialog, read, text: () => (sheet.body as unknown as FakeNode).textContent };
};
test('« Elle dort », left open for the night, is not over the bulletin in the morning', () => {
  const { sheet, dialog, read } = open(), follow = followMoment(sheet);
  follow('sleep'); read('Elle dort.');
  follow('sleep');
  assert.equal(dialog.open, true); // it stays as long as it is true
  follow('wake');
  assert.equal(dialog.open, false);
  read('0123 4567'); follow('wake');
  assert.equal(dialog.open, true);
});
test('a closed sheet keeps nothing of the secret number', () => {
  const { dialog, read, text } = open();
  read('0123 4567'); assert.equal(text(), '0123 4567');
  dialog.close();
  assert.equal(text(), '');
});
