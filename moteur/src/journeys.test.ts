import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test, { mock } from 'node:test';
import type { Brief } from '../../commun/api.ts';
import en from '../../traductions/en.json' with { type: 'json' };
import fr from '../../traductions/fr.json' with { type: 'json' };
import { ROUTES, briefS, createJourneys, daysFrom } from './journeys.ts';

const disk = async <T>(path: string): Promise<T> => JSON.parse(readFileSync(new URL(`../../referentiel/${path}`, import.meta.url), 'utf8'));

test('every journey says where it leaves each of its lines: its length is known before its files are read', async () => {
  const { load } = createJourneys(disk);
  for (const { id, parts } of ROUTES.values()) assert.ok(Math.abs(parts.reduce((sum, { from, to }) => sum + to! - from, 0) - (await load(id)).line.length) < 1, id);
  assert.deepEqual([daysFrom(fr, 'lyon'), daysFrom(fr, 'saint-etienne'), daysFrom(en, 'saint-etienne'), daysFrom(fr, 'ajaccio')], ['3\u00a0jours environ', '4\u00a0jours environ', 'about 4\u00a0days', '']);
});
test('all that a journey flies over has its words, in both languages: a department without a name stops the page', async () => {
  const { load } = createJourneys(disk), missing = new Set<string>();
  for (const town of ROUTES.keys()) for (const { department, nature } of (await load(town)).places) for (const key of [department && `department.${department}`, nature && `nature.${nature}`]) if (key) for (const texts of [fr, en]) if (!Object.hasOwn(texts, key)) missing.add(key);
  assert.deepEqual([...missing], []);
});
test('a line that two journeys share is read once, a journey is joined once, and the villages of both are known', async () => {
  const asked: string[] = [], { load, known, sites } = createJourneys(<T>(path: string) => { asked.push(path); return disk<T>(path); });
  assert.equal(known('saint-etienne'), undefined);
  const first = await load('saint-etienne'), lyon = await load('lyon');
  assert.deepEqual([asked.length, new Set(asked).size, known('saint-etienne') === first, known('lyon') === lyon], [8, 8, true, true]);
  assert.ok(sites.longes && sites.valence);
});
test('what has failed is asked for again, five seconds later', async t => {
  mock.timers.enable({ apis: ['setTimeout'] }); t.after(() => mock.timers.reset());
  let down = true; const { load } = createJourneys(<T>(path: string) => (down ? Promise.reject<T>(new Error('no network')) : disk<T>(path)));
  await assert.rejects(load('lyon')); down = false; await assert.rejects(load('lyon'));
  mock.timers.tick(5000); assert.equal((await load('lyon')).id, 'lyon');
});
test('a bee that is not on show flies on from her last news to her halt, and one at rest stays there', () => {
  const villages = [{ id: 'a', s: 60_000, name: 'Ici', place: '' }], brief = (facts: Partial<Brief>) => briefS({ km: 20, halt: 'Ici', landsAt: 1000, ...facts } as Brief, { villages }, 0, 500);
  assert.deepEqual([brief({}), brief({ landsAt: null }), brief({ halt: null }), brief({ landsAt: 0 }), brief({ landsAt: 250 })], [40_000, 20_000, 20_000, 60_000, 60_000]);
});
