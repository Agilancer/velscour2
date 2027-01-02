// A lord in a fight. He does not fit in the picture; what is in it is a hand, a knee, a face when he bows down. So whatever can be struck is a part of him (Part): it stands in the game's list of foes as any foe does, and
// every wound it takes is his. He himself stands in no list: he is G.boss, for the bar, the camera and the quiet, and he falls in a way of his own (fight.fall), never through G.kill, so that the guardian of the place is not told dead.
//
// What he does is a script (fights.js): a function* that says `yield seconds` and goes on when they are over. Every told blow lies on the floor first (round, lane, band, wedge), and lands only if the script that told it still runs.
import * as THREE from 'three';
import { Unit } from '../../game/unit.js';
import { M, T, B } from '../../render/fx.js';
import { SPLAT } from '../../render/gore.js';
import { foeLife, foeBite } from '../../data/scale.js';
import { teach } from '../../audio/audio.js';
const hyp = Math.hypot, rnd = (a, b) => a + (b - a) * Math.random(), clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), V = new THREE.Vector3(), W = new THREE.Vector3(), MARK = [2.6, .36, .16], COLD = [.5, 1.5, 1.6];
const none = () => {}, stub = (P) => ({ root: null, height: 2, st: {}, rig: null, u: { uBlood: { value: 0 }, uIce: { value: 0 }, uTint: P.u.uTint, uFlash: P.u.uFlash, uGone: P.u.uGone, uEdge: P.u.uEdge, uRimK: P.u.uRimK }, flash: (c, k) => P.flash(c, k), wound: none, update: none, at: (b, o) => P.at(b, o), blade: none, tint: none });

/** They all say the same two words, and mean them: a chest as large as a barn, thank (up) you (down), kindly. At the end the second word does not stop falling. w: their voice, s: how large. */
const thanks = (f, soft) => ({ R }) => (A, c, o, t, w, s) => { const k = 2.4 / Math.max(1.4, s), g = f * k * R(.97, 1.03), long = w === 'die' ? 2.6 : w === 'roar' ? 1.7 : .62; for (const [m, v] of [[1, .5], [1.5, .22], [2.01, .14]]) { A.throat(o, t, long * .8, g * m * .94, g * m * 1.12, [[430, 620, 5], [980, 1250, 6], [2400, 2300, 7]], { v: v * soft, breath: .35, at: .09 }); A.throat(o, t + long * .86, long * 1.5, g * m * 1.08, g * m * (w === 'die' ? .42 : .80), [[620, 330, 5], [1100, 720, 6], [2300, 2000, 7]], { v: v * soft, breath: .4, at: .12, rough: w === 'die' ? .2 : .02 }); } A.hiss(o, t, long * 2.2, 240, 110, .8, 'lowpass', .5, .2); };
teach(({ R }) => ({ lord: thanks(74, 1)({ R }), lady: thanks(132, .8)({ R }), sick: (A, c, o, t, w, s) => { thanks(66, .8)({ R })(A, c, o, t, w, s); A.hiss(o, t, .5, 700, 240, 3, 'bandpass', .5, .02); A.hiss(o, t + .7, .7, 420, 160, 4, 'bandpass', .6, .03); } }));
/** Something of him that can be struck: a knee, a hand, the head when it comes down. o: P whose body, r how wide, at() where it is, weak: how much more it feels (percent), up: only when it lies low. */
export class Part extends Unit {
  constructor(L, key, o) { super(L.G, { F: { ...L.F, do: [] }, name: L.name, kind: 'grateful', r: o.r, hpMax: L.hpMax, lvl: L.lvl, team: 1, blood: L.blood, asleep: false, part: key }); this.own = o; this.P = o.P || L.P; this.body = stub(this.P); this.broken = 1; this.weak9 = o.weak || 0; this.got = 0; this.L = L; this.shut = !!o.shut; this.place(); }
  get hp() { if (this.own?.life) return Math.max(1, this.left ??= this.own.life); return this.L ? Math.max(1, this.L.lifeOf(this)) : 1; }
  set hp(v) { if (this.own?.life) { if (this.over9) return; this.left = v; if (v <= 0) { this.over9 = true; this.own.end(this); } } else if (this.L) this.L.struck(this, this.L.lifeOf(this) - v); }
  place() { const p = this.own.at(V); this.x = p.x; this.z = p.z; this.high = p.y; this.body.height = clamp(p.y + .7, 1.4, 3.4); this.fixed = this.shut || this.over9 || (!this.own.low && p.y > 3.2) || (!this.own.life && !!this.L?.closed); this.amp = Math.max(this.weak9, this.hexes.amp || this.hexes.mark ? this.amp : 0); }
  think() { this.place(); this.ice = 0; this.stun = 0; } beat() {} last() {} wake() {} face() {} turn() {}
  /** Open for so many seconds, and how much more it feels. */
  open(sec, weak = 0) { this.shut = false; this.weak9 = weak; this.till = this.L.t + sec; } close() { this.shut = true; this.weak9 = this.own.weak || 0; this.till = 0; }
}

export class Lord extends Unit {
  constructor(H, D, bodies, lvl) {
    const G = H.G, hp = foeLife(D.hp, lvl, G.night, true); super(G, { F: { boss: true, heavy: true, name: D.name, title: D.title, glow: ['holy'], voice: D.voice, blood: D.blood, do: [], hush: true }, name: D.short, kind: 'grateful', r: 1, hpMax: hp, lvl, team: 1, blood: D.blood, dmg: foeBite(D.dmg, lvl, G.night, true), asleep: false });
    this.soundKind = 'great:' + H.id; this.hp = hp; this.H = H; this.D = D; this.bodies = bodies; this.P = bodies[0]; this.body = stub(this.P); this.parts = {}; this.phase = 0; this.t = 0; this.took = 0; this.seen = {}; this.token = 0; this.floorAt = [.70, .35]; this.scale = 1; this.mouth = { F: 1, name: D.short, x: 0, z: 0, scale: 1, body: { height: 10 }, huge: true }; this.waits = []; this.press = []; this.lights = []; this.told = [];
  }
  lifeOf() { return this.hp; }
  /** A part has been struck, or a wound closes. Between two thirds nobody is quicker than the tale: at seven tenths, and at a third and a bit, he stops until the place has changed. */
  struck(p, d) {
    if (this.over || this.closed) return; if (d <= 0) { this.hp = Math.min(this.hpMax, this.hp - d); return; } const low = this.phase < 2 ? this.hpMax * this.floorAt[this.phase] : 0, v = Math.max(low, this.hp - d), got = this.hp - v; this.hp = v; p.got += d / this.hpMax; this.took += d; this.F9 = got; this.onHit?.(p, d / this.hpMax);
    if (this.phase < 2 && v <= low + .5) this.wants = true; if (v <= 0) { this.hp = 1; this.fall(); }
  }
  part(key, o) { const p = this.parts[key] = new Part(this, key, o); this.G.foes.push(p); return p; }
  /** One part is gone for good. */
  lose(key) { const p = this.parts[key], F = this.G.foes, i = F.indexOf(p); if (!p) return; p.dead = true; if (i >= 0) F.splice(i, 1); if (this.G.hero.tgt === p) this.G.hero.tgt = null; delete this.parts[key]; }
  drop() { for (const B of this.bodies) B.rim?.([], 0); const F = this.G.foes; for (const k in this.parts) { const p = this.parts[k], i = F.indexOf(p); p.dead = true; if (i >= 0) F.splice(i, 1); if (this.G.hero.tgt === p) this.G.hero.tgt = null; } this.parts = {}; }
  // ------------------------------------------------------------------------------------------- time
  /** Runs a script; whatever ran before is over, and what it had told will not land. */
  run(gen) { this.co = gen; this.wait = 0; this.token++; for (const [k, d] of this.told) { this.G.fx.m.remove(k, .1); if (d) d.left = 0; } this.told = []; }
  /** What lies on the floor belongs to the script that told it. */
  mark(o) { const G = this.G, k = G.warn(o); G.audio?.field?.warning(this, o.life); this.told.push([k, G.dangers[G.dangers.length - 1]]); if (this.told.length > 40) this.told.splice(0, 12); return k; } drawn(o) { const k = this.G.fx.m.add(o); this.told.push([k]); return k; }
  tick(dt) {
    this.t += dt; if (this.co && (this.wait -= dt) <= 0) { const r = this.co.next(); if (r.done) this.co = null; else this.wait = r.value > 0 ? r.value : 1e-6; }
    for (const k in this.parts) { const p = this.parts[k]; if (p.till && this.t > p.till) p.close(); }
    const P = this.mouthOf || this.P, p = P.at('head', V); this.x = P.x; this.z = P.z; const own = Object.values(this.parts); for (const B of this.bodies) if (!B.gone) B.rim?.(own, dt); if (P.u.uBlood) P.u.uBlood.value = .42 * (1 - this.hp / this.hpMax); { const h = this.h, a = P.x - h.x, b = P.z - h.z, l = hyp(a, b) || 1; this.mouth.x = h.x - 3.4 + a / l * 1.6; this.mouth.z = h.z - 3.4 + b / l * 1.6; this.mouth.body.height = 4.6; } this.body.height = Math.min(4, p.y); this.shove(); for (const w of this.press) this.pressing(w);
  }
  /** Nobody stands inside him. */
  shove() { const G = this.G, h = G.hero; if (this.over === 2) return; for (const P of this.bodies) { if (P.gone) continue; const k = P.scale, s = Math.sin(P.yaw), c = Math.cos(P.yaw); for (const [f, r] of [[.02, .26], [-.38, .24], [-.78, .20]]) { const x = P.x + s * f * k, z = P.z + c * f * k; for (const u of G.friends || [h]) { const dx = u.x - x, dz = u.z - z, d = hyp(dx, dz) || .01, m = r * k + u.r; if (d < m && !u.dead) G.nav.move(u, dx / d * Math.min(.22, m - d), dz / d * Math.min(.22, m - d)); } } } }
  after(sec, fn) { const t = this.token; this.G.after(sec, () => { if (t === this.token && !this.H.gone && !this.over) fn(); }); }
  say(k) { const G = this.G, t = this.D.says[k]; if (!t || G.hud?.lord?.on) return; this.seen[k] = (this.seen[k] || 0) + 1; G.hud?.above?.(this.mouth, t); if (!G.audio?.field?.script(this, k, true)) G.audio?.voice?.(this.F.voice, 'wake', this.mouth.x - G.hero.x, this.mouth.z - G.hero.z, 2.4); }
  // ------------------------------------------------------------------------------------------- told on the floor
  round(x, z, r, life, o = {}) { if (o.hole) return this.band(x, z, o.hole, r, life); this.dark(M.pit, { x, z, r: r * 1.15 }, life); this.mark({ type: M.warn, x, z, r, y: .07, c: o.c || MARK, a: .85, life, fout: .05 }); return this; }
  lane(x, z, yaw, w, l, life, o = {}) { this.dark(M.line, { x, z, yaw, w: w * 1.1, l }, life); this.mark({ type: M.line, x, z, yaw, w, l, y: .07, c: o.c || MARK, a: .9, p: 0, life, fout: .05 }); this.drawn({ type: M.line, x, z, yaw, w: w * .16, l, y: .08, c: o.c || MARK, a: .6, life, fout: .05 }); return this; }
  band(x, z, h, r, life) { this.dark(M.pit, { x, z, r: r * 1.15 }, life); this.mark({ type: M.warn, x, z, r, hole: h, y: .07, c: MARK, a: .9, p: 0, life, fout: .05 }); this.drawn({ type: M.select, x, z, r: h * 1.14, y: .08, c: COLD, a: .9, life, fout: .1 }); this.drawn({ type: M.select, x, z, r: r * 1.14, grow: h / r, y: .085, c: MARK, a: .9, life, fout: .05 }); return this; }
  wedge(x, z, yaw, r, life) { const G = this.G, s = Math.sin(yaw), c = Math.cos(yaw); this.dark(M.pit, { x: x + s * r * .55, z: z + c * r * .55, r: r * .7 }, life); this.mark({ type: M.cone, x, z, yaw, r, y: .07, c: MARK, a: .85, life, fout: .05 }); return this; }
  dark(type, o, life) { this.drawn({ type, y: .055, c: [.03, .012, .012], a: type === M.line ? 1.4 : .9, p: type === M.line ? 1 : undefined, life: life + .06, fin: .12, fout: .12, add: 0, ...o }); }
  // ------------------------------------------------------------------------------------------- and done
  bite(u, k, dx, dz, o = {}) { const G = this.G; G.hurt(u, { c: this, cue: this.cue, el: o.el || 'phys', d: [this.dmg * k * .85, this.dmg * k * 1.15], crit: 0, critD: 50, m: o.m || {}, knock: o.dot ? 0 : o.knock ?? 6, dot: !!o.dot, quiet: !!o.dot }, dx || .01, dz); if (!u.dead && o.stun) G.afflict(u, 'stun', 100, o.stun); if (!u.dead && o.slow) G.afflict(u, 'slow', 40, o.slow); }
  hitRound(x, z, r, k = 1, o = {}) { this.G.circle(this, x, z, r, (u) => { if (o.hole && hyp(u.x - x, u.z - z) < o.hole - u.r * .5) return; this.bite(u, k, u.x - x, u.z - z, o); }); }
  hitLane(x, z, yaw, w, l, k = 1, o = {}) { const s = Math.sin(yaw) * l, c = Math.cos(yaw) * l; this.G.line(this, x - s, z - c, x + s, z + c, w, (u) => { const d = (u.x - x) * Math.cos(yaw) - (u.z - z) * Math.sin(yaw), g = d < 0 ? -1 : 1; this.bite(u, k, Math.cos(yaw) * g, -Math.sin(yaw) * g, o); }); }
  hitWedge(x, z, yaw, r, k = 1, o = {}) { this.G.arc(this, x, z, yaw, r, 84, (u) => this.bite(u, k, u.x - x, u.z - z, o)); }
  /** Earth goes up where something of his size comes down. */
  thud(x, z, r = 3, k = 1, c = [.15, .115, .085]) {
    const G = this.G; G.stage.quake(Math.min(1.1, .28 * r * k), x, z); G.sound('slam', x, z, Math.min(1, .4 + .15 * r), .62); G.fx.m.add({ type: M.crack, x, z, r: r * .95, c: [.10, .06, .04], a: .8, life: 7, fout: .4, add: 0, yaw: rnd(0, 6) }); G.fx.m.add({ type: M.ring, x, z, r: r * 1.5, c: [.6, .5, .38], a: .5, life: .5 }); G.fx.p.burst(x, .15, z, { n: 26 * k, flat: true, r: [r * .4, r], v: [.6, 2.4], vy: [.5, 1.8], s: [.5, 1.3], s1: 2.2, c, a: .55, life: [.7, 1.7], t: [1, 2, 3], add: 0, d: 2, lit: 1 }); G.fx.p.burst(x, .2, z, { n: 20 * k, up: 1.5, v: [2, 7], r: r * .5, s: [.06, .2], c: [.2, .16, .12], life: [.6, 1.3], t: T.splinter, add: 0, lit: 1, g: 13, land: 3, spin: 9 });
  }
  bloody(x, y, z, k = 1) { const G = this.G; G.vfx.gore(x, y, z, 0, .01, 1.4 * k); G.gibs.meat(x, y, z, Math.round(7 * k), 0, 0, 1.4); G.stage.gore.splat(x, z, 3.2 * k, 3.2 * k, undefined, SPLAT.pool + (Math.random() * 3 | 0), .95); }
  // ------------------------------------------------------------------------------------------- where the hero is
  get h() { return this.G.hero; }
  yawTo(p = this.h, P = this.P) { return Math.atan2(p.x - P.x, p.z - P.z); }
  /** Which side of him the hero is on, and how far his trunk has to turn to look there. */
  aside(p = this.h, P = this.P) { const a = Math.atan2(Math.sin(this.yawTo(p, P) - P.yaw), Math.cos(this.yawTo(p, P) - P.yaw)); return { a, deg: a * 180 / Math.PI, side: a > 0 ? 'L' : 'R' }; }
  /** The spot itself, or the nearest inside the field. */
  inside(x, z, m = 2.5) { const F = this.H.F, q = F.half - m; return { x: clamp(x, F.x - q, F.x + q), z: clamp(z, F.z - q, F.z + q) }; }
  ahead(sec = .5) { const h = this.h; return this.inside(h.x + h.vx * sec, h.z + h.vz * sec); }
  // ------------------------------------------------------------------------------------------- what a finger can press
  /** { x, z, label, on() }: a mark over it; the hero lays a hand on it when he stands there, or when a finger has sent him. */
  offer(o) { const G = this.G, w = { r: 1.7, ...o, H: null }; w.ring = G.fx.m.add({ type: M.select, x: w.x, z: w.z, r: 1.5, c: [1.6, 1.15, .45], a: .8, life: 0 }); this.press.push(w); return w; }
  pressing(w) { const h = this.h; if (w.done || h.dead || hyp(h.x - w.x, h.z - w.z) > w.r) return; w.done = true; this.G.fx.m.remove(w.ring); w.on(w); this.press = this.press.filter((q) => q !== w); }
  retract(w) { if (!w || w.done) return; w.done = true; this.G.fx.m.remove(w.ring); this.press = this.press.filter((q) => q !== w); }
  // ------------------------------------------------------------------------------------------- the end
  fall() { if (this.over) return; this.over = 1; this.token++; this.G.dangers = this.G.dangers.filter((d) => d.c9); this.drop(); for (const w of this.press.slice()) this.retract(w); this.run(this.H.falling(this)); }
  clear() { this.over = 2; this.token++; this.co = null; this.drop(); for (const w of this.press) this.G.fx.m.remove(w.ring, .01); this.press = []; for (const l of this.lights) this.G.stage.lights.remove(l); this.lights = []; for (const f of this.ends || []) f(); this.ends = []; }
  /** The eye goes to a spot for a while and comes back. keep: the hero stays in the picture all the same. */
  look(x, z, sec, keep) { this.gaze = { x, z, sec, keep, t: this.t }; }
  /** A hand (or whatever it is) glows white: this is the one that is meant. bone: of whose body P. */
  hot(bone, sec, P = this.P) { const G = this.G, v = new THREE.Vector3(), l = this.light({ x: P.x, y: 5, z: P.z, c: [1, .95, .85], p: 60, r: 9, soft: .8, halo: 0 }); G.during(sec, () => { P.at(bone, v); l.x = v.x; l.y = v.y; l.z = v.z; for (let i = 0; i < 2; i++) G.fx.p.one({ x: v.x + rnd(-.5, .5), y: v.y + rnd(-.5, .5), z: v.z + rnd(-.5, .5), vy: .6, s: rnd(.9, 1.7), s1: .3, c: [2.6, 2.4, 2.0], a: .5, life: .28, t: T.glow }); }, () => { G.stage.lights.remove(l); this.lights = this.lights.filter((q) => q !== l); }); }
  /** Something to be tidied up when all is over. */
  end(fn) { (this.ends ||= []).push(fn); return fn; }
  light(o) { const l = this.G.stage.lights.add(o); this.lights.push(l); return l; }
}
export { M, T, B, SPLAT, rnd, clamp, hyp };
