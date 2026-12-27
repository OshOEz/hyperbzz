// What goes wrong, in the journal: whole the first time, then a count. A fault that lasts would fill the disk, one stack a minute for each hive.
import { HOUR } from '../commun/sun.ts';

/** `kind`: what two faults have in common when they are the same one. `text`: what to write if it is the first in an hour. */
export type Log = (kind: string, text: string) => void;
export function createLog(): Log {
  const more = new Map<string, number>();
  return (kind, text) => {
    const times = more.get(kind);
    more.set(kind, times === undefined ? 0 : times + 1);
    if (times !== undefined) return;
    console.error(text);
    setTimeout(() => {
      const hidden = more.get(kind);
      more.delete(kind);
      if (hidden) console.error(`${kind}: ${hidden} more in the last hour`);
    }, HOUR).unref();
  };
}
