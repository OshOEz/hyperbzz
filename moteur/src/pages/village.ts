// The page of a village of ours, for its captures: a view from a place of its axes, under one of the skies, without her.
import { spotAt, tileOf } from '../../../commun/decor.ts';
import { gridConvergence } from '../../../commun/line.ts';
import { decodeTile, type RawTile } from '../../../commun/tile.ts';
import type { Director } from '../bench.ts';
import { DECORS } from '../build/decor.ts';
import { SKIES } from './ciels.ts';

const LEVEL = 7.8, SHARE = 0.35; // degrees that the view of the free flight looks down, and what it takes of her pitch (camera.ts)
/** `style`: which village. `place`: metres to its right, to its front and over the ground of its middle, then degrees that the view turns away from that middle, and that it looks down. */
export async function createVisit(style: string | null, sky: string | null, place: string | null, read: (path: string) => Promise<RawTile>): Promise<Director> {
  const decor = DECORS.find(one => one.style === style) ?? DECORS[0], [right, front, up, turn = 0, down = LEVEL] = (place ?? '0,40,10').split(',').map(Number), [x, y] = spotAt(decor, [right, front]), { t, weather } = SKIES[sky ?? ''] ?? SKIES.soleil;
  const z = decodeTile(await read(`carreaux/${tileOf(decor)}.json`)).ground.height(decor.x, decor.y) + up, heading = Math.atan2(decor.x - x, decor.y - y) * 180 / Math.PI + gridConvergence(x, y) + turn, pitch = (LEVEL - down) / SHARE * Math.PI / 180;
  document.body.dataset.view = 'vision';
  let at = t, cut = true;
  return {
    next(seconds) {
      at += Math.min(seconds, 1) * 1000;
      const moment = { pose: { x, y, z, heading, pitch, bank: 0 }, hovers: true, alone: true, t: at, weather, cut };
      cut = false;
      return moment;
    },
  };
}
