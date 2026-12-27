// Sends the committed game to the folder that serves it, on this machine or behind ssh, and starts it there. docs/exploitation.md says when.
//   node outils/deployer.mjs --vers <utilisateur>@<adresse>:/srv/hyperbzz --relance "sudo systemctl restart hyperbzz"
//   node outils/deployer.mjs --vers /un/dossier --essai
// --vers: the folder, which must exist. HYPERBZZ_CIBLE in the environment stands for it.
// --relance: the command that restarts the server there. Without it the new version is in place, and waits for the next start.
// --verifie: the command that succeeds, there, once the server answers. When it never does, the version before comes back.
// --essai: builds, says what would leave, sends nothing.
// Needs git, npm, its registry and tar here, a POSIX shell and GNU tools there. It reads no .env and sends no file that git does not know, but the built site and the production dependencies.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, openSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { parseArgs } from 'node:util';

const KEPT = 3, SECONDS = 15; // versions there, and the time a server has to answer (choix de l'agent)
const SENT = ['package.json', 'package-lock.json', 'commun', 'serveur', 'referentiel', 'outils/hyperbzz.service', ':!*.test.ts', ':!*.fake.ts', ':!serveur/scenarios'];
const BUILT = [...SENT, 'moteur', 'traductions'];

function refuse(reason) { console.error(reason); process.exit(1); }

const { values: options } = parseArgs({ options: { vers: { type: 'string', default: process.env.HYPERBZZ_CIBLE }, relance: { type: 'string' }, verifie: { type: 'string', default: 'curl -fsS -o /dev/null http://127.0.0.1:8787/' }, essai: { type: 'boolean' } } });
// Both parts are written into a command: only plain names pass.
const [, host, folder] = /^(?:([\w][\w.-]*(?:@[\w][\w.-]*)?):)?(\/[\w.-]+(?:\/[\w.-]+)*)\/?$/.exec(options.vers ?? '') ?? [];
if (!folder || folder.split('/').includes('..')) refuse('--vers: [<utilisateur>@<adresse>:]/an/absolute/folder, in plain letters, digits, dots and dashes');

const root = dirname(import.meta.dirname), git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim();
if (git('status', '--porcelain', '--', ...BUILT)) refuse('some files of the game are not committed: git status');
const version = `${new Date().toISOString().replace(/\D/g, '').replace(/^(\d{8})(\d{6}).*/, '$1-$2')}-${git('rev-parse', '--short', 'HEAD')}`;

/** Runs a script in the shell of the machine that serves the game. */
const there = (script, stdin) => execFileSync(host ? 'ssh' : 'sh', host ? [...(stdin === 'inherit' && process.stdin.isTTY ? ['-t'] : []), host, script] : ['-c', script], { stdio: [stdin, 'inherit', 'inherit'] });
const attempt = (what, run) => { try { run(); } catch { refuse(what); } }; // the tool that failed has already said why

const work = mkdtempSync(join(tmpdir(), 'hyperbzz-deployer-')), stage = join(work, 'jeu'), parcel = join(work, 'jeu.tgz');
process.on('exit', () => rmSync(work, { recursive: true, force: true }));
execFileSync('git', ['-C', root, 'archive', '--prefix=jeu/', '-o', join(work, 'jeu.tar'), 'HEAD', '--', ...SENT]);
execFileSync('tar', ['-xf', join(work, 'jeu.tar'), '-C', work]);
attempt('the dependencies did not come: nothing was sent', () => execFileSync('npm', ['ci', '--omit=dev', '--silent', '--no-audit', '--no-fund'], { cwd: stage, stdio: ['ignore', 'ignore', 'inherit'] })); // here: nothing in them depends on the machine
attempt('the build failed: nothing was sent', () => execFileSync('npm', ['run', '--silent', 'build'], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'] }));
cpSync(join(root, 'moteur/dist'), join(stage, 'moteur/dist'), { recursive: true });

for (const name of readdirSync(stage)) {
  const files = statSync(join(stage, name)).isFile() ? [join(stage, name)] : readdirSync(join(stage, name), { recursive: true, withFileTypes: true }).filter(entry => entry.isFile()).map(entry => join(entry.parentPath, entry.name));
  console.log(`${name}: ${files.length} file(s), ${(files.reduce((sum, file) => sum + statSync(file).size, 0) / 1e6).toFixed(1)} MB`);
}
if (options.essai) { console.log(`${version} would go to ${options.vers}: nothing was sent`); process.exit(); }

execFileSync('tar', ['-czf', parcel, '-C', stage, '.']);
attempt(`nothing changed there: ${folder} must exist, and be open to you`, () => there(`set -eu; umask 022; cd ${folder}; mkdir -p versions/${version}; tar -xz --no-same-owner --no-same-permissions -C versions/${version}; chmod -R a+rX versions/${version}`, openSync(parcel)));

// `actuelle` changes in one move: a server that starts finds one version or the other, never half of one.
attempt(`${version} is not in service`, () => there(`set -eu
cd ${folder}
place() { ln -sfn "$1" actuelle.neuve; mv -T actuelle.neuve actuelle; }
avant=$(readlink actuelle || true)
place versions/${version}
${options.relance ? `relance() { ${options.relance}
}
repond() { ${options.verifie}
}
marche() { relance || return 1; for i in $(seq ${SECONDS}); do sleep 1; if repond 2>/dev/null; then return 0; fi; done; return 1; }
if ! marche; then
  if [ -z "$avant" ]; then echo "the server does not answer" >&2; exit 1; fi
  place "$avant"
  if marche; then echo "the new version does not answer: back to $avant, which answers" >&2; exit 1; fi
  echo "THE GAME IS DOWN. The new version does not answer, and $avant, back in place, does not either." >&2
  echo "If the new version has changed the database, put back the backup made before the update: docs/exploitation.md, « Revenir en arrière après une migration »" >&2
  exit 1
fi` : 'echo "in place, and not started: restart the server"'}
ls versions | grep -E '^[0-9]{8}-[0-9]{6}-[0-9a-f]+$' | sort | head -n -${KEPT} | while read -r v; do
  if [ "versions/$v" != "$(readlink actuelle)" ] && [ "versions/$v" != "$avant" ]; then rm -rf "versions/$v"; fi
done`, 'inherit'));
console.log(`${version} is in ${options.vers}`);
