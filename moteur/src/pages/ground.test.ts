import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test, { afterEach, beforeEach, mock } from 'node:test';
import { readJourneys } from '../../../serveur/journeys.ts';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from '../ui/dom.fake.ts';
import { createPanel } from './admin.ts';
import { readGround } from './ground.ts';

beforeEach(() => { mock.method(console, 'error', () => {}); mock.timers.enable({ apis: ['setTimeout'] }); });
afterEach(() => { mock.restoreAll(); mock.timers.reset(); });
const absent = async () => new Response('{"error":"not-found"}', { status: 404 }); // JSON too: it is not the data

test('a file that is not there is nothing, whether the server says so or the network fails', async () => {
  const none = { journeys: new Map(), towns: [], network: null, france: [], villages: [] };
  assert.deepEqual(await readGround(absent), none);
  assert.deepEqual(await readGround(async () => { throw new TypeError('no network'); }), none);
  assert.deepEqual((await readGround(async path => (path.endsWith('reseau.json') ? Response.json({ towns: {}, routes: [] }) : absent()))).network, { towns: {}, routes: [] });
});
test('the journeys are those of the server, and one line that is not there takes only its own away', async () => {
  const from = (lost: string) => async (path: string) => (path.includes(lost) ? absent() : new Response(readFileSync(join(import.meta.dirname, '../../..', path)))), lengths = ({ journeys }: Awaited<ReturnType<typeof readGround>>) => [...journeys].map(([town, { line }]) => [town, line.length]);
  const known = readJourneys(), whole = await readGround(from('nothing'));
  assert.deepEqual(lengths(whole), [...known].map(([town, { line }]) => [town, line.length]));
  assert.deepEqual(whole.journeys.get('saint-etienne')!.places, known.get('saint-etienne')!.places);
  assert.deepEqual([...(await readGround(from('saint-etienne-vienne/ligne'))).journeys.keys()].includes('saint-etienne'), false);
  const nameless = await readGround(from('lyon-valensole/lieux')); // no names, but still a way to draw
  assert.deepEqual([nameless.journeys.get('lyon')!.places, nameless.journeys.get('lyon')!.line.length], [[], known.get('lyon')!.line.length]);
});
test('the panel opens all the same, and says what is missing', async () => {
  fakePage();
  const report = { now: 0, server: { build: null, startedAt: 0, size: 1, weather: { readAt: null, failingSince: null }, wrongKeys: 0, log: [] }, counts: { total: 0 }, bees: [], births: [], arrivals: [] };
  const { panel } = createPanel(fr, 'fr', await readGround(absent), async () => ({ status: 200, body: report }), () => true), node = panel as unknown as FakeNode;
  await new Promise(done => setImmediate(done));
  assert.equal(node.all('a').length, 4);
  for (const key of ['lineMissing', 'networkMissing', 'franceMissing', 'placesMissing', 'villagesMissing'] as const) assert.ok(node.textContent.includes(fr[`admin.${key}` as keyof typeof fr]), key);
  assert.ok(node.all('path').every(({ attributes: { d } }) => !d || d.startsWith('M'))); // no drawing out of nothing
});
