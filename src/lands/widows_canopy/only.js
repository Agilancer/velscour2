// Only here: threads. They are drawn over the ground at the height of an ankle, and on each of them hangs somebody. Whoever steps on one is felt at its other end, by all who sleep there; and what hung on it comes down. It does not ask on whom, so one may well have them run across it.
import { rule } from '../quick.js'; import { M, B } from '../../render/fx.js';
const hyp = Math.hypot, TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), SILK = '#e8dcf0', IRE = '#ff9ac0', H = 5.4, HALF = 3.1, WIDE = 1.85;
const threads = (Part) => class extends Part {
  begin() {
    const { G } = this, N = G.nav, R = G.A.rooms; this.L = [];
    for (let k = 1; k < R.length && this.L.length < (this.o.n || 9); k++) {
      const o = R[k], last = k === R.length - 1; for (let t = 0, c = 0; t < 40 && c < (last ? 2 : 1); t++) { const w = (o.w || 4) * .9, a = rnd(0, TAU), s = Math.sin(a), q = Math.cos(a), x = o.cx + rnd(-w, w), z = o.cz + rnd(-w, w); let ok = N.ok(x, z) && !this.L.some((p) => hyp(p.x - x, p.z - z) < 5); for (let e = -1; e <= 1 && ok; e += .25) ok = N.ok(x + s * HALF * e, z + q * HALF * e); if (!ok) continue; c++; this.L.push(this.draw({ x, z, s, q })); }
    }
  }
  /** Drawn, with somebody on it. */
  draw(p) {
    const { G } = this, a = [p.x - p.s * HALF, .20, p.z - p.q * HALF], b = [p.x + p.s * HALF, .20, p.z + p.q * HALF]; p.off = 0; p.w = 0; p.lines = [[a, b, .045], [b, [p.x + p.s * .3, H + 1.5, p.z + p.q * .3], .022], [[p.x, H + 1.5, p.z], [p.x, H + 8, p.z], .03]].map(([u, v, w]) => G.fx.b.add({ type: B.thread, a: [...u], b: [...v], w, c: [.95, .88, .84], k: .55, life: 0 })).filter(Boolean);
    p.dots = [a, b].map((e) => this.mark({ type: M.web, x: e[0], z: e[2], r: .62, c: [.62, .58, .54], a: .8, add: 0 })); p.shade = this.mark({ type: M.pit, x: p.x, z: p.z, r: .9, c: [.03, .015, .03], a: .45, add: 0 }); p.k = this.solid({ x: p.x, z: p.z, y: H, s: 1.35, c: [.90, .84, .76], how: 'pop', bye: 'fade', yaw: rnd(0, TAU) }); return p;
  }
  /** How far somebody is from the thread, and where on it. */
  off(p, u) { const dx = u.x - p.x, dz = u.z - p.z, l = Math.max(-HALF, Math.min(HALF, dx * p.s + dz * p.q)); return hyp(dx - p.s * l, dz - p.q * l); }
  spring(p, u) {
    const { G } = this, h = G.hero, w = 1.0; p.off = 1; p.rest = this.o.rest || 24; for (const l of p.lines) G.fx.b.remove(l, .12); p.lines = []; for (const m of p.dots) this.drop(m); this.play('tell', p.x, p.z, 1); G.warn({ type: M.warn, x: p.x, z: p.z, r: WIDE, y: .07, c: this.X.edge, a: .9, life: w, fout: .05 });
    if (u === h) { this.say(0, IRE, 1.2); this.said++; for (const f of G.foes) if (!f.dead && f.asleep && hyp(f.x - p.x, f.z - p.z) < 7) { f.wake?.(); f.bless?.('thread', 'speed', 20, 3); } } else if (hyp(h.x - p.x, h.z - p.z) < 14) { this.say(1, SILK, 1.1); this.said++; }
    G.during(w, (_, t) => { if (p.k) { p.k.y = H * (1 - t * t) + .25; p.k.pitch = t * 1.1; } }, () => {
      this.drop(p.shade); G.stage.quake(.3, p.x, p.z); this.play('hit', p.x, p.z, 1); G.gore?.pool?.(p.x, p.z, 1.1); const k = p.k; G.after(2.5, () => this.drop(k)); G.fx.m.add({ type: M.ring, x: p.x, z: p.z, y: .07, r: WIDE, c: [.9, .8, .9], a: .9, life: .4, grow: 1.3 });
      this.all((v) => { const d = hyp(v.x - p.x, v.z - p.z); if (d > WIDE + v.r) return; if (v.hero) this.bite(v, .45, v.x - p.x, v.z - p.z, { knock: 3 }); else { this.bite(v, v.F?.boss ? 2.2 : 3.4, v.x - p.x, v.z - p.z, { knock: 5 }); if (!v.F?.boss) G.afflict(v, 'stun', 0, 1.2, null); } });
    });
  }
  tick(dt) {
    const { G } = this, h = G.hero; for (const p of this.L) {
      if (p.off) { p.rest -= dt; if (p.rest <= 0 && hyp(p.x - h.x, p.z - h.z) > 7) this.draw(p); continue; } const d = hyp(p.x - h.x, p.z - h.z); if (d > 26) continue;
      if (!h.dead && this.off(p, h) < .22 + h.r * .5) { this.spring(p, h); continue; } if (d < 15) for (const f of G.foes) if (!f.dead && !f.asleep && !(f.born > 0) && this.off(p, f) < .2 + f.r * .5 && hyp(f.x - p.x, f.z - p.z) < HALF) { this.spring(p, f); break; }
    }
  }
  /** Auto-play goes and treads on it when two of them stand under it, and from the end that is safe. */
  want(h) { const { G } = this; for (const p of this.L) { if (p.off || hyp(p.x - h.x, p.z - h.z) > 7.5 || hyp(p.x - h.x, p.z - h.z) < WIDE + .8) continue; let n = 0; for (const f of G.foes) if (!f.dead && !f.asleep && hyp(f.x - p.x, f.z - p.z) < WIDE) n += f.F.boss ? 2 : 1; if (n < 2) continue; const e = (h.x - p.x) * p.s + (h.z - p.z) * p.q > 0 ? 1 : -1, q = p.go ||= {}; q.x = p.x + p.s * e * (HALF - .3); q.z = p.z + p.q * e * (HALF - .3); return q; } return null; }
  clear() { for (const p of this.L) for (const l of p.lines) this.G.fx.b.remove(l, .1); super.clear(); }
};
export const Threads = rule({
  threads: { kind: 'threads', of: 'silk', n: 9, says: ['She has felt that', 'They have trodden on her thread'] },
  larder: { kind: 'fall', of: 'cloth', n: 5, r: 1.3, every: 22, stage: 2, dmg: .7, says: ['She lets the larder down'] },
}, { own: { threads }, says: ['She is not amused', 'Now she takes her gloves off'] });
