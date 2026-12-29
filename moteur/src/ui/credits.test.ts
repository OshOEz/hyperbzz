import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { createCredits, createSheet, followMoment } from './credits.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';

const settled = () => new Promise(done => { setImmediate(done); });
const open = () => {
  const { page } = fakePage(), sheet = createSheet(fr), dialog = page.body.all('dialog')[0];
  const read = (text: string) => sheet.read(body => { body.appendChild(document.createElement('p')).textContent = text; });
  return { sheet, dialog, read, text: () => (sheet.body as unknown as FakeNode).textContent };
};
test('what a value means, left open in flight, is not over the bulletin once she has landed', () => {
  const { sheet, dialog, read } = open(), follow = followMoment(sheet);
  follow('vision'); read('Le vent la pousse.');
  follow('vision');
  assert.equal(dialog.open, true); // it stays as long as it is true
  follow('sheet');
  assert.equal(dialog.open, false);
  read('0123 4567'); follow('sheet');
  assert.equal(dialog.open, true);
});
test('a closed sheet keeps nothing of the secret number', () => {
  const { dialog, read, text } = open();
  read('0123 4567'); assert.equal(text(), '0123 4567');
  dialog.close();
  assert.equal(text(), '');
});
test('the credits name Open-Meteo, with its link and its licence: nowhere else does the game say whose weather it shows', () => {
  for (const texts of [fr, en]) {
    const { page } = fakePage();
    createCredits(texts)();
    const [dialog] = page.body.all('dialog'), links = dialog.all('a') as (FakeNode & { href?: string })[], [weather, licence] = links;
    assert.equal(dialog.open, true);
    assert.match(weather.textContent, /Open-Meteo\.com/); assert.equal(weather.href, 'https://open-meteo.com/');
    assert.deepEqual([licence.textContent, licence.href], ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/']);
    for (const [channel, address] of [['Lofi Girl', 'https://www.youtube.com/@LofiGirl'], ['Neoncore FM', 'https://www.youtube.com/@NeoncoreFM']]) assert.equal(links.find(link => link.textContent === channel)?.href, address); // the sources of the radio
  }
});
test('the licences of the two QR code tools travel with the game, word for word, and the credits link to them', () => {
  for (const texts of [fr, en]) {
    const { page } = fakePage(); createCredits(texts)();
    const links = (page.body.all('a') as (FakeNode & { href?: string })[]).map(link => link.href);
    for (const [name, file] of [['uqr', 'licences/uqr-MIT.txt'], ['jsqr', 'licences/jsQR-Apache-2.0.txt']]) {
      assert.ok(links.includes(file), file);
      assert.equal(readFileSync(new URL(`../../public/${file}`, import.meta.url), 'utf8'), readFileSync(new URL(`../../../node_modules/${name}/LICENSE`, import.meta.url), 'utf8'));
    }
  }
});
/** Asks for a text that comes when the test says so. */
const slow = (sheet: ReturnType<typeof createSheet>) => {
  let answer!: (text: string) => void;
  sheet.load(new Promise<string>(done => { answer = done; }), (body, found) => { body.appendChild(document.createElement('p')).textContent = found; });
  return async (text: string) => { answer(text); await settled(); };
};
test('a sheet that waits for the server opens at once and says so, then shows what came', async () => {
  const { sheet, dialog, text } = open(), answer = slow(sheet);
  assert.deepEqual([dialog.open, text()], [true, fr['news.wait']]);
  await answer('Carnet'); assert.deepEqual([dialog.open, text()], [true, 'Carnet']);
});
test('an answer nobody waits for any more is dropped: the sheet was closed, or asks for something else', async () => {
  const { sheet, dialog, text } = open(), late = slow(sheet);
  dialog.close();
  await late('Carnet'); assert.deepEqual([dialog.open, text()], [false, '']); // or it would open over a replay
  const first = slow(sheet), second = slow(sheet);
  await first('Étape 1'); assert.equal(text(), fr['news.wait']);
  await second('Étape 2'); await first('Étape 1'); assert.equal(text(), 'Étape 2');
  const before = slow(sheet); dialog.close(); const after = slow(sheet); // opened again: the first answer is not the one it waits for
  await before('Étape 1'); assert.equal(text(), fr['news.wait']);
  await after('Étape 2'); assert.equal(text(), 'Étape 2');
});
test('the second touch of a double touch does not close the sheet that has just opened', t => {
  let now = 5000; t.mock.method(performance, 'now', () => now);
  const { dialog, read } = open();
  read('Carnet'); now += 300; dialog.click(); assert.equal(dialog.open, true);
  now += 1000; dialog.click(); assert.equal(dialog.open, false); // beside it, on purpose
});
