// The free flight around a village: posed, off, at the edge, home. On a flat land with one tower, and the real perch of a village.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test, { beforeEach } from 'node:test';
import type { Vector3 } from 'three';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import line from '../../../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import places from '../../../referentiel/lignes/lyon-valensole/lieux.json' with { type: 'json' };
import sites from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import villages from '../../../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import carreaux from '../../../referentiel/lignes/lyon-valensole/carreaux.json' with { type: 'json' };
import type { Sites } from '../../../commun/kinds.ts';
import type { Line, Place, Village } from '../../../commun/line.ts';
import { CALM } from '../../../commun/weather.ts';
import { AXIS, STANDS } from '../acts/act.ts';
import { joinOf } from '../acts/join.ts';
import { DECORS } from '../build/decor.ts';
import { perchOf } from '../scene/perch.ts';
import { haltOf, perchOn } from '../scene/station.ts';
import { fakePage } from '../ui/dom.fake.ts';
import { createMap, type Offer } from '../ui/map.ts';
import { aroundHalt, aroundPerch, type Around } from './around.ts';
import { createFree, type Ground } from './free.ts';
import { choose } from './settings.ts';

const perch = perchOf(DECORS.find(({ style }) => style === 'confluence')!)!, village = aroundPerch(new Set(Object.keys(carreaux.tiles)), perch)!, { start, off } = village;
const SKY = { t: Date.parse('2026-06-21T12:00Z'), weather: CALM }, IMAGE = 1 / 60, LOW = start.z - 13, TOP = start.z + 6;
/** The tower is held at its top, 3 m around, as the real map of heights does. */
const height = (x: number, y: number) => (Math.hypot(x - start.x, y - start.y) < 3 ? TOP : LOW);
function open(here: Around = village, options = {}) {
  const { page } = fakePage(), canvas = page.createElement('canvas');
  canvas.id = 'stage';
  let come = () => {}, lose = () => {};
  const scene: Ground = { openPlateau: () => new Promise((done, fail) => { come = done; lose = () => fail(new Error('no network')); }), heightAt: height, aim: () => ({ from: {} as Vector3, way: {} as Vector3 }) };
  const free = createFree(fr, here, { calm: false, ...options });
  const finger = (type: string, x: number, y: number, pointerId = 1) => { const event = Object.assign(new Event(type), { pointerId, clientX: x, clientY: y, button: 0, isPrimary: pointerId === 1 }); Object.defineProperty(event, 'target', { value: canvas }); page.dispatchEvent(event); };
  const key = (name: string, type = 'keydown', within = '') => { const event = Object.assign(new Event(type, { cancelable: true }), { key: name }); if (within) Object.defineProperty(event, 'target', { value: { closest: (asked: string) => (asked.split(', ').includes(within) ? {} : null) } }); page.dispatchEvent(event); };
  const fly = (seconds: number) => { const all = []; for (let i = 0; i < Math.round(seconds * 60); i++) { all.push(free.next(IMAGE, SKY)); free.drawn(scene, IMAGE); } return all; };
  const ready = async (fails = false) => { fly(0.1); if (fails) lose(); else come(); await new Promise(done => setImmediate(done)); };
  return { page, free, finger, key, fly, ready };
}
const away = (a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
beforeEach(() => choose('stick'));

test('she stands on the ledge, the page ready, until the first gesture; then she is off, without a jump', async () => {
  const { page, free, finger, fly, ready } = open(); await ready();
  const [posed] = fly(1 / 60); assert.deepEqual([posed!.pose, posed!.perched, posed!.rest, free.on, 'free' in page.body.dataset], [perch.pose, perch.view, 'perched', false, false]);
  finger('pointerdown', 200, 600); assert.equal(free.on, false); finger('pointermove', 200, 580); assert.equal(free.on, true); assert.ok('free' in page.body.dataset);
  const way = fly(3), all = [posed, ...way]; assert.ok(!way[0]!.cut && !way[0]!.perched);
  for (let i = 1; i < all.length; i++) assert.ok(away(all[i]!.pose, all[i - 1]!.pose) < 0.4, `${i}: ${away(all[i]!.pose, all[i - 1]!.pose)}`);
  assert.ok(away(way[83]!.pose, off!) < 0.3 && away(way.at(-1)!.pose, off!) > 8);
});
test('an arrow of the keyboard sends her off too, a lifted finger as well; two fingers that zoom do not', async () => {
  const one = open(); await one.ready(); one.key('ArrowUp'); assert.equal(one.free.on, true);
  const two = open(); await two.ready(); two.finger('pointerdown', 200, 600); two.finger('pointerup', 200, 600); assert.equal(two.free.on, true);
  const three = open(); await three.ready(); three.finger('pointerdown', 200, 600); three.finger('pointerdown', 260, 600, 2); three.finger('pointermove', 100, 600); three.finger('pointerup', 100, 600); three.finger('pointerup', 260, 600, 2); assert.equal(three.free.on, false);
});
test('off before the heights are known, she waits on her ledge, then goes', async () => {
  const { free, key, fly, ready } = open(); fly(0.1); key('ArrowUp'); key('ArrowUp', 'keyup');
  assert.ok(away(fly(2).at(-1)!.pose, start) < 0.01 && !free.flying); await ready(); fly(1.5); assert.ok(free.flying);
});
test('a finger sends her off before the heights too, whatever the way of flying, and steers once they come', async () => {
  for (const way of ['stick', 'drag', 'tap'] as const) {
    choose(way);
    const { free, finger, fly, ready } = open(); fly(0.1);
    finger('pointerdown', 200, 600); finger('pointerup', 200, 600); assert.equal(free.on, true, way);
    await ready(); fly(3); const before = fly(IMAGE)[0]!.pose.heading;
    choose('stick'); finger('pointerdown', 200, 600); finger('pointermove', 300, 600); assert.notEqual(fly(1).at(-1)!.pose.heading, before, way); // no finger left stuck
  }
});
test('at the edge the page says where the map ends, once in a flight, and never on her ledge', async () => {
  const small: Around = { ...village, x: start.x, y: start.y - 140, w: 400, d: 400, home: undefined }, { page, key, fly, ready } = open(small), told = () => page.body.textContent.includes(fr['free.map']); // the north edge is 60 m before her
  await ready(); key('ArrowUp'); key('ArrowUp', 'keyup');
  let times = 0, before = false, bumps = 0;
  for (let i = 0; i < 60 * 100; i++) { const [now] = fly(IMAGE), says = told(); if (now!.bump === 0) bumps++; if (says && !before) times++; before = says; }
  assert.ok(bumps > 1 && times === 1, `${bumps} times at the edge, said ${times}`);
});
test('a slanting way along a side: she meets it once, and the page says so for four seconds', async () => {
  choose('drag');
  const side: Around = { ...village, x: start.x + 180, y: start.y + 700, w: 400, d: 3000 }, { page, key, fly, ready } = open(side); // she leaves 22° west of north, the west edge 20 m off
  await ready(); key('ArrowUp'); key('ArrowUp', 'keyup');
  let bumps = 0, told = 0;
  for (let i = 0; i < 60 * 30; i++) { const [now] = fly(IMAGE); if (now!.bump === 0) bumps++; if (page.body.textContent.includes(fr['free.map'])) told++; }
  assert.ok(bumps === 1 && Math.abs(told / 60 - 4) < 0.1, `${bumps} times at the edge, told ${told / 60} s`);
});
test('a place without a margin of its own, as the plateau, never says where the map ends, even where she cannot turn in time', async () => {
  const bare: Around = { ...village, margin: undefined, x: start.x, y: start.y - 193, w: 400, d: 400 }, { page, key, fly, ready } = open(bare); // the north edge is 7 m before her: no room to turn
  await ready(); key('ArrowUp'); key('ArrowUp', 'keyup');
  let bumps = 0, told = false;
  for (let i = 0; i < 60 * 15; i++) { const [now] = fly(IMAGE); if (now!.bump === 0) bumps++; told ||= page.body.textContent.includes(fr['free.map']); }
  assert.ok(bumps === 0 && !told, `${bumps} times at the edge, told: ${told}`);
});
test('over a station she may climb above it, on the next flight too', async () => {
  const high: Around = { ...village, axis: { x: start.x + 100, y: start.y, z: TOP + 110 } }, { key, fly, ready } = open(high); await ready();
  for (const flight of [1, 2]) { key('ArrowUp'); const top = fly(30).at(-1)!.pose.z; assert.ok(top > TOP + 110, `${flight}: ${top}`); key('ArrowUp', 'keyup'); key('Escape'); fly(IMAGE); }
});
/** The hand of a player who turns back with the arrows, until she is home; `each` picture, what else it does. */
function turnBack({ free, key, fly }: ReturnType<typeof open>, each = () => {}) {
  let [now] = fly(4).slice(-1), last = now!, far = 0, seconds = 0;
  for (; seconds < 30 && free.on; seconds += IMAGE) {
    const wanted = Math.atan2(start.x - now!.pose.x, start.y - now!.pose.y) * 180 / Math.PI, off = ((wanted - now!.pose.heading) % 360 + 540) % 360 - 180;
    for (const name of ['ArrowLeft', 'ArrowRight']) key(name, 'keyup');
    if (Math.abs(off) > 10) key(off > 0 ? 'ArrowRight' : 'ArrowLeft');
    each();
    [now] = fly(IMAGE); if (!now) break;
    far = Math.max(far, away(now.pose, last.pose)); last = now;
  }
  return { last, far, seconds };
}
test('home again she lands by herself, on her ledge, her nose to the void, and may go again', async () => {
  const one = open(), { page, free, key, fly, ready } = one; await ready(); key('ArrowUp'); key('ArrowUp', 'keyup');
  const { last, far, seconds } = turnBack(one);
  assert.ok(!free.on && !('free' in page.body.dataset) && far < 0.6, `${seconds} s, ${far} m in one picture`);
  const [home] = fly(IMAGE); assert.deepEqual([home!.pose, home!.cut], [perch.pose, undefined]); assert.ok(away(last.pose, home!.pose) < 0.05);
  key('ArrowUp'); assert.equal(free.on, true);
});
test('a finger or a key held while she lands neither sends her off nor stays stuck', async () => {
  const one = open(), { free, finger, key, fly, ready } = one; await ready(); key('ArrowUp'); key('ArrowUp', 'keyup');
  const again = () => one.page.dispatchEvent(Object.assign(new Event('keydown', { cancelable: true }), { key: 'ArrowDown', repeat: true }));
  finger('pointerdown', 200, 600); // it rests on the picture all the way home
  turnBack(one, again); assert.equal(free.on, false);
  again(); finger('pointermove', 200, 500); finger('pointerup', 200, 500); fly(1); assert.equal(free.on, false, 'torn off her ledge');
  key('ArrowDown', 'keyup'); key('ArrowUp'); assert.equal(free.on, true); key('ArrowUp', 'keyup'); key('Escape'); fly(IMAGE);
  finger('pointerdown', 200, 600); finger('pointerup', 200, 600); assert.equal(free.on, true);
});
test('who asks for less motion is home at once, on her ledge', async () => {
  const one = open(village, { calm: true }), { free, key, fly, ready } = one; await ready(); key('ArrowUp'); key('ArrowUp', 'keyup');
  turnBack(one); assert.deepEqual([free.on, fly(IMAGE)[0]!.pose], [false, perch.pose]);
});
test('the key G says where home is, to who does not see the arrow', async () => {
  const { page, key, fly, ready } = open(); await ready(); key('ArrowUp'); key('ArrowUp', 'keyup'); fly(8);
  for (const press of [1, 2]) { // the same words asked again must be told again: the region empties, then fills
    key('g'); assert.doesNotMatch(page.body.textContent, /derrière/, `${press}`);
    await new Promise(done => setTimeout(done, 150)); assert.match(page.body.textContent, /Zone jaune \d+ m, derrière/, `${press}`);
  }
  // and an empty region stays in the accessibility tree, or the first words are not told
  const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  assert.ok(css.includes('#free p:empty:not(.unseen)') && !/#free p:empty\s*[,{]/.test(css));
});
test('at an inn she glides in from the front, and the view cuts to her chair as she sits', async () => {
  const one = open({ ...village, perch: undefined, home: 'inn' }), { free, key, fly, ready } = one; await ready(); key('ArrowUp'); key('ArrowUp', 'keyup');
  const pictures: (boolean | undefined)[] = [], next = free.next.bind(free);
  free.next = (...all) => { const moment = next(...all); pictures.push(moment?.under); return moment; };
  const { last, far } = turnBack(one);
  assert.ok(pictures.filter(Boolean).length > 60 && pictures.slice(0, 200).every(under => !under), 'the view stays level while she comes in under the eaves, and only then');
  assert.ok(!free.on && far < 0.6 && away(last.pose, start) < 0.1, `${far} m in one picture, ${away(last.pose, start)} m from the chair`);
  assert.equal(free.back(), true);
});
test('Escape brings her home at once, with a cut; another place ends the flight', async () => {
  const { page, free, key, fly, ready } = open(); await ready(); key('ArrowUp'); fly(4); key('Escape');
  const [home] = fly(IMAGE); assert.deepEqual([free.on, home!.cut, home!.pose, 'free' in page.body.dataset], [false, true, perch.pose, false]);
  key('ArrowUp', 'keyup'); key('ArrowUp'); assert.equal(free.on, true); free.rest(null); assert.deepEqual([free.on, free.next(IMAGE, SKY)], [false, null]);
});
const lyon = haltOf((villages as Village[])[0], sites as unknown as Sites), halt = aroundHalt(line as unknown as Line, new Set(Object.keys(carreaux.tiles)), lyon)!;
test('at a halt with a tower she flies from its ledge, over the same zone, with her station in the picture; at rest the page draws her', async () => {
  assert.deepEqual([halt.start, halt.off, halt.home, halt.x, halt.y, halt.w, halt.d], [start, off, 'tower', village.x, village.y, village.w, village.d]);
  const { key, fly, ready } = open(halt); await ready(); assert.equal(fly(IMAGE)[0], null);
  key('ArrowUp'); assert.equal(fly(IMAGE)[0]!.station, lyon);
});
test('back on the yellow zone, by herself or by the way out, she says once that the choice may open; at an inn, or never gone, she does not', async () => {
  const one = open(halt), { free, key, fly, ready } = one; await ready(); fly(1); assert.equal(free.landed(), false);
  key('ArrowUp'); key('ArrowUp', 'keyup'); turnBack(one); assert.deepEqual([free.on, free.landed(), free.landed()], [false, true, false]);
  key('ArrowUp'); key('ArrowUp', 'keyup'); fly(4); key('Escape'); assert.equal(free.landed(), true); key('Escape'); assert.equal(free.landed(), false);
  key('ArrowUp'); key('ArrowUp', 'keyup'); fly(1); free.rest(null); assert.equal(free.landed(), false, 'another place ended the flight');
  const inn = open({ ...halt, perch: undefined, home: 'inn' }); await inn.ready(); inn.key('ArrowUp'); inn.fly(1); inn.key('Escape'); assert.deepEqual([inn.free.on, inn.free.landed()], [false, false]);
});
test('she lands, the player closes the choice and she stays, or picks a halt and she goes straight up from the zone, then into the tube', async () => {
  const one = open(halt), { page, free, key, fly, ready } = one, left: string[] = [];
  const map = createMap(fr, 'fr', { line: line as unknown as Line, places: places as Place[] }, { relief: async () => [], log: async () => [] }, village => { left.push(village); });
  const next = (villages as Village[])[1], offer: Offer = { stops: [{ id: next.id, name: next.name, place: '', s: next.s, km: 25, lasts: 3_600_000, cost: 20, inReach: true, readyAt: null, visited: false }] as unknown as Offer['stops'], energy: 60, coffee: false, halt: (villages as Village[])[0] };
  /** What pages/game.ts does with it, at each picture on the ground. */
  const ground = () => { fly(IMAGE); if (free.landed()) map.open(); map.show({ serverNow: SKY.t, receivedAt: SKY.t, speed: 25, landsAt: SKY.t, flight: { phase: 'resting', s: lyon.s, t: SKY.t, stage: 1, wokenAt: SKY.t, destination: null, free: false, energy: 60 } }, null, SKY.t, offer); };
  const sheet = page.body.all('dialog').find(({ className }) => className.startsWith('map'))!; await ready(); ground(); assert.equal(sheet.open, false, 'not at each opening of the game');
  key('ArrowUp'); key('ArrowUp', 'keyup'); turnBack(one); ground(); assert.equal(sheet.open, true);
  sheet.close(); ground(); assert.deepEqual([sheet.open, free.on], [false, false]); key('ArrowUp'); key('ArrowUp', 'keyup'); assert.equal(free.on, true, 'and a gesture sends her off again');
  fly(4); key('Escape'); ground(); assert.equal(sheet.open, true);
  const [halts] = sheet.all('div').filter(({ className }) => className === 'halts'), [row, go] = halts.all('button'); row.click(); go.click(); assert.deepEqual(left, [next.id]);
  const ledge = perchOn(line as unknown as Line, lyon.s, lyon.perch!), [first, up] = joinOf('quick', lyon.site, lyon.kind, ledge), end = joinOf('quick', lyon.site, lyon.kind, ledge).at(-1)!;
  assert.deepEqual([first.place, up.place[0], up.place[2], end.place], [ledge.place, ledge.place[0], ledge.place[2], AXIS]); assert.ok(up.place[1] > ledge.place[1] + STANDS, 'straight up first');
});
test('while she chooses her next halt she hovers where she is', async () => {
  const { page, key, fly, ready } = open(halt); await ready(); key('ArrowUp'); key('ArrowUp', 'keyup'); const before = fly(4).at(-1)!;
  const sheet = page.body.appendChild(page.createElement('dialog')); sheet.showModal();
  const now = fly(2).at(-1)!; assert.deepEqual([now.pose, now.hovers], [before.pose, true]);
});
test('from a place without a station the picture is cut, both ways: the one before was somewhere else', async () => {
  const { free, fly, ready } = open(); await ready(); free.rest(null); fly(IMAGE); assert.equal(free.back(), true);
  free.rest(village); const [first, then] = fly(2 * IMAGE); assert.deepEqual([first!.cut, then!.cut], [true, undefined]);
  free.rest(null); assert.equal(free.back(), true); free.rest(halt); fly(IMAGE); assert.equal(free.back(), false);
});
test('without a network she waits on her ledge, says so once she is asked to go, and goes when it is back', async t => {
  t.mock.method(console, 'warn', () => {});
  const { page, free, key, fly, ready } = open(); await ready(true); key('ArrowUp'); key('ArrowUp', 'keyup');
  assert.ok(away(fly(1).at(-1)!.pose, start) < 0.01 && page.body.textContent.includes(fr['free.failed'])); fly(60); await ready(); fly(3); assert.ok(free.flying);
});
test('asked for less motion she is off at once, and home at once, each with a cut', async () => {
  const { free, key, fly, ready } = open(village, { calm: true }); await ready(); key('ArrowUp'); key('ArrowUp', 'keyup');
  const [first] = fly(IMAGE); assert.ok(first!.cut && free.flying && away(first!.pose, off!) < 0.3);
});
test('an arrow that scrolls the bulletin does not send her off', async () => { const { free, key, ready } = open(halt); await ready(); key('ArrowDown', 'keydown', '.sheet'); assert.equal(free.on, false); });
test('a finger that was down when a sheet opened flies her no more once it has closed', async () => {
  const { page, finger, key, fly, ready } = open(halt); await ready(); key('ArrowUp'); key('ArrowUp', 'keyup'); fly(2); finger('pointerdown', 200, 600); finger('pointermove', 260, 600); fly(IMAGE);
  const sheet = page.body.appendChild(page.createElement('dialog')); sheet.showModal(); fly(IMAGE); finger('pointerup', 260, 600); sheet.close();
  const [a, b] = [fly(3).at(-1)!, fly(1).at(-1)!]; assert.ok(Math.abs(a.pose.heading - b.pose.heading) < 0.1, `${a.pose.heading}, ${b.pose.heading}`);
});
test('where she may not fly a finger does nothing', async () => { const { free, finger, ready } = open(); await ready(); free.rest(null); finger('pointerdown', 200, 600); finger('pointermove', 200, 500); finger('pointerup', 200, 500); assert.equal(free.on, false); });
test('nor does it send her off from her ledge, once a sheet has come and gone: a mouse that only passes over the picture', async () => {
  const { page, free, finger, fly, ready } = open(halt); await ready(); finger('pointerdown', 200, 600);
  const sheet = page.body.appendChild(page.createElement('dialog')); sheet.showModal(); fly(IMAGE); finger('pointerup', 200, 600); sheet.close();
  finger('pointermove', 300, 500); assert.equal(free.on, false); finger('pointerdown', 200, 600); finger('pointerup', 200, 600); assert.equal(free.on, true);
});
