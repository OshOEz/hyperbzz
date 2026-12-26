import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { pointAt, type Line } from '../../commun/line.ts';
import { tileKey, type TileIndex } from '../../commun/tile.ts';
import { BUDGET } from './budget.ts';
import { wantedTiles } from './stream.ts';

const read = (name: string) => JSON.parse(readFileSync(new URL(`../../referentiel/lignes/lyon-valensole/${name}.json`, import.meta.url), 'utf8'));
const line: Line = read('ligne'), index: TileIndex = read('carreaux');
// every tile the line could ask for, published or not yet
const all = new Set<string>();
for (const { x, y } of line.points) for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) all.add(tileKey(Math.floor(x / 1000) + i, Math.floor(y / 1000) + j));

test('never more than three full tiles, the nearest ones first', () => {
  for (let s = 0; s < line.length; s += 250) {
    const { x, y } = pointAt(line, s), wanted = wantedTiles(x, y, all);
    assert.ok(wanted.filter(w => w.level === 0).length <= BUDGET.fullTiles);
    assert.equal(wanted.find(w => w.key === tileKey(Math.floor(x / 1000), Math.floor(y / 1000)))?.level, 0);
  }
});

test('nearest first, and nothing beyond 2.5 km', () => {
  const wanted = wantedTiles(939_900, 6_309_150, all);
  assert.deepEqual(wanted.slice(0, 4), [
    { key: '939_6309', level: 0 }, { key: '940_6309', level: 0 }, { key: '939_6308', level: 0 }, { key: '940_6308', level: 1 },
  ]);
  assert.equal(new Set(wanted.map(w => w.key)).size, wanted.length);
  assert.ok(!wanted.some(w => w.key === '942_6309') && wanted.some(w => w.key === '941_6309'));
});

test('a missing tile is skipped, not requested', () => {
  assert.deepEqual(wantedTiles(939_500, 6_309_500, new Set()), []);
  assert.ok(wantedTiles(940_900, 6_309_500, new Set(Object.keys(index.tiles))).every(w => w.key in index.tiles));
});
