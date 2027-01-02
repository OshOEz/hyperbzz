import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import type { FlockMap, MapBee } from '../../../commun/api.ts';
import type { Country } from '../../../commun/country.ts';
import carte from '../../../referentiel/carte.json' with { type: 'json' };
import france from '../../../referentiel/france.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Point } from '../pages/atlas.ts';
import { createMapPage } from '../pages/carte.ts';
import { createCountry } from './country.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';
import { createFlock, EVERY } from './flock.ts';

const files = { country: carte as Country, france: france as Point[][] };
const bee = (pseudo: string, at: [number, number], more: Partial<MapBee> = {}): MapBee => ({ pseudo, town: 'lyon', phase: 'flying', at, here: false, mine: false, ...more });
const flown = (bees: MapBee[]): FlockMap => ({ now: 0, km: 12_670, hours: 800, flying: 18, arrived: 8, bees });
const settle = async () => { for (let i = 0; i < 10; i++) await Promise.resolve(); };

async function setup(answer: FlockMap | string) {
  mock.timers.reset(); mock.timers.enable({ apis: ['setInterval', 'Date'] });
  const { page } = fakePage(), asked = { bees: 0, files: 0 }, now = { answer };
  const flock = createFlock(fr, 'fr', async () => { asked.bees++; return now.answer; }, async () => { asked.files++; return files; });
  flock.open(); await settle();
  const dialog = page.body.all('dialog')[0], marks = () => dialog.all('g').filter(({ attributes }) => attributes.class?.startsWith('mark') && attributes.role === 'button'), one = (name: string) => dialog.all('div').concat(dialog.all('section')).find(({ className }) => className === name)!;
  return { page, flock, dialog, marks, asked, now, tip: one('tip'), card: one('card'), said: dialog.all('p').find(({ className }) => className === 'said')!, svg: one('stage country').all('svg')[0] };
}
const hover = (node: FakeNode) => node.dispatchEvent(Object.assign(new Event('pointerenter'), { pointerType: 'mouse' }));
const press = (node: FakeNode, key: string) => node.dispatchEvent(Object.assign(new Event('keydown'), { key }));

test('a bee says her player and who she is, a typed name stays a text, and nothing on this map is a link', async () => {
  const { dialog, marks, tip } = await setup(flown([bee('<b>Zoé</b>', [2.35, 48.85], { here: true }), bee('Miellette', [4.83, 45.76], { mine: true, phase: 'resting' })]));
  assert.deepEqual(dialog.all('dd').map(({ textContent }) => textContent.replace(/\s/g, ' ')), ['12 670 km', '800 h', '18', '8']);
  assert.equal(dialog.all('a').length, 0);
  const [zoe, own] = marks();
  assert.equal(zoe.attributes['aria-label'], '<b>Zoé</b>, Lucie, à Lyon, en vol, en ligne');
  hover(zoe);
  assert.deepEqual([tip.hidden, tip.all('b')[0].children, tip.all('span')[0].textContent, tip.all('small')[0].textContent], [false, ['<b>Zoé</b>'], 'Lucie, à Lyon', 'en vol · en ligne']);
  zoe.dispatchEvent(new Event('pointerleave')); assert.equal(tip.hidden, true);
  own.dispatchEvent(new Event('focus')); // a keyboard
  assert.deepEqual([tip.all('b')[0].textContent, tip.all('small')[0].textContent], ['Miellette (toi)', 'se repose']);
  assert.ok(own.all('text').some(({ textContent }) => textContent === 'toi'));
});
test('the bees of one place are one mark, its list has them all, and it gives the focus back', async () => {
  const { page, marks, tip, card, svg } = await setup(flown(Array.from({ length: 7 }, (_, i) => bee(`Abeille ${i + 1}`, [4.83, 45.76], { mine: i === 0 })))), [mark] = marks();
  assert.equal(marks().length, 1);
  hover(mark); assert.deepEqual([tip.all('b').length, tip.all('span').at(-1)!.textContent.replace(/\s/g, ' ')], [5, '+ 2']);
  press(mark, 'Enter');
  assert.deepEqual([card.hidden, card.all('li').length, card.all('h2')[0].textContent, tip.hidden], [false, 7, '7 abeilles', true]);
  card.all('button')[0].click(); assert.deepEqual([card.hidden, page.activeElement], [true, mark]);
  const [x, y] = /translate\((\S+) (\S+)\)/.exec(mark.attributes.transform)!.slice(1).map(Number); // a finger
  for (const type of ['pointerdown', 'pointerup']) svg.dispatchEvent(Object.assign(new Event(type), { button: 0, pointerId: 1, pointerType: 'touch', clientX: x + 15, clientY: y }));
  assert.deepEqual([card.hidden, card.all('li').length], [false, 7]);
});
test('it is read again while it is open and seen, the focus stays on its bee, and the last answer outlives the network', async () => {
  const { page, flock, marks, asked, now, said, dialog } = await setup(flown([bee('Zoé', [2.35, 48.85])]));
  const wait = async () => { mock.timers.tick(EVERY); await settle(); };
  marks()[0].focus();
  now.answer = flown([bee('Nouvelle', [7.75, 48.58]), bee('Zoé', [2.9, 47.9])]); await wait();
  assert.deepEqual([asked, marks().length, page.activeElement!.attributes['aria-label'].split(',')[0]], [{ bees: 2, files: 1 }, 2, 'Zoé']);
  now.answer = 'offline'; await wait();
  assert.deepEqual([marks().length, said.textContent], [2, fr['news.offline']]);
  now.answer = flown([]); await wait();
  assert.deepEqual([marks().length, said.textContent], [0, 'Aucune abeille en route.']);
  page.hidden = true; await wait(); page.hidden = false;
  flock.close(); await wait();
  assert.deepEqual([asked.bees, dialog.open], [4, false]); // neither hidden nor closed
});
test('an open list follows its bees, closes when they have gone, and does not wait for the next opening', async () => {
  const at: [number, number] = [4.83, 45.76], { page, flock, marks, card, now, dialog } = await setup(flown([bee('Zoé', at), bee('Miellette', at)]));
  const wait = async () => { mock.timers.tick(EVERY); await settle(); };
  press(marks()[0], 'Enter'); const shut = card.all('button')[0]; shut.focus();
  now.answer = flown([bee('Miellette', at, { phase: 'resting' })]); await wait();
  assert.deepEqual([card.hidden, card.all('h2')[0].textContent, card.all('li').length, card.all('small')[0].textContent, page.activeElement], [false, 'Miellette', 1, 'se repose', shut]);
  now.answer = flown([bee('Autre', at)]); await wait();
  assert.deepEqual([card.hidden, page.activeElement?.textContent], [true, 'Fermer']);
  press(marks()[0], 'Enter'); assert.equal(card.hidden, false);
  flock.close(); flock.open(); await settle();
  assert.deepEqual([dialog.open, card.hidden], [true, true]);
});
test('the focus given back leaves the map where it is, the one of a keyboard brings its bee into view', () => {
  fakePage();
  const { atlas, layer, pin, refocus } = createCountry(fr, 'x', files, {}), node = layer('bees').appendChild(document.createElementNS('', 'g')) as SVGElement, fake = node as unknown as FakeNode;
  fake.focus = () => { fake.dispatchEvent(new Event('focus')); };
  pin({ node, at: [1100, 1100], tip() {} });
  atlas.show([300, 300, 310, 310]);
  const before = atlas.view();
  refocus(node); assert.deepEqual(atlas.view(), before);
  node.focus(); assert.notDeepEqual(atlas.view(), before);
});
test('the page of the villages: each is a link to the free flight around it, the large towns first for a keyboard', () => {
  fakePage();
  const page = createMapPage(fr, 'fr', files) as unknown as FakeNode, links = page.all('a');
  assert.equal(links.length, carte.halts.length);
  assert.ok(page.textContent.includes(`${carte.halts.length} villages`));
  const paris = links.find(({ attributes }) => /^Paris\b/.test(attributes['aria-label']))!, query = new URLSearchParams(paris.attributes.href.slice(3)), { id, line } = carte.halts.find(({ place }) => place === 'Paris')!;
  assert.deepEqual(Object.fromEntries(query), { page: 'plateau', ligne: line, village: id, de: 'carte' });
  assert.equal(paris.attributes.tabindex, '1');
});
