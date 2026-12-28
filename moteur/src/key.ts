// The link of a passport: the game, and after `#` the key of a collection. A browser never sends what follows `#`.
const MARK = '#bzz='; // short, for a light QR code, and nobody else's

export const linkOf = (secret: string): string => `${location.origin}/${MARK}${secret}`;

/** The key in what a QR code says, null when it is not a passport of the game. The site is not compared: the key only ever goes to our own server. */
export const keyIn = (text: string): string | null => /^https?:\/\/[^#]*#bzz=(\d{16})$/.exec(text)?.[1] ?? null;

/** Takes the key out of the address of the page, at once: neither the history nor a shared address keeps it. Null when there is none. As it was written: the server refuses a wrong one. */
export function takeKey(): string | null {
  if (!location.hash.startsWith(MARK)) return null;
  const key = location.hash.slice(MARK.length);
  history.replaceState(null, '', location.pathname + location.search);
  return key;
}
