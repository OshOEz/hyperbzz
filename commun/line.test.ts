import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { communeAt, gridConvergence, lambert93, lineAsked, pointAt, type Line, type Place } from './line.ts';

const corner = (s: number, x: number, heading: number) => ({ s, x, y: 0, z: x, lon: x, lat: 0, heading });
const small: Line = { id: 'small', version: 1, length: 150, points: [corner(0, 0, 350), corner(100, 10, 20), corner(150, 20, 20)] };

test('pointAt interpolates, turns the short way and clamps to both ends', () => {
  assert.deepEqual(pointAt(small, 50), { s: 50, x: 5, y: 0, z: 5, lon: 5, lat: 0, heading: 5 });
  assert.equal(pointAt(small, 125).x, 15);
  assert.equal(pointAt(small, 100).x, 10);
  assert.equal(pointAt(small, -5), small.points[0]);
  assert.equal(pointAt(small, 999), small.points[2]);
});

test('communeAt gives the last commune entered, whatever else is on the way', () => {
  const at = (s: number, name: string, kind: Place['kind'] = 'commune'): Place => ({ s, at: s, kind, name });
  const list = [at(0, 'A'), at(10, 'river', 'water'), at(20, 'B'), at(30, 'A')];
  assert.deepEqual([0, 19, 20, 29, 99].map(s => communeAt(list, s).name), ['A', 'A', 'B', 'B', 'A']);
  assert.throws(() => communeAt([], 5), /5 m/);
});

test('an address may ask for another line, by its name and nothing else', () => {
  assert.equal(lineAsked('chartres-paris'), 'chartres-paris');
  for (const other of [null, '', '../secret', 'a/b', 'https://elsewhere', 'Paris']) assert.equal(lineAsked(other), 'lyon-valensole');
});

// The real lines, one by one. No number here belongs to one route: trace.json can change alone.
const rad = Math.PI / 180;
type LonLat = { lon: number; lat: number };
function distance(a: LonLat, b: LonLat): number {
  const h = Math.sin((b.lat - a.lat) * rad / 2) ** 2
    + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lon - a.lon) * rad / 2) ** 2;
  return 2 * 6371008.8 * Math.asin(Math.sqrt(h));
}
const lines = new URL('../referentiel/lignes/', import.meta.url);
for (const id of readdirSync(lines).filter(name => existsSync(new URL(`${name}/ligne.json`, lines)))) {
  const read = (file: string): unknown => JSON.parse(readFileSync(new URL(`${id}/${file}.json`, lines), 'utf8'));
  const trace = read('trace') as { points: [number, number, string | null][] }, line = read('ligne') as Line, places = read('lieux') as Place[];
  const route = trace.points.map(([lon, lat]) => ({ lon, lat }) as LonLat);

  test(`${id}: the line is as long as its trace, within 1 %`, () => {
    const drawn = route.slice(1).reduce((sum, p, i) => sum + distance(route[i], p), 0);
    assert.ok(Math.abs(line.length / drawn - 1) < 0.01, `${line.length} m for ${drawn} m`);
    assert.equal(line.points.at(-1)?.s, line.length);
  });

  test(`${id}: the line starts and ends where the trace does`, () => {
    assert.ok(distance(line.points[0], route[0]) < 1);
    assert.ok(distance(line.points[line.points.length - 1], route[route.length - 1]) < 1);
  });

  test(`${id}: s always grows and every number is a number`, () => {
    line.points.forEach((p, i) => {
      assert.ok(Object.values(p).every(Number.isFinite), `point ${i}`);
      assert.ok(p.heading >= 0 && p.heading < 360, `heading ${i}`);
      if (i) assert.ok(p.s > line.points[i - 1].s, `s ${i}`);
    });
  });

  test(`${id}: the trace never turns by more than 30 degrees`, () => {
    const bearing = (a: LonLat, b: LonLat) => Math.atan2((b.lon - a.lon) * Math.cos(a.lat * rad), b.lat - a.lat) / rad;
    for (let i = 2; i < route.length; i++) {
      const turn = bearing(route[i - 1], route[i]) - bearing(route[i - 2], route[i - 1]);
      assert.ok(Math.abs(((turn + 540) % 360) - 180) <= 30, `point ${i - 1}`);
    }
  });

  test(`${id}: she starts in the first town of the trace, and every place is on the line`, () => {
    assert.equal(communeAt(places, 0).name, trace.points[0][2]);
    for (const p of places) assert.ok(p.s >= 0 && p.s <= p.at && p.at <= line.length, JSON.stringify(p));
  });

  test(`${id}: a heading minus the convergence is a direction on the Lambert-93 grid`, () => {
    line.points.slice(1, -1).forEach((p, i) => { // a heading looks from the point before to the point after
      const a = line.points[i], b = line.points[i + 2], onGrid = Math.atan2(b.x - a.x, b.y - a.y) / rad;
      const gap = Math.abs(((p.heading - gridConvergence(p.x, p.y) - onGrid + 540) % 360) - 180);
      assert.ok(gap < 0.2, `${gap} at ${p.s} m`);
    });
    assert.equal(gridConvergence(700_000, 6_500_000), 0);
  });

  test(`${id}: Lambert-93, as fabrique/geometry.py counts it: the origin of EPSG:2154, and the line to the last metre`, () => {
    const [x, y] = lambert93(3, 46.5);
    assert.ok(Math.hypot(x - 700_000, y - 6_600_000) < 0.01);
    for (const point of line.points.filter((_, i) => i % 100 === 0)) { const [x, y] = lambert93(point.lon, point.lat); assert.ok(Math.hypot(x - point.x, y - point.y) < 1, `${point.s}`); }
  });
}
