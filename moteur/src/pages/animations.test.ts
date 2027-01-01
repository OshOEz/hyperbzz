import assert from 'node:assert/strict';
import test from 'node:test';
import type { Sites } from '../../../commun/kinds.ts';
import type { Village } from '../../../commun/line.ts';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { EXIT, exitOf } from '../acts/exit.ts';
import { joinOf } from '../acts/join.ts';
import type { GameScene, Moment } from '../scene/scene.ts';
import { haltOf } from '../scene/station.ts';
import { bare, towerless } from '../scene/village.fake.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { createActs } from './animations.ts';

const sites = known as unknown as Sites, haltAt = (id: string) => haltOf((villages as Village[]).find(village => village.id === id)!, sites), LYON = haltAt('lyon');
function open(address = '', calm = false) {
  const { page } = fakePage(); Object.assign(globalThis, { matchMedia: () => ({ matches: calm }) });
  const director = createActs(fr, line, villages as Village[], sites, new URLSearchParams(address)), buttons = page.body.all('button').filter(({ textContent }) => textContent !== 'Passer');
  const next = (seconds = 0.1) => { const moment = director.next(seconds) as Moment; director.drawn!({ pending: 0 } as GameScene, seconds, { triangles: 1000, drawCalls: 10 }); return moment; };
  /** Plays the act to its end, and gives the picture after it. */
  const end = () => { for (let i = 0; i < 300; i++) { const moment = next(); if (!moment.staged) return moment; } throw new Error('it never ends'); };
  return { page, director, next, end, buttons, press: (text: string) => { const button = buttons.find(b => b.textContent === text); assert.ok(button, text); button.click(); }, chosen: () => buttons.filter(b => b.attributes['aria-pressed'] === 'true').map(b => b.textContent) };
}

test('one village of each kind, day or night, six versions, two acts: each button replays at once', () => bare(() => {
  const { buttons, chosen, next, end, press, director } = open();
  assert.deepEqual(buttons.map(b => b.textContent), ['Traboule-Miel', 'Gué-des-Butineuses', 'Rive-Bourdonnante', 'Mont-Nectar', 'Essaim-du-Midi', 'Château-Propolis', 'Gradins-Dorés', 'Pollen-les-Melons', 'Jour', 'Nuit', 'Longue', 'Clin d’œil', 'Courte', 'Éclair', 'Première fois', 'Calme', 'La sortie', 'Le retour']);
  assert.deepEqual(chosen(), ['Traboule-Miel', 'Jour', 'Longue']);
  assert.equal(director.view(), 'vision-tube');
  const first = next();
  assert.deepEqual([first.staged!.place, first.station, first.cut], [EXIT.long[0].place, LYON, true]);
  const inn = end();
  assert.deepEqual([inn.rest, inn.s, inn.station], ['coffee', 0, LYON]);
  for (const button of ['Nuit', 'Rive-Bourdonnante', 'Courte']) { press(button); const again = next(); assert.deepEqual([again.staged!.place, again.cut], [EXIT.long[0].place, true], button); }
  assert.deepEqual(chosen(), ['Rive-Bourdonnante', 'Nuit', 'Courte']);
  const night = end();
  assert.deepEqual([night.rest, night.s, new Date(night.t).getUTCHours()], ['sleep', 243_262, 22]);
  press('Le retour');
  assert.deepEqual(next().staged!.place, joinOf('short', sites.merindol, 'barge')[0].place);
  press('Éclair'); // the last act, and not the first one
  assert.deepEqual(next().staged!.place, joinOf('quick', sites.merindol, 'barge')[0].place);
  const away = end(), later = next();
  assert.deepEqual([away.rest, away.speed], [undefined, 25]);
  assert.ok(away.s > 243_262 + 9 && later.s > away.s, `${away.s} ${later.s}`);
}));
test('the veil of a night is dark', () => {
  const { page, press } = open('heure=nuit'), veil = page.body.all('div').find(({ id }) => id === 'veil')!;
  assert.equal(veil.className, 'dark'); press('Jour'); assert.equal(veil.className, '');
});
test('the address chooses', () => bare(() => {
  const { chosen, next, end } = open('village=orange&heure=nuit&version=courte&acte=retour&vitesse=5');
  assert.deepEqual(chosen(), ['Nuit', 'Courte']); // Orange has no button
  const first = next();
  assert.deepEqual([first.station, first.staged!.place, new Date(first.t).getUTCHours()], [haltAt('orange'), joinOf('short', sites.orange, 'roofs')[0].place, 22]);
  assert.equal(end().speed, 5);
  assert.deepEqual(open('village=paris&version=rapide').chosen(), ['Traboule-Miel', 'Jour', 'Longue']);
}));
test('the first time of a kind: the carrier leaves without her above a village, and she simply rides where the kind has no gag', () => bare(() => {
  towerless('entraigues', () => {
    const inn = open('version=premiere&village=entraigues'), said = inn.page.body.all('p').at(-1)!, heard = new Set<string>(); assert.deepEqual(inn.chosen(), ['Jour', 'Première fois']);
    for (let i = 0; i < 100; i++) { inn.next(); heard.add(said.textContent); }
    assert.ok(heard.has(fr['act.exit.left']) && exitOf('first', sites.entraigues, 'clearing') !== EXIT.short);
  });
  const barge = open('version=premiere&village=merindol'); let last = 0; for (; barge.next().staged; last++); assert.ok(Math.abs(last / 10 - exitOf('short', sites.merindol, 'barge').at(-1)!.at) < 0.3, `${last}`);
}));
test('it writes the instant and the cost of the act, for the pictures', () => {
  const { page, next, end } = open(), { dataset } = page.body;
  next(); assert.equal(dataset.at, '0.00');
  next(); next(); assert.deepEqual([dataset.at, dataset.cost], ['0.20', '1000 10']);
  end(); assert.equal(dataset.at, '');
});
test('its words are in both languages', () => {
  const keys = (texts: object) => Object.keys(texts).filter(key => key.startsWith('acts.')).sort();
  assert.equal(keys(fr).length, 14); assert.deepEqual(keys(en), keys(fr));
});
test('less motion: the calm version is chosen, unless the address says another one', () => {
  assert.deepEqual([open('', true).chosen()[2], open('version=eclair', true).chosen()[2]], ['Calme', 'Éclair']);
});
test('after an act the focus is on the button that began it', () => {
  const { page, press, end, buttons } = open();
  press('Le retour'); assert.equal(page.activeElement!.textContent, 'Passer');
  end(); assert.equal(page.activeElement, buttons.find(b => b.textContent === 'Le retour'));
});
