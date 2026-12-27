import assert from 'node:assert/strict';
import test from 'node:test';
import { fakePage, type FakeNode } from '../ui/dom.fake.ts';
import fr from '../../../traductions/fr.json' with { type: 'json' };
import { cluster, createAtlas, fit, held, lettering, zoomed, type Box, type Point } from './atlas.ts';

const SIZE = { width: 1000, height: 600 }, NONE = { top: 0, right: 0, bottom: 0, left: 0 };
const at = ({ k, x, y }: { k: number; x: number; y: number }, [a, b]: Point): Point => [a * k + x, b * k + y];

test('to fit is to see it all, in the middle of what the card leaves free', () => {
  const box: Box = [100, 200, 200, 240], view = fit(box, SIZE, { ...NONE, right: 400 }, 60);
  assert.equal(view.k, 6); // 600 px for 100 km
  assert.deepEqual([at(view, [100, 200]), at(view, [200, 240])], [[0, 180], [600, 420]]);
  assert.deepEqual(at(fit([5, 5, 5, 5], SIZE, NONE, 60), [5, 5]), [500, 300]); // a single point: the closest there is
});
test('what is under the finger stays under it, up to the bounds', () => {
  const from = { k: 2, x: 30, y: -40 }, under: Point = [(700 - 30) / 2, (100 + 40) / 2];
  assert.deepEqual(at(zoomed(from, 3, [700, 100], 1, 60), under), [700, 100]);
  assert.equal(zoomed(from, 100, [0, 0], 1, 60).k, 60);
  assert.equal(zoomed(from, 0.001, [0, 0], 1, 60).k, 1);
});
test('the middle of the screen never leaves the country', () => {
  const country: Box = [0, 0, 100, 100];
  for (const x of [-1e5, 0, 1e5]) { const view = held({ k: 10, x, y: 5 }, country, SIZE), middle = (SIZE.width / 2 - view.x) / 10; assert.ok(middle >= 0 && middle <= 100); }
});
test('points that would cover each other make one group; to come nearer parts them, and to move does not', () => {
  const points: Point[] = [[0, 0], [1, 0], [10, 0], [10, 0], [400, 3]], sizes = (k: number) => cluster(points, k, 30).map(group => group.length).sort();
  assert.deepEqual(sizes(1), [1, 4]);
  assert.deepEqual(sizes(10), [1, 2, 2]);
  assert.deepEqual(sizes(40), [1, 1, 1, 2]); // the two at the same place are never parted
  assert.deepEqual(cluster(points, 1, 30).flat().sort(), [0, 1, 2, 3, 4]); // every one is somewhere, once
  assert.deepEqual(cluster([], 1, 30), []);
});
test('no two groups are closer than the reach, however many bees', () => {
  const points = Array.from({ length: 2000 }, (_, i): Point => [(i * 7919) % 300, (i * 104729) % 200]), groups = cluster(points, 2, 30).map(([first]) => points[first]);
  groups.forEach((a, i) => groups.slice(i + 1).forEach(b => assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) * 2 >= 30)));
});
test('a name goes where there is room, by its own dot, or nowhere', () => {
  const names = lettering({ width: 200, height: 100 }, [[110, 30, 200, 70]]);
  assert.ok(names.town('Lyon', [100, 50], 3, 14)); // its right is taken: it goes to the left
  assert.ok(names.names[0].box[2] < 100);
  assert.ok(!names.town('Valence', [102, 52], 3, 14)); // it would be read as the other one
  assert.ok(!names.town('A name far too long for the map', [100, 90], 3, 14));
});
test('no name is written over a line', () => {
  const size = { width: 200, height: 100 }, plain = lettering(size), lined = lettering(size);
  lined.along([[60, 50], [190, 50]]);
  plain.town('Lyon', [100, 50], 3, 14); assert.ok(lined.town('Lyon', [100, 50], 3, 14)); // its dot may be on the line
  assert.ok(plain.names[0].box[1] < 50 && plain.names[0].box[3] > 50);
  assert.ok(lined.names[0].box[3] <= 48 || lined.names[0].box[1] >= 52);
});
test('the buttons move the map, and a touch says where', () => {
  fakePage();
  let seen = { k: 0, x: 0, y: 0 }; const taps: Point[] = [];
  const atlas = createAtlas(fr, 'x', [[[0, 42], [5, 50], [8, 45], [0, 42]]], { draw: ({ view }) => { seen = view; }, tap: point => taps.push(point) }), stage = atlas.stage as unknown as FakeNode;
  const press = (name: string) => stage.all('button').find(one => one.ariaLabel === name || one.textContent === name)!.click(), home = { ...seen };
  assert.ok(home.k > 0);
  press(fr['admin.zoomIn']); assert.ok(seen.k > home.k * 1.5);
  press(fr['admin.france']); assert.deepEqual(seen, home);
  press(fr['admin.zoomOut']); assert.deepEqual(seen, home); // no further than France
  const map = stage.all('svg')[0], pointer = (type: string, clientX: number, clientY: number, pointerId = 1) => map.dispatchEvent(Object.assign(new Event(type), { clientX, clientY, pointerId }));
  pointer('pointerdown', 50, 60); pointer('pointerup', 51, 60);
  assert.deepEqual(taps, [[51, 60]]);
  press(fr['admin.zoomIn']); const before = { ...seen };
  pointer('pointerdown', 50, 60); pointer('pointermove', 70, 60); pointer('pointerup', 70, 60);
  assert.deepEqual([taps.length, Math.round(seen.x - before.x)], [1, 20]); // it was a move, not a touch
  pointer('pointerdown', 100, 100); pointer('pointerdown', 200, 100, 2); pointer('pointermove', 300, 100, 2);
  assert.ok(Math.abs(seen.k / before.k - 2) < 0.01); // two fingers, twice as far from each other
});
test('on a phone one finger scrolls the page as long as the map is as it opened, moves it once enlarged, and two fingers always enlarge it', () => {
  fakePage();
  let seen = { k: 0, x: 0, y: 0 }, moves = 0;
  const taps: Point[] = [], atlas = createAtlas(fr, 'x', [[[0, 42], [5, 50], [8, 45], [0, 42]]], { draw: ({ view }) => { seen = view; }, tap: point => taps.push(point), moved: () => { moves++; } }), stage = atlas.stage as unknown as FakeNode, map = stage.all('svg')[0];
  const pointer = (type: string, clientX: number, clientY: number, pointerId = 1, pointerType = 'touch') => map.dispatchEvent(Object.assign(new Event(type), { clientX, clientY, pointerId, pointerType }));
  const drag = (pointerType: string) => { const before = seen.y; pointer('pointerdown', 50, 60, 1, pointerType); pointer('pointermove', 50, 90, 1, pointerType); pointer('pointerup', 50, 90, 1, pointerType); return Math.round(seen.y - before); };
  const middle: Point = [seen.x, seen.y].map((v, i) => ((i ? 300 : 195) - v) / seen.k) as Point;
  atlas.start([middle[0] - 50, middle[1] - 50, middle[0] + 50, middle[1] + 50]);
  const opening = seen.k;
  assert.deepEqual([map.style.touchAction, drag('touch'), moves, taps.length], ['pan-y', 0, 0, 0]); // the page scrolled: neither a move nor a touch of a bee
  assert.equal(drag('mouse'), 30); // a mouse has a wheel for the page
  pointer('pointerdown', 100, 100); pointer('pointerdown', 200, 100, 2); pointer('pointermove', 300, 100, 2); pointer('pointerup', 100, 100); pointer('pointerup', 300, 100, 2);
  assert.ok(seen.k > opening * 1.9);
  assert.deepEqual([map.style.touchAction, drag('touch')], ['none', 30]);
});
