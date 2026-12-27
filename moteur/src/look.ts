// Which look the landscape wears: Texture, or Poly, its facets. The engine opens again to change it (main.ts), so it only ever holds one.
const KEPT = 'hyperbzz.realistic'; // on this device: '1' for Texture, '0' for Poly. The name is that of the beta, or the choices made then would be lost
const SURE = 'hyperbzz.keepTexture'; // the same: he was offered Poly, and kept Texture
let worn: boolean | null = null; // for this visit. A private window, or an isolated frame, may refuse the storage: the choice then lasts as long as the page
let forced = false, sure: boolean | null = null;
const remembered = (): boolean => { try { return localStorage.getItem(KEPT) !== '0'; } catch { return true; } }; // who has never chosen gets Texture (OshOEz, 2026-12-27)
const hears = new Set<() => void>(), wear = (texture: boolean): void => { worn = texture; for (const hear of hears) hear(); };

/** `asked`: `?rendu=` of the address. It holds for one visit, and is not remembered. */
export function visitLook(asked: string | null): void { forced = asked === 'texture' || asked === 'poly'; worn = forced ? asked === 'texture' : null; sure = null; }
export const isTexture = (): boolean => (worn ??= remembered());
/** The address decides for this visit: nothing is offered, and slowness is no failure. */
export const isForced = (): boolean => forced;
/** The player's own choice: it wins over the address, and stays on the device (choix de l'agent). */
export function chooseLook(texture: boolean): void {
  if (texture === isTexture()) return;
  try { localStorage.setItem(KEPT, texture ? '1' : '0'); } catch { /* refused */ }
  wear(texture);
}
/** Poly was offered, and he keeps Texture: never asked again on this device. */
export function keepTexture(): void { sure = true; try { localStorage.setItem(SURE, '1'); } catch { /* it lasts as long as the page */ } }
/** May a slow page offer Poly? Not when the address decides for this visit. */
export function mayOfferPoly(): boolean { try { sure ??= localStorage.getItem(SURE) === '1'; } catch { sure = false; } return isTexture() && !forced && !sure; }
/** Texture could not open here: Poly until the page closes, and the device remembers nothing. False when it was Poly already. */
export function fallBack(): boolean { if (!isTexture()) return false; wear(false); return true; }
/** Calls back after each change, until the function it returns is called. */
export function onLook(hear: () => void): () => void { hears.add(hear); return () => { hears.delete(hear); }; }
