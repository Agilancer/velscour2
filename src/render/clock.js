// The rate selected in Settings is for pictures. The time passed to the game is the real interval between them.
// Keep the fractional part on 90 and 144 Hz panels. A slow frame must never be followed by a burst to catch up.
export class FrameClock {
  constructor(now) { this.reset(now); }
  reset(now) { this.last = this.due = now; this.rate = 0; }
  step(now, rate) {
    const dt = now - this.last;
    if (dt <= 0) return 0;
    if (rate) {
      const period = 1000 / rate;
      if (rate !== this.rate) this.due = this.last + period;
      this.rate = rate;
      if (now + .75 < this.due) return 0;      // timestamp rounding
      this.due += period;
      if (this.due <= now + .75) this.due = now + period;
    } else this.rate = 0;
    this.last = now; return dt;
  }
}

// ?frames on a phone. Count intervals between actual submissions, including hitches. Ignore loading, menus and hidden time.
// This is browser frame pacing. Only a platform capture can say exactly when the panel presented each frame.
export class FrameMeter {
  constructor(stage) {
    this.stage = stage; this.times = []; this.label = document.createElement('output');
    this.label.style.cssText = 'position:fixed;z-index:10000;top:env(safe-area-inset-top,0px);left:50%;transform:translateX(-50%);white-space:pre;pointer-events:none;background:#090b10df;color:#f8ecd4;font:12px/1.3 monospace;padding:3px 6px;text-align:center';
    document.body.append(this.label); this.reset();
  }
  reset() { this.last = this.start = null; this.times.length = 0; }
  tick(now) {
    const s = this.stage, W = s.post.w, H = s.post.h;
    if (this.last === null || W !== this.w || H !== this.h) {
      this.reset(); this.w = W; this.h = H; this.start = this.last = now; this.label.textContent = 'Measuring frames…'; return;
    }
    const a = this.times; a.push(now - this.last); this.last = now;
    if (now - this.start < 5000) return;
    a.sort((x, y) => x - y);
    this.report = { renderer: s.gpu ? 'WebGPU' : 'WebGL2', quality: s.Q.name, width: W, height: H, frames: a.length, fps: a.length * 1000 / (now - this.start), p95: a[Math.ceil(.95 * a.length) - 1], longest: a.at(-1) };
    const r = this.report;
    this.label.textContent = `${r.renderer} ${r.quality} ${W}×${H}\n${r.fps.toFixed(1)} fps · p95 ${r.p95.toFixed(1)} ms`;
    this.start = now; a.length = 0;
  }
}
