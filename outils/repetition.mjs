// Rehearses the update of the collection on a real PostgreSQL: hives made by the code of the version before, opened by the version of this folder. docs/exploitation.md says when.
//   node outils/repetition.mjs postgres://<user>:<password>@127.0.0.1:<port>/postgres [--graine 7] [--avant c971bf2]
// It compares each hive with what it was, opens the database twice at the same moment, cuts a migration in the middle, sends bees at the same moment, then plays 300 journeys at random.
// --graine plays the same journeys again. --avant: the git revision that is « before »; the one in production, until the collection is.
// It works in databases of its own, `repetition_…`, and removes them: the user must be allowed to create some. Only on this machine.
// Not run by check.mjs: it needs a PostgreSQL 17, and about five minutes.
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, readFileSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import pg from 'pg';
import { LEVEL_KM } from '../commun/dosage.ts';
import { energyAt } from '../commun/flight.ts';
import { lootOf } from '../commun/gifts.ts';
import { levelOf, seatsOf } from '../commun/levels.ts';
import { DAY, HOUR, MINUTE } from '../commun/sun.ts';
import { openServer } from '../serveur/database.ts';
import { createHttp } from '../serveur/http.ts';
import { secretHash, writeCookie } from '../serveur/secret.ts';
import { VERSIONS, openStore } from '../serveur/store.ts';
import { recorded } from '../serveur/weather.ts';
import { readJourneys } from '../serveur/journeys.ts';
import { createWorld } from '../serveur/world.ts';

const BEFORE = 2, GONE = ['bee.draws', 'bee.landing', 'hive.outfit']; // the version of the database that --avant makes, and the only columns that leave it: the first and the last live elsewhere, `landing` was read by nobody
const GIVEN = 20, JOURNEYS = 300, PARTS = ['vent-de-face', 'tempete', 'neige', 'vent-de-dos']; // what every hive had from the start; a part of the journeys for each weather

const { values: options, positionals: [url = ''] } = parseArgs({ allowPositionals: true, options: { graine: { type: 'string', default: String(Date.now() % 1e6) }, avant: { type: 'string', default: 'c971bf2' } } });
const root = join(import.meta.dirname, '..'), pepper = 'the pepper of a rehearsal, no secret', seed = Number(options.graine);
function refuse(reason) { console.log(reason); process.exit(1); }
if (!URL.canParse(url) || !/^postgres(ql)?:$/.test(new URL(url).protocol) || new URL(url).pathname.length < 2) refuse('an address is needed: postgres://user:password@127.0.0.1:port/database');
if (!['127.0.0.1', 'localhost', '[::1]'].includes(new URL(url).hostname) || new URL(url).search) refuse('only a database of this machine, by 127.0.0.1, and nothing after its name'); // `?host=` would lead elsewhere
if (!Number.isInteger(seed)) refuse('--graine: a whole number');

// ---- What was checked, and what went wrong
let checks = 0;
const faults = [], journal = [], say = console.log;
const check = (ok, what) => { checks++; if (!ok) { faults.push(what); say(`  FAULT  ${what}`); } return ok; };
/** The errors that the game writes in its journal: there must be none. */
console.error = text => { journal.push(text); say(`  JOURNAL  ${text}`); };
const quiet = what => check(journal.splice(0).length === 0, `${what}: an error in the journal`);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- The databases
const master = new pg.Client({ connectionString: url }), made = [];
const at = name => Object.assign(new URL(url), { pathname: `/${name}` }).href;
async function copyOf(name) {
  const copy = `repetition_${process.pid}_${made.length}`;
  made.push(copy);
  await master.query(`CREATE DATABASE ${copy} TEMPLATE ${pg.escapeIdentifier(name)}`); // refused while someone else is on it
  return copy;
}
const lost = why => { if (made.length) { faults.push('lost'); say(`  FAULT  a database is lost: ${why.message}`); } }; // at the end, `clean` closes what is still open
const open = async name => await openServer(at(name), lost);
/** Opens one, for as long as `work` lasts. */
async function within(name, work) { const db = await open(name); try { return await work(db); } finally { await db.close(); } }
const git = (...args) => execFileSync('git', ['-C', root, ...args], { stdio: 'pipe' });
let folder = ''; // the version before, on the disk
async function clean() {
  if (folder) { git('worktree', 'remove', '--force', folder); rmSync(join(folder, '..'), { recursive: true, force: true }); folder = ''; }
  for (const name of made.splice(0)) await master.query(`DROP DATABASE IF EXISTS ${name} WITH (FORCE)`);
}

// ---- What was there before, and what must be there after
const columnsOf = async db => (await db.query("SELECT table_name || '.' || column_name AS name FROM information_schema.columns WHERE table_schema = 'public' AND table_name <> 'schema_version' ORDER BY table_name, ordinal_position")).map(row => row.name);
/** For each table, its lines and the sum of their hashes: equal, it holds the same lines, in any order. */
async function weigh(db, columns) {
  const weights = {};
  for (const [table, names] of Object.entries(Object.groupBy(columns, name => name.split('.')[0]))) {
    [weights[table]] = await db.query(`SELECT count(*) AS lines, coalesce(sum(hashtextextended(x::text, 0)), 0)::text AS sum FROM (SELECT ${names.join(', ')} FROM ${table}) AS x`);
  }
  return weights;
}
async function readBefore(db) {
  const [{ version }] = await db.query('SELECT max(version) AS version FROM schema_version');
  if (version !== BEFORE) throw new Error(`the database is at version ${version}, and this rehearsal starts from version ${BEFORE}`);
  const columns = await columnsOf(db), kept = columns.filter(name => !GONE.includes(name));
  const bees = await db.query(`SELECT id, hive, sister, phase, s, t, stage, energy, destination, free, woken_at AS "wokenAt",
    (SELECT e.s FROM event AS e WHERE e.bee = bee.id AND e.kind = 'landed' ORDER BY e.t DESC LIMIT 1) AS landed FROM bee ORDER BY hive, sister`);
  const hives = await db.query('SELECT id, outfit, (SELECT draws FROM bee WHERE bee.hive = hive.id ORDER BY sister DESC LIMIT 1) AS draws, ARRAY(SELECT item FROM find WHERE find.hive = hive.id) AS found FROM hive ORDER BY id');
  const mine = Map.groupBy(bees, bee => bee.hive);
  return { all: await weigh(db, columns), columns, kept, weights: await weigh(db, kept), hives: hives.map(hive => ({ ...hive, bees: mine.get(hive.id) ?? [] })) };
}

const read = file => JSON.parse(readFileSync(join(root, 'referentiel', file), 'utf8')), ofLine = name => read(`lignes/lyon-valensole/${name}.json`);
const line = ofLine('ligne'), places = ofLine('lieux'), spots = ofLine('emplacements'), villages = ofLine('villages'), accessories = read('accessoires.json'), towns = read('villes.json'), everywhere = towns.map(town => ({ ...town, open: true }));
const lyon = readJourneys().get('lyon'), journeys = new Map(towns.map(({ id }) => [id, lyon])); // the rehearsal is about the database: every bee flies one line, whose metres are written below
const loot = lootOf(accessories, towns), pets = new Set(towns.map(town => town.item)), anchorOf = new Map(accessories.map(x => [x.id, x.anchor]));
/** The same numbers for the same seed (mulberry32). */
const chance = from => () => { from = (from + 0x6d2b79f5) | 0; let x = Math.imul(from ^ (from >>> 15), 1 | from); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 2 ** 32; };
/** This version on a database, its clock in `clock.t`. */
async function start(db, clock, random, weather, among = towns) {
  const now = () => Math.floor(clock.t), store = await openStore(db);
  return { store, now, world: await createWorld({ store, source: recorded(join(root, `serveur/scenarios/${weather}.json`), now), now, random, journeys, towns: among, accessories }) };
}
/** The door of a server, this one or that of before. A cookie opens the hive. */
async function serve(server) {
  await once(server.listen(0, '127.0.0.1'), 'listening');
  return {
    async ask(route, cookie, body) {
      const [method, path] = route.split(' ');
      const answer = await fetch(`http://127.0.0.1:${server.address().port}/api/${path}`, { method, headers: { cookie: cookie ?? '', ...(body && { 'Content-Type': 'application/json' }) }, body: body && JSON.stringify(body) });
      return { status: answer.status, body: answer.status === 204 ? null : await answer.json(), cookie: answer.headers.get('set-cookie')?.split(';')[0] };
    },
    stop: () => { server.close(); server.closeAllConnections(); },
  };
}

/** Opens this version on the database, and compares each hive with what it was. `opened`: the number and the cookie of each one, from the version before. */
async function compare(db, before, opened) {
  const clock = { t: Math.max(...before.hives.flatMap(hive => hive.bees.map(bee => bee.t))) }, { store, world, now } = await start(db, clock, chance(seed), 'canicule');
  quiet('the opening');
  const after = await columnsOf(db), weights = await weigh(db, before.kept.filter(name => after.includes(name)));
  check(same(before.columns.filter(name => !after.includes(name)), before.columns.filter(name => GONE.includes(name))), `the columns that leave are ${GONE.join(', ')}`);
  for (const [table, weight] of Object.entries(before.weights)) check(same(weights[table], weight), `the table ${table} holds the same lines`);
  for (const [table, { lines }] of Object.entries(before.weights)) say(`  ${table}: ${lines}`);
  const others = (await store.linesFlown()).filter(({ town, version }) => version !== journeys.get(town).line.version);
  check(!others.length, `the bees on their way fly the journeys of this version, and not ${JSON.stringify(others)}`); // or the server refuses to start

  const door = await serve(createHttp({ store, world, pepper, now })), last = new Map();
  try {
    for (const hive of before.hives.toSorted((a, b) => Math.max(...a.bees.map(bee => bee.t)) - Math.max(...b.bees.map(bee => bee.t)))) {
      const { id, bees, outfit, found } = hive, own = what => `hive ${id}: ${what}`;
      if (!check(bees.length > 0, own('has a bee'))) continue;
      clock.t = Math.max(...bees.map(bee => bee.t)); // the instant she was last written: a bee in flight is still there
      const { cookie, secret } = opened.find(hive => hive.id === id), { status, body: player } = await door.ask('GET player', cookie);
      if (!check(status === 200, own(`answers ${status}`))) continue;
      const arrivals = bees.filter(bee => bee.phase === 'arrived').length, level = levelOf(bees.reduce((sum, bee) => sum + (bee.phase === 'flying' ? bee.landed ?? 0 : bee.s), 0) / 1000, arrivals);
      const gifts = level - 1 + arrivals, cards = Math.min(gifts, towns.filter(town => town.open).length - 1), had = await given(db, id), kept = { cards: await store.cards(id), items: await store.items(id) }; // `kept`: the base, where a gift that someone at the inn has yet to hand over is hers already
      const owned = new Set([...had, ...found]), free = loot.filter(item => !owned.has(item)).length;
      const flightOf = ({ destination, ...bee }) => ({ ...bee, destination, ...(bee.phase === 'flying' && destination === null && { free: true, energy: 100 }) }); // from before the villages: a full gauge
      check(same(player.bees.map(bee => [bee.sister, bee.town, bee.phase, bee.km]), bees.map(bee => [bee.sister, 'lyon', bee.phase, bee.s / 1000])), own('the same bees, at the same kilometre'));
      check(same(player.bees.map(bee => bee.energy), bees.map(bee => energyAt(flightOf(bee), clock.t))), own('the same gauges'));
      check(player.bees.every(bee => same(bee.outfit, outfit)), own('the same outfit'));
      check(had.length === GIVEN && [...owned, ...outfit].every(item => player.items.includes(item)), own(`the ${GIVEN} objects of the start, all the finds, and all that she wears`));
      check(kept.items.length === owned.size + (arrivals ? 1 : 0) + Math.min(gifts - cards, free) && new Set(kept.items).size === kept.items.length, own('the objects that are due, and no more'));
      check([player.level, player.seats, player.nextAt].join() === [level, seatsOf(level), LEVEL_KM[level] ?? null].join(), own(`level ${level}`));
      check(kept.cards.length === 1 + cards && player.cards[0].town === 'lyon' && player.cards[0].source === 'first', own('the card of Lyon, and those that are due'));
      check(kept.cards.length + kept.items.length - player.cards.length - player.items.length === player.scenes.filter(scene => scene.to).length, own('nothing is left out but what waits at an inn'));
      check(same(Object.entries(Object.groupBy(player.scenes, scene => scene.kind)).map(([kind, all]) => `${kind} ${all.length}`).sort(), [['arrived', arrivals], ['level', level - 1], ['wheel', arrivals]].filter(([, n]) => n).map(([kind, n]) => `${kind} ${n}`)), own('a scene for each arrival, each level, each wheel'));
      check(same((await store.hive(id)).draws, hive.draws ?? { lastDraw: null, lastSeen: null, active: 0, empty: 0, today: 0, day: '' }), own('the same draws'));
      check(same((await door.ask('GET player', cookie)).body, player), own('nothing more the second time'));
      const session = await door.ask('POST session', undefined, { secret });
      check(session.status === 204 && session.cookie === cookie, own('its number still opens it'));
      last.set(id, { cookie, player });
    }
    clock.t = Math.max(...before.hives.flatMap(hive => hive.bees.map(bee => bee.t))) + 5 * DAY; // the server has been stopped: all have landed since
    for (const [id, { cookie, player }] of last) {
      const { body: later } = await door.ask('GET player', cookie), again = (await door.ask('GET player', cookie)).body;
      check(later.bees.every((bee, i) => bee.phase !== 'flying' && bee.km >= player.bees[i].km) && later.bees.length === player.bees.length, `hive ${id}: five days later, all have landed and none has gone back`);
      check(player.items.every(item => later.items.includes(item)) && same(again, later), `hive ${id}: five days later, nothing is lost and nothing comes twice`);
    }
    quiet('the hives');
  } finally { door.stop(); }
  const count = phase => before.hives.flatMap(hive => hive.bees).filter(bee => bee.phase === phase).length;
  say(`  ${before.hives.length} hives; bees: ${count('resting')} at rest, ${count('flying')} in flight, ${count('arrived')} arrived`);
}
const given = async (db, hive) => (await db.query("SELECT item FROM owned WHERE hive = $1 AND source = 'given'", [hive])).map(row => row.item);
/** The index `bee_town` refuses them, and the migration would undo itself. The game has never made one. */
const doubles = async db => (await db.query("SELECT hive FROM bee WHERE phase <> 'arrived' GROUP BY hive HAVING count(*) > 1")).map(row => row.hive);

// ---- The hives of the version before, made by its own code
async function fill(name) {
  const tree = join(mkdtempSync(join(tmpdir(), 'hyperbzz-repetition-')), 'avant');
  git('worktree', 'add', '--detach', tree, options.avant); folder = tree;
  symlinkSync(join(root, 'node_modules'), join(folder, 'node_modules'));
  const old = Object.assign({}, ...await Promise.all(['store', 'world', 'http', 'database'].map(file => import(join(folder, `serveur/${file}.ts`)))));
  const catalogue = JSON.parse(readFileSync(join(folder, 'referentiel/accessoires.json'), 'utf8')), db = await old.openServer(at(name), lost), clock = { t: Date.parse('2026-06-21T07:52:03.456Z') };
  // Two hives from before the villages, as the first version of the database held them: one in flight, one at an inn of fortune.
  await old.openStore(db, old.VERSIONS.slice(0, 1));
  const elders = [1, 2].map(id => { const secret = String(id).padStart(16, '0'); return { id, secret, cookie: `hive=${writeCookie(secret, pepper)}` }; });
  for (const { secret } of elders) await db.query("INSERT INTO hive (secret_hash, pseudo) VALUES ($1, 'Before the villages')", [secretHash(secret, pepper)]);
  await db.query("INSERT INTO bee (hive, sister, line_version, phase, s, t, stage, woken_at, landing, energy) VALUES (1, 1, 1, 'flying', 61000, $1, 2, $2, NULL, 40), (2, 1, 1, 'resting', 33333, $1, 1, $2, 'sunset', 40)", [clock.t, clock.t - 3 * HOUR]);
  await db.query("INSERT INTO event (bee, t, kind, s) VALUES (1, $1, 'wake', 0), (1, $2, 'landed', 40000), (1, $3, 'wake', 40000), (2, $3, 'wake', 0), (2, $4, 'landed', 33333)", [clock.t - 20 * HOUR, clock.t - 18 * HOUR, clock.t - 3 * HOUR, clock.t]);
  const now = () => Math.floor(clock.t), store = await old.openStore(db), random = chance(seed);
  const world = await old.createWorld({ store, source: recorded(join(root, 'serveur/scenarios/vent-de-dos.json'), now), now, random, line, places, villages, spots, accessories: catalogue });
  const door = await serve(old.createHttp({ store, world, pepper, now }));
  const born = async pseudo => { const { body, cookie } = await door.ask('POST hive', undefined, { pseudo }), id = await store.hiveOf(secretHash(body.secret, pepper)); return { id, cookie, secret: body.secret }; };
  const state = async hive => (await door.ask('GET state', hive.cookie)).body;
  const leave = async hive => { // for the furthest halt she can pay
    const { stops } = await state(hive), stop = stops.findLast(stop => stop.inReach);
    if (stop) await door.ask('POST depart', hive.cookie, { village: stop.id }); else clock.t = Math.min(...stops.map(stop => stop.readyAt ?? Infinity)) + MINUTE;
  };
  /** To the end of the line; her player looks each half hour, and takes what waits by the road until he has `wanted` objects. */
  async function travel(hive, wanted) {
    for (;;) {
      const { flight, forecast } = await state(hive), found = (await door.ask('GET finds', hive.cookie)).body.length;
      if (flight.phase === 'arrived') return found;
      if (flight.phase === 'resting') { await leave(hive); continue; }
      const { glimmer } = found < wanted ? (await door.ask('POST presence', hive.cookie, { gestureAgo: 0 })).body : { glimmer: null };
      clock.t = glimmer ? glimmer.passesAt : wanted > found ? Math.min(clock.t + 31 * MINUTE, forecast.landsAt + 1) : forecast.landsAt + 1;
      if (glimmer) await door.ask(`POST finds/${glimmer.id}`, hive.cookie);
    }
  }
  const waits = await born('Never left'), thrice = await born('Three arrivals'), collector = await born('All the objects');
  for (let i = 0; i < 3; i++) { if (i) await door.ask('POST sister', thrice.cookie); await travel(thrice, i); }
  await door.ask('POST out', thrice.cookie); await door.ask('PUT outfit', thrice.cookie, { items: ['acc-bob', 'acc-echarpe', 'acc-manette'] });
  const all = catalogue.filter(x => x.model && !x.given).length;
  for (let found = await travel(collector, 3); found < all;) { // three a day at most, for a hive
    await door.ask('POST sister', collector.cookie); clock.t += DAY; found = await travel(collector, all);
  }
  const second = await born('A sister in flight'), first = await born('In flight'), inn = await born('At an inn');
  await travel(second, 1); await door.ask('POST sister', second.cookie); await door.ask('PUT outfit', second.cookie, { items: ['acc-beret'] });
  await leave(second); await leave(inn); clock.t = Math.max(...await Promise.all([second, inn].map(async hive => (await state(hive)).forecast.landsAt))) + 12 * HOUR; await state(inn);
  await leave(second); await leave(first); clock.t += 40 * MINUTE;
  for (const hive of [first, second]) check((await state(hive)).flight.phase === 'flying', `hive ${hive.id} is in flight`);
  check((await state(waits)).flight.stage === 0 && (await state(thrice)).sister === 3 && (await door.ask('GET finds', collector.cookie)).body.length === all, 'the hives of before are as wanted');
  door.stop(); quiet('the version before'); await db.close();

  // What the version before can only be made to do by its own table: two bees on their way. The migration refuses, and changes nothing.
  const twins = await copyOf(name);
  await within(twins, async db => { await (await old.openStore(db)).addBee(waits.id, 2, line.version, { phase: 'resting', s: 0, t: clock.t, stage: 0, wokenAt: null, destination: null, free: false, energy: 100 }); });
  await within(twins, async db => {
    const { all, columns } = await readBefore(db);
    check(same(await doubles(db), [waits.id]), 'two bees on their way are found by the query');
    await openStore(db).then(() => check(false, 'two bees on their way stop the migration'), error => check(error.constraint === 'bee_town' || /bee_town/.test(error.message), 'the index bee_town says why the migration stops'));
    check(same(await weigh(db, columns), all) && same(await columnsOf(db), columns) && !!await old.openStore(db), 'two bees on their way: nothing has changed, and the version before still opens');
  });
  return { opened: [...elders, waits, thrice, collector, second, first, inn], players: { waits: waits.id, flying: 1, fortune: 2, thrice: thrice.id, collector: collector.id } };
}

// ---- Two at the same moment, on connections of their own
async function openings(name, opened) {
  const twice = await copyOf(name), alone = await copyOf(name), cut = await copyOf(name), versions = db => db.query('SELECT version FROM schema_version ORDER BY version').then(rows => rows.map(row => row.version));
  const all = VERSIONS.map((_, i) => i + 1);
  await within(twice, async db => { await Promise.all([openStore(db), openStore(db)]); check(same(await versions(db), all), 'two openings at the same moment: each version once'); });
  const [first, second] = await Promise.all([open(alone), open(alone)]), one = first ?? second;
  check(!(first && second) && !!one, 'two servers at the same moment: one has the database, the other changes nothing');
  await openStore(one); check(same(await versions(one), all), 'the server that has it migrates'); await one.close();

  await within(cut, async db => { // the connection falls in the middle of the migration
    const before = await readBefore(db), last = VERSIONS.at(-1), half = last.length >> 1;
    const broken = openStore(db, [...VERSIONS.slice(0, -1), [...last.slice(0, half), 'SELECT pg_sleep(60)', ...last.slice(half)]]).then(() => false, () => true);
    for (let killed = 0; !killed;) ({ rowCount: killed } = await master.query("SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = $1 AND state = 'active' AND query LIKE 'SELECT pg_sleep%'", [cut]));
    check(await broken, 'a migration cut in the middle fails');
    check(same(await weigh(db, before.columns), before.all) && same(await versions(db), VERSIONS.slice(0, -1).map((_, i) => i + 1)), 'a migration cut in the middle has changed nothing');
    await compare(db, before, opened);
  });
}
async function races(name, { thrice, collector }) {
  await within(await copyOf(name), async db => {
    const clock = { t: Date.parse('2026-09-01T10:00:00Z') }, random = chance(seed), { store, world } = await start(db, clock, random, 'canicule', everywhere), away = player => player.bees.filter(bee => bee.phase !== 'arrived');
    const cards = towns.filter(town => town.id !== 'lyon').map(town => town.id);
    for (const hive of [thrice, collector]) { const has = (await store.cards(hive)).map(card => card.town); for (const town of cards) if (!has.includes(town)) await store.addCard(hive, town, 'talk', clock.t); }
    /** Sends them all at once: the ranks that left, and the refusals. */
    const send = async (hive, ids) => { const all = await Promise.all(ids.map(id => world.send(hive, id))); return [all.filter(x => x.sent).length, ...all.map(x => x.refused).filter(Boolean).sort()].join(' '); };
    check((await world.player(thrice)).seats === 2 && (await world.player(collector)).seats === 2, 'two hives with two places');
    check(await send(thrice, [cards[0], cards[0]]) === '1 on-her-way', 'the same bee twice at the same moment: she leaves once');
    check(await send(thrice, [cards[1], cards[2]]) === '1 full', 'two bees at the same moment for one place: one leaves');
    await world.send(collector, cards[0]);
    check(await send(collector, cards.slice(1, 11)) === `1${' full'.repeat(9)}`, 'ten bees at the same moment for one place: one leaves');

    for (let round = 0; round < 25; round++) { // the last bees land while others are sent
      const { bees } = await world.player(thrice), flying = bees.filter(bee => bee.phase !== 'arrived').map(bee => bee.sister);
      for (const { id, sister, flight } of await store.bees(thrice)) if (flying.includes(sister)) await store.save(id, { flight: { ...flight, phase: 'flying', s: line.length - 500, t: clock.t, stage: 1, wokenAt: clock.t, destination: line.length }, samples: [], events: [] });
      clock.t += 10 * MINUTE;
      const free = cards.filter(town => !bees.some(bee => bee.town === town && bee.phase !== 'arrived')), wanted = free.slice(round, round + 7), jobs = [() => world.tick(), () => world.state(thrice, flying[0]), () => world.player(thrice), ...wanted.map(town => () => world.send(thrice, town))];
      const answers = await Promise.all(jobs.map(job => [random(), job]).toSorted(([a], [b]) => a - b).map(([, job]) => job())), player = await world.player(thrice), told = kind => player.scenes.filter(scene => scene.kind === kind).length;
      const landed = player.bees.length - away(player).length, sent = answers.filter(answer => answer?.sent).length;
      check(away(player).length <= player.seats && sent === Math.min(7, player.seats), `landing ${round}: every place is taken, and no more`);
      check(landed === bees.length && told('arrived') === landed && told('wheel') === landed && told('level') === player.level - 1, `landing ${round}: each arrival has given once`);
    }
    quiet('at the same moment');
  });
}

// ---- The journeys
async function play(name, hive, part, wanted) {
  const random = chance(seed + part), among = list => list[Math.floor(random() * list.length)], clock = { t: Date.parse('2026-07-15T06:00:00Z') };
  await within(name, async db => {
    const { store, world } = await start(db, clock, random, PARTS[part], everywhere), scenes = new Map(), talked = [];
    let last = null, step = 0, steps = 0, five = 0, full = 0, talks = 0, refusals = 0;
    const away = player => player.bees.filter(bee => bee.phase !== 'arrived'), arrived = player => player.bees.length - away(player).length, faultsBefore = faults.length;
    /** All that must hold at any instant. */
    async function look() {
      const shown = await world.player(hive), player = { ...shown, cards: await store.cards(hive), items: await store.items(hive) }, on = away(player), worn = on.flatMap(bee => bee.outfit), told = kind => [...scenes.values()].filter(scene => scene.kind === kind);
      const own = what => `part ${part} (${PARTS[part]}), step ${step}, ${new Date(clock.t).toISOString()}, seed ${seed}: ${what}`;
      for (const scene of player.scenes) scenes.set(scene.id, scene);
      const gifts = [...told('wheel'), ...told('level')].map(scene => scene.gift).concat(talked).filter(Boolean), cardsGiven = gifts.flatMap(gift => gift.card ?? []), itemsGiven = [...gifts.flatMap(gift => gift.item ?? []), ...told('arrived').flatMap(scene => scene.item ?? [])];
      const cards = player.cards.map(card => card.town);
      check(!last || (player.bees.length >= last.bees.length && last.bees.every((bee, i) => player.bees[i].km >= bee.km && player.bees[i].town === bee.town && !(bee.phase === 'arrived' && player.bees[i].phase !== 'arrived'))), own('a bee has gone back'));
      check(on.length <= player.seats && player.seats === player.level, own('more bees than places'));
      check(new Set(on.map(bee => bee.town)).size === on.length, own('two bees of one town on their way'));
      check(new Set(worn).size === worn.length, own('an object on two bees'));
      check(on.every(bee => bee.outfit.every(item => player.items.includes(item) || pets.has(item)) && new Set(bee.outfit.map(id => anchorOf.get(id))).size === bee.outfit.length), own('she wears what nobody owns'));
      check(player.bees.every(bee => bee.energy >= 0 && bee.energy <= 100 && bee.km <= line.length / 1000), own('a gauge or a place out of bounds'));
      check(!last || (player.level >= last.level && last.items.every(item => player.items.includes(item)) && last.cards.every(({ town }) => cards.includes(town))), own('something is lost'));
      check(told('arrived').length === arrived(player) && told('wheel').length === arrived(player) && told('level').length === player.level - 1, own('an arrival or a level gives once'));
      check(new Set(cards).size === cards.length && same(cardsGiven.concat('lyon').sort(), cards.toSorted()), own('each card comes once, from a gift that was told'));
      check(new Set(itemsGiven).size === itemsGiven.length && itemsGiven.every(item => player.items.includes(item)) && new Set(player.items).size === player.items.length, own('each object comes once'));
      check(player.cards.length + player.items.length - shown.cards.length - shown.items.length <= player.bees.filter(bee => bee.talk).length, own('more is left out than what waits at the inns'));
      quiet(own('the journal'));
      five += on.length === 5; full ||= cards.length === towns.length ? arrived(player) : 0; steps++;
      return last = player;
    }
    const from = arrived(await look());
    while (arrived(last) - from < wanted && faults.length === faultsBefore) {
      step++; clock.t += 1 + random() * 1.5 * HOUR;
      const player = await look(), on = away(player);
      if (random() < 0.7) for (const { sister, phase, talk } of on) {
        if (talk && random() < 0.5) { const { gift, first } = await world.talk(hive, sister); talks += first; if (first && gift && ![...scenes.values()].some(scene => scene.kind === 'level' && same(scene.gift, gift))) talked.push(gift); }
        if (phase === 'resting' && random() < 0.8) {
          const { stops } = await world.state(hive, sister), reach = stops.filter(stop => stop.inReach), to = random() < 0.5 ? reach.at(-1) : among(stops); // now and then too far: she stays
          if (to) check((await world.depart(hive, sister, to.id)).left === to.inReach, `part ${part}, step ${step}, seed ${seed}: she leaves when she can pay`);
        }
        if (phase === 'flying' && random() < 0.2) {
          const glimmer = await world.presence(hive, sister, 0);
          if (glimmer && glimmer.passesAt > clock.t) { clock.t = glimmer.passesAt; await world.touch(hive, sister, glimmer.id); }
        }
      }
      if (on.length && random() < 0.2) { // with an object of another bee now and then
        const picked = Object.values(Object.groupBy(player.items, id => anchorOf.get(id))).filter(() => random() < 0.2).map(among);
        await world.wear(hive, among(on).sister, picked);
      }
      for (let more = random() < 0.5; more; more = random() < 0.6) {
        const { bees, seats } = await world.player(hive), cards = await store.cards(hive), town = among(random() < 0.9 ? cards.map(card => card.town) : towns.map(town => town.id)), busy = bees.filter(bee => bee.phase !== 'arrived');
        const why = !cards.some(card => card.town === town) ? 'no-card' : busy.some(bee => bee.town === town) ? 'on-her-way' : busy.length >= seats ? 'full' : null, { refused, sent } = await world.send(hive, town);
        check(refused === why && !!sent === !why, `part ${part}, step ${step}, seed ${seed}: sent or refused as it should`); refusals += !!why;
      }
      for (const { id } of player.scenes) if (random() < 0.5) await world.sawScene(hive, id);
      await look();
    }
    if (faults.length > faultsBefore) return; // one part has a fault: they all stop
    check(full > 0, `part ${part}, seed ${seed}: the album is full`); check(five > 0, `part ${part}, seed ${seed}: five bees at once`);
    say(`  part ${part} (${PARTS[part]}): ${arrived(last) - from} journeys, ${steps} looks, ${five} of them with five bees; level ${last.level}, album full after ${full} arrivals, ${last.items.length} objects, ${talks} talks, ${refusals} refusals`);
  });
}

// ---- All of it
const began = Date.now(), title = text => say(`\n[${Math.round((Date.now() - began) / 1000)} s] ${text}`);
process.once('SIGINT', () => clean().finally(() => process.exit(130)));
try {
  await master.connect();
  say(`PostgreSQL ${(await master.query('SHOW server_version')).rows[0].server_version}, seed ${seed}`);
  const name = await copyOf('template1');
  title(`the hives of before, made by ${options.avant}`);
  const { opened, players } = await fill(name), ready = await copyOf(name), played = await copyOf(name);
  title('opened by this version'); await within(ready, async db => compare(db, await readBefore(db), opened));
  title('two openings at the same moment, then one that is cut'); await openings(name, opened);
  title('two gestures at the same moment'); await within(played, openStore); await races(played, players);
  title(`${JOURNEYS} journeys`); const parts = [];
  for (const hive of [players.waits, players.fortune, players.flying, players.thrice]) parts.push([await copyOf(played), hive]);
  const stopped = (await Promise.allSettled(parts.map(([copy, hive], part) => play(copy, hive, part, JOURNEYS / PARTS.length)))).find(part => part.reason);
  if (stopped) throw stopped.reason;
} catch (error) { faults.push('stopped'); say(error); } finally { await clean(); await master.end(); }
title(faults.length ? `${faults.length} FAULT(S), seed ${seed}` : `${checks} checks, all good`);
process.exitCode = faults.length ? 1 : 0;
