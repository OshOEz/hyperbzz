import assert from 'node:assert/strict';
import test, { afterEach, beforeEach, mock } from 'node:test';
import type { AdminReport } from '../../../commun/api.ts';
import type { Network } from '../../../commun/network.ts';
import { HOUR, MINUTE } from '../../../commun/sun.ts';
import france from '../../../referentiel/france.json' with { type: 'json' };
import reseau from '../../../referentiel/reseau.json' with { type: 'json' };
import hamlets from '../../../referentiel/villages-3d.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Answer } from '../net.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { createPanel } from './admin.ts';
import type { Ground } from './bees.ts';

const network = reseau as unknown as Network;

const NOW = Date.parse('2026-06-21T12:00Z');
const report: AdminReport = {
  now: NOW,
  server: { build: null, startedAt: NOW - 3 * HOUR, size: 48_000, weather: { readAt: NOW - 5 * MINUTE, failingSince: null }, wrongKeys: 3, log: [{ t: NOW, text: 'tick: <i>disk full</i>', error: true }] },
  counts: { total: 1, here: 0, flying: 0, resting: 1, arrived: 0, today: 1, week: 1 }, births: [], arrivals: [],
  bees: [{ id: 1, hive: 1, town: 'lyon', pseudo: '<b>Zoé</b>', sister: 1, phase: 'resting', halt: null, s: 42_000, since: NOW - 3 * HOUR, seenAt: NOW - 3 * HOUR, flown: false, visitAt: null }],
};

const settle = () => new Promise<void>(done => setImmediate(done));
function setup(first: Answer, map: Network | null = network) {
  const { page } = fakePage(), asked: string[] = [], next = { answer: first as Answer | null }, view = { hidden: false };
  const { panel, look } = createPanel(fr, 'fr', { journeys: new Map(), towns: [], network: map, france: france as Ground['france'], villages: hamlets as Ground['villages'] }, async (method, path, body) => { asked.push(`${method} ${path}${body ? ` ${JSON.stringify(body)}` : ''}`); if (!next.answer) throw new TypeError('no network'); if (path === 'admin/coverage') return { status: 500, body: { error: 'server' } }; if (path.startsWith('admin/bees/') && next.answer.status === 200) return { status: 404, body: { error: 'no-bee' } }; return path === 'admin/report' && next.answer.status === 200 ? ok : next.answer; }, () => view.hidden);
  const node = panel as unknown as ReturnType<typeof page.createElement>;
  return { page, node, asked, next, view, look, button: (text: string) => node.all('button').find(one => one.textContent === text)! };
}
const ok: Answer = { status: 200, body: report }, no: Answer = { status: 401, body: { error: 'no-session' } };
beforeEach(() => mock.timers.enable({ apis: ['setTimeout', 'Date'], now: NOW }));
afterEach(() => mock.timers.reset());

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
test('what a player typed is written as text', async () => {
  const { node } = setup(ok);
  await settle();
  assert.ok(node.textContent.includes('<b>Zoé</b>') && node.textContent.includes('<i>disk full</i>'));
  assert.ok(node.textContent.includes(`${fr['admin.wrongKeys']}3`));
  assert.ok(![...node.all('b'), ...node.all('i')].some(one => /Zoé|disk/.test(one.textContent)));
  assert.match(node.all('li').map(one => one.textContent).join(), /il y a 3 h 00.*km 42/);
});
test('no answer: the last report stays, and the page says so and tries again', async () => {
  const { node, asked, next } = setup(ok);
  await settle(); next.answer = null;
  mock.timers.tick(MINUTE); await settle();
  assert.ok(node.textContent.includes('Zoé') && node.textContent.includes(fr['error.offline']));
  next.answer = ok; mock.timers.tick(MINUTE); await settle();
  assert.deepEqual([asked.length, node.textContent.includes(fr['error.offline'])], [3, false]);
});
test('a closed session leaves nothing on the page', async () => {
  const { node, asked, next, button } = setup(ok);
  await settle(); next.answer = { status: 204, body: null };
  button(fr['admin.signOut']).click(); await settle();
  assert.equal(asked.at(-1), 'POST admin/logout');
  assert.ok(node.all('form').length === 1 && !node.textContent.includes('Zoé'));
  mock.timers.tick(HOUR); await settle(); assert.equal(asked.at(-1), 'POST admin/logout');
});
test('without the network, the panel says so and shows the rest', async () => {
  const { node } = setup(ok, null);
  await settle();
  assert.ok(node.textContent.includes(fr['admin.networkMissing']) && node.textContent.includes('Zoé'));
});
test('four views: the address says which one is seen, and the bees come first', async () => {
  const { node, page } = setup(ok), seen = () => node.all('div').filter(({ attributes, hidden }) => attributes.role === 'region' && !hidden).map(({ ariaLabel }) => ariaLabel), at = (hash: string) => { location.hash = hash; page.dispatchEvent(new Event('hashchange')); return seen(); };
  await settle();
  assert.deepEqual(node.all('a').map(one => (one as unknown as { href: string }).href), ['#abeilles', '#cartographie', '#villages', '#serveur']);
  assert.deepEqual([seen(), at('#serveur'), at('#cartographie'), at('#villages'), at('#nothing')], [[fr['admin.tab.bees']], [fr['admin.tab.server']], [fr['admin.tab.coverage']], [fr['admin.tab.villages']], [fr['admin.tab.bees']]]);
  assert.deepEqual(node.all('a').map(({ attributes }) => attributes['aria-current']), ['page', 'false', 'false', 'false']);
});
test('a session that ends while a card opens: the key is asked for', async () => {
  const { node, next, asked } = setup(ok);
  await settle(); next.answer = no;
  node.all('button').find(({ className }) => className === 'row')!.click(); await settle();
  assert.deepEqual([asked.at(-1), node.all('form').length, node.all('a').length], ['GET admin/bees/1', 1, 0]);
});
test('what is wrong with the server is seen from the other tabs', async () => {
  const { node } = setup(ok);
  await settle();
  const tab = node.all('a').at(-1)!, [badge] = tab.all('b');
  assert.deepEqual([badge.textContent, badge.ariaLabel], ['2', fr['admin.alerts'].replace('{count}', '2')]); // no version, and refused keys
});
test('Escape closes the card even after the map was dragged, which leaves the focus to the page; on every map, and only on the one that is seen', async () => {
  const { node, page } = setup(ok), escape = () => page.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' })), cards = () => node.all('section').filter(({ className }) => className === 'card').map(({ hidden }) => !hidden);
  const drag = (nth: number) => { const map = node.all('div').filter(({ className }) => className === 'stage')[nth].all('svg')[0]; for (const [type, clientX] of [['pointerdown', 50], ['pointermove', 90], ['pointerup', 90]] as const) map.dispatchEvent(Object.assign(new Event(type), { clientX, clientY: 60, pointerId: 1 })); page.activeElement = null; };
  const open = (name: string) => node.all('button').find(({ className }) => className === name)!.click();
  await settle();
  open('row'); await settle(); drag(0); assert.deepEqual(cards(), [true, false, false]);
  escape(); assert.deepEqual(cards(), [false, false, false]);
  open('row'); location.hash = '#cartographie'; page.dispatchEvent(new Event('hashchange'));
  open('route'); drag(1); assert.deepEqual(cards(), [true, true, false]);
  escape(); assert.deepEqual(cards(), [true, false, false]);
});
