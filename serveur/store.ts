// Everything the server keeps, in one SQLite file. The only module that knows about SQL.
import { dirname, join } from 'node:path';
import type { Find, StageSheet } from '../commun/api.ts';
import { FRESH, type DrawState, type Drawn } from '../commun/draws.ts';
import type { Flight, FlightEvent, Sample } from '../commun/flight.ts';
import type { WeatherSeries } from '../commun/weather.ts';
import { copiesOf, saveCopy } from './backup.ts';
import { note } from './log.ts';

// node:sqlite warns that it is experimental when it loads: that warning alone is silenced, whatever the command line.
const { emitWarning } = process;
process.emitWarning = () => {};
export const { DatabaseSync } = process.getBuiltinModule('node:sqlite');
process.emitWarning = emitWarning;

/** One entry per version of the file, `PRAGMA user_version`. A published entry never changes: add the next one. */
export const VERSIONS = [`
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

/** The bee of a hive that travels, or the last one that did. `sister`: her rank in the hive, from 1. `outfit`: the one of the hive. */
export type Bee = { id: number; pseudo: string; outfit: string[]; sister: number; lineVersion: number; flight: Flight; draws: DrawState };
/** What a draw put on her way. An ambush has neither item nor spot, until the game has hornets. */
export type Encounter = { id: number; t: number; kind: Drawn; item: string | null; spot: string | null };
export type Store = ReturnType<typeof openStore>;

const held: InstanceType<typeof DatabaseSync>[] = []; // kept in sight: collected as garbage, a lock would fall without a word
/**
 * Takes the folder of a database for this process, until it ends, SIGKILL included. False when another server has it: two of them would refuse
 * each other's writes, and one could migrate the file under the other. The lock is on a file of its own: the database stays open to others.
 */
export function holdFolder(file: string): boolean {
  if (file === ':memory:') return true;
  const lock = new DatabaseSync(join(dirname(file), 'verrou.sqlite'));
  try { lock.exec('BEGIN EXCLUSIVE'); } catch (error) {
    lock.close();
    if ((error as { errcode?: number }).errcode === 5) return false; // SQLITE_BUSY
    throw error;
  }
  held.push(lock);
  return true;
}

/** `versions`: only a test gives others. */
export function openStore(file: string, versions = VERSIONS) {
  const db = new DatabaseSync(file);
  db.exec('PRAGMA journal_mode = WAL');
  const { version } = db.prepare('SELECT user_version AS version FROM pragma_user_version').get() as { version: number };
  if (version > versions.length) throw new Error(`${file} is at version ${version}, this server knows ${versions.length}: docs/exploitation.md, « Revenir en arrière après une migration »`);
  const copyTo = (to: string): void => { db.prepare('VACUUM INTO ?').run(to); };
  if (version && version < versions.length) { // the server before this one could not open the file any more; without its copy, nothing changes
    const copy = saveCopy(copiesOf(file), `hyperbzz-avant-migration-${version}-vers-${versions.length}.sqlite`, copyTo);
    note(`the database goes from version ${version} to version ${versions.length}. As it was: ${copy}`);
  }

  function transaction<T>(write: () => T): T {
    db.exec('BEGIN IMMEDIATE');
    try {
      const result = write();
      db.exec('COMMIT');
      return result;
    } catch (error) {
      if (db.isTransaction) db.exec('ROLLBACK');
      throw error;
    }
  }
  versions.slice(version).forEach((sql, i) => transaction(() => db.exec(`${sql}; PRAGMA user_version = ${version + i + 1}`)));

  const sql = {
    addHive: db.prepare('INSERT INTO hive (secret_hash, pseudo) VALUES (?, ?)'),
    hiveOf: db.prepare('SELECT id FROM hive WHERE secret_hash = ?'),
    addBee: db.prepare('INSERT INTO bee (hive, sister, line_version, phase, s, t, stage, woken_at, landing, energy, draws) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'),
    bee: db.prepare(`SELECT bee.id, pseudo, outfit, draws, sister, line_version AS lineVersion, phase, s, t, stage, woken_at AS wokenAt, landing, energy
      FROM bee JOIN hive ON hive.id = bee.hive WHERE hive = ? ORDER BY sister DESC LIMIT 1`),
    // `seenAt`: her birth, as long as no bee of the hive has flown; then the first take-off, which is an event a minute later.
    hives: db.prepare(`SELECT pseudo, sister, phase, s, t, stage, woken_at AS wokenAt, landing, energy,
      coalesce((SELECT min(event.t) FROM event JOIN bee AS any_bee ON any_bee.id = event.bee WHERE any_bee.hive = hive.id), woken_at, t) AS seenAt
      FROM hive JOIN bee ON bee.hive = hive.id WHERE sister = (SELECT max(sister) FROM bee AS any_bee WHERE any_bee.hive = hive.id) ORDER BY hive.id DESC`),
    size: db.prepare('SELECT page_count * page_size AS size FROM pragma_page_count, pragma_page_size'),
    flying: db.prepare("SELECT hive FROM bee WHERE phase = 'flying'"),
    linesFlown: db.prepare("SELECT DISTINCT line_version FROM bee WHERE phase <> 'arrived' ORDER BY line_version"),
    fly: db.prepare('UPDATE bee SET phase = ?, s = ?, t = ?, stage = ?, woken_at = ?, landing = ?, energy = ? WHERE id = ?'),
    arrived: db.prepare("SELECT id, sister, (SELECT min(out_at) FROM bee AS any_bee WHERE any_bee.hive = bee.hive) AS outAt FROM bee WHERE hive = ? AND phase = 'arrived' ORDER BY sister DESC LIMIT 1"),
    goOut: db.prepare('UPDATE bee SET out_at = ? WHERE id = ? AND out_at IS NULL'),
    addSample: db.prepare('INSERT INTO sample (bee, t, s, speed, weather) VALUES (?, ?, ?, ?, ?)'),
    samples: db.prepare('SELECT t, s, speed, weather FROM sample WHERE bee = ? ORDER BY t'),
    addEvent: db.prepare('INSERT INTO event (bee, t, kind, s) VALUES (?, ?, ?, ?)'),
    tookOffAt: db.prepare("SELECT min(t) AS t FROM event WHERE bee = ? AND kind = 'wake'"),
    events: db.prepare('SELECT kind, event.t, event.s FROM event JOIN bee ON bee.id = event.bee WHERE hive = ? ORDER BY event.t'),
    beeEvents: db.prepare('SELECT kind, t, s FROM event WHERE bee = ? ORDER BY t'),
    addSheet: db.prepare('INSERT INTO stage (bee, stage, sheet) VALUES (?, ?, ?)'),
    sheet: db.prepare('SELECT sheet FROM stage WHERE bee = ? AND stage = ?'),
    saveDraws: db.prepare('UPDATE bee SET draws = ? WHERE id = ?'),
    addEncounter: db.prepare('INSERT INTO encounter (bee, t, kind, item, spot) VALUES (?, ?, ?, ?, ?)'),
    encounters: db.prepare('SELECT id, t, kind, item, spot FROM encounter WHERE bee = ? ORDER BY id'),
    addFind: db.prepare('INSERT INTO find (hive, item, bee, t, s, speed, weather, place) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'),
    feed: db.prepare('UPDATE bee SET energy = min(100, energy + ?) WHERE id = ?'),
    finds: db.prepare('SELECT bee, t, s, speed, weather, item, place FROM find WHERE hive = ? ORDER BY t'),
    wear: db.prepare('UPDATE hive SET outfit = ? WHERE id = ?'),
    saveWeather: db.prepare('INSERT OR REPLACE INTO weather (cell, fetched_at, start, hours) VALUES (?, ?, ?, ?)'),
    weather: db.prepare('SELECT cell, fetched_at, start, hours FROM weather'),
  };
  const columns = (f: Flight) => [f.phase, f.s, f.t, f.stage, f.wokenAt, f.landing, f.energy];
  const addBee = (hive: number, sister: number, lineVersion: number, flight: Flight, draws = FRESH): void => { sql.addBee.run(hive, sister, lineVersion, ...columns(flight), JSON.stringify(draws)); };
  const addSample = (bee: number, { t, s, speed, weather }: Sample): void => { sql.addSample.run(bee, t, s, speed, JSON.stringify(weather)); };

  return {
    /** A hive and its first bee. Gives the number of the hive. */
    addHive: (secretHash: string, pseudo: string, lineVersion: number, flight: Flight): number => transaction(() => {
      const hive = Number(sql.addHive.run(secretHash, pseudo).lastInsertRowid);
      addBee(hive, 1, lineVersion, flight);
      return hive;
    }),
    /** The next bee of a hive: `bee` gives her from now on. */
    addBee,
    hiveOf: (secretHash: string): number | undefined => (sql.hiveOf.get(secretHash) as { id: number } | undefined)?.id,
    bee(hive: number): Bee {
      const row = sql.bee.get(hive) as (Flight & Omit<Bee, 'flight' | 'outfit' | 'draws'> & { outfit: string; draws: string | null }) | undefined;
      if (!row) throw new Error(`no hive ${hive}`);
      const { id, pseudo, outfit, sister, lineVersion, draws, ...flight } = row;
      return { id, pseudo, outfit: JSON.parse(outfit), sister, lineVersion, flight, draws: draws ? JSON.parse(draws) : FRESH }; // no draws: a bee born before the game had any
    },
    /** Every hive with its last bee, the newest hive first. `seenAt`: its birth, or its first take-off once it has one. */
    hives: (): { pseudo: string; sister: number; seenAt: number; flight: Flight }[] => sql.hives.all().map(row => {
      const { pseudo, sister, seenAt, ...flight } = row as Flight & { pseudo: string; sister: number; seenAt: number };
      return { pseudo, sister, seenAt, flight };
    }),
    /** Bytes. */
    size: (): number => (sql.size.get() as { size: number }).size,
    /** The hives whose bee is in the air. */
    flying: (): number[] => sql.flying.all().map(row => row.hive as number),
    /** The versions of the line that the bees still on their way were measured on. */
    linesFlown: (): number[] => sql.linesFlown.all().map(row => row.line_version as number),
    /** What `advance` gives, written whole or not at all. */
    save: (bee: number, { flight, samples, events }: { flight: Flight; samples: Sample[]; events: FlightEvent[] }): void => transaction(() => {
      for (const sample of samples) addSample(bee, sample);
      for (const { t, kind, s } of events) sql.addEvent.run(bee, t, kind, s);
      sql.fly.run(...columns(flight), bee);
    }),
    addSample,
    samples: (bee: number): Sample[] => sql.samples.all(bee).map(row => ({ ...row, weather: JSON.parse(row.weather as string) }) as Sample),
    events: (hive: number): FlightEvent[] => sql.events.all(hive).map(row => ({ ...row }) as FlightEvent),
    /** All that one bee has flown. */
    journey(bee: number): { samples: Sample[]; events: FlightEvent[] } { return { samples: this.samples(bee), events: sql.beeEvents.all(bee).map(row => ({ ...row }) as FlightEvent) }; },
    /** Written once for each stage, and never again. */
    saveSheet: (bee: number, sheet: StageSheet): void => { sql.addSheet.run(bee, sheet.title.stage, JSON.stringify(sheet)); },
    sheet(bee: number, stage: number): StageSheet | null { const row = sql.sheet.get(bee, stage); return row ? JSON.parse(row.sheet as string) : null; },
    /** What a signal of her player changes, with what the draw put on her way, if anything. */
    saveDraws: (bee: number, draws: DrawState, met?: Omit<Encounter, 'id'>): void => transaction(() => {
      sql.saveDraws.run(JSON.stringify(draws), bee);
      if (met) sql.addEncounter.run(bee, met.t, met.kind, met.item, met.spot);
    }),
    /** The oldest first. */
    encounters: (bee: number): Encounter[] => sql.encounters.all(bee).map(row => ({ ...row }) as Encounter),
    /** An object joins the hive, once: the table refuses a second one. `energy`: what it gives the bee, 100 at most. */
    addFind: (hive: number, bee: number, { item, t, s, speed, weather, place }: Find, energy: number): void => transaction(() => {
      sql.addFind.run(hive, item, bee, t, s, speed, JSON.stringify(weather), place);
      sql.feed.run(energy, bee);
    }),
    /** All that the hive found, or one of its bees, the oldest first. */
    finds: (hive: number, only?: number): Find[] => sql.finds.all(hive).filter(({ bee }) => !only || bee === only).map(({ bee, ...row }) => ({ ...row, weather: JSON.parse(row.weather as string) }) as Find),
    wear: (hive: number, items: string[]): void => { sql.wear.run(JSON.stringify(items), hive); },
    /** The last bee of a hive that reached the end of the line, null before the first one. `outAt`: when a bee of the hive first came out of the tube, she or a sister before her. */
    arrived: (hive: number): { id: number; sister: number; outAt: number | null } | null => { const row = sql.arrived.get(hive); return row ? { ...row } as { id: number; sister: number; outAt: number | null } : null; },
    /** Her first way out. The later ones change nothing. */
    goOut: (bee: number, t: number): void => { sql.goOut.run(t, bee); },
    tookOffAt: (bee: number): number | null => (sql.tookOffAt.get(bee) as { t: number | null }).t,
    /** Replaces what was known of the cell. */
    saveWeather: ({ cell, start, hours }: WeatherSeries, fetchedAt: number): void => { sql.saveWeather.run(cell, fetchedAt, start, JSON.stringify(hours)); },
    weather: (): { fetchedAt: number; series: WeatherSeries }[] => sql.weather.all().map(row => (
      { fetchedAt: row.fetched_at as number, series: { cell: row.cell as string, start: row.start as number, hours: JSON.parse(row.hours as string) } })),
    /** A whole copy of the database, while it is in use. The server answers nobody meanwhile. */
    copyTo,
    close: (): void => db.close(),
  };
}
