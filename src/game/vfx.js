// The vocabulary of spells: every skill of every class is said with these. Each takes the element (data/elements.js) and a size, and does light, ground,
// air, sound and shake together, so that a thing looks as heavy as it is.
import * as THREE from 'three';
import { EL } from '../data/elements.js';
import { WORLD } from '../render/surface.js';
import { T, M, B } from '../render/fx.js';
import { SPLAT } from '../render/gore.js';

const rnd = (a, b) => a + (b - a) * Math.random(), TAU = Math.PI * 2, mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
export class Vfx {
  constructor(G) { this.G = G; this.fields = []; }
  get p() { return this.G.fx.p; } get m() { return this.G.fx.m; } get b() { return this.G.fx.b; } get L() { return this.G.stage.lights; }
  light(x, y, z, el, p, r, life) { return this.L.flash(x, y, z, EL[el].l, p, r, life); }

  /** Something lands on a body. dx dz: where it was going. */
  impact(x, y, z, el, dx = 0, dz = 0, k = 1) {
    const e = EL[el]; this.p.burst(x, y, z, { n: 7 * k, dir: [dx * .8, .5, dz * .8], cone: .9, v: [2, 7], s: [.02, .05], c: e.c, life: [.15, .4], t: el === 'phys' ? T.spark : T.ember, g: 9, d: 2, st: .10, land: 3 }); this.p.one({ x, y, z, s: .12 * k, s1: .55 * k, c: mul(e.c, .7), a: .8, life: .13, t: el === 'phys' ? T.sweep : T.flare, rot: Math.atan2(dx - dz, dx + dz) }); if (el !== 'phys') { this.p.burst(x, y, z, { n: 4 * k, v: [.4, 1.6], s: [.06, .14], s1: .02, c: mul(e.c, .8), life: [.25, .6], t: e.t, spin: 5, d: 3 }); this.light(x, y, z, el, 9 * k, 3.2, .14); }
  }
  /** Blood, the way the blow went. */
  bleed(x, y, z, dx, dz, k = 1) {
    const n = 9 * k; this.p.burst(x, y, z, { n, dir: [dx, .45, dz], cone: .55, v: [2, 7.5], s: [.025, .08], c: [.36, .012, .010], life: 1.3, t: T.drop, add: 0, g: 12, land: 2, st: .16, lit: 1 }); this.p.burst(x, y, z, { n: 2.2 * k, dir: [dx, .2, dz], cone: .4, v: [.6, 2], s: [.10, .2], s1: [.35, .6], c: [.16, .006, .006], a: [.35, .6], life: [.25, .5], t: T.smoke, add: 0, d: 4, spin: 3, lit: 1 }); if (Math.random() < .4 * k) { const l = rnd(.7, 1.6) * Math.min(1.6, .7 + k * .3); this.G.stage.gore.splat(x + dx * l * .7, z + dz * l * .7, l * .62, l, -Math.atan2(dx, dz), SPLAT.spray + (Math.random() * 3 | 0), rnd(.4, .8)); }
  }
  /** Whoever was torn open drips for a while, thick and fast at first, and leaves a trail (gpu/surface.js: `bleed`). */
  drip(units) {
    const now = WORLD.uTime.value, W = this.p.swarm, g = this.G.stage.gore; for (const u of units) { const c = u?.body?.cut; if (!c || u.dead || !(c.blood > .05)) continue; const age = now - c.t; if (age > 9) { u.body.cut = null; continue; } if (now < (c.next || 0)) continue; c.next = now + rnd(.07, .16) + age * .06;
      const p = u.body.at(c.bone, this.wet ||= new THREE.Vector3()), k = Math.min(1.5, c.blood) * (age < 1.2 ? 1.6 : 1), o = c.r * .5; if (W) W.emit({ x: p.x + rnd(-o, o), y: Math.max(.1, p.y - o), z: p.z + rnd(-o, o), kind: 0, n: age < 1.2 ? 6 : 2, r: .03, c: [.36, .012, .010], s: [.004, .010 * k], life: [1.6, 2.6], v: [.05, age < 1.2 ? .9 : .3], vy: [-.4, .2], g: 11, a: 1 });
      if (Math.random() < .5) g.splat(p.x + rnd(-.12, .12), p.z + rnd(-.12, .12), .10 * k, .10 * k, undefined, SPLAT.pool + (Math.random() * 3 | 0), .7); }
  }
  /** Bodies coming apart. */
  gore(x, y, z, dx, dz, k = 1) {
    const g = this.G.stage.gore; this.p.burst(x, y, z, { n: 42 * k, up: 1.2, v: [2, 8.5], s: [.03, .12], c: [.40, .014, .012], life: 1.7, t: [T.drop, T.drop, T.drop, T.gob], add: 0, g: 13, land: 2, st: .13, lit: 1, vx: dx * 2.4, vz: dz * 2.4 }); this.p.burst(x, y, z, { n: 9 * k, v: [.5, 2.6], s: [.2, .4], s1: [.7, 1.3], c: [.20, .008, .008], a: [.4, .75], life: [.35, .8], t: [1, 2, 3], add: 0, d: 3, spin: 2, lit: 1 });
    g.splat(x, z, 2.3 * k, 2.3 * k, undefined, SPLAT.pool + (Math.random() * 3 | 0), .95); g.splat(x + dx * .8, z + dz * .8, 2.6 * k, 2.9 * k, -Math.atan2(dx, dz), SPLAT.burst + (Math.random() * 3 | 0), .9); for (let i = 0; i < 3 * k; i++) { const a = Math.atan2(dx, dz) + rnd(-1.1, 1.1), l = rnd(1.4, 3.4); g.splat(x + Math.sin(a) * l * .8, z + Math.cos(a) * l * .8, l * .5, l, -a, SPLAT.spray + (Math.random() * 3 | 0), rnd(.6, 1)); }
  }
  /** An explosion of radius r metres. */
  boom(x, z, r, el, k = 1, y = .6) {
    const e = EL[el], big = Math.min(2, r / 2.2) * k; this.light(x, y + .6, z, el, 24 * big, r * 3, .34); this.m.add({ type: M.burst, x, z, r: r * 1.2, c: mul(e.c, .7), a: .6, life: .42 }); this.m.add({ type: M.ring, x, z, r: r * 1.35, c: mul(e.c, .8), life: .5 }); this.m.add({ type: M.crack, x, z, r: r * .95, c: mul(e.d, 1.3), a: .9, life: 3.2, add: .45 }); this.p.one({ x, y, z, s: r * .25, s1: r * .7, c: mul(e.c, .55), life: .12, t: T.flare });
    this.p.burst(x, y, z, { n: 16 * big, up: 1.3, v: [2, 5 + r * 2], s: [.03, .07], c: e.c, life: [.35, .9], t: T.ember, g: 9, st: .09, land: 3 });
    if (el === 'fire') { this.p.burst(x, y, z, { n: 16 * big, up: 1.1, v: [.8, r * 1.9], r: r * .3, s: [.24 * r, .42 * r], s1: .08, c: [3.6, 1.1, .16], a: [.6, .95], life: [.25, .6], t: [21, 22, 23, 24], d: 3, spin: 2 }); this.p.burst(x, y + .4, z, { n: 7 * big, up: 1, v: [.5, 2], s: [.3, .5], s1: [.9, 1.5], c: [.035, .03, .028], a: [.4, .7], life: [.8, 1.7], t: [1, 2, 3], add: 0, d: 1.6, vy: [.5, 1.2], spin: 1, lit: 1 }); }
    else if (el === 'phys') { this.p.burst(x, .2, z, { n: 14 * big, flat: true, r: [0, r * .6], h: [.05, .4], up: .5, v: [1, 4], s: [.25, .5], s1: [.7, 1.2], c: [.18, .16, .14], a: [.3, .55], life: [.5, 1.2], t: [1, 2, 3], add: 0, d: 3, spin: 1, lit: 1 }); this.p.burst(x, .3, z, { n: 12 * big, up: 1.4, v: [2, 6], s: [.04, .10], c: [.16, .14, .13], life: 1.2, t: T.splinter, add: 0, g: 14, land: 3, spin: 9, lit: 1 }); }
    else { this.p.burst(x, y, z, { n: 14 * big, up: 1, v: [.7, r * 2.2], r: r * .3, s: [.12, .3], s1: .03, c: e.c, a: [.5, .9], life: [.35, .95], t: e.t, d: 2.4, spin: 5, vy: [0, 1] }); this.p.burst(x, y, z, { n: 6 * big, up: .8, v: [.5, r], s: [.3, .6], s1: [.8, 1.3], c: mul(e.d, .8), a: [.25, .45], life: [.4, 1], t: [1, 2, 3], add: .6, d: 2.5, spin: 1.5 }); if (el === 'light') for (let i = 0; i < 4; i++) { const a = rnd(0, TAU); this.bolt([x, .3, z], [x + Math.cos(a) * r, .2, z + Math.sin(a) * r], el, .6); } if (el === 'blood') this.G.stage.gore.splat(x, z, r * 1.8, r * 1.8, undefined, SPLAT.burst + (Math.random() * 3 | 0), .95); }
    this.G.stage.quake(.22 * big, x, z); if (big > 1) this.G.stage.post.wave(x, .8, z, .35 * Math.min(1.6, big), .32 * big, .45); this.G.sound(e.snd === 'hit' ? 'slam' : e.snd + '_boom', x, z, .5 + .25 * big);
  }
  /** Rings outward. */
  nova(x, z, r, el, k = 1) { const e = EL[el]; this.light(x, 1, z, el, 20 * k, r * 2.4, .42); for (let i = 0; i < 2; i++) this.m.add({ type: M.ring, x, z, y: .05 + i * .5, r: r * (1.08 - i * .15), c: mul(e.c, .85 - i * .3), life: .5 + i * .12 }); this.m.add({ type: M.burst, x, z, r, c: mul(e.c, .7), a: .4, life: .36 }); const n = 26 * k; for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-.1, .1), v = r * 2.6; this.p.one({ x, y: .5, z, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: rnd(0, 1.2), s: rnd(.10, .24), s1: .04, c: e.c, a: .9, life: rnd(.35, .6), t: i % 3 ? e.t : T.ember, d: 3, spin: rnd(-5, 5), weak: true }); } if (e.dust === T.flame) this.p.burst(x, .4, z, { n: 16, flat: true, r: [.4, r * .5], v: [1, 3], up: .4, s: [.3, .6], s1: .1, c: [3.4, 1, .15], a: .7, life: [.3, .6], t: [21, 22, 23, 24], d: 2 }); this.G.stage.post.wave(x, .8, z, .4 * k, .16 * r, .5); this.G.stage.quake(.16 * k, x, z); this.G.sound(e.snd + '_cast', x, z, .8); }
  /** Here: where a finger sent the hero. A pale ring that closes. */
  here(x, z, r = .62) { this.m.add({ type: M.ring, x, z, y: .06, r, grow: .5, c: [.95, .85, .64], a: .8, life: .34, fout: .6 }); }
  /** Light out of heaven. */
  pillar(x, z, r, el, k = 1) { const e = EL[el]; this.b.add({ type: B.pillar, a: [x, -.1, z], b: [x, 11, z], w: r * .62, w2: r * .4, c: mul(e.c, .6), k: .7 * k, life: .55 }); this.b.add({ type: B.beam, a: [x, 0, z], b: [x, 12, z], w: r * .14, c: e.c, k: k * .8, life: .26 }); this.boom(x, z, r, el, k * .85); this.p.burst(x, .3, z, { n: 14 * k, flat: true, r: [0, r * .7], h: [0, 1.4], v: .2, vy: [1.5, 5], s: [.05, .13], c: e.c, life: [.5, 1.1], t: e.t, spin: 3, d: .8 }); }
  /** Lightning, a chain, a stream of blood: between two points. */
  bolt(a, b, el, k = 1, life = .22) { const e = EL[el]; this.b.add({ type: e.bolt === B.beam ? B.bolt : e.bolt, a, b, w: .26 * k, c: e.c, k: 1.1, life }); if (k > .7) { this.b.add({ type: B.thread, a, b, w: .12 * k, c: mul(e.c, .7), k: .7, life: life * 1.6 }); this.light((a[0] + b[0]) / 2, 1, (a[2] + b[2]) / 2, el, 14 * k, 5, .16); } }
  /** The arc of a blade in front of somebody. */
  slash(x, z, yaw, r, el, side = 1, k = 1, tilt = 0, y = 1) { const e = EL[el]; this.m.add({ type: M.slash, x: x + Math.sin(yaw) * r * .12, y, z: z + Math.cos(yaw) * r * .12, r: r * 1.06, yaw: yaw + (side > 0 ? 0 : 0), roll: side * .22 + tilt, tilt: .12, c: mul(el === 'phys' ? [1.5, 1.45, 1.4] : e.c, .9 * k), a: .95, life: .26, flip: side < 0 }); if (el !== 'phys') this.p.burst(x + Math.sin(yaw) * r * .6, y, z + Math.cos(yaw) * r * .6, { n: 7 * k, r: r * .4, v: [.5, 2.4], s: [.05, .14], s1: .02, c: e.c, life: [.25, .6], t: e.t, d: 2, spin: 4 }); }
  /** A thing falls from the sky: cb() when it lands. */
  meteor(x, z, r, el, delay, cb, name) {
    const e = EL[el], G = this.G, d = .55, sx = x + 3.5, sz = z - 6; this.m.add({ type: M.warn, x, z, r, c: mul(e.c, .55), a: .7, life: delay + d, fout: .1 }); const l = this.L.add({ x: sx, y: 14, z: sz, c: e.l, p: 0, r: 10 }); G.after(delay, () => G.during(d, (dt, t) => { const u = t / d, X = sx + (x - sx) * u, Y = 14 * (1 - u) + .3, Z = sz + (z - sz) * u; l.x = X; l.y = Y; l.z = Z; l.p = 40 * u; for (let i = 0; i < 3; i++) this.p.one({ x: X + rnd(-.2, .2), y: Y + rnd(-.2, .2), z: Z + rnd(-.2, .2), vy: 1, s: r * rnd(.24, .42), s1: .1, c: i ? e.c : mul(e.c, 1.5), a: .8, life: rnd(.2, .5), t: el === 'fire' ? 21 + (Math.random() * 4 | 0) : i ? T.glow : e.t, spin: 3 }); this.p.one({ x: X, y: Y + .3, z: Z, s: r * .3, s1: r * .7, c: el === 'fire' ? [.05, .035, .03] : mul(e.d, .4), a: .5, life: .8, t: 1 + (Math.random() * 3 | 0), add: el === 'fire' ? 0 : .6, spin: 1 }); }, () => { this.L.remove(l); cb(); }));
  }
  /** A lasting patch of something. follow: a unit to stay with. Returns it; end() it early if need be. */
  field(x, z, r, el, dur, { follow = null, type, soft = 1 } = {}) {
    const e = EL[el], mark = this.m.add({ type: type ?? e.mark, x, z, r, c: el === 'poison' || el === 'acid' || el === 'blood' ? mul(e.d, 1.4) : mul(e.c, (el === 'fire' ? .34 : .55) * soft), a: .95, life: dur, add: e.mark === M.pool ? .25 : 1, fin: .05, fout: .12 }), l = this.L.add({ x, y: 1, z, c: e.l, p: (el === 'fire' ? 9 : 13) * soft, r: r * 2.3, flick: el === 'fire' ? .5 : .15 }), f = { x, z, r, el, t: 0, dur, follow, mark, l, e: 0, end: () => { f.t = dur; } }; this.fields.push(f); return f;
  }
  update(dt) {
    for (let i = this.fields.length - 1; i >= 0; i--) { const f = this.fields[i]; f.t += dt; if (f.follow) { f.x = f.mark.x = f.follow.x; f.z = f.mark.z = f.follow.z; } f.l.x = f.x; f.l.z = f.z; if (f.t >= f.dur || f.follow?.dead) { this.L.remove(f.l); this.m.remove(f.mark, .3); this.fields.splice(i, 1); continue; } if (f.t > f.dur - .5) f.l.p *= .9; const e = EL[f.el]; f.e += dt * f.r * f.r * (f.el === 'fire' ? 4.4 : 2.2); while (f.e > 1) { f.e--; const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * f.r * .92, X = f.x + Math.cos(a) * d, Z = f.z + Math.sin(a) * d; if (f.el === 'fire') { const q = Math.random(), w = 1 - d / f.r * .6; if (q < .14) this.p.one({ x: X, y: .3, z: Z, vx: rnd(-.2, .2), vy: rnd(.7, 1.3), vz: rnd(-.2, .2), s: .14, s1: rnd(.4, .7), c: [.04, .034, .03], a: .34, add: 0, lit: 1, life: rnd(.8, 1.3), t: 1 + (Math.random() * 3 | 0), d: .4, spin: 1, weak: true }); else if (q < .34) this.p.one({ x: X, y: .1, z: Z, vx: rnd(-.4, .4), vy: rnd(1.2, 3), vz: rnd(-.4, .4), s: rnd(.02, .045), s1: .01, c: [3, 1.1, .25], life: rnd(.5, 1.1), t: T.ember, g: -.5, weak: true }); else this.p.one({ x: X, y: .16 * w, z: Z, vy: rnd(.7, 1.5) * w, s: rnd(.10, .24) * w + .04, s1: .03, c: q < .5 ? [2.2, .85, .2] : [1.25, .34, .05], a: .6, life: rnd(.3, .6), t: 21 + (Math.random() * 4 | 0), st: .05, spin: 0, rot: 0, add: .9, weak: true }); } else this.p.one({ x: X, y: rnd(.05, .3), z: Z, vy: rnd(.3, 1.5), s: rnd(.05, .14), s1: .02, c: e.c, a: .8, life: rnd(.5, 1.2), t: e.t, spin: rnd(-3, 3), rot: f.el === 'holy' ? 0 : undefined, weak: true }); } }
  }
  /** A person gathers power. */
  gather(x, y, z, el, k = 1) { const e = EL[el]; for (let i = 0; i < 9 * k; i++) { const a = rnd(0, TAU), d = rnd(.5, 1.2), h = rnd(-.5, .8); this.p.one({ x: x + Math.cos(a) * d, y: y + h, z: z + Math.sin(a) * d, vx: -Math.cos(a) * d * 3.6, vy: -h * 3.6, vz: -Math.sin(a) * d * 3.6, s: rnd(.03, .08), c: e.c, life: .27, t: T.ember, st: .08, weak: true }); } this.light(x, y, z, el, 12 * k, 4, .3); }
  heal(u) {
    const y = (u.y || 0) + .38, c = [.62, 1.85, .76];
    for (let i = 0; i < 3; i++) {
      const a = i * TAU / 3, x = Math.cos(a), z = Math.sin(a);
      this.p.one({ x: u.x + .48 * x, y, z: u.z + .48 * z, vx: -.35 * x, vy: 1.28 + .24 * i, vz: -.35 * z,
        s: .21, s1: .12, c, life: .8, t: T.cross, rot: 0 });
    }
    this.light(u.x, y + .62, u.z, 'poison', 10, 4, .5);
  }
}
