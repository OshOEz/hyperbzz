// Plays the platform's answers to .github/scripts/coolify-deploy.sh, on this machine: `node --test outils/deploiement.test.mjs`. No network.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { join } from 'node:path';
import test from 'node:test';

const script = join(import.meta.dirname, '../.github/scripts/coolify-deploy.sh');
const TOKEN = 'the-token', APP = 'the-app', PRIVATE = 'a-setting-of-the-application';
const here = ['bash', 'curl', 'jq'].every((tool) => !spawnSync(tool, ['--version']).error) ? test : test.skip; // GitHub's runners have them all

async function run(env) {
  const child = spawn('bash', [script], { env: { PATH: process.env.PATH, COOLIFY_APP_UUID: APP, COOLIFY_DEPLOY_TOKEN: TOKEN, POLL_INTERVAL: '0.1', DEPLOY_TIMEOUT: '5', HEALTH_TIMEOUT: '5', ...env } });
  let said = '';
  for (const stream of [child.stdout, child.stderr]) stream.on('data', (data) => { said += data; });
  const [status] = await once(child, 'close');
  for (const secret of [TOKEN, APP, PRIVATE, '127.0.0.1']) assert.ok(!said.includes(secret), `the log shows ${secret}: ${said}`);
  return { status, said };
}

/** Each list holds the successive answers to one request; the last one repeats. A number is a bare HTTP status. */
async function deploy({ start = { deployment_uuid: 'd1' }, deployment = ['finished'], health = ['running:healthy'] }, env) {
  const asked = [];
  const next = (states) => ({ status: states.length > 1 ? states.shift() : states[0], [PRIVATE]: PRIVATE });
  const server = createServer((request, response) => {
    asked.push(`${request.method} ${request.url}`);
    const answer = request.headers.authorization !== `Bearer ${TOKEN}` ? 401 : {
      [`POST /api/v1/applications/${APP}/start`]: () => start,
      'GET /api/v1/deployments/d1': () => next(deployment),
      [`GET /api/v1/applications/${APP}`]: () => next(health),
    }[asked.at(-1)]?.() ?? 404;
    response.statusCode = typeof answer === 'number' ? answer : 200;
    response.end(JSON.stringify(typeof answer === 'number' ? { message: PRIVATE } : answer));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    return { ...await run({ COOLIFY_API: `http://127.0.0.1:${server.address().port}/api/v1`, ...env }), asked };
  } finally {
    server.close();
  }
}

here('green once the deployment is finished and the application healthy', async () => {
  const { status, said, asked } = await deploy({ deployment: ['queued', 'in_progress', 'finished'], health: ['running:starting', 'running:healthy'] });
  assert.equal(status, 0, said);
  const [first, ...others] = asked;
  assert.equal(first, `POST /api/v1/applications/${APP}/start`);
  assert.deepEqual(others, [...Array(3).fill('GET /api/v1/deployments/d1'), ...Array(2).fill(`GET /api/v1/applications/${APP}`)]);
});

const red = [
  ['a deployment that fails', { deployment: ['in_progress', 'failed'] }, {}, /^::error::.*d1: « failed »/m],
  ['nothing created', { start: { message: PRIVATE } }, {}, /^::error::.*no deployment/m],
  ['a token refused', { start: 401 }, {}, /HTTP 401\n::error::/],
  ['a deployment that never ends', { deployment: ['in_progress'] }, { DEPLOY_TIMEOUT: '1' }, /^::error::.*d1.*in_progress.* 1 s/m],
  ['an application that never gets healthy', { health: ['running:starting'] }, { HEALTH_TIMEOUT: '1' }, /^::error::.*running:starting.* 1 s/m],
];
for (const [name, answers, env, message] of red) {
  here(`red: ${name}`, async () => {
    const { status, said } = await deploy(answers, env);
    assert.equal(status, 1, said);
    assert.match(said, message);
  });
}

here('red: a platform out of reach, without naming it', async () => {
  const { status, said } = await run({ COOLIFY_API: 'http://127.0.0.1:1/api/v1' });
  assert.equal(status, 1);
  assert.match(said, /^::error::/m);
});

here('red: a missing secret is named', async () => {
  for (const name of ['COOLIFY_API', 'COOLIFY_APP_UUID', 'COOLIFY_DEPLOY_TOKEN']) {
    const { status, said } = await run({ COOLIFY_API: 'http://127.0.0.1:1/api/v1', [name]: '' });
    assert.equal(status, 1);
    assert.match(said, new RegExp(`^::error::.*${name}`, 'm'));
  }
});
