// The link of a passport: the game, and after `#` the key of a collection. A browser never sends what follows `#`.
const MARK = '#bzz='; // short, for a light QR code, and nobody else's

export const linkOf = (secret: string): string => `${location.origin}/${MARK}${secret}`;

/** The key in what a QR code says, null when it is not a passport of the game. The site is not compared: the key only ever goes to our own server. */
export const keyIn = (text: string): string | null => /^https?:\/\/[^#]*#bzz=(\d{16})$/.exec(text)?.[1] ?? null;

const KEPT = 'bzz.key'; // in this tab: the page may fail to load before the server has the key
/**
 * Takes the key out of the address of the page, at once: a shared address does not hold it, but the history of the browser can keep the link as it was opened.
 * Without one there, the key that this tab still keeps. Null when there is none. As it was written: the server refuses a wrong one.
 */
export function takeKey(): string | null {
  if (!location.hash.startsWith(MARK)) { try { return sessionStorage.getItem(KEPT); } catch { return null; } }
  const key = location.hash.slice(MARK.length);
  try { sessionStorage.setItem(KEPT, key); } catch { /* storage is refused: the page has the key all the same */ }
  history.replaceState(null, '', location.pathname + location.search);
  return key;
}
/** The server has said yes or no: the next opening of the page does not ask again. */
export function forgetKey(): void { try { sessionStorage.removeItem(KEPT); } catch { /* nothing was kept */ } }
