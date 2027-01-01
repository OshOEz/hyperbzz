import assert from 'node:assert/strict';
import test from 'node:test';
import { leafyShapes } from './leafy.ts';
import { FULL } from './shapes.ts';
import { treeShapes } from './trees.ts';

test('a tree of Texture weighs no more triangles than that of Poly, which the budget counts, near and far, and is as high', () => {
  const poly = treeShapes();
  for (const [name, shapes] of Object.entries(leafyShapes())) shapes.forEach((shape, k) => {
    const size = (of: typeof shape) => of.getAttribute('position').count / 3, before = poly[name as keyof typeof poly][k]!;
    assert.ok(size(shape) <= size(before), `${name} ${k}: ${size(shape)} triangles, ${size(before)} in Poly`);
    shape.computeBoundingBox(); assert.ok(Math.abs(shape.boundingBox!.max.y - 1) < 0.03, `${name} ${k}: ${shape.boundingBox!.max.y}`);
  });
});
test('every corner of it says how it is lit: a card and its core by the crown, wood by its own side; every shape has the same attributes, for one pipeline', () => {
  for (const [name, shapes] of Object.entries(leafyShapes())) for (const shape of shapes) {
    assert.deepEqual(Object.keys(shape.attributes).sort(), ['color', 'crown', 'position', 'uv'], name);
    if (name === 'shade') continue;
    const [crown, color, uv] = ['crown', 'color', 'uv'].map(what => shape.getAttribute(what)); let cards = 0;
    for (let i = 0; i < crown.count; i++) {
      const out = Math.hypot(crown.getX(i), crown.getY(i), crown.getZ(i)), green = color.getY(i) > color.getX(i);
      assert.ok(green ? Math.abs(out - 1) < 1e-3 : out === 0, `${name}: ${out}`);
      if (uv.getX(i) > 2 * FULL) { cards++; assert.ok(green, name); }
    }
    assert.ok(cards > 0.4 * crown.count, `${name}: ${cards} of ${crown.count}`);
  }
});
