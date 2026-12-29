// The rate selected in Settings is for pictures. The time passed to the game is the real interval between them.
// Keep the fractional part on 90 and 144 Hz panels. A slow frame must never be followed by a burst to catch up.
import { pace } from './gpu.js';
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
      // A little jitter either side of vsync should not discard an entire
      // refresh. Keep the deadline anchored so early ticks cannot accumulate.
      if (now + 2.25 < this.due) return 0;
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
  /** cpu: milliseconds of script for the whole picture (main.js). Under WebGPU every tenth picture also asks the card when it has finished what was handed over: how far it is behind. Never every picture: the asking costs. */
  tick(now, cpu = 0, spent = 0) { this.worst = Math.max(this.worst || 0, spent);
    const s = this.stage, W = s.post.w, H = s.post.h; this.cpu = cpu; const Q = s.gpu && s.R?.backend?.device?.queue;
    if (Q && !this.asked && (this.n = (this.n || 0) + 1) % 10 === 0) { const t0 = performance.now(); this.asked = true; Q.onSubmittedWorkDone().then(() => { const d = performance.now() - t0; this.lag = this.lag === undefined ? d : this.lag * .8 + d * .2; this.asked = false; }, () => { this.asked = false; }); }
    if (this.last === null || W !== this.w || H !== this.h) {
      this.reset(); this.w = W; this.h = H; this.start = this.last = now; this.label.textContent = 'Measuring frames…'; return;
    }
    const a = this.times; a.push(now - this.last); this.last = now;
    if (now - this.start < 5000) return;
    a.sort((x, y) => x - y);
    this.report = { renderer: s.gpu ? 'WebGPU' : 'WebGL2', quality: s.Q.name, width: W, height: H, frames: a.length, fps: a.length * 1000 / (now - this.start), p95: a[Math.ceil(.95 * a.length) - 1], longest: a.at(-1) };
    const r = this.report;
    const o = pace(); r.cpu = this.cpu; r.lag = this.lag; r.median = a[a.length >> 1]; r.worst = a[a.length - 1]; r.stalls = a.filter((x) => x > 50).length; r.script = this.worst; this.worst = 0;      /* median near the screen's beat with stalls: a few long holes; median above it: every picture is late */
    this.label.textContent = `${r.renderer} ${r.quality} ${W}×${H}\n${r.fps.toFixed(1)} fps · p95 ${r.p95.toFixed(1)} ms\nmedian ${r.median.toFixed(0)} · worst ${r.worst.toFixed(0)} ms · ${r.stalls} over 50\nscript ${this.cpu.toFixed(1)} ms, worst ${r.script.toFixed(0)}${this.lag === undefined ? '' : ' · card behind ' + this.lag.toFixed(0) + ' ms'}\nrung ${o.rung ?? 1}${o.next != null ? ' → ' + o.next + ' next visit' : ''}`;      // the rung: what this phone has earned (gpu.js, RUNGS)
    this.start = now; a.length = 0;
  }
}

// What a phone manages over half a minute of play, as pictures a second. Pauses, menus and loading are simply not handed in; nothing is forgotten across them.
// main.js acts on it (`judged`): which renderer this device gets next time, and whether Auto may try the fine picture.
export class Verdict {
  constructor(span = 30000) { this.span = span; this.total = this.count = 0; }
  sample(ms) { this.total += ms; this.count++; if (this.total < this.span) return 0; const fps = this.count * 1000 / this.total; this.total = this.count = 0; return fps; }
}

// Auto on touch devices. Judge elapsed play time, not a fixed number of frames:
// waiting for 150 frames took ten seconds on a struggling 15 fps tablet.
// Ignore a single hitch, require sustained headroom to grow, and allow full
// resolution again after leaving a costly fight. Scales are integer tenths.
export class MobileResolution {
  reset() {
    this.count = this.total = this.worst = this.good = this.slow = 0;
  }
  sample(stage, ms, rate) {
    if (this.rate !== rate || this.w !== stage.w || this.h !== stage.h) {
      this.rate = rate; this.w = stage.w; this.h = stage.h; this.reset();
    }
    this.total += ms; this.count++; this.worst = Math.max(this.worst, ms);
    if (this.total < 1000 || this.count < 10) return false;
    const average = (this.total - this.worst) / (this.count - 1);
    const period = 1000 / rate, scale = Math.round(10 * (stage.scale || 1));
    this.count = this.total = this.worst = 0;
    const overloaded = average > period * 1.13;      // one picture in eight comes late: that is seen
    this.good = average < period * 1.045 ? this.good + 1 : 0;
    this.slow = scale === 6 && average > period * 2.04 ? this.slow + 1 : 0;
    if (overloaded && scale > 6) {
      stage.scale = Math.max(6, scale - (average >= period * 2.4 ? 2 : 1)) / 10;
      stage.size();
    } else if (this.good >= 8 && scale < 10) {
      stage.scale = (scale + 1) / 10;
      this.good = 0; stage.size();
    }
    // Keep the existing slow-device hint for the next launch, only after
    // prolonged trouble at the floor. Never infer it from battery pacing.
    return rate === 60 && stage.Q.name !== 'low' && this.slow === 24;
  }
}
