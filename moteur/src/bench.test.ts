import assert from 'node:assert/strict';
import test from 'node:test';
import { FrameTimes } from './bench.ts';

test('median, 95th percentile, longest and slow frames of a flight', () => {
  const times = new FrameTimes();
  assert.equal(times.quantile(0.5), 0);
  for (let i = 0; i < 94; i++) times.push(16.7);
  for (const ms of [33.3, 33.3, 33.3, 50, 50.1, 2400]) times.push(ms);
  assert.deepEqual([times.quantile(0.5), times.quantile(0.95), times.longest, times.slow, times.count], [16.7, 33.3, 2400, 2, 100]);
});
