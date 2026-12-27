// Only here: size. Teeth come up out of the gum, one white and one black. The white one makes whoever takes it half as big again, and what is small lies under his boots; the black one makes him small, and nobody is as quick as somebody small. It wears off. Foes take them too.
import { rule } from '../quick.js'; import { M } from '../../render/fx.js'; import { burst } from '../quick/matter.js';
const hyp = Math.hypot, BIG = [3.0, 2.4, 1.5], SMALL = [.9, .5, 2.6], CSS = '#f4e2c4';
const size = (Part) => class extends Part {
  begin() { this.L = []; this.wait = 9; this.k = 1; this.on = 0; this.left = 0; this.step = 0; this.others = new Map(); }
  /** The teeth cut through: two of each, a few steps from him. */
  grow() { const L = this.reach(this.G.boss ? 3 : 2, 6.5, 3.6, 2.2); L.forEach((p, i) => { const big = (i + this.said) % 2 === 0, c = big ? BIG : SMALL; this.L.push({ ...p, big, t: 0, all: [this.mark({ type: M.ring, x: p.x, z: p.z, r: .95, c: c.map((v) => v * .6), a: .9, fin: .4 }), this.mark({ type: M.blob, x: p.x, z: p.z, r: 1.0, y: .05, c: [.12, .02, .03], a: .7, add: 0, fin: .4 }), this.solid({ body: 'tooth', i: 0, x: p.x, z: p.z, y: -.05, s: big ? 1.35 : .85, c: big ? [.98, .92, .78] : [.16, .11, .20], d: big ? [.42, .34, .22] : [.04, .02, .06], how: 'rise', in: .6 }), this.lamp({ x: p.x, z: p.z, y: .8, c: c.map((v) => v * .4), p: 11, r: 4 })] }); this.play('tell', p.x, p.z, .7); burst(this.G, this.X, p.x, .1, p.z, 8, { v: 1.8 }); }); if (L.length) { this.say(0, CSS, 1.6); this.said++; } }
  take(p) { for (const m of p.all) this.drop(m); this.L.splice(this.L.indexOf(p), 1); }
  give(u, big) {
    const { G } = this, id = 'rule_' + this.name; burst(G, this.X, u.x, .8, u.z, 18, { v: 3 }); this.play('hit', u.x, u.z, .8, big ? .75 : 1.5);
    if (u.hero) { this.on = big ? 1 : -1; this.left = 11; for (const [w, a] of big ? [['dmg', 40], ['armor', 45]] : [['speed', 32], ['as', 34]]) u.bless(id + w, w, a, 11); if (!this.told) this.told = {}; if (!this.told[big]) { this.told[big] = 1; G.banner(big ? 'You are large. Tread on them' : 'You are small. Run between their legs', CSS, 1.6); } if (big) G.stage.quake(.35, u.x, u.z); return; }
    const was = this.others.get(u) || { k: u.scale, r: u.r }; this.others.set(u, { ...was, left: 12, to: was.k * (big ? 1.4 : .6), R: was.r * (big ? 1.25 : .8) }); if (big) { u.hpMax *= 1.4; u.hp *= 1.4; } else u.hp = Math.max(1, u.hp * .55);
  }
  tick(dt) {
    const { G } = this, h = G.hero, awake = G.foes.some((f) => !f.dead && !f.asleep && hyp(f.x - h.x, f.z - h.z) < 14);
    if (!h.dead && awake && !this.L.length && this.on === 0 && (this.wait -= dt) <= 0) { this.grow(); this.wait = G.boss ? 13 : 20; }
    for (const p of [...this.L]) { p.t += dt; if (p.t < .6) continue; if (p.t > 14) { this.take(p); continue; } if (!h.dead && this.on === 0 && hyp(h.x - p.x, h.z - p.z) < .95 + h.r) { this.take(p); this.give(h, p.big); continue; } const f = G.foes.find((u) => !u.dead && !u.asleep && !u.F?.boss && !this.others.has(u) && hyp(u.x - p.x, u.z - p.z) < .8 + u.r); if (f) { this.take(p); this.give(f, p.big); } }
    // he himself
    if (this.on) { this.left -= dt; if (this.left <= 0 || h.dead) { this.on = 0; this.play('run', h.x, h.z, .6); burst(G, this.X, h.x, .8, h.z, 10, { v: 2 }); this.say(1, CSS, 1); } }
    this.k += ((this.on > 0 ? 1.6 : this.on < 0 ? .56 : 1) - this.k) * Math.min(1, dt * 7); if (Math.abs(this.k - 1) > .01) h.scale = this.k;
    if (this.on > 0 && !h.dead && (this.step -= dt) <= 0 && hyp(h.vx || 0, h.vz || 0) > .6) { this.step = .36; let n = 0; for (const f of G.foes.slice()) { if (f.dead || f.asleep || f.F?.boss || hyp(f.x - h.x, f.z - h.z) > 1.5 + f.r) continue; const d = hyp(f.x - h.x, f.z - h.z) || 1; this.bite(f, .55, (f.x - h.x) / d, (f.z - h.z) / d, { knock: 3 }); n++; } if (n) G.stage.quake(.12, h.x, h.z); this.mark({ type: M.crack, x: h.x, z: h.z, r: .8, c: [.16, .03, .04], a: .5, life: 1.6, add: 0 }); }
    for (const [f, q] of this.others) { if (f.dead) { this.others.delete(f); continue; } q.left -= dt; const to = q.left > 0 ? q.to : q.k; f.scale += (to - f.scale) * Math.min(1, dt * 6); f.r = q.left > 0 ? q.R : q.r; if (q.left < -1) { f.scale = q.k; f.r = q.r; this.others.delete(f); } }
  }
  /** Auto-play fetches one when there is somebody to use it on. */
  want(h) { if (this.on || !this.L.length || h.hp < h.hpMax * .5) return null; let b = 7.5, s = null; for (const p of this.L) { if (p.t < .6 || this.G.foes.some((f) => !f.dead && !f.asleep && hyp(f.x - p.x, f.z - p.z) < 2.6)) continue; const d = hyp(p.x - h.x, p.z - h.z); if (d < b) { b = d; s = p; } } return s; }
  clear() { super.clear(); if (this.G.hero) this.G.hero.scale = 1; }
};
export const Size = rule({ size: { kind: 'size', of: 'teeth', foes: 1.1, says: ['Something is cutting through', 'It has worn off'] } }, { own: { size }, says: ['She has bitten through the reins', 'They are all coming out'] });
