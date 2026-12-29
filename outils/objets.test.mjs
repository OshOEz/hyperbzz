import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { build, fileOf, IDS } from './objets.mjs';

test('each object written by code is light, and its file is what its code makes', async () => {
  assert.ok(IDS.length);
  for (const id of IDS) {
    const { file, triangles } = await build(id);
    assert.ok(triangles <= 1000 && file.length <= 40 * 1024, `${id}: ${triangles} triangles, ${file.length} bytes`);
    assert.ok(file.equals(readFileSync(fileOf(id))), `${id}: run node outils/objets.mjs ${id}`);
  }
});
