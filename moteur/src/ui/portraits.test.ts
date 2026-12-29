import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Brief, Player, Scene, State } from '../../../commun/api.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';
import { coatOf, createPass, createPortraits, guestsOf, inStrip, nameOf, otherWaiting, whereOf } from './portraits.ts';

const bee = (sister: number, facts: Partial<Brief> = {}): Brief => ({ sister, town: 'marseille', nth: 1, phase: 'flying', km: 0, halt: null, landsAt: null, energy: 100, outfit: [], arrivedAt: null, talk: false, canLeave: false, ...facts });
const player = (bees: Brief[], seats: number, scenes: Scene[] = []): Player => ({ now: 0, pace: 1, pseudo: 'Miellette', level: seats, km: 0, nextAt: 100, hours: 0, villages: 0, seats, bees, cards: [], items: [], scenes, badges: [], canMove: false });

test('her name, with her rank from the second of her town on, and where she comes from', () => {
  assert.deepEqual([nameOf('marseille'), nameOf('marseille', 2), nameOf('atlantis')], ['Mélissa', 'Mélissa\u00a02', '?']);
  assert.deepEqual([whereOf(fr, 'fr', 'marseille'), whereOf(fr, 'fr', 'le-havre'), whereOf(en, 'en', 'le-havre'), whereOf(en, 'en', 'marseille')], ['à Marseille', 'au Havre', 'in Le Havre', 'in Marseille']);
});
test('in the strip: those on their way, the one on show, and one who has arrived until all is told', () => {
  const scene: Scene = { id: 1, t: 0, kind: 'wheel', sister: 3, stage: 1, gift: null }, there = { phase: 'arrived' } as const, bees = [bee(1, there), bee(2), bee(3, there), bee(4, { ...there, talk: true })];
  assert.deepEqual([inStrip(player(bees, 2, [scene]), 2), inStrip(player(bees, 2), 2), inStrip(player([bee(1, there), bee(2, there)], 2), 2)].map(all => all.map(({ sister }) => sister)), [[2, 3, 4], [2, 4], [2]]);
  assert.deepEqual([otherWaiting(player([bee(1, { canLeave: true }), bee(2)], 2), 1), otherWaiting(player([bee(1), bee(2, { talk: true })], 2), 1)?.sister], [undefined, 2]);
});
test('at the little hive: five at most of those who have arrived, never the one on show, and not always the same ones', () => {
  const there = (sister: number) => bee(sister, { phase: 'arrived', outfit: [`${sister}`] }), all = player([...[1, 2, 3, 4, 5, 6, 7].map(there), bee(8)], 5);
  assert.deepEqual([guestsOf(player([there(1), bee(2)], 2), 1), guestsOf(player([there(1), bee(2)], 2), 2)], [[], [{ outfit: ['1'], coat: coatOf('marseille') }]]);
  const seen = Array.from({ length: 40 }, () => guestsOf(all, 7).map(({ outfit: [item] }) => item));
  assert.ok(seen.every(names => new Set(names).size === 5 && !names.includes('7') && !names.includes('8')));
  assert.equal(new Set(seen.flat()).size, 6);
});
test('one button for each bee, which says why she waits, and the seats left; a touch passes to her', () => {
  let albums = 0;
  const { page } = fakePage(), passed: number[] = [], { bar, show } = createPortraits(fr, sister => { passed.push(sister); }, () => { albums++; }), node = bar as unknown as FakeNode;
  const buttons = () => node.all('button').map(({ ariaLabel, className, attributes }) => [ariaLabel, className, attributes['aria-current']]);
  show(null, null); assert.equal(node.hidden, true);
  show(player([bee(1, { canLeave: true })], 1), 1); assert.equal(node.hidden, true); // nowhere to go
  show(player([bee(1), bee(2, { town: 'paris', phase: 'resting', talk: true, canLeave: true })], 3), 1);
  assert.deepEqual([node.hidden, buttons()], [false, [['Mélissa, en vol', '', 'true'], ['Flo, on l’appelle', 'waits', 'false'], ['libre\u00a0: ouvrir l’album', 'seat', undefined]]]);
  const [, flo, seat] = node.all('button');
  seat.click(); assert.deepEqual([albums, passed], [1, []]); // a free seat: the next bee is chosen in the album
  flo.focus(); flo.click();
  show(player([bee(1), bee(2, { town: 'paris', phase: 'resting', canLeave: true })], 3), 2);
  assert.deepEqual([passed, buttons()[1], page.activeElement === flo, node.all('button')[1] === flo], [[2], ['Flo, peut partir', 'waits', 'true'], true, true]);
});
test('the button of the plateau ends the row, and keeps the focus when the strip is written again', () => {
  const { page } = fakePage(), ground = page.createElement('button'), { bar, show } = createPortraits(fr, () => {}, () => {}, ground as never), last = () => (bar as unknown as FakeNode).all('button').at(-1);
  assert.equal(last(), ground); // before the first player too: the free flight finds it there
  show(player([bee(1, { phase: 'arrived' })], 2), 1); ground.focus();
  show(player([bee(1, { phase: 'arrived' }), bee(2)], 2), 1);
  assert.deepEqual([last() === ground, page.activeElement === ground, bar.hidden], [true, true, false]);
});
test('without network a portrait changes nothing; when it goes during the change, the picture stays and she can go back', () => {
  mock.timers.enable({ apis: ['setTimeout'] });
  const { page } = fakePage(), wrong: string[] = [], net = { state: {} as State | null, sister: 1, offline: true, hive: 'open' as const, watch(sister: number) { net.sister = sister; net.state = null; } };
  const passing = createPass(net, code => { wrong.push(code); }), dark = () => 'pass' in page.body.dataset;
  passing.pass(2); mock.timers.tick(200);
  assert.deepEqual([wrong, net.sister, passing.step, dark()], [['offline'], 1, null, false]);
  net.offline = false; passing.pass(2); passing.pass(3); mock.timers.tick(200); passing.drawn();
  assert.deepEqual([net.sister, passing.step, dark()], [2, 'asked', true]);
  net.offline = true; passing.drawn();
  assert.deepEqual([passing.step, dark()], ['asked', false]); // no state yet: the page keeps the last picture, in the light
  passing.pass(1); mock.timers.tick(200); passing.drawn();
  assert.deepEqual([wrong.length, net.sister, passing.step, dark()], [1, 1, 'asked', false]);
  net.offline = false; net.state = {} as State; passing.drawn(false);
  assert.equal(passing.step, 'asked'); // her journey is still on its way
  passing.drawn();
  assert.equal(passing.step, null);
  passing.hide(); assert.deepEqual([passing.step, dark()], ['asked', true]);
  mock.timers.reset();
});
