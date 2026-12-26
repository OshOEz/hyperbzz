/**
 * Keeps the screen on while the page is visible, with one lock at a time. The browser takes the lock back when the page is
 * hidden, an isolated frame may refuse it, and some browsers grant it only after a touch: it is asked for again each time.
 * `tell` hears whether the lock is held. Returns what lets the screen sleep again.
 */
export function keepAwake(tell: (held: boolean) => void = () => {}): () => void {
  let lock: WakeLockSentinel | null = null, asking = false, over = false;
  const ask = async () => {
    if (document.hidden || lock || asking || over) return;
    asking = true;
    try {
      const granted = await navigator.wakeLock.request('screen');
      if (over) { granted.release(); return; }
      granted.addEventListener('release', () => { lock = null; if (!over) tell(false); });
      lock = granted.released ? null : granted;
      tell(!!lock);
    } catch { tell(false); } finally { asking = false; }
  };
  document.addEventListener('visibilitychange', ask);
  document.addEventListener('click', ask);
  ask();
  return () => {
    over = true;
    document.removeEventListener('visibilitychange', ask);
    document.removeEventListener('click', ask);
    lock?.release();
  };
}
