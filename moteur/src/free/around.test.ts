// Every line, every halt and every village of ours there is: none is written here, so a new one is held to the same the day it comes.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import haltes from '../../../referentiel/haltes.json' with { type: 'json' };
import type { Decor } from '../../../commun/decor.ts';
import { gridConvergence } from '../../../commun/line.ts';
import type { Sites } from '../../../commun/kinds.ts';
import type { Line, Village } from '../../../commun/line.ts';
import type { TileIndex } from '../../../commun/tile.ts';
import { DECORS } from '../build/decor.ts';
import { perchOf } from '../scene/perch.ts';
import { haltOf } from '../scene/station.ts';
import { aroundHalt, aroundPerch, type Around } from './around.ts';

const LINES = new URL('../../../referentiel/lignes/', import.meta.url), ids = readdirSync(LINES, { withFileTypes: true }).filter(entry => entry.isDirectory()).map(({ name }) => name);
const read = <T>(id: string, file: string, none: T): T => { const at = new URL(`${id}/${file}`, LINES); return existsSync(at) ? JSON.parse(readFileSync(at, 'utf8')) : none; };
/** Metres from a place to the nearest edge of a zone. */
const edge = ({ x, y, w, d }: Around, at: { x: number; y: number }) => Math.min(w / 2 - Math.abs(at.x - x), d / 2 - Math.abs(at.y - y));
/** Metres to the edge that any place by a line has: fabrique/tile.py makes every tile within 1 km of it, and that disc holds a square of 707 m a side of her. At the end of a line there is no more than that. */
const SURE = 700;

for (const id of ids) test(`${id}: around every halt and every village she may fly, and nowhere is she near the edge when she takes off`, () => {
  const line = read<Line | null>(id, 'ligne.json', null), tiles = new Set(Object.keys(read<TileIndex>(id, 'carreaux.json', { tiles: {}, far: {} } as unknown as TileIndex).tiles)), sites = read<Sites>(id, 'sites.json', {});
  const places = [
    ...read<Village[]>(id, 'villages.json', []).map(village => [village.id, aroundHalt(line!, tiles, haltOf(village, sites))] as const),
    ...read<Decor[]>(id, 'decor.json', []).map(({ x, y }) => DECORS.find(one => one.x === x && one.y === y)!).map(decor => { const perch = perchOf(decor); return [decor.style, perch && aroundPerch(tiles, perch)] as const; }),
  ];
  assert.deepEqual(places.filter(([, around]) => !around).map(([name]) => name), [], 'without a zone, or without a ledge');
  for (const [name, around] of places) { const { start, off } = around!, least = Math.min(edge(around!, start), edge(around!, off!)); assert.ok(least > SURE, `${name}: ${least} m`);
    const way = (start.heading - gridConvergence(start.x, start.y)) * Math.PI / 180, far = Math.hypot(off!.x - start.x, off!.y - start.y);
    assert.ok(Math.abs(start.x + far * Math.sin(way) - off!.x) < 0.01 && Math.abs(start.y + far * Math.cos(way) - off!.y) < 0.01, `${name}: she does not face where she takes off to`);
  }
});
test('every decor.json of referentiel/lignes/, and haltes.json, is among DECORS, or its villages would have no ledge nor any building', () => {
  assert.equal(ids.reduce((sum, id) => sum + read<Decor[]>(id, 'decor.json', []).length, haltes.length), DECORS.length);
});
