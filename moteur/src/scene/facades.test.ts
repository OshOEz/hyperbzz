import assert from 'node:assert/strict';
import test from 'node:test';
import { COVER, WALL } from '../build/houses.ts';
import { createMaterials } from './materials.ts';
import { colourAt } from './shader.fake.ts';

const TOWN = 64, PAINT = [0.5, 0.45, 0.35], light = (c: number[]) => (c[0] + c[1] + c[2]) / 3;
for (const look of ['Poly', 'Texture']) {
  const { building } = createMaterials(look === 'Texture'), at = (made: number, uv: number[], paint = PAINT) => colourAt(building, { color: [...paint, made / 255], uv, normal: uv[1] <= -75 ? [0.3, 0.95, 0] : [1, 0, 0] });
  /** Of a wall of 5 openings and 4 storeys. */
  const wall = (made: number, along: number, up: number, paint?: number[]) => at(made, [64 * 5 + along, 64 * 4 + up], paint);
  test(`${look}: a wall of a town has a pane in each bay of each storey, none over the eave nor in the ground, and a bridge has none at all`, () => {
    const plain = wall(TOWN, 0.02, 1.5);
    for (let i = 0; i < 5; i++) for (const k of [1, 2, 3]) assert.ok(light(wall(TOWN, i + 0.46, k + 0.5)) < 0.75 * light(plain), `bay ${i}, storey ${k}: ${wall(TOWN, i + 0.46, k + 0.5)} on ${plain}`);
    for (const up of [-1.5, 4.5]) for (let i = 0; i < 5; i++) assert.ok(light(wall(TOWN, i + 0.46, up)) > 0.6 * light(plain), `${i} at ${up}: ${wall(TOWN, i + 0.46, up)}`);
    const bridge = at(255, [0, -1]); PAINT.forEach((v, k) => assert.ok(Math.abs(bridge[k] / v - 1) < 0.25, `${bridge}`));
  });
  test(`${look}: a shop opens the ground storey, and shutters stand beside the panes`, () => {
    assert.ok(light(wall(TOWN + 32, 2.2, 0.4)) < 0.6 * light(wall(TOWN, 2.2, 1.95)));
    assert.ok([0, 1, 2, 3, 4].some(i => light(wall(TOWN + 16, i + 0.72, 2.5)) < 0.8 * light(wall(TOWN, i + 0.72, 2.5))));
  });
  test(`${look}: half timbering shows over the ground storey, on that wall alone`, () => {
    const darkest = (made: number) => Math.min(...Array.from({ length: 200 }, (_, k) => light(wall(made, (k % 20) / 20 * 0.28, 1 + Math.floor(k / 20) / 10))));
    assert.ok(darkest(WALL.timber) < 0.75 * darkest(WALL.render), `${darkest(WALL.timber)} ${darkest(WALL.render)}`);
  });
}
test('Texture: each cover has its own pattern', () => {
  const { building } = createMaterials(true), seen = Object.values(COVER).map(cover => Array.from({ length: 60 }, (_, i) => colourAt(building, { color: [0.4, 0.35, 0.3, cover / 255], uv: [i * 0.17, -101 - i * 0.07], normal: [0.3, 0.95, 0] })[0].toFixed(3)).join());
  assert.equal(new Set(seen).size, seen.length);
});
