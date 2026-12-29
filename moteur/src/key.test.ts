import assert from 'node:assert/strict';
import test from 'node:test';
import { forgetKey, keyIn, linkOf, takeKey } from './key.ts';

const SECRET = '0123456789012345';
test('the link of a passport gives its key back, and nothing else does', () => {
  Object.assign(globalThis, { location: { origin: 'https://jeu.example' } });
  assert.equal(linkOf(SECRET), `https://jeu.example/#bzz=${SECRET}`);
  assert.equal(keyIn(linkOf(SECRET)), SECRET);
  for (const other of ['', 'https://jeu.example/', SECRET, `#bzz=${SECRET}`, `https://jeu.example/?bzz=${SECRET}`, `https://jeu.example/#bzz=${SECRET}6`, 'https://jeu.example/#bzz=123', `javascript:0#bzz=${SECRET}`, 'WIFI:S:ruche;;']) assert.equal(keyIn(other), null, other);
});
/** What a tab keeps from one opening of the page to the next. */
const keptIn = (kept: Map<string, string>) => ({ sessionStorage: { getItem: (name: string) => kept.get(name) ?? null, setItem: (name: string, value: string) => { kept.set(name, value); }, removeItem: (name: string) => { kept.delete(name); } } });
test('the key leaves the address as soon as it is read, even a wrong one; another name after # stays', () => {
  const put = (hash: string, tab = keptIn(new Map())) => {
    const replaced: string[] = [];
    Object.assign(globalThis, { ...tab, location: { hash, pathname: '/', search: '?rendu=poly' }, history: { replaceState: (_: unknown, __: string, to: string) => replaced.push(to) } });
    return [takeKey(), replaced];
  };
  assert.deepEqual(put(`#bzz=${SECRET}`), [SECRET, ['/?rendu=poly']]);
  assert.deepEqual(put('#bzz=12'), ['12', ['/?rendu=poly']]);
  assert.deepEqual([put('#demo'), put('')], [[null, []], [null, []]]);
  const tab = keptIn(new Map());
  put(`#bzz=${SECRET}`, tab);
  assert.deepEqual([put('', tab), put('#demo', tab)], [[SECRET, []], [SECRET, []]]); // the page did not load, and opens again
  assert.deepEqual([put('#bzz=12', tab), put('', tab)], [['12', ['/?rendu=poly']], ['12', []]]); // the last link counts
  forgetKey(); assert.deepEqual(put('', tab), [null, []]);
  const shut = () => { throw new Error('SecurityError'); };
  assert.deepEqual(put(`#bzz=${SECRET}`, { sessionStorage: { getItem: shut, setItem: shut, removeItem: shut } }), [SECRET, ['/?rendu=poly']]);
  forgetKey();
});
