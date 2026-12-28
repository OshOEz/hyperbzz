// What the maintainer's panel draws and does not ask the server's routes for: files of referentiel/.
import type { Ground } from './bees.ts';

/** A file that cannot be read, or that is not there, is empty or null: the panel then shows the rest. */
export async function readGround(get: (path: string) => Promise<Response> = fetch): Promise<Ground> {
  const read = async <T>(path: string, none: T): Promise<T> => {
    try {
      const response = await get(`./referentiel/${path}.json`);
      if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`); // the server says it in JSON too
      return await response.json();
    } catch (error) { console.error(error); return none; }
  };
  const [places, line, network, france, villages] = await Promise.all([read<Ground['places']>('lignes/lyon-valensole/lieux', []), read<Ground['line']>('lignes/lyon-valensole/ligne', null), read<Ground['network']>('reseau', null), read<Ground['france']>('france', []), read<Ground['villages']>('villages-3d', [])]);
  return { places, line, network, france, villages };
}
