import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { request as open, type IncomingHttpHeaders } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test, { after, mock } from 'node:test';
import { brotliDecompressSync } from 'node:zlib';
import type { TileIndex } from '../commun/tile.ts';
import { createHttp } from './http.ts';
import { openSite } from './static.ts';
import { freshDatabase } from './database.fake.ts';
import { openStore } from './store.ts';
import type { World } from './world.ts';

const folder = mkdtempSync(join(tmpdir(), 'hyperbzz-static-')), tile = JSON.stringify({ z: Array(500).fill(12) });
const write = (path: string, content: string) => { mkdirSync(dirname(join(folder, path)), { recursive: true }); writeFileSync(join(folder, path), content); };
write('secret.txt', 'outside');
write('dist/index.html', '<!DOCTYPE html>');
write('dist/carte.html', '<!DOCTYPE html><title>carte');
write('dist/assets/index-CWbcUlUq.js', 'let a = 1;'.repeat(50));
write('dist/polices/a.woff2', 'font');
write('dist/villages/a.webp', 'picture');
write('dist/.env', 'HYPERBZZ_PEPPER=x');
write('data/carreaux/1_2.json', tile);
after(() => rmSync(folder, { recursive: true }));
const print = (content: string | Buffer) => createHash('sha1').update(content).digest('hex').slice(0, 10);
const YEAR = 'public, max-age=31536000, immutable', ASK = 'no-cache';

async function serve(site = openSite({ '/': join(folder, 'dist'), '/referentiel/': join(folder, 'data') })) {
  const server = createHttp({ store: await openStore(await freshDatabase()), world: {} as World, pepper: 'x'.repeat(32), now: Date.now, site }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  after(() => { server.close(); server.closeAllConnections(); });
  /** The path as it is given: `fetch` would tidy it up first. */
  return async (path: string, headers: Record<string, string> = {}, method = 'GET'): Promise<{ status: number; headers: IncomingHttpHeaders; body: Buffer }> => {
    const [response] = await once(open({ port: (server.address() as AddressInfo).port, host: '127.0.0.1', path, headers, method }).end(), 'response');
    return { status: response.statusCode, headers: response.headers, body: Buffer.concat(await response.toArray()) };
  };
}

test('nothing outside the two folders comes out', async () => {
  const get = await serve();
  for (const path of ['/../secret.txt', '/referentiel/../../secret.txt', '/%2e%2e/secret.txt', '/..%2fsecret.txt', '/..\\secret.txt', '//secret.txt', '/referentiel//../secret.txt', '/assets/../../secret.txt', '/.env', '/referentiel/', '/assets', '/%', '/constructor']) {
    const { status, body, headers } = await get(path);
    assert.deepEqual([status, JSON.parse(String(body)), headers['cache-control']], [404, { error: 'not-found' }, 'no-store'], path);
  }
  assert.equal((await get('/index.html', {}, 'POST')).status, 404);
});
test('a tile whose address carries its fingerprint: brotli, kept for a year', async () => {
  const get = await serve(), { status, headers, body } = await get(`/referentiel/carreaux/1_2.json?v=${print(tile)}`, { 'Accept-Encoding': 'gzip, deflate, br' });
  assert.deepEqual([status, headers['content-type'], headers['content-encoding'], headers.vary, headers['cache-control']], [200, 'application/json', 'br', 'Accept-Encoding', YEAR]);
  assert.equal(String(brotliDecompressSync(body)), tile);
  assert.equal(headers['content-length'], String(body.length));
});
test('without its fingerprint, or with the one of another version, it is asked for again each time', async () => {
  const get = await serve();
  for (const query of ['', '?v=1', '?v=', `?v=${print('another')}`, `?w=${print(tile)}`]) assert.equal((await get(`/referentiel/carreaux/1_2.json${query}`)).headers['cache-control'], ASK, query);
  const { headers: { etag } } = await get('/referentiel/carreaux/1_2.json'), again = await get('/referentiel/carreaux/1_2.json', { 'If-None-Match': etag! });
  assert.deepEqual([again.status, again.body.length, again.headers['cache-control']], [304, 0, ASK]);
  assert.equal((await get('/referentiel/carreaux/1_2.json', { 'If-None-Match': 'W/"other"' })).status, 200);
});
test('a browser that does not read brotli gets the file as it is', async () => {
  const get = await serve();
  for (const accepted of ['gzip', 'br;q=0', 'br; q=0.0', 'brotli']) {
    const { headers, body } = await get('/referentiel/carreaux/1_2.json', { 'Accept-Encoding': accepted });
    assert.deepEqual([headers['content-encoding'], String(body)], [undefined, tile], accepted);
  }
});
test('the page is never kept, what vite names after its content is', async () => {
  const get = await serve();
  for (const path of ['/', '/index.html', '/?page=demo']) {
    const { status, headers, body } = await get(path);
    assert.deepEqual([status, headers['content-type'], headers['cache-control'], String(body)], [200, 'text/html; charset=utf-8', ASK, '<!DOCTYPE html>'], path);
  }
  const script = await get('/assets/index-CWbcUlUq.js');
  assert.deepEqual([script.headers['content-type'], script.headers['cache-control']], ['text/javascript; charset=utf-8', YEAR]);
  for (const [path, type] of [['/polices/a.woff2', 'font/woff2'], ['/villages/a.webp', 'image/webp']]) {
    const { headers } = await get(path, { 'Accept-Encoding': 'br' });
    assert.deepEqual([headers['content-type'], headers['content-encoding'], headers['cache-control']], [type, undefined, ASK]); // already compressed
  }
  const { status, headers, body } = await get('/', {}, 'HEAD');
  assert.deepEqual([status, headers['content-length'], body.length], [200, '15', 0]);
});
test('the content security policy: this site only, but for the frame of the radio, nothing written in the page', async () => {
  const get = await serve();
  for (const path of ['/', '/assets/index-CWbcUlUq.js']) { // the script too: a worker obeys the policy it came with
    const { headers } = await get(path), policy = String(headers['content-security-policy']);
    assert.match(policy, /^default-src 'none'; /);
    assert.match(policy, /; frame-src https:\/\/www\.youtube-nocookie\.com; /);
    assert.doesNotMatch(policy.replace(/ frame-src [^;]*;/, ''), /unsafe|\*|https?:/);
    assert.match(policy, /; img-src 'self' blob:/); // the image of a passport
    assert.equal(headers['permissions-policy'], undefined); // the camera and the position are then this site's own to ask for
    assert.deepEqual([headers['x-content-type-options'], headers['referrer-policy']], ['nosniff', 'no-referrer']);
  }
  for (const page of ['index.html', 'admin.html']) assert.doesNotMatch(readFileSync(join(import.meta.dirname, '../moteur', page), 'utf8'), /<style| style=| on\w+=|<script(?![^>]* src=)/);
  const sources = join(import.meta.dirname, '../moteur/src'); // nor by the code: an attribute written there is refused too, `node.style.width` is not
  for (const name of readdirSync(sources, { recursive: true, encoding: 'utf8' }).filter(name => name.endsWith('.ts'))) assert.doesNotMatch(readFileSync(join(sources, name), 'utf8'), /'style'|<style| style=/, name);
});
test('the icons that the pages cite are there, and leave under their own type', async () => {
  const kept = join(import.meta.dirname, '../moteur/public'), get = await serve(openSite({ '/': kept }));
  for (const page of ['index.html', 'admin.html']) {
    const cited = [...readFileSync(join(import.meta.dirname, '../moteur', page), 'utf8').matchAll(/<link rel="(?:apple-touch-)?icon" href="\/([^"]+)"/g)].map(([, file]) => file);
    assert.deepEqual(cited, ['favicon-16.png', 'favicon-32.png', 'favicon.svg', 'apple-touch-icon.png'], page);
    for (const file of cited) {
      const { status, headers } = await get(`/${file}`, { 'Accept-Encoding': 'br' }), png = file.endsWith('.png');
      assert.deepEqual([status, headers['content-type'], headers['content-encoding']], [200, png ? 'image/png' : 'image/svg+xml', png ? undefined : 'br'], file); // a PNG is already compressed
    }
  }
  const phone = readFileSync(join(kept, 'apple-touch-icon.png')); // iOS paints black under a transparent icon, and rounds the corners itself
  assert.deepEqual([phone.readUInt32BE(16), phone.readUInt32BE(20), phone[25]], [180, 180, 2]); // 2: RGB, no alpha
});
test('the map of the villages has its own page, without the engine, behind the address of the game', async () => {
  const get = await serve(), titled = async (path: string) => (await get(path)).body.toString().includes('carte');
  assert.deepEqual(await Promise.all(['/?page=carte', '/', '/?page=plateau&de=carte'].map(titled)), [true, false, false]);
});
test('a file is read and compressed once, and a failure is not kept', async () => {
  write('data/late.json', tile);
  const get = await serve(), log = mock.method(console, 'error', () => {}), br = { 'Accept-Encoding': 'br' };
  rmSync(join(folder, 'data/late.json'));
  assert.equal((await get('/referentiel/late.json', br)).status, 500);
  write('data/late.json', tile);
  const first = await get('/referentiel/late.json', br);
  rmSync(join(folder, 'data/late.json'));
  assert.deepEqual([first.status, (await get('/referentiel/late.json', br)).body], [200, first.body]);
  assert.equal(log.mock.callCount(), 1);
  log.mock.restore();
});
test('the tiles kept in memory never pass the limit: the least recently asked for go out, the files of the page never do', async () => {
  const noise = (i: number) => JSON.stringify(Array.from({ length: 300 }, (_, n) => Math.sin(n * (i + 1)))), size = (path: string) => get(path, br).then(({ body }) => body.length), br = { 'Accept-Encoding': 'br' }, path = (i: number) => `/referentiel/carreaux/9_${i}.json`;
  for (const i of [0, 1, 2]) write(`data/carreaux/9_${i}.json`, noise(i));
  write('data/page.json', noise(9));
  let get = await serve();
  const sizes = [await size(path(0)), await size(path(1)), await size(path(2))];
  get = await serve(openSite({ '/referentiel/': join(folder, 'data') }, Math.max(...sizes) * 2 + 10)); // room for two
  for (const one of ['/referentiel/page.json', path(0), path(1), path(0), path(2)]) await get(one, br);
  for (const file of ['page', 'carreaux/9_0', 'carreaux/9_1', 'carreaux/9_2']) rmSync(join(folder, `data/${file}.json`)); // what still answers is in memory
  const log = mock.method(console, 'error', () => {}), status = async (one: string) => (await get(one, br)).status;
  assert.deepEqual([await status('/referentiel/page.json'), await status(path(0)), await status(path(1)), await status(path(2))], [200, 200, 500, 200]);
  log.mock.restore();
});
test('without a built game, the rest of the server works', async () => {
  const log = mock.method(console, 'log', () => {}), get = await serve(openSite({ '/': join(folder, 'nowhere') }));
  assert.deepEqual([(await get('/')).status, (await get('/api/state')).status, log.mock.callCount()], [404, 401, 1]);
  log.mock.restore();
});
test('the fingerprints of the published tiles are the ones the server computes', async () => {
  const data = join(import.meta.dirname, '../referentiel'), get = await serve(openSite({ '/referentiel/': data }));
  const { tiles, far }: TileIndex = JSON.parse(readFileSync(join(data, 'lignes/lyon-valensole/carreaux.json'), 'utf8'));
  for (const [place, versions] of [['carreaux', tiles], ['lointain', far]] as const) {
    const [key, version] = Object.entries(versions).find(([key]) => existsSync(join(data, place, `${key}.json`)))!;
    assert.equal((await get(`/referentiel/${place}/${key}.json?v=${version}`)).headers['cache-control'], YEAR, place);
  }
});
