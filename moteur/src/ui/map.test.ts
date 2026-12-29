import assert from 'node:assert/strict';
import test from 'node:test';
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import places from '../../../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import known from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import type { LogLine, State, Stop } from '../../../commun/api.ts';
import type { Flight } from '../../../commun/flight.ts';
import type { Line, Place, Village } from '../../../commun/line.ts';
import { HOUR } from '../../../commun/sun.ts';
import type { Reading } from '../live.ts';
import { fakePage } from './dom.fake.ts';
import { placeWords } from './deck.ts';
import { createMap, offerOf, type Ahead, type Offer } from './map.ts';

const T = Date.parse('2026-06-21T12:00Z'), villages = known as Village[];
const reading = (facts: Partial<Flight>): Reading => ({ serverNow: T, receivedAt: T, speed: 25, landsAt: T + 3 * HOUR, flight: { phase: 'flying', s: 82_000, t: T, stage: 2, wokenAt: T, destination: null, free: false, energy: 100, ...facts } });
const landed = (stage: number, s: number) => ({ kind: 'landed', t: T, stage, name: null, sample: { t: T, s } }) as LogLine;

/** A second later, when the map looks at her again. */
let passed = 0;
const mockLater = (act: () => void) => { const { now } = performance, later = now.call(performance) + (passed += 5000); performance.now = () => later; try { act(); } finally { performance.now = now; } };

/** The map, once the page has shown it: `button` on the landscape, and the screen it opens. */
function shown(facts: Partial<Flight> = {}, ahead: Ahead = { halt: 'Trois-Alvéoles', landsS: 162_200 }, { texts = fr as Record<string, string>, relief = async () => [[200, 8000, 65000, 10, 0, 0, 10]], log = async (): Promise<LogLine[] | string> => [landed(1, 60_000)] } = {}) {
  const { page } = fakePage(), asked = { relief: 0, log: 0 }, left: string[] = [], passed: number[] = [];
  const map = createMap(texts, texts === fr ? 'fr' : 'en', { line, places: places as Place[] }, { relief: () => { asked.relief++; return relief(); }, log: () => { asked.log++; return log(); } }, village => { left.push(village); }, sister => { passed.push(sister); });
  page.body.append(map.button as never);
  const [button, dialog] = [page.body.all('button').find(b => b.id === 'minimap')!, page.body.all('dialog')[0]], [turn, close] = dialog.all('button').slice(-2);
  const say = () => dialog.all('p').filter(p => p.className !== 'said' && p.id !== 'no-return').map(p => p.textContent.replaceAll('\u00a0', ' ')), names = (node = dialog) => node.all('text').map(text => text.textContent);
  const show = (more: Partial<Flight> = facts, next = ahead, offer: Offer | null = null) => map.show(reading(more), next, T, offer);
  return { left, passed, page, map, button, dialog, turn, close, say, names, show, asked };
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
test('the halt she flies to has the name of its village on the map, on her way and on the whole line', async () => {
  const { button, turn, show, names } = shown({ s: 40_000 }, { halt: 'Tuile-Rousse', landsS: 44_100 });
  show(); button.click(); await null;
  assert.ok(names().includes('Tuile-Rousse'), String(names()));
  turn.click(); assert.ok(names().includes('Tuile-Rousse'), String(names()));
  const again = shown({ s: 40_000 }, null); again.show(); again.button.click();
  assert.ok(again.names().includes('Roussillon'), String(again.names())); // an instant drawn again knows no halt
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

// The choice: at rest in Orange, with 64 points.
const orange = villages.find(v => v.id === 'orange')!, resting = { phase: 'resting', s: orange.s } as const, there: Ahead = { halt: orange.name, landsS: orange.s };
const stops = villages.filter(v => v.s > orange.s).map(({ ...village }): Stop => { const km = (village.s - orange.s) / 1000; return { ...village, km, cost: km, lasts: km / 25 * HOUR, inReach: km <= 64, readyAt: km <= 64 || km > 100 ? null : T + (km - 64) / 10 * HOUR, visited: false }; });
const offer: Offer = { stops, energy: 64, coffee: false, halt: orange };
function choosing(what = offer) {
  const all = shown(resting, there), choose = (more = what) => all.show(resting, there, more);
  const halts = () => all.dialog.all('button').slice(0, -3), go = () => all.dialog.all('button').at(-3)!, classes = () => all.dialog.all('circle').map(c => c.attributes.class);
  return { ...all, choose, halts, go, classes, seen: () => all.dialog.all('p').filter(p => !p.hidden && !p.parent!.hidden).map(p => p.textContent.replaceAll('\u00a0', ' ')).filter(Boolean) };
}
test('at the inn the big map is the choice: the halts, lit or grey, and a departure', () => {
  const { page, map, dialog, choose, halts, go, classes, seen, names, left } = choosing();
  map.open();
  assert.deepEqual([dialog.open, map.on], [false, true]); // it opens at the next picture, on what is true then
  choose();
  assert.deepEqual([dialog.open, page.activeElement === halts()[0]], [true, true]);
  assert.deepEqual(seen(), ['À l’auberge', 'Arc-en-Cire', '64 de nectar : 64 km de portée']);
  assert.equal(halts().length, stops.length);
  assert.deepEqual(classes().filter(name => name.startsWith('stop')), ['stop', 'stop', 'stop', 'stop far', 'stop far', 'stop far', 'stop far']);
  assert.ok(names().includes('Rive-Bourdonnante') && !names().includes('Mallemort') && !names().includes('N'), String(names()));
  assert.equal(go().disabled, true);
  halts()[1].click();
  assert.deepEqual(classes().filter(name => name.startsWith('stop')), ['stop', 'stop picked', 'stop', 'stop far', 'stop far', 'stop far', 'stop far']);
  go().click();
  assert.deepEqual(left, ['cavaillon']);
});
test('a halt that is picked says what it takes and what will be left, the coffee counted, and nothing when it is out of reach', () => {
  const { map, choose, halts, seen, dialog } = choosing({ ...offer, coffee: true }), meter = () => dialog.all('div').find(({ className }) => className === 'meter')!;
  map.open(); choose();
  assert.deepEqual([seen()[2], meter().attributes['aria-valuenow'], meter().hidden], ['64 de nectar : 64 km de portée, 10 de plus avec le café', '64', false]);
  halts()[1].click(); // Cavaillon, 38.1 km
  assert.deepEqual([seen()[2], meter().attributes['aria-valuenow']], ['39 de nectar pour y aller, il en restera 35 avec le café', '74']);
  const hatched = () => meter().all('svg')[0].innerHTML.split('url(#').length - 1;
  assert.equal(hatched(), 5); // from 74 down to 35
  halts()[3].click();
  assert.equal(hatched(), 0);
  assert.deepEqual([seen()[2], meter().attributes['aria-valuenow']], ['64 de nectar : 64 km de portée, 10 de plus avec le café', '64']);
});
test('the head and the list give one price, and what is left is never less than nothing', () => {
  for (const [energy, cost, words] of [[44.2, 44.1, '45 de nectar pour y aller, il en restera 0'], [64, 0.0, '1 de nectar pour y aller, il en restera 63']] as const) {
    const { map, choose, halts, seen } = choosing({ ...offer, energy, stops: [{ ...stops[0], km: cost, cost, inReach: true }] });
    map.open(); choose(); halts()[0].click();
    assert.equal(seen()[2], words); assert.ok(halts()[0].textContent.replaceAll('\u00a0', ' ').endsWith(words.split(' pour')[0]), halts()[0].textContent);
  }
});
test('the halt that is picked is the first to have its name on the map', () => {
  const { map, choose, halts, names } = choosing(); map.open(); choose();
  for (const i of [2, 0]) { halts()[i].click(); assert.equal(names()[0], stops[i].name); }
});
test('a hive stands before the name of a village, and before no commune', () => {
  const inn = choosing(); inn.map.open(); inn.choose();
  const hives = (node: typeof inn.dialog) => node.all('g').filter(g => g.attributes.class === 'hive').length;
  assert.equal(hives(inn.dialog), inn.names().length);
  const drawn = (node: typeof inn.dialog) => node.all('span').filter(span => span.innerHTML.includes('class="hive"')).length;
  assert.deepEqual([drawn(inn.dialog.all('p').find(p => p.className === 'commune')!), inn.halts().map(drawn)], [1, stops.map(() => 1)]); // the head, and each halt of the list
  const { show, button, dialog, turn, names } = shown(); show(); button.click(); turn.click();
  assert.deepEqual([hives(dialog), names().length > 2], [1, true]); // the halt she flies to, among the towns
});
test('the head of the choice says the coffee, for what it gives, and an inn of fortune by its commune', () => {
  const seen = (what: Partial<Offer>) => { const { map, choose, seen } = choosing({ ...offer, ...what }); map.open(); choose(); return seen(); };
  assert.equal(seen({ coffee: true })[2], '64 de nectar : 64 km de portée, 10 de plus avec le café');
  assert.equal(seen({ coffee: true, energy: 94.6 })[2], '94 de nectar : 94 km de portée, 5 de plus avec le café');
  assert.equal(seen({ coffee: true, energy: 100 })[2], '100 de nectar : 100 km de portée');
  assert.deepEqual(seen({ halt: null }).slice(0, 2), ['Auberge de fortune', placeWords(fr, 'fr', places as Place[], orange.s).commune]);
});
test('the whole line shows the same halts, and the next opening forgets the pick', () => {
  const { map, button, turn, close, choose, halts, go, classes } = choosing();
  choose(); button.click(); // from the landscape too
  halts()[0].click(); turn.click();
  assert.equal(classes().filter(name => name.startsWith('stop')).length, stops.length);
  assert.equal(turn.textContent, 'Devant elle'); // she does not fly: there is nobody to follow
  close.click();
  assert.equal(map.on, false);
  map.open(); choose();
  assert.deepEqual([go().textContent, turn.textContent], ['Choisis une halte', 'Toute la ligne']);
});
test('in flight, arrived or in an instant drawn again it offers no departure', () => {
  for (const [facts, ahead] of [[{}, undefined], [{ phase: 'arrived', s: line.length }, { halt: 'Valensole', landsS: line.length }], [resting, null]] as [Partial<Flight>, Ahead | undefined][]) {
    const { map, dialog, show, say } = shown(facts, ahead);
    map.open(); show();
    assert.equal(dialog.open, true);
    assert.deepEqual([dialog.all('button').filter(b => b.ariaPressed !== null).length, dialog.all('button').at(-3)!.parent!.hidden], [0, true]);
    assert.ok(say().some(text => / km\.$/.test(text)));
  }
});
test('she leaves while the map is open: the choice goes, and the map follows her', () => {
  const { map, dialog, choose, show, say, halts, classes } = choosing();
  map.open(); choose(); halts()[0].click();
  mockLater(() => show({ s: orange.s, destination: stops[0].s, phase: 'flying' }, { halt: stops[0].name, landsS: stops[0].s }, null));
  assert.deepEqual([dialog.all('button').length, classes().some(name => name.startsWith('stop'))], [3, false]);
  assert.ok(say().includes('Vers Entre-deux-Nectars'));
});
test('a click on the picture picks the halt under it, and the list shows it', () => {
  const { page, map, dialog, choose, halts, go, show } = choosing(), picture = dialog.all('svg').find(node => node.attributes.class === 'chart')!; // the comb of her gauge is a drawing too, and comes first
  const dot = () => { const { cx, cy } = dialog.all('circle').filter(c => c.attributes.class.startsWith('stop'))[2].attributes; return { clientX: Number(cx) + 5, clientY: Number(cy) - 5 }; };
  map.open(); choose();
  picture.click({ clientX: 1, clientY: 1 }); assert.equal(go().disabled, true);
  const at = dot(); picture.click(at);
  assert.deepEqual([halts()[2].ariaPressed, page.shown === halts()[2], go().textContent], ['true', true, 'Partir vers Rive-Bourdonnante']);
  mockLater(() => show({}, undefined, null)); picture.click(at); // in flight a touch on it does nothing
  assert.equal(dialog.all('button').length, 3);
});
test('the other bees are on the map with their names; a touch on one closes it and passes to her, and the whole map holds them all', () => {
  const west: Line = { ...line, id: 'west', points: line.points.slice(0, 200).map(p => ({ ...p, x: p.x - 60_000 })) }, others = [{ sister: 2, name: 'Garance', line: west, s: 5000 }];
  const { map, button, dialog, turn, passed } = shown(), show = () => map.show(reading({}), null, T, null, others), picture = dialog.all('svg').find(node => node.attributes.class === 'chart')!;
  const her = () => { const [x, y] = dialog.all('path').find(p => p.attributes.class === 'bee other')!.attributes.transform.match(/-?[\d.]+/g)!.map(Number); return { x, y }; };
  show(); button.click();
  assert.equal(turn.textContent, fr['map.all']); assert.ok(her().x < 0 || her().x > 390); // far from the one on show
  turn.click(); const { x, y } = her();
  assert.ok(x > 0 && x < 390 && y > 0 && y < 600 && dialog.all('text').some(text => text.textContent === 'Garance'));
  assert.ok(dialog.all('path').find(p => p.attributes.class === 'beside')!.attributes.d.startsWith('M'));
  picture.click({ clientX: x + 100, clientY: y }); assert.deepEqual([passed, dialog.open], [[], true]);
  picture.click({ clientX: x + 6, clientY: y - 6 }); assert.deepEqual([passed, dialog.open], [[2], false]);
});
test('what goes wrong is said on the map, which covers the news of the page, in a place that never leaves it, and only while she chooses', () => {
  const { map, dialog, choose, show } = choosing(), said = dialog.all('p').find(p => p.className === 'said')!;
  map.open(); choose();
  assert.deepEqual([said.textContent, said.hidden], ['', false]); // a status that comes with its words is not read aloud
  map.tell(fr['error.not-left']);
  assert.deepEqual([said.textContent, said.hidden, said.attributes.role], [fr['error.not-left'], false, 'status']);
  mockLater(() => show({}, undefined, null));
  assert.deepEqual([said.textContent, said.hidden], ['', false]);
  mockLater(() => choose()); map.tell('');
  assert.deepEqual([said.textContent, said.hidden], ['', false]);
});
test('there is a choice only while she rests and the server has told her halts', () => {
  const state = { now: T, stops, coffee: true, halt: orange, flight: { ...reading({}).flight, ...resting, t: T - 2 * HOUR, energy: 44 } } as unknown as State;
  assert.deepEqual(offerOf(state), { stops, energy: 64, coffee: true, halt: orange });
  assert.equal(offerOf({ ...state, stops: [] }), null); // she has landed without the server
  for (const phase of ['flying', 'arrived'] as const) assert.equal(offerOf({ ...state, flight: { ...state.flight, phase } }), null);
});
