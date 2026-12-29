import assert from 'node:assert/strict';
import test from 'node:test';
import type { AdminReport, BeeDetail, PanelBee } from '../../../commun/api.ts';
import { FILTERS } from '../../../commun/bees.ts';
import { communeOver } from '../../../commun/moments.ts';
import type { Network } from '../../../commun/network.ts';
import { DAY, HOUR, MINUTE } from '../../../commun/sun.ts';
import type { Town } from '../../../commun/towns.ts';
import { CALM } from '../../../commun/weather.ts';
import france from '../../../referentiel/france.json' with { type: 'json' };
import network from '../../../referentiel/reseau.json' with { type: 'json' };
import towns from '../../../referentiel/villes.json' with { type: 'json' };
import { readJourneys } from '../../../serveur/journeys.ts';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from '../ui/dom.fake.ts';
import type { Point } from './atlas.ts';
import { createBees, factsOf, matches, type Ground } from './bees.ts';
import { createWords } from './words.ts';

const NOW = Date.parse('2026-06-21T12:00Z'), journeys = readJourneys(), { line } = journeys.get('lyon')!, ground: Ground = { journeys, towns: towns as Town[], network: network as unknown as Network, france: france as Point[][], villages: [] };
const bee = (id: number, pseudo: string, more: Partial<PanelBee> = {}): PanelBee => ({ id, hive: id + 10, town: 'lyon', pseudo, sister: 1, phase: 'resting', halt: null, s: id * 20_000, since: NOW - 3 * HOUR, seenAt: NOW - 20 * DAY, flown: true, visitAt: null, ...more });
const detail = (one: PanelBee, more: Partial<BeeDetail> = {}): BeeDetail => ({ ...one, now: NOW, stage: 2, energy: 71.6, speed: 0, weather: { ...CALM, windSpeed: 20, windFrom: 350 }, outfit: [], finds: [], trace: [], ...more });
const report = (bees: PanelBee[], now = NOW): AdminReport => ({
  now, bees, births: [], arrivals: [], server: { build: null, startedAt: NOW, size: 1, weather: { readAt: null, failingSince: null }, wrongKeys: 0, log: [] },
  counts: Object.fromEntries(Object.entries(FILTERS).map(([name, one]) => [name, bees.filter(x => one(x, now)).length])) as AdminReport['counts'],
});
const flock = [bee(1, 'Éloïse', { phase: 'flying', halt: 'Arc-en-Cire', visitAt: NOW - MINUTE }), bee(2, '<b>Zoé</b>', { sister: 3 }), bee(3, 'Doyenne', { phase: 'arrived', halt: 'Valensole', s: line.length }), bee(4, 'Miellette', { seenAt: NOW - HOUR, since: NOW - 2 * HOUR, flown: false, s: 0, halt: 'Traboule-Miel' })];
const settle = () => new Promise<void>(done => setImmediate(done));

function setup(bees = flock, from = ground) {
  const { page } = fakePage(), asked: number[] = [], next: { answer: BeeDetail | string | null } = { answer: null }, words = createWords(fr, 'fr');
  const made = createBees(words, from, async id => { asked.push(id); return next.answer ?? detail(bees.find(one => one.id === id)!); });
  made.show(report(bees));
  const view = made.view as unknown as FakeNode, all = (tag: string, name: string) => view.all(tag).filter(({ className }) => className.split(' ').includes(name));
  const rows = () => all('button', 'row'), card = () => all('section', 'card')[0];
  return { page, asked, next, show: made.show, escape: made.escape, view, all, rows, card, counter: (key: string) => all('button', 'counter').find(one => one.textContent.endsWith(fr[`admin.filter.${key}` as keyof typeof fr]))!, press: (text: string) => view.all('button').find(one => one.textContent === text)!.click() };
}

test('a pseudo is found without its accents or its capitals', () => {
  assert.ok(matches('Éloïse', 'elo') && matches('elo', ' ÉLO ') && matches('Zoé', ''));
  assert.ok(!matches('Éloïse', 'zoe'));
});
test('each counter gives its number, and filters the list; touched again, everyone is back', () => {
  const { rows, counter } = setup();
  assert.deepEqual(rows().map(one => one.all('strong')[0].textContent), ['Éloïse', '<b>Zoé</b>', 'Doyenne', 'Miellette']);
  assert.deepEqual(['total', 'here', 'flying', 'resting', 'arrived', 'today', 'week'].map(key => counter(key).all('strong')[0].textContent), ['4', '1', '1', '2', '1', '1', '1']);
  counter('resting').click();
  assert.deepEqual([rows().length, counter('resting').ariaPressed, counter('total').ariaPressed], [2, 'true', 'false']);
  counter('resting').click();
  assert.deepEqual([rows().length, counter('total').ariaPressed], [4, 'true']);
});
test('the search keeps what the counter chose, and says when nobody is left', () => {
  const { view, rows, counter } = setup(), [field] = view.all('input');
  field.value = 'e'; field.dispatchEvent(new Event('input'));
  assert.equal(rows().length, 4);
  field.value = 'miel'; field.dispatchEvent(new Event('input'));
  assert.equal(rows().length, 1);
  counter('flying').click();
  assert.equal(rows().length, 0); assert.ok(view.textContent.includes(fr['admin.nobody']));
});
test('a row opens the card: it takes the focus, and gives it back when it closes', async () => {
  const { rows, card, asked, page, view, escape } = setup(), row = rows()[1];
  assert.equal(card().hidden, true);
  row.focus(); row.click(); await settle();
  assert.deepEqual([card().hidden, asked, page.activeElement === card()], [false, [2], true]);
  assert.ok(card().textContent.includes('<b>Zoé</b>') && card().textContent.includes('Livron') === false && /km 40/.test(card().textContent));
  assert.equal(view.all('b').length, 0);
  escape();
  assert.deepEqual([card().hidden, page.activeElement?.textContent], [true, rows()[1].textContent]);
});
test('the card stays open and is read again each minute; one that follows her keeps her in the middle', async () => {
  const { rows, card, asked, next, show, press, all } = setup(), at = () => all('div', 'stage')[0].all('g').find(one => one.attributes.class?.includes('chosen'))!.attributes.transform.match(/[\d.]+/g)!.map(Number);
  rows()[0].click(); await settle(); press(fr['admin.follow']);
  const moved = { ...flock[0], s: 26_000 };
  next.answer = detail(moved);
  show(report([moved, ...flock.slice(1)], NOW + 15 * MINUTE)); await settle();
  assert.deepEqual([asked, card().hidden], [[1, 1], false]);
  assert.ok(Math.abs(at()[0] - 195) < 1, `${at()}`);
  assert.ok(/km 26/.test(card().textContent));
});
test('an answer that comes after another bee was chosen is not hers', async () => {
  const { rows, card, next } = setup();
  next.answer = detail(flock[0], { finds: [{ t: NOW, item: 'acc-bob', place: 'Lyon' }] }); rows()[0].click();
  next.answer = null; rows()[1].click(); await settle();
  assert.ok(!card().textContent.includes(fr['item.acc-bob']));
});
test('without her detail, the card says so and keeps what is known', async () => {
  const { rows, card, next } = setup();
  next.answer = 'offline'; rows()[0].click(); await settle();
  assert.ok(card().textContent.includes('Éloïse') && card().textContent.includes(fr['error.offline']));
});
test('bees at the very same place: a touch on them lists them, and one can be chosen', async () => {
  const two = [bee(1, 'Une', { s: 0 }), bee(2, 'Deux', { s: 0 })], { all, card, view } = setup(two), group = all('div', 'stage')[0].all('g').find(one => one.attributes.class === 'group')!, [x, y] = group.attributes.transform.match(/[\d.]+/g)!.map(Number), map = view.all('svg').find(one => one.attributes.role === 'img')!;
  assert.equal(group.all('text')[0].textContent, '2');
  for (const type of ['pointerdown', 'pointerup']) map.dispatchEvent(Object.assign(new Event(type), { clientX: x + 5, clientY: y, pointerId: 1 }));
  assert.deepEqual(card().all('button').map(one => one.textContent).slice(1).map(text => text.slice(0, 3)), ['Une', 'Deu']);
  card().all('button')[1].click(); await settle();
  assert.ok(card().textContent.includes('Une') && !card().textContent.includes('Deux'));
});
test('without the line, the list still tells everything', () => {
  const { rows, view } = setup(flock, { ...ground, journeys: new Map() });
  assert.ok(rows().length === 4 && view.textContent.includes(fr['admin.lineMissing']));
});
test('what the card says of her', () => {
  const words = createWords(fr, 'fr'), told = (one: BeeDetail) => Object.fromEntries(factsOf(words, ground, one));
  const flying = told(detail({ ...flock[0], s: 100_000 }, { speed: 41.4, trace: [{ t: NOW - 2 * HOUR, s: 40_000, speed: 30 }], finds: [{ t: NOW, item: 'acc-bob', place: 'Lyon' }], outfit: ['acc-bob', 'one-of-tomorrow'] }));
  assert.equal(flying[fr['admin.where']], 'km 100, Portes-lès-Valence');
  assert.match(flying[fr['admin.speed']], /^41 km\/h\. .*20 km\/h/);
  assert.equal(flying[fr['admin.energy']], '72');
  assert.equal(flying[fr['admin.visit']], 'il y a 1 min');
  assert.equal(flying[fr['admin.finds']], 'Bob (Lyon)');
  assert.equal(flying[fr['admin.wears']], 'Bob, one-of-tomorrow');
  assert.match(flying[fr['admin.trace']], /60 km/);
  const born = told(detail(flock[3], { stage: 0, weather: null }));
  assert.equal(born[fr['admin.stage']], fr['admin.stageNone']); assert.equal(born[fr['admin.visit']], fr['admin.unknown']);
  assert.ok(fr['admin.bornOn'] in born && !(fr['admin.firstFlight'] in born)); // the database only keeps the birth until she flies
  assert.ok(fr['admin.firstFlight'] in flying && !(fr['admin.bornOn'] in flying));
  assert.ok(born[fr['admin.speed']].includes(fr['admin.airUnknown'])); assert.equal(born[fr['admin.trace']], fr['admin.traceNone']);
});
test('three states: at rest, since when and at which inn; in flight, to which village; arrived', async () => {
  const { rows, card } = setup(), row = (nth: number) => rows()[nth].all('span')[0].textContent, status = async (nth: number) => { rows()[nth].click(); await settle(); return card().all('p').find(({ className }) => className === 'status')!.textContent.replaceAll('\u00a0', ' '); };
  assert.deepEqual([0, 1, 2, 3].map(row), ['Lucie (Lyon), sœur n° 1, en vol, km 20, vers Arc-en-Cire, Chuzelles', 'Lucie (Lyon), sœur n° 3, posée, km 40, auberge de fortune, Cheyssieu', 'Lucie (Lyon), sœur n° 1, arrivée, km 316, Valensole', 'Lucie (Lyon), sœur n° 1, posée, km 0, à l’auberge : Traboule-Miel, Lyon']);
  assert.deepEqual([await status(0), await status(1), await status(2), await status(3)], ['en vol depuis 3 h 00, vers Arc-en-Cire', 'se repose depuis 3 h 00, auberge de fortune', 'arrivée depuis 3 h 00', 'se repose depuis 2 h 00, à l’auberge : Traboule-Miel']);
});
test('two bees of one hive on two journeys: each one is on her own, under her own name', async () => {
  const s = 30_000, pair = [bee(1, 'Éloïse', { s, hive: 7 }), bee(2, 'Éloïse', { s, hive: 7, town: 'saint-etienne', sister: 2 })], { rows, card, all } = setup(pair, { ...ground, journeys: new Map(['lyon', 'saint-etienne'].map(id => [id, journeys.get(id)!])) }), { bee: name } = towns.find(({ id }) => id === 'saint-etienne')!;
  assert.match(rows()[1].textContent, new RegExp(`${name} \\(Saint-Étienne\\), sœur n° 2`));
  const at = all('div', 'stage')[0].all('g').filter(one => one.attributes.class === 'bee').map(one => one.attributes.transform);
  assert.ok(at.length === 2 && at[0] !== at[1], at.join()); // the same metre, two places; with every journey the map opens on more of France, and they are one mark
  rows()[1].click(); await settle();
  assert.ok(card().textContent.includes(`Éloïse, ${name}`) && card().textContent.includes('Éloïse, n° 7'));
  assert.ok(card().textContent.includes(communeOver(journeys.get('saint-etienne')!.places, s)!));
});
test('a bee whose journey could not be read is in the list, and not on the map', () => {
  const { rows, all, view } = setup([bee(1, 'Une'), bee(2, 'Deux', { town: 'saint-etienne' })], { ...ground, journeys: new Map([['lyon', journeys.get('lyon')!]]) });
  assert.deepEqual([rows().length, all('div', 'stage')[0].all('g').filter(one => one.attributes.class === 'bee').length], [2, 1]);
  assert.ok(view.textContent.includes(fr['admin.lineMissing']));
});
