// The one place that chooses how she is flown.
export type Scheme = 'stick' | 'drag' | 'tap';
/** speed: m/s. reach: pixels from the thumb's first place to a full order. dead: share of that reach that does nothing. drag: radians per pixel. */
export const FREE = { scheme: 'stick' as Scheme, speed: 9, reach: 56, dead: 0.12, drag: 0.0075 };
export const SCHEMES: readonly Scheme[] = ['stick', 'drag', 'tap'];

const KEPT = 'hyperbzz.scheme'; // on this phone, as long as the trial lasts: `FREE.scheme` is only where it starts
let picked: Scheme | null = null; // a private window, or an isolated frame, may refuse the storage: the choice then lasts as long as the page
export function scheme(): Scheme {
  let kept: string | null = null;
  try { kept = localStorage.getItem(KEPT); } catch { /* refused */ }
  return picked ??= SCHEMES.find(one => one === kept) ?? FREE.scheme;
}
export function choose(wanted: Scheme): void {
  picked = wanted;
  try { localStorage.setItem(KEPT, wanted); } catch { /* refused */ }
}
