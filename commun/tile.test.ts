import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { decodeFar, decodeTile, Grid, tileKey, type RawTile, type Tile, type TileIndex } from './tile.ts';

const small: RawTile = {
  format: 'hyperbzz-tile/1', origin: [940000, 6308000], size: [1000, 1000], xy_step: 0.5, height_step: 0.5, sources: ['IGN'],
  // 10 11 12 / 10 11 14 / 10 11 12, in tenths of a metre above 500 m
  relief: { step: 500, z_step: 0.1, base: 5000, cols: 3, z: [10, 1, 1, 0, 0, 2, 0, 0, -2] },
  tables: { buildings: ['Chapelle/Religieux'], water_lines: ['Canal', 'Permanent', 'Entre 0 et 5 m', 'forward'], water_areas: [], crops: ['LAV/001'], woods: ['Bois'], roads: ['Chemin', '1', 'Gué ou radier'] },
  buildings: [[0, 13, [[20, 40, 10, 0, 0, 10]]]],
  water_lines: [[0, 1, 2, 3, [[0, 0, 100, 200]]]],
  water_areas: [], crops: [[0, 18.4, [[0, 0, 10, 0, 0, 10], [2, 2, 1, 0, 0, 1]]]], woods: [[0, 20, 7, [[0, 0, 10, 0, 0, 10]]]], hedges: [[5, 3, [[0, 0, 4, 0]]]],
  roads: [[0, 0, 1, [[0, 0, 2, 0]]], [0, 7, 2, [[2, 0, 2, 0]]]],
  trees: [10, 20, 9, 1, -2, 12],
};

test('a tile is read in Lambert-93 metres, with the names the data gives', () => {
  const tile = decodeTile(small);
  assert.deepEqual(tile.buildings, [{ kind: 'Chapelle/Religieux', height: 6.5, rings: [[[940010, 6308020], [940015, 6308020], [940015, 6308025]]] }]);
  assert.deepEqual(tile.streams, [{ kind: 'Canal', permanent: true, width: 'Entre 0 et 5 m', flow: 'forward', line: [[940000, 6308000], [940050, 6308100]] }]);
  assert.deepEqual([tile.crops[0].code, tile.crops[0].axis, tile.crops[0].rings.length], ['LAV/001', 18.4, 2]);
  assert.deepEqual([tile.woods[0].height, tile.woods[0].trees, tile.hedges[0].height, tile.hedges[0].trees], [10, 7, 2.5, 3]);
  assert.deepEqual(tile.roads.map(r => [r.width, r.level]), [[0, 1], [3.5, 0]]);
  assert.deepEqual(tile.trees, [{ x: 940005, y: 6308010, height: 4.5 }, { x: 940005.5, y: 6308009, height: 6 }]);
});

test('heights are read between the points, and stop at the edges', () => {
  const { ground } = decodeTile(small);
  const near = (x: number, y: number, z: number) => assert.ok(Math.abs(ground.height(x, y) - z) < 1e-3, `${x} ${y}: ${ground.height(x, y)}`);
  near(940000, 6309000, 501);
  near(941000, 6308500, 501.4);
  near(941000, 6308000, 501.2);
  near(940750, 6308500, 501.25);
  near(941000, 6308250, 501.3);
  near(999999, 0, 501.2);
  // one cell split from north-west to south-east: the other diagonal would give 5 in the middle
  assert.equal(new Grid(0, 0, 10, 2, Float32Array.of(0, 10, 0, 0)).height(5, 5), 0);
  assert.equal(new Grid(0, 0, 10, 2, Float32Array.of(0, 10, 0, 0)).height(7.5, 7.5), 5);
});

test('another format is refused', () => {
  assert.throws(() => decodeTile({ ...small, format: 'hyperbzz-tile/0' }), /hyperbzz-tile\/0/);
  assert.throws(() => decodeFar(small), /hyperbzz-tile\/1/);
});

// The published files.
const home = new URL('../referentiel/', import.meta.url);
const read = (path: string) => readFileSync(new URL(path, home));
const indexes: TileIndex[] = readdirSync(new URL('lignes/', home)).filter(id => existsSync(new URL(`lignes/${id}/carreaux.json`, home))).map(id => JSON.parse(read(`lignes/${id}/carreaux.json`).toString()));
// Every tile of every line. Two lines may share one: they then cite the same print.
const folders = [['carreaux', indexes.map(i => i.tiles)], ['lointain', indexes.map(i => i.far)]] as const;

test('carreaux.json and the folders say the same thing', () => {
  for (const [folder, lists] of folders) {
    assert.deepEqual([...new Set(lists.flatMap(Object.keys))].sort(), readdirSync(new URL(folder, home)).map(f => f.replace('.json', '')).sort());
    for (const [key, version] of lists.flatMap(Object.entries<string>)) {
      assert.equal(createHash('sha1').update(read(`${folder}/${key}.json`)).digest('hex').slice(0, 10), version, `${folder}/${key}: run make.py carreaux again`);
    }
  }
});

test('every tile is read, and neighbours share their edge heights, at the points that both have', () => {
  for (const [folder, lists] of folders) {
    const side = folder === 'carreaux' ? 1 : 16; // km
    const grids = new Map([...new Set(lists.flatMap(Object.keys))].map(key => {
      const raw = JSON.parse(read(`${folder}/${key}.json`).toString());
      assert.equal(tileKey(raw.origin[0] / 1000, raw.origin[1] / 1000), key);
      const ground = folder === 'carreaux' ? sound(decodeTile(raw), key) : decodeFar(raw);
      assert.equal((ground.cols - 1) * ground.step, side * 1000, key);
      assert.equal(ground.rows, ground.cols, key);
      return [key, ground];
    }));
    let shared = 0;
    const apart: string[] = [];
    for (const [key, a] of grids) {
      const [x, y] = key.split('_').map(Number), n = a.cols;
      const east = grids.get(tileKey(x + side, y)), north = grids.get(tileKey(x, y + side));
      for (const b of [east, north]) if (b) {
        const m = b.cols, cells = Math.min(n, m) - 1, p = (n - 1) / cells, q = (m - 1) / cells; // one point out of p here, out of q there
        for (let i = 0; i <= cells; i++) {
          const [mine, theirs] = b === east ? [a.z[i * p * n + n - 1], b.z[i * q * m]] : [a.z[i * p], b.z[(m - 1) * m + i * q]];
          if (mine !== theirs) apart.push(`${folder}/${key}, ${b === east ? 'east' : 'north'} edge, ${i * p * a.step} m: ${mine} and ${theirs}`);
        }
        shared++;
      }
    }
    assert.ok(shared > 0, folder);
    assert.deepEqual(apart, []);
  }
});

function sound(tile: Tile, key: string): Grid {
  const lines = [...tile.streams, ...tile.hedges, ...tile.roads].flatMap(o => o.line);
  const rings = [...tile.buildings, ...tile.basins, ...tile.crops, ...tile.woods].flatMap(o => o.rings.flat());
  assert.ok([...lines, ...rings].flat().every(Number.isFinite), key);
  assert.ok([...tile.buildings, ...tile.woods, ...tile.roads, ...tile.basins, ...tile.streams].every(o => typeof o.kind === 'string'), key);
  assert.ok(tile.crops.every(c => c.axis >= 0 && c.axis < 180 && /^\w{3}/.test(c.code)), key);
  assert.ok(tile.trees.every(t => t.height > 0) && tile.ground.z.every(Number.isFinite), key);
  return tile.ground;
}
