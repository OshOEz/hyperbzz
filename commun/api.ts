// What the server answers and the phone reads.
import type { Flight } from './flight.ts';
import type { Weather } from './weather.ts';

/** Instants in milliseconds since 1970, by the server's clock: `now` tells the phone what time it is. */
export type State = {
  now: number;
  pseudo: string;                                       // typed by a player: shown through `textContent` only
  sister: number;                                       // her rank in the hive, from 1
  lineVersion: number;                                  // the line the server uses now: the page must draw the same one. The server does not start when a bee on her way flies on another
  pace: number;                                         // how many times faster than real the server's clock runs: 1, more in a trial
  tookOffAt: number | null;                             // her first take-off, null before it
  flight: Flight;                                       // in flight, `flight.t` can be a minute behind `now`: go on from it at `speed`
  speed: number;                                        // km/h over the ground, 0 when she does not fly
  weather: Weather;                                     // where she is: the one that gives `speed`
  sunrise: number;                                      // where she is, the solar day of `now`: past in the evening
  sunset: number;
  waitsSince: number;                                   // while she rests: today's sunrise, or her birth when it came later
  lostKm: number;                                       // not flown since then, by day
  forecast: { landsAt: number; landsS: number; stagesLeft: number }; // as woken now when she rests, at sunrise when it is night
  wind48: { t: number; along: number }[];               // hour by hour where she is, km/h, positive when it pushes; ends where the forecast does
};
