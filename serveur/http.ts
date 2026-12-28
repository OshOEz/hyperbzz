// The door of the server: reads requests, checks everything that comes from outside, answers in JSON or gives a file of the game.
import { createServer, type IncomingMessage, type Server } from 'node:http';
import { BlockList, isIP } from 'node:net';
import { DAY, HOUR } from '../commun/sun.ts';
import { SESSION, type Admin } from './admin.ts';
import { createLog, type Log } from './log.ts';
import { newSecret, readCookie, secretHash, writeCookie } from './secret.ts';
import type { Site } from './static.ts';
import type { Store } from './store.ts';
import type { World } from './world.ts';

const MAX_BODY = 4096; // bytes
const PER_HOUR = 10;

/** `cookie`: the line that leaves one in the browser. The codes in `error` are for the page to translate, never to show. */
type Answer = { status: number; body?: unknown; cookie?: string };
class Refused extends Error {
  status: number;
  constructor(status: number, code: string) { super(code); this.status = status; }
}

async function readJson(request: IncomingMessage): Promise<Record<string, unknown>> {
  if (!/^application\/json *(;|$)/i.test(request.headers['content-type'] ?? '')) throw new Refused(415, 'json-only'); // a form on another site cannot send it
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) { // the socket stays open, to answer
    size += chunk.length;
    if (size > MAX_BODY) throw new Refused(413, 'too-big');
    chunks.push(chunk);
  }
  try { return Object(JSON.parse(Buffer.concat(chunks).toString())); } catch { throw new Refused(400, 'bad-json'); }
}

const VISIBLE = /[^\s\p{Default_Ignorable_Code_Point}\p{Cf}\u2800]/u; // the joiners inside an emoji are fine, alone they show nothing

function readPseudo(value: unknown): string {
  const pseudo = typeof value === 'string' ? value.trim() : '';
  if (!VISIBLE.test(pseudo) || [...pseudo].length > 24 || /[\p{Cc}\p{Cs}\p{Zl}\p{Zp}\p{Bidi_Control}]/u.test(pseudo)) throw new Refused(400, 'bad-pseudo');
  return pseudo;
}

/** Who is counted: an IPv4 address, or the first 64 bits of an IPv6 one, since a single line owns all the rest (choix de l'agent). */
export function networkOf(address: string): string {
  if (address.includes('.')) return address.slice(address.lastIndexOf(':') + 1);
  const [left, right = []] = address.split('::').map(part => part.split(':').filter(Boolean));
  return [...left, ...Array(8 - left.length - right.length).fill('0'), ...right].slice(0, 4).map(part => parseInt(part, 16).toString(16)).join(':'); // one spelling for each
}

const IPV4_IN_IPV6 = new BlockList();
IPV4_IN_IPV6.addSubnet('::ffff:0:0', 96, 'ipv6');
/**
 * Whether an address is the front's. `front`: its IP address, or the range it calls from, `192.0.2.0/24`, when a platform gives it another
 * one at each start; or several of them between commas, without spaces, when it may come through more than one network. Null as soon as one
 * is neither. A range of size 0 is refused: it would trust everybody (choix de l'agent). So is an IPv6 range
 * that meets the IPv4 addresses, `::ffff:0:0/96`: `::ffff:192.0.2.0/24` holds them all.
 */
export function frontOf(front: string): ((address: string) => boolean) | null {
  const entries = front.split(',').map(oneFront);
  return entries.every(entry => entry !== null) ? address => entries.some(entry => entry(address)) : null;
}
function oneFront(front: string): ((address: string) => boolean) | null {
  if (isIP(front)) return address => address === front;
  const [, start = '', size] = /^([^/%]+)\/([1-9]\d{0,2})$/.exec(front) ?? [], version = isIP(start) as 0 | 4 | 6;
  if (!version || Number(size) > (version === 4 ? 32 : 128)) return null;
  const range = new BlockList();
  range.addSubnet(start, Number(size), `ipv${version}`);
  if (version === 6 && (range.check('::ffff:0:0', 'ipv6') || IPV4_IN_IPV6.check(start, 'ipv6'))) return null;
  return address => isIP(address) === version && range.check(address, `ipv${version}`); // a BlockList alone would compare the two families
}

const callerOf = (request: IncomingMessage): string => (request.socket.remoteAddress ?? '').replace(/^::ffff:(?=\d+\.)/, '');
/**
 * Where a request comes from: the socket, unless it is the trusted front's. Then the last value of X-Forwarded-For, the one the
 * front wrote itself: those before it came with the request, and anybody can write them. Unreadable, it stays the front's own
 * address: a count shared by all rather than one that a player chooses (choix de l'agent).
 */
function addressOf(request: IncomingMessage, isFront: ReturnType<typeof frontOf>, log: Log): string {
  const direct = callerOf(request);
  if (!isFront?.(direct)) return direct;
  const last = String(request.headers['x-forwarded-for'] ?? '').split(',').at(-1)!.trim(); // node joins repeated headers with commas
  if (isIP(last)) return last;
  log('front: no address', 'front: its X-Forwarded-For gives no address, so all its players share the same limits');
  return direct;
}

/** Ten times in any hour for each network. shortcut: in memory, a restart forgets; move it to the store if that is ever abused. */
function limiter(now: () => number, isFront: ReturnType<typeof frontOf>, log: Log): (request: IncomingMessage) => void {
  const seen = new Map<string, number[]>(); // the least recent network first
  return request => {
    const since = now() - HOUR, network = networkOf(addressOf(request, isFront, log));
    for (const [other, times] of seen) { if (times.at(-1)! > since) break; seen.delete(other); }
    const recent = (seen.get(network) ?? []).filter(t => t > since);
    if (recent.length >= PER_HOUR) throw new Refused(429, 'too-many');
    seen.delete(network); seen.set(network, [...recent, now()]);
  };
}

const cookiesOf = (request: IncomingMessage, name: string): string[] => (request.headers.cookie ?? '').split(/; */).filter(pair => pair.startsWith(`${name}=`)).map(pair => pair.slice(name.length + 1));
const cookieLine = (name: string, value: string, path: string, age: number): string => `${name}=${value}; Path=${path}; Max-Age=${age / 1000}; HttpOnly; Secure; SameSite=Strict`;

/** Written by the browser, out of reach of any page. The front must pass `Host` as it came. */
function fromHere({ headers: { origin = '', host } }: IncomingMessage): void {
  if (!URL.canParse(origin) || new URL(origin).host !== host) throw new Refused(403, 'bad-origin');
}

const PANEL = /^\/(admin\.html|assets\/admin-[^/]*)$/; // its page, and its files as vite names them

type Parts = { store: Store; world: World; pepper: string; now: () => number; front?: string; site?: Site; admin?: Admin | null; commit?: string };
/**
 * `front`: the address of the HTTPS server in front of this one, or its ranges (`frontOf`), the only one whose word is taken for the players' addresses. None by default.
 * `site`: the files of the game. Without it, only the routes of the API answer.
 * `admin`: the maintainer's panel. Without it, neither its page nor its routes exist.
 * `commit`: the one this server was built from, empty when nobody said it.
 */
export function createHttp({ store, world, pepper, now, front = '', site, admin, commit = '' }: Parts): Server {
  const log = createLog(), isFront = frontOf(front), countHive = limiter(now, isFront, log), countGuess = limiter(now, isFront, log), countSister = limiter(now, isFront, log), countKey = limiter(now, isFront, log);
  const hiveCookie = (secret: string) => cookieLine('hive', writeCookie(secret, pepper), '/api', 365 * DAY);

  /** The player behind the cookie, null without one. */
  async function known(request: IncomingMessage): Promise<{ secret: string; hive: number } | null> {
    const secret = readCookie(cookiesOf(request, 'hive')[0] ?? '', pepper), hive = secret === null ? undefined : await store.hiveOf(secretHash(secret, pepper));
    if (hive !== undefined) admin?.saw(hive);
    return secret === null || hive === undefined ? null : { secret, hive };
  }
  async function player(request: IncomingMessage): Promise<{ secret: string; hive: number }> {
    const found = await known(request);
    if (!found) throw new Refused(401, 'no-hive');
    return found;
  }

  const routes = new Map<string, (request: IncomingMessage) => Answer | Promise<Answer>>([
    ['GET /api/version', () => ({ status: 200, body: { commit } })],
    ['POST /api/hive', async request => {
      const { pseudo: typed, replace } = await readJson(request), pseudo = readPseudo(typed), secret = newSecret();
      if (replace !== true && await known(request)) throw new Refused(409, 'has-hive'); // the new cookie would be the end of a number nobody wrote down
      countHive(request);
      await world.create(secretHash(secret, pepper), pseudo);
      return { status: 201, body: { secret }, cookie: hiveCookie(secret) };
    }],
    ['POST /api/session', async request => {
      const { secret: typed } = await readJson(request), secret = typeof typed === 'string' ? typed.replace(/[\s-]/g, '') : '';
      if (!/^\d{16}$/.test(secret)) throw new Refused(400, 'bad-secret');
      countGuess(request);
      if (await store.hiveOf(secretHash(secret, pepper)) === undefined) throw new Refused(401, 'unknown-secret'); // found by its hash: no secret is compared
      return { status: 204, cookie: hiveCookie(secret) };
    }],
    ['GET /api/secret', async request => ({ status: 200, body: { secret: (await player(request)).secret } })],
    ['GET /api/state', async request => ({ status: 200, body: await world.state((await player(request)).hive) })],
    ['GET /api/log', async request => ({ status: 200, body: await world.log((await player(request)).hive) })],
    ['POST /api/depart', async request => {
      const { hive } = await player(request), { village } = await readJson(request), sent = await world.depart(hive, village);
      if (!sent) throw new Refused(400, 'bad-village');
      return { status: sent.left ? 200 : 409, body: sent.state }; // 409: too far, behind her, or she already flies elsewhere
    }],
    ['POST /api/wake', async request => {
      const state = await world.wake((await player(request)).hive);
      return { status: state.flight.phase === 'flying' ? 200 : 409, body: state }; // 409: it is night, or she has arrived
    }],
    ['POST /api/sister', async request => {
      const { hive } = await player(request);
      countSister(request);
      const { sent, state } = await world.sister(hive);
      return { status: sent ? 200 : 409, body: state }; // 409: a sister flies, or rests on her way
    }],
    ['POST /api/presence', async request => {
      const { hive } = await player(request), { gestureAgo } = await readJson(request);
      if (typeof gestureAgo !== 'number' || !(gestureAgo >= 0)) throw new Refused(400, 'bad-presence');
      return { status: 200, body: { glimmer: await world.presence(hive, gestureAgo) } };
    }],
    ['GET /api/finds', async request => ({ status: 200, body: await world.finds((await player(request)).hive) })],
    ['PUT /api/outfit', async request => {
      const { hive } = await player(request), { items } = await readJson(request), refusal = await world.wear(hive, items);
      if (refusal) throw new Refused(refusal === 'not-owned' ? 403 : 400, refusal);
      return { status: 204 };
    }],
    ['POST /api/out', async request => {
      const { out, state } = await world.out((await player(request)).hive);
      return { status: out ? 200 : 409, body: state }; // 409: nobody has arrived, or the sky holds her back, or nobody knows it
    }],
  ]);
  /** `GET /api/stages/2`, `POST /api/finds/7`: the addresses with a number in them. */
  const numbered: [RegExp, (request: IncomingMessage, n: number) => Promise<Answer>][] = [
    [/^GET \/api\/stages\/([1-9]\d{0,3})$/, async (request, n) => {
      const sheet = await world.sheet((await player(request)).hive, n);
      if (!sheet) throw new Refused(404, 'no-sheet'); // not flown, not landed yet, or a day of rest
      return { status: 200, body: sheet };
    }],
    [/^POST \/api\/finds\/([1-9]\d{0,14})$/, async (request, n) => {
      const taken = await world.touch((await player(request)).hive, n);
      if (!taken) throw new Refused(410, 'out-of-reach'); // too early, too late, or never drawn for her: the answer does not say which
      return { status: taken.given ? 200 : 409, body: taken.find }; // 409: she had it already, and the phone that asked twice gets its stamp
    }],
  ];
  if (admin) {
    const tokens = (request: IncomingMessage) => cookiesOf(request, 'admin'), cookie = (value: string, age: number) => cookieLine('admin', value, '/api/admin', age);
    const signedIn = (request: IncomingMessage) => { if (!tokens(request).some(admin.knows)) throw new Refused(401, 'no-session'); };
    routes.set('POST /api/admin/session', async request => {
      fromHere(request);
      const { key } = await readJson(request);
      try { countKey(request); } catch (error) { log('admin: too many tries', 'admin: too many tries from one network, its next ones are refused for an hour'); throw error; }
      const opened = admin.signIn(key);
      if (!opened) throw new Refused(401, 'bad-key');
      return { status: 204, cookie: cookie(opened, SESSION) };
    });
    routes.set('GET /api/admin/report', async request => { signedIn(request); return { status: 200, body: await admin.report() }; });
    routes.set('GET /api/admin/coverage', request => { signedIn(request); return { status: 200, body: admin.coverage() }; });
    numbered.push([/^GET \/api\/admin\/bees\/([1-9]\d{0,8})$/, async (request, n) => {
      signedIn(request);
      const bee = await admin.bee(n);
      if (!bee) throw new Refused(404, 'no-bee');
      return { status: 200, body: bee };
    }]);
    routes.set('POST /api/admin/logout', request => { signedIn(request); fromHere(request); tokens(request).forEach(admin.signOut); return { status: 204, cookie: cookie('', 0) }; });
  }

  function numberedRoute(route: string): ((request: IncomingMessage) => Promise<Answer>) | undefined {
    for (const [pattern, answer] of numbered) { const n = pattern.exec(route)?.[1]; if (n) return request => answer(request, Number(n)); }
  }

  const server = createServer(async (request, response) => {
    const caller = callerOf(request), ownCheck = front.includes('/') && caller === '127.0.0.1' && request.headers['x-forwarded-for'] === undefined; // behind a range, the health check of the container (Dockerfile): no more trusted, but it would hide the real warning
    if (isFront && !isFront(caller) && !ownCheck) log('front: a connection that is not the front', 'front: a connection that is not the front. If the players come this way, HYPERBZZ_FRONT is wrong and they all share the same limits');
    const path = request.url?.split('?')[0], route = `${request.method} ${path}`, handle = routes.get(route) ?? numberedRoute(route);
    let answer: Answer;
    response.setHeader('X-Content-Type-Options', 'nosniff');
    try {
      const file = handle ? null : await (!admin && PANEL.test(path!) ? null : site?.(request)); // waits in every case: an answer that leaves at once has other headers, and would say that the panel is there
      if (file) { response.writeHead(file.status, file.headers).end(file.body); return; }
      if (!handle) throw new Refused(404, 'not-found');
      answer = await handle(request);
    } catch (error) {
      if (!(error instanceof Refused) && error !== request.errored) log(handle ? `${route}: ${(error as Error).message}` : `a file: ${(error as NodeJS.ErrnoException).code}`, `${route}: ${(error as Error).stack}`); // only a known route or a file that exists gets here: nothing of the player's is in it
      if (request.socket.destroyed) return; // the player left before the end
      answer = error instanceof Refused ? { status: error.status, body: { error: error.message } } : { status: 500, body: { error: 'server' } };
    }
    const { status, body, cookie } = answer;
    response.setHeader('Cache-Control', 'no-store');
    if (!request.complete) response.setHeader('Connection', 'close'); // the rest of the body is not read
    if (cookie) response.setHeader('Set-Cookie', cookie);
    if (body !== undefined) response.setHeader('Content-Type', 'application/json');
    response.writeHead(status).end(body === undefined ? undefined : JSON.stringify(body));
  });
  // Longer than the fronts keep an idle connection (nginx 60 s, Traefik 90 s, Caddy 120 s): closed first here, it would lose a request that was leaving.
  server.keepAliveTimeout = 130_000; server.headersTimeout = 135_000;
  return server;
}
