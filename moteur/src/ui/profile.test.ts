import assert from 'node:assert/strict';
import test from 'node:test';
import type { Brief, Player } from '../../../commun/api.ts';
import type { Town } from '../../../commun/towns.ts';
import known from '../../../referentiel/villes.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Net } from '../net.ts';
import { fakePage } from './dom.fake.ts';
import { refusalOf, standingOf, writeIdentity } from './identity.ts';
import { createProfile, progressOf } from './profile.ts';

const TOWNS = (known as Town[]).map(town => ({ ...town, open: !['ajaccio', 'rennes'].includes(town.id) })), SECRET = '0123456789012345';
const town = (id: string) => TOWNS.find(town => town.id === id)!, settle = () => new Promise(done => setImmediate(done));
const bee = (sister: number, town: string, phase: Brief['phase'], nth = 1): Brief => ({ sister, town, nth, phase, km: 120.9, halt: null, landsAt: null, energy: 50, outfit: [], arrivedAt: phase === 'arrived' ? Date.parse('2026-05-03T12:00Z') : null, talk: false, canLeave: false }) as Brief;
/** Lyon is back, Paris is on her way, Marseille is back with a sister on her way, Nantes and Rennes have their card only. */
const player = (more: Partial<Player> = {}): Player => ({
  now: 0, pace: 1, pseudo: 'Miellette', level: 2, km: 820.6, nextAt: 1500, hours: 31.5, villages: 9, seats: 3, items: ['acc-bob'], scenes: [], badges: [], canMove: false,
  bees: [bee(1, 'lyon', 'arrived'), bee(2, 'paris', 'flying'), bee(3, 'marseille', 'arrived'), bee(4, 'marseille', 'resting', 2)],
  cards: ['lyon', 'paris', 'marseille', 'nantes', 'rennes', 'manon'].map(town => ({ town, source: 'arrival', t: 0 })), ...more,
});
function setup(mine: Player | null = player(), refusal: string | null = null, read: () => Player | null = () => mine) {
  const { page } = fakePage(), sent: string[] = [], gone = async (town: string) => { sent.push(town); return refusal; }, net = { player: mine, readPlayer: async () => { net.player = read(); return net.player ? null : 'offline'; }, secret: async () => SECRET, send: gone, firstTown: gone };
  let credits = 0;
  const { open, openAlbum, openCard } = createProfile(fr, 'fr', net as unknown as Net, TOWNS, () => { credits++; }, async () => []), sheet = () => page.body.all('dialog')[0], text = () => sheet().textContent.replaceAll(/[\u202f\u00a0]/g, ' ');
  return { page, open: async () => { open(); await settle(); }, openAlbum: async () => { openAlbum(); await settle(); }, openCard: async (id: string) => { openCard(id); await settle(); }, sent, sheet, text, credits: () => credits, touch: (words: string) => sheet().all('button').find(button => button.textContent.includes(words))!.click(), cells: () => sheet().all('button').filter(button => button.className.startsWith('cell')) };
}

test('the five standings of a town, and a closed one stays unknown whatever the card', () => {
  assert.deepEqual(['toulouse', 'nantes', 'paris', 'lyon', 'marseille', 'rennes'].map(id => standingOf(player(), town(id))), ['unknown', 'card', 'away', 'arrived', 'sister', 'unknown']);
});
test('she leaves with her card, a seat, and no bee of her town on her way: or the reason is known', () => {
  const why = (id: string, more?: Partial<Player>) => refusalOf(player(more), town(id));
  assert.deepEqual([why('nantes'), why('lyon'), why('paris'), why('marseille'), why('toulouse'), why('rennes'), why('nantes', { seats: 2 })], [null, null, 'on-her-way', 'on-her-way', 'no-card', 'bad-town', 'full']);
});
test('the bar stops when it is full, and says that the level waits at the next village', () => {
  const at = (level: number, km: number, nextAt: number | null) => { const { share, words } = progressOf(fr, 'fr', { level, km, nextAt }); return [share, words.replaceAll('\u202f', ' ')]; };
  assert.deepEqual(at(1, 25, 100), [0.25, 'Encore 75 km avant « Voyageuse ».']);
  assert.deepEqual(at(1, 99.5, 100)[1], 'Encore 1 km avant « Voyageuse ».');
  assert.deepEqual(at(2, 1800, 1500), [1, 'C’est gagné\u00a0: « Globe-butineuse » au prochain village.']);
  assert.deepEqual(at(5, 20_000, null), [1, fr['profile.last']]);
});
test('the profile tells the level and the totals, never the key, which is on the passport only', async () => {
  const { open, text, touch, credits } = setup();
  await open();
  for (const words of ['Miellette', 'Voyageuse', 'Niveau 2', '820 / 1 500 km', 'Encore 680 km', 'Temps de vol31 h 30', 'Villages visités9', 'Objets dans le Sac1', 'Abeilles4']) assert.ok(text().includes(words), `« ${words} » in « ${text()} »`);
  assert.ok(!text().includes('0123'));
  touch('Crédits'); assert.equal(credits(), 1);
  touch('Mon passeport'); await settle();
  assert.ok(text().includes('0123 4567 8901 2345'));
  touch('Retour au profil');
  assert.ok(text().includes('Encore 680 km') && !text().includes('0123'));
});
test('the passport reads the name with the key: another tab may have opened another hive', async () => {
  let now: Player | null = player();
  const { open, touch, sheet, text } = setup(player(), null, () => now), alt = () => (sheet().querySelector('img') as unknown as { alt: string } | null)?.alt;
  await open(); now = player({ pseudo: 'Butineuse' });
  touch('Mon passeport'); await settle(); assert.match(alt()!, /Butineuse/);
  touch('Retour au profil'); now = null;
  touch('Mon passeport'); await settle(); assert.ok(text().includes(fr['error.offline']) && !text().includes('0123'));
});
test('« Changer de ville » is there until she leaves, with the list of the birth, and says why it is refused', async () => {
  const born = player({ canMove: true, bees: [bee(1, 'lyon', 'resting')] }), has = (all: ReturnType<typeof setup>) => all.sheet().all('button').some(button => button.textContent === fr['profile.move']);
  const gone = setup(); await gone.open(); assert.equal(has(gone), false);
  const all = setup(born), choose = (of: typeof all, town: string) => { of.sheet().all('select')[0].value = town; of.touch(fr['profile.moveHere']); };
  await all.open(); all.touch(fr['profile.move']);
  assert.ok(all.text().includes(fr['town.locate']) && all.text().includes('Paris'));
  all.touch(fr['profile.moveHere']); await settle(); assert.ok(all.text().includes(fr['error.no-town']) && !all.sent.length);
  all.sheet().all('select')[0].value = 'paris'; all.sheet().all('select')[0].onchange!(); assert.ok(!all.text().includes(fr['error.no-town']));
  choose(all, 'paris'); all.touch(fr['profile.moveHere']); await settle(); assert.deepEqual([all.sent, all.sheet().open], [['paris'], false]); // once, and the game shows her
  const late = setup(born, 'too-late'); await late.open(); late.touch(fr['profile.move']); choose(late, 'paris'); await settle();
  assert.deepEqual([late.sheet().open, late.sheet().textContent.includes(fr['error.too-late']), late.sheet().all('select').length], [true, true, 0]);
});
test('the album has 36 cells whose standing is a word, and a touch on one opens her card, in the same sheet, with a way back to it', async () => {
  const { open, text, touch, cells, page } = setup();
  await open(); touch('Album');
  const said = (words: string) => cells().find(cell => cell.textContent.includes(words))?.textContent;
  assert.deepEqual([cells().length, text().match(/Ramenées : \d+ sur \d+/g)], [36, ['Ramenées : 2 sur 20', 'Ramenées : 0 sur 16']]);
  assert.deepEqual(['Lucie', 'Flo', 'Mélissa', 'Élodie', 'Corse', 'Bretagne'].map(said), ['LucieLyonArrivée', 'FloParisEn route', 'MélissaMarseilleArrivée, une sœur en route', 'ÉlodieNantesCarte reçue', 'CorseBientôt, par la mer', 'BretagneInconnue']);
  assert.ok(!text().includes('Fanny')); // of Rennes, closed: the card gives nothing away
  touch('Mélissa');
  for (const words of ['Mélissa : arrivée le 3 mai, 120 km', 'Mélissa 2 : à l’auberge, 120 km', 'Boules de pétanque', fr['error.on-her-way']]) assert.ok(text().includes(words), `« ${words} » in « ${text()} »`);
  assert.equal(page.body.all('dialog').filter(({ open }) => open).length, 1);
  touch('Retour à l’album');
  assert.equal(page.activeElement?.textContent, said('Mélissa'));
});
test('the album opens at once too, with its way back to the profile', async () => {
  const { openAlbum, cells, touch, text } = setup();
  await openAlbum(); assert.equal(cells().length, 36);
  touch('Retour au profil'); assert.ok(text().includes('Encore 680 km'));
});
test('a card just received has a class of its own, not the one of the cards of the talk; it opens at once too, from the talk', async () => {
  const { openAlbum, openCard, cells, sheet, text, touch, sent } = setup();
  await openAlbum(); assert.equal(cells().find(cell => cell.textContent.includes('Élodie'))!.className, 'cell received');
  await openCard('nantes'); assert.deepEqual([sheet().all('div').some(({ className }) => className === 'identity received'), text().includes('Élodie')], [true, true]);
  touch('Faire partir'); await settle(); assert.deepEqual(sent, ['nantes']);
});
test('« Faire partir » sends her and closes the sheet, once however many touches; refused, it says why', async () => {
  const gone = setup(); await gone.open(); gone.touch('Album'); gone.touch('Élodie');
  assert.ok(gone.text().includes(fr['identity.none'])); gone.touch('Faire partir'); gone.touch('Faire partir'); await settle();
  assert.deepEqual([gone.sent, gone.sheet().open], [['nantes'], false]);
  const back = setup(); await back.open(); back.touch('Album'); back.touch('Lucie'); back.touch('Faire partir une sœur'); await settle();
  assert.deepEqual(back.sent, ['lyon']);
  const refused = setup(player(), 'full'); await refused.open(); refused.touch('Album'); refused.touch('Élodie'); refused.touch('Faire partir'); await settle();
  assert.ok(refused.sheet().open && refused.text().includes(fr['error.full']));
  const sea = setup(); await sea.open(); sea.touch('Album'); sea.touch('Corse');
  assert.ok(sea.text().includes(fr['album.sea']) && !sea.text().includes('Faire partir'));
});
test('her job shows once it is written, and nothing holds its place before', () => {
  const { page } = fakePage(), write = (texts: Record<string, string>) => { const body = page.createElement('div'); writeIdentity(texts, 'fr', body as unknown as HTMLElement, town('paris'), player(), async () => null); return body.textContent; };
  assert.ok(write({ ...fr, 'bee.paris.job': 'Concierge' }).includes('Concierge') && !write(fr).includes('bee.'));
});
test('without a player the sheet says so', async () => {
  const { open, text } = setup(null); await open();
  assert.ok(text().includes(fr['error.offline']));
});
test('every region of a town has its name, in both languages', () => {
  for (const texts of [fr, en] as Record<string, string>[]) assert.deepEqual(TOWNS.filter(({ region }) => !texts[`region.${region}`]), []);
});
