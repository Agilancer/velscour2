// Only here: listening. Now and then the wood stops, and every sound with it. In that moment each tree stalker takes one step nearer, and it finds whoever moves. Who stands still has not been there.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js';
const CALM = '#a9d8b4', IRE = '#ff9a7a', hyp = Math.hypot;
const hush = (Part, Clock) => class extends Clock {
  get D() { return { tell: 2.1, last: 1.7 }; }
  /** Everything one hears, down to nothing and up again. */
  ear(k, s = .25) { const A = this.G.audio, g = A?.master?.gain; if (g && A.ac) g.setTargetAtTime(A.vol.master * k, A.ac.currentTime, s); }
  stalkers() { const h = this.G.hero; return this.G.foes.filter((f) => !f.dead && f.kind === 'v_wood_stalker' && hyp(f.x - h.x, f.z - h.z) < 19); }
  shelter() { const h = this.G.hero; if (h.dead || this.G.boss && !this.G.boss.dead) return false; return undefined; }
  told() { const h = this.G.hero; this.ear(.10, .35); this.seen = false; this.x = this.z = null; this.ring = this.mark({ type: M.ring, x: h.x, z: h.z, r: 1.1, c: [.5, 1, .6], a: 0 }); }
  coming(dt, u) { const h = this.G.hero; this.R.light(1 - .42 * u, 1 - .10 * u); if (this.ring) { this.ring.x = h.x; this.ring.z = h.z; this.ring.a = u * .8; this.ring.r = 1.9 - .8 * u; } }
  start() { const { G } = this, h = G.hero; this.x = h.x; this.z = h.z; this.loud = 0; this.ear(.02, .08); for (const f of this.stalkers()) { const dx = h.x - f.x, dz = h.z - f.z, d = hyp(dx, dz); if (d < 2.4) continue; const l = Math.min(1.9, d - 2); G.during(.32, (t) => G.nav.move(f, dx / d * l * t / .32, dz / d * l * t / .32)); f.yaw = Math.atan2(dx, dz); G.after(.32, () => { G.stage.quake(.18, f.x, f.z); this.play('hit', f.x, f.z, 1); }); } }
  during(dt) {
    const { G } = this, h = G.hero; if (this.ring) { this.ring.x = h.x; this.ring.z = h.z; } const v = hyp(h.x - this.x, h.z - this.z) / Math.max(dt, .001); this.x = h.x; this.z = h.z; if (this.seen || h.dead || this.t < .25) return;
    if (v > 1.3 && !(h.busy > 0)) this.loud += dt; if (this.loud < .22) return;                                    // a blow is not a step: whoever is in the middle of a fight may finish it where he stands
    this.seen = true; this.ear(1, .05); G.banner('It has heard you', IRE, 1.2); if (this.ring) this.ring.c = [2.2, .5, .2]; for (const f of this.stalkers()) { f.wake?.(); f.bless?.('hush', 'speed', 60, 5); G.voice(f, 'attack'); }
  }
  stop() { const { G } = this, h = G.hero; this.R.light(1, 1); this.ear(1, .5); this.drop(this.ring); if (this.seen || h.dead) return; h.bless('rule_' + this.name, 'dmg', 24, 9); if (this.said < 4) G.banner('It has not heard you', CALM, 1.1); }
  /** Auto-play holds its breath, unless somebody is at its throat already. */
  want(h) { if (!(this.state === 2 || this.state === 1 && this.wait < .25) || this.seen) return null; if (this.G.foes.some((f) => !f.dead && !f.asleep && hyp(f.x - h.x, f.z - h.z) < 2.1)) return null; this.R.legs.t = this.G.t; const q = this.here ||= {}; q.x = h.x; q.z = h.z; return q; }
  clear() { this.ear(1, .2); super.clear(); }
};
export const Listening = rule({ hush: { kind: 'hush', of: 'wood', every: 26, first: .45, says: ['Stand still. It listens'] } }, { own: { hush }, says: ['It shakes itself. Mind what comes down', 'It is standing up'] });
