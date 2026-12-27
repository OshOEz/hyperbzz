// What the server answers and the phone reads.
import type { Flight, Sample } from './flight.ts';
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
  lineVersion: number;                                  // the line the server uses now: the page must draw the same one. The server does not start when a bee on her way flies on another
  pace: number;                                         // how many times faster than real the server's clock runs: 1, more in a trial
  tookOffAt: number | null;                             // her first take-off, null before it
  flight: Flight;                                       // in flight, `flight.t` can be a minute behind `now`: go on from it at `speed`
  halt: Village | null;                                 // where she rests or where she flies to; null at an inn of fortune, away from any village
  stops: Stop[];                                        // all the halts ahead, in order; empty unless she rests
  coffee: boolean;                                      // her next departure, if it is now, has the coffee of the morning
  speed: number;                                        // km/h over the ground, 0 when she does not fly
  weather: Weather;                                     // where she is: the one that gives `speed`
  sunrise: number;                                      // where she is, the solar day of `now`: past in the evening
  sunset: number;
  waitsSince: number;                                   // while she rests: today's sunrise, or her birth when it came later
  lostKm: number;                                       // not flown since then, by day
  outfit: string[];                                     // what the hive's bees wear: ids of referentiel/accessoires.json, one for each anchor
  forecast: { landsAt: number; landsS: number; stagesLeft: number }; // as woken now when she rests, at sunrise when it is night
  plateau: { sister: number; outAt: number | null; weather: Weather; elevation: number } | null; // the last bee of the hive that arrived, and when the first of the hive came out of the tube: the plateau is then open for good; the sky at the end of the line, and the sun's elevation there, in degrees. Null before an arrival, and while nobody has come out and that sky is unknown
  wind48: { t: number; along: number }[];               // hour by hour where she is, km/h, positive when it pushes; ends where the forecast does
};

/** One of the 200 of referentiel/accessoires.json. `anchor`: one item at a time on each. `model`: the file in modeles/, null until it is made. `given`: every hive has it from the start. */
export type Accessory = { id: string; family: string; anchor: string; model: string | null; given: boolean };
/** Something waits for her on `spot`, for whoever touches it around `passesAt` (`canTouch`). `id`: the draw it comes from. */
export type Glimmer = { id: number; spot: Spot; item: string; passesAt: number };
/** An object of the hive, and its stamp: what she noted when she took it, and the commune, null before the first one. */
export type Find = Sample & { item: string; place: string | null };

/** What a stage was, written when she lands and never changed after (rules, section 6.4). `wind`: the mean along her way, km/h, positive when it pushed. */
export type StageSheet = {
  title: { stage: number; from: string | null; to: string | null }; // the communes where she took off and landed
  km: number; hours: number; wokenAt: number; average: number; max: number; wind: number;
  finds: Find[];                                        // in flight order
  moments: ChosenMoment[];                              // in flight order, five at most
};

/**
 * A line of the logbook (rules, section 6.3). `name`: the commune under her, the town flown over, the code of the department entered, or the id of the object found.
 * `sample`: what she noted there, enough to draw it again; null for `rest`, the days without a flight, which are `days` in a row from `t`.
 */
export type LogLine = {
  kind: 'wake' | 'department' | 'city' | 'sky' | 'record' | 'find' | 'landed' | 'arrived' | 'rest';
  t: number; stage: number; name: string | null; sample: Sample | null; days?: number;
};

/** `waiting`: by day, for her player to wake her. `night`: until the sun rises. */
export type BeeStatus = 'waiting' | 'flying' | 'night' | 'arrived';
/** What the maintainer's panel reads. Never a secret number, its hash, or the address of a player. Instants as above. */
export type AdminReport = {
  now: number;
  server: {
    build: string | null;                               // the version in service, null when the deploy tool did not put it there
    lineVersion: number;
    startedAt: number;
    size: number;                                       // bytes of the database
    weather: { readAt: number | null; failingSince: number | null }; // the last answer of Open-Meteo, and the first of the failures since
    wrongKeys: number;                                  // in the last hour, from everybody
    log: { t: number; text: string }[];                 // the oldest first, addresses masked
  };
  hives: {
    total: number; today: number; week: number;         // by `seenAt`: today in Paris, and in the last seven days
    lastActivity: number | null;                        // a birth, a wake-up, a landing or an arrival
    phases: Record<BeeStatus, number>;                  // one bee for each hive: the last one born
    recent: {
      pseudo: string;                                   // typed by a player: shown through `textContent` only
      sister: number; status: BeeStatus; s: number;
      seenAt: number;                                   // the birth of the hive, or its first take-off once `flown`: the database keeps no more
      flown: boolean;
      waitsSince: number | null;                        // while she waits
    }[];                                                // the newest first
  };
  line: { length: number; counts: number[] };           // metres, and the bees in each ten kilometres
};
