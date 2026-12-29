import assert from 'node:assert/strict';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage, type FakeNode } from './dom.fake.ts';
import { createRadio } from './radio.ts';

test('nothing is asked of YouTube before a station is chosen, one plays at a time, and « Radio off » takes the player away', () => {
  fakePage();
  const box = createRadio(fr) as unknown as FakeNode, [dial] = box.all('select'), [playing] = box.all('span');
  const frames = () => (box.all('iframe') as (FakeNode & { src?: string; referrerPolicy?: string })[]);
  const choose = (station: string) => { dial.value = station; dial.onchange!(); return frames().map(({ src }) => /^https:\/\/www\.youtube-nocookie\.com\/embed\/([\w-]{11})\?/.exec(src!)?.[1]); };
  assert.deepEqual([frames().length, playing.hidden], [0, true]);
  assert.deepEqual(dial.all('option').map(option => option.textContent), ['Radio off', 'Lofi Girl radio', 'Lofi Girl Christmas radio', 'Synthwave radio', 'Cyberpunk radio']);
  assert.deepEqual([choose('lofi'), playing.hidden], [['rFZHOHl-L8A'], false]);
  assert.equal(frames()[0].referrerPolicy, 'strict-origin-when-cross-origin'); // without it: error 153
  assert.deepEqual(choose('cyberpunk'), ['mQahxfypquE']);
  assert.deepEqual([choose('off'), playing.hidden], [[], true]);
});

test('the player shows only while the browser waits for a touch on it, and hears no other window', () => {
  const { page } = fakePage(), box = createRadio(fr) as unknown as FakeNode, [dial] = box.all('select'), [playing] = box.all('span'), frame = {};
  dial.value = 'lofi'; dial.onchange!();
  const [player] = box.all('iframe'); Object.assign(player, { contentWindow: frame });
  const hear = (event: string, info: unknown = null, source: object = frame) => { page.dispatchEvent(Object.assign(new Event('message'), { source, data: JSON.stringify({ event, info }) })); return [player.className, playing.hidden]; };
  assert.deepEqual(hear('onAutoplayBlocked', null, {}), ['', false]);
  assert.deepEqual(hear('onAutoplayBlocked'), ['blocked', true]);
  assert.deepEqual(hear('onStateChange', 3), ['blocked', true]); // it loads
  assert.deepEqual(hear('onStateChange', 1), ['', false]);
});
