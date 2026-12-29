import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { LogLine } from '../../../commun/api.ts';
import { DAY, HOUR } from '../../../commun/sun.ts';
import { CALM } from '../../../commun/weather.ts';
import { fakePage } from './dom.fake.ts';
import { lineWords, writeLogbook } from './logbook.ts';

const T = Date.parse('2026-06-21T04:04Z');
const line = (kind: LogLine['kind'], t = T, facts: Partial<LogLine> = {}): LogLine => ({ kind, t, stage: 1, name: 'Orange', sample: { t, s: 1000, speed: 52.3, weather: { ...CALM, code: 95 } }, ...facts });
const rest = (t: number, days: number) => line('rest', t, { name: null, sample: null, days });

test('each line is a sentence, in both languages', () => {
  assert.deepEqual([line('wake'), line('wake', T, { stage: 2 }), line('department', T, { name: '26' }), line('city'), line('sky'), line('record'), line('landed'), line('arrived'), rest(T, 1), rest(T, 2)].map(x => lineWords(fr, 'fr', x)), [
    'L’Envol\u00a0: Orange', 'Elle part\u00a0: Orange', 'Nouveau département\u00a0: Drôme', 'Elle survole Orange', 'Le ciel change\u00a0: orage', 'Record de vitesse\u00a0: 52 km/h', 'Elle arrive à l’auberge\u00a0: Orange', 'Elle arrive au bout de la ligne\u00a0: Orange', 'Un jour de repos', '2 jours de repos']);
  assert.deepEqual([fr, en].map(texts => lineWords(texts, 'fr', line('find', T, { name: 'acc-bob' }))), ['Elle trouve\u00a0: Bob', 'She finds: Bucket hat']);
  for (const kind of ['wake', 'city', 'sky', 'record', 'landed', 'arrived'] as const) assert.ok(lineWords(en, 'en', line(kind)));
  assert.equal(lineWords(fr, 'fr', line('wake', T, { name: null })), 'L’Envol'); // no commune there
  const won = (['level', 'card', 'item'] as const).map((kind, i) => line(kind, T, { name: ['2', 'le-havre', 'acc-bob'][i], sample: null }));
  assert.deepEqual(won.map(x => lineWords(fr, 'fr', x)), ['Niveau supérieur\u00a0: Voyageuse', 'Une carte d’identité\u00a0: Marie, au Havre', 'Dans le Sac à dos\u00a0: Bob']);
  assert.deepEqual(won.map(x => lineWords(en, 'en', x)), ['Level up: Traveller', 'An identity card: Marie, in Le Havre', 'In the Backpack: Bucket hat']);
});

function written(lines: LogLine[]) {
  const { page } = fakePage(), shown: unknown[][] = [], sheets: number[] = [];
  writeLogbook(fr, 'fr', page.body as never, 'Mélissa', lines, (...what) => { shown.push(what); }, stage => { sheets.push(stage); });
  return { page, shown, sheets, buttons: page.body.all('button').map(b => b.textContent.replaceAll('\u00a0', ' ')), days: page.body.all('h3').map(h => h.textContent) };
}
const twoDays = [line('wake'), line('city', T + HOUR), line('landed', T + 9 * HOUR), rest(T + DAY, 2), line('wake', T + 3 * DAY, { stage: 2 }), line('landed', T + 3 * DAY + HOUR, { stage: 2 })];
test('the last day comes first, its lines in the order she flew them, with the way to its sheet once it is over', () => {
  const { page, days, buttons } = written(twoDays);
  assert.equal(page.body.all('h2')[0].textContent, 'Carnet de bord\u00a0: Mélissa');
  assert.deepEqual(days, ['24 juin', '22 juin', '21 juin']);
  assert.deepEqual(buttons, ['6 h 04Elle part : Orange', '7 h 04Elle arrive à l’auberge : Orange', 'Feuille de l’étape 2', '6 h 04L’Envol : Orange', '7 h 04Elle survole Orange', '15 h 04Elle arrive à l’auberge : Orange', 'Feuille de l’étape 1']);
});
test('a touch on a line replays it, and the last button opens the sheet of the day', () => {
  const { page, shown, sheets } = written(twoDays);
  for (const button of page.body.all('button')) button.click();
  assert.deepEqual(shown.map(([sample, landed]) => [(sample as { t: number }).t, landed]), [[T + 3 * DAY, false], [T + 3 * DAY + HOUR, true], [T, false], [T + HOUR, false], [T + 9 * HOUR, true]]);
  assert.deepEqual(sheets, [2, 1]);
});
test('before her first flight the logbook says that it is empty', () => {
  const { page, buttons } = written([]);
  assert.deepEqual([buttons, page.body.textContent.includes(fr['logbook.empty'])], [[], true]);
});
