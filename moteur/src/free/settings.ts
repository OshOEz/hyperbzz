// The one place that chooses how she is flown.
export type Scheme = 'stick' | 'drag' | 'tap';
/** speed: m/s. reach: pixels from the thumb's first place to a full order. dead: share of that reach that does nothing. drag: radians per pixel. */
export const FREE = { scheme: 'stick' as Scheme, speed: 9, reach: 56, dead: 0.12, drag: 0.0075 };
