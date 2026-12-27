// The Web Worker: fetches a tile and turns it into triangles, or into the heights of what stands on it, away from the thread that draws.
import { decodeTile, type Grid } from '../../commun/tile.ts';
import { buffersOf, buildTile, buildTop, type BuiltTile } from './build/index.ts';

/** `top`: only what she flies over, see build/top.ts. */
export type Order = { key: string; level: 0 | 1 | 'top'; url: string };
/** A grid that comes from the worker has lost its methods. */
export type Answer = { order: Order } & ({ built: BuiltTile } | { top: Grid } | { error: string });

/** Never fails: an answer says what went wrong. */
export async function openTile(order: Order): Promise<Answer> {
  try {
    const answer = await fetch(order.url);
    if (!answer.ok) throw new Error(`tile ${order.key}: ${answer.status}`);
    const tile = decodeTile(await answer.json());
    return order.level === 'top' ? { order, top: buildTop(tile) } : { order, built: buildTile(tile, order.level) };
  } catch (error) { return { order, error: String(error) }; }
}

// The main thread also imports this file, when it cannot have a worker: then nothing listens here.
if (typeof document === 'undefined') {
  const scope = self as unknown as Worker;
  scope.onmessage = async ({ data: order }: MessageEvent<Order>) => {
    const answer = await openTile(order);
    scope.postMessage(answer, 'built' in answer ? buffersOf(answer.built) : 'top' in answer ? [answer.top.z.buffer as ArrayBuffer] : []);
  };
}
