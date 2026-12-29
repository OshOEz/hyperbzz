import assert from 'node:assert/strict';
import test from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Player, State } from '../../../commun/api.ts';
import type { Gift } from '../../../commun/gifts.ts';
import { t, type Texts } from '../../../commun/i18n.ts';
import towns from '../../../referentiel/villes.json' with { type: 'json' };
import { fakePage } from './dom.fake.ts';
import { createTalk, talkWords, type Talk } from './talk.ts';

const talk = (facts: Partial<Talk> = {}): Talk => ({ level: 2, sister: 1, stage: 1, arrived: false, gift: { card: 'marseille' }, first: false, ...facts });
test('she greets, says why she is stuck, and thinks of a friend; or she has no card and says something silly', () => {
  assert.deepEqual(talkWords(fr, 'fr', talk({ first: true })), [
    `${fr['talk.hello.2']} ${fr['talk.reason.9']}`, `${fr['talk.turn.5']} ${t(fr, 'bee.marseille.friend', { name: 'Mélissa', where: 'à Marseille' })}`, fr['talk.first']]);
  assert.deepEqual(talkWords(en, 'en', talk({ gift: null, arrived: true, level: 5 })), [`${en['talk.hello.5']} ${en['talk.reason.terminus']}`, en['talk.nonsense.13']]);
  assert.match(talkWords(fr, 'fr', talk({ gift: { item: 'acc-bob' } }))[1], / Tiens, prends ça\u00a0: Bob\./);
});
test('each of the 36 towns has the words of its bee, in both languages; a town without any borrows the common ones', () => {
  for (const texts of [fr, en] as Texts[]) assert.deepEqual(towns.flatMap(({ id }) => ['job', 'words', 'friend', 'about'].map(part => `bee.${id}.${part}`)).filter(key => !texts[key]), []);
  const { 'bee.marseille.friend': _, ...bare } = fr;
  assert.match(talkWords(bare, 'fr', talk())[1], /Tu pourrais aller aider mon amie Mélissa, à Marseille \?/);
});
test('the bee and her stage choose the words: the same ones each time, and all of them are heard in the end', () => {
  const heard = (gift: Gift | null) => { const all = new Set<string>(); for (const sister of [1, 2, 3]) for (let stage = 1; stage < 31; stage++) { const said = talkWords(fr, 'fr', talk({ sister, stage, gift })); assert.deepEqual(talkWords(fr, 'fr', talk({ sister, stage, gift })), said); said.forEach(words => all.add(words)); } return all.size; };
  assert.deepEqual([heard({ card: 'marseille' }), heard(null)], [20 + 8, 20 + 30]);
});

function opened(gift: Gift | null | string, chatter = 1) {
  const { page } = fakePage(), state = { sister: 1, halt: { name: 'Gradins-Dorés' }, flight: { stage: 1, phase: 'resting' } } as State, player = { level: 1, badges: [{ id: 'chatter', value: chatter, rank: 0, next: 10 }] } as unknown as Player;
  const cards: string[] = [], talk = createTalk(fr, 'fr', { state, player, talk: async () => (typeof gift === 'string' ? gift : { gift }) }, town => { cards.push(town); }), { open } = talk, [sheet] = page.body.all('dialog');
  return { cards, talk, sheet, open: async () => { open(); await new Promise(done => setImmediate(done)); }, answers: () => sheet.children[0] as never as typeof sheet };
}
test('« J’y vais ! » opens the identity card of the album, from where she leaves; the question gives an answer and shows the card', async () => {
  for (const nth of [0, 1]) {
    const { cards, sheet, open, answers } = opened({ card: 'marseille' });
    await open();
    const [go, who] = answers().all('button');
    assert.deepEqual([go.textContent, who.textContent, sheet.textContent.includes('À l’auberge\u00a0: Gradins-Dorés'), sheet.textContent.includes(fr['talk.first'])], ['J’y vais !', 'Elle est comment, Mélissa ?', true, true]);
    [go, who][nth].click();
    assert.deepEqual([sheet.open, cards], nth ? [true, []] : [false, ['marseille']]);
    if (nth) assert.deepEqual([answers().all('b')[0].textContent, answers().all('i')[0].textContent, sheet.textContent.includes(t(fr, 'bee.marseille.about', { name: 'Mélissa' }))], ['Mélissa', 'à Marseille', true]);
  }
});
test('without a card there is one answer, which leaves; the explanation comes once; what goes wrong is said', async () => {
  const { sheet, open, answers } = opened(null, 2);
  await open();
  assert.deepEqual([answers().all('button').map(({ textContent }) => textContent), sheet.textContent.includes(fr['talk.first'])], [['Bon courage !'], false]);
  answers().all('button')[0].click();
  assert.equal(sheet.open, false);
  const alone = opened('nobody'); await alone.open();
  assert.match(alone.sheet.textContent, /personne à qui parler/);
});
test('an answer that was lost, or that came to a closed sheet, is still owed, until its words are shown', async () => {
  const lost = opened('offline'); assert.equal(lost.talk.owed, false);
  await lost.open(); assert.equal(lost.talk.owed, true);
  const { talk, sheet, open } = opened({ card: 'marseille' }), waiting = open();
  sheet.close(); await waiting;
  assert.deepEqual([sheet.open, talk.owed], [false, true]);
  await open(); assert.deepEqual([sheet.textContent.includes('Mélissa'), talk.owed], [true, false]);
  const nobody = opened('nobody'); await nobody.open(); assert.equal(nobody.talk.owed, false); // nothing more will come
});
