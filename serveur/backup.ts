// Copies of the database: one a day, the last seven kept, and one before each migration. docs/exploitation.md says how to put one back.
import { chmodSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { HOUR } from '../commun/sun.ts';
import type { Store } from './store.ts';

const KEPT = 7, COPY = /^hyperbzz-\d{4}-\d\d-\d\d\.sqlite$/;
const RETRY = HOUR; // after a failure (choix de l'agent): a disk that is full is shared with others

/** The folder of the copies of a database, beside it. */
export const copiesOf = (database: string): string => join(dirname(database), 'sauvegardes');

/** Gives the copy its name only once whole, and leaves nothing behind when it fails. Copies hold pseudos: nobody else may read them. */
export function saveCopy(folder: string, name: string, write: (file: string) => void): string {
  const copy = join(folder, name), draft = join(folder, 'en-cours.sqlite');
  const clear = () => { for (const file of [draft, `${draft}-journal`]) rmSync(file, { force: true }); };
  mkdirSync(folder, { recursive: true });
  chmodSync(folder, 0o700);
  clear(); // of a server that died while writing it
  try {
    write(draft);
    chmodSync(draft, 0o600);
    renameSync(draft, copy);
  } catch (error) { clear(); throw error; }
  return copy;
}

/** A copy asked for by hand. One name for all of them: it replaces the one asked for before, never one of a day (choix de l'agent). */
export const saveNow = (store: Store, folder: string): string => saveCopy(folder, 'hyperbzz-a-la-demande.sqlite', store.copyTo);
/** The whole copies that are there, of any kind, and the newest. */
export function copiesIn(folder: string): { count: number; last: { at: number; size: number } | null } {
  const names = existsSync(folder) ? readdirSync(folder).filter(name => /^hyperbzz-.*\.sqlite$/.test(name)) : [];
  const copies = names.map(name => { const { mtimeMs, size } = statSync(join(folder, name)); return { at: Math.floor(mtimeMs), size }; }).sort((a, b) => b.at - a.at);
  return { count: copies.length, last: copies[0] ?? null };
}

/** To call as often as one likes: it does nothing when the copy of the day (UTC) is there, nor in the hour after a failure. True when it has just made it. */
export function createBackup(store: Store, folder: string): (t: number) => boolean {
  let notBefore = 0;
  return t => {
    const name = `hyperbzz-${new Date(t).toISOString().slice(0, 10)}.sqlite`;
    if (t < notBefore || existsSync(join(folder, name))) return false;
    notBefore = t + RETRY;
    saveCopy(folder, name, store.copyTo);
    notBefore = 0;
    for (const old of readdirSync(folder).filter(name => COPY.test(name)).sort().slice(0, -KEPT)) rmSync(join(folder, old));
    return true;
  };
}
