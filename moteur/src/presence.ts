// Tells the server that somebody is looking, once a minute while she flies. The server decides what comes of it (commun/draws.ts).
import { MINUTE } from '../../commun/sun.ts';

const ASLEEP = 2000; // milliseconds without a picture: the page was hidden, or the phone in a pocket

/** `send`: gets how long ago the last gesture was, in milliseconds. */
export function createPresence(send: (gestureAgo: number) => void, hidden = () => document.hidden) {
  let gesture = Date.now(), seen = -Infinity, next = 0;
  return {
    /** The player touched something. */
    gesture(): void { gesture = Date.now(); },
    /** At each picture. */
    update(flying: boolean): void {
      const now = Date.now();
      if (hidden()) return;
      if (now - seen > ASLEEP) { gesture = now; next = 0; } // to open the page is a gesture
      seen = now;
      if (!flying) next = 0;
      else if (now >= next) { next = now + MINUTE; send(now - gesture); }
    },
  };
}
