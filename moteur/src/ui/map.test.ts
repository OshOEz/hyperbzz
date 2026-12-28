import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import places from '../../../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { LogLine } from '../../../commun/api.ts';
import type { Flight } from '../../../commun/flight.ts';
import type { Place } from '../../../commun/line.ts';
import { HOUR } from '../../../commun/sun.ts';
import type { Reading } from '../live.ts';
import { fakePage } from './dom.fake.ts';
import { placeWords } from './deck.ts';
import { createMap, type Ahead } from './map.ts';

const T = Date.parse('2026-06-21T12:00Z');
const reading = (facts: Partial<Flight>): Reading => ({ serverNow: T, receivedAt: T, speed: 25, landsAt: T + 3 * HOUR, flight: { phase: 'flying', s: 82_000, t: T, stage: 2, wokenAt: T, landing: null, destination: null, free: false, energy: 100, ...facts } });
const landed = (stage: number, s: number) => ({ kind: 'landed', t: T, stage, name: null, sample: { t: T, s } }) as LogLine;

/** The map, once the page has shown it: `button` on the landscape, and the screen it opens. */
function shown(facts: Partial<Flight> = {}, ahead: Ahead = { halt: 'Trois-Alvéoles', landsS: 162_200 }, { texts = fr as Record<string, string>, relief = async () => [[200, 8000, 65000, 10, 0, 0, 10]], log = async (): Promise<LogLine[] | string> => [landed(1, 60_000)] } = {}) {
  const { page } = fakePage(), asked = { relief: 0, log: 0 };
  const map = createMap(texts, texts === fr ? 'fr' : 'en', line, places as Place[], { relief: () => { asked.relief++; return relief(); }, log: () => { asked.log++; return log(); } });
  page.body.append(map.button as never);
  const [button, dialog] = [page.body.all('button').find(b => b.id === 'minimap')!, page.body.all('dialog')[0]], [turn, close] = dialog.all('button');
  const say = () => dialog.all('p').map(p => p.textContent.replaceAll('\u00a0', ' ')), names = (node = dialog) => node.all('text').map(text => text.textContent);
  const show = (more: Partial<Flight> = facts, next = ahead) => map.show(reading(more), next, T);
  return { page, map, button, dialog, turn, close, say, names, show, asked };
}

test('the small map has its name for a screen reader, and asks for nothing before the landscape is seen', () => {
  const { button, asked, show, names } = shown();
  assert.deepEqual([button.ariaLabel, asked.relief, names(button).length], ['Ouvrir la carte', 0, 0]);
  show(); show();
  assert.deepEqual([asked.relief, asked.log], [1, 0]);
  assert.ok(names(button).includes('Valence'));
  assert.equal(shown({}, null, { texts: en }).button.ariaLabel, 'Open the map');
});
test('a touch opens the map that guides: the next town, what is left, when she lands', () => {
  const { button, dialog, show, say, names } = shown();
  button.click(); assert.equal(dialog.open, false); // nobody knows yet where she is
  show(); button.click();
  assert.equal(dialog.open, true);
  assert.deepEqual(say(), ['Au-dessus de', 'La Roche-de-Glun', 'Valence, dans 12 km', '236 km.', 'Vers Trois-Alvéoles', 'Elle se pose dans 3 h 00']);
  assert.ok(names().includes('Valence') && names().includes('N') && !names().includes('Lyon'));
});
test('its title is the one of the flight deck, over a town that it announces and between two of them', () => {
  for (const [s, commune, next] of [[95_000, 'Valence', 'Livron-sur-Drôme, dans 15 km'], [134_600, 'Montélimar', 'Donzère, dans 15 km'], [131_000, 'La Coucourde', 'Montélimar, dans 3,6 km'], [line.length - 9_000, 'Valensole', '']] as const) {
    const { show, button, say } = shown({ s }), deck = placeWords(fr, 'fr', places as Place[], s);
    show(); button.click();
    assert.deepEqual(say().slice(0, 3), [deck.over, deck.commune, next]);
    assert.equal(deck.commune, commune);
  }
});
test('one button goes from her to the whole line and back, with the places where she slept and where she sleeps tonight', async () => {
  const { button, turn, show, names } = shown();
  show(); button.click(); await null;
  assert.equal(turn.textContent, 'Toute la ligne');
  turn.click();
  assert.equal(turn.textContent, 'Suivre');
  for (const name of ['Lyon', 'Valensole', '1', '2']) assert.ok(names().includes(name), name);
  turn.click();
  assert.ok(!names().includes('Valensole'));
});
test('an instant drawn again knows no night after it, and yellow is for tonight alone', async () => {
  const nights = async (s: number, ahead?: Ahead) => {
    const { button, turn, dialog, show } = shown({ s, stage: 3 }, ahead, { log: async () => [landed(1, 61_000), landed(2, 124_000)] });
    show(); button.click(); await null; turn.click();
    return dialog.all('circle').flatMap(({ attributes: { class: name, r } }) => (r === '10' ? [name] : []));
  };
  assert.deepEqual(await nights(30_000, null), []);
  assert.deepEqual(await nights(61_000, null), ['slept']); // as she lands there
  assert.deepEqual(await nights(100_000, null), ['slept']);
  assert.deepEqual(await nights(131_000, { halt: 'Arc-en-Cire', landsS: 185_900 }), ['slept', 'slept', 'tonight']);
});
test('closed, the focus is back on the small map; the next time it follows her again', () => {
  const { page, button, dialog, turn, close, show, map } = shown();
  show(); button.click(); turn.click(); close.click();
  assert.deepEqual([dialog.open, page.activeElement === button], [false, true]);
  button.click();
  assert.equal(turn.textContent, 'Toute la ligne');
  map.close();
  assert.equal(dialog.open, false);
});
test('at rest, arrived, in the last kilometre and in an instant drawn again, it says what is true', () => {
  const said = (facts: Partial<Flight>, ahead?: Ahead) => { const { show, button, say, turn } = shown(facts, ahead); show(); button.click(); return [...say(), turn.textContent]; }, glun = ['Au-dessus de', 'La Roche-de-Glun'], there = ['Au-dessus de', 'Valensole'];
  assert.deepEqual(said({ phase: 'resting' }, { halt: 'Vigne-Bourdonne', landsS: 162_200 }), [...glun, 'Valence, dans 12 km', '236 km.', 'À l’auberge : Vigne-Bourdonne', 'Elle se repose', 'Toute la ligne']);
  assert.deepEqual(said({ phase: 'arrived', s: line.length }, { halt: 'Valensole', landsS: line.length }), [...there, '', '0 km.', 'Elle est à Valensole', 'Arrivée à 14 h 00', 'Suivre']);
  assert.deepEqual(said({ s: line.length - 420, destination: line.length }, { halt: 'Valensole', landsS: line.length }), [...there, '', '0 km.', 'Vers Valensole', 'Elle arrive dans 3 h 00', 'Toute la ligne']);
  assert.deepEqual(said({}, null), [...glun, 'Valence, dans 12 km', '236 km.', '', '', 'Toute la ligne']);
  assert.deepEqual(said({ phase: 'arrived', s: line.length }, null), [...there, '', '0 km.', 'Elle est à Valensole', '', 'Suivre']); // her arrival, drawn again
});
test('without its relief or its logbook the map still opens', async () => {
  const { show, button, turn, names } = shown({}, undefined, { relief: async () => { throw new Error('404'); }, log: async () => 'offline' });
  show(); button.click(); await null; turn.click();
  assert.ok(names().includes('Lyon') && !names().includes('1'));
});
