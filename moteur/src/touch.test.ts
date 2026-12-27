import assert from 'node:assert/strict';
import test from 'node:test';
import { bindTouch } from './touch.ts';

/** A canvas that hears what a finger does, and what came of it. */
function touched() {
  const canvas = new EventTarget(), taps: number[][] = [], turns: number[][] = [];
  const undo = bindTouch(canvas as HTMLCanvasElement, (x, y) => { taps.push([x, y]); return true; }, (dx, dy) => { turns.push([dx, dy]); });
  const finger = (type: string, clientX: number, clientY: number, more = {}) => canvas.dispatchEvent(Object.assign(new Event(`pointer${type}`), { clientX, clientY, isPrimary: true, button: 0, pointerId: 1, ...more }));
  return { finger, taps, turns, undo };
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
