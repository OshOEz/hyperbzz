// Proves what deployer.mjs sends, starts and takes back, in a folder of this machine: `node --test outils/deployer.test.mjs`. No ssh.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, readlinkSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test, { after } from 'node:test';
import { setTimeout as sleep } from 'node:timers/promises';

for (const name of Object.keys(process.env)) if (name.startsWith('GIT_')) delete process.env[name]; // set by the push that runs the tests: they name the real repository
const work = mkdtempSync(join(tmpdir(), 'hyperbzz-deployer-test-')), repo = join(work, 'depot');
after(() => rmSync(work, { recursive: true }));
const write = (path, content) => { mkdirSync(dirname(join(repo, path)), { recursive: true }); writeFileSync(join(repo, path), content); };
const git = (...args) => execFileSync('git', ['-C', repo, '-c', 'user.name=test', '-c', 'user.email=test@example.org', '-c', 'core.hooksPath=/dev/null', ...args], { encoding: 'utf8' });
// One dependency that comes without a network, and one for the builds that would not come.
write('package/package.json', '{"name":"needed","version":"1.0.0"}'); mkdirSync(join(repo, 'commun')); execFileSync('tar', ['-czf', 'commun/needed.tgz', 'package'], { cwd: repo }); rmSync(join(repo, 'package'), { recursive: true });
const needs = { dependencies: { needed: 'file:commun/needed.tgz' }, devDependencies: { tool: 'file:nowhere.tgz' } };
write('package-lock.json', JSON.stringify({ lockfileVersion: 3, packages: { '': needs, 'node_modules/needed': { version: '1.0.0', resolved: 'file:commun/needed.tgz' }, 'node_modules/tool': { version: '1.0.0', resolved: 'file:nowhere.tgz', dev: true } } }));
write('package.json', JSON.stringify({ type: 'module', ...needs, scripts: { build: 'mkdir -p moteur/dist && echo "<p>built" > moteur/dist/index.html' } }));
write('.gitignore', '.env\n*.sqlite\nmoteur/dist/\n');
write('.env', 'HYPERBZZ_PEPPER=the-pepper');
write('serveur/hyperbzz.sqlite', 'a hive');
for (const path of ['commun/a.ts', 'serveur/main.ts', 'serveur/main.test.ts', 'serveur/main.fake.ts', 'serveur/scenarios/calme.json', 'referentiel/a.json', 'moteur/index.html', 'traductions/fr.json', 'outils/hyperbzz.service', 'docs/a.md']) write(path, 'one');
copyFileSync(join(import.meta.dirname, 'deployer.mjs'), join(repo, 'outils/deployer.mjs'));
execFileSync('git', ['init', '-q', repo]); git('add', '.'); git('commit', '-qm', 'one');

// The tool waits 15 seconds for a server: here a second is nothing.
write('../sans-attente/sleep', '#!/bin/sh\n'); chmodSync(join(work, 'sans-attente/sleep'), 0o755);
const run = (...args) => { const { status, stdout, stderr } = spawnSync(process.execPath, [join(repo, 'outils/deployer.mjs'), ...args], { encoding: 'utf8', env: { ...process.env, HYPERBZZ_CIBLE: '', PATH: `${join(work, 'sans-attente')}:${process.env.PATH}` } }); return { status, said: stdout + stderr }; };
const here = process.platform === 'linux' ? test : test.skip; // the scripts it runs need GNU tools
const target = (name) => { const folder = join(work, name); mkdirSync(folder); return folder; };
const change = (content) => { write('serveur/main.ts', content); git('commit', '-qam', content); };
const served = (folder) => readFileSync(join(folder, 'actuelle/serveur/main.ts'), 'utf8');

here('what leaves: the game, and nothing private', () => {
  const folder = target('envoi'), { status, said } = run('--vers', folder);
  assert.equal(status, 0, said);
  assert.match(said, /not started/);
  const files = readdirSync(join(folder, 'actuelle/'), { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => entry.name).sort();
  assert.deepEqual(files, ['.package-lock.json', 'a.json', 'a.ts', 'hyperbzz.service', 'index.html', 'main.ts', 'needed.tgz', 'package-lock.json', 'package.json', 'package.json']);
  assert.deepEqual(readdirSync(join(folder, 'actuelle/node_modules')).filter((name) => name !== '.package-lock.json'), ['needed']);
  assert.ok(!said.includes('the-pepper'));
});
here('whatever the umask here, the user of the service can read what arrives', () => {
  const before = process.umask(0o077), folder = target('umask'), { status, said } = run('--vers', folder);
  process.umask(before);
  assert.equal(status, 0, said);
  const closed = readdirSync(join(folder, 'versions'), { recursive: true, withFileTypes: true }).filter((entry) => { const { mode } = statSync(join(entry.parentPath, entry.name)), wanted = entry.isDirectory() ? 0o755 : 0o644; return (mode & wanted) !== wanted; });
  assert.deepEqual(closed.map(({ name }) => name), []);
});
here('a trial sends nothing', () => {
  const folder = target('essai'), { status, said } = run('--vers', folder, '--essai');
  assert.deepEqual([status, readdirSync(folder)], [0, []]);
  assert.match(said, /nothing was sent/);
});
here('a file not committed, or a target that is not a plain folder, is refused', () => {
  for (const vers of ['', 'relative', '/', '/srv/../etc', '/srv/a b', '/srv/$(id)', "/srv/a';id", '-oProxyCommand=id:/srv/a', 'host:relative']) assert.match(run(`--vers=${vers}`).said, /--vers/, vers);
  assert.match(run('--vers', join(work, 'nowhere')).said, /must exist/);
  write('serveur/main.ts', 'not committed');
  const { status, said } = run('--vers', target('sale'));
  git('checkout', '-q', '.');
  assert.equal(status, 1);
  assert.match(said, /not committed/);
});
here('a version that does not answer gives way to the one before', () => {
  const folder = target('retour'), args = ['--vers', folder, '--relance', 'cp actuelle/serveur/main.ts en-marche', '--verifie', 'grep -q good en-marche'];
  change('good one');
  assert.equal(run(...args).status, 0);
  change('broken');
  const { status, said } = run(...args);
  assert.equal(status, 1);
  assert.match(said, /back to versions\/\S+, which answers/);
  assert.deepEqual([served(folder), readFileSync(join(folder, 'en-marche'), 'utf8')], ['good one', 'good one']);
  assert.ok(!existsSync(join(folder, 'actuelle.neuve')));
});
here('the version before does not answer either: the tool says that the game is down, and the way out', () => {
  const folder = target('panne'), args = ['--vers', folder, '--relance', 'cp actuelle/serveur/main.ts en-marche', '--verifie', 'grep -q good en-marche && test ! -e migree'];
  change('good two');
  assert.equal(run(...args).status, 0);
  change('broken two');
  const { status, said } = run(...args.map((arg) => arg.replace('cp actuelle', 'touch migree; cp actuelle')));
  assert.equal(status, 1);
  assert.match(said, /THE GAME IS DOWN/); assert.match(said, /the backup made before the update.*Revenir en arrière après une migration/s); assert.doesNotMatch(said, /which answers/);
  assert.equal(served(folder), 'good two');
});
here('three versions stay, and what is not one is left alone', async () => {
  const folder = target('menage');
  mkdirSync(join(folder, 'versions/20000101-000000-abcdef0'), { recursive: true }); mkdirSync(join(folder, 'versions/a-moi'));
  for (let i = 0; i < 3; i++) { change(`version ${i}`); assert.equal(run('--vers', folder).status, 0); await sleep(1100); } // they are sorted by the second
  const left = readdirSync(join(folder, 'versions')).sort();
  assert.equal(left.length, 3 + 1);
  assert.ok(left.includes('a-moi') && !left.includes('20000101-000000-abcdef0'));
  assert.deepEqual([served(folder), readlinkSync(join(folder, 'actuelle'))], ['version 2', `versions/${left[2]}`]);
});
