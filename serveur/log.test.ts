import assert from 'node:assert/strict';
import test, { mock } from 'node:test';
import { HOUR } from '../commun/sun.ts';
import { createLog } from './log.ts';

test('a fault that lasts: whole the first time, then a count once an hour', () => {
  mock.timers.enable({ apis: ['setTimeout'] });
  const said = mock.method(console, 'error', () => {}), log = createLog();
  const printed = () => said.mock.calls.map(call => call.arguments[0]);
  for (let i = 0; i < 60; i++) { log('tick: disk full', `tick, hive ${i}: disk full, and its stack`); if (!i) log('tick: other', 'another one'); }
  assert.deepEqual(printed(), ['tick, hive 0: disk full, and its stack', 'another one']);
  mock.timers.tick(HOUR);
  assert.deepEqual(printed().slice(2), ['tick: disk full: 59 more in the last hour']); // nothing about the one seen once
  log('tick: disk full', 'it lasts');
  assert.deepEqual(printed().slice(3), ['it lasts']);
  mock.timers.tick(10 * HOUR);
  assert.equal(said.mock.callCount(), 4);
  said.mock.restore(); mock.timers.reset();
});
