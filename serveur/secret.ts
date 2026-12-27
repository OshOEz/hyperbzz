// The secret number, the only key of a hive. The database holds its hash, the player's cookie holds the number.
import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';

/** 16 digits, drawn in two halves: `randomInt` stops at 2^48. */
export const newSecret = (): string => [0, 0].map(() => String(randomInt(1e8)).padStart(8, '0')).join('');

/** The only thing stored. Without the pepper, a stolen database cannot be searched for its numbers. */
export const secretHash = (secret: string, pepper: string): string => createHmac('sha256', pepper).update(secret).digest('hex');

// The cookie is signed (choix de l'agent): otherwise every route would answer a guess, not only the one that counts them.
const signature = (secret: string, pepper: string): string => secretHash(`cookie:${secret}`, pepper);
export const writeCookie = (secret: string, pepper: string): string => `${secret}.${signature(secret, pepper)}`;
export function readCookie(value: string, pepper: string): string | null {
  const [secret, ...rest] = value.split('.'), given = Buffer.from(rest.join('.')), expected = Buffer.from(signature(secret, pepper));
  return given.length === expected.length && timingSafeEqual(given, expected) ? secret : null;
}
