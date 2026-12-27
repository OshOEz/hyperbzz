import assert from 'node:assert/strict';
import test from 'node:test';
import type { Line } from '../../commun/line.ts';
import { FrameTimes, LongFrames, stretchAt } from './bench.ts';

test('median, 95th percentile, longest and slow frames of a flight', () => {
  const times = new FrameTimes();
  assert.equal(times.quantile(0.5), 0);
  for (let i = 0; i < 94; i++) times.push(16.7);
  for (const ms of [33.3, 33.3, 33.3, 50, 50.1, 2400]) times.push(ms);
  assert.deepEqual([times.quantile(0.5), times.quantile(0.95), times.longest, times.slow, times.count], [16.7, 33.3, 2400, 2, 100]);
});

const nothing = { tiles: [], preparing: [], kinds: [] }, frame = (ms: number, back = false) => ({ at: 1, speed: 1, km: 312.4, ms, back });
test('a long frame names what came with it, or with the picture before', () => {
  const log = new LongFrames(), tile = { key: '939_6309', level: 0 as const };
  log.push(nothing, frame(16));
  log.push({ tiles: [tile], preparing: [], kinds: ['trees'] }, frame(120));
  log.push(nothing, frame(50));
  assert.deepEqual([log.longest, log.more], [[{ ...frame(120), tiles: [tile], preparing: [], kinds: ['trees'] }], 0]);
  log.push({ tiles: [tile], preparing: [], kinds: [] }, frame(16)); // the next interval holds the work of this picture
  log.push({ tiles: [], preparing: [], kinds: ['water'] }, frame(80));
  log.push(nothing, frame(70));
  log.push(nothing, frame(60, true));
  assert.deepEqual(log.longest.map(f => [f.ms, f.tiles.length, f.kinds, f.back]), [[120, 1, ['trees'], false], [80, 1, ['water'], false], [70, 0, ['water'], false], [60, 0, [], true]]);
});
test('a picture that is not measured gives no row, but its news count for the next one', () => {
  const log = new LongFrames();
  log.push({ tiles: [], preparing: [], kinds: ['bee'] });
  assert.equal(log.longest.length, 0);
  log.push(nothing, frame(90));
  assert.deepEqual(log.longest[0].kinds, ['bee']);
});
test('forty long frames give the thirty longest, and ten more', () => {
  const log = new LongFrames();
  for (let i = 0; i < 40; i++) log.push(nothing, frame(51 + (i * 7) % 40));
  assert.deepEqual([log.longest.map(f => f.ms), log.more], [Array.from({ length: 30 }, (_, i) => 90 - i), 10]);
});

test('the measure flies the last six kilometres, or six from the kilometre asked, and never past the end', () => {
  const at = (km: string | null) => { const { start, length } = stretchAt({ length: 317_804.8 } as Line, km); return [start, Math.round(length)]; };
  assert.deepEqual(at(null), [311_804.8, 6000]);
  assert.deepEqual(at('0'), [0, 6000]);
  assert.deepEqual(at('120.5'), [120_500, 6000]);
  assert.deepEqual(at('315'), [315_000, 2805]);
  for (const beyond of ['400', 'Infinity']) assert.deepEqual(at(beyond), [316_804.8, 1000]);
  for (const wrong of ['-3', 'Lyon', '']) assert.deepEqual(at(wrong), [0, 6000]);
});
