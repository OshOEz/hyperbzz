import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after } from 'node:test';
import type { Line } from '../commun/line.ts';
import { DAY, HOUR } from '../commun/sun.ts';
import { createBackup } from './backup.ts';
import { openStore, type Store } from './store.ts';
import { recorded } from './weather.ts';
import { createWorld } from './world.ts';

const root = mkdtempSync(join(tmpdir(), 'hyperbzz-backup-'));
after(() => rmSync(root, { recursive: true }));
const NOON = Date.parse('2026-06-21T12:00Z');
const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 });
const line: Line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
const mode = (path: string) => (statSync(path).mode & 0o777).toString(8);

test('a copy opens again with the hive in it, and her bee is where she would have been', async () => {
  const folder = join(root, 'whole/sauvegardes'), clock = { t: NOON }, now = () => clock.t, source = recorded(join(import.meta.dirname, 'scenarios/vent-de-face.json'), now);
  const open = (store: Store) => createWorld({ store, source, now, random: Math.random, line });
  const store = openStore(join(root, 'game.sqlite')), world = open(store), hive = world.create('hash', 'Miellette');
  await world.wake(hive);
  clock.t += HOUR; await world.tick();
  createBackup(store, folder)(NOON); // the server is running: its last writes are still in the WAL
  assert.deepEqual(readdirSync(folder), ['hyperbzz-2026-06-21.sqlite']);
  clock.t += 14 * HOUR; await world.tick(); // a night goes by, then the disk is lost
  const restored = openStore(join(folder, 'hyperbzz-2026-06-21.sqlite')), after = open(restored);
  await after.tick();
  assert.equal(restored.hiveOf('hash'), hive);
  const state = await after.state(hive);
  assert.deepEqual([state.pseudo, state.flight.landing], ['Miellette', 'sunset']);
  assert.deepEqual([state.flight, restored.samples(1), restored.events(hive)], [(await world.state(hive)).flight, store.samples(1), store.events(hive)]);
  store.close(); restored.close();
});
test('one copy a day, the last seven kept, and nothing else touched', () => {
  const folder = join(root, 'days'), store = openStore(':memory:'), backup = createBackup(store, folder);
  backup(NOON);
  for (const other of ['notes.txt', 'hyperbzz-2020-01-01.sqlite.old', 'avant-restauration.sqlite']) writeFileSync(join(folder, other), 'mine');
  const hive = store.addHive('hash', 'Miellette', 1, { phase: 'resting', s: 0, t: NOON, stage: 0, wokenAt: null, landing: null, energy: 100 });
  backup(NOON + HOUR);
  const first = openStore(join(folder, 'hyperbzz-2026-06-21.sqlite'));
  assert.equal(first.hiveOf('hash'), undefined); // the copy of the day is not made again
  first.close();
  for (let day = 1; day <= 9; day++) backup(NOON + day * DAY);
  const copies = readdirSync(folder).filter(name => /^hyperbzz-.*\.sqlite$/.test(name)).sort();
  assert.deepEqual(copies, ['24', '25', '26', '27', '28', '29', '30'].map(day => `hyperbzz-2026-06-${day}.sqlite`));
  assert.equal(readdirSync(folder).length, 7 + 3);
  const last = openStore(join(folder, copies[6]));
  assert.equal(last.hiveOf('hash'), hive);
  last.close();
});
test('only the user of the service can read the copies', () => {
  const folder = join(root, 'private');
  createBackup(openStore(':memory:'), folder)(NOON);
  assert.deepEqual([mode(folder), mode(join(folder, 'hyperbzz-2026-06-21.sqlite'))], ['700', '600']);
});
test('a copy cut short is made again, and never taken for a whole one', () => {
  const folder = join(root, 'cut'), store = openStore(':memory:'), backup = createBackup(store, folder);
  backup(NOON);
  writeFileSync(join(folder, 'en-cours.sqlite'), 'half a file'); // the server died there
  backup(NOON + DAY);
  assert.deepEqual(readdirSync(folder).sort(), ['hyperbzz-2026-06-21.sqlite', 'hyperbzz-2026-06-22.sqlite']);
  store.close();
  assert.throws(() => backup(NOON + 2 * DAY));
  assert.ok(!existsSync(join(folder, 'hyperbzz-2026-06-23.sqlite')));
});
