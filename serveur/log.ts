// What goes wrong, in the journal: whole the first time, then a count. A fault that lasts would fill the disk, one stack a minute for each hive.
import { HOUR } from '../commun/sun.ts';

const KEPT = 50, LONGEST = 2000; // lines, and characters in one of them
const lines: { t: number; text: string; error: boolean }[] = []; // shortcut: in memory, a restart forgets; `journalctl` has them all
/**
 * The journal is written without any address of a player; should one slip in, the panel does not show it. Whatever could be one goes: better
 * a word too many. The first half of an address alone, or an encoded one, would pass: no message of the server writes that.
 */
export const maskAddresses = (text: string): string => text.replace(/[\da-f:.]{2,}/gi, run => (run.includes('::') || run.split(':').length > 7 || /\d(\.\d+){3}/.test(run) ? '[address]' : run));
/** Writes a line in the journal, and remembers it for the maintainer's panel, masked before it is cut. */
export function note(text: string, print = console.log): void {
  print(text);
  lines.push({ t: Date.now(), text: maskAddresses(text).slice(0, LONGEST), error: print === console.error });
  if (lines.length > KEPT) lines.shift();
}
/** The oldest first. */
export const lastLines = (): readonly { t: number; text: string; error: boolean }[] => lines;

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
