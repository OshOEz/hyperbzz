import assert from 'node:assert/strict';
import test, { afterEach, beforeEach, mock } from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from '../ui/dom.fake.ts';
import { createPanel } from './admin.ts';
import { readGround } from './ground.ts';

beforeEach(() => { mock.method(console, 'error', () => {}); mock.timers.enable({ apis: ['setTimeout'] }); });
afterEach(() => { mock.restoreAll(); mock.timers.reset(); });
const absent = async () => new Response('{"error":"not-found"}', { status: 404 }); // JSON too: it is not the data

test('a file that is not there is nothing, whether the server says so or the network fails', async () => {
  const none = { places: [], line: null, network: null, france: [], villages: [] };
  assert.deepEqual(await readGround(absent), none);
  assert.deepEqual(await readGround(async () => { throw new TypeError('no network'); }), none);
  assert.deepEqual((await readGround(async path => (path.endsWith('reseau.json') ? Response.json({ towns: {}, routes: [] }) : absent()))).network, { towns: {}, routes: [] });
});
test('the panel opens all the same, and says what is missing', async () => {
  fakePage();
  const report = { now: 0, server: { build: null, lineVersion: 1, startedAt: 0, size: 1, weather: { readAt: null, failingSince: null }, wrongKeys: 0, log: [] }, counts: { total: 0 }, bees: [], births: [], arrivals: [] };
  const { panel } = createPanel(fr, 'fr', await readGround(absent), async () => ({ status: 200, body: report }), () => true), node = panel as unknown as FakeNode;
  await new Promise(done => setImmediate(done));
  assert.equal(node.all('a').length, 4);
  for (const key of ['lineMissing', 'networkMissing', 'franceMissing', 'placesMissing', 'villagesMissing'] as const) assert.ok(node.textContent.includes(fr[`admin.${key}` as keyof typeof fr]), key);
  assert.ok(node.all('path').every(({ attributes: { d } }) => !d || d.startsWith('M'))); // no drawing out of nothing
});
