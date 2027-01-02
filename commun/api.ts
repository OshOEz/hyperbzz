// What the server answers and the phone reads.
import type { Badge } from './badges.ts';
import type { Filter } from './bees.ts';
import type { Flight, Sample } from './flight.ts';
import type { Gift } from './gifts.ts';
import type { Spot, Village } from './line.ts';
import type { ChosenMoment } from './moments.ts';
import type { Weather } from './weather.ts';

/** A halt ahead of a bee at rest, as things stand at `State.now`. */
export type Stop = Village & {
  km: number; cost: number;                             // kilometres along the line, and points, neither rounded
  lasts: number;                                        // milliseconds of flight if she leaves now, with the wind that is forecast
  inReach: boolean;                                     // the coffee of the morning included
  readyAt: number | null;                               // when the rest will bring it in reach; null when it is, or when even a full gauge would not do
  visited: boolean;                                     // a bee of the hive has landed there
};

/** Instants in milliseconds since 1970, by the server's clock: `now` tells the phone what time it is. */
export type State = {
  now: number;
  pseudo: string;                                       // typed by a player: shown through `textContent` only
  sister: number;                                       // her rank in the hive, from 1
  town: string;                                         // where she comes from: an id of referentiel/villes.json
  lineVersion: number;                                  // of her journey, the one of `town` in referentiel/trajets.json: the page must draw the same one. The server does not start when a bee on her way flies on another
  pace: number;                                         // how many times faster than real the server's clock runs: 1, more in a trial
  tookOffAt: number | null;                             // her first take-off, null before it
  flight: Flight;                                       // in flight, `flight.t` can be a minute behind `now`: go on from it at `speed`
  halt: Village | null;                                 // where she rests or where she flies to; null at an inn of fortune, away from any village
  stops: Stop[];                                        // all the halts ahead, in order; empty unless she rests
  coffee: boolean;                                      // her next departure, if it is now, has the coffee of the morning
  speed: number;                                        // km/h over the ground, 0 when she does not fly
  weather: Weather;                                     // where she is: the one that gives `speed`
  skyKnown: boolean;                                    // false when nobody knows that weather: `weather` is then a calm air that stands in for it
  sunrise: number;                                      // where she is, the solar day of `now`: past in the evening
  sunset: number;
  outfit: string[];                                     // what she wears: ids of referentiel/accessoires.json, one for each anchor
  forecast: { landsAt: number; landsS: number };        // where and when she lands; where and since when she is there, when she does not fly
  plateau: { sister: number; outAt: number | null; weather: Weather; elevation?: 90 } | null; // the last bee of the hive that arrived, and when the first of the hive came out of the tube: the plateau is then open for good; the sky at the end of the line. `elevation`: read by older pages only, see `plateauOf`. Null before an arrival
  wind48: { t: number; along: number }[];               // hour by hour where she is, km/h, positive when it pushes; ends where the forecast does
  talk: 'waits' | 'told' | null;                        // the bee of the inn has something to say, or has said it; null when nobody is there
};

/** Why the bee of a town does not leave: no such open town, no card for it, no seat left, or a bee of this town is already on her way. */
export type SendRefusal = 'bad-town' | 'no-card' | 'full' | 'on-her-way';
/** One bee among those of the player. `nth`: the first bee of her town, or a sister. `halt`: the name of the village where she is or flies to, null at an inn of fortune. `landsAt`: null unless she flies. `energy`: the gauge of `now`. `talk`: someone at her inn has something to say, not heard yet. `canLeave`: she rests, and a halt is in reach now. */
export type Brief = { sister: number; town: string; nth: number; phase: Flight['phase']; km: number; halt: string | null; landsAt: number | null; energy: number; outfit: string[]; arrivedAt: number | null; talk: boolean; canLeave: boolean };
/** The player: what she has, and all her bees. */
export type Player = {
  now: number; pace: number; pseudo: string;
  level: number; km: number; nextAt: number | null;     // kilometres of all her bees, and those of the next level
  hours: number; villages: number;                      // of flight, in stages that are over; the villages where one of them has landed
  seats: number; bees: Brief[];                         // by rank
  cards: { town: string; source: Source; t: number }[]; items: string[];
  scenes: Scene[]; badges: Badge[];
  canMove: boolean;                                     // `firstTown` would accept
};

/** One of the 200 of referentiel/accessoires.json. `anchor`: one item at a time on each. `model`: the file in modeles/, null until it is made. */
export type Accessory = { id: string; family: string; anchor: string; model: string | null };
/** Something waits for her on `spot`, for whoever touches it around `passesAt` (`canTouch`). `id`: the draw it comes from. */
export type Glimmer = { id: number; spot: Spot; item: string; passesAt: number };
/** An object of the hive, and its stamp: what she noted when she took it, and the commune, null before the first one. */
export type Find = Sample & { item: string; place: string | null };

/** How a card or an object came to the player. */
export type Source = 'first' | 'arrival' | 'level' | 'talk' | 'road' | 'given' | 'pet';
/** What the page has to play: she has arrived, a level is reached, the wheel turns. `sister`, `stage`: the bee who won it, and the stage at the end of which she did. */
export type Told =
  | { kind: 'arrived'; sister: number; town: string; item: string | null; first: boolean }
  | { kind: 'level'; sister: number; stage: number; level: number; gift: Gift | null }
  | { kind: 'wheel'; sister: number; stage: number; gift: Gift | null };
/** `to`: of a level, the bee to whom someone at her inn has yet to hand the gift. Until she has heard it, or has left, `cards` and `items` do not have it. */
export type Scene = { id: number; t: number; to?: number } & Told;

/** What a stage was, written when she lands and never changed after (rules, section 6.4). `wind`: the mean along her way, km/h, positive when it pushed. */
export type StageSheet = {
  title: { stage: number; from: string | null; to: string | null }; // the communes where she took off and landed
  km: number; hours: number; wokenAt: number; average: number; max: number; wind: number;
  finds: Find[];                                        // in flight order
  moments: ChosenMoment[];                              // in flight order, five at most
};

/**
 * A line of the logbook (rules, section 6.3). `name`: the commune under her, the town flown over, the code of the department entered, the id of the object found or given, the level reached, or the town of a card.
 * `sample`: what she noted there, enough to draw it again; null for what she won, and for `rest`, the days without a flight, which are `days` in a row from `t`.
 */
export type LogLine = {
  kind: 'wake' | 'department' | 'city' | 'sky' | 'record' | 'find' | 'landed' | 'arrived' | 'rest' | 'level' | 'card' | 'item';
  t: number; stage: number; name: string | null; sample: Sample | null; days?: number;
};

/** A bee on her way, as any player sees her on the map of France: nothing here says which hive is hers, nor her rank in it (rules, section 6.6). `pseudo`: typed by a player, shown through `textContent` only. `town`: an id of referentiel/villes.json. `at`: longitude and latitude, rounded. `here`: her player is on the game now. `mine`: of the hive that asks. */
export type MapBee = { pseudo: string; town: string; phase: 'flying' | 'resting'; at: [lon: number, lat: number]; here: boolean; mine: boolean };
/** The bees of every player. The counts are of all of them; `bees` has those who have left and not arrived, the player's own first, `BEES` at most. */
export type FlockMap = { now: number; km: number; hours: number; flying: number; arrived: number; bees: MapBee[] };

/** A bee as the maintainer's panel shows her. */
export type PanelBee = {
  id: number;                                           // her rank among all the bees of the database
  hive: number;                                         // the rank of her hive there, as in the journal: neither its secret number nor its hash
  town: string;                                         // where she comes from: an id of referentiel/villes.json, and of her journey
  pseudo: string;                                       // of her hive, typed by a player: shown through `textContent` only
  sister: number;
  phase: Flight['phase'];
  halt: string | null;                                  // the name of the village where she is, or where she flies to; null at an inn of fortune
  s: number;
  since: number;                                        // when she took off, or arrived; at rest, since when she rests: she landed there then, or was born
  seenAt: number;                                       // her birth, or her first take-off once `flown`: the database keeps no more
  flown: boolean;
  visitAt: number | null;                               // the last visit known of her player: any request since the server started, or a signal in flight before that. Null: none is known
};
/** What her card asks for when it opens. */
export type BeeDetail = PanelBee & {
  now: number;
  stage: number; energy: number;                        // `energy`: the gauge of `now`, which climbs while she rests
  speed: number; weather: Weather | null;               // over the ground, in km/h; the air where she is, null when nobody read it: she then flies as in calm air
  outfit: string[];
  finds: Pick<Find, 't' | 'item' | 'place'>[];          // all hers, the oldest first
  trace: Pick<Sample, 't' | 's' | 'speed'>[];           // what she flew in the last forty-eight hours
};
/** `day`: a date in France, 2026-06-21. */
export type DayCount = { day: string; count: number };
/** What the maintainer's panel reads each minute. Never a secret number, its hash, or the address of a player. Instants as above. */
export type AdminReport = {
  now: number;
  server: {
    build: string | null;                               // the version in service, null when nobody told it
    startedAt: number;
    size: number;                                       // bytes of the database
    weather: { readAt: number | null; failingSince: number | null }; // the last answer of Open-Meteo, and the first of the failures since
    wrongKeys: number;                                  // in the last hour, from everybody
    log: { t: number; text: string; error: boolean }[]; // the oldest first, addresses masked
  };
  counts: Record<Filter, number>;                       // of all the bees
  bees: PanelBee[];                                     // the last active first, two thousand at most
  births: DayCount[]; arrivals: DayCount[];             // thirty days, today the last: the hives by the first `seenAt` of their bees, and every bee that reached the end
};
/** `tiles`: the squares of one kilometre, by the Lambert-93 kilometres of their south-west corner, 652_6859. `bytes`: of all the tiles and the far squares. */
export type Coverage = { lines: { id: string; from: string; to: string; km: number; tiles: string[] }[]; tiles: number; far: number; bytes: number };
