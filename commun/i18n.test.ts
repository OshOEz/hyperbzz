import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../traductions/en.json' with { type: 'json' };
import fr from '../traductions/fr.json' with { type: 'json' };
import { t, type Texts } from './i18n.ts';

test('fr and en have the same keys and the same placeholders', () => {
  assert.deepEqual(Object.keys(fr).sort(), Object.keys(en).sort());
  const holes = (s: string) => [...s.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();
  const texts: { fr: Texts; en: Texts } = { fr, en };
  for (const key of Object.keys(fr)) assert.deepEqual(holes(texts.fr[key]), holes(texts.en[key]), key);
});
test('t fills placeholders and refuses an unknown key', () => {
  assert.equal(t({ hi: '{n} km' }, 'hi', { n: 3 }), '3 km');
  assert.throws(() => t({}, 'nope'), /nope/);
});
test('t refuses an inherited key and a placeholder without a value', () => {
  assert.throws(() => t({}, 'toString'), /toString/);
  assert.throws(() => t({ hi: '{n} km' }, 'hi'), /hi.*\{n\}/);
});
