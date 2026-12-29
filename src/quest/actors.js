// Whoever stands by the road and wants something, and the things that lie there for a reason. They are nobody's enemy: no blow finds them, and whoever follows the hero is beside them again before anybody has missed them.
import { DEF, POSES } from '../live/folk.js';
import { AVERIL_TALKS } from '../anim/averil.js';
import { need, setsOf } from '../anim/motion.js';
import { T, M } from '../render/fx.js';

const hyp = Math.hypot, rnd = (a, b) => a + (b - a) * Math.random(), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)); let N = 0;
export class Actor {
  constructor(Q, id, who, at, o = {}) { this.Q = Q; this.G = Q.G; this.id = id; this.who = who; this.name = who.name; this.job = who.job; this.x = at.x; this.z = at.z; this.yaw = this.hy = at.yaw ?? 0; this.vx = this.vz = 0; this.n = N++; this.act = [].concat(o.act || who.act || ['stand', 'talk']); this.i = 0; this.wait = rnd(5, 11); this.gone = false; this.greet = rnd(2, 5); this.say = who.say || []; }
  async dress() {
    const W = this.G.wardrobe, model = this.who.model || 'folk_hale', def = model === 'folk_averil' ? AVERIL_TALKS(DEF(this.n, undefined, model)) : DEF(this.n, undefined, model); await Promise.all([W.fetch([model]), need(setsOf(def))]); if (this.gone || !W.has(model)) return this; const b = this.body = W.take(model, def, { lod: this.G.stage.Q.name === 'high' ? 0 : 1 }), s = b.st; s.x = this.x; s.z = this.z; s.y = 0; s.yaw = this.yaw; s.scale = this.who.size || 1; s.vx = s.vz = 0; s.still = false; s.look = null; b.u.uRimK.value = 1.6; if (this.who.tint) b.u.uTint.value.setRGB(...this.who.tint); this.turnTo(this.act[0]); return this;
  }
  /** What the hands do. */
  turnTo(act) { const R = this.body?.rig; this.now = act; if (!R) return; const c = POSES[act] ? act : null; if (!c || act === 'stand') return R.stop(.4); if (!R.playing(c)) R.play(c, { fade: .35, speed: rnd(.92, 1.06), at: Math.random() * (R.clips[c]?.dur || 1) }); }
  /** Is not to be seen for a while: somebody else is wearing them (steps.js: duel). */
  hide(on = true) { this.hidden = on; if (this.body) this.body.root.visible = !on; }
  /** Goes after the hero from now on, or stays where they are. */
  follow(on = true) { this.with = on; if (!on) this.ahead = false; this.turnTo('stand'); this.hx = this.hz = null; }
  update(dt) {
    const b = this.body, G = this.G, h = G.hero; if (!b || this.hidden) { if (b) b.root.visible = false; return; } const s = b.st, fx = this.with && this.ahead ? Math.sin(h.yaw) * (+this.ahead === 1 ? 4.5 : this.ahead) : 0, fz = this.with && this.ahead ? Math.cos(h.yaw) * (+this.ahead === 1 ? 4.5 : this.ahead) : 0, dx = h.x + fx - this.x, dz = h.z + fz - this.z, d = hyp(dx, dz) || .01; let vx = 0, vz = 0, face = null; this.greet -= dt;
    const pair = this.Q.talk?.eaves, other = pair?.a === this ? pair.b : pair?.b === this ? pair.a : null;
    const toward = other && Math.atan2(other.x - this.x, other.z - this.z);
    if (this.with) {
      if (d > 15) { const p = G.nav.free(h.x - Math.sin(h.yaw) * 5, h.z - Math.cos(h.yaw) * 5, 4) || h; this.x = p.x; this.z = p.z; } else if (d > (this.ahead ? .35 : this.going ? 1.9 : 2.8)) { this.going = true; const o = this.o ||= { x: 0, z: 0 }; if (G.nav.clear(this.x, this.z, h.x, h.z) || !G.field) { o.x = dx / d; o.z = dz / d; } else G.nav.down(G.field, this.x, this.z, o); const v = Math.min(h.speed * 1.08, this.ahead ? d * 3 : 1.2 + (d - 1.5) * 1.6); vx = o.x * v; vz = o.z * v; } else { this.going = false; face = Math.atan2(dx, dz); }
    } else if (this.goes) { const q = this.goes, ex = q.x - this.x, ez = q.z - this.z, l = hyp(ex, ez); if (l < .3) this.goes = null; else { const o = this.o ||= { x: 0, z: 0 }; if (G.nav.clear(this.x, this.z, q.x, q.z)) { o.x = ex / l; o.z = ez / l; } else { q.f ||= G.nav.field(q.x, q.z); G.nav.down(q.f, this.x, this.z, o); } const v = Math.min(1.7, .4 + l); vx = o.x * v; vz = o.z * v; if (this.now !== 'stand') this.turnTo('stand'); }
    } else if (d < 1.0 && !this.set) { vx = -dx / d * 1.6 + dz / d * .5; vz = -dz / d * 1.6 - dx / d * .5; } else { face = other ? toward : this.Q.talk?.cast?.has(this.id) && d < 9 ? Math.atan2(dx, dz) : this.faces ? Math.atan2(this.faces.x - this.x, this.faces.z - this.z) : this.hy; if (!this.held && (this.wait -= dt) < 0 && this.act.length) { this.i = (this.i + 1) % this.act.length; this.wait = rnd(7, 15); this.turnTo(this.act[this.i]); } }
    const e = 1 - Math.exp(-8 * dt); this.vx += (vx - this.vx) * e; this.vz += (vz - this.vz) * e; const sp = hyp(this.vx, this.vz); if (sp > .04) G.nav.move(this, this.vx * dt, this.vz * dt); if (sp > .4) face = Math.atan2(this.vx, this.vz); if (face !== null) this.yaw += wrap(face - this.yaw) * (1 - Math.exp(-6 * dt)); s.look = other ? toward : d < 6.5 && !h.dead && !/kneel|pray2/.test(this.now || '') ? Math.atan2(dx, dz) : null; s.x = this.x; s.z = this.z; s.yaw = this.yaw; s.vx = this.vx; s.vz = this.vz; b.update(dt);
  }
  clear() { this.gone = true; const b = this.body; if (b) { b.u.uTint.value.setRGB(0, 0, 0); b.root.visible = true; this.G.wardrobe.give(b); this.body = null; } }
}

/** What it sounds like, and what is left of it, when a hand is laid on it. */
const HAND = { take: ['goods', 0], light: ['chime', 1], open: ['chest', 1], read: ['step', 1], dig: ['dig', 1], break: ['crate', 0], ring: ['bell', 1], lay: ['goods', 1], turn: ['stone', 1], cut: ['slash', 0], wash: ['water', 1], close: ['gate', 1], touch: ['step', 1] };
export class Thing {
  constructor(Q, model, at, o = {}) { this.Q = Q; this.G = Q.G; this.m = model; this.x = at.x; this.z = at.z; this.yaw = o.yaw ?? at.yaw ?? rnd(-.5, .9); this.as = o.as || 'take'; this.s = o.s || (/^l_/.test(model) ? 1.7 : /^t_(altar|organ|arch|column|wall)|^v_/.test(model) ? .8 : 1); this.y = o.y || 0; this.or = o.or; this.done = false; this.gone = false; this.small = /^l_/.test(model); }
  async lay() { const W = this.G.wardrobe; if (this.or && !W.has(this.m)) try { await W.fetch([this.m]); } catch { this.m = this.or; } if (this.m !== 'none') await W.fetch([this.m]); if (this.gone) return this; const o = this.mesh = this.m === 'none' ? null : this.G.prop(this.m); if (this.m === 'none') this.ring = this.G.fx.m.add({ type: M.select, x: this.x, z: this.z, r: 1.1, c: [1.5, 1.05, .45], a: .55, life: 0 }); if (!o) return this; o.visible = true; o.receiveShadow = true; o.rotation.set(0, this.yaw, 0); o.scale.setScalar(this.s); o.position.set(this.x, this.y + (this.small ? .12 : 0), this.z); if (!this.quiet) this.ring = this.G.fx.m.add({ type: M.select, x: this.x, z: this.z, r: this.small ? .8 : 1.25, c: [1.5, 1.05, .45], a: .55, life: 0 }); return this; }
  /** A hand is laid on it. */
  touch() {
    if (this.done) return; this.done = true; const G = this.G, [snd, stays] = HAND[this.as] || HAND.take, { x, z } = this; const bell = this.as === 'light' && /bell/.test(this.m); G.sound(bell ? 'bell' : snd, x, z, .9); G.fx.p.burst(x, .7, z, { n: 12, up: 1, v: [.4, 1.8], r: .3, s: [.03, .09], c: [1.6, 1.1, .5], life: [.5, 1.1], t: T.mote }); if (this.as === 'light' && !bell) { this.lamp = G.stage.lights.add({ x, z, y: 1.5, c: [1, .62, .26], p: 26, r: 8, flick: .25, halo: .8 }); this.burn = 0; } if (this.as === 'dig') G.fx.p.burst(x, .1, z, { n: 14, up: 2, v: [.5, 2], r: .4, s: [.15, .4], s1: .7, c: [.16, .12, .09], a: .5, life: [.5, 1.2], t: [1, 2, 3], add: 0, g: 4 }); if (this.ring) { G.fx.m.remove(this.ring); this.ring = null; } if (!stays) this.off();
  }
  off() { if (this.mesh) { this.mesh.removeFromParent(); this.G.unprop(this.m, this.mesh); this.mesh = null; } }
  update(dt) { if (this.small && this.mesh && !this.held) { this.t = (this.t || 0) + dt; this.mesh.rotation.y += dt * .8; this.mesh.position.y = this.y + .28 + Math.sin(this.t * 2) * .05; } if (this.lamp && (this.burn -= dt) < 0) { this.burn = .07; this.G.fx.p.one({ x: this.x + rnd(-.08, .08), y: 1.15, z: this.z + rnd(-.08, .08), vy: rnd(.5, 1.1), s: rnd(.12, .22), s1: .02, c: [2.6, 1.1, .3], a: .8, life: rnd(.3, .6), t: T.flame }); } }
  clear() { this.gone = true; this.off(); if (this.ring) this.G.fx.m.remove(this.ring, .01); if (this.lamp) this.G.stage.lights.remove(this.lamp); this.lamp = this.ring = null; }
}
