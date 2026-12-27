// Only here: smoke. Every kiln has a vent. Whoever walks up to one while he is being hunted kicks it open, and it pours along the ground, thick and slow. In it nobody sees far: they grope, are slow and hit beside; and whoever knows where they were hits harder. It is as dark for him as for them.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js';
const hyp = Math.hypot, near = (a, b, r) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2 < r * r, rnd = (a, b) => a + Math.random() * (b - a), GREY = [.17, .155, .15];
const vents = (Part) => class extends Part {
  begin() { this.L = this.R.places(12, ['v_char_kiln', 'v_char_great'], this).filter((p) => p.p).map((p) => ({ ...p, rest: 0, ring: this.mark({ type: M.ring, x: p.x, z: p.z, r: 1.0, c: [1.5, .52, .12], a: .8 }) })); this.S = []; this.k = 0; }
  /** Air that one cannot see through: k 0 to 1. The mist of the place is made thicker and higher, and the light goes. */
  thick(k) { const F = this.G.stage.post.mFog.uniforms, m = this.G.stage.mooded; if (!m || Math.abs(k - this.k) < .004) return; this.k = k; F.uF.value.set(m.mist + 1.5 * k, m.thick * (1 + 3.4 * k), m.deep, m.far * (1 - .45 * k)); this.R.light(1 - .34 * k, 1 - .06 * k); }
  hunters(r = 9) { const h = this.G.hero; return this.G.foes.filter((f) => !f.dead && !f.asleep && near(f, h, r)).length; }
  open(p) {
    const { G } = this, h = G.hero, a = Math.atan2(h.x - p.p.x, h.z - p.p.z); p.rest = 26; if (p.ring) p.ring.a = .10; this.say(0, '#ffd98a', 1.2); this.said++; this.play('hit', p.x, p.z); G.stage.quake(.2, p.x, p.z);
    const s = { x: p.x, z: p.z, a, r: .6, t: 0, last: 9.5, n: 0, beat: 0, puffs: [] }; for (let i = 0; i < 9; i++) { const b = a + rnd(-1.5, 1.5), d = i ? rnd(.25, .8) : 0; s.puffs.push({ b, d, m: this.mark({ type: M.pool, x: p.x, z: p.z, r: .4, y: .09 + i * .02, c: GREY, a: 0, fin: .6 }) }); } this.S.push(s);
  }
  now() { const h = this.G.hero; let b = 1e9, s = null; for (const p of this.L) { const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; s = p; } } if (s && b < 16) this.open(s); }
  tick(dt) {
    const { G } = this, h = G.hero; for (const p of this.L) { if (p.rest > 0) { if ((p.rest -= dt) <= 0 && p.ring) p.ring.a = .8; continue; } if (!h.dead && near(p, h, 1.35) && this.hunters() >= (h.save?.auto ? 2 : 1)) this.open(p); }
    let k = 0; for (let i = this.S.length - 1; i >= 0; i--) {
      const s = this.S[i]; s.t += dt; const out = Math.min(1, (s.last - s.t) / 1.8), R = 6.6 * (1 - Math.exp(-s.t * .85)); s.r = R; s.cx = s.x + Math.sin(s.a) * R * .62; s.cz = s.z + Math.cos(s.a) * R * .62;
      if (s.t >= s.last) { for (const q of s.puffs) this.drop(q.m); this.S.splice(i, 1); continue; }
      for (const q of s.puffs) if (q.m) { const w = q.d * R * 1.25; q.m.x = s.x + Math.sin(q.b) * w + Math.sin(s.a) * R * .35; q.m.z = s.z + Math.cos(q.b) * w + Math.cos(s.a) * R * .35; q.m.r = .7 + R * .58; q.m.a = .34 * Math.min(1, s.t * 1.5) * out; }
      const inside = near({ x: s.cx, z: s.cz }, h, R * 1.02); if (inside) k = Math.max(k, Math.min(1, s.t * .8) * out);
      if (Math.random() < dt * 26 && s.t < s.last - 1.5) { const b = s.a + rnd(-1.2, 1.2), d = Math.sqrt(Math.random()) * R * 1.4, x = s.x + Math.sin(b) * d, z = s.z + Math.cos(b) * d; if (G.nav.ok(x, z)) G.fx.r.add({ mat: 'smoke', w: rnd(.5, .95), c: [.30, .28, .27], d: [.06, .055, .055], a: .5, life: 1.9, out: .7, at: (u, t) => { const e = -1 + u * 2 + t * .7; return [x + Math.sin(s.a + .4) * e, .28 + .16 * Math.sin(u * 5 + x) + t * .12, z + Math.cos(s.a + .4) * e]; } }); }
      if ((s.beat -= dt) > 0) continue; s.beat = .5; for (const f of G.foes) if (!f.dead && !f.asleep && near({ x: s.cx, z: s.cz }, f, R)) { G.afflict(f, 'slow', 45, .9); G.afflict(f, 'weaken', 35, .9); } if (inside && !h.dead) h.bless('rule_' + this.name, 'dmg', 22, 1.2);
    }
    this.want_ = k; this.thick(this.k + (k - this.k) * Math.min(1, dt * 2.4));
  }
  /** Auto-play goes and opens one when three of them are after it and the kiln is not further than a few steps. */
  want(h) { if (this.S.length || h.hp > h.hpMax * .85 && this.hunters() < 4 || this.hunters() < 2) return null; let b = 6.5, s = null; for (const p of this.L) { if (p.rest > 0) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; s = p; } } return s; }
  clear() { this.thick(0); super.clear(); this.S = []; }
};
export const Smoke = rule({ vents: { kind: 'vents', of: 'smoke', loud: 0, says: ['The vent is open. They cannot see you'] } }, { own: { vents }, stages: { 1: ['vents'], 2: ['vents'] }, says: ['She has opened the door', 'The kiln is drawing breath'] });
