// The Lancer's book. The gate fell; what he fights with is what was left of it: arrow slits, bolts, a drawbridge, the lion off the door, the keys, the town no higher than his knee.
import { discharge } from './discharge.js';
// And the order he rode with, who are dead, and bright as noon: horses of bone, boots with nobody in them, a road of light and all of them riding home on it. See kit.js for the words.
import * as THREE from 'three';
import { P, K as G, T, TAU, rnd, pick, mul, lerp, ease, clamp } from './kit.js';
import { voiced } from './noise.js';
import { warbanner } from './warbanner.js';

export const models = ['light_lance', 'gate_lance'];
const white = P('#fff3d0', 1.7, '#8a6424'), noon = P('#ffd25a', 1.9, '#8a4806'), electrum = P('#e9e39a', 1.3, '#5c5418'), slate = P('#aebccd', .9, '#1a2029'), storm = P('#9cc8ff', 1.7, '#12305e'), ruin = P('#8f62ff', 1.3, '#12081f'), violet = P('#e09aff', 1.5, '#3c1258'), rust = P('#e8884a', 1.2, '#2c1409'), gore = P('#ff3424', 1.2, '#3a0604'), dawn = P('#ffa98c', 1.5, '#6c2416'), moss = P('#b7d982', 1.0, '#1f2b12'), azure = P('#6fb0e8', 1.1, '#0e2742'), rose = P('#ff8fae', 1.2, '#5a1226'), verdi = P('#86dcc0', 1.1, '#12382f'), tallow = P('#ffcf8a', 1.4, '#6a3a10');
const HALF = Math.PI / 2, CAM = Math.PI / 4, RX = Math.cos(CAM), RZ = -Math.sin(CAM), BX = -Math.sin(CAM), BZ = -Math.cos(CAM), IRON = [.19, .20, .23], STEEL = [.60, .62, .68], OAK = [.19, .115, .065], ASHLAR = [.31, .30, .275], SLATE = [.13, .145, .17], BRASS = [.64, .42, .15], GILT = [.70, .50, .17], BONE = [.62, .56, .43], LINEN = [.50, .46, .37], CRUST = [.42, .235, .09], SKIN = [.42, .28, .21], RED = [.40, .035, .028], BLUE = [.045, .085, .23];
const fwd = (s, y = s.c.yaw) => [Math.sin(y), Math.cos(y)], EU = new THREE.Euler(), QA = new THREE.Quaternion(), VA = new THREE.Vector3();
/** Turned to yaw, and laid along it: +Y of the shape points ahead, its -Z up. */
const along = (yaw, roll = 0, pitch = HALF) => new THREE.Quaternion().setFromEuler(EU.set(pitch, yaw, 0, 'YXZ')).multiply(QA.setFromEuler(EU.set(0, roll, 0, 'YXZ')));
/** Several shapes that are one thing: pose (or pose(t)) -> {x y z yaw pitch roll k}; a part has its place [left, up, ahead], its turn [pitch, yaw, roll], a size of its own (sz) and a dress; both may be functions of t. */
const rig = (s, parts, K, base, pose) => parts.map(([shape, o]) => { const Q = new THREE.Quaternion(); return s.form(shape, 0, -9, 0, K, { ...base, ...o, tick: (k, u, dt, t) => { const q = typeof pose === 'function' ? pose(t) : pose, Z = K * (q.k ?? 1), a = typeof o.at === 'function' ? o.at(t) : o.at, r = typeof o.rot === 'function' ? o.rot(t) : o.rot; Q.setFromEuler(EU.set(q.pitch || 0, q.yaw || 0, q.roll || 0, 'YXZ')); k.x = q.x; k.y = q.y; k.z = q.z; if (a) { VA.set(a[0] * Z, a[1] * Z, a[2] * Z).applyQuaternion(Q); k.x += VA.x; k.y += VA.y; k.z += VA.z; } if (r) Q.multiply(QA.setFromEuler(EU.set(r[0], r[1], r[2], 'YXZ'))); const z = o.sz ?? 1; k.s = Array.isArray(z) ? z.map((v) => v * Z) : Z * z; k.q = Q; o.on?.(k, t, dt, Z); } }); });
/** Something that sits on him: at a bone, [left, up, ahead] of it in his own frame, turned with him. */
const on = (s, shape, bone, [l, h, f], size, o = {}) => { const c = s.c, v = s.hand('R').clone(); return s.form(shape, c.x, -9, c.z, size, { life: 0, in: .2, out: .4, ...o, tick: (k, u, dt, t) => { const p = c.body.at(bone, v), S = Math.sin(c.yaw), C = Math.cos(c.yaw); k.x = p.x + S * f + C * l; k.y = p.y + h; k.z = p.z + C * f - S * l; k.yaw = c.yaw + (o.turn || 0); o.on?.(k, t, dt); } }); };
/** What goes along with a missile, or with one of the things that circle, goes when it goes: the first is a solid, the rest what hangs on it (solids, ribbons, a lamp). */
const tied = (s, q, f, ...L) => { if (!f) return f; const old = f.tick; let over = 0; f.tick = (k, u, dt, t) => { old?.(k, u, dt, t); if (over || !q.gone) return; over = 1; for (const o of [f, ...L.flat()]) if (o) o.p !== undefined && !o.shape && !o.at ? s.G.stage.lights.remove(o) : s.G.fx[o.shape ? 'f' : 'r'].remove(o, .16); }; return f; };
/** What a horse says when it is asked for too much. */
const NEIGH = (v, r = 1, d = 0) => [['~tone', .30 * v, 760 * r, 1420 * r, .10, 'sawtooth', d], ['~tone', .34 * v, 1420 * r, 980 * r, .14, 'sawtooth', d + .10], ['~tone', .30 * v, 1180 * r, 620 * r, .22, 'sawtooth', d + .23], ['~tone', .22 * v, 700 * r, 360 * r, .26, 'sawtooth', d + .44], ['~hiss', .4 * v, 2400 * r, 900 * r, .6, 1.4, d + .04]];
/** Noon with the dust still in it. */
const motes = (s, x, y, z, n, o = {}) => s.bits(T.glow, x, y, z, n, { c: mul(white.c, .55), v: [.05, .5], s: [.02, .05], life: [.7, 1.6], up: .3, d: 1, ...o });
const grit = (s, x, z, n, o = {}) => s.dust(x, .12, z, n, { flat: true, c: [.27, .25, .22], v: [.8, 3], s: [.2, .4], s1: [.6, 1.1], a: [.2, .45], ...o });
/** A thing that breaks and lies about. */
const shed = (s, shape, x, y, z, size, v, o = {}) => s.form(shape, x, y, z, size, { mat: 'stone', d: ASHLAR, c: [.04, .04, .04], v, g: 16, land: .07, spin: [rnd(-8, 8), rnd(-6, 6), rnd(-8, 8)], life: rnd(1.1, 1.7), in: 0, out: .4, bye: 'burn', ...o });
/** The horse he had: pose(t) -> {x y z yaw pitch k}, w how fast it runs. */
const steed = (s, K, base, pose, w = 15) => { const leg = (l, f, h, p) => ['boneleg', { at: [l, h, f], rot: (t) => [Math.sin(t * w + p) * .75 + .1, 0, 0], sz: [1.35, 1.05, 1.35] }]; rig(s, [['bonehorse', {}], leg(.09, .24, .64, 0), leg(-.09, .24, .64, .7), leg(.08, -.42, .66, 2.6), leg(-.08, -.42, .66, 3.3)], K, { mat: 'bone', d: BONE, c: mul(noon.c, .16), ...base }, pose); };

export default voiced({
  // ================================================================================================ Lances
  // a foot of wall comes and stands in front of him with an arrow slit in it, and the daylight goes out through the slit like something thrown
  'Lance Thrust': {
    pal: [white, slate], trail: false, snd: { cast: [['block', .5, .8], ['whoosh', .5, 1.6]], hit: [['hit', .5, 1.1], ['stone', .3, 1.6]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), D = .92, x = b.x + dx * D, z = b.z + dz * D, y = 1.12, L = Math.max(1.5, b.r - .4), K = .92;
      s.form('loophole', x, y - .56 * K, z, K, { mat: 'stone', d: ASHLAR, c: mul(white.c, .10), yaw: b.yaw, life: .50, in: .05, how: 'slam', out: .16, bye: 'burn' });
      s.form('slitlight', x + dx * .1, y, z + dz * .1, .9, { mat: 'aura', c: mul(white.c, 1.5), d: mul(noon.d, 1.2), q: along(b.yaw), life: .30, in: 0, out: .16, tick: (k, u, dt, t) => { const q = ease(clamp(t / .06)); k.s = [.86, L * (.15 + .85 * q), .86 * (1 - .5 * clamp((t - .12) / .18))]; } });
      s.form('loophole', x, y - .56 * K, z, K * 1.01, { mat: 'aura', c: mul(white.c, .22), d: [0, 0, 0], yaw: b.yaw, life: .16, in: .02, out: .10 });
      s.after(.03, () => { motes(s, x + dx * L * .5, y, z + dz * L * .5, 9, { dir: [dx, .1, dz], cone: .2, v: [.4, 2.2] }); s.chips(x, y, z, 5, { v: [1, 3], s: [.03, .07], c: [.31, .29, .26] }); s.light(x + dx * .8, y, z + dz * .8, 13, 3.4, .16); }); s.after(.34, () => { for (let i = 0; i < 3; i++) shed(s, 'slab', x + rnd(-.3, .3), y + rnd(-.4, .4), z + rnd(-.3, .3), [.17, .30, .20], [rnd(-1, 1) - dx, rnd(.5, 1.8), rnd(-1, 1) - dz]); grit(s, x, z, 3); });
    },
    hit(s, u, h) { s.gush(h.x, h.y + .15, h.z, 8, { dir: [h.dx, .25, h.dz], cone: .22, v: [3, 8] }); s.light(h.x, h.y, h.z, 7, 2, .10); },
  },
  // the horse he had. It is bones now, but it still knows the word
  'Lance Charge': {
    pal: [noon, tallow], trail: false, lead: .02, snd: { cast: [['wood', .9, .8], ['wood', .8, .95, .10], ['wood', .9, .75, .19], ['~hiss', .5, 900, 2400, .3, 1.5], ...NEIGH(.5, .8)], land: [['slam', .8, .8]], hit: [['hit', .9, .7], ['bone', .5, .8]] },
    leave(s, x, z) {
      const c = s.c, dur = .62, K = 1.72; let on = 1; s.after(.30, () => { on = 0; }); let px = c.x, pz = c.z, pv = 0;
      steed(s, K, { life: dur, in: .05, out: .24, how: 'fade', bye: 'burn' }, (t) => { const [dx, dz] = fwd(s); if (on) { px = c.x; pz = c.z; pv = 0; } else { pv += .016; px += dx * .055 * (1 - pv); pz += dz * .055 * (1 - pv); } const y = Math.abs(Math.sin(t * 7.5)) * .16; return { x: px + dx * .25, y, z: pz + dz * .25, yaw: c.yaw, pitch: Math.sin(t * 15) * .10 }; });
      const mane = (l, h, f, w, len) => s.strand('flame', (u) => w * (1 - u * .8), (u, t) => { const S = Math.sin(c.yaw), C = Math.cos(c.yaw), F = f - u * len, H = h - u * u * .3 + Math.sin(u * 7 - t * 20) * .10 * u; return [px + S * (F + .25) + C * l, H, pz + C * (F + .25) - S * l]; }, { life: dur, draw: .08, out: .2, c: mul(noon.c, .7), d: noon.d }); mane(0, 1.95, .85, .15, 1.0); mane(0, 1.25, -.85, .11, .9); grit(s, x, z, 8); s.gush(x, .2, z, 4);
    },
    run(s, dt, t) { const c = s.c, [dx, dz] = fwd(s); s.i = (s.i || 0) + dt; if (s.i > .055) { s.i = 0; s.j = -(s.j || 1); const x = c.x + dz * .2 * s.j, z = c.z - dx * .2 * s.j; s.sigil(x, z, .30, { rings: 1, n: 0, spokes: 3, life: 1.1, in: 0, out: .7, spin: 0, c: mul(noon.c, .55), d: noon.d }); s.bits(T.ember, x, .1, z, 4, { c: noon.c, v: [1, 4], up: 1.4, s: [.03, .06], g: 9, life: [.3, .6] }); s.chips(x, .08, z, 2, { v: [1, 4] }); grit(s, x, z, 1, { v: [.4, 1.4] }); } },
    arrive(s, x, z) { const [dx, dz] = fwd(s); s.wave(x + dx, z + dz, .7, .25, .35); s.light(x + dx, 1.1, z + dz, 18, 4, .18); s.quake(.35, x, z); s.bits(T.spark, x + dx * 1.2, 1.1, z + dz * 1.2, 14, { c: white.c, dir: [dx, .3, dz], cone: .5, v: [3, 9], s: [.02, .05], st: .12, life: [.2, .45] }); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 16, { dir: [h.dx, .7, h.dz], cone: .5, v: [3, 9] }); s.chips(h.x, .8, h.z, 4, { c: [.6, .55, .42] }); },
  },
  // the gate had a lock with four bolts. He shoots them home one after the other, and the keeper is on the far side of somebody
  'Lance Barrage': {
    pal: [violet, slate], trail: false, beat: .12, snd: { cast: [['anvil', .6, .7], ['block', .7, .6, .05]], again: [['anvil', .5, .8], ['block', .6, .7, .05]], hit: [['hit', .7, .8], ['squelch', .4, 1.1]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), o = [-.42, .34, -.12, .10][b.i % 4], y = [1.35, 1.12, .82, 1.5][b.i % 4], L = b.r, X = (f) => b.x + dx * f + dz * o, Z = (f) => b.z + dz * f - dx * o, T0 = .055, hold = .40 - b.i * .03, K = 1.15;
      s.form('lockplate', X(L * .92), y, Z(L * .92), .98, { mat: 'metal', d: BRASS, c: mul(violet.c, .22), yaw: b.yaw + Math.PI, life: hold + .22, in: .04, how: 'pop', out: .14, bye: 'burn' });
      s.form('lockbolt', X(0), y, Z(0), K, { mat: 'metal', d: STEEL, c: mul(violet.c, .55), q: along(b.yaw, b.i * HALF), life: hold + .16, in: .02, how: 'fade', out: .10, bye: 'burn', tick: (k, u, dt, t) => { const f = t < T0 ? lerp(.1, L * .92 - K * .88, ease(t / T0)) : t > hold ? lerp(L * .92 - K * .88, .3, clamp((t - hold) / .12) ** 2) : L * .92 - K * .88 + Math.sin((t - T0) * 90) * .02 * Math.exp(-(t - T0) * 14); k.x = X(f); k.z = Z(f); } });
      s.strand('light', .05, (u) => [X(lerp(.4, L * .85, u)), y + .02, Z(lerp(.4, L * .85, u))], { life: .16, draw: .03, out: .10, c: mul(violet.c, 1.1), d: violet.d });
      s.after(T0, () => { s.bits(T.spark, X(L * .92), y, Z(L * .92), 9, { c: violet.c, v: [2, 7], s: [.02, .05], st: .10, g: 8, life: [.2, .5] }); s.light(X(L * .9), y, Z(L * .9), 11, 2.8, .10); s.quake(.08); });
    },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 8, { dir: [h.dx, .3, h.dz], cone: .35, v: [3, 8] }); },
  },
  // a keyhole two men could stand in, and it is noon on the other side
  'Lance of Light': {
    pal: [noon, rust], trail: false, snd: { cast: [['gate', .9, 1.1], ['choir', .8, 1.3], ['~tone', .4, 392, 396, .7, 'triangle', .05]], hit: [['~hiss', .4, 2600, 5200, .10, 3]] },
    clip: G(1.0, [[.20, 'cast']], [[.18, { chest: [16, -34, 0], spine: [8, -8, 0], aR: [.36, -.54, -.76], fR: [.14, -.10, .98], hR: [-.06, .04, 1], aL: [.62, .30, .72], fL: [-.30, .74, .60], hL: [-.2, .9, .3], root: [0, -.30, .08], kL: [.06, 0, .42], kR: [.08, 0, -.46], head: [10, 30, 0] }, 'o'], [.60, { chest: [20, -30, 0], root: [0, -.33, .12], head: [14, 26, 4] }], [1.0, { chest: [16, -34, 0], root: [0, -.30, .08], head: [10, 30, 0] }]], { loop: true }),
    from(s) { const [x, z] = s.ahead(1.05); return (s._f ||= new THREE.Vector3()).set(x, 1.12, z); },
    beam(s, b) {
      const K = 1.42, w = () => along(b.yaw); s.form('keyhole', b.from[0], .02, b.from[2], K, { mat: 'metal', d: [.30, .24, .15], c: mul(noon.c, .25), life: 0, in: .08, how: 'slam', out: .3, bye: 'burn', tick: (k) => { k.x = b.from[0]; k.z = b.from[2]; k.yaw = b.yaw + Math.PI; } });
      const ray = (sz, mat, c, d) => s.form('keylight', 0, -9, 0, 1, { mat, c, d, life: 0, in: .05, how: 'fade', out: .16, tick: (k, u, dt, t) => { const L = Math.max(.6, b.len - 1.0) * ease(clamp(t / .09)), f = 1 + Math.sin(t * 47) * .04; k.x = b.from[0]; k.z = b.from[2]; k.y = .02 + K * .5; k.s = [K * sz * f, L, K * sz * f]; k.q = w(); } }); ray(.96, 'aura', mul(noon.c, .75), mul(noon.d, .8)); ray(.55, 'aura', mul(white.c, 1.5), noon.d);
      const l = s.lamp(b.to[0], 1, b.to[2], 26, 5); let e = 0; s.light(b.from[0], 1.3, b.from[2], 30, 5, .4);
      return (dt, t) => { const [dx, dz] = fwd(s, b.yaw); l.x = lerp(b.from[0], b.to[0], .5); l.z = lerp(b.from[2], b.to[2], .5); e -= dt; if (e < 0) { e = .035; const q = rnd(.1, 1); motes(s, lerp(b.from[0], b.to[0], q), rnd(.6, 1.7), lerp(b.from[2], b.to[2], q), 2, { v: [.2, 1] }); const f = rnd(.2, b.len), o = rnd(-.2, .2); s.G.fx.p.one({ x: s.c.x + dx * f + dz * o, y: .08, z: s.c.z + dz * f - dx * o, vy: rnd(.4, 1.4), s: .18, s1: .5, c: [.20, .18, .15], a: .3, life: .6, t: 1 + (Math.random() * 3 | 0), add: 0, lit: 1 }); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 5, { dir: [h.dx, .4, h.dz], cone: .3, v: [3, 8] }); s.bits(T.ember, h.x, h.y, h.z, 4, { c: noon.c, v: [1, 3], life: .4 }); },
  },
  // the drawbridge still has one good hinge, and it is his wrist
  'Sweeping Cleave': {
    pal: [rust, slate], trail: false, snd: { cast: [['gate', 1, .8], ['wood', .9, .5, .05], ['whoosh', .9, .5]], hit: [['wood', .9, .6], ['hit', .9, .6]] },
    blow(s, b) {
      const L = b.r + .15, a0 = b.yaw + 1.9, a1 = b.yaw - 1.75, TT = .30, A = (t) => (t < TT ? lerp(a0, a1, (u => u * u * (3 - 2 * u))(t / TT)) : a1 - Math.min(.25, (t - TT) * .8)), y = .82, bank = (t) => -.32 * Math.sin(clamp(t / TT) * Math.PI) - .06, Q = new THREE.Quaternion();
      for (const [sh, o] of [['drawbridge', { mat: 'bone', d: [.135, .078, .042], c: [.006, .004, .002] }], ['drawirons', { mat: 'metal', d: [.20, .19, .19], c: mul(rust.c, .03) }]]) s.form(sh, b.x, y, b.z, 1, { ...o, life: .62, in: .05, how: 'grow', out: .2, bye: 'burn', tick: (k, u, dt, t) => { const a = A(t); k.x = b.x + Math.sin(a) * .35; k.z = b.z + Math.cos(a) * .35; k.y = y + .1 - clamp((t - TT) / .2) ** 2 * .55; k.s = [1.35, 1.5, L - .35]; k.q = Q.setFromEuler(EU.set(.04, a, bank(t), 'YXZ')); } });
      for (const m of [1, -1]) s.strand('chain', .085, (u, t) => { const a = A(t), f = lerp(.2, L * .88, u), w = m * .58 * u, h = lerp(2.0, y + .15 + m * .58 * Math.sin(bank(t)), u) + Math.sin(u * Math.PI) * .12; return [b.x + Math.sin(a) * f + Math.cos(a) * w, h, b.z + Math.cos(a) * f - Math.sin(a) * w]; }, { life: .60, draw: 0, out: .15, c: [.34, .30, .28], d: [.10, .09, .09] });
      s.arc('smoke', { y: .7, r: L + .1, w: 1.2, from: 105, to: -98, life: .5, c: [.36, .30, .24], d: [.10, .08, .07], a: .8 }); s.after(.08, () => { for (let i = 0; i < 4; i++) s.after(i * .05, () => { const a = A(.08 + i * .05), r = L * .85; grit(s, b.x + Math.sin(a) * r, b.z + Math.cos(a) * r, 4, { v: [1.4, 4] }); s.chips(b.x + Math.sin(a) * r, .7, b.z + Math.cos(a) * r, 4, { c: [.24, .15, .09], v: [2, 6] }); }); }); s.after(TT, () => s.quake(.3));
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 13, { dir: [h.dx + h.dz, .7, h.dz - h.dx], cone: .5, v: [4, 9] }); s.chips(h.x, h.y, h.z, 5, { c: [.24, .15, .09] }); },
  },
  // a yard of daylight, sawn off square and capped with iron at both ends, so that it will keep
  'Sunspear': {
    pal: [electrum, azure], trail: false, fast: 15, snd: { cast: [['choir', .5, 1.7], ['anvil', .4, 1.3], ['whoosh', .6, 1.3]], hit: [['glass', .7, .9], ['hit', .6, 1]] },
    shot(s, q) {
      const K = 1.25, Q = (t) => along(Math.atan2(q.vx, q.vz), t * 5); for (const [f, sh, mat, z, o] of [[-.5, 'shaftlight', 'aura', [1, 1, 1], { c: mul(electrum.c, 1.4), d: mul(noon.d, 1.4) }], [-.5, 'shaftlight', 'ghost', [.55, 1, .55], { c: mul(white.c, 1.3), d: electrum.d }], [.5, 'shaftcap', 'metal', [.95, .95, .95], { d: IRON, c: mul(electrum.c, .5) }], [-.5, 'shaftcap', 'metal', [.95, -.7, .95], { d: IRON, c: mul(electrum.c, .5) }]])
        s.fly(q, sh, K, { mat, ...o, face: 0, linger: .06, on: (k, t) => { const v = Math.hypot(q.vx, q.vz) || 1; k.s = z.map((w) => w * K); k.x = q.x + q.vx / v * f * K; k.z = q.z + q.vz / v * f * K; k.y = q.y; k.q = Q(t); } });
      s.tail(q, 'light', .10, { c: mul(electrum.c, .6), d: electrum.d, n: 10 }); let e = 0; q.tick = (dt) => { e -= dt; if (e < 0) { e = .03; motes(s, q.x + rnd(-.2, .2), q.y + rnd(-.2, .2), q.z + rnd(-.2, .2), 2, { life: [.5, 1.1] }); } }; s.light(q.x, 1.2, q.z, 12, 3, .15);
    },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 13, { dir: [h.dx, .3, h.dz], cone: .25, v: [4, 10] }); s.sigil(h.x, h.z, .8, { rings: 0, spokes: 4, fill: 'tiles', life: .8, in: .03, out: .5, spin: 0, c: mul(electrum.c, .5), d: electrum.d }); s.light(h.x, h.y, h.z, 14, 3, .15); },
    wall(s, q) { s.chips(q.x, q.y, q.z, 8, { c: IRON }); s.light(q.x, q.y, q.z, 14, 3, .2); motes(s, q.x, q.y, q.z, 14, { v: [1, 3] }); }, die(s, q) { this.wall(s, q); },
  },
  // the bridge chain is pulled tight off its drum, and the storm goes along it hand over hand
  'Storm Lance': {
    pal: [storm, slate], trail: false, snd: { cast: [['gate', .8, 1.5], ['rattle', .9, .8], ['thunder', .7, 1.3, .1]], hit: [['zap', .5, 1]] },
    clip: G(1.0, [[.20, 'cast']], [[.16, { chest: [-6, 34, 0], spine: [-4, 8, 0], aR: [.20, .10, .97], fR: [.05, .30, .95], hR: [.40, .85, .30], aL: [.70, -.40, -.50], fL: [.50, .10, .86], root: [0, -.20, .10], kL: [.10, 0, .34], kR: [.12, 0, -.30], head: [6, -20, 0] }, 'o'], [.36, { chest: [-26, -30, 0], spine: [-10, -8, 0], aR: [.74, -.20, -.64], fR: [.40, .20, .90], root: [0, -.30, -.20], aL: [.30, .10, .95], fL: [-.10, .10, .99] }, 'e'], [.60, { chest: [-6, 34, 0], aR: [.20, .10, .97], fR: [.05, .30, .95], root: [0, -.20, .10], aL: [.70, -.40, -.50], fL: [.50, .10, .86] }], [.80, { chest: [-26, -30, 0], aR: [.74, -.20, -.64], root: [0, -.30, -.20], aL: [.30, .10, .95] }, 'e'], [1.0, { chest: [-6, 34, 0], aR: [.20, .10, .97], root: [0, -.20, .10] }]], { loop: true }),
    from(s) { const [x, z] = s.ahead(.9); return (s._f ||= new THREE.Vector3()).set(x, 1.05, z); },
    beam(s, b) {
      discharge(s, b.from, b.to, { color: storm.c, width: .107, forks: 2, bend: .05, hz: 16, life: 0 });
      const n = 15; s.form('windlass', b.from[0], .02, b.from[2], 1.25, { mat: 'metal', d: [.22, .19, .17], c: mul(storm.c, .22), life: 0, in: .07, how: 'slam', out: .25, bye: 'burn', tick: (k) => { k.x = b.from[0]; k.z = b.from[2]; k.yaw = b.yaw; } });
      for (let i = 0; i < n; i++) s.form('studlink', 0, -9, 0, 1, { mat: 'metal', d: [.52, .54, .60], c: mul(storm.c, .5), life: 0, in: .03, how: 'fade', out: .3, bye: 'burn', tick: (k, u, dt, t) => { const L = b.len - .8, f = i / (n - 1), g = L * Math.min(f, clamp(t / .10)), jolt = Math.sin(t * 40 - f * 16) * .10 * Math.sin(f * Math.PI) * Math.exp(-t * 2); k.x = b.from[0] + Math.sin(b.yaw) * g; k.z = b.from[2] + Math.cos(b.yaw) * g; k.y = .66 + f * .25 + jolt; k.s = [1.35, L / n / .36, 1.35]; k.q = along(b.yaw, i % 2 ? HALF : 0, HALF - .05); k.c = mul(storm.c, .3 + 1.8 * Math.max(0, Math.sin(t * 26 - f * 9)) ** 6); } });
      const l = s.lamp(b.to[0], 1, b.to[2], 26, 5); for (const m of [0, 1]) s.strand('volt', .10 - m * .03, (u, t) => { const L = b.len - .8, a = u * (13 + m * 6) - t * 30 + m * 3, r = .16 + .10 * m; return [b.from[0] + Math.sin(b.yaw) * u * L + Math.cos(b.yaw) * Math.cos(a) * r, .75 + u * .25 + Math.sin(a) * r, b.from[2] + Math.cos(b.yaw) * u * L - Math.sin(b.yaw) * Math.cos(a) * r]; }, { life: 0, draw: .10, out: .1, c: storm.c, d: storm.d }); let e = 0;
      return (dt, t) => { l.x = b.to[0] - Math.sin(b.yaw) * .6; l.z = b.to[2] - Math.cos(b.yaw) * .6; e -= dt; if (e < 0) { e = .06; const f = rnd(.15, 1), x = lerp(b.from[0], b.to[0], f), z = lerp(b.from[2], b.to[2], f), a = rnd(0, 6), r = rnd(.6, 1.3); s.beam('bolt', [x, .85, z], [x + Math.cos(a) * r, .04, z + Math.sin(a) * r], .16, { k: .9, life: .10 }); s.sigil(x + Math.cos(a) * r, z + Math.sin(a) * r, .34, { rings: 0, fill: 'cracks', life: .8, in: 0, out: .6, spin: 0, c: mul(storm.c, .5), d: storm.d }); s.bits(T.spark, x, .85, z, 3, { v: [1, 5], s: [.02, .04], st: .1, life: .25 }); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 4, { v: [2, 6] }); s.bits(T.spark, h.x, h.y, h.z, 4, { v: [2, 6], s: [.02, .05], st: .10, life: .3 }); },
  },
  // the ram that took the gate. It has asked at eleven gates, and all of them said yes
  'Lance of Ruin': {
    pal: [ruin, gore], trail: false, lead: .20, snd: { cast: [['wood', .8, .4], ['gate', .7, .6], ['~tone', .5, 60, 110, .25, 'triangle']], land: [['slam', 1.3, .5], ['wood', 1, .4], ['~tone', .8, 72, 30, .8, 'triangle'], ['gib', .6, .7]], hit: [['bone', .7, .7], ['squelch', .6, .8]] },
    blow(s, b) {
      const lead = .20, c = { x: b.x, z: b.z }, yaw = b.yaw, [dx, dz] = fwd(s, yaw), K = 1.05, D = b.r * .62, H = 1.22, life = lead + .55, F = (t) => (t < .10 ? -.9 * ease(t / .10) : t < lead ? lerp(-.9, D - .15, ((t - .10) / (lead - .10)) ** 1.6) : D - .15 - .35 * ease(clamp((t - lead) / .3))), Y = (t) => H + .12 - .12 * Math.cos((F(t) / D) * 1.2);
      rig(s, [['ironram', { mat: 'metal', d: [.135, .125, .155], c: mul(ruin.c, .55) }], ['rambeam', { mat: 'bone', d: [.12, .080, .055], c: mul(ruin.c, .10), sz: [.95, .95, .62] }]], K, { life, in: .06, how: 'fade', out: .25, bye: 'burn' }, (t) => ({ x: c.x + dx * F(t) + dz * .28, y: Y(t), z: c.z + dz * F(t) - dx * .28, yaw }));
      for (const f of [-.45, -1.15]) s.strand('chain', .07, (u, t) => { const g = F(t) + f * K; return [c.x + dx * lerp(g, D * .35 + f, u) + dz * .28, lerp(Y(t) + .15, 3.1, u), c.z + dz * lerp(g, D * .35 + f, u) - dx * .28]; }, { life, draw: 0, out: .2, c: [.22, .20, .26], d: [.07, .06, .08] });
      for (const e of [1, -1]) s.form('orb', 0, -9, 0, .075, { mat: 'plasma', p: 1, life, in: .05, out: .2, tick: (k, u, dt, t) => { const g = F(t) + .16; k.x = c.x + dx * g + dz * (.28 + e * .15); k.z = c.z + dz * g - dx * (.28 + e * .15); k.y = Y(t) + .13; } });
      for (const m of [1, -1]) s.arc('smoke', { x: b.x, z: b.z, yaw, y: 1.1, r: D + .9, w: .5, from: m * 38, to: m * 6, life: .4, c: [.20, .14, .30], d: [.05, .03, .08] });
    },
    mark(s, x, z, r, lead) { s.sigil(x, z, r, { rings: 1, fill: 'none', band: 'cross', life: lead + .1, in: .1, out: .1, c: mul(ruin.c, .35), d: ruin.d }); },
    land(s, x, z, r) {
      const [dx, dz] = fwd(s); s.sigil(x + dx * .2, z + dz * .2, r * 1.1, { rings: 0, fill: 'cracks', life: 1.7, in: .03, out: .9, spin: 0, c: mul(ruin.c, .30), d: [.02, .012, .03] }); s.strand('smoke', .3, (u) => { const a = u * TAU; return [x + Math.cos(a) * r * .6, .25, z + Math.sin(a) * r * .6]; }, { life: .5, draw: 0, out: .4, c: [.10, .07, .14], d: [.03, .02, .04] });
      for (let i = 0; i < 7; i++) { const a = rnd(-1.1, 1.1) + s.c.yaw; shed(s, i % 2 ? 'boulder' : 'splinters', x, rnd(.3, 1.2), z, rnd(.22, .42), [Math.sin(a) * rnd(2, 7), rnd(2, 5), Math.cos(a) * rnd(2, 7)], { d: i % 2 ? SLATE : OAK, c: mul(ruin.c, .06) }); } s.gush(x, 1, z, 14, { dir: [dx, .4, dz], cone: .6, v: [4, 10] }); s.dust(x, .5, z, 10, { c: [.12, .10, .14], v: [1.5, 5] }); s.wave(x, z, 1.2, .35, .45); s.light(x, 1, z, 24, 5, .22); s.quake(.55, x, z);
    },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 16, { dir: [h.dx, .6, h.dz], cone: .45, v: [4, 11] }); },
  },
  // mirrors, all along the wall, and a tired man at each: the sun is passed from one to the next, and gets angrier each time
  'Prismatic Lance': {
    pal: [verdi, rose, electrum, violet], trail: false, snd: { cast: [['glass', .8, .8], ['chime', .7, .9], ['~tone', .3, 660, 990, .9, 'sine']], hit: [['~hiss', .3, 4200, 7200, .07, 5]] },
    clip: G(1.4, [[.24, 'cast']], [[.22, { chest: [-14, -12, -10], spine: [-6, 0, -4], aL: [.30, .90, .32], fL: [.02, .96, .26], hL: [0, .70, .70], aR: [.82, -.52, .16], fR: [.40, -.80, .42], hR: [.12, -.98, .10], root: [.06, .02, -.06], kL: [.12, 0, .10], kR: [.16, 0, -.10], head: [-22, 14, 0], neck: [-8, 0, 0] }, 'o'], [.70, { chest: [-14, 14, 8], aL: [.44, .86, .20], fL: [-.20, .94, .28], root: [-.06, .02, -.06], head: [-20, -10, 0] }], [1.4, { chest: [-14, -12, -10], aL: [.30, .90, .32], root: [.06, .02, -.06], head: [-22, 14, 0] }]], { loop: true }),
    from(s) { const [x, z] = s.ahead(.8); return (s._f ||= new THREE.Vector3()).set(x, 1.3, z); },
    beam(s, b) {
      const n = 8, W = .95, at = (i, t) => { const f = i / (n - 1), L = b.len - .9, g = .15 + f * L, o = i === 0 ? 0 : (i % 2 ? 1 : -1) * W * (1 - .45 * f); return [b.from[0] + Math.sin(b.yaw) * g + Math.cos(b.yaw) * o, b.from[2] + Math.cos(b.yaw) * g - Math.sin(b.yaw) * o]; }, up = (i) => i * .04;
      for (let i = 1; i < n; i++) { const pose = (t) => { const [x, z] = at(i), side = i % 2 ? 1 : -1; return { x, y: 0, z, yaw: b.yaw + Math.PI + side * 1.35 }; }, base = { life: 0, wait: up(i), in: .08, how: 'rise', out: .25, bye: 'burn' }; rig(s, [['heliograph', { mat: 'metal', d: BRASS, c: mul(verdi.c, .12) }], ['helioglass', { mat: 'flesh', d: [.55, .60, .66], c: s.p[i % 4].c }]], 1.35, base, pose); }
      for (let i = 0; i < n - 1; i++) s.strand('light', (u) => .075 + .022 * i, (u, t) => { const [x, z] = at(i), [X, Z] = at(i + 1); return [lerp(x, X, u), lerp(i ? 1.06 : b.from[1], 1.06, u) + Math.sin(u * 30 + t * 40) * .008, lerp(z, Z, u)]; }, { life: 0, wait: up(i), draw: .05, out: .12, c: mul(s.p[i % 4].c, 1.0 + i * .15), d: s.p[i % 4].d });
      const l = s.lamp(b.to[0], 1, b.to[2], 22, 5); let e = 0;
      return (dt, t) => { l.x = lerp(b.from[0], b.to[0], .6); l.z = lerp(b.from[2], b.to[2], .6); e -= dt; if (e < 0) { e = .05; const i = 1 + (Math.random() * (n - 1) | 0), [x, z] = at(i), q = s.p[i % 4]; s.one(T.flare, x, 1.08, z, { c: q.c, s: .5, s1: .1, life: .12 }); s.bits(T.spark, x, 1.05, z, 3, { c: q.c, v: [1, 4], s: [.02, .04], st: .08, life: .3 }); const f = rnd(.2, 1), X = lerp(b.from[0], b.to[0], f), Z = lerp(b.from[2], b.to[2], f); s.sigil(X + rnd(-.4, .4), Z + rnd(-.4, .4), .30, { rings: 0, fill: 'rays', life: .5, in: 0, out: .4, c: mul(q.c, .6), d: q.d }); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 4, { dir: [h.dx, .4, h.dz], cone: .4, v: [2, 7] }); s.bits(T.star, h.x, h.y, h.z, 2, { p: Math.random() * 4 | 0, v: [1, 3], life: .3 }); },
  },

  // ================================================================================================ The Shield
  // the wall walk goes round with him, a merlon at a time. Somebody's hat is still on one of them
  'Tower Shield': {
    pal: [moss, slate], trail: false, snd: { cast: [['stone', 1, .8], ['stone', .8, 1, .12], ['stone', .8, .9, .24]], hit: [['block', .7, .6]] },
    mote(s, p, i, n) {
      const K = .78, y0 = .16, w = i * .12, pose = (t) => ({ x: p.x, y: y0 + Math.abs(Math.sin(t * 5 + i * 1.4)) * .09, z: p.z, yaw: HALF - p.a, roll: Math.sin(t * 5 + i) * .05 }), base = { life: 0, wait: w, in: .22, how: 'rise', out: .3, bye: 'burn' };
      const M = rig(s, [['merlon', { mat: 'stone', d: i % 2 ? [.27, .275, .25] : ASHLAR, c: mul(moss.c, .10) }], ...(i === 1 ? [['kettlehat', { mat: 'metal', d: IRON, c: mul(moss.c, .10), at: [.10, .93, 0], rot: [.10, .5, -.16], sz: .82 }]] : [])], K, base, pose); tied(s, p, ...M);
      let e = rnd(0, .2); p.tick = (dt) => { e -= dt; if (e < 0) { e = .16; grit(s, p.x, p.z, 1, { v: [.2, .8], s: [.1, .2], s1: [.35, .6] }); } }; s.after(w + .1, () => { s.chips(p.x, .2, p.z, 6, { c: ASHLAR, v: [1, 3] }); s.quake(.10); });
    },
    die(s, p) { for (let i = 0; i < 4; i++) shed(s, i % 2 ? 'slab' : 'boulder', p.x + rnd(-.3, .3), rnd(.2, .6), p.z + rnd(-.2, .2), [.26, .34, .26], [rnd(-1, 1), rnd(.5, 1.6), rnd(-1, 1)]); grit(s, p.x, p.z, 5); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 7, { dir: [h.dx, .5, h.dz], cone: .5, v: [2, 6] }); s.chips(h.x, h.y, h.z, 4, { c: ASHLAR }); },
  },
  // the lion off the great door. He knocks; and whoever is behind it is in
  'Shield Slam': {
    pal: [tallow, rust], trail: false, snd: { cast: [['whoosh', .8, .6]], land: [], hit: [['bell', .5, .55], ['slam', .9, .8], ['bone', .5, 1]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), D = 1.12, x = b.x + dx * D, z = b.z + dz * D, y = 1.08, K = 1.24, life = .72, swing = (t) => (t < .05 ? 1.5 * (t / .05) : t < .12 ? 1.5 * (1 - ((t - .05) / .07) ** 2) : Math.abs(Math.sin((t - .12) * 15)) * .5 * Math.exp(-(t - .12) * 6)), push = (t) => .30 * ease(clamp((t - .08) / .1)), base = { life, in: .05, how: 'slam', out: .16, bye: 'burn' };
      rig(s, [['knocker', { mat: 'metal', d: BRASS, c: mul(tallow.c, .14), sz: [1, 1, .9] }], ['knockring', { mat: 'metal', d: [.24, .21, .19], c: mul(tallow.c, .10), at: [0, -.12, .34], rot: (t) => [-swing(t), 0, 0] }], ['orb', { mat: 'plasma', c: mul(tallow.c, 1.2), d: tallow.d, at: [.13, .10, .21], sz: .055, bye: 'fade' }], ['orb', { mat: 'plasma', c: mul(tallow.c, 1.2), d: tallow.d, at: [-.13, .10, .21], sz: .055, bye: 'fade' }]], K, base, (t) => ({ x: x + dx * push(t), y, z: z + dz * push(t), yaw: CAM + Math.sin(b.yaw - CAM) * .45, pitch: -.50, roll: Math.exp(-t * 9) * Math.sin(t * 40) * .10 }));
      s.after(.10, () => { const X = x + dx * .6, Z = z + dz * .6; s.say([['bell', .9, .42], ['slam', 1.1, .7], ['~tone', .6, 88, 60, .7, 'triangle']], X, Z); s.wave(X, Z, 1.1, .3, .4); s.quake(.42, X, Z); for (const w of [0, .07]) s.form('ring', X, y - .1, Z, .4, { mat: 'ghost', dir: [dx, 0, dz], life: .30, wait: w, in: .02, out: .22, to: 4.2, a: .6 - w * 3, c: mul(tallow.c, .7) }); s.light(X, y, Z, 20, 4.4, .18); grit(s, X, Z, 12, { v: [2, 6] }); s.sigil(X, Z, 1.25, { rings: 0, fill: 'cracks', life: 1.2, in: .03, out: .7, spin: 0, c: mul(tallow.c, .25), d: [.03, .02, .015] }); });
    },
    hit(s, u, h) { s.gush(h.x, h.y + .3, h.z, 18, { dir: [h.dx, .4, h.dz], cone: .5, v: [3, 10] }); s.bits(T.star, h.x, 1.9, h.z, 4, { v: [.4, 1.4], life: .7, s: [.05, .09] }); },
  },
  // shields that have been stood behind, with what they stopped still in them. Nobody has come back for them
  'Shield Wall': {
    pal: [azure, gore], trail: false, snd: { cast: [['block', .8, .7], ['block', .8, .8, .09], ['block', .8, .6, .18], ['block', .8, .75, .27], ['slam', .6, .9, .35]] },
    bless(s, dur) {
      const c = s.c, n = 5, K = .98; for (let i = 0; i < n; i++) { const a = CAM + Math.PI + (i - 2) * .56, w = i * .09, R = .94 + (i % 2) * .12, tilt = (i % 2 ? 1 : -1) * .06, paint = [[.27, .035, .028], [.040, .065, .14], [.30, .22, .065], [.055, .10, .055], [.27, .245, .20]][i], field = [[.30, .265, .20], [.25, .032, .028], [.045, .05, .062], [.27, .20, .065], [.040, .065, .14]][i], pose = (t) => ({ x: c.x + Math.sin(a) * R, y: .04 + Math.max(0, 1 - t / .12) ** 2 * 1.2, z: c.z + Math.cos(a) * R, yaw: a, roll: tilt - (i - 2) * .10, pitch: -.42 }); rig(s, [['heatershield', { mat: 'paper', d: field, c: [0, 0, 0] }], ['blazon', { mat: 'paper', d: paint, c: [0, 0, 0], at: [0, 0, .014] }]], K, { life: 0, wait: w, in: .02, how: 'fade', out: .4, bye: 'burn' }, pose); s.after(w + .12, () => { grit(s, c.x + Math.sin(a) * R, c.z + Math.cos(a) * R, 3); s.quake(.10); }); }
      s.sigil(c.x, c.z, 1.35, { rings: 1, band: 'cross', life: 0, in: .5, out: .5, spin: 0, at: c, c: mul(azure.c, .28), d: azure.d }); let e = 2; return (dt) => { e -= dt; if (e < 0) { e = rnd(1.6, 2.8); const a = CAM + Math.PI + rnd(-1.1, 1.1); s.chips(c.x + Math.sin(a) * 1.1, .8, c.z + Math.cos(a) * 1.1, 4, { c: [.24, .16, .10], v: [.6, 2] }); s.say([['arrowhit', .25, .8]]); } };
    },
  },
  // the lid of the oubliette, thrown flat. The people who were holding on to it from below are still holding on
  'Shield Throw': {
    pal: [slate, rose], trail: false, fast: 15, snd: { cast: [['gate', .7, 1.6], ['whoosh', .7, .7]], again: [], hit: [['anvil', .7, .6], ['squelch', .5, .9]] },
    shot(s, q) {
      const K = 1.02, Q = new THREE.Quaternion(), QB = new THREE.Quaternion(), put = (k, t) => { k.x = q.x; k.y = q.y; k.z = q.z; k.q = Q.setFromEuler(EU.set(.30, Math.atan2(q.vx, q.vz), .16, 'YXZ')).multiply(QB.setFromEuler(EU.set(0, t * 17, 0))); }; s.fly(q, 'oubliette', K, { mat: 'metal', d: [.32, .28, .25], c: mul(slate.c, .16), face: 0, on: put }); s.fly(q, 'clingers', K, { mat: 'flesh', d: SKIN, c: [.10, .02, .02], face: 0, on: put }); s.tail(q, 'smoke', .30, { c: [.22, .20, .18], d: [.06, .05, .05], n: 8, a: .6 }); let e = 0; q.tick = (dt) => { e -= dt; if (e < 0) { e = .06; s.gush(q.x, q.y - .1, q.z, 1, { v: [.4, 2], up: .2, s: [.03, .06] }); } };
    },
    turn(s, q) { const x = q.x, z = q.z; s.say([['anvil', .6, .75], ['bone', .4, 1.2]], x, z); s.bits(T.spark, x, q.y, z, 12, { c: [1.6, 1.2, .7], v: [3, 8], s: [.02, .05], st: .12, g: 8, life: [.2, .5] }); s.light(x, q.y, z, 14, 3, .12); s.G.gibs?.meat(x, 1, z, 1, q.vx * .1, q.vz * .1, .7); },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 14, { dir: [h.dx, .5, h.dz], cone: .5, v: [3, 9] }); s.arc('blood', { x: h.x, y: h.y, z: h.z, yaw: Math.atan2(h.dx, h.dz), r: 1.0, w: .5, from: 70, to: -70, life: .34, c: [.7, .03, .03], d: [.22, .01, .01] }); },
    wall(s, q) { s.say([['gate', .5, 1.8]], q.x, q.z); s.chips(q.x, q.y, q.z, 8, { c: IRON }); }, die(s, q) { s.form('oubliette', q.x, .06, q.z, 1.02, { mat: 'metal', d: [.30, .27, .24], c: mul(slate.c, .1), life: 1.3, in: 0, out: .4, bye: 'burn', yaw: rnd(0, 6), tick: (k, u, dt, t) => { k.yaw += dt * 9 * (1 - u) ** 2; k.pitch = Math.sin(t * 22) * .12 * (1 - clamp(t / .7)); } }); grit(s, q.x, q.z, 5); },
  },
  // engineers drew it: eight points, no dead ground. He stamps, and the whole work runs outwards with its towers on
  'Bulwark Nova': {
    pal: [electrum, moss], trail: false, lead: .10, snd: { cast: [['stone', .9, .6]], land: [['slam', 1.2, .5], ['stone', 1.2, .5, .05], ['drum', .9, .6]], hit: [['stone', .6, .9], ['hit', .7, .7]] },
    mark(s, x, z, r, lead) { s.sigil(x, z, r, { rings: 1, n: 8, st: 3, spokes: 8, life: .8, in: lead, out: .5, spin: 0, c: mul(electrum.c, .32), d: electrum.d }); },
    land(s, x, z, r) {
      const T1 = .34, yaw = rnd(0, 1); for (const m of [0, 1]) s.form('starfort', x, 0, z, 1, { mat: 'stone', d: m ? [.24, .25, .22] : [.33, .32, .28], c: mul(electrum.c, .06), yaw: yaw + m * .39, life: 1.15 - m * .15, wait: m * .11, in: .02, how: 'fade', out: .5, bye: 'burn', tick: (k, u, dt, t) => { const q = ease(clamp(t / T1)), R = r * lerp(.24, m ? .62 : 1, q); k.s = [R, lerp(.7, 2.5, Math.sin(clamp(t / (T1 * 1.5)) * Math.PI) ** .6 * .55 + .28) * (m ? .8 : 1), R]; k.y = -.5 * clamp((t - .55) / .5) ** 2; } });
      s.during(T1, (dt, t) => { const R = r * lerp(.24, 1, ease(clamp(t / T1))); for (let i = 0; i < 3; i++) { const a = rnd(0, TAU); grit(s, x + Math.cos(a) * R, z + Math.sin(a) * R, 1, { v: [1, 3], dir: [Math.cos(a), .3, Math.sin(a)], cone: .4 }); } s.ring(1, () => { const a = (Math.random() * 8 | 0) / 8 * TAU + yaw; s.chips(x + Math.sin(a) * R * .9, .4, z + Math.cos(a) * R * .9, 2, { c: ASHLAR, v: [1, 4] }); }); });
      s.wave(x, z, 1.0, .35, .5); s.quake(.6, x, z); s.light(x, 1.2, z, 18, r * 1.3, .25);
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 14, { dir: [h.dx, .9, h.dz], cone: .5, v: [3, 9] }); s.chips(h.x, .5, h.z, 6, { c: ASHLAR }); },
  },
  // logs with stakes through them, dragged into the gap. Two of them have been used
  'Spear Wall': {
    pal: [gore, slate], trail: false, snd: { cast: [['wood', .8, .6]], land: [['wood', 1, .5], ['wood', .9, .6, .08], ['crate', .9, .7, .15]], hit: [['arrowhit', .6, .6], ['squelch', .4, .8]] },
    field(s, f) {
      const [dx, dz] = fwd(s), yaw = Math.atan2(dx, dz) + (f.i % 2 ? .10 : -.08), K = 1.16, w = 0; s.form('stakelog', f.x, 0, f.z, [1.05 * K, K, K], { mat: 'bone', d: f.i % 2 ? [.28, .19, .12] : [.24, .165, .105], c: mul(gore.c, .03), yaw, life: 0, in: .18, how: 'rise', out: .35, bye: 'burn' }); grit(s, f.x, f.z, 5);
      for (const [o, l] of [[-.33, 1], [.33, 1.1]]) s.strand('blood', (u) => .045 * (1 - u * .5), (u) => { const C = Math.cos(yaw), S = Math.sin(yaw), h = 1.02 - u * .55 * l, d = (.50 - u * .42 * l); return [f.x + C * o + S * d, h, f.z - S * o + C * d]; }, { life: 0, draw: .5, out: .3, c: [.42, .02, .02], d: [.16, .008, .008] });
      if (f.i === 1 || f.i === 3) { s.after(.1, () => { s.form('limb', f.x + dx * .42, .86, f.z + dz * .42, .55, { mat: 'flesh', d: [.36, .18, .15], c: [.12, .01, .01], yaw: yaw + 1, pitch: .9, roll: f.i, life: 0, in: .1, out: .3, bye: 'burn' }); s.gush(f.x + dx * .4, .9, f.z + dz * .4, 8, { v: [1, 4] }); s.pool(f.x + dx * .4, f.z + dz * .4, .8); }); }
      let e = rnd(.3, 1); return (dt) => { e -= dt; if (e < 0) { e = rnd(.4, 1); s.gush(f.x + dx * .4 + rnd(-.3, .3), .8, f.z + dz * .4 + rnd(-.3, .3), 1, { v: [.1, .4], up: 0, s: [.04, .07] }); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 9, { dir: [h.dx, .4, h.dz], cone: .4, v: [2, 6] }); },
  },
  // the tower took the town by rolling up to it. He has the collar of it round his neck and its wheels at his hips, and they turn when he walks
  'Ironclad Juggernaut': {
    pal: [rust, gore], trail: false, snd: { cast: [['gate', 1, .6], ['stone', .9, .7, .1], ['slam', 1, .7, .3], ['growl', .7, .6, .2]] },
    bless(s, dur) {
      const c = s.c; let roll = 0, px = c.x, pz = c.z, e = 0; on(s, 'gatecrown', 'chest', [0, .02, 0], [1.42, 1.65, 1.42], { mat: 'stone', d: [.255, .245, .22], c: mul(rust.c, .08), in: .3, how: 'slam', out: .5, bye: 'burn', turn: Math.PI / 9 });
      for (const m of [1, -1]) { const Q = new THREE.Quaternion(); s.form('siegewheel', c.x, -9, c.z, [1.6, 1.12, 1.12], { mat: 'bone', d: [.27, .175, .105], c: mul(rust.c, .12), life: 0, wait: .2, in: .25, how: 'slam', out: .5, bye: 'burn', tick: (k) => { const S = Math.sin(c.yaw), C = Math.cos(c.yaw); k.x = c.x + C * m * .66 - S * .10; k.z = c.z - S * m * .66 - C * .10; k.y = .57; k.q = Q.setFromEuler(EU.set(roll, c.yaw, m * -.10, 'YXZ')); } }); }
      s.after(.42, () => { s.quake(.45); grit(s, c.x, c.z, 14, { v: [2, 5] }); s.wave(c.x, c.z, .7, .3, .4); }); const l = s.lamp(c.x, 1.2, c.z, 5, 3.5, 0, { p: 5 }); return (dt, t) => { const d = Math.hypot(c.x - px, c.z - pz); px = c.x; pz = c.z; roll += d / .46 + dt * .25; l.x = c.x; l.z = c.z; e += d; if (e > .7) { e = 0; grit(s, c.x, c.z, 3, { v: [.4, 1.6] }); s.quake(.05); } if (Math.random() < dt * 3) s.bits(T.ember, c.x + rnd(-.4, .4), 1.7, c.z + rnd(-.4, .4), 1, { c: rust.c, v: [.2, .8], up: 1, life: .8, s: [.02, .05] }); };
    },
    fade(s) { const c = s.c; for (let i = 0; i < 7; i++) { const a = rnd(0, TAU); shed(s, 'slab', c.x + Math.sin(a) * .5, rnd(.6, 1.5), c.z + Math.cos(a) * .5, [.20, .30, .16], [Math.sin(a) * 2, rnd(.5, 2), Math.cos(a) * 2], { mat: 'metal', d: IRON }); } },
  },
  // the keys of ten towns that surrendered to him. He kept none of the towns
  'Bastion of Ten': {
    pal: [electrum, tallow], trail: false, snd: { cast: [['rattle', 1, 1.5], ['chime', .6, .8, .1], ['gate', .5, 1.4, .2]], hit: [['anvil', .35, 2], ['slash', .3, 1.4]] },
    mote(s, p, i, n) {
      const K = 1.12, w = i * .05, ph = i * 1.7, Q = new THREE.Quaternion(), F = s.form('citykey', p.x, -9, p.z, K, { mat: 'metal', d: i % 3 === 1 ? [.30, .30, .34] : i % 3 ? BRASS : GILT, c: mul(electrum.c, .5), life: 0, wait: w, in: .2, how: 'pop', out: .3, bye: 'burn', tick: (k, u, dt, t) => { k.x = p.x; k.z = p.z; k.y = 1.02 + Math.sin(t * 2.2 + ph) * .14; k.q = Q.setFromEuler(EU.set(HALF, Math.atan2(p.vx, p.vz), 0, 'YXZ')).multiply(QA.setFromEuler(EU.set(0, t * 3 + ph, 0))); } });
      const S = s.strand('light', (u) => .040 * (1 - u), (u, t) => { const a = p.a - u * .42, r = Math.hypot(p.x - s.c.x, p.z - s.c.z); return [s.c.x + Math.cos(a) * r, 1.02 + Math.sin(t * 2.2 + ph) * .14, s.c.z + Math.sin(a) * r]; }, { life: 0, wait: w, draw: 0, out: .2, c: mul(electrum.c, .55), d: electrum.d }); tied(s, p, F, S); let e = rnd(0, .5); p.tick = (dt) => { e -= dt; if (e < 0) { e = rnd(.5, 1.1); s.one(T.flare, p.x, 1.1, p.z, { s: .26, s1: .05, life: .14 }); } };
    },
    die(s, p) { shed(s, 'citykey', p.x, 1, p.z, 1.12, [(p.vx || 0) * .4, 1.5, (p.vz || 0) * .4], { mat: 'metal', d: BRASS, c: mul(electrum.c, .1) }); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 6, { dir: [h.dx, .4, h.dz], cone: .4, v: [2, 6] }); s.bits(T.spark, h.x, h.y, h.z, 4, { v: [1, 4], s: [.02, .04], st: .08, life: .25 }); },
  },
  // the town he keeps comes no higher than his knee now. There is a light in every window
  'Living Fortress': {
    pal: [tallow, azure], trail: false, snd: { cast: [['bell', .6, .9], ['choir', .8, .9, .05], ['bell', .4, 1.2, .35], ['stone', .5, 1.4]] },
    bless(s, dur) {
      const c = s.c, n = 6, R = 1.38, WALL = [.36, .335, .285], ROOF = [.23, .15, .11]; let turn = CAM; for (let i = 0; i < n; i++) { const a = () => turn + i / n * TAU, w = .05 + i * .06, base = { life: 0, wait: w, in: .3, how: 'rise', out: .5, bye: 'burn' }, pose = (o, r = R) => (t) => ({ x: c.x + Math.sin(a() + o) * r, y: 0, z: c.z + Math.cos(a() + o) * r, yaw: a() + o }); rig(s, [['townkeep', { mat: 'stone', d: WALL, c: mul(tallow.c, .05) }], ['townlights', { mat: 'plasma', c: mul(tallow.c, .85), d: mul(tallow.d, .8), at: [0, 0, 0] }]], .66, base, pose(0)); rig(s, [['townwall', { mat: 'stone', d: mul(WALL, .9), c: mul(tallow.c, .04) }]], .78, base, pose(TAU / n / 2, R * .92)); if (i % 2 === 0) rig(s, [['townstreet', { mat: 'paper', d: ROOF, c: [0, 0, 0] }]], .62, base, pose(TAU / n / 2, R * .62)); }
      const l = s.lamp(c.x, .8, c.z, 7, 3.6); let e = 0; s.sigil(c.x, c.z, 1.75, { rings: 1, band: 'teeth', life: 0, in: .5, out: .5, spin: 0, at: c, c: mul(tallow.c, .22), d: tallow.d }); return (dt, t) => { turn += dt * .10; l.x = c.x; l.z = c.z; l.p = 6 + Math.sin(t * 9) * .5 + Math.sin(t * 23) * .4; e -= dt; if (e < 0) { e = .5; const a = turn + (Math.random() * 3 | 0) / 3 * TAU + .52; s.G.fx.p.one({ x: c.x + Math.sin(a) * R * .62, y: .45, z: c.z + Math.cos(a) * R * .62, vy: .35, s: .06, s1: .26, c: [.16, .15, .15], a: .35, life: 1.4, t: 2, add: 0, lit: 1 }); } };
    },
  },

  // ================================================================================================ The Order
  // he bangs on an empty harness with his fist, and something in it bangs back
  'Squire Knight': {
    pal: [azure, tallow], trail: false, lead: .85, snd: { cast: [['block', .7, 1.2], ['anvil', .5, .9, .02], ['anvil', .4, .7, .42], ['anvil', .5, .75, .55], ['whisper', .7, .7, .3]] },
    rise(s, x, z) {
      const K = 1.62, yaw = CAM + .25, T1 = .85, jolt = (t) => (t > .30 && t < T1 ? Math.sin(t * 52) * .10 * clamp((t - .30) / .3) : 0), pose = (t) => ({ x, y: 0, z, yaw: yaw + jolt(t) * .6, roll: jolt(t) }), base = { life: T1 + .22, in: .12, how: 'slam', out: .24, bye: 'burn' };
      rig(s, [['harnessstand', { mat: 'metal', d: [.40, .42, .47], c: mul(azure.c, .10) }]], K, base, pose); rig(s, [['visorlight', { mat: 'plasma', c: mul(azure.c, 3), d: azure.d, wait: .30, life: T1 - .12, in: .1, sz: [1.1, 1.0, 1.12], at: [0, 0, .012] }]], K, { ...base, how: 'fade', bye: 'fade' }, pose);
      s.after(.06, () => { grit(s, x, z, 6); }); s.after(.30, () => { const l = s.lamp(x + Math.sin(yaw) * .5, 1.7, z + Math.cos(yaw) * .5, 9, 2.6, T1 - .2); s.during(T1 - .3, () => { l.p = 6 + Math.random() * 6; if (Math.random() < .3) s.chips(x, 1.2, z, 1, { c: IRON, v: [1, 3] }); }); }); s.after(T1, () => { s.dust(x, .7, z, 8, { c: [.22, .21, .20], v: [.6, 2.4] }); s.light(x, 1.2, z, 12, 3, .2); });
    },
  },
  // a board, a loaf broken in two, still hot; salt, a knife, and a cup for whoever does not come back. Eat
  'Bread and Banner': {
    pal: [tallow, gore], trail: false, snd: { cast: [['wood', .8, .8]], land: [['crate', .6, 1.5], ['choir', .6, 1.1, .05], ['drink', .6, .9, .4]] },
    land(s, x, z) {
      const X = x - BX * 1.05, Z = z - BZ * 1.05, K = 1.0, life = 1.7, yaw = CAM, split = (t) => ease(clamp((t - .28) / .22)), base = { life, in: .12, how: 'slam', out: .35, bye: 'burn' }; rig(s, [['boardtable', { mat: 'bone', d: [.30, .20, .12], c: [0, 0, 0] }], ...[1, -1].flatMap((m) => [['breadhalf', { mat: 'paper', d: CRUST, c: [0, 0, 0], wait: .02, at: (t) => [m * (.0 + .23 * split(t)), .57 + .07 * split(t), .03], rot: (t) => [0, m * HALF, 0], sz: .66 }], ['breadcrumb', { mat: 'flesh', d: [.62, .50, .32], c: mul(tallow.c, .22), wait: .02, at: (t) => [m * (.004 + .23 * split(t)), .57 + .07 * split(t), .03], rot: [0, -m * HALF, 0], sz: .66 }]])], K, base, { x: X, y: 0, z: Z, yaw });
      s.after(.30, () => { const l = s.lamp(X, .95, Z, 9, 2.8, 1.1); s.during(1.1, (dt, t) => { if (Math.random() < dt * 26) s.G.fx.p.one({ x: X + rnd(-.18, .18), y: .78, z: Z + rnd(-.18, .18), vy: rnd(.5, .9), s: .10, s1: .36, c: [.40, .36, .31], a: .32, life: 1, t: 1 + (Math.random() * 3 | 0), add: 0, lit: 1, spin: .8 }); }); s.chips(X, .7, Z, 8, { c: CRUST, v: [.6, 2], s: [.02, .05] }); });
      const c = s.c; for (let i = 0; i < 5; i++) s.strand('light', (u) => .035 * Math.sin(u * Math.PI), (u, t) => { const a = i * 1.26 + t * 2.2 + u * 2, r = lerp(.15, .55, Math.sin(u * Math.PI)); return [lerp(X, c.x, u) + Math.cos(a) * r, lerp(.75, 1.35 + .1 * i, u) + Math.sin(u * Math.PI) * .5, lerp(Z, c.z, u) + Math.sin(a) * r]; }, { wait: .34 + i * .05, life: .9, draw: .35, out: .35, c: mul(tallow.c, .8), d: tallow.d }); s.sigil(c.x, c.z, 1.25, { rings: 2, pet: 5, life: 1.5, in: .3, out: .6, spin: .3, c: mul(tallow.c, .5), d: tallow.d });
    },
  },
  // the hats of the last company, heaped, and the colours stuck in the heap
  'War Banner': {
    pal: [gore, tallow], trail: false, lead: .45, snd: { cast: [['anvil', .5, 1.6], ['anvil', .5, 1.3, .08], ['anvil', .5, 1.1, .15], ['anvil', .4, 1.4, .22], ['slam', .8, .8, .42]] },
    rise(s, x, z) {
      s.form('helmheap', x, 0, z, 1.45, { mat: 'metal', d: [.22, .215, .225], c: mul(gore.c, .06), yaw: rnd(0, 6), life: 4.5, wait: .30, in: .10, how: 'slam', out: .8, bye: 'burn' }); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU, X = x + Math.sin(a) * .5, Z = z + Math.cos(a) * .5; s.form('kettlehat', X, 3 + i * .5, Z, rnd(.8, 1), { mat: 'metal', d: i % 2 ? [.25, .21, .17] : [.17, .18, .21], c: mul(gore.c, .05), v: [-Math.sin(a) * .5, -4, -Math.cos(a) * .5], g: 12, land: rnd(.16, .5), spin: [rnd(-7, 7), rnd(-4, 4), rnd(-7, 7)], yaw: a, life: rnd(1.2, 2.2), in: 0, out: .5, bye: 'burn' }); }
      s.after(.42, () => { s.quake(.22, x, z); grit(s, x, z, 8); s.gush(x, .4, z, 8); s.light(x, 1, z, 12, 3, .2); s.sigil(x, z, 1.3, { rings: 0, fill: 'cracks', life: 1.6, in: .04, out: .9, spin: 0, c: mul(gore.c, .22), d: gore.d }); s.wave(x, z, .4, .25, .35); });
    },
  },
  // he raps on the tomb with the butt of the lance. The captain was only lying down
  'Knight Captain': {
    pal: [electrum, azure], trail: false, lead: .95, snd: { cast: [['stone', 1.1, .6, .25], ['bell', .5, .7], ['gate', .5, .6, .3], ['choir', .5, .6, .4]] },
    rise(s, x, z) {
      const K = 1.75, yaw = CAM + .5, T1 = .95, off = (t) => ease(clamp((t - .30) / .50)); for (const [sh, d] of [['tombchest', [.20, .20, .19]], ['effigy', [.52, .49, .42]]]) s.form(sh, x, 0, z, K, { mat: 'stone', d, c: mul(electrum.c, .07), yaw, life: T1 + .5, in: .18, how: 'rise', out: .4, bye: 'burn', tick: (k, u, dt, t) => { k.x = x + Math.sin(t * 60) * .012 * (t > .3 && t < T1 ? 1 : 0); } });
      const cut = [[-.8, -.38], [.8, -.38], [.8, .38], [-.8, .38]], C = Math.cos(yaw), S = Math.sin(yaw), at = (l, f) => [x + (C * l + S * f), z + (-S * l + C * f)]; for (let i = 0; i < 4; i++) { const [a, b] = [cut[i], cut[(i + 1) % 4]]; s.strand('light', (u) => .055 * Math.sin(u * Math.PI) ** .4, (u, t) => { const [X, Z] = at(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); return [X, .56 + .03 * off(t), Z]; }, { wait: .25, life: T1 - .15, draw: .3, out: .2, c: mul(electrum.c, 1.5), d: electrum.d }); }
      s.after(.3, () => { const l = s.lamp(x, .5, z, 20, 3.4, T1 - .3); s.during(T1 - .3, (dt, t) => { l.p = 10 + 22 * t; if (Math.random() < dt * 40) { const [X, Z] = at(rnd(-.8, .8), pick([-.4, .4])); s.G.fx.p.one({ x: X, y: .45, z: Z, vy: rnd(.6, 1.6), s: .14, s1: .5, c: [.30, .29, .24], a: .35, life: .8, t: 2, add: 0, lit: 1 }); motes(s, X, .5, Z, 1, { up: 1 }); } }); }); s.after(T1, () => { s.wave(x, z, .8, .3, .4); s.light(x, 1.4, z, 30, 5, .3); s.quake(.35, x, z); for (let i = 0; i < 6; i++) shed(s, 'slab', x + rnd(-.5, .5), .8, z + rnd(-.3, .3), rnd(.22, .36), [rnd(-3, 3), rnd(2, 5), rnd(-3, 3)], { d: [.42, .40, .35] }); grit(s, x, z, 12, { v: [1, 4] }); });
    },
  },
  // forty pairs of boots stand along the line. There is nobody in them, and nobody leaves
  'Hold the Line': {
    pal: [slate, white], trail: false, snd: { cast: [['stone', .7, 1.4], ['slam', .8, .7, .22], ['slam', .5, .75, .30], ['drum', .8, .8, .24]] },
    bless(s, dur) {
      const c = s.c, n = 7, R = 1.42; let turn = c.yaw; for (let i = 0; i < n; i++) { const o = (i - 3) * .43, w = .05 + Math.abs(i - 3) * .065, a = () => turn + o; s.form('sabatons', c.x, 0, c.z, 1.42, { mat: 'metal', d: i % 3 === 1 ? [.50, .49, .47] : i % 3 ? [.40, .42, .47] : [.48, .38, .28], c: mul(white.c, .10), life: 0, wait: w, in: .02, how: 'fade', out: .4, bye: 'burn', tick: (k, u, dt, t) => { k.x = c.x + Math.sin(a()) * R; k.z = c.z + Math.cos(a()) * R; k.yaw = a() + (i % 2 ? .08 : -.10); k.y = Math.max(0, 1 - t / .10) ** 2 * .7 + Math.max(0, Math.sin(t * 5.2 - .2)) ** 24 * .10; } }); s.after(w + .10, () => { grit(s, c.x + Math.sin(a()) * R, c.z + Math.cos(a()) * R, 2, { v: [.4, 1.4] }); }); }
      s.strand('bone', .055, (u) => { const a = turn + (u - .5) * 3.05, r = R + .46; return [c.x + Math.sin(a) * r, .035, c.z + Math.cos(a) * r]; }, { life: 0, draw: .4, out: .4, c: [.60, .57, .50], d: [.40, .38, .34] }); let beat = 1.2; s.quake(.3); return (dt, t) => { let d = c.yaw - turn; d = Math.atan2(Math.sin(d), Math.cos(d)); turn += d * Math.min(1, dt * 3); beat -= dt; if (beat < 0) { beat = 1.208; s.quake(.05); if (Math.random() < .35) s.say([['slam', .16, .8]]); } };
    },
  },
  // six trumpets, and no trumpeters. It is the last call, and it is meant for the other side
  'Shout of Valor': {
    pal: [noon, gore], trail: false, lead: .16, snd: { cast: [['whoosh', .5, .8]], land: [['~tone', .5, 294, 296, .5, 'sawtooth'], ['~tone', .42, 440, 443, .7, 'sawtooth', .10], ['~tone', .36, 587, 591, 1.0, 'sawtooth', .20], ['~hiss', .4, 900, 2200, .8, 2, .1], ['drum', .9, .9]], hit: [['~tone', .3, 420, 260, .16, 'triangle']] },
    mark(s, x, z, r, lead) {
      const c = s.c, n = 6, K = 1.35; s.ring(n, (a, i) => { const w = i * .012, pose = (t) => { const p = t < lead ? .5 * (1 - ease(t / lead)) : 0, kick = t > lead ? .22 * Math.exp(-(t - lead) * 7) * Math.sin((t - lead) * 26 + 1.2) : 0; return { x: c.x + Math.sin(a) * (.62 - kick), y: 1.52 + p, z: c.z + Math.cos(a) * (.62 - kick), yaw: a, pitch: -.12 - p }; }; rig(s, [['heraldtrump', { mat: 'metal', d: GILT, c: mul(noon.c, .12) }], ['trumpcloth', { mat: 'paper', d: i % 2 ? [.27, .028, .022] : [.30, .24, .13], c: [0, 0, 0], at: [0, -.02, .02], sz: 1.15 }]], K, { life: 1.15, wait: w, in: .08, how: 'grow', out: .25, bye: 'burn' }, pose); }, CAM + .26);
    },
    land(s, x, z, r) {
      const n = 6; for (let j = 0; j < 3; j++) s.after(j * .10, () => { s.ring(n, (a) => { const R = .62 + 1.1; s.form('ring', x + Math.sin(a) * R, 1.45, z + Math.cos(a) * R, .34, { mat: 'ghost', dir: [Math.sin(a), -.12, Math.cos(a)], life: .42, in: .02, out: .3, v: [Math.sin(a) * r * 1.7, -.7, Math.cos(a) * r * 1.7], to: 4.6, a: .55 - j * .12, c: mul(noon.c, .75), d: mul(noon.d, .5) }); }, CAM + .26); s.wave(x, z, .8, .3, .5, 1.2); }); s.sigil(x, z, r, { rings: 3, spokes: 6, life: .8, in: .3, how: 'grow', out: .4, spin: 0, c: mul(noon.c, .38), d: noon.d }); s.light(x, 1.7, z, 22, r * 1.3, .4); s.quake(.35, x, z); s.dust(x, .1, z, 18, { flat: true, r: [.4, 1], v: [3, 8], c: [.27, .25, .22] });
    },
    hit(s, u, h) { s.gush(h.x, 1.6, h.z, 6, { v: [1, 4], up: .8 }); s.bits(T.star, h.x, 1.9, h.z, 3, { v: [.3, 1.2], life: .8, s: [.05, .09] }); },
  },
  // he goes up with his hands on the portcullis, and lets it come down
  'Valiant Leap': {
    pal: [white, rust], trail: false, air: .52, high: 2.6, snd: { cast: [['gate', .7, 1.4], ['whoosh', .6, .9]], land: [['gate', 1, .7], ['slam', 1.2, .6], ['anvil', .8, .6, .03]], hit: [['hit', .9, .6], ['anvil', .3, .8]] },
    up(s, x, z) {
      const T0 = .52, K = 2.35, H = (t) => (t < T0 ? lerp(4.6, 0, clamp((t - .18) / (T0 - .18)) ** 2.2) : Math.sin((t - T0) * 60) * .03 * Math.exp(-(t - T0) * 9)), X = x + BX * .95, Z = z + BZ * .95; s.form('fallgate', X, 9, Z, [K * 1.25, K * .86, K], { mat: 'metal', d: [.27, .245, .235], c: mul(white.c, .10), yaw: CAM, life: T0 + 1.05, in: .1, how: 'fade', out: .35, bye: 'burn', tick: (k, u, dt, t) => { k.y = H(t) - .12; } });
      for (const m of [1, -1]) s.strand('chain', .07, (u, t) => [X + RX * m * .82, H(t) + K * .9 + u * 4, Z + RZ * m * .82], { life: T0 + .5, draw: 0, out: .3, c: [.34, .32, .31], d: [.09, .085, .08] }); s.dust(s.c.x, .1, s.c.z, 8, { flat: true, v: [1, 3] });
    },
    land(s, x, z, r) {
      const X = x + BX * .95, Z = z + BZ * .95; s.sigil(x, z, r * 1.05, { rings: 0, fill: 'tiles', life: 1.05, in: .04, out: .6, spin: 0, c: mul(white.c, .42), d: mul(white.d, .5) }); for (let i = -3; i <= 3; i++) { const a = [X + RX * i * .40, Z + RZ * i * .40]; s.after(.02, () => { s.chips(a[0], .06, a[1], 4, { v: [1.5, 5] }); }); s.strand('light', (u) => .05 * (1 - u), (u) => [a[0] - BX * u * r * 1.5, .05, a[1] - BZ * u * r * 1.5], { life: .7, draw: .10, out: .4, c: mul(white.c, .7), d: white.d }); } grit(s, x, z, 22, { v: [3, 8] }); s.wave(x, z, 1.3, .35, .5); s.light(x, 1.4, z, 26, 6, .3); const l = s.lamp(X + BX, 1.6, Z + BZ, 20, 4, .8); s.during(.8, (dt, t) => { l.p = 20 * (1 - t / .8); }); s.quake(.5, x, z);
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 16, { dir: [h.dx, 1, h.dz], cone: .5, v: [3, 9] }); },
  },
  // the table is laid for four, and four come. The fifth chair has always been empty
  'Knights of the Round': {
    pal: [electrum, gore], trail: false, lead: .75, snd: { cast: [['wood', .9, .5], ['wood', .6, .7, .10], ['wood', .5, .9, .17], ['wood', .4, 1.1, .22], ['choir', .8, .8, .2], ['bell', .4, .8, .7]] },
    rise(s, x, z, i) {
      const c = s.c; if (!i) { const X = c.x + BX * 1.75, Z = c.z + BZ * 1.75, life = 1.7, wob = (t) => .30 * Math.exp(-t * 4.5); rig(s, [['roundtable', { mat: 'bone', d: [.255, .165, .10], c: mul(electrum.c, .04) }], ['tablegores', { mat: 'paper', d: [.42, .38, .28], c: [0, 0, 0] }]], 2.7, { life, in: .06, how: 'fade', out: .4, bye: 'burn' }, (t) => ({ x: X, y: Math.max(0, 1 - t / .08) * 1.6, z: Z, yaw: t * 14 * Math.exp(-t * 3.4), pitch: Math.cos(t * 26) * wob(t), roll: Math.sin(t * 26) * wob(t), k: .62 })); s.sigil(X, Z, 2.3, { rings: 1, n: 5, st: 2, band: 'runes', life, in: .3, out: .6, spin: .2, c: mul(electrum.c, .40), d: electrum.d }); grit(s, X, Z, 10, { v: [1.5, 5] }); s.quake(.25); const l = s.lamp(X, 1.7, Z, 13, 4, 1.4); s.during(1.4, (dt, t) => { l.p = 13 * (1 - t / 1.4); }); }
      const yaw = Math.atan2(c.x - x, c.z - z); s.form('siegechair', x, 0, z, 1.45, { mat: 'bone', d: [.22, .13, .075], c: mul(electrum.c, .05), yaw, life: 1.5, in: .14, how: 'rise', out: .4, bye: 'burn' }); s.strand('light', (u) => .05 * (1 - u), (u) => { const a = u * TAU * 1.5; return [x + Math.cos(a) * .4, u * 1.9, z + Math.sin(a) * .4]; }, { wait: .35, life: .7, draw: .35, out: .3, c: mul(electrum.c, 1.1), d: electrum.d }); s.after(.75, () => { s.light(x, 1.2, z, 12, 3, .25); motes(s, x, 1.2, z, 12, { v: [.4, 1.6] }); });
    },
  },
  // everyone he has buried left him a medal. They stand behind him like a peacock's tail, and they clink
  "Hero's Ascension": {
    pal: [noon, azure], trail: false, snd: { cast: [['choir', 1, 1], ['chime', .7, 1.1, .1], ['chime', .6, 1.4, .2], ['chime', .5, 1.7, .3], ['drum', .7, .7]] },
    bless(s, dur) {
      const c = s.c, v = s.hand('R').clone(), n = 5, cols = [[.17, .022, .02], [.035, .055, .13], [.22, .20, .16], [.045, .09, .05], [.13, .045, .12]]; let sway = 0, px = c.x, pz = c.z; for (let i = 0; i < n; i++) { const f = (i - (n - 1) / 2) / ((n - 1) / 2), A = f * 1.36, L = 1.16 - Math.abs(f) * .14, pose = (t) => { const p = c.body.at('chest', v), a = A + Math.sin(t * 2.1 + i * .8) * .025 + sway * .25, S = Math.sin(c.yaw), C = Math.cos(c.yaw), l = Math.sin(a) * .62, h = Math.cos(a) * .52; return { x: p.x - S * .26 + C * l, y: p.y + .12 + h, z: p.z - C * .26 - S * l, yaw: c.yaw, pitch: 0, roll: Math.PI - a, k: 1 }; }; rig(s, [['medal', { mat: 'metal', d: i % 2 ? [.42, .43, .47] : [.40, .28, .11], c: mul(noon.c, .06) }], ['medal', { mat: 'paper', d: cols[i % 5], c: [0, 0, 0], at: [0, .006, .004], sz: [1.10, .44, 1.15] }]], L, { life: 0, wait: .06 * Math.abs(i - 2), in: .3, how: 'pop', out: .5, bye: 'burn' }, pose); }
      on(s, 'laurel', 'head', [0, .20, 0], .78, { mat: 'metal', d: [.48, .34, .12], c: mul(noon.c, .14), in: .4, out: .5, bye: 'burn' }); const l = s.lamp(c.x, 2.2, c.z, 9, 4); s.sigil(c.x, c.z, 1.35, { rings: 1, spokes: 9, life: 0, in: .5, out: .5, spin: .15, at: c, c: mul(noon.c, .26), d: noon.d }); let e = 0; return (dt) => { const vx = (c.x - px) / Math.max(dt, .001), vz = (c.z - pz) / Math.max(dt, .001); px = c.x; pz = c.z; const side = (Math.cos(c.yaw) * vx - Math.sin(c.yaw) * vz) * .06; sway += (Math.max(-.6, Math.min(.6, side)) - sway) * Math.min(1, dt * 5); l.x = c.x - Math.sin(c.yaw) * .7; l.z = c.z - Math.cos(c.yaw) * .7; e -= dt; if (e < 0) { e = rnd(.15, .4); const a = rnd(-1.4, 1.4); s.one(T.flare, c.x - Math.sin(c.yaw) * .3 + Math.cos(c.yaw) * Math.sin(a) * 1.1, 1.5 + Math.cos(a) * 1.0, c.z - Math.cos(c.yaw) * .3 - Math.sin(c.yaw) * Math.sin(a) * 1.1, { s: .22, s1: .03, life: .14 }); } };
    },
    fade(s) { const c = s.c; for (let i = 0; i < 6; i++) shed(s, 'medal', c.x + rnd(-.6, .6), rnd(1.4, 2.2), c.z + rnd(-.6, .6), .7, [rnd(-1, 1), rnd(0, 1), rnd(-1, 1)], { mat: 'metal', d: GILT, land: .05 }); },
  },

  // ================================================================================================ The Sun
  // he gives the lance the spur. It runs down the shaft, burning, and off the end of it into somebody
  'Radiant Thrust': {
    pal: [rust, noon], trail: false, snd: { cast: [['~hiss', .6, 1200, 4600, .16, 3], ['whoosh', .5, 1.3]], hit: [['saw', .5, 1.4], ['hit', .4, 1.2]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), L = b.r + .25, TT = .15, F = (t) => lerp(.35, L, clamp(t / TT) ** .8) + Math.max(0, t - TT) * 1.2, Y = (t) => 1.12 - Math.max(0, t - TT) ** 2 * 5 + Math.sin(clamp(t / TT) * Math.PI) * .10, K = .92;
      s.form('rowel', b.x, 1.1, b.z, K, { mat: 'metal', d: [.50, .42, .34], c: mul(rust.c, .8), life: .42, in: .03, out: .10, how: 'grow', bye: 'burn', tick: (k, u, dt, t) => { const f = F(t); k.x = b.x + dx * f; k.y = Y(t); k.z = b.z + dz * f; k.yaw = b.yaw + HALF; k.pitch = 0; k.roll = -t * 34; } }); s.form('rowel', b.x, 1.1, b.z, K * 1.03, { mat: 'ember', c: mul(rust.c, .42), d: mul(rust.d, .5), life: .34, in: .03, out: .12, tick: (k, u, dt, t) => { const f = F(t); k.x = b.x + dx * f; k.y = Y(t); k.z = b.z + dz * f; k.yaw = b.yaw + HALF; k.roll = -t * 34; } });
      s.strand('flame', (u) => .20 * u ** .6, (u, t) => { const f = lerp(.3, F(t), u); return [b.x + dx * f, Y(t) - .10 + Math.sin(u * 14 - t * 30) * .04, b.z + dz * f]; }, { life: .32, draw: 0, out: .18, c: mul(rust.c, 1.2), d: rust.d }); s.during(.30, (dt, t) => { const f = F(t); for (let i = 0; i < 2; i++) s.G.fx.p.one({ x: b.x + dx * f, y: Y(t) - .35, z: b.z + dz * f, vx: -dx * rnd(2, 6) + rnd(-1, 1), vy: rnd(1, 4), vz: -dz * rnd(2, 6) + rnd(-1, 1), s: .05, c: noon.c, life: rnd(.2, .45), t: T.spark, st: .10, g: 10 }); });
    },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 11, { dir: [-h.dx * .4, 1, -h.dz * .4], cone: .4, v: [3, 8] }); s.light(h.x, h.y, h.z, 8, 2.2, .10); },
  },
  // the brass off the horse's brow. It has turned aside the evil eye for thirty years, and now it is thrown at one
  'Shield Disc': {
    pal: [tallow, verdi], trail: false, fast: 15, snd: { cast: [['chime', .7, .7], ['whoosh', .5, 1.4]], hit: [['bell', .4, 1.7], ['slash', .4, 1.2]] },
    shot(s, q) {
      const K = .95, Q = new THREE.Quaternion(), QB = new THREE.Quaternion(), F = s.fly(q, 'horsebrass', K, { mat: 'metal', d: BRASS, c: mul(tallow.c, .28), face: 0, on: (k, t) => { k.x = q.x; k.y = q.y; k.z = q.z; k.q = Q.setFromEuler(EU.set(0, Math.atan2(q.vx, q.vz) + HALF, .35, 'YXZ')).multiply(QB.setFromEuler(EU.set(0, 0, -t * 15))); } }), S = s.strand('silk', (u) => .10 * (1 - u * .5), (u, t) => { const v = Math.hypot(q.vx, q.vz) || 1, f = u * 1.15; return [q.x - q.vx / v * f, q.y + .1 + Math.sin(u * 8 - t * 18) * .12 * u, q.z - q.vz / v * f]; }, { life: 0, draw: 0, out: .15, c: [.34, .04, .03], d: [.12, .012, .01], }); tied(s, q, F, S); let e = 0; q.tick = (dt) => { e -= dt; if (e < 0) { e = .05; s.one(T.flare, q.x + rnd(-.3, .3), q.y + rnd(-.3, .3), q.z + rnd(-.3, .3), { s: .22, s1: .04, life: .12 }); } };
    },
    turn(s, q) { s.say([['bell', .6, 1.5]], q.x, q.z); s.sigil(q.x, q.z, .95, { rings: 1, spokes: 12, life: .7, in: .06, how: 'grow', out: .45, spin: 1, c: mul(tallow.c, .6), d: tallow.d }); s.light(q.x, q.y, q.z, 12, 3, .15); },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 9, { dir: [h.dx, .6, h.dz], cone: .5, v: [2, 8] }); s.arc('gold', { x: h.x, y: h.y, z: h.z, yaw: Math.atan2(h.dx, h.dz), r: .9, w: .35, from: -120, to: 120, roll: .6, life: .3, c: mul(tallow.c, .8), d: tallow.d }); },
    wall(s, q) { s.bits(T.spark, q.x, q.y, q.z, 12, { v: [2, 7], st: .1, s: [.02, .05], life: .4, g: 8 }); }, die(s, q) { shed(s, 'horsebrass', q.x, q.y, q.z, .95, [q.vx * .12, 2, q.vz * .12], { mat: 'metal', d: BRASS, land: .10 }); },
  },
  // five of the old troop ride out abreast. What one sees of them is what the light catches: the mask, the mane, the point
  'Sunlance Volley': {
    pal: [dawn, noon], trail: false, fast: 11.5, snd: { cast: [...NEIGH(.4), ['wood', .8, .7], ['wood', .7, .9, .07], ['wood', .8, .75, .14], ['wood', .7, .95, .21], ['choir', .5, 1.2]], hit: [['hit', .7, .8], ['bone', .3, .9]] },
    shot(s, q) {
      const K = 1.12, ph = q.i * 1.3, dir = () => Math.atan2(q.vx, q.vz), lift = (t) => Math.abs(Math.sin(t * 11 + ph)) * .16; const L = []; for (const [sh, o] of [['chamfron', { mat: 'metal', d: [.50, .47, .42], c: mul(dawn.c, .22) }], ['glb:light_lance', { mat: 'metal', d: [.80, .78, .72], c: mul(dawn.c, .3), lance: 1 }]]) L.push(s.fly(q, sh, K, { ...o, face: 0, linger: .16, bye: 'burn', on: (k, t) => { const y = dir(), S = Math.sin(y), C = Math.cos(y), g = o.lance ? .30 : 0, l = o.lance ? .30 : 0; k.x = q.x + S * g + C * l; k.z = q.z + C * g - S * l; k.y = 1.12 + lift(t) - (o.lance ? .16 : 0); k.s = o.lance ? .95 : K; if (o.lance) k.q = along(y, 0, HALF - .04); else { k.q = null; k.yaw = y; k.pitch = .10 + Math.sin(t * 22 + ph) * .10; } } }));
      for (const [h, w, len, m] of [[.40, .15, 1.25, 'flame'], [.10, .09, 1.0, 'light']]) L.push(s.strand(m, (u) => w * (1 - u * .85), (u, t) => { const y = dir(), f = -.25 - u * len, a = Math.sin(u * 7 - t * 16 + ph) * .14 * u; return [q.x + Math.sin(y) * f + Math.cos(y) * a, 1.15 + h - u * .25 + lift(t), q.z + Math.cos(y) * f - Math.sin(y) * a]; }, { life: 0, draw: .05, out: .2, c: mul(dawn.c, m === 'flame' ? .8 : .5), d: dawn.d })); let e = 0; q.tick = (dt) => { e -= dt; if (e < 0) { e = .09; grit(s, q.x, q.z, 1, { v: [.4, 1.5] }); s.sigil(q.x, q.z, .26, { rings: 1, life: .6, in: 0, out: .4, c: mul(dawn.c, .6), d: dawn.d }); } }; const l = s.lamp(q.x, 1.3, q.z, 5, 2.4), old = q.tick; q.tick = (dt) => { old(dt); l.x = q.x; l.z = q.z; }; tied(s, q, ...L, l);
    },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 12, { dir: [h.dx, .4, h.dz], cone: .3, v: [4, 10] }); s.chips(h.x, h.y, h.z, 3, { c: [.55, .48, .36] }); },
    die(s, q) { motes(s, q.x, 1.2, q.z, 16, { v: [.5, 2.5] }); s.bits(T.ember, q.x, 1.2, q.z, 8, { v: [1, 4] }); }, wall(s, q) { this.die(s, q); s.chips(q.x, 1, q.z, 6); },
  },
  // the wall as it was before the war, and in every window of it the lamp that was always left burning
  'Holy Bastion': {
    pal: [white, tallow], trail: false, snd: { cast: [['choir', .6, .9]], land: [['stone', 1.1, .7], ['stone', 1, .8, .10], ['bell', .5, 1, .2]], hit: [['~hiss', .4, 1800, 3600, .12, 3]] },
    field(s, f) {
      const c = s.c, yaw = Math.atan2(f.x - c.x, f.z - c.z), n = Math.round(yaw / HALF * 0) || 0, face = (() => { const [dx, dz] = fwd(s); return Math.atan2(dx, dz); })() + n, K = 1.14; rig(s, [['rampart', { mat: 'stone', d: f.i % 2 ? [.43, .405, .35] : [.395, .38, .335], c: mul(white.c, .06) }]], K, { life: 0, in: .28, how: 'rise', out: .4, bye: 'burn' }, { x: f.x, y: 0, z: f.z, yaw: face }); rig(s, [['rampartglow', { mat: 'aura', c: mul(tallow.c, 1.4), d: mul(tallow.d, 1.4), wait: .26 }]], K, { life: 0, in: .3, how: 'fade', out: .3 }, { x: f.x, y: 0, z: f.z, yaw: face });
      for (const m of [1, -1]) s.strand('smoke', (u) => .10 + u * .55, (u) => [f.x + Math.sin(face) * m * u * 1.35, lerp(.55, .04, u) * 1.0, f.z + Math.cos(face) * m * u * 1.35], { life: 0, wait: .3, draw: .25, out: .3, c: mul(tallow.c, .30), d: mul(tallow.d, .5), a: .5 }); grit(s, f.x, f.z, 6); s.quake(.08, f.x, f.z); const l = f.i % 2 === 0 ? s.lamp(f.x + Math.sin(face) * .5, .8, f.z + Math.cos(face) * .5, 6, 2.6) : null; let e = rnd(0, .6); return (dt, t) => { if (l) l.p = 5.5 + Math.sin(t * 11 + f.i) * .7; e -= dt; if (e < 0) { e = rnd(.4, .9); motes(s, f.x + rnd(-.4, .4), rnd(.4, 1.3), f.z + rnd(-.4, .4), 1); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 6, { v: [2, 6] }); s.bits(T.ember, h.x, h.y, h.z, 3, { v: [.5, 2], life: .5 }); },
  },
  // he comes down through the roof of the king's own tent, and it opens all round him in eight pieces
  'Phalanx Leap': {
    pal: [rose, tallow], trail: false, air: .5, high: 2.9, snd: { cast: [['silk', .8, .8], ['jump', .6, .8]], land: [['silk', 1.1, .6], ['slam', 1, .8], ['wood', .8, .7, .05], ['~hiss', .7, 700, 3200, .35, 1.4]], hit: [['hit', .8, .7], ['silk', .3, 1]] },
    up(s, x, z) { const T0 = .5, K = 1.7; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; for (const [sh, d] of [['tentgore', i % 2 ? [.27, .24, .19] : [.19, .026, .026]], ['tentstripe', i % 2 ? [.19, .026, .026] : [.27, .24, .19]]]) s.form(sh, x, 0, z, [K, K * 1.35, K], { mat: 'paper', d, c: [0, 0, 0], yaw: a, life: T0 + .03, wait: 0, in: .16, how: 'grow', out: .01 }); } for (const m of [0]) s.form('tentpole', x, 0, z, [1.5, 2.75, 1.5], { mat: 'bone', d: [.24, .165, .085], c: [.02, .01, 0], life: T0 + .04, in: .12, how: 'tall', out: .02 }); s.dust(s.c.x, .1, s.c.z, 8, { flat: true, v: [1, 3] }); },
    land(s, x, z, r) {
      const K = 1.7, Q = Array.from({ length: 16 }, () => new THREE.Quaternion()); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, sp = rnd(.9, 1.1); [['tentgore', i % 2 ? [.27, .24, .19] : [.19, .026, .026]], ['tentstripe', i % 2 ? [.19, .026, .026] : [.27, .24, .19]]].forEach(([sh, d], j) => s.form(sh, x, 0, z, [K, K * 1.35, K], { mat: 'paper', d, c: mul(rose.c, .02), life: 1.05, in: 0, out: .35, bye: 'burn', tick: (k, u, dt, t) => { const e = ease(clamp(t / .38)) * sp, D = e * r * .72; k.x = x + Math.sin(a) * D; k.z = z + Math.cos(a) * D; k.y = Math.sin(clamp(t / .45) * Math.PI) * .75 + .06; k.s = [K, K * lerp(1.35, .35, clamp(t / .4)), K * lerp(1, .85, e)]; k.q = Q[i * 2 + j].setFromEuler(EU.set(-1.5 * Math.sin(clamp(t / .5) * Math.PI) * .75, a, Math.sin(t * 11 + i) * .22 * (1 - u), 'YXZ')); } })); s.after(.05 + i * .008, () => { shed(s, 'tentpole', x + Math.sin(a) * .8, .9, z + Math.cos(a) * .8, 1.15, [Math.sin(a) * rnd(4, 6), rnd(2, 4), Math.cos(a) * rnd(4, 6)], { mat: 'bone', d: [.34, .24, .12], land: .06, spin: [rnd(-6, 6), 0, rnd(-6, 6)] }); }); }
      s.wave(x, z, 1.2, .35, .45); s.quake(.5, x, z); s.light(x, 1.3, z, 24, r * 1.6, .3, { p: 1 }); grit(s, x, z, 20, { v: [3, 9] }); s.sigil(x, z, r * .9, { rings: 2, n: 8, st: 1, life: .9, in: .04, out: .5, spin: 0, c: mul(rose.c, .35), d: rose.d });
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 14, { dir: [h.dx, .9, h.dz], cone: .5, v: [3, 9] }); },
  },
  // every lance broken in the lists since the lists were opened. They were blunt then
  'Spear Rain': {
    pal: [azure, rose], trail: false, lead: .30, snd: { cast: [['choir', .4, 1.4], ['drum', .7, 1.1], ['drum', .6, 1.2, .15]], land: [['wood', .5, 1.2], ['arrowhit', .5, .6]], hit: [['wood', .4, 1.5], ['squelch', .3, 1]] },
    over(s, x, z, r, dur) { s.sigil(x, z, r, { rings: 2, band: 'dash', life: dur + .7, in: .3, out: .5, spin: .1, c: mul(azure.c, .35), d: azure.d }); },
    mark(s, x, z, r, lead, i) {
      const K = rnd(1.55, 1.95), lean = rnd(.10, .32), a = rnd(0, TAU), dir = [Math.sin(a) * lean, -1, Math.cos(a) * lean], top = 7, hue = [[.32, .035, .03], [.05, .10, .24], [.07, .17, .09], [.40, .30, .09]][i % 4], life = lead + rnd(1.1, 1.8), put = (k, u, dt, t) => { const h = t < lead ? lerp(top, K * .80, (t / lead) ** 1.4) : K * .80; k.x = x - dir[0] * h; k.z = z - dir[2] * h; k.y = h; const q = t > lead ? Math.sin((t - lead) * 60) * .09 * Math.exp(-(t - lead) * 7) : 0; k.dir = [dir[0] + q, -1, dir[2]]; k.roll = a; };
      s.form('brokenlance', x, top, z, K, { mat: 'bone', d: [.50, .43, .32], c: [.02, .02, .02], life, in: .04, how: 'fade', out: .4, bye: 'burn', tick: put }); s.form('lancepaint', x, top, z, K, { mat: 'paper', d: hue, c: [0, 0, 0], life, in: .04, how: 'fade', out: .4, bye: 'burn', tick: put });
    },
    land(s, x, z, r, i) { s.chips(x, .2, z, 7, { c: [.44, .36, .25], v: [1.5, 6] }); grit(s, x, z, 3); s.gush(x, .3, z, 3); s.sigil(x, z, .6, { rings: 0, fill: 'cracks', life: .9, in: .03, out: .6, spin: 0, c: mul(azure.c, .3), d: azure.d }); if (i % 3 === 0) { s.quake(.14, x, z); s.light(x, .7, z, 10, 2.8, .12); } },
    hit(s, u, h) { s.gush(h.x, 1.3, h.z, 10, { up: 1.2, v: [2, 7] }); s.chips(h.x, 1.2, h.z, 3, { c: [.44, .36, .25] }); },
  },
  // the troop rides over the place. One sees only the legs, up to where the light stops
  'Solar Lancestorm': {
    pal: [noon, dawn], trail: false, lead: .20, snd: { cast: [...NEIGH(.6, .7), ...NEIGH(.4, .9, .5), ['choir', .7, .9], ['thunder', .6, .5, .1]], land: [['wood', .7, .5], ['slam', .5, 1.1]], hit: [['hit', .7, .6], ['bone', .5, .7]] },
    over(s, x, z, r, dur) { const a0 = s.c.yaw; s._way = a0; s.sigil(x, z, r, { rings: 1, band: 'waves', life: dur + .6, in: .3, out: .5, spin: 0, c: mul(noon.c, .26), d: noon.d }); s.every(dur, .12, () => { grit(s, x + rnd(-r, r) * .7, z + rnd(-r, r) * .7, 2, { v: [1, 3], dir: [Math.sin(a0), .3, Math.cos(a0)], cone: .4 }); }); const l = s.lamp(x, 3.2, z, 10, r * 1.6, dur + .3); s.during(dur, (dt, t) => { l.p = 7 + 5 * Math.abs(Math.sin(t * 9)); }); s.quake(.4, x, z); },
    mark(s, x, z, r, lead, i) {
      const yaw = (s._way ?? s.c.yaw) + rnd(-.12, .12), K = rnd(1.65, 1.95), dx = Math.sin(yaw), dz = Math.cos(yaw), life = lead + .34, g = i % 2; for (const [mat, k0, o] of [['bone', 1, { d: g ? [.24, .20, .165] : [.13, .095, .075], c: mul(noon.c, .20) }], ['aura', 1.05, { c: mul(noon.c, .16), d: mul(noon.d, .1) }]]) s.form('trooperleg', x, 4, z, K * k0, { mat, ...o, yaw, life, in: .07, how: 'fade', out: .16, bye: 'fade', tick: (k, u, dt, t) => { const q = clamp(t / lead), w = clamp((t - lead) / .34), f = t < lead ? lerp(-1.1, 0, q) : w * .75; k.x = x + dx * f; k.z = z + dz * f; k.y = t < lead ? 1.5 * Math.cos(q * HALF) ** .8 : w * w * 1.9; k.pitch = t < lead ? lerp(-.95, .10, q ** 1.6) : lerp(.10, .85, w); } });
      s.strand('light', (u) => .20 * (1 - u) + .02, (u, t) => { const q = clamp(t / lead); return [x + dx * lerp(-1.1, 0, q) * (1 - u * .2), 1.35 * K * .8 + u * 1.7, z + dz * lerp(-1.1, 0, q) * (1 - u * .2)]; }, { life: lead + .16, draw: 0, out: .15, c: mul(noon.c, .30), d: mul(noon.d, .4) });
    },
    land(s, x, z, r, i) { const yaw = s._way ?? s.c.yaw; s.form('shoeprint', x, .035, z, .85, { mat: 'ember', c: mul(noon.c, .9), d: noon.d, pitch: -HALF, yaw: yaw + Math.PI, life: 1.1, in: .02, how: 'fade', out: .7 }); s.chips(x, .08, z, 6, { v: [2, 6] }); grit(s, x, z, 3, { v: [1, 3.5] }); s.bits(T.spark, x, .1, z, 5, { v: [2, 6], up: 1, st: .1, s: [.02, .05], g: 9, life: .35 }); if (i % 2 === 0) s.quake(.16, x, z); if (i % 4 === 0) s.light(x, .6, z, 12, 3, .12); },
    hit(s, u, h) { s.gush(h.x, 1, h.z, 13, { dir: [h.dx, .5, h.dz], cone: .6, v: [3, 8] }); if (Math.random() < .3) s.G.gibs?.meat(h.x, .8, h.z, 1, h.dx, h.dz, .8); },
  },
  // the gate that fell. He carries it on his back now, both leaves of it, and it stands open, and it is day in there
  'Paragon Form': {
    pal: [electrum, white], trail: false, snd: { cast: [['gate', 1.2, .5], ['choir', 1, .7, .1], ['bell', .7, .6, .3], ['slam', .9, .6, .35]] },
    bless(s, dur) {
      const c = s.c, v = s.hand('R').clone(), K = 1.72; let sw = 0, w = 0, last = 0; const open = (t) => (t < .35 ? .15 : lerp(.15, .62, ease(clamp((t - .35) / .35)))) + Math.sin(t * 1.7) * .05 + sw * .5; for (const m of [1, -1]) rig(s, [['gateleaf', { mat: 'bone', d: [.20, .125, .072], c: mul(electrum.c, .06), at: [m * .07, 0, 0], rot: (t) => [0, m > 0 ? open(t) : Math.PI - open(t), 0], sz: [1, 1, m] }], ['gateiron', { mat: 'metal', d: [.24, .25, .28], c: mul(electrum.c, .12), at: [m * .07, 0, 0], rot: (t) => [0, m > 0 ? open(t) : Math.PI - open(t), 0], sz: [1, 1, m] }]], K, { life: 0, in: .3, how: 'slam', out: .5, bye: 'burn' }, () => { const p = c.body.at('chest', v); return { x: p.x + BX * .42, y: p.y - .55, z: p.z + BZ * .42, yaw: CAM + Math.sin(c.yaw - CAM) * .35, pitch: -.24 }; });
      s.strand('light', (u) => .20 * Math.sin(u * Math.PI) ** .5, (u) => { const p = c.body.at('chest', v); return [p.x + BX * (.40 + u * .40), p.y - .5 + u * 1.6, p.z + BZ * (.40 + u * .40)]; }, { life: 0, wait: .3, draw: .3, out: .3, c: mul(white.c, 1.0), d: electrum.d }); const l = s.lamp(c.x, 2, c.z, 9, 4); s.sigil(c.x, c.z, 1.3, { rings: 2, band: 'keys', life: 0, in: .5, out: .5, spin: -.12, at: c, c: mul(electrum.c, .28), d: electrum.d });
      s.beatW = () => { w = 1; }; let e = 0; return (dt) => { w = Math.max(0, w - dt * 1.8); sw = Math.sin(w * Math.PI) * .9; l.x = c.x + BX * .3; l.z = c.z + BZ * .3; e -= dt; if (e < 0) { e = .1; motes(s, c.x + BX * .4 + rnd(-.5, .5), rnd(1, 2.4), c.z + BZ * .4 + rnd(-.5, .5), 1, { v: [.2, .8] }); } };
    },
    pulse(s, r) { const c = s.c, x = c.x, z = c.z; s.beatW?.(); s.say([['gate', .35, .7], ['~hiss', .4, 500, 1800, .4, 1.5]], x, z); s.sigil(x, z, r, { rings: 1, spokes: 14, life: .6, in: .25, how: 'grow', out: .3, spin: 0, c: mul(electrum.c, .36), d: electrum.d }); s.wave(x, z, .35, .25, .4); s.light(x, 1.4, z, 11, r, .3); s.ring(10, (a) => { s.bits(T.glow, x + Math.sin(a) * .8, .8, z + Math.cos(a) * .8, 2, { dir: [Math.sin(a), .05, Math.cos(a)], cone: .1, v: [5, 8], s: [.04, .08], st: .12, life: .4 }); }); },
    fade(s) { const c = s.c; grit(s, c.x, c.z, 10); for (let i = 0; i < 5; i++) shed(s, 'slab', c.x + rnd(-.6, .6), rnd(.8, 2), c.z + rnd(-.6, .6), [.10, .30, .34], [rnd(-2, 2), 1, rnd(-2, 2)], { mat: 'bone', d: OAK }); },
  },
  // the road out. It is straight and it is white, and they are all riding home on it
  'Final Lance': {
    pal: [white, azure], trail: false, snd: { cast: [['~tone', .5, 147, 147, 1.8, 'sine'], ['choir', 1.1, .75], ['choir', .8, 1.12, .4], ['wood', .7, .6, .1], ['wood', .7, .7, .2], ['wood', .7, .6, .3], ['wood', .7, .7, .4], ['wood', .6, .6, .5], ['wood', .6, .7, .6]], hit: [['hit', .5, .9]] },
    clip: G(1.6, [[.26, 'cast']], [[.24, { chest: [-12, 0, 0], spine: [-6, 0, 0], aL: [.98, .06, -.18], fL: [.90, .34, .24], hL: [.70, .60, .30], aR: [.86, .46, .10], fR: [.24, .95, .14], hR: [.0, 1, .02], root: [0, .03, -.04], kL: [.16, 0, .04], kR: [.18, 0, -.06], head: [-16, 0, 0], neck: [-6, 0, 0] }, 'o'], [.80, { chest: [-15, 5, 0], aL: [.96, .16, -.22], aR: [.84, .52, .10], head: [-10, 16, 0] }], [1.6, { chest: [-12, -4, 0], aL: [.98, .06, -.18], aR: [.86, .46, .10], head: [-16, -8, 0] }]], { loop: true }),
    from(s) { const [x, z] = s.ahead(.7); return (s._f ||= new THREE.Vector3()).set(x, 1.0, z); },
    beam(s, b) {
      const side = () => [Math.cos(b.yaw), -Math.sin(b.yaw)], at = (f, o, y) => { const [sx, sz] = side(); return [b.from[0] + Math.sin(b.yaw) * f + sx * o, y, b.from[2] + Math.cos(b.yaw) * f + sz * o]; };
      s.strand('light', (u) => .62 * clamp(u * 7) * (1 - u * .15), (u) => at(u * (b.len - .6), 0, .05), { life: 0, draw: .18, out: .25, c: mul(white.c, .42), d: mul(white.d, .5) }); for (const m of [1, -1]) { s.strand('light', .055, (u) => at(u * (b.len - .6), m * .74, .08), { life: 0, draw: .18, out: .25, c: mul(white.c, .75), d: azure.d }); }
      const n = 9; for (let i = 0; i < n; i++) { const o = (i % 3 - 1) * .50, ph = i * 1.9, v = 11.5 + (i % 2), w = .05 + i * .15; s.form('trooper', 0, -9, 0, 1.55, { mat: i % 2 ? 'ghost' : 'bone', d: i % 2 ? mul(white.d, .45) : [.40, .365, .30], c: mul(white.c, i % 2 ? .45 : .22), wait: w, life: Math.min(.95, b.dur - w), in: .10, how: 'fade', out: .16, bye: 'fade', tick: (k, u, dt, t) => { const f = t * v, p = at(Math.min(f, b.len), o, Math.abs(Math.sin(t * 9 + ph)) * .17); k.x = p[0]; k.y = p[1]; k.z = p[2]; k.yaw = b.yaw; k.pitch = Math.sin(t * 18 + ph) * .09; k.a = f > b.len - .8 ? Math.max(0, (b.len - f) / .8) : 1; } }); }
      const l = s.lamp(b.to[0], 1.4, b.to[2], 24, 5.5), l2 = s.lamp(b.from[0], 1.4, b.from[2], 12, 4); let e = 0; s.quake(.4); return (dt, t) => { const g = (t * 11) % Math.max(2, b.len), p = at(g, 0, 1.3); l.x = p[0]; l.z = p[2]; l2.x = b.from[0]; l2.z = b.from[2]; e -= dt; if (e < 0) { e = .05; const f = rnd(.3, b.len - .5), q = at(f, rnd(-.7, .7), .1); motes(s, q[0], rnd(.1, 1.2), q[2], 2, { v: [.5, 2], up: .8 }); s.dust(q[0], .1, q[2], 1, { c: [.36, .34, .30], v: [.5, 2], a: [.15, .3] }); if (Math.random() < .4) s.quake(.06); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 8, { dir: [h.dx, .5, h.dz], cone: .4, v: [3, 9] }); },
  },
});

/** Nobody of the order has a horse any more. They ride what they have: five carved tombs come up out of the floor behind him and plough through the room, the stone knights sitting up on them with the lance down, the lion still at their feet and the candles still burning. */
export const signature = voiced({
  pal: [noon, azure], snd: { land: [['stone', 1.3, .45], ['slam', .9, .5, .04], ['stone', 1, .6, .14], ['~hiss', 1.0, 170, 520, 1.15, .7], ['stone', 1, .5, .32], ['~tone', .26, 196, 197, .30, 'sawtooth', .02], ['~tone', .30, 294, 292, .80, 'sawtooth', .26], ['stone', .9, .55, .55], ['slam', .8, .42, 1.02]], hit: [['slam', .5, .8], ['bone', .6, .7], ['gib', .4, .8]] },
  /** The Order's war banner on a pole on his back: it is let out by a hand's breadth with every bit of Valor, and when it is all out it burns, and they come. */
  worn(s) {
    const c = s.c, B = warbanner(s), l = s.lamp(c.x, 2.6, c.z, 0, 3.4), v = new THREE.Vector3(); let was = 0, ride = 0, e = 0; const gilt = (p, k) => s.bits(T.glow, p.x, p.y, p.z, k, { c: mul(noon.c, 1.3), v: [.2, .6], up: 1.3, s: [.028, .045], st: .05, life: [.35, .7] }), run = (dt, t, n, need) => {
      if (n < was && was >= need) ride = 1.25; ride = Math.max(0, ride - dt); const full = n >= need || ride > 0, f = ride > 0 ? 1 : n / need; B.step(dt, f, full); l.x = c.x; l.z = c.z; l.p += ((full ? 1.5 : f * 1.0) - l.p) * Math.min(1, dt * 8);
      if (n > was) for (let i = 0; i < 3; i++) { const p = B.hem((i + .5) / 3, v); gilt(p, 1); }      // it glints where it is let out
      if (full && (e -= dt) < 0) { e = .17; gilt(rnd(0, 1) < .6 ? B.hem(rnd(0, 1), v) : B.at(rnd(0, 1) < .5 ? 0 : 1, rnd(.45, 1), v), 1); } was = n;      // off its edges, never over the V
    }; run.fallen = (dt) => { l.p *= Math.exp(-3 * dt); was = ride = 0; B.step(dt); }; return run;      // it goes down with him, as far out as it was
  },
  /** Five of them in a wedge from behind him, dir a, over dur seconds at v metres a second. */
  ride(s, x, z, a, v = 15, dur = 1.15) {
    const dx = Math.sin(a), dz = Math.cos(a), C = s.clock(dur, .1), K = 1.44; for (let i = -2; i <= 2; i++) {
      const bk = 3 + Math.abs(i), o = i * 1.35, p0 = i * 1.7, d0 = -bk - .6, at = (t) => { const d = v * t - bk, up = 1 - (1 - clamp(t / .16)) ** 2, dn = clamp((t - dur + .22) / .22) ** 2; return [x + dx * d + dz * o, lerp(-2.1, -.10, up) - dn * 2.2 + Math.abs(Math.sin(t * 19 + p0)) * .10, z + dz * d - dx * o, -.10 * (1 - dn * 2.5) + Math.sin(t * 19 + p0) * .045]; }, pose = () => { const p = at(C.t); return { x: p[0], y: p[1], z: p[2], yaw: a + Math.sin(C.t * 11 + p0) * .03, pitch: p[3], roll: Math.sin(C.t * 15 + p0) * .035 }; }, base = { life: dur + .9, in: 0, out: .02 }, g = rnd(.85, 1.15), ST = { mat: 'stone', d: mul(i ? [.125, .130, .145] : [.17, .145, .10], g), c: mul(noon.c, .02) }, dead = (k) => { if (C.over) k.y = -9; };
      rig(s, [['ridetomb', { ...ST, sz: [.90, 1, 1], on: dead }], ['tomblion', { ...ST, c: [0, 0, 0], d: mul([.28, .255, .21], g), sz: 1.12, at: [0, .62, -.02], on: dead }], ['tombpricket', { mat: 'bone', d: [.62, .54, .38], c: mul(noon.c, .05), on: dead }], ['tombknight', { ...ST, c: [0, 0, 0], d: mul(i ? [.34, .315, .265] : [.40, .315, .16], g), sz: 1.42, at: [0, .62, -.16], rot: (t) => [-.9 * Math.exp(-C.t * 9), 0, 0], on: dead }], ['couched', { mat: 'metal', d: i % 2 ? [.24, .03, .026] : [.05, .08, .20], c: mul(noon.c, .10), at: [-.31, .96, -.10], rot: () => [HALF - .04 - .9 * Math.exp(-C.t * 8), 0, 0], sz: 1.45, on: dead }],
        ['pavingwedge', { mat: 'stone', d: [.20, .19, .175], c: [0, 0, 0], sz: .82, at: [0, .06, 1.04], rot: () => [-.45 + Math.sin(C.t * 31 + p0) * .22, 0, Math.sin(C.t * 23 + p0) * .12], on: dead }], ...[[-1, -.9], [1, -.9], [-1, .9], [1, .9]].map(([e, f]) => ['wickflame', { mat: 'plasma', c: mul(tallow.c, 1.5), d: tallow.d, at: [e * .37, .88, f], rot: () => [-1.05, 0, 0], on: (k, t, dt, Z) => { k.s = [Z * .55, Z * rnd(.55, .85), Z * .55]; dead(k); } }])], K, base, pose);
      // the furrow, and what the plough has thrown to its sides
      s.form('furrow', x, -9, z, 1, { mat: 'stone', d: [.105, .080, .058], c: [0, 0, 0], life: dur + 1.7, in: 0, out: .7, bye: 'burn', yaw: a, tick: (k) => { const d = v * Math.min(C.t, dur - .06) - bk - .2, l = Math.max(.05, d - d0); k.x = x + dx * (d0 + l / 2) + dz * o; k.z = z + dz * (d0 + l / 2) - dx * o; k.y = .012; k.s = [1.25, .12, l]; } });
    }
    let e = 0, n = 0; s.during(dur - .1, (dt, t) => { if ((e -= dt) > 0) return; e = .05; for (let j = 0; j < 2; j++) { const i = [0, -2, 1, -1, 2][n++ % 5], m = rnd(0, 1) < .5 ? 1 : -1, o = i * 1.35 + m * .62, d = v * t - 3 - Math.abs(i) + rnd(-.2, 1.2), X = x + dx * d + dz * o, Z = z + dz * d - dx * o; if (d < -2.5) continue; s.form('slab', X, .1, Z, rnd(.24, .42), { mat: 'stone', d: mul([.24, .23, .21], rnd(.8, 1.2)), c: [0, 0, 0], v: [dz * m * rnd(.8, 2) + dx * 2, rnd(2.5, 5), -dx * m * rnd(.8, 2) + dz * 2], g: 15, spin: [rnd(-6, 6), rnd(-5, 5), rnd(-6, 6)], land: .07, life: rnd(1.5, 2.1), in: 0, out: .5, bye: 'burn' }); grit(s, X, Z, 2, { v: [.5, 2.4] }); s.chips(X, .1, Z, 2, { v: [2, 6] }); s.bits(T.spark, X, .1, Z, 2, { c: tallow.c, v: [2, 6], g: 9, s: [.015, .035], life: .35 }); } s.quake(.16); }); const l = s.lamp(x, 3.4, z, 7, 7, dur); s.during(dur, (dt, t) => { l.x = x + dx * (v * t - 3); l.z = z + dz * (v * t - 3); });
  },
  land(s, x, z) { s.wave(x, z, .8, .3, .4); },
  hit(s, u, h) { const y = Math.atan2(h.dx, h.dz); s.gush(h.x, h.y, h.z, 20, { dir: [h.dx, .7, h.dz], cone: .5, v: [4, 11] }); s.G.stage.gore.splat(u.x + h.dx * 1.2, u.z + h.dz * 1.2, 1.0, 3.2, y, 4 + (Math.random() * 3 | 0), .95); s.pool(u.x, u.z, 1.3, .85); s.chips(h.x, .6, h.z, 5, { c: [.34, .32, .28] }); s.light(h.x, h.y, h.z, 9, 2.4, .1); },
});

/** The town clock was a sundial. It is drawn on the floor again, the shadow goes round to noon, and at noon the lance comes down along it. */
export const ultimate = voiced({
  pal: [white, slate], snd: { cast: [['stone', .8, .6], ...[0, 1, 2, 3, 4, 5].map((i) => ['iron', .5, .9 + i * .06, i * .11]), ['~tone', .25, 98, 196, .75, 'triangle']], land: [['bell', 1.4, .5], ['slam', 1.3, .6], ['stone', 1.1, .5, .05], ['~hiss', .8, 5200, 300, .8, .8]], hit: [['hit', .9, .6], ['gib', .5, .9]] },
  mark(s, x, z, r, lead) {
    const K = r * .98, turn = (t) => 2.35 * (1 - ease(clamp(t / (lead * .92)))), noonYaw = CAM + Math.PI; s.sigil(x, z, r, { rings: 2, n: 60, band: 'dash', life: lead + 1.9, in: .16, out: .9, spin: 0, c: mul(white.c, .42), d: mul(slate.d, .6) });
    s.form('dialhours', x, .08, z, [K, 1, K], { mat: 'paper', d: [.40, .36, .27], c: mul(white.c, .14), yaw: noonYaw, life: lead + 2.0, in: .2, how: 'fade', out: .9, bye: 'burn' }); s.form('gnomon', x, 0, z, 2.7, { mat: 'metal', d: [.40, .30, .13], c: mul(white.c, .10), yaw: noonYaw, life: lead + .10, in: .18, how: 'rise', out: .05, bye: 'burn' });
    s.form('blade', x, .06, z, 1, { mat: 'paper', c: [0, 0, 0], d: [.006, .007, .010], life: lead + .05, in: .1, how: 'fade', out: .1, tick: (k, u, dt, t) => { const a = noonYaw + turn(t); k.q = along(a); k.s = [5.0, r * (.55 + .35 * turn(t) / 2.35), .4]; } }); let last = 9; s.during(lead, (dt, t) => { const h = Math.round(turn(t) * 6 / Math.PI * 2); if (h !== last) { last = h; const a = noonYaw + turn(t); s.bits(T.ember, x + Math.sin(a) * K * .8, .1, z + Math.cos(a) * K * .8, 4, { c: white.c, v: [.5, 2], s: [.02, .05] }); s.quake(.05); } });
    s.strand('light', (u) => .05 + u * .32, (u, t) => [x + RX * u * 1.0 + BX * u * 2, .2 + u * 13, z + RZ * u * 1.0 + BZ * u * 2], { life: lead + .2, draw: .5, out: .2, c: mul(white.c, .55), d: noon.d }); const T0 = lead - .24; s.form('glb:light_lance', x, 14, z, 4.7, { mat: 'metal', d: [.58, .53, .42], c: mul(white.c, .40), pitch: Math.PI, wait: T0, life: 1.5, in: 0, out: .35, bye: 'burn', tick: (k, u, dt, t) => { const q = clamp(t / .24); k.y = lerp(17, 4.0, q * q) + (t > .24 ? Math.sin((t - .24) * 46) * .06 * Math.exp(-(t - .24) * 7) : 0); k.x = x + BX * (1 - q) * 2; k.z = z + BZ * (1 - q) * 2; k.yaw = CAM; } });
  },
  land(s, x, z, r) {
    s.sigil(x, z, r * .92, { rings: 0, fill: 'cracks', life: 2.6, in: .06, out: 1.3, spin: 0, c: mul(noon.c, .40), d: [.02, .018, .014] }); for (let i = 0; i < 12; i++) { const a = CAM + i / 12 * TAU, X = x + Math.sin(a) * r * .72, Z = z + Math.cos(a) * r * .72; shed(s, i % 3 === 1 ? 'dialwedge' : 'slab', X, .2, Z, i % 3 === 1 ? rnd(.95, 1.35) : rnd(.34, .60), [Math.sin(a) * rnd(1, 3.5), rnd(4, 8), Math.cos(a) * rnd(1, 3.5)], { wait: .03 + (i % 6) * .015, life: rnd(1.5, 2.2) }); s.strand('light', (u) => .16 * (1 - u), (u) => [x + Math.sin(a) * r * u, .10 + Math.sin(u * Math.PI) * .10, z + Math.cos(a) * r * u], { life: .5, draw: .07, out: .34, c: mul(white.c, .8), d: noon.d }); }
    s.ring(26, (a) => { s.gush(x + Math.cos(a) * 1.4, .5, z + Math.sin(a) * 1.4, 3, { dir: [Math.cos(a), .6, Math.sin(a)], cone: .3, v: [5, 12] }); grit(s, x + Math.cos(a) * 1.2, z + Math.sin(a) * 1.2, 1, { dir: [Math.cos(a), .15, Math.sin(a)], cone: .2, v: [5, 11], s1: 1.5 }); }); s.pool(x, z, 2.8, .9); s.chips(x, .2, z, 28, { v: [4, 12], s: [.05, .16], c: [.34, .32, .28] }); s.light(x, 2.2, z, 50, r * 2.1, .32); s.lamp(x + 1.2, 2, z + 1.2, 13, 7, 1.2); s.wave(x, z, 1.8, .3 * r, .8); s.quake(1.2, x, z);
  },
  hit(s, u, h) { s.gush(h.x, h.y, h.z, 20, { dir: [h.dx, .7, h.dz], cone: .6, v: [4, 12] }); s.pool(u.x, u.z, 1.7, .9); },
});
