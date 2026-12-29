// shortcut: goes with importer.ts, once production has been migrated.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test, { after } from 'node:test';
import { FRESH } from '../commun/draws.ts';
import type { Flight } from '../commun/flight.ts';
import line from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import { villagesEvery } from '../commun/villages.fake.ts';
import { CALM } from '../commun/weather.ts';
import { freshDatabase, wire } from './database.fake.ts';
import { createHttp } from './http.ts';
import { importSqlite } from './importer.ts';
import { secretHash, writeCookie } from './secret.ts';
import { openStore } from './store.ts';
import { createWorld } from './world.ts';

const { DatabaseSync } = process.getBuiltinModule('node:sqlite');
const folder = mkdtempSync(join(tmpdir(), 'hyperbzz-importer-'));
after(() => rmSync(folder, { recursive: true }));

/** What the last server on SQLite made of an empty file, version after version, letter for letter. */
const SCHEMA = [`
  CREATE TABLE hive (id INTEGER PRIMARY KEY, secret_hash TEXT NOT NULL UNIQUE, pseudo TEXT NOT NULL) STRICT;
  CREATE TABLE bee (
    id INTEGER PRIMARY KEY, hive INTEGER NOT NULL REFERENCES hive, sister INTEGER NOT NULL, line_version INTEGER NOT NULL,
    phase TEXT NOT NULL, s REAL NOT NULL, t INTEGER NOT NULL, stage INTEGER NOT NULL, woken_at INTEGER, landing TEXT, energy REAL NOT NULL,
    UNIQUE (hive, sister)
  ) STRICT;
  CREATE TABLE sample (bee INTEGER NOT NULL REFERENCES bee, t INTEGER NOT NULL, s REAL NOT NULL, speed REAL NOT NULL, weather TEXT NOT NULL, PRIMARY KEY (bee, t)) STRICT, WITHOUT ROWID;
  CREATE TABLE event (bee INTEGER NOT NULL REFERENCES bee, t INTEGER NOT NULL, kind TEXT NOT NULL, s REAL NOT NULL, PRIMARY KEY (bee, t, kind)) STRICT, WITHOUT ROWID;
  CREATE TABLE weather (cell TEXT PRIMARY KEY, fetched_at INTEGER NOT NULL, start INTEGER NOT NULL, hours TEXT NOT NULL) STRICT;
`, `
  CREATE TABLE stage (bee INTEGER NOT NULL REFERENCES bee, stage INTEGER NOT NULL, sheet TEXT NOT NULL, PRIMARY KEY (bee, stage)) STRICT, WITHOUT ROWID;
`, `
  ALTER TABLE bee ADD COLUMN out_at INTEGER;
`, `
  ALTER TABLE hive ADD COLUMN outfit TEXT NOT NULL DEFAULT '[]';
  ALTER TABLE bee ADD COLUMN draws TEXT;
  CREATE TABLE encounter (id INTEGER PRIMARY KEY, bee INTEGER NOT NULL REFERENCES bee, t INTEGER NOT NULL, kind TEXT NOT NULL, item TEXT, spot TEXT) STRICT;
  CREATE INDEX encounter_bee ON encounter (bee, id);
  CREATE TABLE find (
    hive INTEGER NOT NULL REFERENCES hive, item TEXT NOT NULL, bee INTEGER NOT NULL REFERENCES bee,
    t INTEGER NOT NULL, s REAL NOT NULL, speed REAL NOT NULL, weather TEXT NOT NULL, place TEXT, PRIMARY KEY (hive, item)
  ) STRICT, WITHOUT ROWID;
`];
const T = Date.parse('2026-06-21T07:52:03.456Z'), PEPPER = 'a pepper for the tests, long enough', SECRET = '0123456789012345', SAMPLES = 2500;
const sky = { ...CALM, windSpeed: 1 / 3 }, S = 0.1 + 0.2, draws = { ...FRESH, lastSeen: T }, sheet = { title: { stage: 1 }, note: 'Été, « à l’aube » 🐝' };

/** A hive with two bees, another whose first bee is older than the draws, and all that they lived. */
function sqlite(name: string, version = 4) {
  const cwd = join(folder, name), file = join(cwd, 'hyperbzz.sqlite');
  mkdirSync(cwd);
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL');
  for (const sql of SCHEMA.slice(0, version)) db.exec(sql);
  db.exec(`PRAGMA user_version = ${version}`);
  if (version < 4) { db.close(); return { file, cwd, db }; }
  const hive = db.prepare('INSERT INTO hive VALUES (?, ?, ?, ?)'), bee = db.prepare('INSERT INTO bee VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
  hive.run(3, secretHash(SECRET, PEPPER), 'Miellette é🐝', '["sac"]');
  hive.run(7, secretHash('9'.repeat(16), PEPPER), 'Butineuse', '[]');
  bee.run(4, 3, 1, 1, 'arrived', 232_000, T, 4, T - 9, 'arrival', 73.5, T + 5, JSON.stringify(draws));
  bee.run(9, 3, 2, 1, 'resting', S, T, 1, T - 5, 'sunset', 100 / 3, null, JSON.stringify(draws));
  bee.run(6, 7, 1, 1, 'resting', 0, T, 0, null, null, 100, null, null);
  const sample = db.prepare('INSERT INTO sample VALUES (?, ?, ?, ?, ?)');
  db.exec('BEGIN');
  for (let i = 0; i < SAMPLES; i++) sample.run(4, T + i, S * i, 25.000000001, JSON.stringify(sky));
  db.exec('COMMIT');
  db.prepare('INSERT INTO event VALUES (?, ?, ?, ?)').run(4, T, 'wake', 0);
  db.prepare('INSERT INTO stage VALUES (?, ?, ?)').run(4, 1, JSON.stringify(sheet));
  db.prepare('INSERT INTO encounter VALUES (?, ?, ?, ?, ?, ?)').run(12, 4, T, 'object', 'sac', 'a-spot');
  db.prepare('INSERT INTO find VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(3, 'sac', 4, T, S, 25, JSON.stringify(sky), null);
  db.prepare('INSERT INTO weather VALUES (?, ?, ?, ?)').run('45.75_4.85', T, T - 3, JSON.stringify([sky, CALM]));
  return { file, cwd, db };
}
const COUNTS = { hive: 2, bee: 3, sample: SAMPLES, event: 1, stage: 1, encounter: 1, find: 1, weather: 1 };
const newborn: Flight = { phase: 'resting', s: 0, t: T, stage: 0, wokenAt: null, destination: null, free: false, energy: 100 };

test('every row comes over as it was, the hashes to the letter, and the numbers go on after them', async () => {
  const { file, db: old } = sqlite('whole'), db = await freshDatabase(), store = await openStore(db);
  old.close();
  assert.deepEqual(await importSqlite(db, file), COUNTS);
  const JSONS = ['outfit', 'draws', 'weather', 'sheet', 'hours'], from = new DatabaseSync(file, { readOnly: true });
  for (const table of Object.keys(COUNTS)) {
    const order = { hive: 'id', bee: 'id', encounter: 'id', weather: 'cell', find: 'item' }[table] ?? 'bee, 2';
    const was = from.prepare(`SELECT * FROM ${table} ORDER BY ${order}`).all().map(row => Object.fromEntries(Object.entries(row).map(([name, value]) => [name, JSONS.includes(name) && value !== null ? JSON.parse(value as string) : value]))).map(row => (table === 'bee' ? { ...row, destination: null, free: false, ...(row.phase !== 'arrived' && { energy: 100 }) } : row)); // the villages came after SQLite, and every bee on her way starts again with a full gauge
    assert.deepEqual(await db.query(`SELECT * FROM ${table} ORDER BY ${order}`), was, table);
  }
  from.close();
  assert.equal(await store.addHive('hash', 'Autre', 1, newborn), 8);
  assert.equal((await store.bee(8)).id, 10);
  await store.saveDraws(10, FRESH, { t: T, kind: 'object', item: 'sac', spot: 'a-spot' });
  assert.equal((await store.encounters(10))[0].id, 13);
});
test('the bees on their way when the file was copied: a full gauge for all, and a free flight to the next village, never backwards', async () => {
  const { file, db: old } = sqlite('travelling'), db = await freshDatabase(), store = await openStore(db), clock = { t: T + 5 * 60_000 };
  old.exec("INSERT INTO hive VALUES (8, 'a', 'Voyageuse', '[]'), (9, 'b', 'Dormeuse', '[]')");
  const bee = old.prepare('INSERT INTO bee VALUES (?, ?, 1, 1, ?, ?, ?, 2, ?, ?, ?, NULL, NULL)');
  bee.run(20, 8, 'flying', 61_000, T, T - 3 * 3_600_000, null, 40);
  bee.run(21, 9, 'resting', 33_333, T, T - 3 * 3_600_000, 'energy', 0);
  old.close();
  await importSqlite(db, file);
  const end = (s: number, lon: number, lat: number) => ({ s, x: 0, y: 0, z: 0, lon, lat, heading: 157 }), line = { id: 'straight', version: 1, length: 232_000, points: [end(0, 4.832, 45.7578), end(232_000, 5.98, 43.84)] };
  const world = await createWorld({ store, source: async cell => ({ cell, start: T - T % 3_600_000 - 864e5, hours: Array(72).fill(CALM) }), now: () => clock.t, random: Math.random, line, places: [], villages: villagesEvery(line, 20_000) });
  const { flight } = await world.state(8), { flight: resting } = await world.state(9);
  assert.deepEqual([flight.phase, flight.destination, flight.free, flight.energy], ['flying', 80_000, true, 100]); assert.ok(flight.s > 61_000);
  assert.deepEqual([resting.phase, resting.s, resting.t, resting.energy], ['resting', 33_333, T, 100]);
  clock.t += 2 * 3_600_000; await world.tick();
  const { flight: landed } = await world.state(8);
  assert.deepEqual([landed.phase, landed.s, landed.energy, landed.free], ['resting', 80_000, 100, false]);
});
test('a player of before comes back with the secret, and with the cookie the browser kept', async () => {
  const { file, db: old } = sqlite('player'), db = await freshDatabase(), store = await openStore(db);
  old.close();
  await importSqlite(db, file);
  const now = () => T, line = { id: 'straight', version: 1, length: 232_000, points: [{ s: 0, x: 0, y: 0, z: 0, lon: 4.832, lat: 45.7578, heading: 157 }, { s: 232_000, x: 0, y: 0, z: 0, lon: 5.98, lat: 43.84, heading: 157 }] };
  const world = await createWorld({ store, source: async cell => ({ cell, start: T - T % 3_600_000 - 864e5, hours: Array(72).fill(CALM) }), now, random: Math.random, line, places: [], villages: villagesEvery(line, 20_000) });
  const server = createHttp({ store, world, pepper: PEPPER, now }).listen(0, '127.0.0.1');
  await new Promise(done => server.once('listening', done));
  after(() => { server.close(); server.closeAllConnections(); });
  const at = `http://127.0.0.1:${(server.address() as { port: number }).port}/api`;
  const back = await fetch(`${at}/session`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ secret: SECRET }) });
  assert.equal(back.status, 204);
  for (const Cookie of [back.headers.get('set-cookie')!.split(';')[0], `hive=${writeCookie(SECRET, PEPPER)}`]) {
    const state = await (await fetch(`${at}/state`, { headers: { Cookie } })).json();
    assert.deepEqual([state.pseudo, state.sister], ['Miellette é🐝', 2]);
  }
});
test('what a killed server left beside its file is read too', async () => {
  const { file, db: old } = sqlite('killed'), cwd = join(folder, 'left'), left = join(cwd, 'hyperbzz.sqlite'), db = await freshDatabase();
  mkdirSync(cwd);
  for (const end of ['', '-wal']) copyFileSync(file + end, left + end); // still open: all the rows are in the -wal
  old.close();
  await openStore(db);
  assert.deepEqual(await importSqlite(db, left), COUNTS);
});
test('a database that has a hive is left alone, on the second time as on the first', async () => {
  const { file, db: old } = sqlite('twice'), db = await freshDatabase(), store = await openStore(db);
  old.close();
  await store.addHive('hash', 'Autre', 1, newborn);
  assert.equal(await importSqlite(db, file), null);
  assert.equal((await store.hives()).length, 1);
  const again = await freshDatabase();
  await openStore(again);
  assert.ok(await importSqlite(again, file));
  assert.equal(await importSqlite(again, file), null);
});
test('no file, another version, a server still on it, or a row that cannot pass: it throws, and the database stays empty', async () => {
  const db = await freshDatabase(), store = await openStore(db), nothing = async () => assert.deepEqual([await store.hives(), await store.weather()], [[], []]);
  await assert.rejects(importSqlite(db, join(folder, 'nowhere.sqlite')), /no such file/);
  assert.ok(!existsSync(join(folder, 'nowhere.sqlite')));
  await assert.rejects(importSqlite(db, sqlite('three', 3).file), /version 3, and only version 4/);
  const { file, cwd, db: old } = sqlite('held'), server = new DatabaseSync(join(cwd, 'verrou.sqlite'));
  server.exec('BEGIN EXCLUSIVE');
  await assert.rejects(importSqlite(db, file), /still runs/);
  server.close();
  old.exec("UPDATE weather SET hours = 'cut sho'"); // the last table: all the others are written by then
  await assert.rejects(importSqlite(db, file), SyntaxError);
  await nothing();
  old.prepare('UPDATE weather SET hours = ?').run('[]'); old.close();
  assert.deepEqual(await importSqlite(db, file), COUNTS);
});
test('the server copies the file as it starts, says how much, and does not start when it cannot', async () => {
  const MAIN = join(import.meta.dirname, 'main.ts'), { file, db: old } = sqlite('main'), base = await wire();
  old.prepare('UPDATE bee SET line_version = ?').run(line.version); old.close(); // on the line of the disk, or the server refuses to start: serveur/http.test.ts
  const env = { HYPERBZZ_PEPPER: PEPPER, HYPERBZZ_PORT: '0', HYPERBZZ_DATABASE_URL: base.url };
  const start = (HYPERBZZ_IMPORT_SQLITE: string) => new Promise<string>((done, fail) => {
    const server = execFile(process.execPath, [MAIN], { cwd: folder, env: { ...env, HYPERBZZ_IMPORT_SQLITE }, timeout: 30_000 }, () => done(said));
    let said = '';
    for (const out of [server.stdout!, server.stderr!]) out.on('data', chunk => { said += chunk; if (said.includes('listens on')) server.kill('SIGKILL'); });
    server.on('error', fail);
  });
  const missing = await start(join(folder, 'missing.sqlite'));
  assert.match(missing, /missing\.sqlite was not copied, and the database is as it was: there is no such file/); assert.doesNotMatch(missing, /listens on/);
  assert.match(await start(file), /is copied \(hive 2, bee 3, sample 2500, event 1, stage 1, encounter 1, find 1, weather 1\)[^]*listens on/);
  assert.match(await start(file), /already has hives, so nothing was copied[^]*listens on/);
  await base.close();
});
