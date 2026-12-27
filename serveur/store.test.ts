import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import type { StageSheet } from '../commun/api.ts';
import { FRESH } from '../commun/draws.ts';
import type { Flight, Sample } from '../commun/flight.ts';
import { CALM } from '../commun/weather.ts';
import type { Database } from './database.ts';
import { freshDatabase } from './database.fake.ts';
import { VERSIONS, openStore } from './store.ts';

const T = Date.parse('2026-06-21T07:52:03.456Z');
const newborn: Flight = { phase: 'resting', s: 0, t: T, stage: 0, wokenAt: null, landing: null, destination: null, free: false, energy: 100 };
const flying: Flight = { phase: 'flying', s: 417.123456789, t: T + 60_000, stage: 1, wokenAt: T, landing: null, destination: 61_000.5, free: true, energy: 73.5 };
const sample: Sample = { t: T, s: 0.1 + 0.2, speed: 25.000000001, weather: { ...CALM, windSpeed: 1 / 3 } };
const wake = { kind: 'wake', t: T, s: 0 } as const;
const fresh = async () => openStore(await freshDatabase());

test('a hive is found by its hash, with its first bee', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', 3, newborn);
  assert.equal(await store.hiveOf('hash'), hive);
  assert.equal(await store.hiveOf('other'), undefined);
  const { id, ...bee } = await store.bee(hive);
  assert.equal(typeof id, 'number');
  assert.deepEqual(bee, { pseudo: 'Miellette', sister: 1, lineVersion: 3, flight: newborn, outfit: [], draws: FRESH });
  await assert.rejects(store.addHive('hash', 'Autre', 3, newborn));
  await assert.rejects(store.bee(hive + 1), /no hive/);
});
test('a hive is never born without its bee', async () => {
  const store = await fresh();
  await assert.rejects(store.addHive('hash', 'Miellette', 3, { ...newborn, energy: null as never }), /null value/);
  assert.equal(await store.hiveOf('hash'), undefined);
});
test('a stored sample is never rewritten', async () => {
  const store = await fresh(), bee = (await store.bee(await store.addHive('hash', 'Miellette', 1, newborn))).id;
  await store.addSample(bee, sample);
  await assert.rejects(store.addSample(bee, { ...sample, s: 9 }), /duplicate key/);
  assert.deepEqual(await store.samples(bee), [sample]);
});
test('the lines still being flown, without those of the bees that have arrived', async () => {
  const store = await fresh();
  assert.deepEqual(await store.linesFlown(), []);
  await store.addHive('a', 'Miellette', 2, newborn); await store.addHive('b', 'Miellette', 2, flying); await store.addHive('c', 'Miellette', 1, flying);
  await store.addHive('d', 'Miellette', 7, { ...flying, phase: 'arrived' });
  assert.deepEqual(await store.linesFlown(), [1, 2]);
});
test('a step is written whole, or not at all', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', 1, newborn), { id } = await store.bee(hive);
  assert.deepEqual(await store.flying(), []);
  await store.save(id, { flight: flying, samples: [sample], events: [wake] });
  assert.deepEqual([(await store.bee(hive)).flight, await store.samples(id), await store.events(hive), await store.flying()], [flying, [sample], [wake], [hive]]);
  await assert.rejects(store.save(id, { flight: newborn, samples: [{ ...sample, t: T + 1 }], events: [{ kind: 'landed', t: T + 1, s: 1 }, wake] }), /duplicate key/);
  assert.deepEqual([(await store.bee(hive)).flight, await store.samples(id), await store.events(hive)], [flying, [sample], [wake]]);
  await store.save(id, { flight: newborn, samples: [], events: [] });
  assert.deepEqual((await store.bee(hive)).flight, newborn);
});
test('a draw and what it put on her way, a find and what it feeds her: both, or neither', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', 1, { ...flying, energy: 95 }), { id } = await store.bee(hive), draws = { ...FRESH, empty: 2 };
  await assert.rejects(store.saveDraws(id, draws, { t: T, kind: null as never, item: null, spot: null }));
  assert.deepEqual((await store.bee(hive)).draws, FRESH);
  await store.saveDraws(id, draws, { t: T, kind: 'object', item: 'hat', spot: 'tree' }); await store.saveDraws(id, draws);
  assert.deepEqual([(await store.bee(hive)).draws, (await store.encounters(id)).map(({ id, ...met }) => met)], [draws, [{ t: T, kind: 'object', item: 'hat', spot: 'tree' }]]);
  const find = { ...sample, item: 'hat', place: null };
  await store.addFind(hive, id, find, 3);
  await assert.rejects(store.addFind(hive, id, find, 1), /duplicate key/);
  assert.equal((await store.bee(hive)).flight.energy, 98);
  await store.addFind(hive, id, { ...find, item: 'bag', t: T + 1 }, 3);
  assert.deepEqual([(await store.bee(hive)).flight.energy, await store.finds(hive), await store.finds(hive, id + 1)], [100, [find, { ...find, item: 'bag', t: T + 1 }], []]);
});
test('everything is there when the server starts again, the last weather of each cell too', async () => {
  const db = await freshDatabase(), first = await openStore(db), hive = await first.addHive('hash', 'Miellette', 1, flying);
  await first.saveWeather({ cell: '45.8,4.8', start: T, hours: [CALM] }, T);
  await first.saveWeather({ cell: '45.8,4.8', start: T, hours: [CALM, sample.weather] }, T + 1);
  const again = await openStore(db);
  assert.deepEqual((await again.bee(hive)).flight, flying);
  assert.deepEqual(await again.weather(), [{ fetchedAt: T + 1, series: { cell: '45.8,4.8', start: T, hours: [CALM, sample.weather] } }]);
  assert.ok(await again.size() > 100_000);
});

const versionOf = async (db: Database) => (await db.query<{ version: number }>('SELECT max(version) AS version FROM schema_version'))[0].version;
test('from an empty database to the last version, once, even when two start together', async () => {
  const db = await freshDatabase(), log = mock.method(console, 'log', () => {}), next = [...VERSIONS, ['ALTER TABLE hive ADD COLUMN colour text', "UPDATE hive SET colour = 'gold'"]];
  await Promise.all([openStore(db), openStore(db)]);
  assert.equal(await versionOf(db), VERSIONS.length);
  assert.equal(log.mock.callCount(), 0); // an empty database has nothing to change
  const hive = await (await openStore(db)).addHive('hash', 'Miellette', 1, flying);
  await openStore(db, next); await openStore(db, next); // the second start changes nothing
  assert.deepEqual([await versionOf(db), await db.query('SELECT id, colour FROM hive')], [next.length, [{ id: hive, colour: 'gold' }]]);
  assert.deepEqual(log.mock.calls.map(call => call.arguments), [[`the database goes from version ${VERSIONS.length} to version ${next.length}`]]);
  log.mock.restore();
  await assert.rejects(openStore(db), /version 3.*exploitation\.md/); // the version of the game before this one
});
test('a migration that fails changes nothing: the version of the game before can go on', async () => {
  const db = await freshDatabase(), store = await openStore(db);
  await store.addHive('hash', 'Miellette', 1, flying);
  await assert.rejects(openStore(db, [...VERSIONS, ['ALTER TABLE hive ADD COLUMN colour text', 'ALTER TABLE hive ALTER COLUMN colour SET NOT NULL']]), /null values/);
  assert.equal(await versionOf(db), VERSIONS.length);
  assert.equal((await (await openStore(db)).bee(1)).pseudo, 'Miellette');
  assert.deepEqual(await db.query("SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND column_name = 'colour'"), []);
});

test('a hive is held by one request at a time: its row is locked first, by a statement of its own', async () => {
  const db = await freshDatabase(), said: string[] = [];
  const store = await openStore({ ...db, transaction: work => db.transaction(tx => work({ query: (text, values) => { said.push(text); return tx.query(text, values); } })) });
  const hive = await store.addHive('hash', 'Miellette', 1, newborn);
  said.length = 0;
  await store.withHive(hive, held => held.bee(hive));
  assert.match(said[0], /^SELECT 1 FROM hive WHERE id = \$1 FOR UPDATE$/);
  assert.match(said[1], /FROM bee JOIN hive/);
});
test('what a request does to a hive is undone with it; what it may fail to do does not undo the rest', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', 1, newborn), { id } = await store.bee(hive), sheet = { title: { stage: 1 } } as StageSheet;
  await assert.rejects(store.withHive(hive, async held => { await held.save(id, { flight: flying, samples: [sample], events: [wake] }); throw new Error('no'); }), /^Error: no$/);
  assert.deepEqual([(await store.bee(hive)).flight, await store.samples(id)], [newborn, []]);
  await store.withHive(hive, async held => {
    await held.save(id, { flight: flying, samples: [], events: [] });
    await assert.rejects(held.attempt(async () => { await held.saveSheet(id, sheet); await held.saveSheet(id, sheet); }), /duplicate key/);
    await held.goOut(id, T); await held.goOut(id, T + 1);
  });
  assert.deepEqual([(await store.bee(hive)).flight, await store.sheet(id, 1)], [flying, null]);
  await store.save(id, { flight: { ...flying, phase: 'arrived' }, samples: [], events: [] });
  assert.deepEqual(await store.arrived(hive), { id, sister: 1, outAt: T });
});
