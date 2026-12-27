// Only here: light is bait. Whoever comes brings one along, and it is seen: from time to time two of the small ones come out of the dark to it, and it grows dimmer. But there are bowls. Whoever lights one gives them something better:
// for a few breaths all that has wings, and all that once had some, goes there and burns; then the bowl is eaten and stands cold.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { burst, hang, fleck, stain, glow, rnd, TAU } from '../quick/matter.js';
const hyp = Math.hypot, near = (a, b, r) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2 < r * r, COLD = [.30, .60, 1.2], HOT = [2.6, 1.25, .34], REACH = 8.5, BURNS = 7;
/** A moth or two round a light: bits that go in circles and get nowhere. */
const flit = (G, X, x, y, z, r) => { const a = rnd(0, TAU), v = rnd(1.4, 3); fleck(G, X, x + Math.sin(a) * r, y + rnd(-.4, .5), z + Math.cos(a) * r, Math.cos(a) * v, rnd(-.5, .9), -Math.sin(a) * v, rnd(.9, 1.5), Math.random() < .5 ? 'p' : 'q'); };
const bowls = (Part) => class extends Part {
  begin() { this.lit = 0; this.L = this.R.places(12, 'v_moth_bait', this).filter((p) => p.p).map((p) => ({ x: p.p.x, z: p.p.z, block: p.block, rest: 0, left: 0, n: 0 })); for (const p of this.L) p.ring = this.mark({ type: M.ring, x: p.x, z: p.z, r: 1.15, c: COLD, a: .8 }); }
  crowd(p) { return this.G.foes.filter((f) => !f.dead && !f.asleep && !f.F.boss && near(f, p, REACH)).length; }
  /** Does it pay just now? Three of them about, or two and he has had enough. */
  worth(p) { const h = this.G.hero, n = this.crowd(p); return n >= 3 || n >= 2 && h.hp < h.hpMax * .6; }
  light(p) {
    const { G, X } = this; p.left = BURNS; p.n = .3; p.ring && (p.ring.a = .1); if (this.lit < 3) this.say(0); this.lit++; this.play('hit', p.x, p.z); burst(G, X, p.x, 1.4, p.z, 30, { v: 4 }); glow(G, X, p.x, p.z, 1.8);
    p.flame = [0, 1, 2].map((i) => this.solid({ body: 'flame', mat: 'plasma', x: p.x + Math.sin(i * 2.1) * .16, z: p.z + Math.cos(i * 2.1) * .16, y: 1.15, s: 1.15 - i * .2, c: HOT, d: [1.0, .22, .04], i })); p.lamp = this.lamp({ x: p.x, z: p.z, y: 2.0, c: [1, .52, .18], p: 46, r: 12, flick: .3, halo: 1 }); this.wide = this.mark({ type: M.ring, x: p.x, z: p.z, r: .6, c: HOT, a: .9, life: .9 }); const w = this.wide; G.during(.8, (_, t) => { if (w) w.r = .6 + REACH * Math.min(1, t / .8); });
    p.to = { x: p.x, z: p.z, r: .55, dead: false, hero: false, vx: 0, vz: 0 };
  }
  out(p) { const { G, X } = this; for (const m of p.flame || []) this.drop(m); this.drop(p.lamp); p.flame = null; p.to.dead = true; p.rest = 20; burst(G, X, p.x, 1.4, p.z, 16, { v: 2 }); this.play('tell', p.x, p.z, .7); for (const f of G.foes) if (f.tgt === p.to) f.think2 = 0; }
  tick(dt) {
    const { G, X } = this, h = G.hero;
    for (const p of this.L) {
      if (p.left <= 0) { if (p.rest > 0) { p.rest -= dt; if (p.rest <= 0 && p.ring) p.ring.a = .8; continue; } if (!h.dead && near(p, h, h.save?.auto ? 2.5 : 1.75) && (!h.save?.auto || this.worth(p))) this.light(p); continue; }
      p.left -= dt; const u = p.left / BURNS, k = Math.min(1, u * 3); if (p.lamp) p.lamp.p = 46 * k * (.8 + .2 * Math.sin(G.t * 23)); for (const m of p.flame) if (m) m.s = (.35 + .8 * k) * rnd(.85, 1.1); for (let i = 0; i < 2; i++) if (Math.random() < dt * 40) flit(G, X, p.x, 1.6, p.z, rnd(.4, 1.3) * (.6 + .8 * (1 - u)));
      for (const f of G.foes) { if (f.dead || f.asleep || f.F.boss || f.fixed || !near(f, p, REACH + 2)) continue; f.tgt = p.to; f.sees = true; f.think2 = .3; for (let i = 0; i < f.cds.length; i++) f.cds[i] = Math.max(f.cds[i], .35); }      // everything of theirs wants there, and forgets you
      if ((p.n -= dt) <= 0) { p.n = .55; for (const f of G.foes.slice()) if (!f.dead && !f.asleep && !f.F.boss && near(f, p, 2.3 + f.r)) { this.bite(f, .9, 0, 0, { dot: true }); burst(G, X, f.x, 1.1 * f.scale, f.z, 7, { v: 2 }); } this.play('run', p.x, p.z, .5); }
      if (p.left <= 0) this.out(p);
    }
  }
  want(h) { let b = 7, s = null; for (const p of this.L) { if (p.left > 0 || p.rest > 0) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b && this.worth(p)) { b = d; s = p; } } if (!s) return null; const q = this.G.nav.free(s.x, s.z, 2.2); return q ? (this.goal && near(this.goal, q, .2) ? this.goal : (this.goal = q)) : null; }
};
/** His own light. It fills with them. */
const own = (Part) => class extends Part {
  begin() { this.v = .25; this.sent = 0; }
  tick(dt) {
    const { G, X, o } = this, h = G.hero; if (h.dead) return; const by = this.R.part.bowls?.L.some((p) => p.left > 0 && near(p, h, 10)), fight = G.foes.filter((f) => !f.dead && !f.asleep && near(f, h, 13)).length; this.v = Math.max(0, this.v + dt * (by ? -.35 : 1 / o.sec)); this.R.light(1 - .30 * this.v, 1 - .06 * this.v);
    if (Math.random() < dt * (3 + 26 * this.v)) flit(G, X, h.x, 1.3, h.z, .5 + .5 * (1 - this.v)); if (this.v < 1) return; if (fight > 3 || G.boss && !G.boss.dead || !G.wardrobe.has('v_moth_flutter')) { this.v = .8; return; }
    this.v = 0; if (this.sent++ < 2) this.say(0); this.play('tell', h.x, h.z, .8); for (let i = 0; i < 2; i++) { const a = rnd(0, TAU), q = G.nav.free(h.x + Math.sin(a) * 6.5, h.z + Math.cos(a) * 6.5, 3); if (!q || !G.nav.clear(q.x, q.z, h.x, h.z)) continue; hang(G, X, q.x, q.z, .8, 5, 1.6); stain(G, X, q.x, q.z, .7); G.spawn('v_moth_flutter', q.x, q.z, this.R.lvl, { asleep: false, thin: true }); }
  }
};
export const Bait = rule({ bowls: { kind: 'bowls', of: 'fire', says: ['They forget you. The bowl burns'] }, own: { kind: 'own', of: 'flies', sec: 26, c: [.72, .54, .30], d: [.20, .13, .07], says: ['Your light has been seen', 'Your light has been seen'] } }, { own: { bowls, own }, says: ['The robe falls empty. The next one puts it on', 'He eats the light'] });
