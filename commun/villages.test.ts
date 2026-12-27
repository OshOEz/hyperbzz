import assert from 'node:assert/strict';
import test from 'node:test';
import places from '../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import line from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import villages from '../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import { villagesEvery } from './villages.fake.ts';
import { villageAt, villagesAhead } from './villages.ts';

test('the villages of the real line: in order, from Lyon to its very end, 15 to 25 km apart', () => {
  assert.deepEqual([villages[0].s, villages[0].place, villages.at(-1)!.id, villages.at(-1)!.s], [0, 'Lyon', 'valensole', line.length]);
  villages.slice(1).forEach(({ s, id }, i) => { const gap = s - villages[i].s; assert.ok(gap >= 15_000 && gap <= 25_000, `${id}: ${gap} m`); });
});

test('each one has a name of its own, and stands on a commune of the line, less than 3 km away', () => {
  assert.equal(new Set(villages.map(v => v.id)).size, villages.length); assert.equal(new Set(villages.map(v => v.name)).size, villages.length);
  for (const { id, s, name, place } of villages) {
    assert.match(id, /^[a-z-]+$/); assert.doesNotMatch(name, /^Les? /); // « au », « aux »: the sentences do not know them
    assert.ok(places.some(p => p.kind === 'commune' && p.name === place && Math.abs(p.at - s) < 3000), id);
  }
});

test('where she is, and what is ahead', () => {
  assert.equal(villageAt(villages, 186_000)!.id, 'orange'); assert.equal(villageAt(villages, 186_001), null);
  assert.deepEqual(villagesAhead(villages, 281_000).map(v => v.id), ['manosque', 'valensole']); // not the one she is at
  assert.deepEqual(villagesAhead(villages, line.length), []);
});

test('made-up villages: one every so many metres, and one at the very end', () => {
  const made = villagesEvery({ id: 'small', version: 1, length: 200, points: [] }, 100);
  assert.deepEqual(made, [
    { id: 'v0', s: 0, name: 'Village 0', place: 'Place 0' },
    { id: 'v1', s: 100, name: 'Village 1', place: 'Place 1' },
    { id: 'end', s: 200, name: 'End', place: 'End' },
  ]);
});
