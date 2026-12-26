// Proves that check.mjs turns red for each kind of fault: `node --test outils/check.test.mjs`.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';

function glb(json) {
  const body = Buffer.from(JSON.stringify(json));
  const header = Buffer.alloc(20);
  header.write('glTF');
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(20 + body.length, 8);
  header.writeUInt32LE(body.length, 12);
  header.write('JSON', 16);
  return Buffer.concat([header, body]);
}

function check(file, content) {
  const repo = mkdtempSync(join(tmpdir(), 'hyperbzz-test-'));
  try {
    mkdirSync(dirname(join(repo, file)), { recursive: true });
    writeFileSync(join(repo, file), content);
    execFileSync('git', ['init', '-q'], { cwd: repo });
    execFileSync('git', ['add', '-f', '.'], { cwd: repo });
    return spawnSync(process.execPath, [join(import.meta.dirname, 'check.mjs')], { cwd: repo, encoding: 'utf8' });
  } finally {
    rmSync(repo, { recursive: true });
  }
}

const red = [
  ['a.js', 'import x from "./x.js";\nconst y = ;', /line 2, SyntaxError/],
  ['a.mjs', 'export const = 1;', /SyntaxError/],
  ['a.cjs', 'import x from "x";', /SyntaxError/],
  ['a.py', 'ok = 1\ndef f(:\n', /line 2, SyntaxError/],
  ['a.json', '{"a": 1,}', /correct the JSON/],
  ['x/bruts/a.txt', 'raw', /under bruts/],
  ['node_modules/a.txt', 'dep', /under bruts\/ or node_modules/],
  ['x/rig-meshy-bee.txt', 'rig', /named after Meshy's skeleton/],
  ['a.glb', glb({ nodes: [{ name: 'mixamorig:Hips' }] }), /mixamorig bones/],
  ['broken.glb', 'nope', /unreadable GLB/],
  ['host.md', `https://${'assets'}.meshy.ai/a.glb`, /signed Meshy URL/],
  ['signature.md', `https://example.org/a?${'Signature'}=abc`, /signed Meshy URL/],
  ['sign.md', `https://example.org/a?${'sign'}=abc`, /signed Meshy URL/],
  ['big.bin', Buffer.alloc(2_000_001), /over the 2 MB limit/],
];
for (const [file, content, message] of red) {
  test(`red: ${file}`, () => {
    const run = check(file, content);
    assert.equal(run.status, 1);
    assert.match(run.stderr, message);
    assert.match(run.stderr, /: 1 problem/);
  });
}

const green = [
  ['a.js', 'import x from "./x.js";\nawait x;'],
  ['a.cjs', 'const x = require("x");'],
  ['a.py', 'ok = 1\n'],
  ['a.glb', glb({ nodes: [{ name: 'pelvis' }] })],
  ['design.html', '<p data-design="1">'],
];
for (const [file, content] of green) {
  test(`green: ${file}`, () => assert.equal(check(file, content).status, 0));
}
