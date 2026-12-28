import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage } from '../ui/dom.fake.ts';
import { WAY, stagedAt } from './act.ts';
import { EXIT } from './exit.ts';
import { JOIN, PULL } from './join.ts';
import { createPlayer, type Act } from './play.ts';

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
  let real = -9, before = 0, waited = false, last = 0;
  for (let i = 1; i < 1200; i++) {
    real = -9 + 5 / 3.6 * i / 60;
    const picture = player.next(1 / 60, real);
    if (!picture) break;
    const { place, view, posture } = picture.staged;
    if (real < 0 && i / 60 > end) { waited = true; assert.deepEqual([place[2], posture.name], [0, 'taken']); }
    if (place[2] > 0 && i / 60 > end) assert.deepEqual([place[0], place[1], posture.name, view], [0, 0, 'cruise', WAY]);
    assert.ok(place[2] >= before || i / 60 < end, `she goes back at ${i / 60}`);
    before = place[2]; last = Math.abs(place[2] - real);
  }
  assert.ok(waited && last < 0.05, `${last} m from where she is`);
  assert.deepEqual([player.on, ends.count, player.back()], [false, 1, false]);
});
test('too far for the tube: over 300 m at the moment it takes her, it cuts', () => {
  const { player, ends } = under({ cues: JOIN.quick, pull: PULL.quick }), end = JOIN.quick.at(-1)!.at;
  for (let i = 1; i / 10 < end - 0.01; i++) assert.ok(player.next(0.1, 301));
  assert.equal(player.next(0.1, 301), null);
  assert.deepEqual([ends.count, player.back(), player.back()], [1, true, false]);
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
