// When an act plays in the game: the way out as she lands, the way back as she leaves. It dresses what the server has decided, and asks nothing of it.
import type { State } from '../../../commun/api.ts';
import type { Texts } from '../../../commun/i18n.ts';
import type { Sites } from '../../../commun/kinds.ts';
import type { Line } from '../../../commun/line.ts';
import { BEFORE, clearAt, haltOf, perchOn, type Halt } from '../scene/station.ts';
import { restOf } from '../ui/moment.ts';
import { exitOf } from './exit.ts';
import { GAGS } from './gags/index.ts';
import { PULL, joinOf, withCup } from './join.ts';
import { createPlayer, type Act, type Picture } from './play.ts';
import { createSeen } from './seen.ts';

/** Where she rests, the name on the sign, and the village under it: none at an inn of fortune, which stands a little before where it would touch a roof. */
export const stationOf = ({ flight: { s }, halt }: State, sites: Sites, line: Line): Halt => (halt ? { ...haltOf(halt, sites), s } : { s: clearAt(line, s), name: null });

/** `road.line`: read at each use, another bee flies another one. */
export function createStage(texts: Texts, road: { line: Line }, sites: Sites, calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const player = createPlayer(texts), seen = createSeen();
  let station: Halt = { s: 0, name: null }, flown: number | null = null, live = false, shown: number | null = null; // `flown`: the `wokenAt` of the flight that the act dresses, null until its first picture; `live`: a picture ago she flew, with nothing over her; `shown`: the rank of the bee of the last picture
  const start = (at: Halt, act: Omit<Act, 'stills'>, then: string) => {
    station = at;
    player.start({ ...act, stills: calm }, at.name, () => document.querySelector<HTMLElement>(then)?.focus()); // the button that had the focus is gone
  };
  const ledgeOf = ({ s, perch }: Halt) => perch && perchOn(road.line, s, perch);
  return {
    box: player.box, veil: player.veil, stop: player.stop, back: player.back, drawn: player.drawn,
    get on() { return player.on; },
    /** Just before the request leaves: how she rests, and where. Gives what to call once the departure is granted. */
    leaving(state: State): () => void {
      const rest = restOf(state), at = stationOf(state, sites, road.line), stage = state.flight.stage + 1;
      return () => {
        const version = seen.join(stage, state.coffee || rest === 'sleep', calm), ledge = ledgeOf(at), cues = joinOf(version, at.site, at.kind, ledge);
        flown = null;
        start(at, { cues: rest === 'coffee' && !calm && !ledge ? withCup(cues) : cues, pull: PULL[version], dark: rest === 'sleep', cuts: calm }, '#vision');
      };
    },
    /** `s`: where she truly is. `idle`: neither a birth, a replay, the free flight, nor a sheet of paper over the picture. Null when it is the present's turn. */
    next(state: State, s: number, idle: boolean, seconds: number): (Picture & { station: Halt }) | null {
      if (state.sister !== shown) { shown = state.sister; player.hush(); }
      const { flight } = state, lands = seen.lands(flight, state.now);
      if (player.on && flight.wokenAt !== (flown ??= flight.wokenAt)) player.stop(); // another screen has sent her away
      if (player.on && !idle) player.skip();
      if (!player.on && idle && lands) {
        const at = stationOf(state, sites, road.line), cuts = calm || !live || at.s !== flight.s;
        flown = flight.wokenAt;
        start(at, { cues: exitOf(seen.exit(flight, calm, !at.perch && at.kind && GAGS[at.kind] ? at.kind : undefined), at.site, at.kind, ledgeOf(at)), pull: 0, dark: restOf(state) === 'sleep', cuts }, '#moment:not([hidden]) button, #vision');
      }
      live = idle && flight.phase === 'flying';
      const picture = player.next(seconds, s - station.s - BEFORE);
      return picture && { ...picture, station };
    },
  };
}
