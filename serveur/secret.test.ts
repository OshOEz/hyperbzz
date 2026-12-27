import assert from 'node:assert/strict';
import test from 'node:test';
import { newSecret, readCookie, secretHash, writeCookie } from './secret.ts';

const PEPPER = 'a pepper for the tests, long enough';

test('a secret is sixteen digits, never the same', () => {
  const secrets = Array.from({ length: 1000 }, newSecret);
  assert.ok(secrets.every(secret => /^\d{16}$/.test(secret)));
  assert.equal(new Set(secrets).size, 1000);
  assert.ok(secrets.some(secret => secret.startsWith('0')) && secrets.some(secret => secret[8] === '0')); // no digit is favoured or lost
});
test('the hash depends on the secret and on the pepper', () => {
  const hash = secretHash('0123456789012345', PEPPER);
  assert.match(hash, /^[0-9a-f]{64}$/);
  assert.equal(secretHash('0123456789012345', PEPPER), hash);
  assert.notEqual(secretHash('0123456789012346', PEPPER), hash);
  assert.notEqual(secretHash('0123456789012345', `${PEPPER}!`), hash);
});
test('a cookie gives its secret back, only when this server signed it', () => {
  const secret = '0123456789012345', cookie = writeCookie(secret, PEPPER);
  assert.equal(readCookie(cookie, PEPPER), secret);
  assert.ok(!cookie.includes(secretHash(secret, PEPPER))); // a leaked cookie or a leaked file does not give the other
  for (const forged of ['', secret, `${secret}.`, `${secret}.${secretHash(secret, PEPPER)}`, cookie.replace('0123', '0124'), `${cookie}0`, cookie.slice(0, -1), `${cookie.slice(0, -1)}é`]) {
    assert.equal(readCookie(forged, PEPPER), null, forged);
  }
  assert.equal(readCookie(cookie, `${PEPPER}!`), null);
});
