// Where she is between two answers of the server.
import type { Flight } from '../../commun/flight.ts';
import type { Line } from '../../commun/line.ts';

/**
 * One answer. Instants in milliseconds since 1970: `serverNow` and `landsAt` by the server's clock, `receivedAt` by the phone's.
 * `speed`: km/h over the ground, 0 when she does not fly.
 */
export type Reading = { serverNow: number; receivedAt: number; flight: Flight; speed: number; landsAt: number };

/** What the server's clock says. The phone's own hour never counts, only the time it has measured since the answer. */
export const serverTime = ({ serverNow, receivedAt }: Reading, localNow: number): number => serverNow + localNow - receivedAt;

/** Metres along the line. Between two server reads, the bee keeps her last speed. `flight.t` can be a minute behind `serverNow`: she goes on from there. */
export function liveS(r: Reading, localNow: number, line: Line): number {
  const { phase, s, t } = r.flight;
  if (phase !== 'flying') return s;
  const flown = Math.max(0, Math.min(serverTime(r, localNow), r.landsAt) - t);
  return Math.min(line.length, s + r.speed / 3600 * flown);
}
