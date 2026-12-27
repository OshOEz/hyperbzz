import assert from 'node:assert/strict';
import test, { afterEach, beforeEach, mock } from 'node:test';
import type { AdminReport } from '../../../commun/api.ts';
import type { Place } from '../../../commun/line.ts';
import { HOUR, MINUTE } from '../../../commun/sun.ts';
import places from '../../../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Answer } from '../net.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { createPanel, stopsOf } from './admin.ts';

const NOW = Date.parse('2026-06-21T12:00Z');
const report: AdminReport = {
  now: NOW,
  server: { build: null, lineVersion: 1, startedAt: NOW - 3 * HOUR, size: 48_000, backup: { count: 2, last: { at: NOW - HOUR, size: 47_000 } }, weather: { readAt: NOW - 5 * MINUTE, failingSince: null }, wrongKeys: 3, log: [{ t: NOW, text: 'tick: <i>disk full</i>' }] },
  hives: { total: 1, today: 1, week: 1, lastActivity: NOW, phases: { waiting: 1, flying: 0, night: 0, arrived: 0 }, recent: [{ pseudo: '<b>Zoé</b>', sister: 1, status: 'waiting', s: 42_000, seenAt: NOW - 3 * HOUR, flown: false, waitsSince: NOW - 2.2 * HOUR }] },
  line: { length: 317_804.8, counts: Array.from({ length: 32 }, (_, i) => Number(i === 4)) },
};

const settle = () => new Promise<void>(done => setImmediate(done));
function setup(first: Answer) {
  const { page } = fakePage(), asked: string[] = [], next = { answer: first as Answer | null }, view = { hidden: false };
  const { panel, look } = createPanel(fr, 'fr', [], async (method, path, body) => { asked.push(`${method} ${path}${body ? ` ${JSON.stringify(body)}` : ''}`); if (!next.answer) throw new TypeError('no network'); return method === 'GET' && next.answer.status === 200 ? ok : next.answer; }, () => view.hidden);
  const node = panel as unknown as ReturnType<typeof page.createElement>;
  return { node, asked, next, view, look, button: (text: string) => node.all('button').find(one => one.textContent === text)! };
}
const ok: Answer = { status: 200, body: report }, no: Answer = { status: 401, body: { error: 'no-session' } };
beforeEach(() => mock.timers.enable({ apis: ['setTimeout', 'Date'], now: NOW }));
afterEach(() => mock.timers.reset());

test('the towns of the way, far enough from each other to be written', () => {
  assert.deepEqual(stopsOf(places as Place[]).map(({ name }) => name), ['Lyon', 'Vienne', 'Valence', 'Montélimar', 'Orange', 'Cavaillon', 'Manosque', 'Valensole']);
  assert.deepEqual(stopsOf([]), []);
});
test('the report is read every minute, never while the page is hidden, and at once on the return', async () => {
  const { asked, view, look } = setup(ok);
  await settle(); assert.deepEqual(asked, ['GET admin/report']);
  mock.timers.tick(MINUTE - 1); assert.equal(asked.length, 1);
  mock.timers.tick(1); await settle(); assert.equal(asked.length, 2);
  view.hidden = true;
  mock.timers.tick(5 * HOUR); await settle(); look(); assert.equal(asked.length, 2);
  view.hidden = false; look(); await settle(); assert.equal(asked.length, 3);
  look(); assert.equal(asked.length, 3); // it has just been read
  mock.timers.tick(MINUTE); await settle(); assert.equal(asked.length, 4);
});
test('without a session: the key is asked for, sent once, and not kept in the page', async () => {
  const { node, asked, next } = setup(no);
  await settle();
  mock.timers.tick(HOUR); assert.equal(asked.length, 1); // nothing to read before the key
  const [form] = node.all('form'), [input] = node.all('input');
  assert.equal(node.all('dl').length, 0);
  input.value = 'a try'; next.answer = { status: 401, body: { error: 'bad-key' } };
  form.submit(); await settle();
  assert.deepEqual([asked[1], input.value], ['POST admin/session {"key":"a try"}', '']);
  assert.ok(node.textContent.includes(fr['error.bad-key']));
  input.value = 'another';
  next.answer = { status: 204, body: null }; form.submit(); next.answer = ok; await settle(); await settle();
  assert.equal(asked.at(-1), 'GET admin/report');
});
test('what a player typed is written as text, with what her wait costs', async () => {
  const { node } = setup(ok);
  await settle();
  assert.ok(node.textContent.includes('<b>Zoé</b>') && node.textContent.includes('<i>disk full</i>'));
  assert.ok(node.textContent.includes(`${fr['admin.wrongKeys']}3`));
  assert.equal(node.all('b').length + node.all('i').length, 0);
  assert.match(node.all('li').map(one => one.textContent).join(), /km 42.*née il y a 3 h 00.*café : 2.*2 h 12/);
});
test('no answer: the last report stays, and the page says so and tries again', async () => {
  const { node, asked, next } = setup(ok);
  await settle(); next.answer = null;
  mock.timers.tick(MINUTE); await settle();
  assert.ok(node.textContent.includes('Zoé') && node.textContent.includes(fr['error.offline']));
  next.answer = ok; mock.timers.tick(MINUTE); await settle();
  assert.deepEqual([asked.length, node.textContent.includes(fr['error.offline'])], [3, false]);
});
test('a copy on demand says how it went; a closed session leaves nothing on the page', async () => {
  const { node, asked, next, button } = setup(ok);
  await settle(); next.answer = { status: 500, body: { error: 'server' } };
  button(fr['admin.backup']).click(); await settle();
  assert.ok(node.textContent.includes(fr['admin.backupFailed']));
  next.answer = { status: 429, body: { error: 'too-soon' } };
  button(fr['admin.backup']).click(); await settle();
  assert.ok(node.textContent.includes(fr['error.too-soon']) && !node.textContent.includes(fr['admin.backupFailed']));
  next.answer = { status: 200, body: { count: 3, last: { at: NOW, size: 50_000 } } };
  button(fr['admin.backup']).click(); await settle();
  assert.ok(node.textContent.includes('Sauvegarde faite'));
  next.answer = { status: 204, body: null };
  button(fr['admin.signOut']).click(); await settle();
  assert.equal(asked.at(-1), 'POST admin/logout');
  assert.ok(node.all('form').length === 1 && !node.textContent.includes('Zoé'));
  mock.timers.tick(HOUR); await settle(); assert.equal(asked.at(-1), 'POST admin/logout');
});
