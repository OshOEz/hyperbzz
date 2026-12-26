// One copy of the database a day, the last seven kept. docs/exploitation.md says how to put one back.
import { chmodSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import type { Store } from './store.ts';

const KEPT = 7, COPY = /^hyperbzz-\d{4}-\d\d-\d\d\.sqlite$/;

/** To call as often as one likes: it does nothing when the copy of the day (UTC) is there, and gives true when it has just made it. The copies hold pseudos: nobody else may read them. */
export function createBackup(store: Store, folder: string): (t: number) => boolean {
  mkdirSync(folder, { recursive: true });
  chmodSync(folder, 0o700);
  return t => {
    const copy = join(folder, `hyperbzz-${new Date(t).toISOString().slice(0, 10)}.sqlite`), draft = join(folder, 'en-cours.sqlite');
    if (existsSync(copy)) return false;
    rmSync(draft, { force: true }); // of a server that died while writing it
    store.copyTo(draft);
    chmodSync(draft, 0o600);
    renameSync(draft, copy); // a copy has its name only once whole
    for (const old of readdirSync(folder).filter(name => COPY.test(name)).sort().slice(0, -KEPT)) rmSync(join(folder, old));
    return true;
  };
}
