// The page of a village of ours, for its captures: a view from a place of its axes, under one of the skies, without her.
import { spotAt, tileOf } from '../../../commun/decor.ts';
import { gridConvergence } from '../../../commun/line.ts';
import { decodeTile, type RawTile } from '../../../commun/tile.ts';
import type { Director } from '../bench.ts';
import { DECORS } from '../build/decor.ts';
import { SKIES } from './ciels.ts';

/** `style`: which village. `sky`: one of the skies, and another hour of that day in UTC, as `soleil@6`, when the sun is on its front. `place`: metres to its right, to its front and over the ground of its middle, or over the `z` of its land, then degrees that the view turns away from that middle, and that it looks down, then those of its lens from top to bottom, for a picture taken from afar. */
export async function createVisit(style: string | null, sky: string | null, place: string | null, read: (path: string) => Promise<RawTile>): Promise<Director> {
  const decor = DECORS.find(one => one.style === style) ?? DECORS[0], [right, front, up, turn = 0, down = 7.5, fov] = (place ?? '0,40,10').split(',').map(Number), [x, y] = spotAt(decor, [right, front]), [name, hour] = (sky ?? '').split('@'), { t: usual, weather } = SKIES[name] ?? SKIES.soleil, t = hour ? new Date(usual).setUTCHours(Number(hour)) : usual;
  const z = (decor.land?.z ?? decodeTile(await read(`carreaux/${tileOf(decor)}.json`)).ground.height(decor.x, decor.y)) + up, heading = Math.atan2(decor.x - x, decor.y - y) * 180 / Math.PI + gridConvergence(x, y) + turn, pitch = -down * Math.PI / 180;
  document.body.dataset.view = 'vision';
  let at = t, cut = true;
  return {
    next(seconds) {
      at += Math.min(seconds, 1) * 1000;
      const moment = { pose: { x, y, z, heading, pitch, bank: 0 }, hovers: true, alone: true, fov, t: at, weather, cut };
      cut = false;
      return moment;
    },
  };
}
