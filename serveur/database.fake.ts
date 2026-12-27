// The databases of the tests: PGlite runs the real SQL. It takes seconds to start, so a file of tests has one, and each database in it is a schema.
import { once } from 'node:events';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { createServer, type AddressInfo, type Socket } from 'node:net';
import { join } from 'node:path';
import { after } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import type { Database, Queries } from './database.ts';

const MODULES = join(import.meta.dirname, '../node_modules'), { version } = JSON.parse(readFileSync(join(MODULES, '@electric-sql/pglite/package.json'), 'utf8'));
const READY = join(MODULES, `.cache/pglite-${version}.tar`), startParams = [...PGlite.defaultStartParams, '-c', 'shared_buffers=4MB'];
/** An installed PostgreSQL, still empty. The first test that needs one prepares it; the others start from there, in a fifth of the time and half the memory. */
async function start(): Promise<PGlite> {
  if (existsSync(READY)) return PGlite.create({ startParams, loadDataDir: new Blob([readFileSync(READY)]) });
  const first = await PGlite.create({ startParams }), draft = `${READY}.${process.pid}`;
  mkdirSync(join(MODULES, '.cache'), { recursive: true });
  writeFileSync(draft, await (await first.dumpDataDir('none')).bytes()); renameSync(draft, READY); // whole for the other files of tests, which run at the same time
  return first;
}

let lite: Promise<PGlite> | undefined, last = Promise.resolve(), shown = '', nth = 0;
after(async () => { await (await lite)?.close(); }); // left open, a timer of PGlite holds the process for ten seconds
/** Each answer comes a moment later, as from a real server: the other requests go on meanwhile, and two that should not mix have time to. */
const over = (db: Pick<PGlite, 'query'>): Queries => ({ query: async <Row>(text: string, values?: unknown[]) => { const { rows } = await db.query<Row>(text, values); await new Promise(setImmediate); return rows; } });

/** An empty database. Its statements wait for each other's turn, and for those of the other databases of the file: as with one connection. */
export async function freshDatabase(): Promise<Database> {
  const one = await (lite ??= start()), schema = `base_${nth++}`;
  await one.query(`CREATE SCHEMA ${schema}`);
  function turn<T>(work: () => Promise<T>): Promise<T> {
    const mine = last.then(async () => {
      if (shown !== schema) await one.query(`SET search_path TO ${schema}`);
      shown = schema;
      return work();
    });
    last = mine.then(() => {}, () => {});
    return mine;
  }
  return {
    query: (text, values) => turn(() => over(one).query(text, values)),
    transaction: work => turn(() => one.transaction(tx => work(over(tx)))),
    close: async () => {},
  };
}

/**
 * PGlite behind a port, to try `pg` for real. All its connections share one session, so a lock is never held by another. `cut`: every
 * connection falls, as when the server stops.
 */
export async function wire(): Promise<{ url: string; lite: PGlite; cut(): void; close(): Promise<void> }> {
  const lite = await start(), sockets = new Set<Socket>();
  let turn = Promise.resolve();
  const server = createServer(socket => {
    let waiting = Buffer.alloc(0), started = false, open = false;
    sockets.add(socket);
    const leave = () => { turn = turn.then(async () => { if (open) await lite.exec('ROLLBACK'); open = false; }); }; // PostgreSQL does it for a session that ends
    socket.on('error', () => {}).on('close', () => { sockets.delete(socket); leave(); }).on('data', data => {
      waiting = Buffer.concat([waiting, data]);
      for (;;) { // whole messages only: a letter, but for the first one, then a length
        const letter = Number(started);
        if (waiting.length < letter + 4) return;
        const size = letter + waiting.readUInt32BE(letter);
        if (waiting.length < size) return;
        const message = new Uint8Array(waiting.subarray(0, size));
        waiting = waiting.subarray(size); started = true;
        if (letter && message[0] === 88) { leave(); socket.end(); return; } // Terminate: PGlite would close its only session
        turn = turn.then(async () => {
          const answer = await lite.execProtocolRaw(message);
          if (answer.at(-6) === 90) open = answer.at(-1) !== 73; // ReadyForQuery: idle, or in a transaction
          if (answer.length && !socket.destroyed) socket.write(answer);
        });
      }
    });
  }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  const cut = () => { for (const socket of sockets) socket.destroy(); };
  return { url: `postgres://postgres:a-password@127.0.0.1:${(server.address() as AddressInfo).port}/postgres`, lite, cut, async close() { cut(); server.close(); await lite.close(); } };
}
