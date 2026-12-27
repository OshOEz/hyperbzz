// The published data as the game reads it, on the real lines: every tile is there, light enough, and can be read.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { pointAt, type Line, type Spot } from './line.ts';
import { decodeFar, decodeTile, tileKey, type TileIndex } from './tile.ts';

const DATA = join(import.meta.dirname, '../referentiel'), text = (path: string) => readFileSync(join(DATA, path), 'utf8');
const read = <T>(path: string): T => JSON.parse(text(path));
const lines = readdirSync(join(DATA, 'lignes')).filter(id => existsSync(join(DATA, 'lignes', id, 'carreaux.json')));

for (const id of lines) {
  const line = read<Line>(`lignes/${id}/ligne.json`), index = read<TileIndex>(`lignes/${id}/carreaux.json`);

  test(`${id}: every square less than 1 km from the line has a tile that can be read, and all of them weigh less than 100 MB`, () => {
    const near = new Set<string>();
    for (const { x, y } of line.points) for (let i = Math.floor(x / 1000) - 1; i <= Math.floor(x / 1000) + 1; i++) for (let j = Math.floor(y / 1000) - 1; j <= Math.floor(y / 1000) + 1; j++) {
      if (Math.hypot(Math.max(i * 1000 - x, 0, x - i * 1000 - 1000), Math.max(j * 1000 - y, 0, y - j * 1000 - 1000)) < 1000) near.add(tileKey(i, j));
    }
    assert.deepEqual(Object.keys(index.tiles).sort(), [...near].sort());
    let bytes = 0;
    for (const key of near) {
      const raw = text(`carreaux/${key}.json`), { ground } = decodeTile(JSON.parse(raw));
      bytes += Buffer.byteLength(raw);
      assert.equal(tileKey(ground.x / 1000, ground.y / 1000), key);
      assert.ok(ground.z.every(Number.isFinite), key);
    }
    for (const key of Object.keys(index.far)) {
      const raw = text(`lointain/${key}.json`), grid = decodeFar(JSON.parse(raw));
      bytes += Buffer.byteLength(raw);
      assert.equal(tileKey(grid.x / 1000, grid.y / 1000), key);
    }
    assert.ok(bytes < 100e6, `${bytes} bytes`);
  });

  test(`${id}: the spots follow the line, 15 to 60 m aside, at least 200 m apart`, () => {
    const spots = read<Spot[]>(`lignes/${id}/emplacements.json`);
    assert.ok(spots.length > 100, `${spots.length} spots`);
    assert.equal(new Set(spots.map(p => p.id)).size, spots.length);
    spots.forEach((spot, i) => {
      const at = pointAt(line, spot.s), aside = Math.hypot(spot.x - at.x, spot.y - at.y);
      assert.ok(aside > 14.8 && aside < 60.2, `${spot.id}: ${aside} m`); // both are rounded to 0.1 m
      if (i) assert.ok(spot.s - spots[i - 1].s > 199.9, spot.id);
    });
  });
}

// The limit above is for each line. What the whole network may weigh is not decided: the total is told, not judged.
test('the weight of all the lines together', t => {
  const bytes = ['carreaux', 'lointain'].flatMap(folder => readdirSync(join(DATA, folder)).map(file => statSync(join(DATA, folder, file)).size)).reduce((a, b) => a + b);
  t.diagnostic(`${(bytes / 1e6).toFixed(1)} MB of tiles for ${lines.length} lines: ${lines.join(', ')}`);
});
