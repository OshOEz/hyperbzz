// The Web Worker: fetches a tile and turns it into triangles, away from the thread that draws.
import { decodeTile } from '../../commun/tile.ts';
import { buffersOf, buildTile, type BuiltTile } from './build/index.ts';

export type Order = { key: string; level: 0 | 1; url: string };
export type Answer = Order & ({ built: BuiltTile } | { error: string });

export async function openTile({ key, level, url }: Order): Promise<BuiltTile> {
  const answer = await fetch(url);
  if (!answer.ok) throw new Error(`tile ${key}: ${answer.status}`);
  return buildTile(decodeTile(await answer.json()), level);
}

// The main thread also imports this file, when it cannot have a worker: then nothing listens here.
if (typeof document === 'undefined') {
  const scope = self as unknown as Worker;
  scope.onmessage = async ({ data: order }: MessageEvent<Order>) => {
    try {
      const built = await openTile(order);
      scope.postMessage({ ...order, built } satisfies Answer, buffersOf(built));
    } catch (error) {
      scope.postMessage({ ...order, error: String(error) } satisfies Answer);
    }
  };
}
