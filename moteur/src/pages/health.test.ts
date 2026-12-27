import assert from 'node:assert/strict';
import test from 'node:test';
import type { AdminReport } from '../../../commun/api.ts';
import { DAY, HOUR, MINUTE } from '../../../commun/sun.ts';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from '../ui/dom.fake.ts';
import { createHealth, signsOf } from './health.ts';
import { createWords } from './words.ts';

const NOW = Date.parse('2026-06-21T12:00Z'), words = createWords(fr, 'fr');
const well: AdminReport['server'] = { build: '20260620-221500-1444ad9', lineVersion: 3, startedAt: NOW - 26 * HOUR, size: 48_000_000, weather: { readAt: NOW - 5 * MINUTE, failingSince: null }, wrongKeys: 0, log: [] };
const days = (counts: Record<string, number>) => Array.from({ length: 30 }, (_, i) => new Date(NOW - (29 - i) * DAY).toISOString().slice(0, 10)).map(day => ({ day, count: counts[day] ?? 0 }));
const report = (server: Partial<AdminReport['server']> = {}, births = days({}), arrivals = days({})) => ({ now: NOW, server: { ...well, ...server }, births, arrivals }) as AdminReport;
const alerts = (server: Partial<AdminReport['server']>) => signsOf(words, report(server)).filter(({ alert }) => alert).map(({ name }) => name);

test('all is well: six cards, and none in alert', () => {
  const signs = signsOf(words, report());
  assert.deepEqual(alerts({}), []);
  assert.deepEqual(signs.map(({ value }) => value.replace(/[\u202f\u00a0]/g, ' ')), ['1444ad9', '1 j 2 h', '48 Mo', 'il y a 5 min', '0', '3']);
  assert.match(signs[0].note, /20 juin/); // since when
});
test('an alert says why: a weather never read, too old or failing, a key refused, a version nobody knows', () => {
  const weather = fr['admin.weather'];
  assert.deepEqual(alerts({ weather: { readAt: null, failingSince: null } }), [weather]);
  assert.deepEqual(alerts({ weather: { readAt: NOW - 2 * HOUR, failingSince: null } }), []);
  assert.deepEqual(alerts({ weather: { readAt: NOW - 2 * HOUR - 1, failingSince: null } }), [weather]);
  assert.deepEqual(alerts({ weather: { readAt: NOW, failingSince: NOW - MINUTE } }), [weather]);
  assert.deepEqual(alerts({ wrongKeys: 1 }), [fr['admin.wrongKeys']]);
  assert.deepEqual(alerts({ build: null }), [fr['admin.build']]);
  for (const server of [{ weather: { readAt: null, failingSince: null } }, { wrongKeys: 2 }, { build: null }]) assert.ok(signsOf(words, report(server)).find(({ alert }) => alert)!.note);
});
test('thirty days in bars, the figures written, and the total of each', () => {
  fakePage();
  const made = createHealth(words, async () => {}), view = made.view as unknown as FakeNode;
  made.show(report({}, days({ '2026-06-21': 3, '2026-06-01': 1 }), days({ '2026-06-20': 2 })));
  const [births, arrivals] = view.all('ol').filter(({ className }) => className === 'bars'), bars = births.all('li');
  assert.deepEqual([bars.length, arrivals.all('li').length], [30, 30]);
  assert.match(bars.at(-1)!.textContent, /21 juin.*3/); assert.match(bars[9].textContent, /1 juin.*1/);
  assert.deepEqual([bars.at(-1)!, bars[9], bars[0]].map(one => one.all('i')[0].style.height), ['100%', '33.3%', '0%']);
  assert.ok(view.textContent.includes(words.say('daysTotal', { count: 4 })));
});
test('the journal: the last line first, the faults marked, and a filter that stays', () => {
  fakePage();
  const made = createHealth(words, async () => {}), view = made.view as unknown as FakeNode, [field] = view.all('input'), rows = () => view.all('ol').find(({ className }) => className === 'log')!.all('li');
  const log = [{ t: NOW, text: 'all is well', error: false }, { t: NOW + 1, text: 'tick: <i>Disk full</i>', error: true }];
  made.show(report({ log }));
  assert.deepEqual(rows().map(({ className, textContent }) => [className, /Disk/.test(textContent)]), [['error', true], ['', false]]);
  assert.ok(rows()[0].textContent.includes(fr['admin.fault'])); // not by its colour alone
  field.value = 'DISK'; field.dispatchEvent(new Event('input')); assert.equal(rows().length, 1);
  made.show(report({ log: [...log, { t: NOW + 2, text: 'disk mended', error: false }] })); assert.equal(rows().length, 2);
  field.value = 'nothing'; field.dispatchEvent(new Event('input'));
  assert.ok(rows().length === 0 && view.textContent.includes(fr['admin.noLine']));
});
