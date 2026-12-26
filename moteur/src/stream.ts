// Which tiles to hold around a place. Pure: a place, not a kilometre, since the bee will also fly off the line.
import { tileKey } from '../../commun/tile.ts';
import { BUDGET } from './budget.ts';

/** level 0: everything. level 1: relief, woods and walls, without rows nor windows. */
export type Wanted = { key: string; level: 0 | 1 };

const REACH = 2500; // metres, from the place to the centre of a tile (choix de l'agent)

/** (x, y) in Lambert-93 metres. Nearest first: the tile under the place always comes first. */
export function wantedTiles(x: number, y: number, available: Set<string>): Wanted[] {
  const near: { key: string; d: number }[] = [], reach = Math.ceil(REACH / 1000), kx = Math.floor(x / 1000), ky = Math.floor(y / 1000);
  for (let i = kx - reach; i <= kx + reach; i++) for (let j = ky - reach; j <= ky + reach; j++) {
    const key = tileKey(i, j), d = Math.hypot(i * 1000 + 500 - x, j * 1000 + 500 - y);
    if (d <= REACH && available.has(key)) near.push({ key, d });
  }
  return near.sort((a, b) => a.d - b.d).map(({ key }, rank) => ({ key, level: rank < BUDGET.fullTiles ? 0 : 1 }));
}
