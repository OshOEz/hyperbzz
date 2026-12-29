import assert from 'node:assert/strict';
import test from 'node:test';
import index from '../referentiel/lignes/lyon-valensole/carreaux.json' with { type: 'json' };
import line from '../referentiel/lignes/lyon-valensole/ligne.json' with { type: 'json' };
import villages from '../referentiel/lignes/lyon-valensole/villages.json' with { type: 'json' };
import { pointAt } from './line.ts';
import { tileKey } from './tile.ts';
import { edgeAround, zoneAround } from './zone.ts';

/** Tiles of 1 km, from a south-west corner, without some of them. */
const block = (cols: number, rows: number, without: string[] = []) => {
  const tiles = new Set<string>();
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) tiles.add(tileKey(i, j));
  for (const key of without) tiles.delete(key);
  return tiles;
};

const AXIS = 9; // metres from the halt to the axis of its station: BEFORE in moteur/src/scene/station.ts
test('the sixteen stations have 936 m to the edge of their zone or more, on tiles that are all there, five a side at most', () => {
  const tiles = new Set(Object.keys(index.tiles)), edges: Record<string, number> = {};
  for (const { id, s } of villages.slice(0, -1)) {
    const { x, y } = pointAt(line, s + AXIS), zone = zoneAround(tiles, x, y)!;
    assert.ok(zone && zone.w <= 5000 && zone.d <= 5000, id);
    for (let i = zone.x - zone.w / 2; i < zone.x + zone.w / 2; i += 1000) for (let j = zone.y - zone.d / 2; j < zone.y + zone.d / 2; j += 1000) assert.ok(tiles.has(tileKey(i / 1000, j / 1000)), id);
    edges[id] = Math.round(edgeAround(tiles, x, y));
  }
  assert.deepEqual([Math.min(...Object.values(edges)), edges.mirabeau, Math.max(...Object.values(edges)), edges.vienne], [936, 1074, 1498, 1498]);
});

test('five tiles a side at most, however many there are', () => {
  assert.deepEqual(zoneAround(block(9, 9), 4500, 4500), { x: 4500, y: 4500, w: 5000, d: 5000 });
});

test('a tile that is missing cuts the zone', () => {
  assert.deepEqual(zoneAround(block(5, 5), 2500, 2500), { x: 2500, y: 2500, w: 5000, d: 5000 });
  assert.deepEqual(zoneAround(block(5, 5, ['4_2']), 2500, 2500), { x: 2000, y: 2500, w: 4000, d: 5000 });
});

test('no zone under 300 m to its edge, nor off the tiles', () => {
  assert.equal(zoneAround(block(1, 1), 200, 500), null);
  assert.deepEqual(zoneAround(block(1, 1), 300, 500), { x: 500, y: 500, w: 1000, d: 1000 });
  assert.equal(zoneAround(block(1, 1), 1500, 500), null);
});
