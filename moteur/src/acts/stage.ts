// When an act plays in the game: the way out as she lands, the way back as she leaves. It dresses what the server has decided, and asks nothing of it.
import type { State } from '../../../commun/api.ts';
import type { Texts } from '../../../commun/i18n.ts';
import { BEFORE, clearAt, type Halt } from '../scene/station.ts';
import { restOf } from '../ui/moment.ts';
import { EXIT } from './exit.ts';
import { JOIN, PULL, withCup } from './join.ts';
import { createPlayer, type Act, type Picture } from './play.ts';
import { createSeen } from './seen.ts';

/** Where she rests, and the name on the sign: none at an inn of fortune, which stands a little before where it would touch a roof. */
export const stationOf = ({ flight: { s }, halt }: State): Halt => (halt ? { s, name: halt.name } : { s: clearAt(s), name: null });

export function createStage(texts: Texts, calm = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const player = createPlayer(texts), seen = createSeen();
  let station: Halt = { s: 0, name: null }, flown: number | null = null, live = false; // the `wokenAt` of the flight that the act dresses, null until its first picture; `live`: a picture ago she flew, with nothing over her
  const start = (at: Halt, act: Omit<Act, 'stills'>, then: string) => {
    station = at;
    player.start({ ...act, stills: calm }, at.name, () => document.querySelector<HTMLElement>(then)?.focus()); // the button that had the focus is gone
  };
  return {
    box: player.box, veil: player.veil, stop: player.stop, back: player.back, drawn: player.drawn,
    get on() { return player.on; },
    /** Just before the request leaves: how she rests, and where. Gives what to call once the departure is granted. */
    leaving(state: State): () => void {
      const rest = restOf(state), at = stationOf(state), stage = state.flight.stage + 1;
      return () => {
        const version = seen.join(stage, state.coffee || rest === 'sleep', calm), cues = JOIN[version];
        flown = null;
        start(at, { cues: rest === 'coffee' && !calm ? withCup(cues) : cues, pull: PULL[version], dark: rest === 'sleep', cuts: calm }, '#vision');
      };
    },
    /** `s`: where she truly is. `idle`: neither a birth, a replay, the free flight, nor a sheet of paper over the picture. Null when it is the present's turn. */
    next(state: State, s: number, idle: boolean, seconds: number): (Picture & { station: Halt }) | null {
      const { flight } = state, lands = seen.lands(flight, state.now);
      if (player.on && flight.wokenAt !== (flown ??= flight.wokenAt)) player.stop(); // another screen has sent her away
      if (player.on && !idle) player.skip();
      if (!player.on && idle && lands) {
        const at = stationOf(state), cuts = calm || !live || at.s !== flight.s;
        flown = flight.wokenAt;
        start(at, { cues: EXIT[seen.exit(flight, calm)], pull: 0, dark: restOf(state) === 'sleep', cuts }, '#moment:not([hidden]) button, #vision');
      }
      live = idle && flight.phase === 'flying';
      const picture = player.next(seconds, s - station.s - BEFORE);
      return picture && { ...picture, station };
    },
  };
}
