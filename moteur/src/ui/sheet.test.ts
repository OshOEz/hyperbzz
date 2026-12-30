import assert from 'node:assert/strict';
import test from 'node:test';
import places from '../../../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { StageSheet } from '../../../commun/api.ts';
import type { Flight } from '../../../commun/flight.ts';
import type { Texts } from '../../../commun/i18n.ts';
import type { ChosenMoment, Slot } from '../../../commun/moments.ts';
import { HOUR } from '../../../commun/sun.ts';
import { CALM } from '../../../commun/weather.ts';
import { fakePage } from './dom.fake.ts';
import { answered, createRead, momentWords, writeSheet } from './sheet.ts';

const T = Date.parse('2026-06-21T04:04Z');
const moment = (slot: Slot, facts: Partial<ChosenMoment> = {}): ChosenMoment => ({ slot, t: T, s: 100_000, speed: 25, weather: { ...CALM, temperature: 21.4, code: 80 }, place: 'Montélimar', kind: null, nature: null, note: 5, ...facts });
const sheet: StageSheet = {
  title: { stage: 3, from: 'Valence', to: 'Montélimar' }, km: 46.2, hours: 9.2, wokenAt: T, average: 5.02, max: 19.4, wind: -20.3, finds: [],
  moments: [moment('wake', { place: 'Valence' }), moment('sky', { t: T + 5 * HOUR }), moment('landing', { t: T + 9.2 * HOUR, s: 146_200 })],
};
const say = (m: ChosenMoment) => momentWords(fr, m, 2, 300_000);

test('each moment says why it was chosen', () => {
  assert.equal(say(moment('wake')), 'Elle part');
  assert.equal(momentWords(fr, moment('wake'), 1, 300_000), 'L’Envol'); // her very first one
  assert.equal(say(moment('peak', { speed: 48.4 })), 'Une pointe\u00a0: 48 km/h');
  assert.equal(say(moment('sky')), 'Rare ces jours-ci\u00a0: averses');
  assert.equal(say(moment('landing')), 'Elle arrive à l’auberge');
  assert.equal(say(moment('landing', { s: 300_000 })), 'Elle arrive au bout de la ligne');
});
test('a place says what it is, a remarkable building by its nature', () => {
  const place = (kind: ChosenMoment['kind'], nature: string | null = null) => say(moment('place', { kind, nature }));
  assert.deepEqual([place('commune'), place('water'), place('relief'), place('building'), place('building', 'Château'), place('building', 'Eglise')],
    ['Une commune', 'De l’eau', 'Un grand relief', 'Un grand bâtiment', 'Un château', 'Une église']);
});
test('every slot, every kind and every nature the line has are said in both languages', () => {
  const slots: Record<Slot, true> = { wake: true, peak: true, sky: true, place: true, landing: true, find: true, fight: true, highest: true, middle: true };
  for (const texts of [fr, en]) {
    for (const slot of Object.keys(slots) as Slot[]) assert.ok(momentWords(texts, moment(slot, { kind: 'commune' }), 2, 1e6));
    for (const { kind, nature = null } of places as { kind: string; nature?: string }[]) assert.ok(momentWords(texts, moment('place', { kind: kind as 'water', nature }), 2, 1e6));
  }
});

function written(texts: Texts, changes: Partial<StageSheet> = {}) {
  const { page } = fakePage(), shown: unknown[][] = [];
  writeSheet(texts, texts === fr ? 'fr' : 'en', 300_000, page.body as never, 'Lucie 2', { ...sheet, ...changes }, (...what) => { shown.push(what); });
  return { page, shown, text: page.body.textContent.replaceAll('\u00a0', ' ') };
}
test('the sheet writes the title, the numbers and the moments', () => {
  const { text, page } = written(fr);
  for (const part of ['Lucie 2, étape 3', 'Valence – Montélimar', '21 juin', '47 km, 9 h 12 de vol', 'Départ6 h 04', 'Vitesse moyenne5 km/h', 'Vitesse maximale19 km/h', '20 km/h de face', '11 h 04', 'Rare ces jours-ci : averses', '21 °C, averses']) assert.ok(text.includes(part), `${part} in ${text}`);
  assert.equal(page.body.all('button').length, 3);
  assert.ok(written(fr, { wind: 14 }).text.includes('14 km/h dans le dos') && written(fr, { wind: -0.3 }).text.includes('aucun'));
  assert.ok(written(en).text.includes('Lucie 2, stage 3') && written(en).text.includes('21 June'));
});
test('what she found that day has its line, and there is none for a day without a find', () => {
  const find = (item: string) => ({ t: T, s: 1000, speed: 25, weather: CALM, item, place: null });
  assert.ok(written(fr, { finds: [find('acc-botte'), find('acc-canotier')] }).text.includes('Trouvé au bord du cheminBottes de pluie, Canotier à ruban lavande'));
  assert.ok(!written(fr).text.includes('Trouvé'));
});
test('under what a place is, its own name; without one, the commune under her; without a commune, nothing', () => {
  const name = (facts: Partial<ChosenMoment>) => written(fr, { moments: [moment('place', facts)] }).page.body.all('button')[0].all('i').map(node => node.textContent);
  assert.deepEqual(name({ kind: 'water', place: 'le Rhône' }), ['le Rhône']);
  assert.deepEqual(name({ kind: 'building', nature: 'Château', place: 'Montélimar' }), ['Montélimar']); // `chooseMoments` gives the commune of a place without a name
  assert.deepEqual(name({ kind: 'relief', place: null }), []);
});
test('a stage that ends in the commune it left says it once, and one without a commune says none', () => {
  assert.ok(!written(fr, { title: { stage: 1, from: 'Lyon', to: 'Lyon' } }).text.includes('–'));
  assert.ok(!written(fr, { title: { stage: 1, from: null, to: null } }).text.includes('null'));
});
test('a touch on a moment gives its sample to the replay: the landing at rest, the others in flight', () => {
  const { page, shown } = written(fr);
  for (const button of page.body.all('button')) button.click();
  assert.deepEqual(shown.map(([sample, landed]) => [(sample as ChosenMoment).t, landed]), [[T, false], [T + 5 * HOUR, false], [T + 9.2 * HOUR, true]]);
  assert.equal(String(shown[1][2]).replaceAll('\u00a0', ' '), '21 juin, 11 h 04. Rare ces jours-ci : averses. Montélimar');
});
test('the sheet that this device has read is the one of her last departure, and it is known again after a reload', () => {
  fakePage();
  const read = createRead();
  assert.equal(read.has(T), false);
  read.add(T);
  assert.deepEqual([read.has(T), read.has(T + HOUR), createRead().has(T), localStorage.getItem('hyperbzz.sheet')], [true, false, true, String(T)]);
});
test('a sheet is read once it came, or when there is none to wait for: never while the server still has her in the air', () => {
  const flying = { phase: 'flying', stage: 2 } as Flight, resting = { phase: 'resting', stage: 2 } as Flight;
  assert.deepEqual(answered('no-sheet', 2, flying), { read: false, wrong: 'no-sheet' }); // the page saw her land first: the sheet is coming
  assert.deepEqual(answered('no-sheet', 2, resting), { read: true, wrong: 'never-sheet' }); // the button goes to the choice, and nothing says to try again
  assert.deepEqual(answered(sheet, 2, resting), { read: true, wrong: null });
  assert.deepEqual(answered(sheet, 2, flying), { read: true, wrong: null }); // the sheet itself says that she has landed
  for (const flight of [flying, resting, undefined]) assert.deepEqual(answered('offline', 2, flight), { read: false, wrong: 'offline' });
  for (const code of ['server', 'no-hive']) assert.deepEqual(answered(code, 2, resting), { read: false, wrong: code }); // nobody has read it: it is offered again
  assert.deepEqual(answered('no-sheet', 1, flying), { read: false, wrong: 'never-sheet' }); // an old one, from the logbook
});
test('a storage that is refused breaks nothing: what was read is known as long as the page', () => {
  fakePage();
  const refuse = () => { throw new DOMException('refused', 'SecurityError'); };
  Object.defineProperty(globalThis, 'localStorage', { value: { getItem: refuse, setItem: refuse }, configurable: true });
  const read = createRead();
  read.add(T);
  assert.deepEqual([read.has(T), createRead().has(T)], [true, false]);
});
