import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { awayFrom, unpack } from '../commun/country.ts';
import { lineAsked, pointAt } from '../commun/line.ts';
import { DECORS } from '../moteur/src/build/decor.ts';
import { aroundVillage } from '../moteur/src/free/around.ts';
import { flightTo } from '../moteur/src/pages/carte.ts';
import { OFF, drawCountry } from './carte.mjs';

const DATA = join(import.meta.dirname, '../referentiel'), read = (file) => JSON.parse(readFileSync(join(DATA, file), 'utf8'));
const text = readFileSync(join(DATA, 'carte.json'), 'utf8'), { ways, halts } = JSON.parse(text);
const line = new Map(ways.map(({ id }) => [id, read(`lignes/${id}/ligne.json`)]));
const ROUND = 8; // metres: a place is written to the decametre

test('the map of France is the one of the lines and the villages of today, and it is light', () => {
  assert.ok(text === drawCountry().text, 'referentiel/carte.json is out of date: node outils/carte.mjs');
  assert.ok(text.length < 100_000);
});
test('each way drawn leaves and arrives where its line does, and never strays from it', () => {
  for (const { id, way } of ways) {
    const real = line.get(id).points, drawn = unpack(way), near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < ROUND;
    assert.ok(near(drawn[0], real[0]) && near(drawn.at(-1), real.at(-1)), `${id}: its ends`);
    let at = 0; // both go the same way: a stretch already passed is not looked at again
    for (const point of real) {
      while (at < drawn.length - 2 && awayFrom(point, drawn[at + 1], drawn[at + 2]) < awayFrom(point, drawn[at], drawn[at + 1])) at++;
      assert.ok(awayFrom(point, drawn[at], drawn[at + 1]) < OFF + 2 * ROUND, `${id}: far from its line at metre ${point.s}`);
    }
  }
});
test('each halt of the map stands on its line, at its place', () => {
  for (const { id, line: on, at } of halts) {
    const { s } = read(`lignes/${on}/villages.json`).find((village) => village.id === id), real = pointAt(line.get(on), s), [point] = unpack(at);
    assert.ok(Math.hypot(point.x - real.x, point.y - real.y) < ROUND, id);
  }
  assert.equal(new Set(halts.map(({ id }) => id)).size, halts.length);
});
test('each village that the map offers can be flown around: its address gives its own village, its ledge and tiles that are there', () => {
  const index = new Map(), missing = new Set();
  for (const halt of halts) {
    const query = new URLSearchParams(flightTo(halt).split('?')[1]), on = lineAsked(query.get('ligne')); // as main.ts reads it
    assert.deepEqual([query.get('page'), on, query.get('village')], ['plateau', halt.line, halt.id]);
    if (!index.has(on)) index.set(on, new Set(Object.keys(read(`lignes/${on}/carreaux.json`).tiles)));
    const around = aroundVillage(index.get(on), halt.id);
    assert.ok(around?.perch && around.off, halt.id);
    const own = DECORS.filter((decor) => (halt.id === 'valensole' ? decor.style === 'valensole' && decor.halt === undefined : decor.halt === halt.id)), { x, y } = around.perch.pose;
    assert.ok(own.some((decor) => Math.hypot(decor.x - x, decor.y - y) < 500), `${halt.id}: another village`);
    for (let a = around.x - around.w / 2; a < around.x + around.w / 2; a += 1000) for (let b = around.y - around.d / 2; b < around.y + around.d / 2; b += 1000) {
      const tile = `carreaux/${a / 1000}_${b / 1000}.json`;
      if (!existsSync(join(DATA, tile))) missing.add(tile);
    }
  }
  assert.deepEqual([...missing], []);
});
test('the large towns have their village, and the halts that have none are not on the map', () => {
  const { without } = drawCountry(), places = new Set(halts.filter(({ city }) => city).map(({ place }) => place));
  assert.deepEqual(read('villes.json').map(({ name }) => name).filter((name) => !places.has(name)), ['Ajaccio']); // on no line
  assert.ok(without.length < 20, without.join(', '));
});
