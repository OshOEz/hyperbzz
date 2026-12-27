// Proves that check.mjs turns red for each kind of fault: `node --test outils/check.test.mjs`.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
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

const root = dirname(import.meta.dirname);

function checkRepo(files, installed = false) {
  const repo = mkdtempSync(join(tmpdir(), 'hyperbzz-test-'));
  try {
    for (const [file, content] of Object.entries(files)) {
      mkdirSync(dirname(join(repo, file)), { recursive: true });
      writeFileSync(join(repo, file), content);
    }
    execFileSync('git', ['init', '-q'], { cwd: repo });
    execFileSync('git', ['add', '-f', '.'], { cwd: repo });
    if (installed) symlinkSync(join(root, 'node_modules'), join(repo, 'node_modules'), 'dir');
    // With NODE_TEST_CONTEXT set, a nested `node --test` skips its files and exits with 0.
    const { NODE_TEST_CONTEXT, ...env } = process.env;
    return spawnSync(process.execPath, [join(import.meta.dirname, 'check.mjs')], { cwd: repo, encoding: 'utf8', env });
  } finally {
    rmSync(repo, { recursive: true });
  }
}

const check = (file, content) => checkRepo({ [file]: content });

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

const game = {
  'package.json': readFileSync(join(root, 'package.json')),
  'tsconfig.json': readFileSync(join(root, 'tsconfig.json')),
  'commun/a.test.ts': "import test from 'node:test';\ntest('fine', () => {});",
  'fabrique/__init__.py': '',
  'fabrique/tests/__init__.py': '',
};
const pythonTest = (body) => `import unittest\n\nclass T(unittest.TestCase):\n    def test_a(self):\n        ${body}\n`;

test('green: game with passing tests', () => {
  assert.equal(checkRepo(game, true).status, 0); // no Python test yet
  assert.equal(checkRepo({ ...game, 'fabrique/tests/test_a.py': pythonTest('pass') }, true).status, 0);
});
const redGame = [
  ['dependencies not installed', {}, false, /dependencies not installed\n {2}fix: {3}npm ci/],
  ['failing TypeScript test', { 'commun/a.test.ts': "import test from 'node:test';\ntest('broken', () => { throw new Error('no'); });" }, true, /^npm test\n[^]*broken/],
  ['wrong type', { 'commun/a.ts': "export const a: number = 'a';" }, true, /^tsc --noEmit\n[^]*commun\/a\.ts/],
  ['failing Python test', { 'fabrique/tests/test_a.py': pythonTest('self.fail("no")') }, true, /^fabrique\/tests\n[^]*test_a/],
];
for (const [name, files, installed, message] of redGame) {
  test(`red: ${name}`, () => {
    const run = checkRepo({ ...game, ...files }, installed);
    assert.equal(run.status, 1);
    assert.match(run.stderr, message);
    assert.match(run.stderr, /: 1 problem/);
  });
}
