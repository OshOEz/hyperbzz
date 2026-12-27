// What goes wrong, in the journal: whole the first time, then a count. A fault that lasts would fill the disk, one stack a minute for each hive.
import { HOUR } from '../commun/sun.ts';

const KEPT = 50, LONGEST = 2000; // lines, and characters in one of them
const lines: { t: number; text: string }[] = []; // shortcut: in memory, a restart forgets; `journalctl` has them all
/** Writes a line in the journal, and remembers it for the maintainer's panel. */
export function note(text: string, print = console.log): void {
  print(text);
  lines.push({ t: Date.now(), text: text.slice(0, LONGEST) });
  if (lines.length > KEPT) lines.shift();
}
/** The oldest first. */
export const lastLines = (): readonly { t: number; text: string }[] => lines;

/** `kind`: what two faults have in common when they are the same one. `text`: what to write if it is the first in an hour. */
export type Log = (kind: string, text: string) => void;
export function createLog(): Log {
  const more = new Map<string, number>();
  return (kind, text) => {
    const times = more.get(kind);
    more.set(kind, times === undefined ? 0 : times + 1);
    if (times !== undefined) return;
    note(text, console.error);
    setTimeout(() => {
      const hidden = more.get(kind);
      more.delete(kind);
      if (hidden) note(`${kind}: ${hidden} more in the last hour`, console.error);
    }, HOUR).unref();
  };
}
