// What the capture tool refuses before it opens a browser. The pictures themselves are looked at, not tested.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import test from 'node:test';

test('a line that is not a folder name is refused, as in the address of the page', () => {
  for (const line of ['../../secret', 'a/b', 'Paris', '']) {
    const run = spawnSync(process.execPath, [join(import.meta.dirname, 'capture.mjs'), '--page', 'mesure', '--km', '1', '--ligne', line], { encoding: 'utf8', env: { ...process.env, CHROMIUM: '/nowhere' } });
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, /--ligne wants/, line);
  }
});

test('a line that would not be the one in the pictures, or could never pass, is refused', () => {
  const said = (...options) => spawnSync(process.execPath, [join(import.meta.dirname, 'capture.mjs'), '--ligne', 'chartres-paris', ...options], { encoding: 'utf8', env: { ...process.env, CHROMIUM: '/nowhere' } }).stderr;
  for (const options of [['--page', 'demo'], ['--page', 'demo', '--vue', 'tunnel'], ['--parcours', 'matin']]) assert.match(said(...options), /only know lyon-valensole/, options.join(' '));
  assert.match(said('--page', 'mesure'), /--ligne wants --km or --tous-les/);
  // An address given: no server is started, and there is no browser to open.
  for (const options of [['--km', '1'], ['--tous-les', '5km'], ['--veille']]) assert.match(said('--page', 'mesure', '--url', 'http://127.0.0.1:9', ...options), /\/nowhere/, options.join(' '));
});
