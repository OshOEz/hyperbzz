// The way from the SQLite file of before to PostgreSQL, once: docs/exploitation.md, « Reprendre les données de SQLite ».
// shortcut: remove once production has been migrated, with its test and HYPERBZZ_IMPORT_SQLITE. The only place that still touches node:sqlite.
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { GAUGE } from '../commun/dosage.ts';
import type { Database } from './database.ts';

// node:sqlite warns that it is experimental when it loads: that warning alone is silenced, whatever the command line.
const { emitWarning } = process;
process.emitWarning = () => {};
const { DatabaseSync } = process.getBuiltinModule('node:sqlite');
process.emitWarning = emitWarning;

const VERSION = 4, CHUNK = 1000; // the last version of the file, and the rows sent at a time
/** The tables, those that others refer to first, and their columns that hold JSON: text there, `jsonb` here. */
const TABLES: Record<string, string[]> = { hive: ['outfit'], bee: ['draws'], sample: ['weather'], event: [], stage: ['sheet'], encounter: [], find: ['weather'], weather: ['hours'] };

/**
 * Copies every table, all or nothing. Null when the database already has a hive: nothing is touched. Throws when it has none and the file
 * cannot be read whole: a world opened empty there would close the door to the import.
 */
export async function importSqlite(db: Database, file: string): Promise<Record<string, number> | null> {
  const isEmpty = async (from: Pick<Database, 'query'>) => !(await from.query('SELECT 1 FROM hive LIMIT 1')).length;
  if (!await isEmpty(db)) return null;
  if (!existsSync(file)) throw new Error('there is no such file');
  const lock = new DatabaseSync(join(dirname(file), 'verrou.sqlite')); // the server of before holds it as long as it runs
  try {
    try { lock.exec('BEGIN EXCLUSIVE'); } catch (error) { throw (error as { errcode?: number }).errcode === 5 ? new Error('the server of before still runs on it: stop it first') : error; } // SQLITE_BUSY
    const old = new DatabaseSync(file, { readOnly: true });
    try {
      const { version } = old.prepare('SELECT user_version AS version FROM pragma_user_version').get() as { version: number };
      if (version !== VERSION) throw new Error(`it is at version ${version}, and only version ${VERSION} is read`);
      return await db.transaction(async tx => {
        if (!await isEmpty(tx)) return null;
        const counts: Record<string, number> = {};
        for (const [table, json] of Object.entries(TABLES)) {
          const rows = old.prepare(`SELECT * FROM ${table}`).all();
          for (const row of rows) for (const column of json) if (row[column] !== null) row[column] = JSON.parse(row[column] as string);
          const names = Object.keys(rows[0] ?? {}).join(', ');
          for (let i = 0; i < rows.length; i += CHUNK) await tx.query(`INSERT INTO ${table} (${names}) SELECT ${names} FROM jsonb_populate_recordset(NULL::${table}, $1::jsonb)`, [JSON.stringify(rows.slice(i, i + CHUNK))]);
          counts[table] = rows.length;
        }
        await tx.query("UPDATE bee SET energy = $1 WHERE phase <> 'arrived'", [GAUGE]); // what the migration to the villages did, before these rows came
        for (const table of ['hive', 'bee', 'encounter']) await tx.query(`SELECT setval(pg_get_serial_sequence('${table}', 'id'), max(id)) FROM ${table} HAVING max(id) IS NOT NULL`); // the next number follows those that came with the rows
        return counts;
      });
    } finally { old.close(); }
  } finally { lock.close(); }
}
