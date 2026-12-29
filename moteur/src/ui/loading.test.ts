import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test, { mock } from 'node:test';
import en from '../../../traductions/en.json' with { type: 'json' };
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { fakePage } from './dom.fake.ts';
import { CELLS, createLoading, turning, type Step } from './loading.ts';

const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8'), css = readFileSync(new URL('../loading.css', import.meta.url), 'utf8');
const STEPS = Object.keys(CELLS) as Step[];
function open({ calm = false, opacity = '1' } = {}) {
  const { page } = fakePage(), box = page.body.appendChild(page.createElement('div'));
  for (const tag of ['p', 'div', 'div', 'div']) box.append(page.createElement(tag));
  Object.assign(globalThis, { getComputedStyle: () => ({ opacity }) });
  const [, comb, said] = box.children as (typeof box)[];
  return { page, box, comb, said, loading: createLoading(fr, box as unknown as HTMLElement, calm) };
}
test.beforeEach(() => mock.timers.enable({ apis: ['setTimeout', 'setInterval'] }));
test.afterEach(() => mock.timers.reset());

test('each thing that arrives fills its cells: never back, and nineteen in the end, as in the page and its style', () => {
  assert.equal(Object.values(CELLS).reduce((a, b) => a + b), 19);
  assert.equal(html.match(/class="cell"/g)?.length, 19);
  for (let i = 1; i <= 19; i++) assert.ok(css.includes(`#loading[data-done="${i}"] .cell:nth-of-type(-n+${i})`), String(i));
  for (const order of [STEPS, [...STEPS].reverse()]) {
    const { box, comb, loading } = open();
    let before = 0;
    for (const step of order) for (const part of step === 'far' ? Array.from({ length: 179 }, (_, i) => (i + 1) / 179) : [1]) {
      loading.arrived(step, part);
      const done = Number(box.dataset.done);
      assert.ok(done >= before && done <= before + 1, `${step}: ${before} then ${done}`);
      assert.equal(comb.attributes['aria-valuenow'], String(Math.round(done / 19 * 100)));
      before = done;
    }
    assert.equal(before, 19);
  }
});
test('a scene that opens again after a failure keeps what was filled', () => {
  const { box, loading } = open();
  loading.arrived('far', 0.5); assert.equal(box.dataset.done, '4');
  loading.arrived('far', 0.1); assert.equal(box.dataset.done, '4'); // it starts to count again
  loading.arrived('far', 0.75); assert.equal(box.dataset.done, '6');
});
test('the words: twenty in both languages, each once before any comes back', () => {
  const words = Object.keys(fr).filter(key => key.startsWith('loading.word.'));
  assert.equal(words.length, 20);
  assert.deepEqual(Object.keys(en).filter(key => key.startsWith('loading.word.')), words);
  const turn = turning(words), told = Array.from({ length: 200 }, () => turn.next().value);
  for (let i = 0; i < 200; i += 20) assert.equal(new Set(told.slice(i, i + 20)).size, 20);
  for (let i = 1; i < 200; i++) assert.notEqual(told[i], told[i - 1]);
  const { said, loading } = open(), first = said.textContent;
  mock.timers.tick(1800); assert.notEqual(said.textContent, first);
  assert.equal(said.all('p')[0].attributes['aria-hidden'], 'true'); // a screen reader has the comb
  loading.finish(); const last = said.textContent; mock.timers.tick(300); assert.equal(said.textContent, last);
});
test('less motion: one sentence and the share, and nothing turns', () => {
  const { box, said, loading } = open({ calm: true });
  assert.equal(said.textContent, 'Le décor se charge…');
  loading.arrived('words'); assert.equal(said.textContent, 'Le décor se charge…5\u00a0%');
  mock.timers.tick(10_000); assert.match(said.textContent, /^Le décor/);
  loading.finish(); assert.deepEqual([box.dataset.done, box.hidden], ['19', true]); // no fade
});
test('it leaves within 0.4 s, and at once when nobody has seen it yet', () => {
  const seen = open(); seen.loading.finish();
  assert.deepEqual([seen.box.dataset.done, seen.box.dataset.state, seen.box.hidden], ['19', 'done', false]);
  mock.timers.tick(400); assert.equal(seen.box.hidden, true);
  const quick = open({ opacity: '0' }); quick.loading.finish(); assert.equal(quick.box.hidden, true);
});
test('a failure says so with a button, over an open sheet too, and stays', () => {
  const { page, box, said, loading } = open(), sheet = page.body.appendChild(page.createElement('dialog'));
  loading.finish(); sheet.showModal(); loading.fail(); mock.timers.tick(5000); // the way out of the first opening does not take it away
  assert.deepEqual([box.hidden, box.dataset.state, box.dataset.done, sheet.open], [false, 'failed', '0', false]);
  assert.match(said.all('div')[0].textContent, /^Panne de miel\..*recharge la page/);
  assert.deepEqual([said.all('div')[0].attributes.role, said.all('button')[0].textContent], ['alert', 'Recharger']);
});
test('nothing came for 20 s: a way out shows, and the loading goes on', () => {
  const { box, loading } = open(), late = () => box.dataset.late !== undefined;
  mock.timers.tick(19_999); assert.equal(late(), false);
  loading.arrived('words'); mock.timers.tick(19_999); assert.equal(late(), false); // from the last thing that came
  mock.timers.tick(1); assert.equal(late(), true);
  loading.arrived('far', 0.01); assert.deepEqual([late(), box.dataset.done], [false, '1']); // no cell more, but it is not stuck
  mock.timers.tick(20_000); assert.equal(late(), true);
  loading.finish(); assert.deepEqual([box.dataset.state, box.dataset.done], ['done', '19']);
  for (const end of ['finish', 'fail', 'leave'] as const) { const { box, loading } = open(); loading[end](); mock.timers.tick(60_000); assert.equal(box.dataset.late, undefined, end); }
});
test('before any script: no word in the page, for the name is drawn, and a way out in both languages after 20 s', () => {
  const box = html.slice(html.indexOf('<div id="loading">'), html.indexOf('<canvas')), said = box.replace(/<[^>]*>/g, ' ').replace(/\{\{(fr|en) ([\w.]+)\}\}/g, (_, language, key) => { assert.ok(key in { fr, en }[language as 'fr'], key); return ''; });
  assert.equal(said.trim(), '');
  assert.ok(html.indexOf('id="loading"') < html.indexOf('<script'));
  assert.match(css, /animation: late 0s 20s forwards/);
  assert.doesNotMatch(box, /<a\b/); // a link here would open the page without the key that is after the #: the browser's own reload keeps it
  for (const [texts, words] of [[fr, /recharge la page/], [en, /reload the page/]] as const) assert.match(texts['loading.late'], words);
});
