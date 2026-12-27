// Repository check, run by .githooks/pre-push: `node outils/check.mjs`.
// Needs git, node 22, python3 and the dependencies installed by `npm ci`: no network.
// Checks every tracked file, then runs the game's tests (commun, serveur, moteur, the deploy tools, fabrique) and the type check.
// shortcut: reads the working tree, not the pushed commits; check a clean export if a push ever slips through.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, extname, join } from 'node:path';

const MAX_BYTES = 2_000_000;
// Brackets keep these patterns from matching their own source.
const SIGNED_URL = /assets[.]meshy[.]ai|Signature[=]|(?<![A-Za-z])sign[=]/;

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 1 << 26 });
const root = git('rev-parse', '--show-toplevel').trimEnd();
const files = git('-C', root, 'ls-files', '-z').split('\0').filter(Boolean);

const problems = [];
const report = (file, cause, fix) => problems.push(`${file}\n  cause: ${cause}\n  fix:   ${fix}`);

// Last "XxxError: ..." line of a tool's output, with the line number it points at.
function syntaxError({ error, stderr }) {
  if (error) return error.message;
  const line = stderr.match(/(?:\[stdin\]:|, line )(\d+)/)?.[1];
  const message = stderr.match(/^.*Error: .*$/gm)?.at(-1) ?? stderr.trim();
  return line ? `line ${line}, ${message}` : message;
}

function checkJavaScript(file, content) {
  // Through stdin: `node --check file.js` accepts a broken ES module when no package.json says "module".
  const type = extname(file) === '.cjs' ? 'commonjs' : 'module';
  const run = spawnSync(process.execPath, ['--check', `--input-type=${type}`], { input: content, encoding: 'utf8' });
  if (run.status !== 0) report(file, syntaxError(run), 'correct the JavaScript syntax (.js and .mjs are ES modules, .cjs is CommonJS)');
}

function checkPython(file) {
  const run = spawnSync('python3', ['-m', 'py_compile', join(root, file)], {
    encoding: 'utf8',
    env: { ...process.env, PYTHONPYCACHEPREFIX: pycache },
  });
  if (run.status !== 0) report(file, syntaxError(run), 'correct the Python syntax (python3 must be installed)');
}

function checkGlb(file, content) {
  let json;
  try {
    if (content.toString('latin1', 0, 4) !== 'glTF') throw new Error('no glTF signature');
    json = content.toString('utf8', 20, 20 + content.readUInt32LE(12));
    JSON.parse(json);
  } catch (error) {
    report(file, `unreadable GLB header: ${error.message}`, 'export the model again');
    return;
  }
  if (/mixamorig/i.test(json)) report(file, "contains Meshy's skeleton (mixamorig bones), which may not be republished", 'untrack it (git rm --cached) and use the house skeleton');
  if (SIGNED_URL.test(json)) report(file, 'contains a signed Meshy URL', 'remove the URL from the model metadata');
}

function runTool(name, fix, command, ...args) {
  const run = spawnSync(command, args, { cwd: root, encoding: 'utf8', env: { ...process.env, PYTHONPYCACHEPREFIX: pycache } });
  if (run.status === 0) return;
  // On failure node's spec reporter repeats the failing tests at the end: keep only that part.
  report(name, run.error?.message ?? `${run.stdout}${run.stderr}`.split('failing tests:').at(-1).trim(), fix);
}

function checkGame() {
  if (existsSync(join(root, 'node_modules'))) {
    runTool('npm test', 'correct the code or the test', process.execPath, '--run', 'test');
    runTool('tsc --noEmit', 'correct the types', process.execPath, 'node_modules/typescript/bin/tsc', '--noEmit');
  } else {
    report('node_modules/', 'dependencies not installed', 'npm ci');
  }
  // unittest exits with 5 when it finds no test.
  if (readdirSync(join(root, 'fabrique/tests'), { recursive: true }).some((file) => /^test_.*\.py$/.test(basename(file)))) {
    runTool('fabrique/tests', 'correct the code or the test', 'python3', '-m', 'unittest', 'discover', '-s', 'fabrique/tests', '-t', '.');
  }
}

const pycache = mkdtempSync(join(tmpdir(), 'hyperbzz-check-'));
try {
  for (const file of files) {
    if (/(^|\/)(bruts|node_modules)\//.test(file)) report(file, 'tracked under bruts/ or node_modules/', 'untrack it: git rm --cached');
    if (basename(file).includes('rig-meshy')) report(file, "tracked file named after Meshy's skeleton (rig-meshy)", 'untrack it: git rm --cached');

    let content;
    try {
      content = readFileSync(join(root, file));
    } catch (error) {
      report(file, `tracked but unreadable (${error.code})`, 'restore the file, or commit its deletion');
      continue;
    }
    if (content.length > MAX_BYTES) report(file, `${(content.length / 1e6).toFixed(1)} MB, over the 2 MB limit`, 'shrink it, or keep it out of git');

    const extension = extname(file).toLowerCase();
    if (['.js', '.mjs', '.cjs'].includes(extension)) checkJavaScript(file, content);
    if (extension === '.py') checkPython(file);
    if (extension === '.glb') checkGlb(file, content);
    if (extension === '.json') {
      try {
        JSON.parse(content);
      } catch (error) {
        report(file, error.message, 'correct the JSON');
      }
    }
    if (!content.includes(0)) {
      const line = content.toString().split('\n').findIndex((text) => SIGNED_URL.test(text)) + 1;
      if (line) report(file, `line ${line}, signed Meshy URL`, 'remove the URL: it gives access to a private file');
    }
  }
  if (files.includes('package.json')) checkGame(); // absent from the bare repositories of check.test.mjs
} finally {
  rmSync(pycache, { recursive: true });
}

if (problems.length) {
  console.error(`${problems.join('\n')}\n\ncheck: ${problems.length} problem(s) in ${files.length} tracked files`);
  process.exit(1);
}
console.log(`check: ${files.length} tracked files, all good`);
