import assert from 'node:assert/strict';
import test from 'node:test';
import { DAY, HOUR, MINUTE, sunAt, sunTimes } from './sun.ts';

const near = (t: number, expected: string) => assert.ok(Math.abs(t - Date.parse(expected)) <= 2 * MINUTE, `${new Date(t).toISOString()}, expected ${expected}`);

test('sunrise and sunset at both ends of the line, on both solstices', () => {
  for (const [lon, lat, day, rise, set] of [
    [4.832, 45.7578, '2026-06-21', '03:51', '19:35'], [4.832, 45.7578, '2026-12-21', '07:19', '15:59'],
    [5.98, 43.84, '2026-06-21', '03:54', '19:22'], [5.98, 43.84, '2026-12-21', '07:07', '16:02'],
  ] as const) {
    const { sunrise, sunset } = sunTimes(lon, lat, Date.parse(`${day}T12:00Z`));
    near(sunrise, `${day}T${rise}Z`); near(sunset, `${day}T${set}Z`);
  }
});

test('both times are the outermost instants of the day', () => {
  const { sunrise, sunset } = sunTimes(5.98, 43.84, Date.parse('2026-12-21T12:00Z')), up = (t: number) => sunAt(5.98, 43.84, t).elevation >= -0.833;
  assert.deepEqual([sunrise - 1, sunrise, sunset, sunset + 1].map(up), [false, true, true, false]);
});

test('every instant of a solar day gives the same times, and the next day begins at solar midnight', () => {
  const noon = Date.parse('2026-06-21T11:43Z'), times = sunTimes(4.832, 45.7578, noon);
  for (const hours of [-11.9, -8, 5, 11.9]) assert.deepEqual(sunTimes(4.832, 45.7578, noon + hours * HOUR), times);
  near(sunTimes(4.832, 45.7578, noon + 12.1 * HOUR).sunrise, '2026-06-22T03:51Z');
  assert.ok(sunTimes(4.832, 45.7578, noon + DAY).sunrise > times.sunset);
});

test('the sun is high in the south at noon, east in the morning, west in the evening', () => {
  const noon = sunAt(5.98, 43.84, Date.parse('2026-07-01T12:00Z'));
  assert.ok(Math.abs(noon.elevation - 68.8) < 0.1 && Math.abs(noon.azimuth - 192.8) < 0.3, JSON.stringify(noon));
  assert.ok(Math.abs(sunAt(5.98, 43.84, Date.parse('2026-03-20T06:00Z')).azimuth - 90) < 5);
  assert.ok(Math.abs(sunAt(5.98, 43.84, Date.parse('2026-03-20T17:30Z')).azimuth - 270) < 5);
});
