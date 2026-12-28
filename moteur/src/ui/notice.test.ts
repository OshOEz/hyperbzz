import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage } from './dom.fake.ts';
import { createNews, createNotice } from './notice.ts';

test('a notice says its lines to a screen reader, and goes with the first button pressed', () => {
  const { page } = fakePage(), pressed: string[] = [], { show, hide } = createNotice(fr), box = page.body.all('aside')[0];
  assert.equal(box.hidden, true);
  show(['look.fell'], [['buttons.close', () => pressed.push('close')]]);
  assert.equal(box.hidden, false);
  assert.match(box.all('div').find(one => one.attributes.role === 'status')!.textContent, /Le mode Texture n’a pas pu s’ouvrir/);
  assert.deepEqual(box.all('button').map(one => one.textContent), ['Fermer']); // out of the status: a button is no news
  box.all('button')[0].click();
  assert.deepEqual([pressed, box.hidden], [['close'], true]);
  show(['look.fell'], []); assert.equal(box.all('button').length, 0); // nothing is left of the one before
  hide(); assert.equal(box.hidden, true);
});
test('Poly is offered with two buttons, in the order of the words', () => {
  const { page } = fakePage(), pressed: string[] = [], { show } = createNotice(fr), box = page.body.all('aside')[0];
  show(['offer.slow', 'offer.later'], [['offer.poly', () => pressed.push('Poly')], ['offer.keep', () => pressed.push('Texture')]]);
  assert.deepEqual(box.all('p').map(one => one.textContent), ['L’affichage saccade sur cet appareil. Passer en mode Poly ?', 'Tu peux changer dans Paramètres.']);
  assert.deepEqual(box.all('button').map(one => one.textContent), ['Passer en Poly', 'Garder Texture']);
  box.all('button')[1].click(); assert.deepEqual([pressed, box.hidden], [['Texture'], true]);
});
test('a notice waits for an open sheet to close: under it, nobody would hear it nor press it', () => {
  const { page } = fakePage(), { show, hide } = createNotice(fr), box = page.body.all('aside')[0], sheet = page.body.appendChild(page.createElement('dialog'));
  sheet.showModal(); show(['look.fell'], []); assert.equal(box.hidden, true);
  sheet.close(); assert.equal(box.hidden, false);
  hide(); sheet.showModal(); show(['look.fell'], []); hide(); sheet.close(); assert.equal(box.hidden, true); // what it said is over
  sheet.showModal(); show(['look.fell'], []); show(['offer.slow'], []); sheet.close(); assert.equal(box.all('p').map(one => one.textContent).join(), 'L’affichage saccade sur cet appareil. Passer en mode Poly ?'); // the last one alone
});
test('the news of the page are said in a place that never leaves it, only empty: a status that comes with its words is not read aloud', () => {
  const { page } = fakePage(), { line, tell } = createNews();
  document.body.append(line);
  const shown = page.body.all('p')[0], seen = () => [shown.textContent, shown.hidden, shown.attributes.role];
  assert.deepEqual(seen(), ['', false, 'status']);
  tell('Pas de réseau.'); assert.deepEqual(seen(), ['Pas de réseau.', false, 'status']);
  tell(''); assert.deepEqual(seen(), ['', false, 'status']);
});
