import assert from 'node:assert/strict';
import test, { afterEach, beforeEach, mock } from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import type { Player, State } from '../../../commun/api.ts';
import type { Town } from '../../../commun/towns.ts';
import { createNet, type Answer } from '../net.ts';
import { createBirth } from './birth.ts';
import { fakePage, type FakeNode } from './dom.fake.ts';

const TOWNS: Town[] = [{ id: 'paris', name: 'Paris', bee: 'Flo', item: 'zinc-roof-hat', lon: 2.352, lat: 48.856, open: true }, { id: 'lyon', name: 'Lyon', bee: 'Lucie', item: 'lyon-candle', lon: 4.835, lat: 45.768, open: true }].map(town => ({ ...town, tier: 'main', region: '84' }));
const SECRET = '0123456789012345', SPACED = '0123 4567 8901 2345', NOBODY: Answer = { status: 401, body: { error: 'no-hive' } };
/** The birth screen on the real `net.ts`, before a server that answers only when it is told to. */
async function setup(first: Answer | null = NOBODY) {
  const kept = new Map<string, string>(); // in the tab: see key.ts
  Object.defineProperty(globalThis, 'sessionStorage', { configurable: true, value: { removeItem: (name: string) => kept.delete(name) } });
  const { page, storage } = fakePage(), asked: { route: string; body?: object; answer(a: Answer | null): Promise<void> }[] = [];
  const settle = () => new Promise<void>(done => setImmediate(done)), said: (string | null)[] = [];
  const net = createNet((method, path, body) => new Promise((give, lose) => { asked.push({ route: `${method} ${path}`, body, async answer(a) { if (a) give(a); else lose(new TypeError('no network')); await settle(); birth.update(); } }); }), () => false);
  const birth = createBirth(fr, 'fr', net, TOWNS, async () => [], code => { said.push(code); }), panel = birth.panel as unknown as FakeNode;
  net.refresh(); await asked[0].answer(first);
  const button = (text: string) => panel.all('button').find(node => node.textContent === text)!;
  const type = (text: string) => { panel.all('input').at(-1)!.value = text; panel.all('form')[0].submit(); };
  return {
    net, birth, panel, asked, said, page, keeps: () => kept.size > 0,
    /** A link of a passport, as `takeKey` reads it. */
    link: (key: string) => { kept.set('bzz.key', key); return birth.open(key); }, storage, button, last: () => asked.at(-1)!, routes: () => asked.map(({ route }) => route),
    shown: () => (panel.hidden ? '' : panel.textContent),
    /** A pseudo, and a town of the list. */
    bear: (pseudo: string, town = 'paris') => { panel.all('select')[0].value = town; type(pseudo); },
    type, settle,
  };
}
beforeEach(() => mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 0 }));
afterEach(() => mock.timers.reset());
const state = { now: 1, lineVersion: 1, pace: 1, flight: { phase: 'resting' }, forecast: {}, sunrise: 0, sunset: 0 } as State;

test('a hive is born in the town that was chosen: her card first, then the passport, though the weather never comes', async () => {
  const { birth, last, routes, shown, type, bear, page, button, panel, settle } = await setup();
  type('Miellette'); await settle();
  assert.deepEqual([routes(), shown().includes(fr['error.no-town'])], [['GET player'], true]); // no town: nothing is sent, and the list is open
  bear(' Miellette ');
  assert.deepEqual(last().body, { pseudo: ' Miellette ', town: 'paris', replace: false });
  await last().answer({ status: 201, body: { secret: SECRET } });
  assert.deepEqual(routes(), ['GET player', 'POST hive', 'GET player']); // the last one has no answer yet, and will have none
  assert.equal(birth.update(), true);
  for (const words of [fr['birth.card.title'], 'Flo', 'Paris', fr['item.zinc-roof-hat']]) assert.ok(shown().includes(words), `« ${words} » in « ${shown()} »`);
  assert.equal(page.activeElement, panel.all('h2')[0]);
  button(fr['birth.card.next']).click();
  for (const words of [SPACED, fr['number.copy'], fr['number.only'], fr['birth.passport.title']]) assert.ok(shown().includes(words), `« ${words} » in « ${shown()} »`);
  button(fr['birth.passport.done']).click();
  assert.deepEqual([birth.update(), shown(), panel.textContent], [false, '', '']); // and the number does not stay behind
});
test('the screen of the number stays until there is a bee to show', async () => {
  const { birth, last, shown, type, button } = await setup();
  button(fr['birth.new.other']).click(); type('0123 4567');
  await last().answer({ status: 204, body: null });
  await last().answer({ status: 200, body: { bees: [{ sister: 1 }], scenes: [] as Player['scenes'] } as Player });
  assert.ok(birth.update() && shown().includes(fr['birth.number.title']));
  await last().answer({ status: 200, body: state });
  assert.deepEqual([birth.update(), shown()], [false, '']);
});
const mine = { pseudo: 'Butineuse', level: 3, bees: [{ sister: 1 }], scenes: [] as Player['scenes'] } as Player;
/** The hive that the phone holds: its number and its player, asked for together. */
async function showsOther(asked: Awaited<ReturnType<typeof setup>>['asked']) {
  const [secret, player] = asked.slice(-2);
  assert.deepEqual([secret.route, player.route], ['GET secret', 'GET player']);
  await secret.answer({ status: 200, body: { secret: SECRET } }); await player.answer({ status: 200, body: mine });
}
test('two touches on « en commencer une autre » make one hive', async () => {
  const { asked, last, routes, shown, bear, button } = await setup();
  bear('Miellette', 'lyon');
  await last().answer({ status: 409, body: { error: 'has-hive' } });
  await showsOther(asked);
  assert.ok(shown().includes(SPACED) && shown().includes(fr['birth.kept.title']));
  const again = button(fr['birth.kept.replace']);
  again.click(); again.click(); button(fr['birth.kept.open']).click();
  assert.deepEqual(routes(), ['GET player', 'POST hive', 'GET secret', 'GET player', 'POST hive']);
  assert.deepEqual(last().body, { pseudo: 'Miellette', town: 'lyon', replace: true });
  await last().answer({ status: 429, body: { error: 'too-many' } });
  assert.ok(shown().includes(fr['error.too-many']));
  again.click(); // once it has been answered, it can be asked again
  assert.equal(asked.length, 6);
});
test('a number typed over a hive already there: its own number is shown first, and only a yes opens the other', async () => {
  const { asked, last, routes, shown, type, button } = await setup(), typed = '1111 2222 3333 4444';
  button(fr['birth.new.other']).click(); type(typed);
  assert.deepEqual(last().body, { secret: typed, replace: false });
  await last().answer({ status: 409, body: { error: 'has-hive' } });
  await showsOther(asked);
  for (const words of [SPACED, fr['number.copy'], fr['birth.kept.title'], fr['birth.kept.text'], fr['birth.kept.open']]) assert.ok(shown().includes(words), `« ${words} » in « ${shown()} »`);
  assert.equal(button(fr['birth.kept.replace']), undefined); // no hive is born here
  assert.equal(routes().filter(route => route === 'POST session').length, 1); // nothing is sent before the yes
  button(fr['birth.kept.other']).click();
  assert.deepEqual([last().route, last().body], ['POST session', { secret: typed, replace: true }]);
  await last().answer({ status: 204, body: null }); await last().answer({ status: 200, body: { bees: [{ sister: 1 }], scenes: [] as Player['scenes'] } as Player }); await last().answer({ status: 200, body: state });
  assert.equal(shown(), '');
});
test('that this device has a hive is written once, not at each picture', async () => {
  const { birth, last, storage, bear } = await setup();
  bear('Miellette'); await last().answer({ status: 201, body: { secret: SECRET } });
  for (let i = 0; i < 60; i++) birth.update();
  assert.equal(storage.writes, 1);
});
/** The page of a player whose bee is on show, then a link with the key of another hive. */
async function linked(answer: Answer) {
  const all = await setup(), { net, asked, birth, last, link } = all;
  all.button(fr['birth.new.other']).click(); all.type(SECRET);
  await last().answer({ status: 204, body: null }); await last().answer({ status: 200, body: mine }); await last().answer({ status: 200, body: state });
  assert.deepEqual([birth.update(), net.state], [false, state]);
  const opened = link('1111222233334444');
  await last().answer(answer);
  return { ...all, opened, asked };
}
test('a link never takes the place of a collection by itself: its passport is shown over the game, and stays until the player answers', async () => {
  for (const other of [false, true]) {
    const { net, asked, birth, last, shown, button, opened, routes } = await linked({ status: 409, body: { error: 'has-hive' } });
    await showsOther(asked); assert.equal(await opened, null);
    assert.ok(birth.update() && net.state && shown().includes(SPACED) && shown().includes(fr['birth.kept.title'])); // her bee is there, and does not close it
    assert.equal(routes().filter(route => route === 'POST session').length, 2);
    button(fr[other ? 'birth.kept.other' : 'birth.kept.open']).click();
    if (other) { assert.deepEqual(last().body, { secret: '1111222233334444', replace: true }); await last().answer({ status: 204, body: null }); }
    await last().answer({ status: 200, body: mine }); await last().answer({ status: 200, body: state });
    assert.deepEqual([birth.update(), shown()], [false, '']);
  }
});
test('a link that opens nothing: the game goes on, and a phone without a hive is asked for the number', async () => {
  const { birth, opened, shown, keeps } = await linked({ status: 401, body: { error: 'unknown-secret' } });
  assert.deepEqual([await opened, birth.update(), shown(), keeps()], ['unknown-secret', false, '', false]);
  const fresh = await setup(), tried = fresh.birth.open('12');
  await fresh.last().answer({ status: 400, body: { error: 'bad-secret' } });
  assert.equal(await tried, null);
  assert.ok(fresh.birth.update() && fresh.shown().includes(fr['birth.number.title']) && fresh.shown().includes(fr['error.bad-secret']));
  assert.equal(fresh.panel.all('input').at(-1)!.value, '12');
});
test('on a weak network the yes is never asked twice: once the other hive is open, the old passport leaves the screen', async () => {
  const { asked, last, shown, type, button, routes } = await setup();
  button(fr['birth.new.other']).click(); type('1111 2222 3333 4444');
  await last().answer({ status: 409, body: { error: 'has-hive' } });
  await showsOther(asked);
  button(fr['birth.kept.other']).click(); await last().answer({ status: 204, body: null });
  assert.equal(shown(), ''); // the read that follows has no answer yet
  await last().answer(null);
  assert.deepEqual([shown(), routes().filter(route => route === 'POST session').length], ['', 2]);
});
test('the passport of the hive that would be lost comes over nothing: an open sheet closes', async () => {
  const { page, opened, asked } = await linked({ status: 409, body: { error: 'has-hive' } }), sheet = page.createElement('dialog');
  page.body.append(sheet); sheet.showModal();
  await showsOther(asked); await opened;
  assert.equal(sheet.open, false);
});
test('a link opened without network, on a phone that has a hive: when the network is back, it asks as any other', async () => {
  for (const [answer, words] of [[{ status: 409, body: { error: 'has-hive' } }, null], [{ status: 401, body: { error: 'unknown-secret' } }, 'unknown-secret']] as [Answer, string | null][]) {
    const { birth, asked, last, net, shown, said, settle } = await setup(null), opened = birth.open('1111222233334444');
    await last().answer(null); assert.equal(await opened, null);
    assert.ok(birth.update() && shown().includes(fr['error.offline']));
    net.look(); await last().answer({ status: 200, body: mine }); await last().answer({ status: 200, body: state });
    assert.deepEqual([last().route, last().body], ['POST session', { secret: '1111222233334444', replace: false }]);
    await last().answer(answer);
    if (words) assert.deepEqual([shown(), said], ['', [words]]);
    else { await showsOther(asked); await settle(); assert.ok(shown().includes(fr['birth.kept.title'])); }
  }
});
test('the key of a link stays in the tab until the server has said yes or no', async () => {
  for (const [answer, stays] of [[{ status: 204, body: null }, false], [{ status: 401, body: { error: 'unknown-secret' } }, false], [{ status: 429, body: { error: 'too-many' } }, true], [null, true]] as [Answer | null, boolean][]) {
    const { link, last, keeps, settle } = await setup();
    link('1111222233334444'); assert.equal(keeps(), true);
    await last().answer(answer); await settle();
    assert.equal(keeps(), stays, `${answer?.status}`);
  }
});
test('a link on a phone that has a hive, when its number cannot be read: it waits, and asks again with the next state', async () => {
  const { birth, asked, last, net, said, shown, opened, routes, keeps, settle } = await linked({ status: 409, body: { error: 'has-hive' } }), [secret, player] = asked.slice(-2), sessions = () => routes().filter(route => route === 'POST session').length;
  await secret.answer(null); await player.answer({ status: 200, body: mine });
  assert.deepEqual([await opened, shown(), sessions(), keeps()], ['offline', '', 2, true]); // the game says that there is no network
  for (let i = 0; i < 60; i++) birth.update();
  assert.equal(sessions(), 2); // not at each picture
  net.refresh(); await last().answer({ status: 200, body: { ...state } });
  assert.deepEqual([sessions(), last().body], [3, { secret: '1111222233334444', replace: false }]);
  await last().answer({ status: 409, body: { error: 'has-hive' } }); await showsOther(asked); await settle();
  assert.ok(birth.update() && shown().includes(fr['birth.kept.title']) && !keeps());
  assert.deepEqual(said, [null]);
});
