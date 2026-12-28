// Only here: the doors swallow. One that glows is hungry: whoever steps in is carried to the next hall in one gulp, faster than feet. Then it shuts for six breaths. It draws in what goes by; and what is not meant for the next hall stays in it.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { matter, burst, hang, stain } from '../quick/matter.js';
const hyp = Math.hypot, WARM = '#ffd98a', IRE = '#ff9a7a', HUNGER = [2.3, .62, .50];
const maws = (Part) => class extends Part {
  begin() { this.B = matter('blood', {}, this.dial); this.L = null; this.used = new Set(); this.told = 0; }
  /** The doors that stand by themselves: where one stands in front of each. */
  find() { const { G } = this; this.L = G.A.props.filter((p) => p.m === 'v_throat_maw' && !p.gone).map((p) => { const s = Math.sin(p.yaw), c = Math.cos(p.yaw), q = G.nav.free(p.x + s * 1.9, p.z + c * 1.9, 1.6) || { x: p.x + s * 1.9, z: p.z + c * 1.9 }; return { p, x: q.x, z: q.z, s, c, shut: 1 + Math.random() * 3, room: G.A.rooms.find((r) => Math.abs(r.cx - p.x) < r.w * 2 + .5 && Math.abs(r.cz - p.z) < r.h * 2 + .5) }; }); }
  open(m) { const x = m.p.x + m.s * .9, z = m.p.z + m.c * .9; m.all = [this.lamp({ x, z, y: 1.6, c: [1, .34, .28], p: 34, r: 7.5, halo: .7, flick: .3 }), this.mark({ type: M.pool, x: m.x, z: m.z, r: 1.35, y: .06, c: HUNGER, a: .55, p: .4, add: 1 }), this.mark({ type: M.ring, x: m.x, z: m.z, r: 1.3, y: .065, c: HUNGER, a: .8, add: 1 })]; if (hyp(m.x - this.G.hero.x, m.z - this.G.hero.z) < 13) { this.play('tell', x, z, .5, .7); this.say(0, WARM, 1.2); this.said++; } }
  /** It has had something. */
  close(m, t = 6) { for (const k of m.all || []) this.drop(k); m.all = null; m.shut = t; const x = m.p.x + m.s * .75, z = m.p.z + m.c * .75; this.solid({ body: 'jaw', mat: 'bone', x, z, y: .85, s: 1.5, yaw: m.p.yaw, c: [.86, .78, .55], d: [.30, .22, .12], life: Math.min(t, 5), in: .12, out: .5, how: 'pop' }); this.play('hit', x, z, 1, .5); this.G.stage.quake(.35, x, z); }
  /** The hall he is carried to: the next one of the way. Never the last: there one goes on foot. */
  next(m) { const { G } = this, r = G.route?.[G.leg]; if (!r) return null; const q = r === m.room ? G.route[G.leg + 1] : r; return q && q.role !== 'boss' && q !== m.room ? q : null; }
  gulp(m, h) {
    const { G } = this, r = this.next(m), S = G.stage; this.close(m, 7); this.used.add(m.room); burst(G, this.X, m.x, 1, m.z, 24, { v: 4 }); const q = r && G.nav.free(r.cx + (Math.random() - .5) * 2, r.cz + (Math.random() - .5) * 2, 4); if (!q) { this.bite(h, .8, m.s, m.c, { knock: 8 }); return; }
    if (this.told++ < 3) G.banner('Swallowed', IRE, .9); h.busy = Math.max(h.busy || 0, .45); h.safe = Math.max(h.safe || 0, 1.5); this.carry = { t: .42, q, r };
  }
  tick(dt) {
    const { G } = this, h = G.hero; if (!this.L) this.find();
    if (this.carry) { const C = this.carry; C.t -= dt; if (C.t > 0) return; this.carry = null; if (h.dead) return; h.x = C.q.x; h.z = C.q.z; h.vx = h.vz = 0; const st = G.stage; st.at?.set(h.x, 0, h.z); st.aim?.copy(st.at); const i = G.route.indexOf(C.r); if (i >= 0) G.leg = Math.max(G.leg, i); G.goal = null; burst(G, this.X, h.x, .6, h.z, 30, { v: 5 }); stain(G, this.X, h.x, h.z, 1.6); this.play('hit', h.x, h.z, 1, .75); st.quake(.3, h.x, h.z); return; }
    for (const m of this.L) {
      if (hyp(m.x - h.x, m.z - h.z) > 26) continue; if (m.shut > 0) { if ((m.shut -= dt) <= 0) this.open(m); continue; } if (!m.all) this.open(m);
      const k = .55 + .45 * Math.sin(G.t * 2.6 + m.x); if (m.all[1]) { m.all[1].a = .35 + .3 * k; m.all[1].r = 1.2 + .25 * k; } if (m.all[0]) m.all[0].p = 22 + 20 * k; if (Math.random() < dt * 5) hang(G, this.X, m.x, m.z, 1, 1, .7);
      // it breathes in: whoever fights in front of it slides towards it
      for (const f of G.foes.slice()) { if (f.dead || f.asleep || f.born > 0 || f.F?.boss) continue; const dx = m.x - m.s * .9 - f.x, dz = m.z - m.c * .9 - f.z, d = hyp(dx, dz); if (d > 3.9) continue; if (d < 1.35 + f.r * .5) { this.eat(m, f); break; } if (!f.fixed) G.nav.move(f, dx / d * dt * (f.F?.heavy ? .8 : 1.7), dz / d * dt * (f.F?.heavy ? .8 : 1.7)); }
      if (m.all && !h.dead && hyp(m.x - h.x, m.z - h.z) < .95 && (G.t - (this.last ?? -9) > 2)) { const fight = G.foes.some((f) => !f.dead && !f.asleep && hyp(f.x - h.x, f.z - h.z) < 11), auto = h.save?.auto; if (auto && (fight || !this.next(m) || this.used.has(m.room))) continue; this.last = G.t; this.gulp(m, h); }
    }
  }
  eat(m, f) { const { G } = this; this.close(m, 6); burst(G, this.B, m.x, 1.1, m.z, 40, { v: 5 }); stain(G, this.B, m.x, m.z, 1.8); if (this.told2 === undefined) { this.told2 = 1; G.banner('And stays in it', IRE, 1); } this.bite(f, f.F?.heavy || f.champion ? 3.2 : 9, m.s, m.c, { knock: 7 }); }
  want(h) { const { G } = this; if (!this.L || this.carry || G.t < (this.not || 0) || G.foes.some((f) => !f.dead && !f.asleep && hyp(f.x - h.x, f.z - h.z) < 14)) return null; for (const m of this.L) if (m.all && !this.used.has(m.room) && this.next(m) && hyp(m.x - h.x, m.z - h.z) < 9 && m.room && Math.abs(h.x - m.room.cx) < m.room.w * 2 && Math.abs(h.z - m.room.cz) < m.room.h * 2) return m; return null; }
  clear() { this.L = null; super.clear(); }
};
export const Maws = rule({ maws: { kind: 'maws', of: 'flesh', foes: 1, says: ['It is hungry. Step in, or let it eat'] } }, { own: { maws }, says: ['All of her. The dead head comes too', 'It has opened its eyes'] });
