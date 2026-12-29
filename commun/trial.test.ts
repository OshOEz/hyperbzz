import assert from 'node:assert/strict';
import test from 'node:test';
import villes from '../referentiel/villes.json' with { type: 'json' };
import type { Journey } from './journey.ts';
import type { Town } from './towns.ts';
import { trialJourneys, trialTowns } from './trial.ts';

test('a trial: every town is open but Ajaccio, and those without a journey borrow the one of Lyon', () => {
  const before = structuredClone(villes), towns = trialTowns(villes as Town[]), [lyon, own] = ['lyon', 'saint-etienne'].map(id => ({ id, line: { id } }) as Journey);
  const journeys = trialJourneys(towns, new Map([['lyon', lyon], ['saint-etienne', own]]));
  assert.deepEqual(towns.filter(town => !town.open).map(town => town.id), ['ajaccio']);
  assert.deepEqual([...journeys.keys()], towns.filter(town => town.open).map(town => town.id));
  assert.equal(journeys.get('saint-etienne'), own);
  assert.deepEqual(journeys.get('paris'), { ...lyon, id: 'paris' });
  assert.deepEqual(villes, before);
});
