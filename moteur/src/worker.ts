// The Web Worker: fetches a tile and turns it into triangles, into the heights of what stands on it, or into what dresses a village there, away from the thread that draws.
import type { Decor } from '../../commun/decor.ts';
import { decodeTile, type Grid } from '../../commun/tile.ts';
import { placed, type Bounds } from './build/decor.ts';
import { dress } from './build/dressing.ts';
import { groundOf } from './build/land.ts';
import { buffersOf, buildTile, buildTop, type BuiltTile } from './build/index.ts';

/** `top`: only what she flies over, see build/top.ts. `dress`: where the pieces of a village stand, from the boxes of their models, and what dresses it, see build/dressing.ts. Its ground takes too long for the thread that draws. */
export type Order = { key: string; url: string } & ({ level: 0 | 1 | 'top' } | { level: 'dress'; decor: Decor; boxes: Record<string, Bounds> });
export type Dressed = ReturnType<typeof dress> & { pieces: ReturnType<typeof placed> };
/** A grid that comes from the worker has lost its methods. */
export type Answer = { order: Order } & ({ built: BuiltTile } | { top: Grid } | { dressed: Dressed } | { error: string });

/** Never fails: an answer says what went wrong. */
export async function openTile(order: Order): Promise<Answer> {
  try {
    const answer = await fetch(order.url);
    if (!answer.ok) throw new Error(`tile ${order.key}: ${answer.status}`);
    const tile = decodeTile(await answer.json());
    if (order.level === 'dress') { const ground = groundOf(tile), pieces = placed(order.decor, ground, name => order.boxes[name]); return { order, dressed: { pieces, ...dress(order.decor, ground, pieces) } }; }
    return order.level === 'top' ? { order, top: buildTop(tile) } : { order, built: buildTile(tile, order.level) };
  } catch (error) { return { order, error: String(error) }; }
}

// The main thread also imports this file, when it cannot have a worker: then nothing listens here.
if (typeof document === 'undefined') {
  const scope = self as unknown as Worker;
  scope.onmessage = async ({ data: order }: MessageEvent<Order>) => {
    const answer = await openTile(order);
    scope.postMessage(answer, 'built' in answer ? buffersOf(answer.built) : 'top' in answer ? [answer.top.z.buffer as ArrayBuffer] : 'dressed' in answer ? Object.values(answer.dressed.meshes).flatMap(({ position, color, uv, flow }) => [position, color, uv!, flow!]).filter(Boolean).map(({ buffer }) => buffer as ArrayBuffer) : []);
  };
}
