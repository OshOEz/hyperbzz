import assert from 'node:assert/strict';
import test from 'node:test';
import { IDLE, bindTouch, createIdle } from './touch.ts';
import { fakePage } from './ui/dom.fake.ts';

/** A canvas that hears what a finger does, and what came of it. */
function touched() {
  fakePage();
  const canvas = new EventTarget(), taps: number[][] = [], turns: number[][] = [], zooms: number[] = [], felt: boolean[] = [];
  const undo = bindTouch(canvas as HTMLCanvasElement, (x, y) => { taps.push([x, y]); return true; }, (dx, dy) => { turns.push([dx, dy]); }, by => { zooms.push(by); }, down => { felt.push(down); });
  const finger = (type: string, clientX: number, clientY: number, more = {}) => canvas.dispatchEvent(Object.assign(new Event(`pointer${type}`), { clientX, clientY, isPrimary: true, button: 0, pointerId: 1, ...more }));
  return { canvas, finger, taps, turns, zooms, felt, undo };
}

test('a finger that slides over the picture turns the view, and shakes no tree', () => {
  const { finger, taps, turns, undo } = touched();
  finger('down', 200, 400); finger('move', 230, 400); finger('move', 240, 380); finger('move', 200, 400); finger('up', 200, 400);
  assert.deepEqual([turns, taps], [[[30, 0], [10, -20], [-40, 20]], []]); // back where it landed, it is still no tap
  finger('move', 300, 400); // a mouse that only goes by
  undo(); finger('down', 200, 400); finger('move', 300, 400);
  assert.equal(turns.length, 3);
});
test('a tap that trembles is a tap, and nothing else', () => {
  const { finger, taps, turns } = touched();
  finger('down', 200, 400); finger('move', 204, 403); finger('up', 204, 403);
  assert.deepEqual([turns, taps], [[], [[204, 403]]]);
});
test('only the first finger turns the view, and only until the phone takes it away', () => {
  const { finger, turns } = touched();
  finger('down', 200, 400); finger('move', 260, 400, { isPrimary: false, pointerId: 2 }); finger('cancel', 200, 400); finger('move', 300, 400);
  finger('down', 200, 400, { button: 2 }); finger('move', 300, 400);
  assert.deepEqual(turns, []);
});
test('two fingers zoom by how far apart they are, and turn nothing, nor does the one that stays', () => {
  const { finger, taps, turns, zooms } = touched(), second = { isPrimary: false, pointerId: 2 };
  finger('down', 200, 400); finger('move', 230, 400); // one finger turns
  finger('down', 330, 400, second);
  finger('move', 430, 400, second); finger('move', 180, 400); // 100 px, then 200, then 250
  assert.deepEqual(zooms, [0.5, 0.8]);
  finger('up', 430, 400, second); finger('move', 300, 500); finger('up', 300, 500);
  assert.deepEqual([turns, taps], [[[30, 0]], []]);
  finger('down', 200, 400); finger('move', 200, 440); assert.equal(turns.length, 2); // a new gesture turns again
});
test('a second finger that lands on the picture zooms nothing when the first is elsewhere, on the small map for one', () => {
  const { finger, taps, turns, zooms } = touched(), second = { isPrimary: false, pointerId: 2 };
  finger('down', 200, 60, second); finger('move', 300, 60, second); finger('move', 380, 60, second); finger('up', 380, 60, second);
  assert.deepEqual([zooms, turns, taps], [[], [], []]);
  finger('down', 200, 400); finger('move', 240, 400); assert.deepEqual([zooms.length, turns.length], [0, 1]); // nothing is left of it for the next finger
});
test('two quick fingers shake no tree, and a third one changes nothing', () => {
  const { finger, taps, zooms } = touched(), second = { isPrimary: false, pointerId: 2 }, third = { isPrimary: false, pointerId: 3 };
  finger('down', 200, 400); finger('down', 300, 400, second); finger('down', 300, 700, third); finger('move', 300, 800, third);
  finger('up', 300, 400, second); finger('up', 200, 400); finger('up', 300, 800, third);
  assert.deepEqual([taps, zooms], [[], []]);
});
test('a wheel zooms, away from her when it comes towards the player, and the page behind keeps its size', () => {
  const { canvas, zooms, undo } = touched(), wheel = (more: object) => { const event = Object.assign(new Event('wheel', { cancelable: true }), { deltaY: 0, deltaMode: 0, ctrlKey: false, ...more }); canvas.dispatchEvent(event); return event.defaultPrevented; };
  assert.equal(wheel({ deltaY: 100 }), true); wheel({ deltaY: -100 }); wheel({ deltaY: 3, deltaMode: 1 }); wheel({ deltaY: 10, ctrlKey: true }); // a notch, back, a notch in lines, a pinch on a touchpad
  assert.ok(zooms[0] > 1.05 && zooms[0] < 1.3 && Math.abs(zooms[0] * zooms[1] - 1) < 1e-9 && zooms[2] > 1.05 && zooms[2] < 1.3 && Math.abs(zooms[3] - zooms[0]) < 1e-9, `${zooms}`);
  undo(); wheel({ deltaY: 100 }); assert.equal(zooms.length, 4);
});
test('the keys + and - zoom, but not in a field, nor with Ctrl, which is the browser’s', () => {
  const { zooms, undo } = touched(), key = (name: string, more = {}) => document.dispatchEvent(Object.assign(new Event('keydown'), { key: name, ctrlKey: false, metaKey: false, altKey: false, ...more }));
  key('+'); key('-'); key('a'); key('+', { ctrlKey: true });
  assert.ok(zooms.length === 2 && zooms[0] < 1 && Math.abs(zooms[0] * zooms[1] - 1) < 1e-9, `${zooms}`);
  key('='); key('=', { ctrlKey: true }); assert.deepEqual(zooms.slice(2), [zooms[0]]); // the + of a keyboard that wants a capital for it
  undo(); key('+'); assert.equal(zooms.length, 3);
});
test('every gesture is felt, and a finger is down until the last one leaves', () => {
  const { canvas, finger, felt } = touched(), second = { isPrimary: false, pointerId: 2 };
  finger('move', 300, 400); // a mouse that only goes by
  finger('down', 200, 400); finger('down', 300, 400, second); finger('up', 300, 400, second); finger('cancel', 200, 400);
  canvas.dispatchEvent(Object.assign(new Event('wheel'), { deltaY: 100, deltaMode: 0, ctrlKey: false }));
  assert.deepEqual(felt, [true, true, true, false, false]);
});
test('the gauge of the way back fills while nobody touches the view, waits under a sheet, and starts again at each gesture', () => {
  const idle = createIdle(), wait = (seconds: number, seen = {}) => { let gauge = 0; for (let i = 0; i < seconds * 10; i++) gauge = idle(0.1, { turned: true, touched: false, paused: false, ...seen }); return gauge; };
  const near = (gauge: number, wanted: number) => assert.ok(Math.abs(gauge - wanted) < 1e-6, `${gauge}, not ${wanted}`);
  near(wait(IDLE / 2), 0.5);
  near(wait(60, { paused: true }), 0.5);
  near(idle(3600, { turned: true, touched: false, paused: false }), 0.5); // the page was hidden
  near(wait(0.1, { touched: true }), 0);
  near(wait(IDLE * 0.9), 0.9); near(wait(IDLE * 0.2), 1);
  near(wait(60, { turned: false }), 0);
});
