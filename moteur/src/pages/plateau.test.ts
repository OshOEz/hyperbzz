import assert from 'node:assert/strict';
import test from 'node:test';
import plateau from '../../../referentiel/lignes/lyon-valensole/plateau.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage } from '../ui/dom.fake.ts';
import { createTrial } from './plateau.ts';

test('the sun stands still and the air goes on, or her wings would not beat', async () => {
  fakePage();
  const trial = createTrial(fr, plateau, 0), first = trial.next(1 / 60);
  await new Promise(done => setTimeout(done, 20));
  const then = trial.next(1 / 60);
  assert.equal(then.t, first.t);
  assert.ok(then.air! - first.air! >= 15);
});
