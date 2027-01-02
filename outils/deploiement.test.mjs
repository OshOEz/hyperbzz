// Plays the platform's answers to .github/scripts/coolify-deploy.sh, on this machine, and reads the two files of a release:
// `node --test outils/deploiement.test.mjs`. No network.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { globSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join } from 'node:path';
import test from 'node:test';
import { yaml } from 'playwright-core/lib/utilsBundle'; // the YAML reader already installed

const read = (path) => readFileSync(join(import.meta.dirname, '..', path), 'utf8');
const script = join(import.meta.dirname, '../.github/scripts/coolify-deploy.sh');
const OLD = 'a'.repeat(40), NEW = 'b'.repeat(40);
const TOKEN = 'the-token', APP = 'the-app', PRIVATE = 'a-setting-of-the-application';
const here = ['bash', 'curl', 'jq'].every((tool) => !spawnSync(tool, ['--version']).error) ? test : test.skip; // GitHub's runners have them all

async function run(env) {
  const child = spawn('bash', [script], { env: { PATH: process.env.PATH, COOLIFY_APP_UUID: APP, COOLIFY_DEPLOY_TOKEN: TOKEN, POLL_INTERVAL: '0.1', DEPLOY_TIMEOUT: '5', VERSION_TIMEOUT: '5', GITHUB_SHA: NEW, ...env } });
  let said = '';
  for (const stream of [child.stdout, child.stderr]) stream.on('data', (data) => { said += data; });
  const [status] = await once(child, 'close');
  for (const secret of [TOKEN, APP, PRIVATE, '127.0.0.1']) assert.ok(!said.includes(secret), `the log shows ${secret}: ${said}`);
  return { status, said };
}

/** Each list holds the successive answers to one request; the last one repeats. A number is a bare HTTP status. */
async function deploy({ start = { deployment_uuid: 'd1' }, deployment = ['finished'], version = [{ commit: NEW }] }, env) {
  const asked = [];
  const next = (answers) => (answers.length > 1 ? answers.shift() : answers[0]);
  const server = createServer((request, response) => {
    asked.push(`${request.method} ${request.url}`);
    const wanted = request.url === '/api/version' ? undefined : `Bearer ${TOKEN}`; // the game never sees the token
    const answer = request.headers.authorization !== wanted ? 401 : {
      [`POST /api/v1/applications/${APP}/start`]: () => start,
      'GET /api/v1/deployments/d1': () => ({ status: next(deployment), [PRIVATE]: PRIVATE }),
      'GET /api/version': () => next(version),
    }[asked.at(-1)]?.() ?? 404;
    response.statusCode = typeof answer === 'number' ? answer : 200;
    response.end(JSON.stringify(typeof answer === 'number' ? { message: PRIVATE } : answer));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const site = `http://127.0.0.1:${server.address().port}`;
    return { ...await run({ COOLIFY_API: `${site}/api/v1`, HYPERBZZ_URL: site, ...env }), asked };
  } finally {
    server.close();
  }
}

here('green once the deployment is finished and the site serves the commit', async () => {
  const { status, said, asked } = await deploy({ deployment: ['queued', 'in_progress', 'finished'], version: [{ commit: OLD }, 502, { commit: OLD }, { commit: NEW }] });
  assert.equal(status, 0, said);
  const [first, ...others] = asked;
  assert.equal(first, `POST /api/v1/applications/${APP}/start`);
  assert.deepEqual(others, [...Array(3).fill('GET /api/v1/deployments/d1'), ...Array(4).fill('GET /api/version')]);
});

const red = [
  ['a deployment that fails', { deployment: ['in_progress', 'failed'] }, {}, /^::error::.*d1: « failed »/m],
  ['nothing created', { start: { message: PRIVATE } }, {}, /^::error::.*no deployment/m],
  ['a token refused', { start: 401 }, {}, /HTTP 401\n::error::/],
  ['a deployment that never ends', { deployment: ['in_progress'] }, { DEPLOY_TIMEOUT: '1' }, /^::error::.*d1.*in_progress.* 1 s/m],
  ['a site that keeps the commit before', { version: [{ commit: OLD }] }, { VERSION_TIMEOUT: '1' }, new RegExp(`^::error::.*« ${OLD} » after 1 s, not ${NEW}`, 'm')],
  ['a site that answers something else', { version: [{ commit: PRIVATE }] }, { VERSION_TIMEOUT: '1' }, /^::error::.*« no commit » after 1 s/m],
  ['a site that does not answer', { version: [502] }, { VERSION_TIMEOUT: '1' }, /^::error::.*« no commit » after 1 s/m],
];
for (const [name, answers, env, message] of red) {
  here(`red: ${name}`, async () => {
    const { status, said } = await deploy(answers, env);
    assert.equal(status, 1, said);
    assert.match(said, message);
  });
}

here('red: a platform out of reach, without naming it', async () => {
  const { status, said } = await run({ COOLIFY_API: 'http://127.0.0.1:1/api/v1', HYPERBZZ_URL: 'http://127.0.0.1:1' });
  assert.equal(status, 1);
  assert.match(said, /^::error::/m);
});

here('red: a missing secret is named', async () => {
  for (const name of ['COOLIFY_API', 'COOLIFY_APP_UUID', 'COOLIFY_DEPLOY_TOKEN', 'HYPERBZZ_URL']) {
    const { status, said } = await run({ COOLIFY_API: 'http://127.0.0.1:1/api/v1', HYPERBZZ_URL: 'http://127.0.0.1:1', [name]: '' });
    assert.equal(status, 1);
    assert.match(said, new RegExp(`^::error::.*${name}`, 'm'));
  }
});

test('the platform pulls the image of the commit, and finds the data under a name kept out of the repository', () => {
  const text = read('docker-compose.yml'), { services, volumes } = yaml.parse(text), game = services.hyperbzz;
  assert.deepEqual([Object.keys(services), Object.keys(volumes)], [['hyperbzz'], ['donnees']]);
  assert.equal(game.image, 'ghcr.io/oshoez/hyperbzz:sha-${SOURCE_COMMIT:?}');
  assert.ok(!('build' in game) && !('ports' in game));
  assert.deepEqual(game.volumes, ['donnees:/donnees']);
  assert.deepEqual(volumes.donnees, { external: true, name: '${HYPERBZZ_VOLUME}' }); // Coolify refuses « :? » in the name of a volume
  assert.equal(game.environment.HYPERBZZ_VOLUME, '${HYPERBZZ_VOLUME:?}'); // what stops a deployment without a name, before the old container
  assert.equal(game.environment.HYPERBZZ_PEPPER, '${HYPERBZZ_PEPPER:?}'); // no default for the pepper
  assert.equal(game.environment.HYPERBZZ_DATABASE_URL, '${HYPERBZZ_DATABASE_URL:?}'); // nor for the database: stopped before the old container too
  assert.ok(!('SOURCE_COMMIT' in game.environment)); // Coolify would create it empty, and stop giving its own
  assert.doesNotMatch(text, /\b[a-z0-9]{20,}\b/); // what a platform's identifier looks like
});

test('the workflow: never on a pull request, one job writes the image, the deployment waits for it', () => {
  const { on, permissions, concurrency, jobs } = yaml.parse(read('.github/workflows/deploiement.yml'));
  assert.deepEqual(on, { push: { branches: ['main'] }, workflow_dispatch: null });
  assert.deepEqual(concurrency, { group: 'deploiement-${{ github.ref }}', 'cancel-in-progress': false });
  assert.deepEqual([permissions, jobs.image.permissions, jobs.deploiement.permissions], [{ contents: 'read' }, { contents: 'read', packages: 'write' }, undefined]);
  assert.deepEqual([Object.keys(jobs), jobs.deploiement.needs], [['image', 'deploiement'], 'image']);
  assert.deepEqual([jobs.image.environment, jobs.deploiement.environment], [undefined, 'production']); // the secrets, which GitHub gives to main only
  const { tags, 'build-args': args } = jobs.image.steps.find(({ uses }) => uses?.startsWith('docker/build-push-action@')).with;
  assert.match(tags, /^\$\{\{ env\.IMAGE \}\}:sha-\$\{\{ github\.sha \}\}$/m); // the one that docker-compose.yml asks for
  assert.equal(args, 'HYPERBZZ_COMMIT=${{ github.sha }}'); // the one that the script waits for
  for (const { uses } of Object.values(jobs).flatMap(({ steps }) => steps)) if (uses) assert.match(uses, /@[0-9a-f]{40}$/);
});

test('the image is built with every folder of referentiel/ that the page imports', () => {
  const sources = globSync('moteur/src/**/*.ts', { cwd: join(import.meta.dirname, '..') }).filter((file) => !file.endsWith('.test.ts')).map(read).join('\n');
  const folders = new Set([...sources.matchAll(/^import .*referentiel\/([\w-]+)\//gm)].map(([, name]) => name)), [build] = read('Dockerfile').split('RUN npm run build');
  assert.ok(folders.has('villages'));
  for (const name of folders) assert.match(build, new RegExp(`^COPY referentiel/${name} referentiel/${name}$`, 'm'));
});
