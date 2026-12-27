import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import headwind from '../serveur/scenarios/vent-de-face.json' with { type: 'json' };
import snowy from '../serveur/scenarios/neige.json' with { type: 'json' };
import { snowDepths } from './snow.ts';
import { HOUR } from './sun.ts';
import { CALM, cellOf, groundSpeed, headwind as against, parseOpenMeteo, weatherAt, type Weather, type WeatherSeries } from './weather.ts';

const START = Date.parse('2026-06-21T00:00Z'), HALF_PAST = START + HOUR / 2;
const wind = (windSpeed: number, windFrom: number): Weather => ({ ...CALM, windSpeed, windFrom });
const series = (hours: Weather[]): WeatherSeries => ({ cell: '45.8,4.8', start: START, hours });

test('tailwind, headwind and floor', () => {
  assert.equal(Math.round(groundSpeed(wind(36, 337), 157)), 61);
  assert.equal(Math.round(groundSpeed(wind(15, 157), 157)), 10);
  assert.equal(groundSpeed(wind(54.7, 157), 157), 5);
  assert.equal(groundSpeed(CALM, 157), 25);
});
test('the part of the wind against her: negative when it pushes', () => {
  assert.equal(against(wind(15, 157), 157), 15);
  assert.equal(against(wind(15, 337), 157), -15);
  assert.ok(Math.abs(against(wind(15, 247), 157)) < 1e-9);
});
test('wind turns through north, not through south', () => {
  const w = weatherAt(series([wind(10, 350), wind(10, 10)]), HALF_PAST);
  assert.ok(Math.abs(w.windSpeed - 9.85) < 0.01 && Math.min(w.windFrom, 360 - w.windFrom) < 0.1);
});
test('the rest is mixed too, but the code is the one of the hour', () => {
  const w = weatherAt(series([{ ...CALM, temperature: 10, code: 3 }, { ...CALM, temperature: 14, code: 95 }]), START + HOUR / 4);
  assert.deepEqual([w.temperature, w.code], [11, 3]);
});
test('a series covers its last hour, and nothing beyond', () => {
  const two = series([wind(10, 90), wind(20, 90)]), last = weatherAt(two, START + 2 * HOUR - 1);
  assert.ok(Math.abs(last.windSpeed - 20) < 1e-9 && Math.abs(last.windFrom - 90) < 1e-9);
  assert.throws(() => weatherAt(two, START + 2 * HOUR), RangeError);
  assert.throws(() => weatherAt(two, START - 1), RangeError);
});
test('a cell is a tenth of a degree, latitude first', () => {
  assert.equal(cellOf(5.98, 43.84), '43.8,6.0');
  assert.equal(cellOf(-0.04, 44), '44.0,0.0'); // one cell on both sides of Greenwich
});
test('an Open-Meteo answer becomes a series', () => {
  const read = parseOpenMeteo(headwind, '45.7,4.9');
  assert.deepEqual([read.cell, read.start, read.hours.length], ['45.7,4.9', Date.parse('2026-12-18T00:00Z'), 72]);
  assert.deepEqual(read.hours[24 + 15], { temperature: 11.3, precipitation: 0.2, snowfall: 0, snowDepth: 0, cloudCover: 100, windSpeed: 20.9, windFrom: 201, gusts: 43.2, code: 51 });
});
test('a series says how much snow lies on the ground, hour by hour', () => {
  const { hours } = parseOpenMeteo(snowy, '48.8,2.3'), depths = hours.map(hour => hour.snowDepth);
  assert.deepEqual(depths, snowDepths(hours));
  assert.ok(Math.max(...depths) > 0.1, String(Math.max(...depths)));
});
test('every recorded scenario is three whole days', () => {
  const folder = new URL('../serveur/scenarios/', import.meta.url), files = readdirSync(folder).filter(file => file.endsWith('.json'));
  assert.ok(files.length > 0);
  for (const file of files) assert.equal(parseOpenMeteo(JSON.parse(readFileSync(new URL(file, folder), 'utf8')), file).hours.length, 72);
});
test('an answer with a hole, a missing column, another clock or an error is refused', () => {
  const broken = (change: (answer: any) => void) => { const answer = structuredClone(headwind); change(answer); return () => parseOpenMeteo(answer, 'x'); };
  assert.throws(broken(a => { a.hourly.wind_speed_10m[5] = null; }), /wind_speed_10m/);
  assert.throws(broken(a => { a.hourly.weather_code.pop(); }), /weather_code/);
  assert.throws(broken(a => { delete a.hourly.cloud_cover; }), /cloud_cover/);
  assert.throws(broken(a => { a.hourly.time.splice(5, 1); }), /time/);
  assert.throws(broken(a => { a.utc_offset_seconds = 3600; }), /UTC/);
  assert.throws(() => parseOpenMeteo({ error: true, reason: 'too many requests' }, 'x'), /too many requests/);
  assert.throws(() => parseOpenMeteo(null, 'x'));
});
