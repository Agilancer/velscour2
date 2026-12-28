// How a skill looks. The game (src/game/cast.js) decides what a skill DOES by its kind; what it LOOKS like is its own, and nobody else's: one entry in its
// class's book (src/skills/<class>.js), a `look`. No two looks may share a gesture, a set of shapes, a sign on the ground or a sound: tools/tests/unique.mjs fails if they do.
//
//   look = { pal, clip, lead, trail, snd: {wind, cast, land, hit}, ...moments }
//     pal     two or more colours: P(bright css, strength, deep css) or a list of them; s.a s.b are the first pair, s.p[1] the next ...
//     clip    its gesture, K(seconds, [[t, event]], keys) in the channels of anim/rig.js. The event 'hit' | 'cast' | 'throw' | 'jump' is when it happens.
//     lead    seconds from the gesture to the blow (things falling, rising, closing): mark() fills them
//     trail   colour behind the weapon while it moves, or false
//   moments, all optional, all called with the Show `s` first:
//     wind(s)                     the gesture begins                       cast(s, x, z)            it is let go
//     blow(s, b)                  a weapon's stroke: b {x z yaw r arc i n side}
//     hit(s, u, h)                a body is struck: h {x y z dx dz k dot}    mark(s, x, z, r, lead, i)   the ground before it lands
//     land(s, x, z, r, i)         it lands / bursts / erupts               shot(s, q)               a missile starts: q {x y z vx vy vz a t n i}; give it a body with s.fly, s.tail; q.tick(dt)
//     move(s, q, dt)              bends its flight                         die(s, q)                the missile ends without bursting
//     field(s, f) -> tick(dt, t)  a patch of ground: f {x z r dur follow}  mote(s, p, i, n)         something that circles: p {x y z a}
//     beam(s, b) -> tick(dt, t)   b {from [x y z], to [x y z], l, cone}    link(s, a, b, i)         a chain's leap between two points
//     step(s, x, z, w, i, a, j)   a crack runs on                          run(s, dt, t)            charging; up(s), over(s, dt, t) leaping
//     leave(s, x, z) arrive(s, x, z)   stepping through                    rise(s, x, z, i)         somebody is called
//     bless(s, dur) -> tick(dt, t)     a blessing worn; everything made with life 0 goes when it ends
//     hex(s, x, z, r) hexed(s, u)      a curse                             set(s, x, z, r)          a trap lies; made with life 0
//     spin(s, r, dur) -> tick(dt, t)   whirling                            funnel(s, o, dur) -> tick(dt, t)   a wind that walks: o {x z a}
import * as THREE from 'three';
import { T, M, B } from '../render/fx.js';
import { SPLAT } from '../render/gore.js';
import { loud, calm } from './noise.js';
export { T, M, B };
export const TAU = Math.PI * 2, rnd = (a, b) => a + (b - a) * Math.random(), pick = (l) => l[(Math.random() * l.length) | 0], mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k], clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, ease = (t) => 1 - (1 - t) ** 3;
const lin = (v) => (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
/** A css colour as linear light, k times as strong (above 1 it blooms). */
export const col = (css, k = 1) => [1, 3, 5].map((i) => lin(parseInt(css.slice(i, i + 2), 16) / 255) * k);
/** A pair: the bright one and the deep one. */
export const P = (c, k, d, kd = 1) => ({ c: col(c, k), d: col(d, kd), css: c });
export const K = (dur, ev, keys, o = {}) => ({ dur, ev, keys, out: .18, ...o });

/** One use of a skill: everything it puts into the world goes through here. x z are where it is aimed. */
export class Show {
  constructor(G, c, k, look, L = 1) { this.G = G; this.c = c; this.k = k; this.m = look; this.L = L; this.p = Array.isArray(look?.pal) ? look.pal : look?.pal ? [look.pal] : [{ c: [1, 1, 1], d: [.2, .2, .2] }]; this.a = this.p[0].c; this.b = this.p[0].d; this.own = []; this.t0 = G.t; }
  col(i) { const q = this.p[i % this.p.length]; return { c: q.c, d: q.d }; }
  keep(sys, k) { if (k && !k.life) this.own.push([sys, k]); return k; }
  /** Everything of this show that has no end of its own ends now. */
  end(out = .35) { for (const [s, k] of this.own) s.remove(k, out); this.own.length = 0; this.over = true; }
  after(t, f) { this.G.after(t, f); } during(t, f, d) { this.G.during(t, f, d); } every(t, n, f, d) { this.G.every(t, n, f, d); }
  /** A clock that goes with the game and not with the picture. A great stroke holds time back, but forms count real seconds: whatever has to be ready at the blow reads this one. t seconds, over once `sec` have passed; it goes on for `more`. */
  clock(sec, more = 0) { const C = { t: 0, over: false }; this.during(sec + more, (dt, t) => { C.t = t; C.over = t >= sec; }, () => { C.t = sec + more; C.over = true; }); return C; }
  /** What threatens stays in sight: for `sec` seconds every passing floor mark within r (a foe's warning) is drawn at height y, on top of whatever this look has spread over the floor. */
  keepSeen(x, z, r, y, sec) { this.during(sec, () => { for (const m of this.G.fx.m.all || []) if (m.life && m.y < y && Math.hypot(m.x - x, m.z - z) < r + (m.r || m.l || 0)) m.y = y; }); }

  // ---- parts. o.p picks another pair of the palette.
  /** A solid: see render/shapes.js and render/forms.js for its names, matters and manners. */
  form(shape, x, y, z, s = 1, o = {}) { return this.keep(this.G.fx.f, this.G.fx.f.add({ shape, x, y, z, s, ...this.col(o.p || 0), ...o })); }
  /** A whole model with its own paint (it must be in the book's `models`): life seconds, then it burns away. Move it with tick(k, dt, t); k has x y z s pitch yaw roll. */
  statue(name, x, y, z, s, life, tick, o = {}) {
    const G = this.G, m = G.prop(name), k = { x, y, z, s, pitch: 0, yaw: 0, roll: 0, ...o }; if (!m) return k; const u = m.material.userData.u; u.uTint.value.setRGB(0, 0, 0); u.uGone.value = 0; u.uEdge.value.setRGB(...this.a); (G.loose ||= new Set()).add(m); m.rotation.order = 'YXZ';
    const put = () => { m.position.set(k.x, k.y, k.z); m.rotation.set(k.pitch, k.yaw, k.roll); m.scale.setScalar(k.s); }; put(); G.during(life, (dt, t) => { tick?.(k, dt, t); put(); u.uGone.value = clamp((t - life + (k.out ?? .9)) / (k.out ?? .9)); }, () => { G.loose.delete(m); G.unprop(name, m); }); return k;
  }
  /** The path of a blade; stands round the caster unless told otherwise. */
  arc(mat, o = {}) { const c = this.c; return this.G.fx.a.add({ x: c.x, y: 1, z: c.z, yaw: c.yaw, mat, ...this.col(o.p || 0), ...o }); }
  /** A sign on the ground. */
  sigil(x, z, r, o = {}) { return calm(this, this.keep(this.G.fx.s, this.G.fx.s.add({ x, z, r, ...this.col(o.p || 0), ...o }))); }
  /** A ribbon along at(u, t) -> [x, y, z]. */
  strand(mat, w, at, o = {}) { return this.keep(this.G.fx.r, this.G.fx.r.add({ mat, w, at, ...this.col(o.p || 0), ...o })); }
  /** Sprites: n of tile t (a number or list) from a point. Glowing in the bright colour unless o says otherwise. */
  bits(t, x, y, z, n, o = {}) { this.G.fx.p.burst(x, y, z, { n, t, c: this.p[(o.p || 0) % this.p.length].c, s: [.05, .12], life: [.4, .9], v: [.5, 2], ...o }); }
  one(t, x, y, z, o = {}) { this.G.fx.p.one({ x, y, z, t, c: this.p[(o.p || 0) % this.p.length].c, s: .1, life: .4, weak: true, ...o }); }
  /** Smoke or dust that covers and is lit. */
  dust(x, y, z, n, o = {}) { this.G.fx.p.burst(x, y, z, { n, t: [1, 2, 3], c: [.16, .14, .125], add: 0, lit: 1, a: [.25, .55], s: [.25, .5], s1: [.7, 1.2], v: [.4, 2.4], up: .5, d: 2.5, spin: 1, life: [.6, 1.4], ...o }); }
  /** Stone, bone or metal thrown up. */
  chips(x, y, z, n, o = {}) { this.G.fx.p.burst(x, y, z, { n, t: T.splinter, c: [.17, .15, .135], add: 0, lit: 1, up: 1.4, v: [2, 6], s: [.04, .10], g: 14, land: 3, spin: 9, life: [.7, 1.4], ...o }); }
  /** Blood. */
  gush(x, y, z, n, o = {}) { this.G.fx.p.burst(x, y, z, { n, t: [T.drop, T.drop, T.gob], c: [.38, .013, .011], add: 0, lit: 1, up: 1.2, v: [2, 6], s: [.03, .10], g: 12, land: 2, st: .14, life: 1.5, ...o }); }
  pool(x, z, s, a = .9) { const g = this.G.stage.gore; g.splat(x, z, s, s, undefined, SPLAT.pool + (Math.random() * 3 | 0), a); }
  beam(type, a, b, w, o = {}) { return this.G.fx.b.add({ type: B[type], a, b, w, c: this.p[(o.p || 0) % this.p.length].c, ...o }); }
  light(x, y, z, p = 20, r = 5, life = .3, o = {}) { const c = this.p[(o.p || 0) % this.p.length].c, m = Math.max(...c) || 1; this.G.stage.lights.flash(x, y, z, [c[0] / m, c[1] / m, c[2] / m], p, r, life); }
  /** A lamp that stays: move it, and it goes with the show or after `life`. */
  lamp(x, y, z, p = 12, r = 4, life = 0, o = {}) { const L = this.G.stage.lights, c = this.p[(o.p || 0) % this.p.length].c, m = Math.max(...c) || 1, l = L.add({ x, y, z, c: [c[0] / m, c[1] / m, c[2] / m], p, r, ...o }); if (life) this.G.after(life, () => L.remove(l)); else this.own.push([{ remove: () => L.remove(l) }, l]); return l; }
  wave(x, z, k = .5, r = .3, life = .45, y = .8) { this.G.stage.post.wave(x, y, z, k, r, life); }
  quake(k, x = this.c.x, z = this.c.z) { this.G.stage.quake(k, x, z); }
  /** What this skill says at one of its moments. Has it a recording (audio/library.js), that is heard; else a sound made of several: ['bell', volume, pitch, delay], ['~tone', v, from Hz, to Hz, seconds, wave, delay], ['~hiss', v, from, to, seconds, sharpness, delay]. */
  say(list, x = this.c.x, z = this.c.z, v = 1) { if (this.G.deed?.(this, list, x, z, v)) return; this.G.phrase(loud(list), x, z, v); }

  // ---- places
  hand(w = 'R') { const v = this.c.body.at('hand' + w, this['v' + w] ||= new THREE.Vector3()); return v; }
  /** The far end of the weapon. */
  tip(w = 'R') { const a = this._ta ||= new THREE.Vector3(), b = this._tb ||= new THREE.Vector3(); return this.c.body.blade?.(w, a, b) ? b : this.hand(w); }
  /** Ahead of the caster by d metres (and to the left by e). */
  ahead(d, e = 0) { const s = Math.sin(this.c.yaw), q = Math.cos(this.c.yaw); return [this.c.x + s * d + q * e, this.c.z + q * d - s * e]; }
  ring(n, f, a0 = 0) { for (let i = 0; i < n; i++) f(a0 + i / n * TAU, i, i / n); }
  spot(x, z, r) { const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * r; return [x + Math.cos(a) * d, z + Math.sin(a) * d]; }

  // ---- things that go along with something
  /** A solid that rides a missile (or anything with x y z). face: 'dir' points +Y along the flight, 'yaw' turns to it, 'flat' lies down and spins, else tumbles by spin. */
  fly(q, shape, s = 1, o = {}) { const { face = 'dir', rate = 14, up = 0, back = 0 } = o; return this.form(shape, q.x, q.y + up, q.z, s, { life: 0, in: .06, how: 'grow', ...o, tick: (k, u, dt, t) => { if (q.gone && !k.gone) this.G.fx.f.remove(k, o.linger ?? .10); if (k.gone) return; const v = Math.hypot(q.vx || 0, q.vz || 0) || 1; k.x = q.x - (q.vx || 0) / v * back; k.y = q.y + up; k.z = q.z - (q.vz || 0) / v * back; if (face === 'dir') { k.dir = [q.vx, q.vy || 0, q.vz]; k.roll = (o.roll || 0) + t * (o.twirl || 0); } else if (face === 'yaw') { k.yaw = Math.atan2(q.vx, q.vz) + (o.turn || 0); k.roll = Math.sin(t * 9) * (o.rock || 0); } else if (face === 'flat') { k.yaw = t * rate; k.pitch = o.lean ?? -Math.PI / 2; } else if (face === 'wheel') { k.yaw = Math.atan2(q.vx, q.vz); k.pitch = t * rate; } o.on?.(k, t, dt); } }); }
  /** A ribbon behind a missile. */
  tail(q, mat, w = .12, o = {}) { const n = o.n || 14, h = []; return this.strand(mat, o.shape || ((u) => w * (1 - u * .9)), (u) => { const p = h[Math.min(h.length - 1, Math.round(u * (n - 1)))] || [q.x, q.y, q.z]; return p; }, { life: 0, draw: 0, out: .22, ...o, before: null, tick: null, feed: h, src: q, max: n }); }
}
