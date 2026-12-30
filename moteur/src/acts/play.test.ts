import assert from 'node:assert/strict';
import test from 'node:test';
import type { Sites } from '../../../commun/kinds.ts';
import known from '../../../referentiel/lignes/lyon-valensole/sites.json' with { type: 'json' };
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage } from '../ui/dom.fake.ts';
import { VEIL, WAY, stagedAt, type ExitVersion, type Version } from './act.ts';
import { EXIT, exitOf } from './exit.ts';
import { JOIN, PULL, joinOf } from './join.ts';
import { BEHIND, createPlayer, type Act, type Player } from './play.ts';

const act = (over: Partial<Act> = {}): Act => ({ cues: EXIT.quick, stills: false, pull: 0, ...over });
/** A player under way, over a landscape that is all there, and how many times it said it was done. */
function under(over: Partial<Act> = {}) {
  const { page } = fakePage(), player = createPlayer(fr), ends = { count: 0 };
  player.start(act(over), 'Traboule-Miel', () => { ends.count++; });
  player.next(0); player.drawn(0);
  return { page, player, ends };
}

test('it waits for the landscape, four seconds at most, on its first picture', () => {
  fakePage();
  const player = createPlayer(fr), still = stagedAt(EXIT.quick, 0);
  player.start(act(), null);
  for (let i = 0; i < 4; i++) { const { staged, cut } = player.next(1)!; assert.deepEqual([staged, cut, player.at], [still, i === 0, 0]); player.drawn(5); }
  assert.deepEqual(player.next(0.5)!.staged, stagedAt(EXIT.quick, 0.5));
  player.start(act(), null); // again, over a landscape that is there
  assert.deepEqual(player.next(0.5)!.staged, still); player.drawn(0);
  assert.deepEqual(player.next(0.5)!.staged, stagedAt(EXIT.quick, 0.5));
});
test('it ends by itself, once', () => {
  const { page, player, ends } = under();
  assert.ok(player.on && 'act' in page.body.dataset);
  let pictures = 0;
  while (player.next(0.1)) if (++pictures > 60) assert.fail('it never ends');
  assert.ok(pictures === 47 || pictures === 48, `${pictures}`); // 4.8 s
  assert.deepEqual([player.next(0.1), ends.count, player.back(), player.on, 'act' in page.body.dataset], [null, 1, false, false, false]);
});
test('at 5 km/h she waits for herself, then the tube takes her', () => {
  const { player, ends } = under({ cues: JOIN.quick, pull: PULL.quick }), end = JOIN.quick.at(-1)!.at;
  let real = -9, taken = -1 / 60, before = 0, waited = false, lit = false, last = 0;
  for (let i = 1; i < 1200; i++) {
    real = -9 + 5 / 3.6 * i / 60;
    const picture = player.next(1 / 60, real);
    if (!picture) break;
    const { place, view, posture, wave } = picture.staged; taken += real >= 0 && i / 60 > end ? 1 / 60 : 0;
    if (real < 0 && i / 60 > end) { waited = true; assert.deepEqual([place[2], posture.name, wave], [0, 'taken', null]); } // no light hangs there meanwhile
    if (taken > 0 && !lit) { lit = true; assert.ok(wave !== null && wave < 0, `the light starts at ${wave}`); }
    if (place[2] > 0 && i / 60 > end) assert.deepEqual([place[0], place[1], posture.name, view], [0, 0, 'cruise', taken < PULL.quick * 0.35 ? BEHIND : WAY], `${taken}`);
    assert.ok(place[2] >= before || i / 60 < end, `she goes back at ${i / 60}`);
    before = place[2]; last = Math.abs(place[2] - real);
  }
  assert.ok(waited && lit && last < 0.05, `${last} m from where she is`);
  assert.deepEqual([player.on, ends.count, player.back()], [false, 1, false]);
});
test('the tube squeezes her before it lets go, stretches her by a third as she shoots away, and gives her back as she was', () => {
  const { player } = under({ cues: JOIN.long, pull: PULL.long }), end = JOIN.long.at(-1)!.at, seen: [number, number][] = [], ahead: number[] = [];
  for (let i = 1; player.on; i++) { const picture = player.next(1 / 60, 50); if (picture) { seen.push([i / 60, picture.staged.long]); if (i / 60 > end && i / 60 < end + 0.19) ahead.push(picture.staged.place[2]); } }
  const at = (t: number) => seen.reduce((a, b) => (Math.abs(b[0] - t) < Math.abs(a[0] - t) ? b : a))[1];
  assert.ok(JOIN.quick.at(-1)!.wave! + 42 * PULL.quick > 67.5, 'the light has left the tube');
  assert.ok(seen.every(([t, long]) => t > end + 1e-6 || long === 1), 'before');
  const most = seen.reduce((a, b) => (b[1] > a[1] ? b : a)), least = seen.reduce((a, b) => (b[1] < a[1] ? b : a));
  assert.ok(Math.abs(least[1] - 0.85) < 0.01 && least[0] < end + 0.23 && ahead.every(z => z === 0), `${least}, ${ahead}`); // she gathers, and has not moved
  assert.ok(Math.abs(most[1] - 1.35) < 0.01 && most[0] < end + PULL.long * 0.4 && most[0] > least[0], `${most}`);
  assert.ok(Math.abs(at(end) - 1) < 0.03 && Math.abs(at(end + PULL.long) - 1) < 0.02);
});
test('too far for the tube: over 300 m at the moment it takes her, it cuts', () => {
  const { player, ends } = under({ cues: JOIN.quick, pull: PULL.quick }), end = JOIN.quick.at(-1)!.at;
  for (let i = 1; i / 10 < end - 0.01; i++) assert.ok(player.next(0.1, 301));
  assert.ok(player.next(0.1, 301)); // the veil goes up
  assert.ok(player.next(0.24, 301)); assert.equal(ends.count, 0);
  assert.equal(player.next(0.01, 301), null);
  assert.deepEqual([ends.count, player.veil.style.opacity, player.back(), player.back()], [1, '1', true, false]);
});
test('stills are cut one from the other, and from what follows', () => {
  const { player } = under({ cues: EXIT.calm, stills: true }), cuts: number[] = [];
  for (let i = 1; player.on; i++) if (player.next(0.1)?.cut) cuts.push(i);
  assert.deepEqual([cuts.length, player.back()], [1, true]); // from inside the tube to outside
});
test('stopped, it leaves at once, without a word', () => {
  const { page, player, ends } = under();
  player.stop();
  assert.deepEqual([player.next(0.1), ends.count, 'act' in page.body.dataset, player.back()], [null, 0, false, true]);
});

const press = (page: EventTarget, key: string) => page.dispatchEvent(Object.assign(new Event('keydown'), { key }));
const buttonOf = (player: Player) => player.box.querySelector('button')!, wordsOf = (player: Player) => player.box.querySelector('p')!;
test('a touch, Escape or the button skips: the veil goes up, then the act is over, at the same place', () => {
  const ways: ((player: Player, page: EventTarget) => void)[] = [player => player.box.click(), (_, page) => press(page, 'Escape'), player => buttonOf(player).click()];
  for (const way of ways) {
    const { page, player, ends } = under(), veil = () => Number(player.veil.style.opacity);
    for (let i = 0; i < 20; i++) player.next(0.1);
    way(player, page);
    assert.ok(player.next(VEIL / 2)); assert.ok(Math.abs(veil() - 0.5) < 1e-9, `${veil()}`);
    way(player, page); // a second one does nothing
    assert.equal(player.next(VEIL / 2), null);
    assert.deepEqual([veil(), ends.count, player.back(), player.back(), player.on, 'act' in page.body.dataset], [1, 1, true, false, false, false]);
    way(player, page); assert.equal(player.next(VEIL), null);
    assert.deepEqual([veil(), ends.count, player.back()], [0, 1, false]);
  }
});
test('it goes on from the picture before when it is told not to cut', () => {
  fakePage();
  const player = createPlayer(fr);
  player.start(act({ cuts: false }), null); assert.equal(player.next(0.1)!.cut, false);
  player.start(act(), null); assert.equal(player.next(0.1)!.cut, true);
});
test('Escape is for a dialog that is open, or for a field that is written in, before it is for the act; and one that is held down skips nothing', () => {
  const skipped = (prepare: (page: ReturnType<typeof fakePage>['page'], event: Event) => void) => {
    const { page, player } = under(), event = Object.assign(new Event('keydown'), { key: 'Escape' });
    player.next(1); prepare(page, event); page.dispatchEvent(event); player.next(VEIL);
    return !player.on;
  };
  assert.deepEqual([
    skipped(() => {}),
    skipped(page => { page.body.appendChild(page.createElement('dialog')).open = true; }),
    skipped((_, event) => { Object.defineProperty(event, 'target', { value: { closest: (asked: string) => asked.includes('input') } }); }),
    skipped((_, event) => { Object.assign(event, { repeat: true }); }),
  ], [true, false, false, false]);
});
test('skipped at its very end, it still waits for the veil', () => {
  const { player, ends } = under(), end = EXIT.quick.at(-1)!.at;
  while (player.at < end - 0.1) player.next(0.05);
  player.skip();
  assert.ok(player.next(0.2)); assert.equal(ends.count, 0);
  assert.equal(player.next(0.05), null); assert.deepEqual([ends.count, player.back()], [1, true]);
});
test('the end of a double touch does not skip', () => {
  const { player } = under();
  player.next(0.5); player.box.click(); buttonOf(player).click(); player.next(0.25);
  assert.ok(player.on && player.veil.style.opacity === '0');
  player.next(0.05); player.box.click(); player.next(0.25);
  assert.equal(player.on, false);
});
test('a page that slept ends the act', () => {
  const { player, ends } = under();
  player.next(0.1);
  assert.equal(player.next(1.2), null);
  assert.deepEqual([ends.count, player.back(), player.veil.style.opacity], [1, true, '0']);
});
test('stills: a picture holds, the veil goes from one place to the next, and none of it glides', () => {
  const { player } = under({ cues: EXIT.calm, stills: true }), seen: { at: number; place: string; cut: boolean; veil: number }[] = [];
  for (let i = 1; i < 200; i++) {
    const picture = player.next(1 / 60);
    if (!picture) break;
    seen.push({ at: i / 60, place: String(picture.staged.place), cut: picture.cut, veil: Number(player.veil.style.opacity) });
  }
  const veil = (at: number) => seen.find(p => p.at > at - 1e-6)!.veil;
  assert.equal(new Set(seen.map(({ place }) => place)).size, 2);
  assert.deepEqual(seen.filter(({ cut }) => cut).map(({ at }) => at.toFixed(2)), ['1.20']); // `under` had the first one
  assert.ok(veil(1.2) > 0.99 && veil(0.6) === 0 && veil(1.1) > 0 && veil(1.3) > 0 && veil(1.8) === 0, `${veil(1.2)}`); // two cues share the first place
  assert.deepEqual([Number(player.veil.style.opacity) > 0.99, player.back()], [true, true]);
});
test('each beat is said once', () => {
  const { player } = under({ cues: EXIT.long }), words = wordsOf(player), said = [words.textContent];
  Object.defineProperty(words, 'textContent', { set: (text: string) => { said.push(text); }, get: () => said.at(-1) });
  while (player.next(0.1));
  assert.deepEqual(said, ['Elle s’arrête dans le tube.', 'Elle pousse. La plaque dit\u00a0: tirez.', 'Elle ouvre la porte.', 'Elle est dehors, sous Traboule-Miel.']);
});
test('skipped, or after a sleep, it still says where she is', () => {
  for (const leave of [(player: Player) => { player.skip(); while (player.next(0.1)); }, (player: Player) => { player.next(1.2); }]) {
    const { player } = under({ cues: EXIT.long });
    player.next(0.8); leave(player);
    assert.deepEqual([player.on, wordsOf(player).textContent], [false, 'Elle est dehors, sous Traboule-Miel.']);
  }
});
test('at night the veil is dark', () => {
  const { player } = under({ dark: true }); assert.equal(player.veil.className, 'dark');
  player.start(act(), null); assert.equal(player.veil.className, '');
});
test('the last words are said too, and are still there once the act is over', () => {
  const { player } = under({ cues: JOIN.calm, stills: true });
  while (player.next(0.1));
  assert.deepEqual([wordsOf(player).textContent, player.box.hidden, buttonOf(player).hidden], ['Elle est repartie.', false, true]);
});
test('without a name it says so', () => {
  fakePage();
  const player = createPlayer(fr);
  player.start(act(), null); player.next(0); player.drawn(0);
  while (player.next(0.1));
  assert.equal(wordsOf(player).textContent, 'Elle est dehors.');
});
test('the button has the focus while it plays', () => {
  const { page, player } = under();
  assert.ok(page.activeElement); assert.equal(page.activeElement, buttonOf(player) as unknown);
});
test('its words are in both languages', () => {
  const keys = (texts: object) => Object.keys(texts).filter(key => key.startsWith('act.')).sort(), { lyon } = known as unknown as Sites, ridden = [...Object.keys(EXIT).map(version => exitOf(version as ExitVersion, lyon, 'clearing')), ...Object.keys(JOIN).map(version => joinOf(version as Version, lyon))];
  const used = [...Object.values(EXIT), ...Object.values(JOIN), ...ridden].flat().flatMap(({ say }) => say ?? []);
  assert.deepEqual(keys(en), keys(fr)); assert.deepEqual([...new Set([...used, 'act.skip', 'act.exit.camp', 'act.exit.tower'])].sort(), keys(fr));
});
