import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { createButtons } from './buttons.ts';
import { fakePage } from './dom.fake.ts';
import { createFreePanel } from './free.ts';

test('the logbook has its button in the tunnel view, the trunk in both, and neither where there is no server', () => {
  const { page } = fakePage(), called: string[] = [], { toggle } = createButtons(fr, () => { called.push('logbook'); }, () => { called.push('trunk'); });
  const both = ['Carnet', 'Sac à dos'].map(name => page.body.all('button').find(b => b.textContent === name)!), hidden = () => both.map(b => b.hidden);
  both.forEach(b => b.click());
  assert.deepEqual([called, hidden()], [['logbook', 'trunk'], [false, false]]);
  toggle(); assert.deepEqual(hidden(), [true, false]); // the landscape
  toggle(); assert.deepEqual(hidden(), [false, false]);
  const { page: demo } = fakePage();
  createButtons(fr);
  assert.doesNotMatch(demo.body.textContent, /Carnet|Sac/);
});
test('the row ends with the bag and the button of the view, in both views, and that button holds both its names', () => {
  const { page } = fakePage(), { toggle } = createButtons(fr, () => {}, () => {}, () => {}), nav = page.body.all('nav')[0];
  const row = () => nav.all('button').filter(b => !b.hidden).map(b => b.id);
  assert.deepEqual(row(), ['logbook', 'settings', 'trunk', 'vision']);
  toggle(); assert.deepEqual(row(), ['trunk', 'vision']);
  assert.deepEqual(nav.all('button').at(-1)!.all('span').map(name => name.textContent), ['Vision', 'Tableau de vol']);
});
test('the profile has its medallion on the card, with its name for a screen reader, and none in the demonstration', () => {
  const { page } = fakePage(); let opened = 0;
  const { toggle } = createButtons(fr, undefined, undefined, undefined, () => { opened++; }), button = page.body.all('button').find(b => b.id === 'profile')!;
  button.click(); assert.deepEqual([opened, button.ariaLabel, button.hidden], [1, 'Mon profil', false]);
  toggle(); assert.equal(button.hidden, true); // the landscape
  const { page: demo } = fakePage(); createButtons(fr);
  assert.ok(!demo.body.all('button').some(b => b.id === 'profile'));
});
test('the bag is drawn, and keeps its name where the row has no room for the word', () => {
  const { page } = fakePage(); createButtons(fr, () => {}, () => {});
  const bag = page.body.all('button').find(b => b.id === 'trunk')!;
  assert.match(bag.innerHTML, /^<svg [^>]*aria-hidden="true"/);
  assert.equal(bag.ariaLabel, 'Sac à dos');
});
test('the plateau has its button in the tunnel view, once the game says that it is open', () => {
  const { page } = fakePage(), called: string[] = [], { toggle, plateau } = createButtons(fr, () => {}, () => {}, () => { called.push('plateau'); });
  const button = page.body.all('button').find(b => b.id === 'plateau')!;
  assert.equal(button.hidden, true);
  plateau(true); assert.equal(button.hidden, false);
  button.click();
  assert.deepEqual(called, ['plateau']);
  toggle(); assert.equal(button.hidden, true); // the landscape
  toggle(); assert.equal(button.hidden, false);
  plateau(false); assert.equal(button.hidden, true);
});
test('the settings have their gear on the card and in the free flight, not over the landscape', () => {
  const { page } = fakePage(), { toggle } = createButtons(fr); createFreePanel(fr, () => {});
  const [card, free] = page.body.all('button').filter(b => b.ariaLabel === 'Paramètres'), opened = () => page.body.all('dialog').filter(d => d.open).length;
  assert.equal(card.hidden, false);
  card.click(); assert.equal(opened(), 1);
  toggle(); assert.equal(card.hidden, true); // the landscape
  assert.equal(free.hidden, false); // its own panel shows and hides it
  free.click(); assert.equal(opened(), 2);
  assert.doesNotMatch(page.body.all('nav')[0].textContent, /Mode|Texture|Poly/);
});
test('the settings of the card show the tube over the landscape at once, and the device remembers it', () => {
  const { page, storage } = fakePage(), open = () => {
    const buttons = createButtons(fr); page.body.all('button').filter(b => b.id === 'settings').at(-1)!.click();
    const box = page.body.all('dialog').at(-1)!.all('input').at(-1)!;
    return { buttons, box, set(on: boolean) { box.checked = on; box.onchange!(); } };
  };
  const { buttons, box, set } = open();
  buttons.toggle(); assert.deepEqual([box.checked, buttons.view], [false, 'vision']);
  set(true); assert.deepEqual([buttons.view, storage.getItem('hyperbzz.tube')], ['vision-tube', '1']);
  assert.equal(open().box.checked, true); // the next visit
  set(false); assert.deepEqual([buttons.view, storage.getItem('hyperbzz.tube')], ['vision', '0']);
  Object.defineProperty(globalThis, 'localStorage', { get() { throw new Error('refused'); }, configurable: true });
  const refused = open(); refused.buttons.toggle();
  refused.set(true); assert.equal(refused.buttons.view, 'vision-tube'); // as long as the page
});
test('there is no tube in the free flight, and its settings do not speak of it', () => {
  const { page } = fakePage(); createFreePanel(fr, () => {});
  page.body.all('button').find(b => b.ariaLabel === 'Paramètres')!.click();
  assert.equal(page.body.all('dialog')[0].all('input').length, 2);
});
test('in the free flight the gear comes right after the way home, before anything whose width changes', () => {
  const { page } = fakePage(); createFreePanel(fr, () => {});
  assert.deepEqual(page.body.all('button').slice(0, 2).map(b => b.ariaLabel ?? b.textContent), ['Rentrer', 'Paramètres']);
});
test('the map of France has its drawing on the card, named, and none in the demonstration', () => {
  const { page } = fakePage(); let opened = 0;
  const { toggle } = createButtons(fr, undefined, undefined, undefined, undefined, () => { opened++; }), button = page.body.all('button').find(b => b.id === 'country')!;
  button.click(); assert.deepEqual([opened, button.ariaLabel, button.hidden], [1, 'Carte de France', false]);
  toggle(); assert.equal(button.hidden, true); // the landscape
  const { page: demo } = fakePage(); createButtons(fr);
  assert.ok(!demo.body.all('button').some(b => b.id === 'country'));
});
test('before she is born, the row keeps the settings alone', () => {
  const { page } = fakePage(), none = () => {}; createButtons(fr, none, none, undefined, none, none);
  const rule = readFileSync(new URL('../style.css', import.meta.url), 'utf8').split('\n').find(line => line.startsWith('body:is([data-game=none], [data-game=birth]) :is(.band'))!;
  assert.deepEqual(page.body.all('nav')[0].all('button').map(({ id }) => id).filter(id => !rule.includes(`nav #${id}`)), ['settings']);
});
