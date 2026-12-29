import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { decodeTile, type Tile } from '../../../commun/tile.ts';
import { Ground, SIDE, mulberry32 } from './ground.ts';
import { buildTile, buildTop } from './index.ts';
import { groundOf } from './land.ts';
import { joinTops } from './top.ts';

const tileOf = (key: string): Tile => decodeTile(JSON.parse(readFileSync(new URL(`../../../referentiel/carreaux/${key}.json`, import.meta.url), 'utf8')));
const village = tileOf('939_6308'), east = tileOf('940_6308');
const top = joinTops(939_000, 6_308_000, 2000, 1000, [village, east].map(buildTop));

test('nothing that is drawn stands above the tops: walls, roofs, trees, not even across the edge of a tile', () => {
  let roofs = 0, trees = 0, beyond = 0;
  for (const tile of [village, east]) {
    const { x: x0, y: y0 } = tile.ground, { instances } = buildTile(tile, 0), { meshes } = buildTile({ ...tile, roads: [] }, 0); // a bridge is not in the tops, nor the plainer buildings that she never comes near
    const under = (x: number, z: number, y: number, what: string) => {
      if (x0 + x < top.x || x0 + x > top.x + 2000 || z < -SIDE || z > 0) return;
      if (x < 0 || x > SIDE) beyond++;
      const over = top.height(x0 + x, y0 - z);
      assert.ok(over > y - 0.2, `${what} at ${x} ${z}: ${y} m, and the top is at ${over} m`); // a ridge can run between two readings
    };
    for (const { position: p } of meshes.filter(m => m.layer === 'building' && m.from === 0)) for (let i = 0; i < p.length; i += 3) { under(p[i], p[i + 2], p[i + 1], 'a wall or a roof'); roofs++; }
    for (const { shape, matrices: m } of instances) if (shape !== 'row') for (let i = 0; i < m.length / 16; i++) { under(m[16 * i + 12], m[16 * i + 14], m[16 * i + 13] + m[16 * i + 5], shape); trees++; }
  }
  assert.ok(roofs > 10_000 && trees > 1000 && beyond > 10, `${roofs} ${trees} ${beyond}`);
});
test('the ground is hardly ever above the tops, and a bare field is at its own height', () => {
  const ground = groundOf(village), rnd = mulberry32(7), gaps: number[] = [];
  for (let i = 0; i < 20_000; i++) {
    const x = rnd() * SIDE, z = -rnd() * SIDE, gap = top.height(939_000 + x, 6_308_000 - z) - ground.height(x, z);
    assert.ok(gap > -0.4, `${x} ${z}: ${-gap} m under the ground`); // she keeps 0.4 m at least, see pilot.ts
    gaps.push(gap);
  }
  gaps.sort((a, b) => a - b);
  assert.ok(gaps[gaps.length >> 2] < 0.05, `${gaps[gaps.length >> 2]}`); // a quarter of the village at least has nothing on it
});
test('one grid for the whole plateau, known everywhere once its tiles are there', () => {
  assert.deepEqual([top.x, top.y, top.step, top.cols, top.rows], [939_000, 6_308_000, 4, 501, 251]);
  assert.ok(top.z.every(Number.isFinite));
  const half = joinTops(939_000, 6_308_000, 2000, 1000, [buildTop(village)]);
  assert.ok(Number.isFinite(half.height(939_500, 6_308_500)) && !Number.isFinite(half.height(940_500, 6_308_500))); // not known yet, for the pilot
});
