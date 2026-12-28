// Where she is between two answers of the server.
import type { State } from '../../commun/api.ts';
import { energyAt, type Flight } from '../../commun/flight.ts';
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

/**
 * An answer of the server as it stands now: older, and landed or arrived once the hour that was forecast is past. The server will say it again;
 * without a network, this is all the player gets. `alone`: false while the server can be asked. She is then about to land until it says that she has: a new wind may have moved the hour, and an arrival is shown once.
 */
export function stateAt(state: State, receivedAt: number, localNow: number, line: Line, alone = true): State {
  const now = state.now + Math.max(0, localNow - receivedAt) * state.pace, { flight, forecast: { landsAt, landsS } } = state;
  if (flight.phase !== 'flying' || now < landsAt) return { ...state, now };
  if (!alone) return { ...state, now: landsAt - 1 };
  return { ...state, now, speed: 0, flight: { ...flight, phase: landsS >= line.length ? 'arrived' : 'resting', s: landsS, t: landsAt, destination: null, free: false, energy: energyAt(flight, landsAt, landsS) } };
}
