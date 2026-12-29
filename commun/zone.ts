// The zone of the free flight around a place of the line: the tiles it may use.
import { tileKey } from './tile.ts';

const SIDE = 1000, MOST = 5, LEAST = 300; // metres of a tile; tiles a side at most; metres to the edge at least

/** Metres. `x` and `y`: the middle, as in plateau.json; `w`: from west to east; `d`: from south to north. */
export type Zone = { x: number; y: number; w: number; d: number };

/** Where she may fly around a place: the rectangle of tiles, all there, whose edge is the farthest from her, then the largest. Null when that edge is under LEAST. */
export function zoneAround(tiles: ReadonlySet<string>, x: number, y: number): Zone | null {
  const i = Math.floor(x / SIDE), j = Math.floor(y / SIDE);
  let best: Zone | null = null, most = -Infinity;
  const whole = (west: number, east: number, south: number, north: number) => {
    for (let a = west; a <= east; a++) for (let b = south; b <= north; b++) if (!tiles.has(tileKey(a, b))) return false;
    return true;
  };
  for (let west = i - MOST + 1; west <= i; west++) for (let east = i; east < west + MOST; east++) {
    for (let south = j - MOST + 1; south <= j; south++) for (let north = j; north < south + MOST; north++) {
      if (!whole(west, east, south, north)) break; // a taller one would not be either
      const edge = Math.min(x - west * SIDE, (east + 1) * SIDE - x, y - south * SIDE, (north + 1) * SIDE - y);
      const zone = { x: (west + east + 1) * SIDE / 2, y: (south + north + 1) * SIDE / 2, w: (east - west + 1) * SIDE, d: (north - south + 1) * SIDE };
      if (edge > most || (edge === most && best && zone.w * zone.d > best.w * best.d)) { best = zone; most = edge; }
    }
  }
  return most >= LEAST ? best : null;
}
/** Metres from a place to the edge of its zone; 0 without one. */
export const edgeAround = (tiles: ReadonlySet<string>, x: number, y: number): number => {
  const zone = zoneAround(tiles, x, y);
  return zone ? Math.min(zone.w / 2 - Math.abs(x - zone.x), zone.d / 2 - Math.abs(y - zone.y)) : 0;
};
