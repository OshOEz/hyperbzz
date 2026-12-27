// The safety net under Texture: a scenery that cannot open in it opens again in Poly, by itself. Texture has never run in WebGPU nor on a real phone, and everyone gets it.
import { fallBack } from './look.ts';

/** `PICTURES`: drawn before a scenery counts as open: in WebGPU the refusal of a shader comes a little after the picture that wanted it. `PATIENCE`: milliseconds for them to come, the page on show (choix de l'agent). */
export const PICTURES = 10, PATIENCE = 60_000;

/** Follows a scenery until its first pictures are there. `failed` rejects when it breaks before, or when they never come; `timed`: false to wait for ever. */
export function watchOpening(timed: boolean) {
  let left = PICTURES, waited = 0, fail!: (error: Error) => void;
  const failed = new Promise<never>((_, reject) => { fail = reject; }), stop = () => { left = 0; clearInterval(timer); };
  const timer = timed ? setInterval(() => { if (!document.hidden && (waited += 1000) >= PATIENCE) fail(new Error(`the first pictures did not come in ${PATIENCE / 1000} s`)); }, 1000) : undefined;
  failed.catch(stop); // and nobody may be listening
  return {
    failed, stop,
    /** Still opening. */
    get on() { return left > 0; },
    fail(error: Error): void { if (left) fail(error); },
    drawn(): void { if (left && !--left) stop(); },
  };
}

/** Opens a scenery, again and again for as long as `open` says so, `pause` in between. When it throws in Texture it `fell` to Poly, for this visit; in Poly it has `failed`. */
export async function keepOpen(open: () => Promise<boolean>, pause: () => Promise<unknown>, { fell, failed }: { fell(): void; failed(): void }): Promise<void> {
  for (;;) {
    try { if (!await open()) return; } catch (error) {
      console.error(error);
      if (!fallBack()) return failed();
      fell();
    }
    await pause();
  }
}
