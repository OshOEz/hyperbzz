// The published files, apart from the engine: a page without it reads them too.
/** Address of a published file, next to the page. A private page is a new address at each publication: it does without the version (choix de l'agent). */
export const dataUrl = (path: string, version?: string): string => new URL(`referentiel/${path}${version && import.meta.env.MODE !== 'page' ? `?v=${version}` : ''}`, document.baseURI).href;
/** The file did not come, or not whole: the network's fault. Missing or broken, it is the server's, and another error. */
export class Offline extends Error {}
export async function readData<T>(path: string, version?: string): Promise<T> {
  const cut = (cause: unknown): never => { throw new Offline(path, { cause }); };
  const answer = await fetch(dataUrl(path, version)).catch(cut);
  if (!answer.ok) throw new Error(`${path}: ${answer.status}`);
  return JSON.parse(await answer.text().catch(cut));
}
