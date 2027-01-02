// The page of a village of ours, for its captures: a view from a place of its axes, under one of the skies, without her, or beside her.
import { spotAt, tileOf } from '../../../commun/decor.ts';
import { gridConvergence } from '../../../commun/line.ts';
import { decodeTile, type RawTile } from '../../../commun/tile.ts';
import type { Director } from '../bench.ts';
import { DECORS } from '../build/decor.ts';
import { STANDS } from '../acts/act.ts';
import { ALONG } from '../camera.ts';
import { perchOf } from '../scene/perch.ts';
import { SKIES } from './ciels.ts';

/** `style`: which village, by its style or its halt. `sky`: one of the skies, and another hour of that day in UTC, as `soleil@6`, when the sun is on its front. `place`: metres to its right, to its front and over the ground of its middle, or over the `z` of its land, then degrees that the view turns away from that middle, and that it looks down, then those of its lens from top to bottom, for a picture taken from afar. Or `tour`: she rests on the ledge of its tower, seen as the player sees her there. Or `abeille,` with metres to its right and to its front, where she stands on the ground, degrees that she turns from its front, then degrees that the view turns around her and looks down, and metres back. */
export async function createVisit(style: string | null, sky: string | null, place: string | null, read: (path: string) => Promise<RawTile>): Promise<Director> {
  const perch = place === 'tour', stands = place?.startsWith('abeille,') ? place.split(',').slice(1).map(Number) : null; // see `standing`
  const decor = DECORS.find(one => one.style === style || one.halt === style) ?? DECORS[0], [right, front, up, turn = 0, down = 7.5, fov] = (stands ? `${stands[0]},${stands[1]},${STANDS}` : perch ? '0,0,0' : place ?? '0,40,10').split(',').map(Number), [x, y] = spotAt(decor, [right, front]), [name, hour] = (sky ?? '').split('@'), { t: usual, weather } = SKIES[name] ?? SKIES.soleil, t = hour ? new Date(usual).setUTCHours(Number(hour)) : usual;
  const z = (decor.land?.z ?? decodeTile(await read(`carreaux/${tileOf(decor)}.json`)).ground.height(decor.x, decor.y)) + up, heading = Math.atan2(decor.x - x, decor.y - y) * 180 / Math.PI + gridConvergence(x, y) + turn, pitch = -down * Math.PI / 180;
  const own = perch ? perchOf(decor)! : stands && { pose: { x, y, z, heading: decor.heading + gridConvergence(x, y) + (stands[2] ?? 0), pitch: 0, bank: 0 }, view: { turn: (stands[3] ?? 0) * Math.PI / 180 - ALONG.side, tilt: (stands[4] ?? 10) * Math.PI / 180 - ALONG.tilt, back: stands[5] ?? 6 } };
  const standing = own ? { pose: own.pose, perched: own.view, rest: 'perched' as const, ...(perch && { zone: own.pose }) } : { pose: { x, y, z, heading, pitch, bank: 0 }, alone: true, fov };
  document.body.dataset.view = 'vision';
  let at = t, cut = true;
  return {
    next(seconds) {
      at += Math.min(seconds, 1) * 1000;
      const moment = { ...standing, hovers: true, t: at, weather, cut };
      cut = false;
      return moment;
    },
  };
}
