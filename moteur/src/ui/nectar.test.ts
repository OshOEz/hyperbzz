import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from './dom.fake.ts';
import { BIG_SIGN, cellsOf, createComb, createMeter, writeText } from './nectar.ts';

const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);
test('ten cells, filled one after the other, and what the flight takes comes off the last ones', () => {
  const full = (energy: number, cost = 0) => cellsOf(energy, cost).map(cell => Number(cell.full.toFixed(3))), left = (energy: number, cost = 0) => cellsOf(energy, cost).map(cell => Number(cell.left.toFixed(3)));
  assert.deepEqual(full(100), Array(10).fill(1)); assert.deepEqual(full(0), Array(10).fill(0));
  assert.deepEqual(full(71), [1, 1, 1, 1, 1, 1, 1, 0.1, 0, 0]);
  assert.deepEqual(left(71, 24), [1, 1, 1, 1, 0.7, 0, 0, 0, 0, 0]);
  near(cellsOf(8)[0].full, 0.8);
  assert.deepEqual(left(20, 30), Array(10).fill(0)); // never less than nothing
});
test('the comb is drawn again only when a number changes, and hatches only what leaves', () => {
  fakePage();
  const { node, show } = createComb(), drawn = node as unknown as FakeNode, count = (what: string) => drawn.innerHTML.split(what).length - 1;
  show(71); assert.deepEqual([count('class="room"'), count('class="empty"'), count('url(#')], [8, 2, 0]);
  show(71, 24); assert.equal(count('url(#'), 4);
  drawn.innerHTML = 'untouched'; show(71, 24); assert.equal(drawn.innerHTML, 'untouched');
});
test('a gauge says its name, its bounds and where it is', () => {
  fakePage();
  const { box, show } = createMeter('Nectar'); show(71, 24);
  assert.deepEqual((box as unknown as FakeNode).attributes, { role: 'meter', 'aria-label': 'Nectar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': '71' });
});
test('a text shows its pictures, and says « de nectar » where it is asked to', () => {
  const { page } = fakePage(), node = page.createElement('p'), write = (text: string, ...more: string[]) => writeText(node as unknown as Element, text, ...more), pictures = () => node.all('span').filter(span => span.innerHTML);
  write('Il manque 1\u00a0¤ : à portée', 'de nectar');
  assert.deepEqual([node.textContent, pictures().length], ['Il manque 1\u00a0de nectar : à portée', 1]);
  const [kept] = pictures(); write('Il manque 1\u00a0¤ : à portée', 'de nectar'); assert.equal(pictures()[0], kept); // nothing has changed
  write('Nectar 64\u00a0¤.'); assert.equal(node.textContent, 'Nectar 64\u00a0.');
  write('Vers ⌂Arc-en-Cire'); assert.deepEqual([node.textContent, pictures()[0].innerHTML.includes('class="hive"')], ['Vers Arc-en-Cire', true]);
  write('71\u00a0¤', '', BIG_SIGN); assert.equal(pictures()[0].innerHTML, BIG_SIGN);
  assert.deepEqual((write('À portée : une halte, ⌂Arc-en-Cire. 24 km, 24\u00a0¤, déjà visité'), node.all('span').filter(({ className }) => className === 'together').map(({ textContent }) => textContent)), ['Arc-en-Cire.', '24\u00a0']); // what no line cuts
  write('Valensole'); write('⌂Valensole'); assert.equal(pictures().length, 1); // the letters are the same, the picture is new
  write(''); assert.equal(node.textContent, '');
});
test('no text for the player speaks of energy or of points any more', () => {
  for (const texts of [fr, en]) for (const [key, text] of Object.entries(texts)) if (!key.startsWith('admin.') && key !== 'sheet.highest') assert.doesNotMatch(text.replace(/\{\w+\}/g, ''), /énergie|energy|(?<!\p{L})(?:points?|pts)(?!\p{L})/iu, key);
});
