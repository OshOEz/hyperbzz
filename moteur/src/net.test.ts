import assert from 'node:assert/strict';
import test, { beforeEach, mock, afterEach } from 'node:test';
import type { Brief, Player, State } from '../../commun/api.ts';
import { HOUR, MINUTE } from '../../commun/sun.ts';
import { CALM } from '../../commun/weather.ts';
import { createNet, nextRead, type Answer } from './net.ts';

const NOW = Date.parse('2026-06-21T12:00Z'), PHONE = NOW - 7 * HOUR;
const resting: State = {
  now: NOW, pseudo: 'Miellette', sister: 1, town: 'lyon', talk: null, lineVersion: 1, pace: 1, tookOffAt: null, speed: 0, weather: CALM, skyKnown: true, sunrise: NOW - 8 * HOUR, sunset: NOW + 7 * HOUR, outfit: [], halt: null, stops: [], coffee: false, plateau: null, wind48: [],
  flight: { phase: 'resting', s: 0, t: NOW, stage: 0, wokenAt: null, destination: null, free: false, energy: 100 }, forecast: { landsAt: NOW + 7 * HOUR, landsS: 170_000 },
};
const flying: State = { ...resting, speed: 25, flight: { ...resting.flight, phase: 'flying', stage: 1, wokenAt: NOW } };

const NOBODY: Answer = { status: 401, body: { error: 'no-hive' } };
const bee = (sister: number, phase: Brief['phase'] = 'resting'): Brief => ({ sister, town: 'lyon', nth: sister, phase, km: 0, halt: null, landsAt: null, energy: 100, outfit: [], arrivedAt: null, talk: false, canLeave: false });
/** A player who has these bees. */
const player = (...bees: Brief[]): Player => ({ now: NOW, pace: 1, pseudo: 'Miellette', level: 1, km: 0, nextAt: 100, hours: 0, villages: 0, seats: 1, bees, cards: [], items: [], scenes: [], badges: [], canMove: false });

/** A server whose answers wait until `answer` gives them, and a page that can be hidden. */
function setup() {
  const asked: { route: string; body?: object; answer(a: Answer | null): Promise<void> }[] = [], page = { hidden: false };
  const settle = () => new Promise<void>(done => setImmediate(done));
  const net = createNet((method, path, body) => new Promise((give, fail) => {
    asked.push({ route: `${method} ${path}`, body, async answer(a) { if (a) give(a); else fail(new TypeError('no network')); await settle(); } });
  }), () => page.hidden);
  const tick = async (ms: number) => { mock.timers.tick(ms); await settle(); };
  const last = () => asked.at(-1)!;
  /** The hive of this browser opens: its player, then the bee on show. */
  const opens = async (state: State, bees = [bee(1, state.flight.phase)]) => { net.refresh(); await last().answer(ok(player(...bees))); await last().answer(ok(state)); };
  return { net, asked, page, tick, last, opens };
}
const ok = (body: unknown): Answer => ({ status: 200, body });
beforeEach(() => mock.timers.enable({ apis: ['setTimeout', 'Date'], now: PHONE }));
afterEach(() => mock.timers.reset());

test('one read at a time, then one every minute, dated by the clock of the phone', async () => {
  const { net, asked, tick, last } = setup();
  assert.equal(net.refresh(), net.refresh());
  assert.deepEqual([asked.length, asked[0].route, net.hive], [1, 'GET player', 'unknown']);
  await last().answer(ok(player({ ...bee(1), canLeave: true })));
  assert.deepEqual([asked.length, last().route, net.sister, net.state], [2, 'GET bees/1', 1, null]);
  await tick(300); await last().answer(ok(resting));
  assert.deepEqual([net.state, net.receivedAt, net.hive, net.offline], [resting, PHONE + 300, 'open', false]);
  await tick(MINUTE - 1); assert.equal(asked.length, 2);
  await tick(1); assert.deepEqual([asked.length, last().route], [3, 'GET bees/1']); // the player is known
});
test('the first read of the page says so, once: the server then writes the cookie again', async () => {
  for (const first of [ok(player(bee(1))), null]) {
    const { net, asked, last, tick } = setup();
    net.start(); assert.equal(last().route, 'GET player?opening');
    await last().answer(first); if (first) await last().answer(ok(resting)); else await tick(2000);
    net.readPlayer();
    assert.deepEqual(asked.map(({ route }) => route).filter(route => route.includes('player')), ['GET player?opening', 'GET player', ...(first ? [] : ['GET player'])]);
  }
});
test('the next read comes with the landing or the sunrise, and sooner when the server runs faster', () => {
  assert.equal(nextRead(resting), MINUTE);
  assert.equal(nextRead({ ...resting, now: resting.sunset - 10_000 }), MINUTE); // nothing changes for her when the sun sets
  assert.equal(nextRead({ ...resting, now: resting.sunrise - 10_000 }), 10_001);
  assert.equal(nextRead({ ...flying, now: flying.forecast.landsAt - 30_000 }), 30_001);
  assert.equal(nextRead({ ...flying, pace: 10 }), MINUTE / 10);
  assert.equal(nextRead({ ...flying, pace: 600 }), 2000); // never more often
});
test('a phone that slept for hours reads its bee and its player once on its return', async () => {
  const { net, asked, page, tick, last, opens } = setup();
  await opens(flying);
  page.hidden = true;
  await tick(5 * HOUR); assert.equal(asked.length, 2);
  page.hidden = false;
  net.look();
  assert.deepEqual(asked.slice(2).map(({ route }) => route), ['GET bees/1', 'GET player']);
  await asked[2].answer(ok(flying)); await last().answer(ok(player(bee(1, 'flying'))));
  net.look(); // a second event of the same return
  assert.equal(asked.length, 4);
});
test('without a network the last state stays, and it tries again less and less often', async () => {
  const { net, asked, tick, last, opens } = setup();
  await opens(flying);
  await tick(MINUTE); await last().answer(null);
  assert.deepEqual([net.offline, net.state], [true, flying]);
  for (const wait of [2, 4, 8, 16, 32, 60, 60]) {
    const before = asked.length;
    await tick(wait * 1000 - 1); assert.equal(asked.length, before, `${wait} s`);
    await tick(1); assert.equal(asked.length, before + 1, `${wait} s`);
    await last().answer(wait === 4 ? { status: 502, body: null } : null); // a front end without its server is no better
  }
  net.look(); await asked.at(-2)!.answer(ok(resting)); // the browser says the network is back
  assert.deepEqual([net.offline, net.state], [false, resting]);
});
test('without a cookie there is no hive: nothing is created, nothing is asked again', async () => {
  const { net, asked, tick, last, opens } = setup();
  await opens(flying);
  await tick(MINUTE); await last().answer(NOBODY);
  assert.deepEqual([net.hive, net.state, net.player, net.sister, net.offline], ['none', null, null, null, false]);
  await tick(HOUR); net.look();
  assert.deepEqual(asked.map(({ route }) => route), ['GET player', 'GET bees/1', 'GET bees/1']);
});
test('the number opens the hive again; a wrong one says so', async () => {
  const { net, last, asked } = setup();
  net.refresh(); await last().answer(NOBODY);
  const wrong = net.open('1234'); await last().answer({ status: 401, body: { error: 'unknown-secret' } });
  assert.deepEqual([await wrong, net.hive], ['unknown-secret', 'none']);
  const right = net.open('1234 5678'); assert.deepEqual([last().route, last().body], ['POST session', { secret: '1234 5678', replace: false }]);
  await last().answer({ status: 204, body: null }); await last().answer(ok(player(bee(1, 'flying')))); await last().answer(ok(flying));
  assert.deepEqual([await right, net.hive, net.state, asked.length], [null, 'open', flying, 5]);
});
test('a number never takes the place of another hive before the player has said so', async () => {
  const { net, last } = setup();
  net.refresh(); await last().answer(NOBODY);
  const stopped = net.open('1234'); await last().answer({ status: 409, body: { error: 'has-hive' } });
  assert.deepEqual([await stopped, net.hive, net.state], ['has-hive', 'none', null]);
  net.open('1234', true); assert.deepEqual(last().body, { secret: '1234', replace: true });
});
test('two touches are one request, with the village; a 409 brings the state and is no error', async () => {
  const { net, asked, last, opens } = setup(), orange = { village: 'orange' };
  await opens(resting);
  const touches = [net.depart(orange), net.depart(orange)];
  assert.deepEqual(asked.slice(2).map(({ route, body }) => ({ route, body })), [{ route: 'POST bees/1/depart', body: orange }]);
  await last().answer(ok(flying));
  assert.deepEqual([await Promise.all(touches), net.state], [[null, null], flying]);
  const late = net.depart({ village: 'valensole' }); assert.deepEqual(last().body, { village: 'valensole' }); // a new question once the first one has its answer
  await last().answer({ status: 409, body: { ...resting, now: NOW + 9 * HOUR } });
  assert.deepEqual([await late, net.state!.now], [null, NOW + 9 * HOUR]);
  const gone = net.depart({ village: 'atlantis' }); await last().answer({ status: 400, body: { error: 'bad-village' } });
  assert.equal(await gone, 'bad-village');
});
test('a read that left before the departure does not put her back at the inn', async () => {
  const { net, asked, last, opens } = setup();
  await opens(resting);
  net.refresh(); const slow = last();
  net.depart({ village: 'orange' }); await last().answer(ok(flying));
  await slow.answer(ok(resting));
  assert.equal(net.state, flying);
  assert.deepEqual(asked.slice(4).map(({ route }) => route), ['GET player']); // she has left: the player is read again
});
test('a departure without a network says so, and is not sent again by itself', async () => {
  const { net, asked, tick, last, opens } = setup();
  await opens(resting);
  const lost = net.depart({ village: 'orange' }); await last().answer(null);
  assert.deepEqual([await lost, net.offline, net.state], ['offline', true, resting]);
  await tick(2000); assert.deepEqual(asked.map(({ route }) => route), ['GET player', 'GET bees/1', 'POST bees/1/depart', 'GET bees/1']);
});
test('a birth gives the number, a hive already there stops it', async () => {
  const { net, last } = setup();
  net.refresh(); await last().answer(NOBODY);
  const stopped = net.create('Miellette', 'paris'); assert.deepEqual(last().body, { pseudo: 'Miellette', town: 'paris', replace: false });
  await last().answer({ status: 409, body: { error: 'has-hive' } });
  assert.deepEqual([await stopped, net.hive], [{ error: 'has-hive' }, 'none']);
  const born = net.create('Miellette', 'paris', true); assert.deepEqual(last().body, { pseudo: 'Miellette', town: 'paris', replace: true });
  await last().answer({ status: 201, body: { secret: '0123456789012345' } }); await last().answer(ok(player(bee(1)))); await last().answer(ok(resting));
  assert.deepEqual([await born, net.hive, net.state], [{ secret: '0123456789012345' }, 'open', resting]);
});
test('a hive that is born stays open when the next read fails, and a birth that fails is followed by a read', async () => {
  const { net, asked, tick, last } = setup();
  net.refresh(); await last().answer(NOBODY);
  const lost = net.create('Miellette', 'paris'); await last().answer(null);
  assert.deepEqual([await lost, net.offline], [{ error: 'offline' }, true]);
  await tick(2000); await last().answer(NOBODY);
  assert.deepEqual([asked.length, net.offline, net.hive], [3, false, 'none']);
  const born = net.create('Miellette', 'paris'); await last().answer({ status: 201, body: { secret: '0123456789012345' } }); await last().answer(null);
  assert.deepEqual([await born, net.hive, net.state, net.offline], [{ secret: '0123456789012345' }, 'open', null, true]);
});
test('a birth gives the number before the state is read', async () => {
  const { net, last, asked } = setup();
  net.refresh(); await last().answer(NOBODY);
  let born: unknown; net.create('Miellette', 'paris').then(answer => { born = answer; });
  await last().answer({ status: 201, body: { secret: '0123456789012345' } });
  assert.deepEqual([born, net.hive, net.state, asked.at(-1)!.route], [{ secret: '0123456789012345' }, 'open', null, 'GET player']);
});
test('an answer that left before the birth or the opening closes nothing, and shows no other bee', async () => {
  for (const [send, done] of [['create', { status: 201, body: { secret: '0123456789012345' } }], ['open', { status: 204, body: null }]] as const) for (const late of [NOBODY, ok(player(bee(3)))]) {
    const { net, asked, last } = setup();
    net.refresh(); const slow = last(); // without a cookie, or with the one before
    if (send === 'create') net.create('1234', 'paris'); else net.open('1234');
    await last().answer(done);
    assert.deepEqual(asked.map(({ route }) => route), ['GET player', send === 'create' ? 'POST hive' : 'POST session', 'GET player']); // its own read
    await slow.answer(late);
    assert.deepEqual([net.hive, net.player, net.sister, asked.length], ['open', null, null, 3], `${send}, ${late.status}`);
    await last().answer(ok(player(bee(1)))); await last().answer(ok(resting));
    assert.deepEqual([net.hive, net.state], ['open', resting]);
  }
});
test('a state measured on another line is never shown', async () => {
  const { net, asked, tick, last, opens } = setup(), moved = { ...flying, lineVersion: 2 };
  await opens(flying);
  net.ride(new Map([['lyon', 1]]));
  assert.deepEqual([net.state, net.outdated], [flying, null]);
  await tick(MINUTE); await last().answer(ok(moved));
  assert.deepEqual([net.state, net.outdated], [flying, { town: 'lyon', version: 2 }]);
  net.ride(new Map([['lyon', 2]])); // the page has the new line now, and what it held was measured on the old one
  assert.deepEqual([net.state, net.outdated], [null, { town: 'lyon', version: 1 }]);
  net.look(); await asked.findLast(({ route }) => route === 'GET bees/1')!.answer(ok(moved));
  assert.deepEqual([net.state, net.outdated], [moved, null]);
});
test('from one bee to another each journey has its own version, and only a real change of it counts', async () => {
  const { net, last, opens } = setup(), hers = { ...flying, sister: 2, town: 'saint-etienne', lineVersion: 3 };
  await opens(flying, [bee(1, 'flying'), { ...bee(2, 'flying'), town: 'saint-etienne' }]);
  net.ride(new Map([['lyon', 1], ['saint-etienne', 3]]));
  net.watch(2); await last().answer(ok(hers));
  assert.deepEqual([net.state, net.outdated], [hers, null]);
  net.watch(2); await last().answer(ok({ ...hers, lineVersion: 4 }));
  assert.deepEqual([net.state, net.outdated], [null, { town: 'saint-etienne', version: 4 }]);
  net.watch(1); await last().answer(ok(flying));
  assert.deepEqual([net.state, net.outdated], [flying, null]);
});
test('a cookie lost while the line changes: no hive, and nothing about the line keeps the birth closed', async () => {
  const { net, tick, last, opens } = setup();
  await opens(flying); net.ride(new Map([['lyon', 1]]));
  await tick(MINUTE); await last().answer(ok({ ...flying, lineVersion: 2 }));
  assert.deepEqual(net.outdated, { town: 'lyon', version: 2 });
  await tick(MINUTE); await last().answer(NOBODY);
  assert.deepEqual([net.hive, net.state, net.outdated], ['none', null, null]);
});
test('the logbook and a sheet are read when asked for; a sheet that is not there yet is not a dead network', async () => {
  const { net, asked, last, opens } = setup();
  await opens(flying);
  const log = net.log(); assert.equal(last().route, 'GET bees/1/log');
  await last().answer(ok([{ kind: 'wake' }])); assert.deepEqual(await log, [{ kind: 'wake' }]);
  const sheet = net.sheet(2); assert.equal(last().route, 'GET bees/1/stages/2');
  await last().answer({ status: 404, body: { error: 'no-sheet' } });
  assert.deepEqual([await sheet, net.offline, asked.length], ['no-sheet', false, 4]);
  const lost = net.sheet(2); await last().answer({ status: 404, body: { error: 'not-found' } }); // a site without its server
  assert.deepEqual([await lost, net.offline], ['offline', true]);
});

const glimmer = { id: 7, spot: { id: 'tree-1', s: 900, x: 0, y: 0, z: 0, kind: 'tree' }, item: 'acc-botte', passesAt: NOW + 60_000 } as const, find = { t: NOW, s: 900, speed: 25, weather: CALM, item: 'acc-botte', place: 'Lyon' };
/** A page on a bee that flies, which knows that something waits for her. */
async function glowing() {
  const all = setup(), { net, last, opens } = all;
  await opens(flying);
  net.presence(1234); await last().answer(ok({ glimmer }));
  return all;
}
test('a signal says when the last gesture was, and brings what waits for her', async () => {
  const { net, last } = await glowing();
  assert.deepEqual([last().route, last().body, net.glimmer], ['POST bees/1/presence', { gestureAgo: 1234 }, glimmer]);
  net.presence(0); await last().answer(null);
  assert.deepEqual([net.glimmer, net.offline], [glimmer, true]); // it still waits: the network does not
  net.presence(0); await last().answer(ok({ glimmer: null }));
  assert.equal(net.glimmer, null);
});
test('what waited for one hive never shows in another', async () => {
  const { net, last, asked } = await glowing();
  net.presence(0);
  const late = last();
  net.create('Autre', 'paris'); await last().answer({ status: 201, body: { secret: '1' } });
  assert.equal(net.glimmer, null);
  await late.answer(ok({ glimmer }));
  assert.equal(net.glimmer, null);
  assert.equal(asked.at(-1)!.route, 'GET player');
});
test('a touch is asked again when no answer comes, and the object that was already hers is hers', async () => {
  const { net, last, asked, tick } = await glowing(), given = net.touch(7), before = asked.length;
  assert.equal(last().route, 'POST bees/1/finds/7');
  await last().answer(null); await tick(2000);
  assert.deepEqual([asked.slice(before).filter(x => x.route === 'POST bees/1/finds/7').length, net.glimmer], [1, glimmer]);
  await asked.findLast(x => x.route === 'POST bees/1/finds/7')!.answer({ status: 409, body: find });
  assert.deepEqual([await given, net.glimmer], [find, null]);
});
test('a signal that left before the touch does not bring the object back', async () => {
  const { net, last } = await glowing();
  net.presence(0);
  const late = last(), given = net.touch(7);
  await last().answer(ok(find)); await given;
  await late.answer(ok({ glimmer }));
  assert.equal(net.glimmer, null);
});
test('too late: the object goes, and the code says why', async () => {
  const { net, last } = await glowing(), given = net.touch(7);
  await last().answer({ status: 410, body: { error: 'out-of-reach' } });
  assert.deepEqual([await given, net.glimmer], ['out-of-reach', null]);
});
test('she dresses at once, one change after the other, and an older state does not undress her', async () => {
  const { net, last, asked } = await glowing();
  net.refresh();
  const older = last();
  net.wear(['acc-bob']); const second = net.wear(['acc-beret']);
  await Promise.resolve();
  assert.deepEqual(net.state!.outfit, ['acc-beret']);
  const puts = () => asked.filter(x => x.route === 'PUT bees/1/outfit');
  assert.deepEqual(puts().map(x => x.body), [{ items: ['acc-bob'] }]);
  await older.answer(ok(flying)); assert.deepEqual(net.state!.outfit, ['acc-beret']);
  await puts()[0].answer({ status: 204, body: null }); await puts()[1].answer({ status: 204, body: null });
  assert.deepEqual([puts()[1].body, await second, net.state!.outfit], [{ items: ['acc-beret'] }, null, ['acc-beret']]);
});
test('a refused outfit comes off with the next state', async () => {
  const { net, last, asked } = await glowing(), given = net.wear(['acc-botte']);
  await new Promise(done => setImmediate(done));
  await last().answer({ status: 403, body: { error: 'not-owned' } });
  assert.equal(await given, 'not-owned');
  await asked.findLast(x => x.route === 'GET bees/1')!.answer(ok(flying));
  assert.deepEqual(net.state!.outfit, []);
});

test('the bee on show is the last one on her way, or else the last one', async () => {
  for (const [bees, shown] of [[[bee(1, 'arrived'), bee(2), bee(3, 'flying'), bee(4, 'arrived')], 3], [[bee(1), bee(2, 'arrived')], 1], [[bee(1, 'arrived'), bee(2, 'arrived')], 2]] as const) {
    const { net, last } = setup();
    net.refresh(); await last().answer(ok(player(...bees)));
    assert.deepEqual([net.sister, last().route], [shown, `GET bees/${shown}`]);
  }
});
test('to watch another bee forgets the one before, and an answer about her comes too late', async () => {
  const { net, last, asked, opens } = setup();
  await opens(flying, [bee(1, 'flying'), bee(2, 'arrived')]);
  net.presence(0); await last().answer(ok({ glimmer }));
  net.refresh(); const slow = last(); net.presence(0); const signal = last(); net.depart({ village: 'orange' }); const touch = last();
  net.watch(2);
  assert.deepEqual([net.sister, net.state, net.glimmer, last().route], [2, null, null, 'GET bees/2']);
  const asks = last(); net.depart({ village: 'orange' });
  assert.equal(last().route, 'POST bees/2/depart'); // not the departure of the other one
  await slow.answer(ok(flying)); await signal.answer(ok({ glimmer })); await touch.answer(ok(flying));
  assert.deepEqual([net.state, net.glimmer], [null, null]);
  await asks.answer(ok({ ...resting, sister: 2, flight: { ...resting.flight, phase: 'arrived' } }));
  assert.equal(net.state!.sister, 2);
  assert.equal(asked.filter(({ route }) => route === 'GET player').length, 1);
});
test('a bee that is sent is the one on show; refused, nothing moves and the code says why', async () => {
  const { net, last, opens } = setup(), arrived: State = { ...resting, flight: { ...resting.flight, phase: 'arrived' } };
  await opens(arrived, [bee(1, 'arrived')]);
  const full = net.send('lyon'); assert.deepEqual([last().route, last().body], ['POST bees', { town: 'lyon' }]);
  await last().answer({ status: 409, body: { sent: null, refused: 'on-her-way', player: player(bee(1, 'arrived'), bee(2, 'flying')) } });
  assert.deepEqual([await full, net.state, net.sister, net.player!.bees.length], ['on-her-way', arrived, 1, 2]); // sent by another screen: the player is up to date
  const often = net.send('lyon'); await last().answer({ status: 429, body: { error: 'too-many' } });
  assert.deepEqual([await often, net.state, net.sister], ['too-many', arrived, 1]);
  const sent = net.send('lyon'); await last().answer({ status: 201, body: { sent: 3, refused: null, player: player(bee(1, 'arrived'), bee(2, 'arrived'), bee(3)) } });
  assert.deepEqual([await sent, net.sister, net.state, last().route], [null, 3, null, 'GET bees/3']);
  await last().answer(ok({ ...resting, sister: 3 }));
  assert.equal(net.state!.sister, 3);
});
test('a bee sent for one hive, whose answer comes once another is open, does not change the bee on show', async () => {
  const { net, asked, last, opens } = setup();
  await opens(resting, [bee(1, 'arrived'), bee(2)]);
  const sent = net.send('lyon'), late = last();
  const open = net.open('1234 5678 9012 3456'); await last().answer({ status: 204, body: null });
  await last().answer(ok(player(bee(1)))); await last().answer(ok(resting)); await open;
  const reads = asked.length;
  await late.answer({ status: 201, body: { sent: 3, refused: null, player: player(bee(1, 'arrived'), bee(2, 'arrived'), bee(3)) } }); await sent;
  assert.deepEqual([net.sister, net.player!.bees.length, net.state, asked.length], [1, 1, resting, reads]);
});
test('a hive of one bee opens over the third bee of another: hers is shown, and the page is not offline', async () => {
  const { net, last, opens } = setup();
  await opens(flying, [bee(1, 'arrived'), bee(2, 'arrived'), bee(3, 'flying')]);
  assert.equal(net.sister, 3);
  net.open('1234', true); await last().answer({ status: 204, body: null });
  assert.deepEqual([net.sister, net.state, net.player], [null, null, null]);
  await last().answer(ok(player(bee(1)))); await last().answer(ok(resting));
  assert.deepEqual([net.sister, net.state, net.offline], [1, resting, false]);
});
test('another tab has opened a hive with fewer bees: the page goes to it, and is not offline', async () => {
  const { net, last, tick, opens } = setup();
  await opens(flying, [bee(1, 'arrived'), bee(2, 'flying')]);
  await tick(MINUTE); assert.equal(last().route, 'GET bees/2');
  await last().answer({ status: 404, body: { error: 'no-bee' } });
  assert.deepEqual([net.offline, last().route], [false, 'GET player']);
  await last().answer(ok(player(bee(1)))); await last().answer(ok(resting));
  assert.deepEqual([net.sister, net.state, net.offline], [1, resting, false]);
});
test('the player is read again when something has happened to one of her bees, and not otherwise', async () => {
  const { net, asked, last, tick, opens } = setup(), reads = () => asked.filter(({ route }) => route === 'GET player').length, away = { ...bee(2, 'flying'), landsAt: NOW + 5 * MINUTE };
  await opens(flying, [bee(1, 'flying'), away]);
  await tick(MINUTE); await last().answer(ok({ ...flying, now: NOW + MINUTE }));
  assert.equal(reads(), 1);
  await tick(MINUTE); await last().answer(ok({ ...flying, now: NOW + 5 * MINUTE })); // the other one has landed
  assert.deepEqual([reads(), last().route], [2, 'GET player']);
  await last().answer(ok(player(bee(1, 'flying'), { ...bee(2), canLeave: true })));
  await tick(MINUTE); await last().answer(ok({ ...resting, talk: 'waits' })); // this one too, and someone is there
  assert.deepEqual([reads(), net.state!.talk], [3, 'waits']);
  await last().answer(ok(player({ ...bee(1), talk: true, canLeave: true }, { ...bee(2), canLeave: true })));
  await tick(MINUTE); await last().answer(ok({ ...resting, talk: 'waits' }));
  assert.equal(reads(), 3);
});
test('the strip holds the bee on show: one that the player has not, or of another town, has it read again', async () => {
  for (const bees of [[bee(2, 'flying')], [{ ...bee(1, 'flying'), town: 'saint-etienne' }]]) {
    const { net, asked, last, opens } = setup();
    await opens(flying);
    net.readPlayer(); await last().answer(ok(player(...bees)));
    net.refresh(); await last().answer(ok(flying));
    assert.deepEqual(asked.slice(4).map(({ route }) => route), ['GET player'], bees[0].town);
  }
});
test('a page that stays on show learns within ten minutes what another device did', async () => {
  const { net, asked, last, tick, opens } = setup(), reads = () => asked.filter(({ route }) => route === 'GET player').length;
  await opens(flying);
  for (let i = 0; i < 10; i++) { assert.equal(reads(), 1, `${i} min`); await tick(MINUTE); await asked.findLast(({ route }) => route === 'GET bees/1')!.answer(ok(flying)); }
  assert.equal(reads(), 2);
  await asked.findLast(({ route }) => route === 'GET player')!.answer(ok(player(bee(1, 'flying'), bee(2, 'flying'))));
  assert.equal(net.player!.bees.length, 2);
  await tick(MINUTE); assert.deepEqual([reads(), last().route], [2, 'GET bees/1']);
});
test('another first town: the bee on show is read again, and once she has flown the code says so', async () => {
  const { net, asked, last, opens } = setup(), there = { ...bee(1), town: 'saint-etienne', canLeave: true };
  await opens(resting);
  const moved = net.firstTown('saint-etienne'); assert.deepEqual([last().route, last().body], ['PUT first-town', { town: 'saint-etienne' }]);
  await last().answer(ok({ refused: null, player: player(there) }));
  assert.deepEqual([await moved, net.player!.bees[0].town, net.state, last().route], [null, 'saint-etienne', null, 'GET bees/1']); // nothing of the old town stays on show
  await last().answer(ok({ ...resting, town: 'saint-etienne' }));
  const reads = asked.length, late = net.firstTown('lyon'); await last().answer({ status: 409, body: { refused: 'too-late', player: player(there) } });
  assert.deepEqual([await late, net.state!.town, asked.length], ['too-late', 'saint-etienne', reads + 1]);
  const lost = net.firstTown('lyon'); await last().answer(null); assert.equal(await lost, 'offline');
});
test('a scene played does not come back, and is told again to a server that has not heard it', async () => {
  const { net, asked, last, opens } = setup(), scenes = [1, 2].map(id => ({ id, t: NOW, kind: 'wheel' as const, sister: 1, stage: 1, gift: null })), told = () => asked.filter(({ route }) => route === 'POST scenes/1/seen').length;
  await opens(resting);
  net.readPlayer(); await last().answer(ok({ ...player(bee(1)), scenes }));
  net.saw(1);
  assert.deepEqual([net.player!.scenes, last().route], [scenes.slice(1), 'POST scenes/1/seen']);
  await last().answer(null);
  net.readPlayer(); await last().answer(ok({ ...player(bee(1)), scenes }));
  assert.deepEqual([net.player!.scenes, told()], [scenes.slice(1), 2]);
  await last().answer({ status: 204, body: null });
  net.readPlayer(); await last().answer(ok({ ...player(bee(1)), scenes: scenes.slice(1) }));
  assert.deepEqual([net.player!.scenes, told()], [scenes.slice(1), 2]);
});
test('a talk is heard once, then the player is read again; an older state does not bring it back', async () => {
  const { net, asked, last, opens } = setup(), waits: State = { ...resting, talk: 'waits' }, gift = { card: 'marseille' };
  await opens(waits, [{ ...bee(1), talk: true }]);
  net.refresh(); const older = last(), said = net.talk();
  assert.equal(last().route, 'POST bees/1/talk');
  await last().answer(ok({ gift, first: true }));
  assert.deepEqual([net.state!.talk, last().route], ['told', 'GET player']);
  await last().answer(ok({ ...player(bee(1)), items: ['acc-bob'] })); await older.answer(ok(waits));
  assert.deepEqual([(await said as { gift: unknown }).gift, net.state!.talk, net.player!.items], [gift, 'told', ['acc-bob']]);
  const gone = net.talk(); await last().answer({ status: 409, body: { error: 'nobody' } });
  assert.deepEqual([await gone, asked.at(-1)!.route], ['nobody', 'GET bees/1']);
});
test('the player is read again when asked for; without a network the last one stays', async () => {
  const { net, last, opens } = setup();
  await opens(flying);
  const read = net.readPlayer(); await last().answer(ok({ ...player(bee(1)), items: ['acc-botte'] }));
  assert.deepEqual([await read, net.player!.items, net.state], [null, ['acc-botte'], flying]);
  const lost = net.readPlayer(); await last().answer(null);
  assert.deepEqual([await lost, net.player!.items], ['offline', ['acc-botte']]);
});
test('« peut partir » comes with time alone: the player is read with the state while a bee rests without it', async () => {
  const { asked, tick, last, opens } = setup();
  await opens(resting);
  await tick(MINUTE); assert.deepEqual(asked.slice(2).map(({ route }) => route), ['GET player', 'GET bees/1']);
  await asked[2].answer(ok(player({ ...bee(1), canLeave: true }))); await last().answer(ok(resting));
  await tick(MINUTE); assert.deepEqual(asked.slice(4).map(({ route }) => route), ['GET bees/1']); // nothing more to wait for
});
test('a hive that has opened is open, even when the read that follows is lost', async () => {
  const { net, last } = setup(), open = net.open('1234 5678 9012 3456', true);
  await last().answer({ status: 204, body: null });
  assert.equal(last().route, 'GET player'); await last().answer(null);
  assert.deepEqual([await open, net.hive, net.offline], [null, 'open', true]);
});
