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
