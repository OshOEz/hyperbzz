// Which look the landscape wears: the facets, or the realistic one, a beta. The engine opens again to change it (main.ts), so it only ever holds one.
const KEPT = 'hyperbzz.realistic'; // on this device
let worn: boolean | null = null; // for this visit. A private window, or an isolated frame, may refuse the storage: the choice then lasts as long as the page
const remembered = (): boolean => { try { return localStorage.getItem(KEPT) === '1'; } catch { return false; } };
const hears = new Set<() => void>();

/** `asked`: `?rendu=` of the address. It holds for one visit, and is not remembered. */
export function visitLook(asked: string | null): void { worn = asked === 'realiste' ? true : asked === 'facettes' ? false : null; }
export const isRealistic = (): boolean => (worn ??= remembered());
/** The player's own choice: it wins over the address, and stays on the device (choix de l'agent). */
export function chooseLook(realistic: boolean): void {
  if (realistic === isRealistic()) return;
  worn = realistic;
  try { localStorage.setItem(KEPT, realistic ? '1' : '0'); } catch { /* refused */ }
  for (const hear of hears) hear();
}
/** Calls back after each change, until the function it returns is called. */
export function onLook(hear: () => void): () => void { hears.add(hear); return () => { hears.delete(hear); }; }
