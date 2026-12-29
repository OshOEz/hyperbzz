import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Player, Scene } from '../../../commun/api.ts';
import { fakePage } from './dom.fake.ts';
import { createScenes } from './scenes.ts';

const T = Date.parse('2026-06-21T12:00Z'), by = { sister: 1, stage: 3 };
const ARRIVED: Scene = { id: 4, t: T, kind: 'arrived', sister: 1, town: 'marseille', item: 'acc-bob', first: true }, LEVEL: Scene = { id: 5, t: T, kind: 'level', ...by, level: 2, gift: { card: 'paris' } }, WHEEL: Scene = { id: 6, t: T, kind: 'wheel', ...by, gift: { card: 'le-havre' } };
function setup(scenes: Scene[], { calm = true, phase = 'resting' } = {}) {
  const { page } = fakePage(), seen: number[] = [], net = {
    player: { bees: [{ sister: 1, town: 'marseille', nth: 1, phase, halt: 'Rive-Bourdonnante' }, { sister: 2, town: 'lyon', nth: 2 }], scenes, pseudo: 'Miellette', level: 2 } as unknown as Player | null,
    secret: async () => '0123456789012345', readPlayer: async () => null as string | null,
    saw(id: number) { seen.push(id); net.player = { ...net.player!, scenes: net.player!.scenes.filter(scene => scene.id !== id) }; },
  };
  const { next } = createScenes(fr, 'fr', net, calm), [sheet, passport] = page.body.all('dialog');
  return { sheet, passport, seen, next, net, words: () => sheet.textContent.replaceAll(/[\u00a0\u202f]/g, ' '), leave: () => (sheet.children[1] as typeof sheet).click() };
}

test('the scenes play in the order of the server, one at a time, each one seen as it closes', () => {
  const { sheet, seen, next, words, leave } = setup([ARRIVED, LEVEL, WHEEL]);
  next(false); assert.equal(sheet.open, false); // something else holds the screen
  next(true); next(true);
  assert.match(words(), /^Mélissa est arrivée !.*Mélissa.*à Marseille.*Dans le Sac à dos : Bob.*Tu la retrouveras au Plateau\./); assert.deepEqual(seen, []);
  leave(); assert.deepEqual([sheet.open, seen], [false, [4]]);
  next(true);
  assert.match(words(), /^Niveau supérieur !.*Voyageuse.*Niveau 2.*2 abeilles en même temps.*Globe-butineuse, à 1 500 km.*Sa carte : Flo, à Paris/);
  leave(); next(true);
  assert.match(words(), /Sa carte : Marie, au Havre/);
  leave(); next(true);
  assert.deepEqual([sheet.open, seen], [false, [4, 5, 6]]);
});
test('a level offers the passport, over the scene, which is still there afterwards; no other scene does', async () => {
  const { sheet, passport, seen, next, leave } = setup([LEVEL, WHEEL]), link = () => sheet.all('button').find(({ textContent }) => textContent === fr['scene.passport']);
  next(true); link()!.click(); (sheet.children[0] as typeof sheet).click(); // the touch goes on to the sheet
  await new Promise(done => setImmediate(done));
  assert.deepEqual([sheet.open, passport.open, passport.textContent.includes('0123 4567'), seen], [true, true, true, []]);
  passport.close(); leave(); next(true);
  assert.deepEqual([sheet.open, seen, link()], [true, [5], undefined]);
});
test('a card that someone will hand over is not told before: the scene says to whom it is brought, and where', () => {
  const { next, words, leave } = setup([{ ...LEVEL, sister: 2, to: 1 }, { ...LEVEL, id: 7, level: 5 }]);
  next(true); assert.match(words(), /Quelqu’un l’apporte à Mélissa, à Rive-Bourdonnante\./); assert.doesNotMatch(words(), /Flo/);
  leave(); next(true); assert.match(words(), /Légende de la ligne.*Il n’y a rien au-dessus.*Sa carte : Flo/);
  const end = setup([{ ...LEVEL, to: 1 }], { phase: 'arrived' }); end.next(true); assert.match(end.words(), /à Mélissa, au Terminus\./);
});
test('the wheel never goes by Ajaccio, whose bee it cannot give', () => {
  for (const id of [0, 7, 14]) { const { sheet, next } = setup([{ ...WHEEL, id }]); next(true); assert.ok(!sheet.all('li').some(({ textContent }) => textContent === 'Ajaccio')); }
});
test('a sister who arrives brings no object, and a wheel may have nothing left', () => {
  const { next, words, leave } = setup([{ ...ARRIVED, item: null, first: false }, { ...WHEEL, gift: null }]);
  next(true); assert.match(words(), /sa carte est déjà rangée/);
  leave(); next(true); assert.match(words(), /Tu as déjà tout/);
});
test('the wheel ends by itself, or at a touch; closed while it turns, it still says what it gave', () => {
  mock.timers.enable({ apis: ['setTimeout'] });
  const won = /Sa carte : Marie/, one = setup([WHEEL], { calm: false });
  one.next(true); assert.doesNotMatch(one.words(), won);
  mock.timers.tick(2000); assert.match(one.words(), won);
  const two = setup([WHEEL], { calm: false });
  two.next(true); (two.sheet.children[0] as typeof two.sheet).click();
  assert.deepEqual([two.sheet.open, won.test(two.words())], [true, true]);
  mock.timers.tick(2000); assert.equal(two.words().match(/Sa carte : Marie/g)!.length, 1);
  const three = setup([WHEEL], { calm: false });
  three.next(true); three.leave();
  three.next(false); assert.deepEqual([three.sheet.open, three.seen], [false, []]); // it does not come back over what holds the screen
  three.next(true);
  assert.deepEqual([three.sheet.open, won.test(three.words()), three.seen], [true, true, []]);
  three.leave(); assert.deepEqual([three.sheet.open, three.seen], [false, [6]]);
  mock.timers.reset();
});
test('the passport of a level: the name and the key are read together, and never one without the other', async () => {
  const { sheet, passport, next, net } = setup([LEVEL]), settle = () => new Promise(done => setImmediate(done)), touch = () => sheet.all('button').find(({ className }) => className === 'plain')!.click();
  next(true);
  net.readPlayer = async () => { net.player = { ...net.player!, pseudo: 'Butineuse' }; return null; }; // another tab has opened another hive
  touch(); await settle(); assert.ok(passport.textContent.includes('0123 4567') && passport.querySelector('img') !== null);
  assert.match((passport.querySelector('img') as unknown as { alt: string }).alt, /Butineuse/);
  net.readPlayer = async () => 'offline';
  touch(); await settle(); assert.deepEqual([passport.textContent.includes(fr['error.offline']), passport.textContent.includes('0123')], [true, false]);
});
