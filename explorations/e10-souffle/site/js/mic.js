// The only module that touches the microphone. The sound goes from the microphone to an analyser and stops there:
// no recorder, no loudspeaker, no network. Only the numbers of features() leave this file.
import { features } from './blow.js';

const RAW = { echoCancellation: false, noiseSuppression: false, autoGainControl: false }; // each of them erases or levels a breath

export class Mic {
  samples = new Float32Array(2048);

  // Must be called from a touch: Safari refuses to start the audio clock otherwise.
  async open() {
    if (!navigator.mediaDevices?.getUserMedia) throw new DOMException('no microphone access here', 'NotSupportedError');
    this.ctx = new (globalThis.AudioContext ?? globalThis.webkitAudioContext)();
    this.ctx.resume();
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: RAW });
    } catch (error) {
      this.close();
      throw error;
    }
    this.track = this.stream.getAudioTracks()[0];
    this.source = this.ctx.createMediaStreamSource(this.stream);
    this.analyser = new AnalyserNode(this.ctx, { fftSize: 2048 });
    this.source.connect(this.analyser);
    await this.ctx.resume();
  }

  get live() { return this.track?.readyState === 'live' && !this.track.muted && this.ctx.state === 'running'; }

  // After a call, a lock screen or a tab change, iOS leaves the clock "interrupted".
  wake() { if (this.ctx && this.ctx.state !== 'running') this.ctx.resume().catch(() => {}); }

  read() {
    if (!this.live) return null;
    this.analyser.getFloatTimeDomainData(this.samples);
    return features(this.samples, this.ctx.sampleRate);
  }

  // What the phone really applied, which is not always what was asked.
  report() {
    const s = this.track?.getSettings?.() ?? {}, pick = (k) => (k in s ? s[k] : 'non dit');
    return { frequence: this.ctx?.sampleRate, echoCancellation: pick('echoCancellation'), noiseSuppression: pick('noiseSuppression'), autoGainControl: pick('autoGainControl'), latenceAnnoncee: pick('latency') };
  }

  close() {
    this.stream?.getTracks().forEach((t) => t.stop());
    this.ctx?.close().catch(() => {});
    this.stream = this.track = this.ctx = null;
  }
}
