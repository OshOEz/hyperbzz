// Gesture recogniser, without any drawing: pointer samples in, blows out. Times in ms, places in CSS pixels, y downwards.
export const TAP = { travel: 12, time: 250 }, SWIPE = { travel: 48, time: 300 }, RUN = 600, EDGE = { side: 24, low: 40 }; // the phone's own edge gestures live outside EDGE
export const BLOWS = ['direct', 'rafale', 'balayage', 'uppercut', 'pique'];
export const isSwipe = (kind) => kind === 'balayage' || kind === 'uppercut' || kind === 'pique';

/** One thumb at a time. A swipe is read as soon as it has travelled far enough, without waiting for the finger to leave. */
export function createRecogniser(size) { // size() gives [width, height]
  let down = null, run = [];
  return {
    /** Is the finger still doing something that may become a blow? */
    busy: (t) => !!down && !down.done && t - down.t <= SWIPE.time,
    /**
     * `type` is 'down', 'move' or 'up'. Returns null or { kind, t, end, x, y, from }, where `t` is the moment the finger landed (the first of the three taps for a rafale)
     * and `end` the moment the gesture was read. A balayage has `dir`: 1 to the right, -1 to the left. A rafale has `taps`: its two taps already given as directs.
     */
    feed({ t, x, y, type }) {
      if (type === 'down') {
        const [w, h] = size(); down = x < EDGE.side || x > w - EDGE.side || y > h - EDGE.low ? null : { t, x, y, most: 0, done: false }; return null;
      }
      const d = down; if (type === 'up') down = null;
      if (!d || d.done) return null;
      const dx = x - d.x, dy = y - d.y, travel = Math.hypot(dx, dy), time = t - d.t, base = { t: d.t, end: t, x, y, from: [d.x, d.y] }; d.most = Math.max(d.most, travel);
      if (travel >= SWIPE.travel && time <= SWIPE.time) {
        d.done = true; run = [];
        return Math.abs(dx) >= Math.abs(dy) ? { ...base, kind: 'balayage', dir: Math.sign(dx) } : { ...base, kind: dy < 0 ? 'uppercut' : 'pique' };
      }
      if (type !== 'up' || d.most >= TAP.travel || time >= TAP.time) return null;
      run = [...run.filter((q) => d.t - q <= RUN), d.t];
      if (run.length < 3) return { ...base, kind: 'direct' };
      const [first, second] = run; run = []; return { ...base, kind: 'rafale', t: first, taps: [first, second], third: d.t };
    },
  };
}
