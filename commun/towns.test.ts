import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import type { Network } from './network.ts';
import { nearestTown, type Town } from './towns.ts';

const read = <T>(path: string): T => JSON.parse(readFileSync(join(import.meta.dirname, '../referentiel', path), 'utf8'));
const towns = read<Town[]>('villes.json'), network = read<Network>('reseau.json'), catalogue = read<{ id: string }[]>('accessoires.json');

test('the 36 towns: 20 and 16, each with a bee and an item of its own, on the network', () => {
  assert.deepEqual([towns.filter(x => x.tier === 'main').length, towns.filter(x => x.tier === 'rare').length], [20, 16]);
  for (const key of ['id', 'name', 'bee', 'item'] as const) assert.equal(new Set(towns.map(x => x[key])).size, 36, key);
  for (const { id, name, lon, lat, item } of towns) {
    assert.match(id, /^[a-z]+(-[a-z]+)*$/);
    assert.deepEqual(network.towns[name], [lon, lat], name);
    assert.ok(catalogue.some(x => x.id === item), item);
  }
  assert.equal(new Set(towns.map(x => x.region)).size, 13);
});

test('until the other lines are flown, bees leave from nine towns only', () => {
  assert.deepEqual(towns.filter(x => x.open).map(x => x.id), ['marseille', 'lyon', 'nice', 'montpellier', 'saint-etienne', 'dijon', 'clermont-ferrand', 'limoges', 'besancon']); // each line that enters the game changes this list
});

test('the nearest open town: a closed one is never given', () => {
  const all = towns.map(x => ({ ...x, open: x.id !== 'ajaccio' }));
  assert.equal(nearestTown(all, 5.45, 43.2).id, 'marseille');
  assert.equal(nearestTown(all, 8.74, 41.92).id, 'nice');       // in Corsica, before its line
  assert.equal(nearestTown(all, -4.1, 48.0).id, 'brest');       // Quimper: a rare one counts too
  assert.throws(() => nearestTown(all.map(x => ({ ...x, open: false })), 5, 45), /no town is open/);
});
