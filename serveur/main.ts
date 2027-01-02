// Starts the server: `node --env-file=.env serveur/main.ts`. Its settings are described in .env.exemple.
import { readFileSync } from 'node:fs';
import { isIP } from 'node:net';
import { basename, join, resolve } from 'node:path';
import type { Accessory } from '../commun/api.ts';
import { MINUTE } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { trialJourneys, trialTowns } from '../commun/trial.ts';
import { createAdmin } from './admin.ts';
import { openLocal, openServer } from './database.ts';
import { createFlock } from './flock.ts';
import { createHttp, frontOf } from './http.ts';
import { readJourneys } from './journeys.ts';
import { createLog, note } from './log.ts';
import { openSite } from './static.ts';
import { openStore } from './store.ts';
import { openMeteo, recorded, takeSpent } from './weather.ts';
import { createWorld } from './world.ts';

function refuse(reason: string): never {
  console.error(reason);
  process.exit(1);
}

const { HYPERBZZ_PEPPER: pepper = '', HYPERBZZ_DATABASE_URL: url, HYPERBZZ_HOST: host, HYPERBZZ_PORT: port, HYPERBZZ_FRONT: front, HYPERBZZ_ADMIN: key = '', HYPERBZZ_SPEED: speed, HYPERBZZ_SCENARIO: scenario, HYPERBZZ_TRIAL: trial, HYPERBZZ_COMMIT: commit, OPEN_METEO_URL: service, NODE_ENV } = process.env;
if (pepper.length < 32) refuse('HYPERBZZ_PEPPER: 32 characters or more, see .env.exemple');
if (!url && NODE_ENV === 'production') refuse('HYPERBZZ_DATABASE_URL: in production, the address of the PostgreSQL database, postgres://user:password@host:5432/database');
// A `/` or a `#` written as it is in the password would cut the address there, and a part of the password would be taken for a host or a name, which are logged.
if (url && !(/^postgres(ql)?:/.test(url) && URL.canParse(url) && new URL(url).username && /^\/[^/@]+$/.test(new URL(url).pathname))) refuse('HYPERBZZ_DATABASE_URL: a whole address, postgres://user:password@host:5432/database, the signs of the password written %2F, %23…');
if (host && !isIP(host)) refuse('HYPERBZZ_HOST: one IP address of this machine, the one to listen on');
if (front && !frontOf(front)) refuse('HYPERBZZ_FRONT: one IP address, or one range such as 192.0.2.0/24, that the front end calls from; or several, between commas and without spaces. An IPv6 range that meets the IPv4 addresses (::ffff:…) is refused: write the IPv4 range instead');
// `fetch` would write the whole address in its error, password included.
if (service && !(URL.canParse(service) && new URL(service).username + new URL(service).password === '')) refuse('OPEN_METEO_URL: a whole address, without user:password@. A key goes into OPEN_METEO_KEY');
if (NODE_ENV === 'production' && (speed || scenario || trial)) refuse('HYPERBZZ_SPEED, HYPERBZZ_SCENARIO and HYPERBZZ_TRIAL are for trials: refused in production');
if (front) note(`HYPERBZZ_FRONT: the players' addresses are those that ${front} gives in X-Forwarded-For`);
else if (NODE_ENV === 'production') note('HYPERBZZ_FRONT is empty: behind a front end, all the players share the same limits', console.error);
if (speed && !(Number(speed) > 0 && Number.isFinite(Number(speed)))) refuse('HYPERBZZ_SPEED: a number above 0');
if (speed && !scenario) refuse('HYPERBZZ_SPEED needs HYPERBZZ_SCENARIO: a fast clock would call the weather service as many times too often');

const start = Date.now(), pace = Number(speed || 1), now = () => Math.floor(start + (Date.now() - start) * pace);
const data = join(import.meta.dirname, '../referentiel'), site = openSite({ '/': join(import.meta.dirname, trial ? '../moteur/dist-essai' : '../moteur/dist'), '/referentiel/': data });
const accessories: Accessory[] = JSON.parse(readFileSync(join(data, 'accessoires.json'), 'utf8')), known: Town[] = JSON.parse(readFileSync(join(data, 'villes.json'), 'utf8'));
const towns = trial ? trialTowns(known) : known, journeys = trial ? trialJourneys(towns, readJourneys(data)) : readJourneys(data);
const source = scenario ? recorded(join(import.meta.dirname, `scenarios/${scenario}.json`), now) : openMeteo;
const where = trial ? 'in memory' : url ? `${new URL(url).host}${new URL(url).pathname}` : resolve('base-locale'); // without its user and its password. Out of production, a folder where the server starts
const lost = (why: Error): never => refuse(`the database ${where}: the session that keeps other servers away is lost (${why.message}). This one stops, for the platform to start it again`); // choix de l'agent: the simplest that is sure
const database = await (trial ? openLocal() : url ? openServer(url, lost) : openLocal(where)).catch((error: NodeJS.ErrnoException) => refuse(`the database ${where} does not open: ${error.message || error.code}`));
if (!database) refuse(`another server already runs on the database ${where}: this one stops, and has changed nothing. docs/exploitation.md, « Un seul serveur par base »`);
const store = await openStore(database);
note(`the database: ${where}, PostgreSQL ${(await database.query<{ server_version: string }>('SHOW server_version'))[0].server_version}`);
const world = await createWorld({ store, source, now, pace, random: Math.random, journeys, towns, accessories }).catch((error: Error) => refuse(error.message)); // a bee flies on a journey that is no longer there
const build = /^\d{8}-\d{6}-[\da-f]+$/.exec(basename(join(import.meta.dirname, '..')))?.[0] ?? (commit || null); // the folder that outils/deployer.mjs names, or what the image was built from
const admin = createAdmin({ key, now, store, world, journeys, build });
if (admin) note('HYPERBZZ_ADMIN: the panel is on, at /admin.html');
else if (key) note('HYPERBZZ_ADMIN: under 24 characters, so the panel stays off', console.error);

// This machine only, by default: the cookie is `Secure`, so players come through a front end that speaks HTTPS (choix de l'agent). In a container, that front end is another machine.
export const server = createHttp({ store, world, pepper, now, front, site, admin, flock: createFlock({ now, store, world, journeys }), commit }).listen(Number(port || 8787), host || '127.0.0.1', () => note(`Hyperbzz listens on ${JSON.stringify(server.address())}`));

const log = createLog(), today = () => new Date().toISOString().slice(0, 10); // UTC, as Open-Meteo counts
let day = today();
/** Real minutes, whatever the speed. The next one starts when this one is over. */
async function tick(): Promise<void> {
  try { await world.tick(); } catch (error) { log(`tick: ${(error as Error).message}`, `tick: ${(error as Error).stack}`); }
  if (today() !== day) { const { calls, cost } = takeSpent(); note(`Open-Meteo on ${day}: ${calls} calls, cost ${cost}`); day = today(); }
  setTimeout(tick, MINUTE);
}
void tick();
