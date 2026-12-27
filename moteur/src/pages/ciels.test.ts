import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Moment } from '../scene/scene.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { SKIES, createSkies } from './ciels.ts';

test('ten skies over one place: a touch changes the weather and the day at once, and nothing else', () => {
  const { page } = fakePage(), director = createSkies(fr, line, null), next = (seconds: number) => director.next(seconds) as Moment, buttons = page.body.all('button'), names = Object.keys(SKIES);
  assert.equal(buttons.length, 10);
  const before = next(0);
  assert.deepEqual([before.weather, before.cut, next(1).cut], [SKIES[names[0]].weather, true, false]);
  buttons[7].click();
  const after = next(1);
  assert.deepEqual([after.s, after.weather, after.t, after.cut], [before.s, SKIES[names[7]].weather, SKIES[names[7]].t + 1000, true]);
  assert.equal(next(1).cut, false);
});
