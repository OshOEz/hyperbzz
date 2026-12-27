// The door to PostgreSQL: a server through `pg`, or PGlite, the same PostgreSQL inside this process, for the tests and for a trial with nothing installed.
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import pg from 'pg';
import { note } from './log.ts';

/** One statement at a time, its values apart. JSON goes in as text (`JSON.stringify`): `pg` would write an array the PostgreSQL way. */
export interface Queries { query<Row = unknown>(text: string, values?: unknown[]): Promise<Row[]> }
export interface Database extends Queries {
  /** Written whole, or not at all when `work` throws. Inside, only `tx`: another query would wait for this one to end, for ever with PGlite. */
  transaction<T>(work: (tx: Queries) => Promise<T>): Promise<T>;
  close(): Promise<void>;
}

pg.types.setTypeParser(pg.types.builtins.INT8, Number); // `pg` gives text; an instant is far under 2^53

const WORLD = 4_892_617; // the number of the lock, any one: advisory locks are counted for each database apart
const PATIENCE = 5000, AGAIN = 250; // milliseconds, choix de l'agent: at a release, the server before this one may have just been stopped
const PROBE = 15_000;
// Choix de l'agent. A connection cut without a word: nobody waits longer than `query_timeout`, and the server lets go of the row it held.
const LIMITS = { connectionTimeoutMillis: 5000, query_timeout: 10_000, idle_in_transaction_session_timeout: 30_000, keepAlive: true };

const over = (db: { query(text: string, values?: any[]): Promise<{ rows: any[] }> }): Queries => ({ query: async (text, values) => (await db.query(text, values)).rows });

/**
 * A PostgreSQL server, for this process alone: null when another one has the database, and then nothing has changed there. A session holds the
 * lock and does nothing else, since the pool changes sessions. `lost` is called when that session ends: from then on another server may take the
 * world, so this one must stop.
 */
export async function openServer(url: string, lost: (why: Error) => void): Promise<Database | null> {
  const keeper = new pg.Client({ ...LIMITS, connectionString: url });
  keeper.on('error', lost);
  await keeper.connect();
  // The server forgets a silent keeper in a minute, not in the two hours of the system; the probe below has told this side long before.
  for (const [name, seconds] of [['idle', 30], ['interval', 10], ['count', 3]]) await keeper.query(`SET tcp_keepalives_${name} = ${seconds}`);
  for (const until = Date.now() + PATIENCE; ;) {
    const { rows: [{ held }] } = await keeper.query('SELECT pg_try_advisory_lock($1) AS held', [WORLD]);
    if (held) break;
    if (Date.now() >= until) { await keeper.end(); return null; }
    await sleep(AGAIN);
  }
  const probe = setInterval(() => { keeper.query('SELECT 1').catch(lost); }, PROBE).unref();

  const pool = new pg.Pool({ ...LIMITS, connectionString: url });
  pool.on('error', error => note(`database: an idle connection is lost: ${error.message}`, console.error)); // the next query opens another
  return {
    ...over(pool),
    async transaction(work) {
      const client = await pool.connect();
      const heard = () => {}; // the query that waits fails too, and says it: without a listener, node would stop here
      client.on('error', heard);
      let failed = true;
      try {
        await client.query('BEGIN');
        const result = await work(over(client));
        const { command } = await client.query('COMMIT');
        if (command !== 'COMMIT') throw new Error('a statement failed inside, and nothing was written'); // PostgreSQL then answers ROLLBACK, without an error
        failed = false;
        return result;
      } finally {
        client.off('error', heard);
        client.release(failed); // closed when it failed: whatever state it is in, PostgreSQL undoes what was not committed
      }
    },
    async close() { clearInterval(probe); await pool.end(); await keeper.end(); },
  };
}

/** PGlite, in memory or in a folder: null when another program has the folder. Never in production, where the package is not even installed. */
export async function openLocal(folder?: string): Promise<Database | null> {
  const mark = `${folder}.pid`; // beside it: PGlite lets two programs open one folder, and they ruin it
  if (folder) {
    if (existsSync(mark) && runs(Number(readFileSync(mark, 'utf8')))) return null; // shortcut: a number used again by another program is taken for a server; delete the file then
    writeFileSync(mark, String(process.pid));
  }
  const { PGlite } = await import('@electric-sql/pglite'), lite = await PGlite.create({ dataDir: folder, startParams: [...PGlite.defaultStartParams, '-c', 'shared_buffers=8MB'] }); // 128 MB by default, for one player
  return {
    ...over(lite),
    transaction: work => lite.transaction(tx => work(over(tx))),
    async close() { await lite.close(); if (folder) rmSync(mark); },
  };
}
function runs(pid: number): boolean {
  try { return process.kill(pid, 0); } catch (error) { return (error as NodeJS.ErrnoException).code === 'EPERM'; }
}
