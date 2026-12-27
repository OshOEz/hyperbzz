// The frame watch: it says when the landscape is too slow for this device, so that the page may propose Poly. It never changes the look by itself.
import { FrameTimes } from './bench.ts';
import { mayOfferPoly } from './look.ts';

/**
 * Choix de l'agent, to be checked on real phones. Windows of `seconds`, one after the other; `windows` in a row over either line bring one proposal.
 * `low`: frames per second, under which the median is too low: that of a film. `jerky`: the share of the frames over 50 ms (LONG in bench.ts) that makes a flight unstable.
 * `asleep`: seconds; a longer interval is a tab that slept, not a frame.
 */
export const WATCH = { seconds: 5, windows: 2, low: 24, jerky: 0.2, asleep: 1 };

export type Seen = { landscape: boolean; loading: boolean; hidden: boolean };
/** To call once a picture, with the seconds since the last one. True once, when Poly is to be proposed. */
export function createFrameWatch(): (seconds: number, seen: Seen) => boolean {
  let times = new FrameTimes(), spent = 0, bad = 0, asked = false;
  const again = () => { times = new FrameTimes(); spent = 0; };
  return (seconds, { landscape, loading, hidden }) => {
    if (asked || !seconds || seconds > WATCH.asleep) return false;
    if (!landscape || loading || hidden || !mayOfferPoly()) { if (spent) again(); bad = 0; return false; }
    times.push(seconds * 1000); spent += seconds;
    if (spent < WATCH.seconds) return false;
    bad = 1000 / times.quantile(0.5) < WATCH.low || times.slow / times.count > WATCH.jerky ? bad + 1 : 0;
    again();
    return asked = bad >= WATCH.windows;
  };
}
