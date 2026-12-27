import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after, mock } from 'node:test';
import { FRESH } from '../commun/draws.ts';
import type { Flight, Sample } from '../commun/flight.ts';
import { CALM } from '../commun/weather.ts';
import { DatabaseSync, VERSIONS, openStore } from './store.ts';

const folder = mkdtempSync(join(tmpdir(), 'hyperbzz-store-'));
after(() => rmSync(folder, { recursive: true }));

const T = Date.parse('2026-06-21T07:52:03.456Z');
const newborn: Flight = { phase: 'resting', s: 0, t: T, stage: 0, wokenAt: null, landing: null, energy: 100 };
const flying: Flight = { phase: 'flying', s: 417.123456789, t: T + 60_000, stage: 1, wokenAt: T, landing: null, energy: 73.5 };
const sample: Sample = { t: T, s: 0.1 + 0.2, speed: 25.000000001, weather: { ...CALM, windSpeed: 1 / 3 } };

test('a hive is found by its hash, with its first bee', () => {
  const store = openStore(':memory:'), hive = store.addHive('hash', 'Miellette', 3, newborn);
  assert.equal(store.hiveOf('hash'), hive);
  assert.equal(store.hiveOf('other'), undefined);
  const { id, ...bee } = store.bee(hive);
  assert.equal(typeof id, 'number');
  assert.deepEqual(bee, { pseudo: 'Miellette', sister: 1, lineVersion: 3, flight: newborn, outfit: [], draws: FRESH });
  assert.throws(() => store.addHive('hash', 'Autre', 3, newborn));
  assert.throws(() => store.bee(hive + 1), /no hive/);
});
test('a stored sample is never rewritten', () => {
  const store = openStore(':memory:'), bee = store.bee(store.addHive('hash', 'Miellette', 1, newborn)).id;
  store.addSample(bee, sample);
  assert.throws(() => store.addSample(bee, { ...sample, s: 9 }), /UNIQUE/);
  assert.deepEqual(store.samples(bee), [sample]);
});
test('the lines still being flown, without those of the bees that have arrived', () => {
  const store = openStore(':memory:');
  assert.deepEqual(store.linesFlown(), []);
  store.addHive('a', 'Miellette', 2, newborn); store.addHive('b', 'Miellette', 2, flying); store.addHive('c', 'Miellette', 1, flying);
  store.addHive('d', 'Miellette', 7, { ...flying, phase: 'arrived' });
  assert.deepEqual(store.linesFlown(), [1, 2]);
});
test('a step is written whole, or not at all', () => {
  const store = openStore(':memory:'), hive = store.addHive('hash', 'Miellette', 1, newborn), { id } = store.bee(hive), wake = { kind: 'wake', t: T, s: 0 } as const;
  assert.deepEqual(store.flying(), []);
  store.save(id, { flight: flying, samples: [sample], events: [wake] });
  assert.deepEqual([store.bee(hive).flight, store.samples(id), store.events(hive), store.flying()], [flying, [sample], [wake], [hive]]);
  assert.throws(() => store.save(id, { flight: newborn, samples: [], events: [{ kind: 'landed', t: T + 1, s: 1 }, wake] }), /UNIQUE/);
  assert.deepEqual([store.bee(hive).flight, store.events(hive)], [flying, [wake]]);
  store.save(id, { flight: newborn, samples: [], events: [] }); // the failed step left no transaction open
});
test('everything is there when the file is opened again, the last weather of each cell too', () => {
  const file = join(folder, 'again.sqlite'), first = openStore(file), hive = first.addHive('hash', 'Miellette', 1, flying);
  first.saveWeather({ cell: '45.8,4.8', start: T, hours: [CALM] }, T);
  first.saveWeather({ cell: '45.8,4.8', start: T, hours: [CALM, sample.weather] }, T + 1);
  first.close();
  const again = openStore(file);
  assert.deepEqual(again.bee(hive).flight, flying);
  assert.deepEqual(again.weather(), [{ fetchedAt: T + 1, series: { cell: '45.8,4.8', start: T, hours: [CALM, sample.weather] } }]);
  again.close();
  const raw = new DatabaseSync(file);
  assert.deepEqual([{ ...raw.prepare('PRAGMA journal_mode').get() }, { ...raw.prepare('PRAGMA user_version').get() }], [{ journal_mode: 'wal' }, { user_version: VERSIONS.length }]);
  raw.close();
});
test('before a new version changes the file, a copy that the old one can open', () => {
  const place = join(folder, 'migration'), file = join(place, 'game.sqlite'), next = [...VERSIONS, 'ALTER TABLE hive ADD COLUMN colour TEXT'], from = VERSIONS.length;
  mkdirSync(place);
  const log = mock.method(console, 'log', () => {}), old = openStore(file), hive = old.addHive('hash', 'Miellette', 1, flying);
  assert.ok(!existsSync(join(place, 'sauvegardes'))); // a new file has nothing to lose
  old.close();
  openStore(file, next).close(); openStore(file, next).close(); // the second start changes nothing
  const name = `hyperbzz-avant-migration-${from}-vers-${from + 1}.sqlite`, copy = join(place, 'sauvegardes', name);
  assert.deepEqual(readdirSync(join(place, 'sauvegardes')), [name]);
  assert.deepEqual([statSync(join(place, 'sauvegardes')).mode & 0o777, statSync(copy).mode & 0o777], [0o700, 0o600]);
  assert.equal(log.mock.callCount(), 1);
  assert.ok(String(log.mock.calls[0].arguments).includes(copy));
  log.mock.restore();
  assert.throws(() => openStore(file), /exploitation\.md/); // the old version cannot take the new file back
  const back = openStore(copy);
  assert.deepEqual([back.hiveOf('hash'), back.bee(hive).flight], [hive, flying]);
  back.close();
});
test('without room for that copy, the file is not changed', () => {
  const place = join(folder, 'no-room'), file = join(place, 'game.sqlite');
  mkdirSync(join(place, 'sauvegardes', `en-cours.sqlite`, 'in the way'), { recursive: true });
  openStore(file).close();
  assert.throws(() => openStore(file, [...VERSIONS, 'ALTER TABLE hive ADD COLUMN colour TEXT']));
  openStore(file).close(); // still the old one's
});
test('a file written by a later version is refused', () => {
  const file = join(folder, 'later.sqlite'), raw = new DatabaseSync(file);
  raw.exec('PRAGMA user_version = 99'); raw.close();
  assert.throws(() => openStore(file), /version 99/);
});
