import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage } from './dom.fake.ts';
import { createNotice } from './notice.ts';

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
