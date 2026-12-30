import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test, { mock } from 'node:test';
import type { StageSheet, Told } from '../commun/api.ts';
import { FRESH } from '../commun/draws.ts';
import type { Flight, Sample } from '../commun/flight.ts';
import { CALM } from '../commun/weather.ts';
import type { Database } from './database.ts';
import { freshDatabase } from './database.fake.ts';
import { VERSIONS, openStore } from './store.ts';

const T = Date.parse('2026-06-21T07:52:03.456Z');
const newborn: Flight = { phase: 'resting', s: 0, t: T, stage: 0, wokenAt: null, destination: null, free: false, energy: 100 };
const flying: Flight = { phase: 'flying', s: 417.123456789, t: T + 60_000, stage: 1, wokenAt: T, destination: 61_000.5, free: true, energy: 73.5 };
const sample: Sample = { t: T, s: 0.1 + 0.2, speed: 25.000000001, weather: { ...CALM, windSpeed: 1 / 3 } };
const wake = { kind: 'wake', t: T, s: 0 } as const;
const lyon = { town: 'lyon', outfit: ['hat'] };
const fresh = async () => openStore(await freshDatabase());
type Store = Awaited<ReturnType<typeof fresh>>;
/** The bee of this rank, or the one `bee` gives without a rank. */
const beeOf = async (store: Pick<Store, 'bee'>, hive: number, sister?: number) => (await store.bee(hive, sister))!;
/** Puts her at a point of her journey. */
const put = async (store: Store, hive: number, sister: number, flight: Partial<Flight>, landedAt: number[] = []) => {
  const bee = await beeOf(store, hive, sister);
  await store.save(bee.id, { flight: { ...bee.flight, ...flight }, samples: [], events: landedAt.map((s, i) => ({ kind: 'landed', t: T + i, s })) });
};

test('a hive is found by its hash, with its first bee and her card', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 3, newborn);
  assert.equal(await store.hiveOf('hash'), hive);
  assert.equal(await store.hiveOf('other'), undefined);
  const { id, ...bee } = await beeOf(store, hive);
  assert.equal(typeof id, 'number');
  assert.deepEqual(bee, { pseudo: 'Miellette', town: 'lyon', outfit: ['hat'], sister: 1, lineVersion: 3, flight: newborn, rewarded: false });
  assert.deepEqual(await store.hive(hive), { pseudo: 'Miellette', level: 1, quiet: 0, draws: FRESH });
  assert.deepEqual([await store.cards(hive), await store.items(hive), await store.landedMetres(hive)], [[{ town: 'lyon', source: 'first', t: T }], [], 0]);
  await assert.rejects(store.addHive('hash', 'Autre', lyon, 3, newborn));
  assert.deepEqual([await store.bee(hive + 1), await store.bee(hive, 2), await store.bees(hive + 1)], [null, null, []]);
  await assert.rejects(store.hive(hive + 1), /no hive/);
});
test('a hive is never born without its bee', async () => {
  const store = await fresh();
  await assert.rejects(store.addHive('hash', 'Miellette', lyon, 3, { ...newborn, energy: null as never }), /null value/);
  assert.equal(await store.hiveOf('hash'), undefined);
});
test('a stored sample is never rewritten', async () => {
  const store = await fresh(), bee = (await beeOf(store, await store.addHive('hash', 'Miellette', lyon, 1, newborn))).id;
  await store.addSample(bee, sample);
  await assert.rejects(store.addSample(bee, { ...sample, s: 9 }), /duplicate key/);
  assert.deepEqual(await store.samples(bee), [sample]);
});
test('the lines still being flown, without those of the bees that have arrived', async () => {
  const store = await fresh();
  assert.deepEqual(await store.linesFlown(), []);
  await store.addHive('a', 'Miellette', lyon, 2, newborn); await store.addHive('b', 'Miellette', lyon, 2, flying); await store.addHive('c', 'Miellette', lyon, 1, flying);
  await store.addHive('e', 'Miellette', { town: 'brest', outfit: [] }, 2, newborn);
  await store.addHive('d', 'Miellette', lyon, 7, { ...flying, phase: 'arrived' });
  assert.deepEqual(await store.linesFlown(), [{ town: 'brest', version: 2 }, { town: 'lyon', version: 1 }, { town: 'lyon', version: 2 }]);
});
test('a step is written whole, or not at all', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), { id } = await beeOf(store, hive);
  assert.deepEqual(await store.flying(), []);
  await store.save(id, { flight: flying, samples: [sample], events: [wake] });
  assert.deepEqual([(await beeOf(store, hive)).flight, await store.samples(id), await store.events(hive), await store.flying()], [flying, [sample], [wake], [{ hive, sister: 1 }]]);
  await assert.rejects(store.save(id, { flight: newborn, samples: [{ ...sample, t: T + 1 }], events: [{ kind: 'landed', t: T + 1, s: 1 }, wake] }), /duplicate key/);
  assert.deepEqual([(await beeOf(store, hive)).flight, await store.samples(id), await store.events(hive)], [flying, [sample], [wake]]);
  await store.save(id, { flight: newborn, samples: [], events: [] });
  assert.deepEqual((await beeOf(store, hive)).flight, newborn);
});
test('a draw and what it put on her way, a find and what it feeds her: both, or neither', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, { ...flying, energy: 95 }), { id } = await beeOf(store, hive), draws = { ...FRESH, empty: 2 };
  await assert.rejects(store.saveDraws(hive, id, draws, { t: T, kind: null as never, item: null, spot: null }));
  assert.deepEqual((await store.hive(hive)).draws, FRESH);
  await store.saveDraws(hive, id, draws, { t: T, kind: 'object', item: 'hat', spot: 'tree' }); await store.saveDraws(hive, id, draws);
  assert.deepEqual([(await store.hive(hive)).draws, (await store.encounters(id)).map(({ id, ...met }) => met)], [draws, [{ t: T, kind: 'object', item: 'hat', spot: 'tree' }]]);
  const find = { ...sample, item: 'hat', place: null };
  await store.addFind(hive, id, find, 3);
  await assert.rejects(store.addFind(hive, id, find, 1), /duplicate key/);
  assert.deepEqual([(await beeOf(store, hive)).flight.energy, await store.items(hive)], [98, ['hat']]);
  await store.addFind(hive, id, { ...find, item: 'bag', t: T + 1 }, 3);
  assert.deepEqual([(await beeOf(store, hive)).flight.energy, await store.finds(hive), await store.finds(hive, id + 1)], [100, [find, { ...find, item: 'bag', t: T + 1 }], []]);
});
test('everything is there when the server starts again, the last weather of each cell too', async () => {
  const db = await freshDatabase(), first = await openStore(db), hive = await first.addHive('hash', 'Miellette', lyon, 1, flying);
  await first.saveWeather({ cell: '45.8,4.8', start: T, hours: [CALM] }, T);
  await first.saveWeather({ cell: '45.8,4.8', start: T, hours: [CALM, sample.weather] }, T + 1);
  const again = await openStore(db);
  assert.deepEqual((await beeOf(again, hive)).flight, flying);
  assert.deepEqual(await again.weather(), [{ fetchedAt: T + 1, series: { cell: '45.8,4.8', start: T, hours: [CALM, sample.weather] } }]);
  assert.ok(await again.size() > 100_000);
});

const versionOf = async (db: Database) => (await db.query<{ version: number }>('SELECT max(version) AS version FROM schema_version'))[0].version;
test('from an empty database to the last version, once, even when two start together', async () => {
  const db = await freshDatabase(), log = mock.method(console, 'log', () => {}), next = [...VERSIONS, ['ALTER TABLE hive ADD COLUMN colour text', "UPDATE hive SET colour = 'gold'"]];
  await Promise.all([openStore(db), openStore(db)]);
  assert.equal(await versionOf(db), VERSIONS.length);
  assert.equal(log.mock.callCount(), 0); // an empty database has nothing to change
  const hive = await (await openStore(db)).addHive('hash', 'Miellette', lyon, 1, flying);
  await openStore(db, next); await openStore(db, next); // the second start changes nothing
  assert.deepEqual([await versionOf(db), await db.query('SELECT id, colour FROM hive')], [next.length, [{ id: hive, colour: 'gold' }]]);
  assert.deepEqual(log.mock.calls.map(call => call.arguments), [[`the database goes from version ${VERSIONS.length} to version ${next.length}`]]);
  log.mock.restore();
  await assert.rejects(openStore(db), /version 5.*exploitation\.md/); // the version of the game before this one
});
test('a migration that fails changes nothing: the version of the game before can go on', async () => {
  const db = await freshDatabase(), store = await openStore(db);
  await store.addHive('hash', 'Miellette', lyon, 1, flying);
  await assert.rejects(openStore(db, [...VERSIONS, ['ALTER TABLE hive ADD COLUMN colour text', 'ALTER TABLE hive ALTER COLUMN colour SET NOT NULL']]), /null values/);
  assert.equal(await versionOf(db), VERSIONS.length);
  assert.equal((await beeOf(await openStore(db), 1)).pseudo, 'Miellette');
  assert.deepEqual(await db.query("SELECT 1 FROM information_schema.columns WHERE table_schema = current_schema() AND column_name = 'colour'"), []);
});
test('the lines drawn again: every hive goes with all it had, the weather stays, and a new one is born', async () => {
  const db = await freshDatabase(), old = await openStore(db, VERSIONS.slice(0, 3)), hive = await old.addHive('hash', 'Miellette', lyon, 1, newborn), { id } = await beeOf(old, hive);
  await old.save(id, { flight: flying, samples: [sample], events: [wake] }); await old.addItem(hive, 'hat', 'pet', T);
  await db.query("INSERT INTO weather (cell, fetched_at, start, hours) VALUES ('45.8,4.8', $1, $1, '[]')", [T]);
  const store = await openStore(db), count = async (table: string) => (await db.query(`SELECT 1 FROM ${table}`)).length;
  assert.deepEqual([await versionOf(db), await store.linesFlown()], [4, []]);
  assert.deepEqual(await Promise.all(['hive', 'bee', 'sample', 'event', 'owned', 'card', 'weather'].map(count)), [0, 0, 0, 0, 0, 0, 1]);
  assert.notEqual(await store.addHive('hash', 'Butineuse', lyon, 2, newborn), hive); // no old number comes back
  await openStore(db); assert.equal(await count('hive'), 1); // once only
});

test('a hive is held by one request at a time: its row is locked first, by a statement of its own', async () => {
  const db = await freshDatabase(), said: string[] = [];
  const store = await openStore({ ...db, transaction: work => db.transaction(tx => work({ query: (text, values) => { said.push(text); return tx.query(text, values); } })) });
  const hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn);
  said.length = 0;
  await store.withHive(hive, held => held.bee(hive));
  assert.match(said[0], /^SELECT 1 FROM hive WHERE id = \$1 FOR UPDATE$/);
  assert.match(said[1], /FROM bee JOIN hive/);
});
test('what a request does to a hive is undone with it; what it may fail to do does not undo the rest', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), { id } = await beeOf(store, hive), sheet = { title: { stage: 1 } } as StageSheet;
  await assert.rejects(store.withHive(hive, async held => { await held.save(id, { flight: flying, samples: [sample], events: [wake] }); throw new Error('no'); }), /^Error: no$/);
  assert.deepEqual([(await beeOf(store, hive)).flight, await store.samples(id)], [newborn, []]);
  await store.withHive(hive, async held => {
    await held.save(id, { flight: flying, samples: [], events: [] });
    await assert.rejects(held.attempt(async () => { await held.saveSheet(id, sheet); await held.saveSheet(id, sheet); }), /duplicate key/);
    await assert.rejects(held.attempt(async () => { // an attempt inside another: the outer one still undoes all of its own
      await held.saveSheet(id, sheet);
      await held.attempt(() => held.addItem(hive, 'hat', 'pet', T)); await assert.rejects(held.attempt(() => held.addItem(hive, 'hat', 'pet', T)), /duplicate key/);
      throw new Error('late');
    }), /late/);
    await held.goOut(id, T); await held.goOut(id, T + 1);
  });
  assert.deepEqual(await store.items(hive), []);
  assert.deepEqual([(await beeOf(store, hive)).flight, await store.sheet(id, 1)], [flying, null]);
  await store.save(id, { flight: { ...flying, phase: 'arrived' }, samples: [], events: [] });
  assert.deepEqual(await store.arrived(hive), { id, sister: 1, outAt: T });
});

const CATALOGUE = new Set((JSON.parse(readFileSync(join(import.meta.dirname, '../referentiel/accessoires.json'), 'utf8')) as { id: string }[]).map(x => x.id));
test('a hive of before the collection keeps everything', async () => {
  const db = await freshDatabase(), before = VERSIONS.slice(0, 2), log = mock.method(console, 'log', () => {}), draws = { ...FRESH, lastSeen: T, empty: 2, today: 1, day: '2026-06-21' };
  await openStore(db, before);
  await db.query(`INSERT INTO hive (secret_hash, pseudo, outfit) VALUES ('a', 'Miellette', '["acc-beret"]'), ('b', 'Butineuse', '[]')`);
  await db.query(`INSERT INTO bee (hive, sister, line_version, phase, s, t, stage, woken_at, landing, energy, out_at, draws, destination, free) VALUES
    (1, 1, 3, 'arrived', 317984, $1, 4, $1, NULL, 12.5, $1, $2, NULL, false), (1, 2, 3, 'flying', 40000, $1::bigint + 9, 2, $1::bigint + 5, 'far', 61.25, NULL, $3, 61000.5, true), (2, 1, 3, 'resting', 0, $1, 0, NULL, NULL, 100, NULL, NULL, NULL, false)`,
  [T, JSON.stringify({ ...draws, empty: 1 }), JSON.stringify(draws)]);
  await db.query('INSERT INTO sample (bee, t, s, speed, weather) VALUES (1, $1, $2, $3, $4)', [sample.t, sample.s, sample.speed, JSON.stringify(sample.weather)]);
  await db.query("INSERT INTO event (bee, t, kind, s) VALUES (1, $1::bigint - 5, 'wake', 0), (1, $1, 'landed', 90000), (1, $1::bigint + 1, 'arrived', 317984), (2, $1::bigint + 2, 'landed', 10000), (2, $1::bigint + 3, 'landed', 20000)", [T]);
  await db.query(`INSERT INTO stage (bee, stage, sheet) VALUES (1, 1, '{"km": 90}')`);
  await db.query("INSERT INTO encounter (bee, t, kind, item, spot) VALUES (1, $1, 'object', 'acc-botte', 'tree'), (1, $1, 'ambush', NULL, NULL)", [T]);
  await db.query("INSERT INTO find (hive, item, bee, t, s, speed, weather, place) VALUES (1, 'acc-botte', 1, $1, $2, $3, $4, 'Vienne')", [T, sample.s, sample.speed, JSON.stringify(sample.weather)]);
  await db.query("INSERT INTO weather (cell, fetched_at, start, hours) VALUES ('45.8,4.8', $1, $1, '[]')", [T]);
  const kept = () => Promise.all([
    'SELECT id, secret_hash, pseudo FROM hive ORDER BY id', 'SELECT id, hive, sister, line_version, phase, s, t, stage, woken_at, energy, out_at, destination, free FROM bee ORDER BY id',
    ...['sample', 'event', 'stage', 'encounter', 'find', 'weather'].map(table => `SELECT * FROM ${table} ORDER BY 1, 2, 3`),
  ].map(text => db.query(text)));
  const was = await kept(), store = await openStore(db, VERSIONS.slice(0, 3));
  log.mock.restore();
  assert.deepEqual(was.map(rows => rows.length), [2, 3, 1, 5, 1, 2, 1, 1]);
  assert.deepEqual(await kept(), was);
  assert.deepEqual((await store.bees(1)).map(x => [x.sister, x.town, x.outfit, x.rewarded]), [[1, 'lyon', ['acc-beret'], false], [2, 'lyon', ['acc-beret'], false]]);
  assert.deepEqual([await store.hive(1), await store.hive(2)], [{ pseudo: 'Miellette', level: 1, quiet: 0, draws }, { pseudo: 'Butineuse', level: 1, quiet: 0, draws: FRESH }]);
  const found = await store.items(1), given = await store.items(2);
  assert.deepEqual([found.length, given.length, given.filter(item => !CATALOGUE.has(item)), found.filter(item => !given.includes(item)), given.includes('acc-beret')], [21, 20, [], ['acc-botte'], true]);
  assert.deepEqual([await store.cards(1), await store.cards(2)], [[{ town: 'lyon', source: 'first', t: T - 5 }], [{ town: 'lyon', source: 'first', t: T }]]);
  assert.deepEqual([await store.landedMetres(1), await store.landedMetres(2)], [317_984 + 20_000, 0]);
  assert.deepEqual((await store.flock()).map(x => [x.hive, x.sister, x.lastSeen]), [[2, 1, null], [1, 2, T], [1, 1, T]]);
  assert.deepEqual([await store.scenes(1), await store.talks(1), await store.tallies(1)], [[], 0, []]);
  await assert.rejects(store.addBee(1, lyon, 3, newborn), /duplicate key/); // her sister still flies
  await store.addHive('c', 'Nouvelle', lyon, 3, newborn);
  assert.deepEqual(await store.items(3), []); // what was given to all belongs to those of before
});
test('the same town never has two bees on their way, and a town left free can send again', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), other = await store.addHive('other', 'Miellette', lyon, 1, newborn);
  await assert.rejects(store.addBee(hive, lyon, 1, newborn), /duplicate key/);
  await put(store, hive, 1, { phase: 'arrived' });
  assert.equal(await store.addBee(hive, { town: 'lyon', outfit: [] }, 2, flying), 2);
  await assert.rejects(store.addBee(hive, lyon, 1, newborn), /duplicate key/);
  assert.equal(await store.addBee(hive, { town: 'brest', outfit: ['bag'] }, 1, newborn), 3);
  assert.deepEqual((await store.bees(hive)).map(({ id, ...bee }) => bee).slice(1), [
    { pseudo: 'Miellette', town: 'lyon', outfit: [], sister: 2, lineVersion: 2, flight: flying, rewarded: false }, { pseudo: 'Miellette', town: 'brest', outfit: ['bag'], sister: 3, lineVersion: 1, flight: newborn, rewarded: false }]);
  assert.equal((await store.bees(other)).length, 1);
  assert.deepEqual(await store.flying(), [{ hive, sister: 2 }]);
});
test('without a rank: the last one still on her way, or else the last one that arrived', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), rank = async () => (await beeOf(store, hive)).sister;
  await store.addBee(hive, { town: 'brest', outfit: [] }, 1, newborn); await store.addBee(hive, { town: 'nantes', outfit: [] }, 1, newborn);
  assert.equal(await rank(), 3);
  await put(store, hive, 3, { phase: 'arrived', t: T + 1 });
  assert.equal(await rank(), 2);
  await put(store, hive, 2, { phase: 'arrived', t: T + 2 }); await put(store, hive, 1, { phase: 'arrived', t: T });
  assert.equal(await rank(), 2);
  assert.equal((await beeOf(store, hive, 1)).sister, 1);
});
test('an item goes from one bee to the other, never to one that has arrived', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), other = await store.addHive('other', 'Miellette', lyon, 1, newborn), outfits = async (of = hive) => (await store.bees(of)).map(x => x.outfit);
  await put(store, hive, 1, { phase: 'arrived' });
  await store.addBee(hive, { town: 'lyon', outfit: ['hat', 'bag'] }, 1, flying); await store.addBee(hive, { town: 'brest', outfit: [] }, 1, newborn);
  await store.wear(hive, 3, ['hat']);
  assert.deepEqual(await outfits(), [['hat'], ['bag'], ['hat']]);
  await store.wear(hive, 1, []);
  assert.deepEqual(await outfits(), [['hat'], ['bag'], ['hat']]);
  await store.wear(hive, 3, []);
  assert.deepEqual([await outfits(), await outfits(other)], [[['hat'], ['bag'], []], [['hat']]]);
  await store.wear(hive, 2, ['bag', 'hat', 'boots']); await store.wear(hive, 3, ['hat']);
  assert.deepEqual(await outfits(), [['hat'], ['bag', 'boots'], ['hat']]);
});
test('an object that waits by the road and came by another way: the stamp and the energy, no failure', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, flying), { id } = await beeOf(store, hive), find = { ...sample, item: 'hat', place: null };
  await store.addItem(hive, 'hat', 'level', T);
  await store.addFind(hive, id, find, 10);
  assert.deepEqual([await store.finds(hive), await store.items(hive), (await beeOf(store, hive)).flight.energy], [[find], ['hat'], 83.5]);
});
test('the last arrived is the last to arrive, not the last to leave; at the same instant, the higher rank', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn);
  await store.addBee(hive, { town: 'brest', outfit: [] }, 1, newborn);
  assert.equal(await store.arrived(hive), null);
  await put(store, hive, 2, { phase: 'arrived', t: T }); await put(store, hive, 1, { phase: 'arrived', t: T + 1 });
  assert.equal((await store.arrived(hive))!.sister, 1);
  await put(store, hive, 1, { t: T });
  assert.deepEqual([(await store.arrived(hive))!.sister, (await beeOf(store, hive)).sister], [2, 2]);
});
test('the metres of all her bees: in the air, only those up to the last landing', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn);
  for (const town of ['brest', 'nantes', 'lille']) await store.addBee(hive, { town, outfit: [] }, 1, newborn);
  await put(store, hive, 1, { phase: 'arrived', s: 300 }, [100, 200]);
  await put(store, hive, 2, { s: 50 }, [50]);
  await put(store, hive, 3, { phase: 'flying', s: 40 }, [10, 20]);
  await put(store, hive, 4, { phase: 'flying', s: 7 });
  assert.equal(await store.landedMetres(hive), 370);
});
test('the first town changes with its card and its outfit, until she flies', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), brest = { town: 'brest', outfit: ['bag'] };
  const now = async () => [(await store.bees(hive)).map(x => [x.town, x.outfit, x.lineVersion]), await store.cards(hive)];
  await store.addCard(hive, 'nantes', 'talk', T + 1);
  await store.moveFirst(hive, brest, 4);
  const moved = [[['brest', ['bag'], 4]], [{ town: 'brest', source: 'first', t: T }, { town: 'nantes', source: 'talk', t: T + 1 }]];
  assert.deepEqual(await now(), moved);
  await put(store, hive, 1, flying);
  await store.moveFirst(hive, lyon, 1);
  assert.deepEqual(await now(), moved);
});
test('the first town moves to one whose card is there already: that card stays, and the old first one goes', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), brest = { town: 'brest', source: 'talk', t: T + 1 };
  await store.addCard(hive, 'brest', 'talk', T + 1);
  await store.moveFirst(hive, { town: 'brest', outfit: [] }, 1);
  assert.deepEqual([(await beeOf(store, hive)).town, await store.cards(hive)], ['brest', [brest]]);
  await store.moveFirst(hive, { town: 'nantes', outfit: [] }, 1); // and she can still change her mind: a bee always has the card of her town
  assert.deepEqual([(await beeOf(store, hive)).town, await store.cards(hive)], ['nantes', [{ town: 'nantes', source: 'first', t: T }, brest]]);
  await store.moveFirst(hive, { town: 'nantes', outfit: ['hat'] }, 1);
  assert.equal((await store.cards(hive)).length, 2);
});
test('the level, the quiet talks, the reward, the cards and the objects are those of one hive', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), other = await store.addHive('other', 'Miellette', lyon, 1, newborn), { id } = await beeOf(store, hive);
  await store.setLevel(hive, 2); await store.setQuiet(hive, 5); await store.reward(id);
  await store.addCard(hive, 'brest', 'level', T); await store.addItem(hive, 'hat', 'pet', T + 1); await store.addItem(hive, 'bag', 'given', 0);
  assert.deepEqual(await store.hive(hive), { pseudo: 'Miellette', level: 2, quiet: 5, draws: FRESH });
  assert.deepEqual([(await beeOf(store, hive)).rewarded, await store.cards(hive), await store.items(hive)], [true, [{ town: 'brest', source: 'level', t: T }, { town: 'lyon', source: 'first', t: T }], ['bag', 'hat']]);
  assert.deepEqual([await store.hive(other), (await beeOf(store, other)).rewarded, (await store.cards(other)).length, await store.items(other)], [{ pseudo: 'Miellette', level: 1, quiet: 0, draws: FRESH }, false, 1, []]);
});
test('a scene waits until it is seen, in the hive it belongs to', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), other = await store.addHive('other', 'Miellette', lyon, 1, newborn);
  const told: Told[] = [{ kind: 'arrived', sister: 1, town: 'lyon', item: null, first: true }, { kind: 'level', sister: 1, stage: 1, level: 2, gift: { card: 'brest' } }, { kind: 'wheel', sister: 1, stage: 1, gift: null }];
  for (const one of told) await store.addScene(hive, T, one);
  const scenes = await store.scenes(hive);
  assert.deepEqual(scenes.map(({ id, ...scene }) => scene), told.map(one => ({ t: T, ...one })));
  await store.sawScene(other, scenes[0].id);
  assert.deepEqual([await store.scenes(hive), await store.scenes(other)], [scenes, []]);
  await store.sawScene(hive, scenes[0].id); await store.sawScene(hive, scenes[0].id);
  assert.deepEqual(await store.scenes(hive), scenes.slice(1));
});
test('a talk is written once: speaking only marks it', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), bee = (await beeOf(store, hive)).id;
  assert.equal(await store.talk(bee, 2), null);
  await store.addTalk(bee, 2, { card: 'lille' }, false); await store.addTalk(bee, 2, { item: 'hat' }, false); // two levels won at one landing
  assert.deepEqual([await store.talk(bee, 2), await store.talks(hive)], [{ gift: { card: 'lille' }, spoken: false }, 0]);
  await store.addTalk(bee, 1, { card: 'brest' }, false); await store.addTalk(bee, 1, null, true);
  assert.deepEqual([await store.talk(bee, 1), await store.talks(hive)], [{ gift: { card: 'brest' }, spoken: true }, 1]);
  await store.addTalk(bee, 1, null, false);
  await store.addTalk(bee, 3, null, true); await store.addTalk(bee, 3, { card: 'nantes' }, true); // nothing is a gift like another: it stays
  assert.deepEqual([await store.talk(bee, 1), await store.talk(bee, 3), await store.talks(hive)], [{ gift: { card: 'brest' }, spoken: true }, { gift: null, spoken: true }, 2]);
});
test('a stage is counted once, for its hive', async () => {
  const store = await fresh(), hive = await store.addHive('hash', 'Miellette', lyon, 1, newborn), other = await store.addHive('other', 'Miellette', lyon, 1, newborn), bee = (await beeOf(store, hive)).id, tally = { hours: 1 / 3, night: 2.5, rain: 0, tailwind: 31 };
  await store.addBee(hive, { town: 'brest', outfit: [] }, 1, newborn);
  const second = (await beeOf(store, hive, 2)).id;
  await store.addTally(second, 1, tally, 'vienne'); await store.addTally(bee, 2, tally, null); await store.addTally(bee, 1, tally, 'orange'); await store.addTally(bee, 1, { ...tally, hours: 9 }, 'vienne');
  assert.deepEqual([await store.tallies(hive), await store.tallies(other)], [[{ bee, stage: 1, village: 'orange', ...tally }, { bee, stage: 2, village: null, ...tally }, { bee: second, stage: 1, village: 'vienne', ...tally }], []]);
});
