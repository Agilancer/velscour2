// The soundtrack: one song at a time, and one flows into the next. Which one: data/songs.js. Streamed, never held in memory as a whole (three minutes are 60 MB when they lie open).
// Three players take turns. They are opened by the first touch, for a strict phone lets no other play; so nothing here ever makes a new one.
import { SONGS, songOf } from '../data/songs.js';
import { ACTS } from '../data/world.js';
const LAND = {}; for (const a of ACTS) for (const p of a.areas) LAND[p.id] = a.id;
/** How loud a song is made, in LUFS, before the music's own slider: places lie under what happens in them, a guardian stands beside it. */
const LOUD = -15.5, FRONT = -13, ahead = (n) => n === 1 || n >= 31;
/** Seconds: from place to place; into a fight; out of it (first it is quiet, then the place comes back); into nothing. */
const WAY = { land: [2.2, 2.2, 0], hall: [2.2, 2.2, 0], town: [2.2, 2.2, 0], temple: [2.2, 2.2, 0], boss: [1.4, .9, .15], lord: [1.4, .9, .15], after: [3.2, 4.5, 2.4], none: [2.5, 0, 0] };
/** Between its end and its beginning a song breathes (their last notes fade by themselves). */
const REST = 1200, STEPS = 48, HUSH = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA';
export const songFor = (k, P) => songOf(k, P, LAND[P?.id] || LAND[P?.land]);

export class Tune {
  constructor(A) {
    const c = A.ac; this.A = A; this.at = {}; this.n = 0; this.out = c.createGain(); this.out.connect(A.mus);
    this.D = [0, 1, 2].map(() => {
      const e = new window.Audio(), g = c.createGain(), d = { e, g, n: 0, v0: 0, v1: 0, t0: 0, len: 0 }; e.crossOrigin = 'anonymous'; e.preload = 'auto'; g.gain.value = 0; c.createMediaElementSource(e).connect(g); g.connect(this.out);
      e.addEventListener('ended', () => { if (!d.n) return; clearTimeout(d.again); d.again = setTimeout(() => { if (d.n && d === this.on) { e.currentTime = 0; this.go(d); } }, REST); });
      e.addEventListener('error', () => { if (!d.n) return; const n = d.n; d.n = 0; if (this.on === d) { this.on = null; this.n = 0; this.lost = n; A.music(A.want); } });          // it cannot be had: what played there before plays (audio.js)
      e.src = HUSH; e.play().catch(() => {}); return d;
    });
    const wake = () => { if (this.on && this.on.e.paused) this.go(this.on); }; this.wake = wake; for (const w of ['pointerdown', 'keydown']) addEventListener(w, () => this.shut && wake());
  }
  /** Nobody is to hear anything: the players stand (audio.js, sleep). `wake` lets the song go on. */
  rest() { for (const d of this.D) d.e.pause(); }
  go(d) { if (this.A.asleep) return; d.e.play().then(() => { this.shut = false; }, (e) => { if (e.name === 'NotAllowedError') this.shut = true; }); }
  level(d) { const x = d.len ? Math.max(0, Math.min(1, (this.A.ac.currentTime - d.t0) / d.len)) : 1; return d.v1 > d.v0 ? d.v0 + (d.v1 - d.v0) * Math.sin(x * Math.PI / 2) : d.v1 + (d.v0 - d.v1) * Math.cos(x * Math.PI / 2); }
  /** Of equal power: while one goes and the other comes it is never louder nor softer than either. From wherever it stands just now. */
  fade(d, to, len, wait = 0) {
    const t = this.A.ac.currentTime + wait, v = this.level(d), C = new Float32Array(STEPS), up = to > v; for (let i = 0; i < STEPS; i++) { const x = i / (STEPS - 1) * Math.PI / 2; C[i] = up ? v + (to - v) * Math.sin(x) : to + (v - to) * Math.cos(x); }
    Object.assign(d, { v0: v, v1: to, t0: t, len }); const p = d.g.gain; p.cancelScheduledValues(0); p.setValueAtTime(v, this.A.ac.currentTime); p.setValueCurveAtTime(C, t + .005, len);
  }
  /** What the game asks for; false when the song cannot be had. */
  play(k) {
    const n = songFor(k, this.A.place); if (n && n === this.lost) { this.lost = 0; this.stop(1); return false; } if (n === this.n) return true; const [off, come, wait] = WAY[k] || WAY.land; this.n = n; this.stop(off); if (!n) return true;
    let d = this.D.find((q) => q.n === n); if (d) clearTimeout(d.end); else {
      d = this.D.find((q) => !q.n) || [...this.D].sort((a, b) => this.level(a) - this.level(b))[0]; clearTimeout(d.end); clearTimeout(d.again); if (d.n) this.at[d.n] = d.e.currentTime; d.n = n; d.v0 = d.v1 = d.len = 0;
      d.e.src = `${this.A.base}assets/audio/ost/${SONGS[n][0]}.mp3`; const s = ahead(n) ? 0 : this.at[n] || 0; if (s > 5) d.e.addEventListener('loadedmetadata', () => { if (d.n === n && s < d.e.duration - 20) d.e.currentTime = s; }, { once: true });      // a place goes on where the guardian broke in
    }
    this.on = d; this.fade(d, 10 ** (((ahead(n) ? FRONT : LOUD) - SONGS[n][1]) / 20), come, wait); this.go(d); return true;
  }
  stop(len) { const d = this.on; this.on = null; if (!d) return; this.fade(d, 0, len); clearTimeout(d.end); d.end = setTimeout(() => { if (this.on === d) return; this.at[d.n] = d.e.currentTime; d.n = 0; d.e.pause(); }, len * 1000 + 150); }
  /** Somebody speaks, a hero or anybody in a talk: the music steps back by 6 dB for as long. */
  duck(s) { const p = this.out.gain, t = this.A.ac.currentTime; p.cancelScheduledValues(t); p.setTargetAtTime(.5, t, .08); p.setTargetAtTime(1, t + s, .35); }
}
