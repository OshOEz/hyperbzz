// The published data as the game reads it, on the real lines: every tile is there and can be read.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import type { Decor } from './decor.ts';
import { gridConvergence, pointAt, type Line, type Spot, type Village } from './line.ts';
import { STATES, type Network } from './network.ts';
import type { Plateau } from './plateau.ts';
import { decodeFar, decodeTile, tileKey, type TileIndex } from './tile.ts';
import { STEPS, type Village3d } from './villages3d.ts';

const DATA = join(import.meta.dirname, '../referentiel'), text = (path: string) => readFileSync(join(DATA, path), 'utf8');
const read = <T>(path: string): T => JSON.parse(text(path));
const lines = readdirSync(join(DATA, 'lignes')).filter(id => existsSync(join(DATA, 'lignes', id, 'carreaux.json')));
const published = new Set<string>();
/** What a file of a line lists, nothing when it has none. */
const listed = <T>(id: string, name: string): T[] => (existsSync(join(DATA, 'lignes', id, name)) ? read(`lignes/${id}/${name}`) : []);

for (const id of lines) {
  const line = read<Line>(`lignes/${id}/ligne.json`), index = read<TileIndex>(`lignes/${id}/carreaux.json`);

  // the squares of the free flight, where the line has one
  const plateau = existsSync(join(DATA, 'lignes', id, 'plateau.json')) ? read<Plateau>(`lignes/${id}/plateau.json`) : null, around: string[] = [];
  if (plateau) for (let x = plateau.x - plateau.w / 2; x < plateau.x + plateau.w / 2; x += 1000) for (let y = plateau.y - plateau.d / 2; y < plateau.y + plateau.d / 2; y += 1000) around.push(tileKey(x / 1000, y / 1000));

  test(`${id}: every square less than 1 km from the line, or of its plateau, has a tile that can be read`, () => {
    const near = new Set(around);
    for (const { x, y } of line.points) for (let i = Math.floor(x / 1000) - 1; i <= Math.floor(x / 1000) + 1; i++) for (let j = Math.floor(y / 1000) - 1; j <= Math.floor(y / 1000) + 1; j++) {
      if (Math.hypot(Math.max(i * 1000 - x, 0, x - i * 1000 - 1000), Math.max(j * 1000 - y, 0, y - j * 1000 - 1000)) < 1000) near.add(tileKey(i, j));
    }
    assert.deepEqual(Object.keys(index.tiles).sort(), [...near].sort());
    for (const key of near) published.add(`${key}.json`);
    for (const key of near) {
      const { ground } = decodeTile(read(`carreaux/${key}.json`));
      assert.equal(tileKey(ground.x / 1000, ground.y / 1000), key);
      assert.ok(ground.z.every(Number.isFinite), key);
    }
    for (const key of Object.keys(index.far)) {
      const grid = decodeFar(read(`lointain/${key}.json`));
      assert.equal(tileKey(grid.x / 1000, grid.y / 1000), key);
    }
  });

  test(`${id}: a village of ours stands at a halt that no other line has, each at its own, alone at the end, or at none`, () => {
    const at = listed<Decor>(id, 'decor.json').map(({ halt }) => halt).filter(halt => halt !== null);
    assert.equal(new Set(at).size, at.length);
    for (const halt of at) if (halt) assert.deepEqual(lines.filter(one => listed<Village>(one, 'villages.json').some(village => village.id === halt && !village.end)), [id], halt);
  });

  if (plateau) test(`${id}: the plateau is 5 × 5 tiles around the end of the line, where she comes out, turned beside the village of ours, or to the nearest lavender`, () => {
    const last = line.points.at(-1)!, { start } = plateau;
    assert.deepEqual([around.length, tileKey(Math.floor(last.x / 1000), Math.floor(last.y / 1000))], [25, around[12]]);
    assert.deepEqual([start.x, start.y, start.z], [last.x, last.y, last.z]);
    const arrival = listed<Decor>(id, 'decor.json').find(({ halt }) => halt === undefined);
    if (arrival) {
      const { x, y } = arrival, seen = Math.atan2(x - start.x, y - start.y) * 180 / Math.PI + gridConvergence(start.x, start.y);
      return assert.ok(Math.abs(((start.heading + 7 - seen + 540) % 360) - 180) < 0.1, `${start.heading}, not 7 degrees to the left of ${seen}`); // BESIDE of fabrique/make.py
    }
    type Ring = [number, number][];
    const fields = around.flatMap(key => decodeTile(read(`carreaux/${key}.json`)).crops.filter(c => c.code.startsWith('LAV')).map(c => c.rings[0] as Ring));
    /** Metres to the nearest point of the edges, every metre along them. */
    const away = (ring: Ring) => Math.min(...ring.flatMap(([x, y], i) => {
      const [a, b] = ring[(i + 1) % ring.length], n = Math.ceil(Math.hypot(a - x, b - y));
      return Array.from({ length: n }, (_, k) => Math.hypot(x + (a - x) * k / n - start.x, y + (b - y) * k / n - start.y));
    }));
    const nearest = fields.map(ring => ({ ring, d: away(ring) })).reduce((a, b) => (b.d < a.d ? b : a));
    /** Does she fly over the plot, straight on from the start, with a heading on the grid? */
    const reaches = (heading: number) => {
      const ux = Math.sin(heading * Math.PI / 180), uy = Math.cos(heading * Math.PI / 180);
      return nearest.ring.some(([x, y], i) => {
        const [a, b] = nearest.ring[(i + 1) % nearest.ring.length], side = (p: number, q: number) => (p - start.x) * uy - (q - start.y) * ux, s = side(x, y), t = side(a, b);
        return s > 0 !== t > 0 && (x + (a - x) * s / (s - t) - start.x) * ux + (y + (b - y) * s / (s - t) - start.y) * uy > 0;
      });
    };
    // counted from true north, like the line, the wind and `Pose`: on the grid she is 2 degrees further to the left
    const convergence = gridConvergence(start.x, start.y), middle = [start.x, start.y];
    let twice = 0;
    const parts = nearest.ring.map(([x, y], i) => { const [a, b] = nearest.ring[(i + 1) % nearest.ring.length], [p, q, r, s] = [x - start.x, y - start.y, a - start.x, b - start.y], w = p * s - r * q; twice += w; return [(p + r) * w, (q + s) * w]; });
    for (const [u, v] of parts) { middle[0] += u / 3 / twice; middle[1] += v / 3 / twice; }
    assert.ok(reaches(start.heading - convergence), `${nearest.d} m away`);
    const seen = Math.atan2(middle[0] - start.x, middle[1] - start.y) * 180 / Math.PI + convergence;
    assert.ok(convergence > 2 && Math.abs(((start.heading - seen + 540) % 360) - 180) < 0.1, `${start.heading}, not ${seen}`);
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

test('no tile is published that no line needs', () => {
  assert.deepEqual(readdirSync(join(DATA, 'carreaux')).sort(), [...published].sort());
});

// No limit on the weight: it is told, not judged.
test('the weight of all the lines together', t => {
  const bytes = ['carreaux', 'lointain'].flatMap(folder => readdirSync(join(DATA, folder)).map(file => statSync(join(DATA, folder, file)).size)).reduce((a, b) => a + b);
  t.diagnostic(`${(bytes / 1e6).toFixed(1)} MB of tiles for ${lines.length} lines: ${lines.join(', ')}`);
});

test('the contour lines of the map are light, around the line and nowhere else', () => {
  const line = read<Line>('lignes/lyon-valensole/ligne.json'); // the only line with a map
  const raw = text('lignes/lyon-valensole/relief.json'), reach = 48_000 + 16_000 * Math.SQRT2; // the far squares go no further
  assert.ok(Buffer.byteLength(raw) < 60_000, `${Buffer.byteLength(raw)} bytes`);
  for (const [level, ...steps] of JSON.parse(raw) as number[][]) {
    assert.ok(level >= 200 && level <= 2400 && steps.length >= 4 && steps.length % 2 === 0, String(level));
    for (let i = 0, x = 0, y = 0; i < steps.length; i += 2) {
      x += steps[i] * 100; y += steps[i + 1] * 100;
      assert.ok(line.points.some(p => Math.hypot(p.x - x, p.y - y) < reach), `${x}, ${y}`);
    }
  }
});
const network = read<Network>('reseau.json'), france = read<[number, number][][]>('france.json');
test('the network: every leg joins two known towns, end to end, with its kilometres and its state', () => {
  assert.deepEqual(network.routes.map(({ number }) => number), network.routes.map((_, i) => i + 1));
  for (const { name, legs } of network.routes) {
    assert.ok(name && legs.length, name);
    legs.forEach(({ from, to, km, state }, i) => {
      const a = network.towns[from], b = network.towns[to], leg = `${from} → ${to}`;
      assert.ok(a && b, `${leg}: an unknown town`);
      assert.ok((STATES as readonly string[]).includes(state), `${leg}: ${state}`);
      if (i) assert.equal(from, legs[i - 1].to, `${leg}: a hole in ${name}`);
      const straight = Math.hypot((a[0] - b[0]) * Math.cos((a[1] + b[1]) / 360 * Math.PI), a[1] - b[1]) * 111.2;
      assert.ok(km > straight * 0.99 && km < straight * 2, `${leg}: ${km} km, ${straight.toFixed(1)} in a straight line`);
    });
  }
});
const odd = ([x, y]: number[]) => france.flatMap(ring => ring.slice(1).map((b, i) => [ring[i], b])).filter(([a, b]) => (a[1] > y) !== (b[1] > y) && x < a[0] + (y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])).length % 2;
/** Inside the outline, or on its shore. */
const ashore = ([x, y]: number[]) => [[0, 0], [0.02, 0], [-0.02, 0], [0, 0.02], [0, -0.02]].some(([dx, dy]) => odd([x + dx, y + dy]));
test('the outline of France is closed, and every town of the network is inside, or on its shore', () => {
  for (const ring of france) assert.deepEqual(ring[0], ring.at(-1));
  assert.deepEqual(Object.entries(network.towns).filter(([, at]) => !ashore(at)).map(([name]) => name), []);
});
test('the villages in 3D: twenty, each with its own name, its places in France, and how far it is made', () => {
  const villages = read<Village3d[]>('villages-3d.json');
  for (const key of ['id', 'name'] as const) assert.equal(new Set(villages.map(village => village[key])).size, 20, key);
  for (const { id, name, region, places, done, doing, waits, note } of villages) {
    assert.match(id, /^[a-z0-9-]+$/); // it names its pictures
    assert.ok(name && region && places.length, id);
    for (const { name, at, fixed } of places) assert.ok(name && ashore(at) && [undefined, 'halt', 'site'].includes(fixed), `${id}: ${name}`);
    assert.ok(Number.isInteger(done) && done >= 0 && done <= STEPS && !(doing && done === STEPS), `${id}: ${done} steps`);
    assert.ok([undefined, true].includes(doing) && [waits, note].every(text => text === undefined || (typeof text === 'string' && text)), id);
  }
});
