// The journeys: brings the bees up to the present from the weather of their cells, and sends them from village to village.
import type { Accessory, Brief, Find, Glimmer, LogLine, Player, SendRefusal, StageSheet, State } from '../commun/api.ts';
import { addTallies, badgesOf, tallyOf, type Badge } from '../commun/badges.ts';
import { FIND, GAUGE, LEVEL_KM } from '../commun/dosage.ts';
import { LATE, canTouch, draw, passesAt, pickSpot } from '../commun/draws.ts';
import { advance, depart, energyAt, forecast, hasCoffee, type Flight, type FlightEvent, type WeatherLookup } from '../commun/flight.ts';
import { lootOf, rareGift, type Gift } from '../commun/gifts.ts';
import { seatsOf } from '../commun/levels.ts';
import { pointAt, type Line, type Place, type Spot, type Village } from '../commun/line.ts';
import { communeOver } from '../commun/moments.ts';
import { HOUR, sunTimes } from '../commun/sun.ts';
import type { Town } from '../commun/towns.ts';
import { canLeave, stopsFrom, villageAt, villagesAhead } from '../commun/villages.ts';
import { CALM, cellOf, groundSpeed, headwind, type Weather } from '../commun/weather.ts';
import { createLog } from './log.ts';
import { keep, ownedBy, settle } from './rewards.ts';
import { gainsOf, stagesOf, writeLog, writeSheet } from './stage.ts';
import type { Bee, Encounter, Held, Store } from './store.ts';
import { weatherCache, type WeatherSource } from './weather.ts';

/** A bee is named by her hive and her rank in it, `sister`. For a bee that the hive does not have, the answer is null, or `no-bee`. */
export interface World {
  /** Whether bees can leave from there. Anything can come in `town`. */
  isOpen(town: unknown): boolean;
  /** A new hive, and its first bee at the start of the line. Gives the number of the hive. Anything can come in `town`: null when no open town has this id. */
  create(secretHash: string, pseudo: string, town: unknown): Promise<number | null>;
  /** Brings every flying bee up to the present. Nothing depends on how often: `state` and `depart` catch up too. */
  tick(): Promise<void>;
  state(hiveId: number, sister: number): Promise<State | null>;
  /** The player and all her bees, each one brought up to the present first. */
  player(hiveId: number): Promise<Player>;
  /** Sends the bee of a town, at the start of the line. `sent`: her rank, null when she does not leave, and then nothing changes. */
  send(hiveId: number, town: unknown): Promise<{ sent: number | null; refused: SendRefusal | null; player: Player }>;
  /** The other town of a player whose only bee has never flown. */
  firstTown(hiveId: number, town: unknown): Promise<{ refused: 'bad-town' | 'too-late' | null; player: Player }>;
  /** Sends her to a village. Anything can come in `village`: null when none has this id. `left`: she flies there, sent now or before; otherwise nothing changes, and the state says why. */
  depart(hiveId: number, sister: number, village: unknown): Promise<{ left: boolean; state: State } | null>;
  /** The last bee of the hive that arrived comes out of the tube, whichever one the player looks at. `out` is false, and nothing changes, before an arrival. Neither the weather nor the hour ever holds her back. */
  out(hiveId: number, sister: number): Promise<{ out: boolean; state: State } | null>;
  /** What the bee of the inn says to this one. Null when nobody is there: in flight, never flown, or away from any village. `first`: not told before. */
  talk(hiveId: number, sister: number): Promise<{ gift: Gift | null; first: boolean } | null>;
  /** The page has played it. Once or ten times: it does not come back. */
  sawScene(hiveId: number, id: number): Promise<void>;
  /** Her logbook, the first line first. */
  log(hiveId: number, sister: number): Promise<LogLine[] | null>;
  /** The sheet of one of her stages, null when there is none, or when she has not landed yet. */
  sheet(hiveId: number, sister: number, stage: number): Promise<StageSheet | null>;
  /** Her player looks at the page, `gestureAgo` milliseconds after the last gesture. What waits for her, null when nothing does or when she does not fly. */
  presence(hiveId: number, sister: number, gestureAgo: number): Promise<Glimmer | null>;
  /** Takes what waits for her. `given` is false when the hive had it already. Null when it is out of reach, whatever the reason. */
  touch(hiveId: number, sister: number, id: number): Promise<{ given: boolean; find: Find } | null>;
  /** All that the hive found, the first one first. */
  finds(hiveId: number): Promise<Find[]>;
  /** Dresses one bee, and takes these objects off the others on their way. Anything can come in `items`: gives the code of the refusal, and then nothing changes. */
  wear(hiveId: number, sister: number, items: unknown): Promise<'bad-outfit' | 'reserved' | 'not-owned' | 'arrived' | 'no-bee' | null>;
  /** The air at a point of the line, null when it was not read: asks for nothing. */
  sky(s: number, t: number): Weather | null;
  /** When the weather was last read, and since when it cannot be. */
  weather(): { readAt: number | null; failingSince: number | null };
}

const STEP = 10; // metres between two looks at the cell
const NEAR = 1000; // metres: she landed at this village, even if it has moved a little since
const WIND_HOURS = 48;
const PATIENCE = 6000, STOPPED = HOUR; // milliseconds, choix de l'agent: one group of calls that gives no answer, and a little more; a bee this late: the server was stopped
const newborn = (t: number): Flight => ({ phase: 'resting', s: 0, t, stage: 0, wokenAt: null, destination: null, free: false, energy: GAUGE });

type Parts = { store: Store; source: WeatherSource; now: () => number; pace?: number; random: () => number; line: Line; places: Place[]; villages: Village[]; towns: Town[]; spots?: Spot[]; accessories?: Accessory[] };
/** `random` serves the draws. `pace`: how many times faster than real `now` runs. Without `spots` or `accessories`, nothing ever waits by the road. */
export async function createWorld({ store, source, now, pace = 1, random, line, places, villages, towns, spots = [], accessories = [] }: Parts): Promise<World> {
  const weather = await weatherCache({ store, source, now }), log = createLog();
  const lookup: WeatherLookup = (cell, t) => weather.at(cell, t) ?? CALM; // the last forecast, then calm: never a stop

  const loot = lootOf(accessories, towns), rules = { towns, loot, random }, openTowns = towns.filter(town => town.open), openTown = (id: unknown) => openTowns.find(town => town.id === id);
  const petOf = (bee: Bee) => towns.find(town => town.id === bee.town)?.item;

  // Every cell of the line, with the last metre where she is in it.
  const lastMetre = new Map<string, number>();
  for (let s = 0; s <= line.length + STEP; s += STEP) { const { lon, lat } = pointAt(line, s); lastMetre.set(cellOf(lon, lat), s + STEP); }
  // Up to the end of the line: with the wind in her back she can reach it in a day, and `forecast` looks further than the stage.
  const ahead = (s: number) => [...lastMetre].filter(([, last]) => last >= s).map(([cell]) => cell);
  /** For a player: whoever has a forecast has it at once, and the next one comes behind. */
  async function ready({ flight }: Bee): Promise<void> {
    const cells = ahead(flight.s), t = now(), loading = weather.load(cells), known = cells.every(cell => weather.at(cell, t));
    if (flight.phase === 'flying') { if (!known || t - flight.t > STOPPED) await loading; return; } // her journey is about to be written for good
    if (known) return;
    let timer: ReturnType<typeof setTimeout>;
    await Promise.race([loading, new Promise<void>(done => { timer = setTimeout(done, PATIENCE); })]);
    clearTimeout(timer!);
  }

  /** Holds the hive, with one of its bees brought up to the present. */
  async function withBee<T>(hive: number, sister: number, work: (held: Held, bee: Bee, t: number) => Promise<T>): Promise<T | null> {
    const seen = await store.bee(hive, sister);
    if (!seen) return null; // a bee never leaves her hive: no need to hold it
    await ready(seen);
    return store.withHive(hive, async held => { const t = now(); return work(held, await catchUp(held, hive, (await held.bee(hive, sister))!, t), t); });
  }
  /** Holds the hive, with all its bees brought up to the present: for whatever checks one against the others before it writes. */
  async function withAll<T>(hive: number, work: (held: Held, bees: Bee[], t: number) => Promise<T>): Promise<T> {
    await Promise.all((await store.bees(hive)).filter(bee => bee.flight.phase === 'flying').map(ready)); // to catch up with the others takes no weather
    return store.withHive(hive, async held => { const t = now(); return work(held, await catchUpAll(held, hive, t), t); });
  }

  // Below, everything takes the hive that `withHive` holds, and nothing waits for the weather: two requests on the same hive never mix.
  /** By rank. She who fails stays where she was, and the others go on. */
  async function catchUpAll(held: Held, hive: number, t: number): Promise<Bee[]> {
    const bees = await held.bees(hive), landed: Bee[] = [];
    for (const [i, bee] of bees.entries()) {
      if (bee.flight.phase !== 'flying') continue;
      try { await held.attempt(async () => { bees[i] = await fly(held, hive, bee, t); }); } catch (error) { log(`catch up: ${(error as Error).message}`, `catch up, hive ${hive}, bee ${bee.sister}: ${(error as Error).stack}`); }
      if (bees[i].flight.phase !== 'flying') landed.push(bees[i]);
    }
    const last = landed.toSorted((a, b) => a.flight.t - b.flight.t).at(-1);
    if (last) await reward(held, hive, last, t); // once all are there: the first to arrive is served first, whatever her rank
    return bees;
  }
  async function catchUp(held: Held, hive: number, bee: Bee, t: number): Promise<Bee> {
    const caught = await fly(held, hive, bee, t);
    if (bee.flight.phase === 'flying' && caught.flight.phase !== 'flying') await reward(held, hive, caught, t);
    return caught;
  }
  /** Of all who have landed; she is the last one. Her landing is saved already and stays, whatever fails here: the reward is then still due. */
  const reward = (held: Held, hive: number, { id, flight }: Bee, t: number): Promise<void> => tried(held, 'reward', hive, () => settle(held, hive, t, rules, { bee: id, stage: flight.stage }));
  /** Writes her flight up to the present, without what her landing gives. */
  async function fly(held: Held, hive: number, bee: Bee, t: number): Promise<Bee> {
    if (bee.flight.phase === 'flying' && bee.flight.destination === null) { // from before the villages
      bee.flight = { ...bee.flight, destination: villagesAhead(villages, bee.flight.s)[0]?.s ?? line.length, free: true, energy: GAUGE };
    }
    const step = advance(line, bee.flight, t, lookup);
    const caught = { ...bee, flight: step.flight };
    if (bee.flight.phase !== 'flying') return caught;
    await held.save(bee.id, step);
    if (step.flight.phase !== 'flying') await tried(held, 'sheet', hive, () => sheetOf(held, hive, bee, bee.flight.stage)); // she has landed, whatever fails: it is written when someone asks for it
    return caught;
  }
  /** All of it or nothing. A fault goes to the journal, and no further. */
  async function tried(held: Held, what: string, hive: number, work: () => Promise<unknown>): Promise<void> {
    try { await held.attempt(work); } catch (error) { log(`${what}: ${(error as Error).message}`, `${what}, hive ${hive}: ${(error as Error).stack}`); }
  }
  /** The sheet of a stage that is over. Written at the landing, while the ten days before it are known; or here, for one flown before the server knew sheets. */
  async function sheetOf(held: Held, hive: number, { id, lineVersion }: Bee, n: number): Promise<StageSheet | null> {
    const written = await held.sheet(id, n);
    if (written || lineVersion !== line.version) return written; // her metres are those of another line
    const stage = stagesOf({ ...await held.journey(id), finds: await held.finds(hive, id) })[n - 1];
    if (!stage?.end) return null;
    const { t } = stage.end, sheet = writeSheet(line, places, villages, n, stage.samples, stage.finds, cell => weather.before(cell, t));
    await held.saveSheet(id, sheet);
    return sheet;
  }
  /** To read once the bee is caught up: she may have just arrived. */
  async function plateauOf(held: Held, hive: number, t: number): Promise<State['plateau']> {
    const last = await held.arrived(hive), { lon, lat } = line.points.at(-1)!;
    return last && { sister: last.sister, outAt: last.outAt, weather: lookup(cellOf(lon, lat), t), elevation: 90 }; // shortcut: a page opened before the way out was free takes a missing sun for the night, and keeps her in; remove `elevation` at the next release after this one
  }
  const landings = async (held: Held, hive: number): Promise<FlightEvent[]> => (await held.events(hive)).filter(e => e.kind !== 'wake');
  const landedAt = (landings: FlightEvent[], village: Village): boolean => landings.some(({ s }) => Math.abs(s - village.s) < NEAR);
  /** Someone waits for her at every inn where she lands; at the end of the line, only when a level was won there. */
  async function talkOf(held: Held, bee: number, { phase, s, stage }: Flight): Promise<State['talk']> {
    const written = await held.talk(bee, stage);
    if (written) return written.spoken ? 'told' : 'waits';
    return phase === 'resting' && stage > 0 && villageAt(villages, s) ? 'waits' : null;
  }
  /** `bee`: caught up at `t`. */
  async function describe(held: Held, hive: number, { id, pseudo, town, outfit, sister, flight }: Bee, t: number): Promise<State> {
    const plateau = await plateauOf(held, hive, t), tookOffAt = await held.tookOffAt(id);
    const { lon, lat, heading } = pointAt(line, flight.s), cell = cellOf(lon, lat);
    const flying = flight.phase === 'flying', at = flying ? flight.t : t, sky = lookup(cell, at), { sunrise, sunset } = sunTimes(lon, lat, t);
    const horizon = t + WIND_HOURS * HOUR, landed = await landings(held, hive);
    const hours = Array.from({ length: WIND_HOURS }, (_, i) => (Math.floor(t / HOUR) + i) * HOUR);
    return {
      now: t, pseudo, sister, town, lineVersion: line.version, pace, tookOffAt: tookOffAt ?? flight.wokenAt, // the first step has yet to write the event
      flight, halt: villageAt(villages, flight.destination ?? flight.s), coffee: flight.phase === 'resting' && hasCoffee(line, flight, t),
      stops: stopsFrom(line, villages, flight, t, lookup, horizon).map(stop => ({ ...stop, visited: landedAt(landed, stop) })),
      speed: flying ? groundSpeed(sky, heading) : 0, weather: sky, skyKnown: !!weather.at(cell, at), sunrise, sunset, outfit, talk: await talkOf(held, id, flight),
      forecast: forecast(line, flight, lookup, horizon),
      plateau,
      wind48: hours.flatMap(hour => { const wind = weather.at(cell, hour); return wind ? { t: hour, along: -headwind(wind, heading) } : []; }),
    };
  }

  /** Counts each stage that is over and was not yet. On the line of today, whichever one she flew. */
  async function countStages(held: Held, hive: number, bees: Bee[]): Promise<void> {
    const tallies = await held.tallies(hive);
    for (const { id, flight } of bees) {
      const counted = new Set(tallies.filter(tally => tally.bee === id).map(tally => tally.stage));
      if (counted.size >= (flight.phase === 'flying' ? flight.stage - 1 : flight.stage)) continue; // her samples are many: read once
      for (const [i, { samples, end }] of stagesOf(await held.journey(id)).entries()) if (end && !counted.has(i + 1)) await held.addTally(id, i + 1, tallyOf(line, samples));
    }
  }
  /** What the profile adds up, and the badges it makes. */
  async function countsOf(held: Held, hive: number, bees: Bee[]): Promise<{ hours: number; villages: number; badges: Badge[] }> {
    const { hours, night, rain, tailwind } = addTallies(await held.tallies(hive)), landed = await landings(held, hive);
    const seen = villages.filter(village => landedAt(landed, village)).length, regions = (of: Town[]) => new Set(of.map(town => town.region)).size;
    const brought = towns.filter(town => bees.some(bee => bee.town === town.id && bee.flight.phase === 'arrived'));
    const badges = badgesOf({
      gatherer: brought.length, digger: (await held.items(hive)).length, chatter: await held.talks(hive), regular: seen,
      nightowl: night, soaked: rain, windswept: tailwind, tour: regions(brought),
    }, { gatherer: openTowns.length, tour: regions(openTowns) });
    return { hours, villages: seen, badges };
  }
  /** The bees have been caught up at `t`. */
  async function playerOf(held: Held, hive: number, t: number): Promise<Player> {
    const { pseudo, level } = await held.hive(hive), bees = await held.bees(hive), briefs: Brief[] = [];
    await tried(held, 'tally', hive, () => countStages(held, hive, bees));
    for (const { id, sister, town, outfit, flight } of bees) briefs.push({
      sister, town, nth: bees.filter(bee => bee.town === town && bee.sister <= sister).length, phase: flight.phase, km: flight.s / 1000,
      halt: villageAt(villages, flight.destination ?? flight.s)?.name ?? null, landsAt: flight.phase === 'flying' ? forecast(line, flight, lookup, t + WIND_HOURS * HOUR).landsAt : null,
      energy: energyAt(flight, t), outfit, arrivedAt: flight.phase === 'arrived' ? flight.t : null, talk: await talkOf(held, id, flight) === 'waits', canLeave: canLeave(line, villages, flight, t),
    });
    return {
      now: t, pace, pseudo, level, km: bees.reduce((sum, { flight }) => sum + flight.s, 0) / 1000, nextAt: LEVEL_KM[level] ?? null, seats: seatsOf(level), bees: briefs,
      cards: await held.cards(hive), items: await held.items(hive), scenes: await held.scenes(hive), ...await countsOf(held, hive, bees), canMove: neverFlew(bees),
    };
  }
  const neverFlew = (bees: Bee[]): boolean => bees.length === 1 && bees[0].flight.stage === 0;

  const speedOf = ({ s, t }: Flight): number => { const { lon, lat, heading } = pointAt(line, s); return groundSpeed(lookup(cellOf(lon, lat), t), heading); };
  /** What waits for her with this number, or the last thing that did: null once it is behind her, or when she landed since. Its instant follows the wind. */
  function glimmerOf(encounters: Encounter[], { flight }: Bee, t: number, wanted?: number): Glimmer | null {
    const met = encounters.findLast(x => x.kind === 'object' && (wanted === undefined || x.id === wanted)), spot = met && spots.find(x => x.id === met.spot);
    if (!met || !spot || flight.phase !== 'flying' || met.t < flight.wokenAt!) return null;
    const passes = passesAt(spot.s, flight.s, speedOf(flight), flight.t);
    return t <= passes + LATE ? { id: met.id, spot, item: met.item!, passesAt: passes } : null;
  }

  return {
    isOpen: town => !!openTown(town),
    async create(secretHash, pseudo, id) {
      const town = openTown(id);
      return town ? store.addHive(secretHash, pseudo, { town: town.id, outfit: [town.item] }, line.version, newborn(now())) : null;
    },
    async tick() {
      for (const { hive, sister } of await store.flying()) {
        try {
          await weather.load(ahead((await store.bee(hive, sister))!.flight.s));
          await store.withHive(hive, async held => catchUp(held, hive, (await held.bee(hive, sister))!, now()));
        } catch (error) { log(`tick: ${(error as Error).message}`, `tick, hive ${hive}, bee ${sister}: ${(error as Error).stack}`); } // the others fly on
      }
    },
    state: (hive, sister) => withBee(hive, sister, (held, bee, t) => describe(held, hive, bee, t)),
    player: hive => withAll(hive, async (held, _, t) => {
      await tried(held, 'reward', hive, () => settle(held, hive, t, rules, null)); // of a hive from before the collection, or one that failed
      return playerOf(held, hive, t);
    }),
    send: (hive, id) => withAll(hive, async (held, bees, t) => {
      const town = openTown(id), travelling = bees.filter(bee => bee.flight.phase !== 'arrived');
      const refusal = async (): Promise<SendRefusal | null> => {
        if (!town) return 'bad-town';
        if (!(await held.cards(hive)).some(card => card.town === town.id)) return 'no-card';
        if (travelling.some(bee => bee.town === town.id)) return 'on-her-way';
        return travelling.length >= seatsOf((await held.hive(hive)).level) ? 'full' : null;
      };
      const refused = await refusal();
      let sent: number | null = null;
      if (town && !refused) {
        const { item } = town, first = !bees.some(bee => bee.town === town.id), wears = first || (await held.items(hive)).includes(item) && !travelling.some(bee => bee.outfit.includes(item));
        sent = await held.addBee(hive, { town: town.id, outfit: wears ? [item] : [] }, line.version, newborn(t));
        if (first) await held.wear(hive, sent, [item]); // off whoever wore it until now
      }
      return { sent, refused, player: await playerOf(held, hive, t) };
    }),
    firstTown: (hive, id) => withAll(hive, async (held, bees, t) => {
      const town = openTown(id), refused = !town ? 'bad-town' : neverFlew(bees) ? null : 'too-late';
      if (town && !refused) await held.moveFirst(hive, { town: town.id, outfit: [town.item] });
      return { refused, player: await playerOf(held, hive, t) };
    }),
    async depart(hive, sister, id) {
      const village = villages.find(v => v.id === id);
      return village ? withBee(hive, sister, async (held, bee, t) => {
        const sent = depart(line, bee.flight, village.s, t), flight = 'flight' in sent ? sent.flight : bee.flight;
        if ('flight' in sent) await held.save(bee.id, { flight, samples: [], events: [] });
        return { left: flight.destination === village.s, state: await describe(held, hive, { ...bee, flight }, t) };
      }) : null;
    },
    async out(hive, sister) {
      const seen = await store.bee(hive, sister);
      if (!seen) return null;
      await ready(seen); // for the state
      return withAll(hive, async (held, bees, t) => {
        const last = await held.arrived(hive);
        if (last) await held.goOut(last.id, t);
        return { out: !!last, state: await describe(held, hive, bees.find(bee => bee.sister === sister)!, t) };
      });
    },
    talk: (hive, sister) => withBee(hive, sister, async (held, { id, flight }, t) => {
      if (!await talkOf(held, id, flight)) return null;
      const written = await held.talk(id, flight.stage);
      let gift = written?.gift ?? null;
      if (!written) {
        const { quiet } = await held.hive(hive);
        gift = rareGift(towns, await ownedBy(held, hive), quiet, random);
        await keep(held, hive, gift, 'talk', t);
        await held.setQuiet(hive, gift ? 0 : quiet + 1);
      }
      await held.addTalk(id, flight.stage, gift, true);
      return { gift, first: !written?.spoken };
    }),
    sawScene: (hive, id) => store.sawScene(hive, id),
    log: (hive, sister) => withBee(hive, sister, async (held, { id, flight }, t) =>
      writeLog(places, villages, stagesOf({ ...await held.journey(id), finds: await held.finds(hive, id) }), t, gainsOf(sister, flight.stage, await held.scenes(hive, true), await held.cardsTold(id)))), // shortcut: read again from every sample, and named on the line of today; store the days once a line can change under an arrived bee
    sheet: (hive, sister, stage) => withBee(hive, sister, (held, bee) => sheetOf(held, hive, bee, stage)),
    presence: (hive, sister, gestureAgo) => withBee(hive, sister, async (held, bee, t) => {
      const { id, flight } = bee;
      if (flight.phase !== 'flying') return null; // not a signal either: her take-off is an opening
      const { draws } = await held.hive(hive), { state, drawn, delay } = draw(draws, t, gestureAgo, random);
      if (drawn !== 'object') await held.saveDraws(hive, id, state);
      else {
        const owned = new Set(await held.items(hive)), left = loot.filter(item => !owned.has(item));
        const item = left[Math.floor(random() * left.length)], { landsAt } = forecast(line, flight, lookup, t + WIND_HOURS * HOUR);
        const met = item === undefined ? null : pickSpot(spots, flight.s, speedOf(flight), flight.t, t - flight.t + delay, landsAt - LATE); // she is still in the air when it leaves her reach
        if (met) await held.saveDraws(hive, id, state, { t, kind: 'object', item, spot: met.spot.id });
        else await held.saveDraws(hive, id, { ...state, empty: draws.empty + 1, today: state.today - 1, lastDraw: item && draws.lastDraw === null ? null : t }); // the first object waits for the first spot (choix de l'agent)
      }
      const glimmer = glimmerOf(await held.encounters(id), bee, t);
      return glimmer && !(await held.finds(hive)).some(find => find.item === glimmer.item) ? glimmer : null; // come by another way since it was drawn, it still waits: she takes its stamp
    }),
    async touch(hive, sister, id) {
      const t = now(); // when it was asked, however long the weather takes
      return withAll(hive, async (held, bees) => {
        const bee = bees.find(bee => bee.sister === sister);
        if (!bee) return null;
        const encounters = await held.encounters(bee.id), met = encounters.find(x => x.id === id), had = met && (await held.finds(hive)).find(find => find.item === met.item);
        if (had) return { given: false, find: had }; // before the reach: a phone that lost the first answer asks again too late
        const glimmer = glimmerOf(encounters, bee, t, id);
        if (!glimmer || !canTouch(glimmer.passesAt, t)) return null;
        const { flight } = bee, { lon, lat } = pointAt(line, flight.s), { item, spot } = glimmer;
        const speed = speedOf(flight), find: Find = { t, s: flight.s + (t - flight.t) * speed / 3600, speed, weather: lookup(cellOf(lon, lat), flight.t), item, place: communeOver(places, spot.s) };
        await held.addFind(hive, bee.id, find, FIND);
        return { given: true, find };
      });
    },
    finds: hive => store.finds(hive),
    async wear(hive, sister, items) {
      const worn = Array.isArray(items) && items.length <= accessories.length ? items.map(id => accessories.find(x => x.id === id)) : [undefined];
      if (!worn.every(x => x !== undefined) || new Set(worn.map(x => x.anchor)).size < worn.length) return 'bad-outfit';
      return withAll(hive, async (held, bees) => {
        const bee = bees.find(bee => bee.sister === sister);
        if (!bee) return 'no-bee';
        if (bee.flight.phase === 'arrived') return 'arrived';
        const wanted = worn.map(x => x.id), owned = new Set(await held.items(hive)).add(petOf(bee)!);
        // The first bee of a town keeps its object to herself until she arrives, worn or not.
        if (bees.some(other => other !== bee && other.flight.phase !== 'arrived' && bees.find(x => x.town === other.town) === other && wanted.includes(petOf(other)!))) return 'reserved';
        if (!wanted.every(id => owned.has(id))) return 'not-owned';
        await held.wear(hive, sister, wanted);
        return null;
      });
    },
    sky(s, t) { const { lon, lat } = pointAt(line, s); return weather.at(cellOf(lon, lat), t); },
    weather: weather.health,
  };
}
