// What this device has seen of the acts, so that a gag stays rare and an arrival plays once.
import type { Flight } from '../../../commun/flight.ts';
import type { Kind } from '../../../commun/kinds.ts';
import { HOUR } from '../../../commun/sun.ts';
import { exitVersion, joinVersion, type ExitVersion, type Version } from './act.ts';

const KEY = 'hyperbzz.acts', OLD = 24 * HOUR;
/** How many ways out have played, and long ways back. `landed`: the `wokenAt` of the last flight whose arrival has played, and not its stage: a sister starts again from stage 1. `kinds`: the kinds of village whose own act has played. */
type Kept = { exits: number; joins: number; landed: number | null; kinds: Kind[] };
const read = (): Kept | null => {
  try {
    const kept = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return Number.isInteger(kept?.exits) && Number.isInteger(kept.joins) && (kept.landed === null || Number.isFinite(kept.landed)) ? { ...kept, kinds: Array.isArray(kept.kinds) ? kept.kinds : [] } : null; // an entry from before the villages has none
  } catch { return null; }
};

/** Refused or broken storage: nothing seen, and what is noted holds as long as the page. */
export function createSeen() {
  let kept = read();
  const note = (news: Partial<Kept>) => {
    kept = { exits: 0, joins: 0, landed: null, kinds: [], ...kept, ...news };
    try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch { /* a private window */ }
  };
  return {
    /** Is there an arrival to play for this state? The first time this device meets a bee, one that landed over a day ago counts as seen. */
    lands({ phase, stage, wokenAt, t }: Flight, now: number): boolean {
      const rests = phase === 'resting' && stage > 0;
      if (!kept) note({ landed: rests && now - t > OLD ? wokenAt : null });
      return rests && kept!.landed !== wokenAt;
    },
    /** Notes the arrival and counts it: to call when the act starts, not when it ends. `kind`: of the village under the station, if it has a gag to show: a kind without one is not noted, so that its gag still plays the day it comes; it is met once its own act plays, and by nothing else. */
    exit({ stage, wokenAt }: Flight, calm: boolean, kind?: Kind): ExitVersion {
      const seen = kept?.exits ?? 0, kinds = kept?.kinds ?? [], version = exitVersion({ seen, stage, calm, met: !kind || kinds.includes(kind) });
      note({ exits: seen + 1, landed: wokenAt, ...(version === 'first' && { kinds: [...kinds, kind!] }) });
      return version;
    },
    /** `stage`: the one that begins. `morning`: the first departure of the day. */
    join(stage: number, morning: boolean, calm: boolean): Version {
      const seen = kept?.joins ?? 0, version = joinVersion({ seen, stage, morning, calm });
      if (version === 'long') note({ joins: seen + 1 });
      return version;
    },
  };
}
