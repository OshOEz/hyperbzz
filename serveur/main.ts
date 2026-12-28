// Starts the server: `node --env-file=.env serveur/main.ts`. Its settings are described in .env.exemple.
import { readFileSync } from 'node:fs';
import { isIP } from 'node:net';
import { basename, join, resolve } from 'node:path';
import type { Accessory } from '../commun/api.ts';
import type { Line, Place, Spot, Village } from '../commun/line.ts';
import { MINUTE } from '../commun/sun.ts';
import { createAdmin } from './admin.ts';
import { openLocal, openServer } from './database.ts';
import { createHttp, frontOf } from './http.ts';
import { createLog, note } from './log.ts';
import { openSite } from './static.ts';
import { openStore } from './store.ts';
import { openMeteo, recorded, takeSpent } from './weather.ts';
import { createWorld } from './world.ts';

function refuse(reason: string): never {
  console.error(reason);
  process.exit(1);
}

const { HYPERBZZ_PEPPER: pepper = '', HYPERBZZ_DATABASE_URL: url, HYPERBZZ_IMPORT_SQLITE: before, HYPERBZZ_HOST: host, HYPERBZZ_PORT: port, HYPERBZZ_FRONT: front, HYPERBZZ_ADMIN: key = '', HYPERBZZ_SPEED: speed, HYPERBZZ_SCENARIO: scenario, HYPERBZZ_COMMIT: commit, OPEN_METEO_URL: service, NODE_ENV } = process.env;
if (pepper.length < 32) refuse('HYPERBZZ_PEPPER: 32 characters or more, see .env.exemple');
if (!url && NODE_ENV === 'production') refuse('HYPERBZZ_DATABASE_URL: in production, the address of the PostgreSQL database, postgres://user:password@host:5432/database');
// A `/` or a `#` written as it is in the password would cut the address there, and a part of the password would be taken for a host or a name, which are logged.
if (url && !(/^postgres(ql)?:/.test(url) && URL.canParse(url) && new URL(url).username && /^\/[^/@]+$/.test(new URL(url).pathname))) refuse('HYPERBZZ_DATABASE_URL: a whole address, postgres://user:password@host:5432/database, the signs of the password written %2F, %23…');
if (host && !isIP(host)) refuse('HYPERBZZ_HOST: one IP address of this machine, the one to listen on');
if (front && !frontOf(front)) refuse('HYPERBZZ_FRONT: one IP address, or one range such as 192.0.2.0/24, that the front end calls from; or several, between commas and without spaces. An IPv6 range that meets the IPv4 addresses (::ffff:…) is refused: write the IPv4 range instead');
// `fetch` would write the whole address in its error, password included.
if (service && !(URL.canParse(service) && new URL(service).username + new URL(service).password === '')) refuse('OPEN_METEO_URL: a whole address, without user:password@. A key goes into OPEN_METEO_KEY');
if (NODE_ENV === 'production' && (speed || scenario)) refuse('HYPERBZZ_SPEED and HYPERBZZ_SCENARIO are for trials: refused in production');
if (front) note(`HYPERBZZ_FRONT: the players' addresses are those that ${front} gives in X-Forwarded-For`);
else if (NODE_ENV === 'production') note('HYPERBZZ_FRONT is empty: behind a front end, all the players share the same limits', console.error);
if (speed && !(Number(speed) > 0 && Number.isFinite(Number(speed)))) refuse('HYPERBZZ_SPEED: a number above 0');
if (speed && !scenario) refuse('HYPERBZZ_SPEED needs HYPERBZZ_SCENARIO: a fast clock would call the weather service as many times too often');

const start = Date.now(), pace = Number(speed || 1), now = () => Math.floor(start + (Date.now() - start) * pace);
const data = join(import.meta.dirname, '../referentiel'), site = openSite({ '/': join(import.meta.dirname, '../moteur/dist'), '/referentiel/': data });
const read = (file: string) => JSON.parse(readFileSync(join(data, 'lignes/lyon-valensole', file), 'utf8')), line: Line = read('ligne.json'), places: Place[] = read('lieux.json'), spots: Spot[] = read('emplacements.json'), villages: Village[] = read('villages.json');
const accessories: Accessory[] = JSON.parse(readFileSync(join(data, 'accessoires.json'), 'utf8'));
const source = scenario ? recorded(join(import.meta.dirname, `scenarios/${scenario}.json`), now) : openMeteo;
const where = url ? `${new URL(url).host}${new URL(url).pathname}` : resolve('base-locale'); // without its user and its password. Out of production, a folder where the server starts
const lost = (why: Error): never => refuse(`the database ${where}: the session that keeps other servers away is lost (${why.message}). This one stops, for the platform to start it again`); // choix de l'agent: the simplest that is sure
const database = await (url ? openServer(url, lost) : openLocal(where)).catch((error: NodeJS.ErrnoException) => refuse(`the database ${where} does not open: ${error.message || error.code}`));
if (!database) refuse(`another server already runs on the database ${where}: this one stops, and has changed nothing. docs/exploitation.md, « Un seul serveur par base »`);
const store = await openStore(database);
note(`the database: ${where}, PostgreSQL ${(await database.query<{ server_version: string }>('SHOW server_version'))[0].server_version}`);
if (before) { // shortcut: remove once production has been migrated, with importer.ts
  const { importSqlite } = await import('./importer.ts');
  const counts = await importSqlite(database, before).catch((error: Error) => refuse(`HYPERBZZ_IMPORT_SQLITE: ${before} was not copied, and the database is as it was: ${error.message}. docs/exploitation.md, « Reprendre les données de SQLite »`));
  // Not a refusal: with the setting left behind, every later start would be one.
  if (counts) note(`HYPERBZZ_IMPORT_SQLITE: ${before} is copied (${Object.entries(counts).map(([table, rows]) => `${table} ${rows}`).join(', ')}). Remove this setting`);
  else note(`HYPERBZZ_IMPORT_SQLITE: the database already has hives, so nothing was copied from ${before}. Remove this setting`, console.error);
}
// Her place is a number of metres: on another line it is another place. Refused rather than moved in silence (choix de l'agent).
const others = (await store.linesFlown()).filter(version => version !== line.version);
if (others.length) refuse(`line: some bees fly on version ${others.join(', ')} of ${line.id}, and this server has version ${line.version}. Put the version of the game before this one back: docs/exploitation.md, « Changer le tracé de la ligne »`);
const world = await createWorld({ store, source, now, pace, random: Math.random, line, places, villages, spots, accessories });
const build = /^\d{8}-\d{6}-[\da-f]+$/.exec(basename(join(import.meta.dirname, '..')))?.[0] ?? (commit || null); // the folder that outils/deployer.mjs names, or what the image was built from
const admin = createAdmin({ key, now, store, world, line, villages, build });
if (admin) note('HYPERBZZ_ADMIN: the panel is on, at /admin.html');
else if (key) note('HYPERBZZ_ADMIN: under 24 characters, so the panel stays off', console.error);

// This machine only, by default: the cookie is `Secure`, so players come through a front end that speaks HTTPS (choix de l'agent). In a container, that front end is another machine.
const server = createHttp({ store, world, pepper, now, front, site, admin, commit }).listen(Number(port || 8787), host || '127.0.0.1', () => note(`Hyperbzz listens on ${JSON.stringify(server.address())}`));

const log = createLog(), today = () => new Date().toISOString().slice(0, 10); // UTC, as Open-Meteo counts
let day = today();
/** Real minutes, whatever the speed. The next one starts when this one is over. */
async function tick(): Promise<void> {
  try { await world.tick(); } catch (error) { log(`tick: ${(error as Error).message}`, `tick: ${(error as Error).stack}`); }
  if (today() !== day) { const { calls, cost } = takeSpent(); note(`Open-Meteo on ${day}: ${calls} calls, cost ${cost}`); day = today(); }
  setTimeout(tick, MINUTE);
}
void tick();
