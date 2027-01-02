// The files of the game: the built page and the published landscape. Only those found at the start can be asked for, by their exact name.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import type { IncomingMessage, OutgoingHttpHeaders } from 'node:http';
import { extname, join, relative } from 'node:path';
import { promisify } from 'node:util';
import { brotliCompress, constants } from 'node:zlib';
import { note } from './log.ts';

/** What leaves: a file of any other kind is not served. */
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
};
// `blob:`: the picture inside the model of the bee.
// `frame-src`: the player of the radio (moteur/src/ui/radio.ts).
// shortcut: `data:` was for the empty icon the pages had before their real one; take it away once every journey of outils/capture.mjs is seen without it.
const POLICY = "default-src 'none'; script-src 'self'; worker-src 'self'; style-src 'self'; img-src 'self' blob: data:; font-src 'self'; connect-src 'self'; frame-src https://www.youtube-nocookie.com; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
const YEAR = 'public, max-age=31536000, immutable', ASK = 'no-cache'; // the second: kept, never used without asking

const compress = promisify(brotliCompress);
/** `packed`: null when brotli has nothing to gain. */
type Known = { print: string; packed: Buffer | null };
/** The tiles, near and far: there are thousands, and most of them are seen by few. */
const TILE = /^\/referentiel\/(carreaux|lointain)\//;
const TILES_KEPT = 128 * 2 ** 20; // bytes, once compressed: a quarter of the 512 MB of the container (docs/exploitation.md)
export type Site = (request: IncomingMessage) => Promise<{ status: number; headers: OutgoingHttpHeaders; body?: Buffer } | null>;

/**
 * `folders`: where the files under each address are. Each file is compressed the first time it is asked for, and stays in memory
 * until the server stops: an update starts it again, so nothing old remains (choix de l'agent). Only the tiles go out before, the least recently
 * asked for first, past `limit` bytes.
 */
export function openSite(folders: Record<string, string>, limit = TILES_KEPT): Site {
  const files = new Map<string, string>(), known = new Map<string, Promise<Known>>(), tiles = new Map<string, number>(); // the last: the bytes of each tile kept, the least recently asked for first
  let held = 0;
  for (const [address, folder] of Object.entries(folders)) {
    if (!existsSync(folder)) { note(`${folder} is not there: nothing to serve under ${address}`); continue; }
    for (const entry of readdirSync(folder, { recursive: true, withFileTypes: true })) {
      const file = join(entry.parentPath, entry.name);
      if (entry.isFile() && extname(file) in TYPES) files.set(address + relative(folder, file), file);
    }
  }

  async function learn(file: string): Promise<Known> {
    const content = await readFile(file);
    const packed = ['.woff2', '.png', '.webp'].includes(extname(file)) ? null : await compress(content, { params: { [constants.BROTLI_PARAM_QUALITY]: 10 } }); // 11 takes three times longer, for 1 %
    return { print: createHash('sha1').update(content).digest('hex').slice(0, 10), packed }; // as fabrique/make.py names the tiles
  }

  /** This tile has just been asked for: it will be the last one to go out. */
  function keep(file: string, bytes: number): void {
    held += bytes - (tiles.get(file) ?? 0);
    tiles.delete(file); tiles.set(file, bytes);
    for (const [old, size] of tiles) { if (held <= limit) break; tiles.delete(old); known.delete(old); held -= size; }
  }

  return async request => {
    const [path, query] = request.url!.split('?', 2), file = files.get(path !== '/' ? path : new URLSearchParams(query).get('page') === 'carte' ? '/carte.html' : '/index.html'); // the map is a page of its own: index.html asks for the engine before any script has read the address
    if (!file || (request.method !== 'GET' && request.method !== 'HEAD')) return null;
    if (!known.has(file)) known.set(file, learn(file).catch(error => { known.delete(file); throw error; }));
    const { print, packed } = await known.get(file)!;
    if (TILE.test(path)) keep(file, packed?.length ?? 0);
    const etag = `W/"${print}"`;
    // The fingerprint is compared: during an update, an old file asked for under its new address would stay wrong for a year.
    const forever = path.startsWith('/assets/') || new URLSearchParams(query).get('v') === print; // vite writes the fingerprint in the names of assets/
    const headers: OutgoingHttpHeaders = { 'Content-Type': TYPES[extname(file)], 'Cache-Control': forever ? YEAR : ASK, ETag: etag, Vary: 'Accept-Encoding', 'Content-Security-Policy': POLICY, 'Referrer-Policy': 'no-referrer' };
    if (request.headers['if-none-match']?.includes(etag)) return { status: 304, headers };
    const brotli = packed && String(request.headers['accept-encoding'] ?? '').split(',').some(one => /^br(;q=(?!0(\.0*)?$).*)?$/.test(one.replaceAll(' ', '')));
    const body = brotli ? packed : await readFile(file);
    return { status: 200, headers: { ...headers, ...(brotli && { 'Content-Encoding': 'br' }), 'Content-Length': body.length }, body };
  };
}
