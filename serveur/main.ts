// Starts the server: `node --env-file=.env serveur/main.ts`. Its settings are described in .env.exemple.
import { readFileSync } from 'node:fs';
import { isIP } from 'node:net';
import { basename, dirname, join, resolve } from 'node:path';
import type { Accessory } from '../commun/api.ts';
import type { Line, Place, Spot } from '../commun/line.ts';
import { MINUTE } from '../commun/sun.ts';
import { createAdmin } from './admin.ts';
import { copiesOf, createBackup } from './backup.ts';
import { createHttp, frontOf } from './http.ts';
import { createLog, note } from './log.ts';
import { openSite } from './static.ts';
import { holdFolder, openStore } from './store.ts';
import { openMeteo, recorded, takeSpent } from './weather.ts';
import { createWorld } from './world.ts';

function refuse(reason: string): never {
  console.error(reason);
  process.exit(1);
}

const { HYPERBZZ_PEPPER: pepper = '', HYPERBZZ_DB: db, HYPERBZZ_HOST: host, HYPERBZZ_PORT: port, HYPERBZZ_FRONT: front, HYPERBZZ_ADMIN: key = '', HYPERBZZ_SPEED: speed, HYPERBZZ_SCENARIO: scenario, HYPERBZZ_COMMIT: commit, OPEN_METEO_URL: service, NODE_ENV } = process.env;
if (pepper.length < 32) refuse('HYPERBZZ_PEPPER: 32 characters or more, see .env.exemple');
if (host && !isIP(host)) refuse('HYPERBZZ_HOST: one IP address of this machine, the one to listen on');
if (front && !frontOf(front)) refuse('HYPERBZZ_FRONT: one IP address, or one range such as 192.0.2.0/24, that the front end calls from; or several, between commas and without spaces. An IPv6 range that meets the IPv4 addresses (::ffff:…) is refused: write the IPv4 range instead');
// `fetch` would write the whole address in its error, password included.
if (service && !(URL.canParse(service) && new URL(service).username + new URL(service).password === '')) refuse('OPEN_METEO_URL: a whole address, without user:password@. A key goes into OPEN_METEO_KEY');
if (NODE_ENV === 'production' && (speed || scenario)) refuse('HYPERBZZ_SPEED and HYPERBZZ_SCENARIO are for trials: refused in production');
if (front) note(`HYPERBZZ_FRONT: the players' addresses are those that ${front} gives in X-Forwarded-For`);
else if (NODE_ENV === 'production') note('HYPERBZZ_FRONT is empty: behind a front end, all the players share the same limits', console.error);
if (speed && !(Number(speed) > 0 && Number.isFinite(Number(speed)))) refuse('HYPERBZZ_SPEED: a number above 0');
if (speed && !scenario) refuse('HYPERBZZ_SPEED needs HYPERBZZ_SCENARIO: a fast clock would call the weather service as many times too often');

process.umask(0o077); // the database and its copies: for the user of the service alone
const start = Date.now(), pace = Number(speed || 1), now = () => Math.floor(start + (Date.now() - start) * pace);
const data = join(import.meta.dirname, '../referentiel'), site = openSite({ '/': join(import.meta.dirname, '../moteur/dist'), '/referentiel/': data });
const read = (file: string) => JSON.parse(readFileSync(join(data, 'lignes/lyon-valensole', file), 'utf8')), line: Line = read('ligne.json'), places: Place[] = read('lieux.json'), spots: Spot[] = read('emplacements.json');
const accessories: Accessory[] = JSON.parse(readFileSync(join(data, 'accessoires.json'), 'utf8'));
const source = scenario ? recorded(join(import.meta.dirname, `scenarios/${scenario}.json`), now) : openMeteo;
const database = db || 'hyperbzz.sqlite';
if (!holdFolder(database)) refuse(`another server already runs on the data folder ${resolve(dirname(database))}: this one stops, and has changed nothing. docs/exploitation.md, « Un seul serveur par dossier »`);
const store = openStore(database);
// Her place is a number of metres: on another line it is another place. Refused rather than moved in silence (choix de l'agent).
const others = store.linesFlown().filter(version => version !== line.version);
if (others.length) refuse(`line: some bees fly on version ${others.join(', ')} of ${line.id}, and this server has version ${line.version}. Put the version of the game before this one back: docs/exploitation.md, « Changer le tracé de la ligne »`);
const backup = createBackup(store, copiesOf(database));
const world = createWorld({ store, source, now, pace, random: Math.random, line, places, spots, accessories });
const build = /^\d{8}-\d{6}-[\da-f]+$/.exec(basename(join(import.meta.dirname, '..')))?.[0] ?? null; // the folder that outils/deployer.mjs names
const admin = createAdmin({ key, now, store, world, line, copies: copiesOf(database), build });
if (admin) note('HYPERBZZ_ADMIN: the panel is on, at /admin.html');
else if (key) note('HYPERBZZ_ADMIN: under 24 characters, so the panel stays off', console.error);

// This machine only, by default: the cookie is `Secure`, so players come through a front end that speaks HTTPS (choix de l'agent). In a container, that front end is another machine.
const server = createHttp({ store, world, pepper, now, front, site, admin, commit }).listen(Number(port || 8787), host || '127.0.0.1', () => note(`Hyperbzz listens on ${JSON.stringify(server.address())}`));

const log = createLog();
/** Real minutes, whatever the speed. The next one starts when this one is over. */
async function tick(): Promise<void> {
  try { await world.tick(); } catch (error) { log(`tick: ${(error as Error).message}`, `tick: ${(error as Error).stack}`); }
  try {
    if (backup(Date.now())) { const { calls, cost } = takeSpent(); note(`backup made; Open-Meteo since the last one: ${calls} calls, cost ${cost}`); }
  } catch (error) { log(`backup: ${(error as Error).message}`, `backup: ${(error as Error).message}; the next try is in an hour`); }
  setTimeout(tick, MINUTE);
}
void tick();
