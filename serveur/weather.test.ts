import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { join } from 'node:path';
import test, { after, mock } from 'node:test';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import { CALM, parseOpenMeteo, type WeatherSeries } from '../commun/weather.ts';
import answer from './scenarios/vent-de-face.json' with { type: 'json' };
import { freshDatabase } from './database.fake.ts';
import { openStore } from './store.ts';
import { openMeteo, recorded, takeSpent, weatherCache } from './weather.ts';

// A stand-in for Open-Meteo.
let status = 200, body: unknown = answer, cost: Record<string, string> = {};
const asked: string[] = [];
const service = createServer((request, response) => { asked.push(request.url!); response.writeHead(status, cost).end(JSON.stringify(body)); }).listen(0, '127.0.0.1');
await once(service, 'listening');
after(() => { service.close(); service.closeAllConnections(); });
process.env.OPEN_METEO_URL = `http://127.0.0.1:${(service.address() as AddressInfo).port}/v1/forecast`;

test("the call is E4's, for the cell and nothing else", async () => {
  delete process.env.OPEN_METEO_KEY;
  assert.deepEqual(await openMeteo('45.7,4.9'), parseOpenMeteo(answer, '45.7,4.9'));
  const { pathname, searchParams } = new URL(asked.at(-1)!, 'http://localhost');
  assert.equal(pathname, '/v1/forecast');
  assert.deepEqual(Object.fromEntries(searchParams), {
    latitude: '45.7', longitude: '4.9', models: 'meteofrance_seamless', past_hours: '240', forecast_hours: '48', timezone: 'UTC',
    hourly: 'temperature_2m,precipitation,snowfall,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,weather_code',
  });
});
test('what the service counts is added up, a refused call too', async () => {
  takeSpent();
  await openMeteo('45.7,4.9'); // no header: one call
  cost = { 'X-RateLimit-Cost': '2.5' }; await openMeteo('45.7,4.9');
  status = 429; await assert.rejects(openMeteo('45.7,4.9'));
  status = 200; cost = {};
  assert.deepEqual([takeSpent(), takeSpent()], [{ calls: 3, cost: 6 }, { calls: 0, cost: 0 }]);
});
test('a key goes with the call, never into an error', async () => {
  process.env.OPEN_METEO_KEY = 'a-key';
  await openMeteo('45.7,4.9');
  assert.equal(new URL(asked.at(-1)!, 'http://localhost').searchParams.get('apikey'), 'a-key');
  status = 429; body = { error: true, reason: 'too many requests' };
  await assert.rejects(openMeteo('45.7,4.9'), (error: Error) => /45\.7,4\.9.*429/.test(error.message) && !error.message.includes('a-key'));
  status = 200;
  await assert.rejects(openMeteo('45.7,4.9'), /too many requests/);
  delete process.env.OPEN_METEO_KEY;
});

const T0 = Date.parse('2026-06-21T07:52Z'), TOP = Date.parse('2026-06-21T07:00Z');

test('a recording starts now, and repeats both ways', async () => {
  let t = T0;
  const source = recorded(join(import.meta.dirname, 'scenarios/vent-de-face.json'), () => t), { hours } = parseOpenMeteo(answer, 'x');
  const first = await source('45.8,4.8');
  assert.deepEqual([first.cell, first.start, first.hours.length], ['45.8,4.8', TOP - 10 * DAY, 288]);
  assert.deepEqual(first.hours[240], hours[0]);
  assert.deepEqual([first.hours[239], first.hours[287]], [hours[71], hours[47]]);
  t += 3 * HOUR; // asked again later, it goes on: every hour keeps its weather
  const second = await source('45.8,4.8');
  assert.equal(second.start, first.start + 3 * HOUR);
  assert.deepEqual(second.hours.slice(0, -3), first.hours.slice(3));
});

// A source that counts, and fails on demand.
function counting(t: () => number) {
  const calls: string[] = [], down = new Set<string>();
  let running = 0, most = 0;
  const source = async (cell: string): Promise<WeatherSeries> => {
    calls.push(cell); most = Math.max(most, ++running);
    await new Promise(setImmediate);
    running--;
    if (down.has(cell) || down.has('all')) throw new Error(`${cell}: down`);
    return { cell, start: Math.floor(t() / HOUR) * HOUR - 10 * DAY, hours: Array(288).fill({ ...CALM, windSpeed: calls.length }) };
  };
  return { source, calls, down, most: () => most };
}
const log = mock.method(console, 'error', () => {});

test('a cell is asked once every three hours, even by two at once, even after a restart', async () => {
  let t = T0;
  const store = await openStore(await freshDatabase()), now = () => t, { source, calls } = counting(now), cache = await weatherCache({ store, source, now });
  assert.equal(cache.at('45.8,4.8', T0), null);
  await Promise.all([cache.load(['45.8,4.8']), cache.load(['45.8,4.8', '45.7,4.8'])]);
  assert.deepEqual(calls, ['45.8,4.8', '45.7,4.8']);
  t += 179 * MINUTE;
  await cache.load(['45.8,4.8']);
  const reopened = await weatherCache({ store, source, now });
  await reopened.load(['45.8,4.8']);
  assert.equal(calls.length, 2);
  assert.equal(reopened.at('45.8,4.8', t)?.windSpeed.toFixed(6), '1.000000');
  t += MINUTE;
  await reopened.load(['45.8,4.8']);
  assert.equal(calls.length, 3);
  assert.equal(reopened.at('45.8,4.8', t)?.windSpeed.toFixed(6), '3.000000');
});
test('outside its hours a cell says nothing', async () => {
  const now = () => T0, cache = await weatherCache({ store: await openStore(await freshDatabase()), source: counting(now).source, now });
  await cache.load(['45.8,4.8']);
  assert.ok(cache.at('45.8,4.8', TOP - 10 * DAY) && cache.at('45.8,4.8', TOP + 48 * HOUR - 1));
  assert.deepEqual([cache.at('45.8,4.8', TOP - 10 * DAY - 1), cache.at('45.8,4.8', TOP + 48 * HOUR)], [null, null]);
});
test('the hours before an instant: ten days at most, the one that runs included, and nothing of the forecast', async () => {
  const now = () => T0, cache = await weatherCache({ store: await openStore(await freshDatabase()), source: counting(now).source, now }), before = (t: number) => cache.before('45.8,4.8', t).length;
  await cache.load(['45.8,4.8']);
  assert.deepEqual([before(TOP), before(TOP + 1), before(TOP + 10 * HOUR), before(TOP - 230 * HOUR), before(TOP - 11 * DAY)], [240, 240, 240, 10, 0]);
  assert.deepEqual([cache.before('45.8,4.8', TOP + 1).at(-1), cache.before('45.7,4.8', TOP)], [cache.at('45.8,4.8', TOP), []]);
});
test('many cells: five calls at a time', async () => {
  const now = () => T0, { source, calls, most } = counting(now), cache = await weatherCache({ store: await openStore(await freshDatabase()), source, now });
  const cells = Array.from({ length: 41 }, (_, i) => `45.0,${i}`);
  await Promise.all([cache.load(cells), cache.load(cells.slice(20))]);
  assert.deepEqual([calls.length, most()], [41, 5]);
});
test('service down: it is left alone for five minutes, and the last forecast stays', async () => {
  let t = T0;
  const now = () => t, { source, calls, down } = counting(now), cache = await weatherCache({ store: await openStore(await freshDatabase()), source, now });
  const cells = Array.from({ length: 12 }, (_, i) => `45.0,${i}`);
  await cache.load(cells);
  t += 3 * HOUR; down.add('all'); calls.length = 0; log.mock.resetCalls();
  await cache.load(cells); await cache.load(cells);
  assert.equal(calls.length, 5); // the first five failed: the seven others were not tried
  assert.ok(cells.every(cell => cache.at(cell, t)));
  assert.equal(log.mock.callCount(), 1); // the same fault, five cells
  t += 5 * MINUTE; down.clear();
  await cache.load(cells);
  assert.equal(calls.length, 17);
});
test('the log says why the network failed, never the address called', async () => {
  const gone = createServer().listen(0, '127.0.0.1'), before = process.env.OPEN_METEO_URL;
  await once(gone, 'listening');
  process.env.OPEN_METEO_URL = `http://127.0.0.1:${(gone.address() as AddressInfo).port}/v1/forecast`; process.env.OPEN_METEO_KEY = 'a-key';
  gone.close(); await once(gone, 'close');
  log.mock.resetCalls();
  await (await weatherCache({ store: await openStore(await freshDatabase()), source: openMeteo, now: () => T0 })).load(['45.8,4.8']);
  process.env.OPEN_METEO_URL = before; delete process.env.OPEN_METEO_KEY;
  assert.deepEqual(log.mock.calls.map(call => call.arguments), [['weather 45.8,4.8: fetch failed (ECONNREFUSED)']]);
});
test('one bad cell does not hold the others back', async () => {
  const now = () => T0, { source, calls, down } = counting(now), cache = await weatherCache({ store: await openStore(await freshDatabase()), source, now });
  const cells = Array.from({ length: 12 }, (_, i) => `45.0,${i}`);
  down.add('45.0,0');
  await cache.load(cells); await cache.load(cells);
  assert.equal(calls.length, 12);
  assert.deepEqual(cells.filter(cell => !cache.at(cell, T0)), ['45.0,0']);
});
