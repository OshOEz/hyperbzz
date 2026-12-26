// Frame statistics, from ../../../beta-semi-realiste/site/js/bench.js, one per activity.
import { quantile } from './rhythm.js';
export class FrameStats {
  constructor(windowMs = 120000) { this.windowMs = windowMs; this.dt = []; this.total = 0; }
  push(dt) { this.dt.push(dt); this.total += dt; while (this.total > this.windowMs && this.dt.length > 1) this.total -= this.dt.shift(); }
  line() { return this.dt.length ? `${((1000 * this.dt.length) / this.total).toFixed(0)} i/s, image médiane ${quantile(this.dt, 0.5).toFixed(1)} ms, 95 % sous ${quantile(this.dt, 0.95).toFixed(1)} ms (${this.dt.length} images)` : 'pas mesuré'; }
}
