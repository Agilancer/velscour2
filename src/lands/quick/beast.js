// The rule of a hunt: what is hunted shows itself on the way to its lair. { kind: 'beast', of: 'mud', at: [.3, .55, .78], shows: ['sight', 'roar', 'charge'], says: [a line for each] }
//   at      shares of the way, one for each show: it happens as he comes into that clearing (every: seconds, instead: on a clock, wherever he is)
//   sight   it stands at the far edge and looks at him; then it turns and is gone between the trees, and one sees which way
//   roar    it is not to be seen: the ground shakes, the lesser ones stop where they are for a moment (stun: seconds)
//   charge  out from under the trees, straight over him and through, everybody in its lane is thrown. The lane lies on the floor for `tell` seconds, and auto-play steps out of it as out of any blow. {w, dmg}
//   body    whose body it is; left out: the guardian's own. gait: metres a second when it goes (sight), run: when it charges
import { T, M } from '../../render/fx.js';
import { FOES } from '../../data/foes.js';
import { fleck, burst, rnd, mul, TAU } from './matter.js';
const hyp = Math.hypot, DARK = [.010, .008, .012], EYE = Math.PI * 1.25;                                         // EYE: straight away from whoever looks at the picture
export const beast = (Part, Clock) => class extends Clock {
  begin() { super.begin(); const { o, G } = this, R = G.A.path || G.A.rooms; this.shows = o.shows || ['sight', 'roar', 'charge']; this.n = 0; this.name = o.body || G.place?.guardian; if (!o.every) { this.spots = (o.at || [.3, .55, .78]).map((k) => R[Math.max(1, Math.min(R.length - 2, Math.round(k * (R.length - 1))))]); this.wait = 1e9; } }
  say(i, css, s) { if (i === 0) { const L = [].concat(this.o.says || []); if (L[this.what]) super.say(this.what, css, s); } }
  tick(dt) {
    const { G } = this, h = G.hero; if (this.state === 0 && G.boss && !this.o.every) return;                      // once it is there itself, it has shown itself
    if (this.state === 0 && this.spots) { const k = this.spots.findIndex((r) => r && Math.abs(r.cx - h.x) < r.w * 1.4 && Math.abs(r.cz - h.z) < r.h * 1.4); if (k >= 0) { this.spots[k] = null; this.n = k; this.wait = 0; } } super.tick(dt);
  }
  /** Where the open floor ends, looked for from him in the direction a. */
  edge(a, most) { const { G } = this, h = G.hero; let d = 1; while (d < most && G.nav.ok(h.x + Math.sin(a) * d, h.z + Math.cos(a) * d)) d += .5; return d; }
  shelter() {
    const what = this.show = this.shows[this.n % this.shows.length]; this.what = this.n % this.shows.length; this.n++; const { G, o } = this, h = G.hero; if (what !== 'roar' && !(this.name && G.wardrobe.has(this.name))) { if (this.o.every) return false; this.show = 'roar'; }
    // away from the eye, so that one sees it: of nine directions the one with the most open floor
    let best = -1, a = EYE; for (let i = -4; i <= 4; i++) { const q = EYE + i * .26, d = this.edge(q, this.show === 'charge' ? 12 : 6.5) - Math.abs(i) * .35 + (this.show === 'charge' ? .6 * this.edge(q + Math.PI, 8) : 0) + rnd(0, .8); if (d > best) { best = d; a = q; } }
    this.a = a; if (this.show === 'charge') { this.tell = o.tell || 1.5; this.last = 1.7; } else if (this.show === 'sight') { this.tell = 1.7; this.last = 2.6; } else { this.tell = .8; this.last = 1.4; }
  }
  /** Whatever it has to show its teeth with. */
  shout() { const C = this.b?.b.rig?.clips || {}; return ['roar', 'taunt', 'phase', 'call', 'raise', 'cast'].find((k) => C[k]) || 'atk'; }
  size() { return FOES[this.name]?.scale || 1; }
  roar(x, z, v = 1) { const { G } = this, h = G.hero, F = FOES[this.name]; this.play('tell', x, z, v); G.audio?.voice?.(F?.voice || 'growl', 'roar', x - h.x, z - h.z, (F?.scale || 1.4) * v); }
  told() {
    const { G, X, o } = this, h = G.hero, s = Math.sin(this.a), c = Math.cos(this.a); this.hit = new Set();
    if (this.show === 'roar') { this.roar(h.x + s * 13, h.z + c * 13, 1.2); G.stage.quake(.55); return; }
    const d = Math.max(4.5, this.edge(this.a, this.show === 'charge' ? 12 : 6.5)) + .6; this.x = h.x + s * d; this.z = h.z + c * d; this.yaw = this.a + Math.PI; this.b = G.beast(this.name); this.b?.at(0, { x: this.x, y: 0, z: this.z, yaw: this.yaw, scale: this.size() });
    this.lit = this.lamp({ x: this.x - s, y: 2.4, z: this.z - c, c: mul(X.edge, .4), p: 26, r: 6, halo: 0, flick: 0 });
    if (this.show === 'sight') { this.b?.play(this.shout()); this.away = this.a + (Math.random() < .5 ? -1 : 1) * rnd(.7, 1.1); return; }
    this.roar(this.x, this.z, 1); this.b?.play(this.shout()); const l = this.l = (d + 9) / 2, w = this.w = o.w || 1.5, mx = h.x + s * (d - l), mz = h.z + c * (d - l), L = { x: this.x, z: this.z, yaw: this.a + Math.PI, l: l * 2, w }; G.fx.m.add({ ...L, y: .065, type: M.line, w: w * 1.15, c: DARK, a: 1.4, p: 1, life: this.tell + .1, add: 0 }); G.fx.m.add({ ...L, y: .07, type: M.line, c: X.edge, a: .85, p: 0, life: this.tell }); G.dangers.push({ x: mx, z: mz, r: l + .2, left: this.tell + .3, s: -s, c: -c, line: { l, w }, cone: null });
  }
  coming(dt, u) { if (this.b) { this.b.at(dt, { x: this.x, y: 0, z: this.z, yaw: this.yaw, scale: this.size() }); if (this.show === 'charge' && Math.random() < dt * 26) this.dust(1.2); } else if (Math.random() < dt * 6) this.G.stage.quake(.12 + .1 * u); }
  dust(k) { const { G, X } = this, x = this.x + rnd(-.8, .8), z = this.z + rnd(-.8, .8); fleck(G, X, x, rnd(.05, .5), z, rnd(-2, 2) * k, rnd(1, 3), rnd(-2, 2) * k, 1.4); }
  start() {
    const { G, o } = this, h = G.hero; if (this.show !== 'roar') return; for (const f of G.foes) if (!f.dead && !f.asleep && !f.F?.boss && hyp(f.x - h.x, f.z - h.z) < 13) G.afflict(f, 'stun', 0, o.stun ?? 1.1);
    for (let i = 0; i < 26; i++) { const a = rnd(0, TAU), d = rnd(3, 11); G.fx.p.one({ x: h.x + Math.sin(a) * d, y: rnd(3, 5.5), z: h.z + Math.cos(a) * d, vy: -rnd(.7, 1.3), vx: rnd(-.5, .5), vz: rnd(-.5, .5), s: rnd(.05, .11), s1: .04, c: mul(this.X.c, .8), a: .9, life: rnd(1.6, 3), t: T.leaf ?? T.dust ?? T.glow, spin: 3 }); }
  }
  during(dt, u) {
    const { G, o, b } = this; if (!b) { if (this.show === 'roar' && Math.random() < dt * 5) G.stage.quake(.18 * (1 - u)); return; }
    const charge = this.show === 'charge', v = charge ? (o.run || (this.l * 2 + 5) / this.last) : o.gait || 3.4, want = charge ? this.yaw : this.away; let y = want - this.yaw; y = Math.atan2(Math.sin(y), Math.cos(y)); this.yaw += y * Math.min(1, dt * 4); const s = Math.sin(this.yaw), c = Math.cos(this.yaw), k = charge ? 1 : Math.min(1, u * 3); this.x += s * v * k * dt; this.z += c * v * k * dt; b.at(dt, { x: this.x, y: 0, z: this.z, yaw: this.yaw, scale: this.size() }); if (this.lit) { this.lit.x = this.x; this.lit.z = this.z; }
    const gone = charge ? Math.max(0, (u - .82) / .18) : Math.max(0, (u - .7) / .3); b.b.u.uGone.value = gone; if (Math.random() < dt * (charge ? 60 : 12)) this.dust(charge ? 1.6 : .6);
    if (!charge) return; G.stage.quake(.16, this.x, this.z); this.all((q) => { const dx = q.x - this.x, dz = q.z - this.z, f = dx * s + dz * c, a = dx * c - dz * s; if (Math.abs(a) > this.w + q.r * .4 || f > 1.6 || f < -1.8 || this.hit.has(q)) return; this.hit.add(q); this.bite(q, o.dmg ?? 2.3, a * c + s * .4, -a * s + c * .4, { knock: 10 }); burst(G, this.X, q.x, .8, q.z, 12, { v: 4 }); });
  }
  stop() { if (this.b) { this.G.wardrobe.give(this.b.b); this.b.b.u.uGone.value = 0; this.b = null; } this.drop(this.lit); this.lit = null; if (!this.o.every) this.wait = 1e9; }
  clear() { if (this.b) this.stop(); super.clear(); }
};
