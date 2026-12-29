// The Ninja's book. Everything has been cut before it knows: straw, bamboo, paper, rain, a lantern, a man. Black iron out of a sleeve, shadows that nobody is standing in front of,
import { discharge } from './discharge.js';
// charms nailed to things that should not move, and old small spirits that come when the hands say the right word. One red in every picture, never two. See kit.js for the words.
import * as THREE from 'three';
import { P, T, K, TAU, rnd, pick, mul, lerp, ease, clamp } from './kit.js';
import { voiced } from './noise.js';

export const models = [];
const violet = P('#a98cff', 1.2, '#120a22'), paper = P('#f3ead8', 1.0, '#3a3226'), ink = P('#6f5fa8', .8, '#050407'), red = P('#ff2b3a', 1.3, '#33040a'), straw = P('#d8b06a', .9, '#2e2010'), leaf = P('#a8c07a', .8, '#141c0c'), moon = P('#dfe4ff', 1.1, '#171a30'), water = P('#a6c8ea', 1.0, '#0c1826'), foxfire = P('#ff9238', 1.5, '#4a1204'), bolt = P('#c9b4ff', 1.5, '#1c1040'), pink = P('#ffc4d0', .9, '#4a1826'), venom = P('#b4e06a', 1.1, '#16240a'), steel = P('#cfd6e4', 1.0, '#22242c'), smoke = P('#8f86a4', .8, '#0d0b12');
const HALF = Math.PI / 2, CAM = Math.PI / 4, RX = Math.cos(CAM), RZ = -Math.sin(CAM), BX = -Math.sin(CAM), BZ = -Math.cos(CAM), NONE = [0, 0, 0];
const IRON = [.115, .115, .135], EDGE = [.52, .54, .62], BLACK = [.016, .013, .022], SHADE = [.006, .005, .010], WOOD = [.17, .095, .050], PALE = [.44, .33, .20], STRAW = [.33, .235, .115], CORE = [.62, .50, .30], BAMBOO = [.125, .150, .058], PAPER = [.56, .51, .42], RED = [.36, .012, .020], WET = [.32, .008, .014], LACQUER = [.055, .018, .020];
const fwd = (s, y = s.c.yaw) => [Math.sin(y), Math.cos(y)], Y1 = new THREE.Vector3(0, 1, 0), E1 = new THREE.Euler(), QG = new THREE.Quaternion(), QP = new THREE.Quaternion(), VP = new THREE.Vector3(), VD = new THREE.Vector3();
const along = (dir, roll = 0, q = new THREE.Quaternion()) => q.setFromUnitVectors(Y1, VD.set(...dir).normalize()).multiply(QP.setFromAxisAngle(Y1, roll));
/** Several solids that are one thing. pose (or pose(t)) -> {x y z yaw pitch roll q k}; a part is [shape, dress], and in the dress: at [right, up, ahead] and rot [x y z], sz a size of its own, all three also as functions of t. gone() lets go of it early. */
const piece = (s, size, base, pose, parts, gone) => parts.map(([shape, { at, rot, sz, ...o }]) => { const mine = new THREE.Quaternion(); return s.form(shape, 0, -9, 0, size, { ...base, ...o, tick: (k, u, dt, t) => { if (gone?.()) { if (!k.left) { k.left = 1; s.G.fx.f.remove(k, .10); } return; } const p = typeof pose === 'function' ? pose(t) : pose, Z = size * (p.k ?? 1), a = typeof at === 'function' ? at(t) : at, r = typeof rot === 'function' ? rot(t) : rot, z = typeof sz === 'function' ? sz(t) : sz; if (p.q) QG.copy(p.q); else QG.setFromEuler(E1.set(p.pitch || 0, p.yaw || 0, p.roll || 0, 'YXZ')); k.x = p.x; k.y = p.y; k.z = p.z; if (a) { VP.set(a[0], a[1], a[2]).multiplyScalar(Z).applyQuaternion(QG); k.x += VP.x; k.y += VP.y; k.z += VP.z; } mine.copy(QG); if (r) mine.multiply(QP.setFromEuler(E1.set(r[0], r[1], r[2], 'ZXY'))); k.q = mine; k.s = z ? z.map((v) => v * Z) : Z; } }); });
const drops = (s, x, y, z, n, o = {}) => s.gush(x, y, z, n, o);
const flesh = (s, x, y, z, n, dx = 0, dz = 0, k = 1) => s.G.gibs?.meat?.(x, y, z, n, dx, dz, k);
/** Sparks off an edge. */
const sparks = (s, x, y, z, n, o = {}) => s.bits(T.splinter, x, y, z, n, { c: [.9, .82, .70], add: .8, up: 1, v: [2, 7], s: [.02, .06], g: 13, land: 2, spin: 9, life: [.2, .6], ...o });
/** Chaff: straw, splinters of bamboo, scraps of paper, whatever colour it was. */
const chaff = (s, x, y, z, n, c = STRAW, o = {}) => s.bits(T.splinter, x, y, z, n, { c, add: 0, lit: 1, up: 1.2, v: [1, 4], s: [.03, .09], g: 5, land: 3, spin: 7, life: [.6, 1.3], ...o });
/** Dark smoke along the floor. */
const fume = (s, x, y, z, n, o = {}) => s.dust(x, y, z, n, { c: [.060, .052, .078], a: [.25, .5], flat: true, v: [.6, 2.6], s: [.25, .5], s1: [.7, 1.2], life: [.5, 1.3], ...o });
/** One straight cut through the air from a to b: white, thin, over at once. */
const cut = (s, a, b, w = .03, o = {}) => s.strand('light', (u) => w * Math.sin(u * Math.PI) ** .5 + .002, (u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)], { life: .24, draw: .035, out: .16, c: mul(moon.c, 1.5), ...o });
/** A cord with some slack between a and b (points or functions of t). */
const cord = (s, a, b, w = .02, o = {}) => { const A = typeof a === 'function' ? a : () => a, B = typeof b === 'function' ? b : () => b, { sag = .1, ...q } = o; return s.strand('silk', w, (u, t) => { const p = A(t), r = B(t); return [lerp(p[0], r[0], u), Math.max(.02, lerp(p[1], r[1], u) - Math.sin(u * Math.PI) * sag), lerp(p[2], r[2], u)]; }, { life: .6, draw: 0, out: .15, c: mul(red.c, .25), d: RED, ...q }); };
/** Lying on the floor with its head towards angle a. */
const lying = (a) => ({ yaw: a + Math.PI, pitch: -HALF });

export default voiced({
  // ================================================================================================ Way of the Blade
  // three rolls of wet straw, soaked overnight so that they cut like a neck. He has done this every morning for thirty years
  'Crescent Cut': {
    pal: [moon, straw], trail: false, snd: { cast: [['~hiss', .6, 4200, 8200, .09, 4], ['silk', .25, 1.9, .02]], land: [['wood', .3, 1.8]], hit: [['slash', .45, 1.7]] },
    blow(s, b) {
      const m = (s.turn | 0) % 2 ? -1 : 1, [dx, dz] = fwd(s, b.yaw), X = b.x + dx * 1.62, Z = b.z + dz * 1.62, yaw = CAM + (m > 0 ? 0 : Math.PI) + rnd(-.25, .25), size = 1.36, h = .78 * size, lx = Math.cos(yaw), lz = -Math.sin(yaw);
      s.arc('light', { x: b.x, y: 1.02, z: b.z, yaw: b.yaw, r: b.r * .98, w: .26, from: m * 78, to: -m * 78, roll: -m * .42, life: .22, c: mul(moon.c, .9), d: violet.d });
      s.form('strawlow', X, 0, Z, size, { mat: 'paper', d: STRAW, c: NONE, yaw, life: .62, in: .04, how: 'tall', out: .20, bye: 'burn', tick: (k, u, dt, t) => { k.roll = -m * .06 * Math.sin(Math.min(1, t * 9) * Math.PI); } });
      s.form('strawface', X, h, Z, size, { mat: 'paper', d: CORE, c: NONE, yaw, life: .56, wait: .06, in: .01, out: .2, bye: 'burn' });
      const e = rnd(.8, 1.2); s.form('strawtop', X, h, Z, size, { mat: 'paper', d: mul(STRAW, 1.15), c: NONE, yaw, life: .62, in: .04, how: 'tall', out: .16, bye: 'burn', tick: (k, u, dt, t) => { const q = clamp((t - .07) / .20), f = Math.max(0, t - .27); k.x = X - lx * (q * q * .26 + f * 1.1 * e); k.z = Z - lz * (q * q * .26 + f * 1.1 * e); k.y = Math.max(.14, h - q * q * .26 * .62 - f * f * 12); k.roll = Math.min(1.7, f * 7); } });
      s.after(.06, () => { chaff(s, X, h, Z, 7, CORE, { v: [1, 3.4] }); s.say([['wood', .22, 2.1]], X, Z); });
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dz, .25, -h.dx], cone: .25, v: [3, 8], s: [.02, .07] }); },
  },

  // he runs through a stand of bamboo. When he has stopped, it notices
  "Swallow's Flight": {
    pal: [leaf, moon], trail: false, go: .26, snd: { cast: [['~hiss', .8, 900, 5200, .22, 1.6], ['jump', .3, 1.5]], land: [['wood', .5, 1.5], ['wood', .5, 1.7, .05], ['wood', .45, 1.3, .11]], hit: [['slash', .6, 1.4]] },
    leave(s, x, z) { s.a0 = [x, z]; s.d0 = 0; s.n0 = 0; s.t9 = s.G.t; fume(s, x, .1, z, 6, { c: [.12, .13, .10] }); },
    run(s) {
      const c = s.c, [x0, z0] = s.a0 || [c.x, c.z], d = Math.hypot(c.x - x0, c.z - z0); if (d < (s.d0 || 0) || (s.n0 || 0) > 11) return; s.d0 = d + .82; const [dx, dz] = fwd(s), i = s.n0 = (s.n0 || 0) + 1, wait = Math.max(.04, .36 - (s.G.t - (s.t9 || 0)));
      for (const e of [1, -1]) {
        const o = rnd(.78, 1.02), X = c.x + dx * .55 + dz * e * o, Z = c.z + dz * .55 - dx * e * o, size = rnd(1.35, 1.7), h = size, yaw = rnd(0, TAU), lx = Math.cos(yaw), lz = -Math.sin(yaw), D = .72 + wait;
        s.form('bamlow', X, 0, Z, size, { mat: 'paper', d: mul(BAMBOO, rnd(.8, 1.2)), c: NONE, yaw, life: D, in: .05, how: 'tall', out: .22, bye: 'burn' });
        s.form('bamtop', X, h, Z, size, { mat: 'paper', d: mul(BAMBOO, rnd(.9, 1.3)), c: NONE, yaw, life: D, in: .05, how: 'tall', out: .2, bye: 'burn', tick: (k, u, dt, t) => { const q = clamp((t - wait) / .16), f = Math.max(0, t - wait - .12), g = q * q * .075 * size; k.x = X - lx * (g + f * .9); k.z = Z - lz * (g + f * .9); k.y = Math.max(.06, h - g * 1.3 - f * f * 9); k.roll = Math.min(1.5, f * f * 9); } });
        s.after(wait, () => { chaff(s, X, h, Z, 3, [.40, .44, .22], { v: [.6, 2] }); if (e > 0 && i % 2) s.say([['wood', .3, rnd(1.4, 1.9)]], X, Z); });
      }
    },
    arrive(s, x, z) { const [a, b] = s.a0 || [x - 3, z], [dx, dz] = fwd(s); cut(s, [a, 1.18, b], [x + dx * .7, .98, z + dz * .7], .055, { life: .42, draw: .03, out: .3 }); s.light(x, 1.2, z, 7, 3, .12, { p: 1 }); s.bits(T.leaf, (a + x) / 2, 1.8, (b + z) / 2, 12, { r: [.2, 1.8], c: [.18, .22, .07], add: 0, lit: 1, v: [.3, 1.2], s: [.06, .12], g: 1.6, spin: 5, life: [.8, 1.6] }); },
    hit(s, u, h) { drops(s, h.x, h.y + .1, h.z, 10, { dir: [h.dx, .2, h.dz], cone: .2, v: [4, 9] }); },
  },

  // the well bucket goes up with the stroke, and the moon that was in it
  'Rising Moon': {
    pal: [water, moon], trail: false, snd: { cast: [['water', .7, 1.4], ['~hiss', .6, 700, 3600, .22, 1.6]], land: [['wood', .5, .9, .1], ['chime', .25, .7, .14]], hit: [['wet', .5, 1.2]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), X = b.x + dx * 1.35, Z = b.z + dz * 1.35, tt = (t) => ease(clamp(t / .20)), size = 1.05;
      s.arc('water', { x: b.x, y: 1.05, z: b.z, yaw: b.yaw, r: b.r, w: .62, from: 105, to: -105, roll: .72, lift: .4, life: .42, c: mul(water.c, .75), d: water.d });
      for (let i = 0; i < 5; i++) { const e = (i - 2) * .34, ph = rnd(0, 6), h = 2.5 - Math.abs(i - 2) * .45; s.strand('water', (u) => .15 * Math.sin(Math.min(1, u * 1.05) * Math.PI) ** .6 + .008, (u, t) => { const q = tt(t), f = Math.max(0, t - .20); return [X + dz * e * (1 + u) + dx * u * .5 + Math.sin(u * 8 + ph) * .05, Math.max(.03, .1 + Math.sin(u * 2.2) * h * q - f * f * 7 * u), Z - dx * e * (1 + u) + dz * u * .5 + Math.cos(u * 8 + ph) * .05]; }, { life: .62, draw: .12, out: .2, c: mul(water.c, .85), d: water.d }); }
      const up = (t) => .35 + tt(t) * 2.35 - Math.max(0, t - .40) ** 2 * 6, open = (t) => ease(clamp((t - .16) / .3));
      for (const e of [1, -1]) {
        piece(s, 1.15, { life: .80, in: .03, out: .2 }, (t) => ({ x: X + BX * .5 + RX * e * open(t) * .34, y: Math.max(.1, up(t) + e * open(t) * .12), z: Z + BZ * .5 + RZ * e * open(t) * .34, yaw: CAM, pitch: -.62, roll: .5 }), [['moonslice', { mat: 'metal', d: [.86, .88, .98], c: mul(moon.c, .75), rot: [0, 0, e > 0 ? -HALF : HALF] }]]);
        s.form('buckethalf', X, 0, Z, 1.12, { mat: 'paper', d: [.20, .125, .075], c: NONE, yaw: CAM + (e > 0 ? HALF : -HALF), life: .8, in: .03, out: .22, bye: 'burn', tick: (k, u, dt, t) => { const o = open(t); k.x = X + RX * e * o * (.5 + t * .5); k.z = Z + RZ * e * o * (.5 + t * .5); k.y = Math.max(.06, up(t) - 1.05 - o * .25); k.roll = o * 1.1; k.pitch = o * .5; } });
      }
      s.sigil(X, Z, 1.2, { rings: 3, band: 'none', st: 0, life: .7, to: 1.4, in: .05, out: .5, spin: 0, c: mul(water.c, .25), d: water.d }); s.bits(T.drop, X, 1, Z, 22, { c: [.42, .52, .66], add: .3, lit: 1, up: 1.8, v: [2, 6], s: [.03, .08], g: 11, st: .10, life: [.5, 1] }); s.light(X, 1.6, Z, 10, 3, .25, { p: 1 });
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 9, { dir: [h.dx, 1.4, h.dz], cone: .35, v: [3, 7] }); },
  },

  // for one breath the rain stands still. Then every drop of it is two
  'Iaido': {
    pal: [moon, red], trail: false,
    clip: K(.92, [[.06, 'step'], [.31, 'hit']], [[.10, { chest: [26, 44, 0], spine: [10, 14, 0], hips: [6, 12, 0], aR: [-.42, -.80, .44], fR: [-.90, -.18, .30], hR: [-.30, -.20, -.93], aL: [.36, -.80, -.30], fL: [-.30, -.30, .85], hL: [0, -.2, .9], root: [-.02, -.34, -.10], kL: [.05, 0, -.42], kR: [.05, 0, .40], head: [-18, -30, 0] }], [.27, { chest: [30, 50, 0], spine: [12, 16, 0], hips: [6, 14, 0], aR: [-.48, -.80, .36], fR: [-.92, -.20, .22], hR: [-.24, -.22, -.95], aL: [.36, -.82, -.34], fL: [-.30, -.34, .85], root: [-.02, -.38, -.14], kL: [.05, 0, -.44], kR: [.05, 0, .42], head: [-20, -34, 0] }, 'l'], [.33, { chest: [16, -52, 0], spine: [6, -18, 0], hips: [2, -12, 0], aR: [.92, -.06, .30], fR: [.96, .06, .22], hR: [.86, .10, -.42], aL: [.42, -.60, -.62], fL: [.20, -.30, -.85], root: [.04, -.30, .30], kL: [.05, 0, -.50], kR: [.05, 0, .54], head: [-8, 40, 0] }, 'i'], [.66, { chest: [14, -54, 0], spine: [6, -18, 0], hips: [2, -12, 0], aR: [.92, -.10, .28], fR: [.96, .02, .20], hR: [.84, -.04, -.46], aL: [.42, -.60, -.62], fL: [.20, -.30, -.85], root: [.04, -.31, .31], kL: [.05, 0, -.50], kR: [.05, 0, .54], head: [-8, 42, 0] }]]),
    snd: { wind: [['~tone', .10, 1900, 1900, .30, 'sine']], cast: [['~hiss', .9, 7000, 11000, .05, 6], ['anvil', .16, 2.4], ['drip', .4, 1.4, .34], ['drip', .35, 1.7, .42], ['drip', .3, 1.2, .50]], hit: [['slash', .8, 2.0, .12]] },
    rain(s, dx, dz, l) {
      const c = s.c, R = s.halted = { t: 0, on: true }; for (let i = 0; i < 20; i++) { const d = .9 + (i + rnd(.1, .9)) / 20 * (l - 1), e = rnd(-1.15, 1.15) * (.5 + d / l), y = rnd(.5, 2.3), X = c.x + dx * d + dz * e, Z = c.z + dz * d - dx * e, size = rnd(.60, .95), w = rnd(.02, .12), m = rnd(-.5, .5);
        for (const [n, up] of [['raintop', 1], ['rainlow', 0]]) s.form(n, X, y, Z, size, { mat: 'glass', d: [.10, .14, .22], c: mul(moon.c, .55), life: 1.5, in: .05, how: 'tall', out: .1, tick: (k) => { if (!R.cut) return; const f = Math.max(0, s.G.t - R.cut - w), g = f * f * 9; k.x = X + (up ? dz : -dz) * f * (.5 + m * .4); k.z = Z + (up ? -dx : dx) * f * (.5 + m * .4); k.y = y - g * (up ? .8 : 1.15) + (up ? f * .5 : 0); k.roll = f * (up ? 2 : -2) * m * 3; if (k.y < .05 && !k.left) { k.left = 1; s.G.fx.f.remove(k, .04); } } }); }
      return R;
    },
    wind(s) { const [dx, dz] = fwd(s); this.rain(s, dx, dz, 6.4); },
    beam(s, b) {
      const X = b.to[0] - b.from[0], Z = b.to[2] - b.from[2], l = Math.hypot(X, Z) || 1, dx = X / l, dz = Z / l, L = Math.min(l, 7), R = s.halted || this.rain(s, dx, dz, L), x0 = s.c.x, z0 = s.c.z; R.cut = s.G.t; const p = (u, y) => [x0 + dx * (.4 + u * L), y, z0 + dz * (.4 + u * L)];
      s.strand('light', (u) => .050 * (1 - u) ** .4 + .004, (u) => p(u, 1.12), { life: .50, draw: .03, out: .4, c: mul(moon.c, 1.9) }); s.strand('light', (u) => .20 * Math.sin(u * Math.PI) ** .5, (u) => p(u, 1.12), { life: .14, draw: .02, out: .11, c: mul(violet.c, .35) });
      s.strand('blood', (u) => .030 * (.6 + .5 * Math.sin(u * 23)), (u, t) => { const f = Math.max(0, t - .1 - u * .06); return p(.12 + u * .8, Math.max(.03, 1.10 - f * f * 8 * (.6 + .4 * Math.sin(u * 31)))); }, { p: 1, wait: .26, life: .75, draw: .10, out: .3, c: mul(red.c, .6), d: WET });
      s.arc('light', { x: x0, y: 1.1, z: z0, yaw: s.c.yaw, r: 1.9, w: .14, from: 95, to: -80, life: .20, c: mul(moon.c, 1.2), d: violet.d }); s.light(x0 + dx * 2, 1.4, z0 + dz * 2, 16, 5, .10); s.wave(x0 + dx * 1.5, z0 + dz * 1.5, .35, .2, .25);
      s.after(.4, () => { for (let i = 0; i < 9; i++) { const q = p(rnd(.05, 1), .05); s.bits(T.drop, q[0] + rnd(-.8, .8), .06, q[2] + rnd(-.8, .8), 3, { c: [.4, .46, .6], add: .3, lit: 1, up: 1.4, v: [.5, 1.6], s: [.02, .05], g: 9, life: [.2, .5] }); } }); return () => {};
    },
    hit(s, u, h) { s.after(.22, () => { drops(s, h.x, 1.15, h.z, 20, { dir: [h.dz, .25, -h.dx], cone: .12, v: [5, 11], s: [.02, .08] }); drops(s, h.x, 1.15, h.z, 14, { dir: [-h.dz, .25, h.dx], cone: .12, v: [4, 9], s: [.02, .08] }); }); },
  },

  // three times across, and at the end of each he is still kneeling there. The floor between the three of them comes loose
  'Crossing Blades': {
    pal: [ink, moon], trail: false, go: .20, snd: { cast: [['~hiss', .7, 2600, 700, .16, 2], ['~hiss', .4, 5200, 9000, .06, 5, .10]], land: [['iron', .25, 3.0]], hit: [['slash', .55, 1.1]] },
    leave(s, x, z, i = 0) { (s.pts ||= []).push([x, z]); if (!i) fume(s, x, .1, z, 5); },
    run(s, dt) { const c = s.c; if ((s.e0 = (s.e0 || 0) - dt) < 0) { s.e0 = .045; s.one(T.smoke1, c.x, rnd(.4, 1.3), c.z, { c: [.05, .04, .08], add: 0, lit: 0, a: .5, s: .3, s1: .6, life: .4 }); } },
    arrive(s, x, z, i = 0) {
      const c = s.c, Q = s.pts?.[s.pts.length - 1] || [x - 2, z], yaw = c.yaw, last = i >= (s.k?.m?.n || 3) - 1; s.form('kneelshade', x, 0, z, 1.45, { mat: 'ink', d: SHADE, c: mul(violet.c, .55), yaw, life: .95 + (2 - i) * .22, wait: .10, in: .05, out: .35, bye: 'burn' });
      s.strand('smoke', (u) => .11 * Math.sin(u * Math.PI) + .01, (u) => [lerp(Q[0], x, u), .95 + Math.sin(u * Math.PI) * .12, lerp(Q[1], z, u)], { life: .5, draw: .05, out: .36, c: mul(violet.c, .28), d: SHADE }); cut(s, [Q[0], 1.0, Q[1]], [x, 1.0, z], .03, { life: .3 });
      if (!last) return; s.pts.push([x, z]); const N = s.pts.slice(-4), cx = N.reduce((a, p) => a + p[0], 0) / N.length, cz = N.reduce((a, p) => a + p[1], 0) / N.length;
      s.after(.22, () => {
        const r = 1.25, a0 = rnd(0, TAU), V = (j) => [cx + Math.sin(a0 + j * TAU / 3) * r * 1.45, .05, cz + Math.cos(a0 + j * TAU / 3) * r * 1.45]; for (let j = 0; j < 3; j++) { const p = V(j), q = V(j + 1), ex = (q[0] - p[0]) * .16, ez = (q[2] - p[2]) * .16; cut(s, [p[0] - ex, .06, p[2] - ez], [q[0] + ex, .06, q[2] + ez], .05, { wait: j * .05, life: .55, out: .4 }); }
for (let j = 0; j < 4; j++) { const mid = j === 3, d = mid ? 0 : r * .725, S = Math.sin(a0 + j * TAU / 3), C = Math.cos(a0 + j * TAU / 3), h = mid ? .46 : .22 + j * .07; s.form('floorwedge', cx + S * d, 0, cz + C * d, r * 1.22, { mat: 'stone', d: mid ? [.19, .18, .22] : [.12 + j * .02, .115 + j * .02, .145 + j * .02], c: mul(violet.c, .10), yaw: a0 + (mid ? 0 : Math.PI), life: .95, wait: .14 + (mid ? 0 : .03 + j * .02), in: .02, out: .3, bye: 'fade', tick: (k, u, dt, t) => { const q = clamp(t / .13), f = clamp((t - .3) / .5); k.x = cx + S * d * (1 + .24 * q); k.z = cz + C * d * (1 + .24 * q); k.y = .05 + ease(q) * h - f * f * (h + .15); k.pitch = Math.sin(q * HALF) * (mid ? .10 : .30) * (1 - f); k.roll = (j % 2 ? -.14 : .12) * q * (1 - f); } }); }
        s.after(.14, () => { s.say([['stone', .6, 1.2], ['anvil', .10, 2.8]], cx, cz); s.ring(9, (a) => s.dust(cx + Math.sin(a) * r, .1, cz + Math.cos(a) * r, 2, { v: [.4, 1.4], c: [.13, .12, .14] })); s.chips(cx, .2, cz, 9, { flat: true }); s.quake(.2, cx, cz); });
      });
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 9, { dir: [h.dx, .3, h.dz], cone: .3, v: [3, 8] }); },
  },

  // somebody up there has lifted a brush out of the well and not wiped it. One drop
  "Heaven's Drop": {
    pal: [ink, red], trail: false, air: .52, high: 3.0, snd: { cast: [['jump', .5, .8], ['~tone', .22, 1400, 260, .50, 'sine', .04]], land: [['wet', 1.1, .45], ['water', .8, .5, .03], ['drum', .7, .6]], hit: [['wet', .5, .8]] },
    up(s, x, z) { s.to = [x, z]; for (const [n, up] of [['raintop', 1], ['rainlow', 0]]) s.form(n, x, 8, z, up ? [3.6, 3.0, 3.6] : 3.6, { mat: 'metal', d: [.012, .010, .018], c: mul(violet.c, .22), life: .56, in: .10, out: 0, tick: (k, u, dt, t) => { const q = clamp(t / .52); k.y = lerp(8.2, .5, q * q); const w = Math.sin(t * 26) * .12; k.s = up ? [3.6 * (1 + w), 3.0 * (1 - w), 3.6 * (1 + w)] : [3.6 * (1 + w), 3.6 * (1 - w), 3.6 * (1 + w)]; } }); s.sigil(x, z, 1.7, { rings: 0, fill: 'pool', life: .52, in: .5, how: 'grow', out: .05, spin: 0, c: mul(ink.c, .10), d: SHADE, a: .8 }); },
    land(s, x, z, r) {
      const R = (t) => lerp(.7, r * .86, ease(clamp(t / .34))), H = (t) => Math.sin(clamp(t / .58) * Math.PI) ** .7 * 1.7 + .05;
      s.form('inkcrown', x, 0, z, 1, { mat: 'metal', d: [.014, .011, .020], c: mul(violet.c, .16), life: .60, in: 0, out: .05, yaw: rnd(0, 6), tick: (k, u, dt, t) => { const q = R(t) / .62; k.s = [q, H(t) * 1.3, q]; } }); s.form('inkcrown', x, 0, z, 1, { mat: 'metal', d: [.014, .011, .020], c: mul(violet.c, .16), life: .50, wait: .10, in: 0, out: .05, yaw: rnd(0, 6), tick: (k, u, dt, t) => { const q = R(t) * .55 / .62; k.s = [q, Math.sin(clamp(t / .48) * Math.PI) * 1.5 + .04, q]; } });
      s.sigil(x, z, r, { rings: 0, fill: 'pool', life: 2.0, in: .25, how: 'grow', out: .9, spin: 0, c: mul(ink.c, .08), d: SHADE, a: .95 });
      s.ring(13, (a, i) => { const d = r * rnd(.8, 1.35), q = rnd(.10, .30); s.sigil(x + Math.sin(a) * d, z + Math.cos(a) * d, q * 1.6, { rings: 0, fill: 'pool', wait: .28 + (i % 4) * .03, life: 1.6, in: .06, out: .6, spin: 0, c: NONE, d: SHADE }); });
      s.bits([T.drop, T.gob], x, .4, z, 46, { c: [.010, .008, .014], add: 0, lit: 1, up: 1.5, v: [3, 9], s: [.05, .16], g: 13, land: 2, st: .10, life: 1.2 }); s.wave(x, z, .9, .35); s.light(x, 2, z, 8, r * 1.4, .15); s.after(.05, () => drops(s, x, .3, z, 14, { flat: true, v: [3, 7] }));
    },
    hit(s, u, h) { s.bits(T.gob, h.x, h.y, h.z, 7, { c: [.010, .008, .014], add: 0, lit: 1, v: [1, 4], s: [.06, .14], g: 10, land: 2, life: 1 }); drops(s, h.x, h.y, h.z, 6); },
  },

  // the bamboo in the garden fills, tips, knocks, and is empty again. So is he
  'Flowing Water': {
    pal: [water, leaf], snd: { cast: [['water', .6, 1.1], ['wood', .9, 1.2, .30]] },
    bless(s, dur) {
      const c = s.c, a0 = c.yaw + 1.9, X = c.x + BX * .9 - RX * .75, Z = c.z + BZ * .9 - RZ * .75, tip = (t) => { const q = (t % 1.3) / 1.3; return q < .70 ? .42 : q < .80 ? lerp(.42, -.40, ((q - .70) / .10) ** 2) : lerp(-.40, .42, ease((q - .80) / .20)); };
      piece(s, 1.15, { life: 2.6, in: .14, how: 'tall', out: .5, bye: 'burn' }, { x: X, y: 0, z: Z, yaw: CAM + .9 }, [['bamstand', { mat: 'paper', d: [.060, .046, .030], c: NONE }], ['tipbamboo', { mat: 'paper', d: mul(BAMBOO, 1.5), c: NONE, at: [0, .52, 0], rot: (t) => [tip(t + .39), 0, 0] }]]); s.strand('water', .045, (u, t) => [X + Math.sin(CAM + .9) * (.42 + u * .03) * 1.15, lerp(1.10, .55, u), Z + Math.cos(CAM + .9) * (.42 + u * .03) * 1.15], { life: 2.3, draw: .1, out: .3, c: mul(water.c, .6), d: water.d });
      for (let j = 0; j < 2; j++) s.strand('water', (u) => .10 * Math.sin(u * Math.PI) ** .5, (u, t) => { const a = t * 3.4 + j * Math.PI + u * 3.6, r = .50 + .10 * Math.sin(u * 6 + t * 2), y = .10 + u * .62 + Math.sin(t * 3 + u * 7) * .05; return [c.x + Math.cos(a) * r, y, c.z + Math.sin(a) * r]; }, { life: 0, draw: .4, out: .4, c: mul(water.c, .85), d: water.d });
      piece(s, .32, { life: 0, in: .4, out: .3 }, (t) => ({ x: c.x - Math.sin(c.yaw + .7) * .36, y: .98 + (c.y || 0), z: c.z - Math.cos(c.yaw + .7) * .36, yaw: c.yaw + HALF }), [['tipbamboo', { mat: 'paper', d: BAMBOO, c: NONE, rot: (t) => [tip(t), 0, 0] }]]);
      let e = 0; return (dt, t) => { if ((e -= dt) < 0) { e = .5; s.sigil(c.x, c.z, .55, { rings: 2, band: 'none', st: 0, to: 1.5, life: .8, in: .05, out: .6, spin: 0, c: mul(water.c, .18), d: water.d }); s.one(T.leaf, c.x + rnd(-.5, .5), .7, c.z + rnd(-.5, .5), { c: [.16, .20, .06], add: 0, lit: 1, vy: -.4, s: .07, spin: 3, life: .9 }); } const q = (t % 1.3) / 1.3; if (q > .78 && !s.knock) { s.knock = 1; if (t < 2.6) s.say([['wood', .5, 1.5]]); } else if (q < .5) s.knock = 0; };
    },
  },

  // he turns under the tree. What comes down has been halved, petal by petal, and some of it is not petal
  'Falling Petals': {
    pal: [pink, red], trail: false, rate: 15, snd: { cast: [['silk', .6, 1.2], ['~hiss', .5, 1200, 2600, .4, 2]], again: [['~hiss', .4, 3000, 5400, .08, 4], ['silk', .14, 2.0]], hit: [['slash', .3, 2.3]] },
    spin(s, r, dur) {
      const c = s.c, N = 3; for (let i = 0; i < N; i++) { const B = [[-.55, .10, .02], [-.10, .56, .04], [.28, .34, .06], [.60, .44, .02], [.52, .16, .08], [-.50, .46, -.03]]; piece(s, 1.62, { life: 0, in: .16, how: 'grow', out: .3, bye: 'burn' }, (t) => { const a = t * 2.6 + i / N * TAU; return { x: c.x + Math.cos(a) * r * .88, y: .85 + Math.sin(t * 5 + i * 2) * .10, z: c.z + Math.sin(a) * r * .86, yaw: -a - HALF, pitch: -.30 }; }, [['cherrybough', { mat: 'paper', d: [.055, .032, .036], c: NONE }], ...B.map((p, j) => ['cherrybloom', { mat: 'paper', d: j % 3 ? [.62, .36, .42] : [.72, .52, .56], c: NONE, at: p, rot: [-.5, 0, j * 1.3], sz: [.36, .36, .36] }])]); }
      for (let j = 0; j < 2; j++) s.arc('feather', { x: c.x, y: .75 + j * .5, z: c.z, yaw: j * Math.PI, r: r * (.98 - j * .16), w: .30, from: 0, to: 330, life: dur, at: () => [c.x, .75 + j * .5, c.z], c: mul(pink.c, .5), d: pink.d });
      let e = 0; return (dt, t) => { if ((e -= dt) < 0) { e = .028; const a = rnd(0, TAU), d = r * Math.sqrt(Math.random()) * 1.05, w = Math.random() < .16; s.one(T.petal, c.x + Math.cos(a) * d, rnd(1.6, 2.7), c.z + Math.sin(a) * d, { c: w ? [.26, .010, .016] : [.56, .34, .39], add: 0, lit: 1, a: 1, vx: -Math.sin(a) * 2.4, vz: Math.cos(a) * 2.4, vy: -.7, g: 1.2, s: rnd(.08, .16), spin: 6, life: 1.1 }); } if (Math.random() < dt * 9) { const a = rnd(0, TAU), y = rnd(.6, 1.5); cut(s, [c.x + Math.cos(a) * r * .5, y, c.z + Math.sin(a) * r * .5], [c.x + Math.cos(a + .9) * r, y + rnd(-.3, .3), c.z + Math.sin(a + .9) * r], .018, { life: .16 }); } };
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 4, { dir: [h.dz, .3, -h.dx], cone: .5, v: [2, 6] }); s.bits(T.petal, h.x, h.y, h.z, 3, { c: [.26, .010, .016], add: 0, lit: 1, v: [1, 3], s: [.06, .10], g: 2, spin: 6 }); },
  },

  // the mats of the fencing hall get up off the floor, one after the other, and are answered
  'Hundred-Cut Reckoning': {
    pal: [straw, moon], lead: .16, beat: .055, trail: false, snd: { cast: [['wood', .6, .8], ['~hiss', .5, 800, 2400, .2, 2]], land: [['~hiss', .5, 5200, 8600, .05, 5], ['wood', .35, 1.3, .03]], hit: [['slash', .35, 1.5]] },
    mark(s, x, z, r, lead, i) {
      const c = s.c, yaw = CAM + rnd(-.35, .35), size = 1.28, L = lead, D = L + .62, m = i % 2 ? -1 : 1, X = x + BX * .15, Z = z + BZ * .15; (s.mats ||= {})[i] = { X, Z, yaw, m };
      const pose = (t) => { const q = ease(clamp(t / L)), f = Math.max(0, t - L - .16); return { x: X, y: q * .62 * 1.0 - f * f * 3.4 * .4, z: Z, yaw, pitch: lerp(-HALF, -.36, q) - Math.min(1.2, f * f * 9) }; }, off = (t) => { const f = Math.max(0, t - L), g = f * f; return [-m * (g * 2.6 + f * .22), -(g * 3.4), g * 1.4]; }, F = [m, 1, 1];
      piece(s, size, { life: D, in: .02, out: .2, bye: 'burn' }, pose, [['matlower', { mat: 'paper', d: [.27, .235, .115], c: NONE, sz: F }], ['hemlower', { mat: 'paper', d: [.030, .020, .036], c: NONE, sz: F }], ['matupper', { mat: 'paper', d: [.30, .26, .13], c: NONE, sz: F, at: off, rot: (t) => [0, 0, m * Math.max(0, t - L) ** 2 * 5] }], ['hemupper', { mat: 'paper', d: [.030, .020, .036], c: NONE, sz: F, at: off, rot: (t) => [0, 0, m * Math.max(0, t - L) ** 2 * 5] }]]); s.dust(x, .1, z, 2, { c: [.16, .13, .08], v: [.3, 1.2] });
    },
    land(s, x, z, r, i) { const q = s.mats?.[i] || { X: x, Z: z, m: 1 }, m = q.m, h = 1.55; cut(s, [q.X - RX * m * 1.25 - BX * .3, h + .50, q.Z - RZ * m * 1.25 - BZ * .3], [q.X + RX * m * 1.25 - BX * .3, h - .62, q.Z + RZ * m * 1.25 - BZ * .3], .040, { life: .26 }); chaff(s, q.X, 1.1, q.Z, 5, [.40, .34, .16], { v: [1, 4] }); if (i % 3 === 0) drops(s, x, .9, z, 8, { v: [2, 6] }); if (i % 4 === 0) s.light(x, 1.3, z, 9, 3, .09, { p: 1 }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [h.dx, .4, h.dz], cone: .6, v: [2, 7] }); },
  },
  // ================================================================================================ Shadow Arts
  // what they hit was a log. It is wearing his scarf
  'Shadow Step': {
    pal: [smoke, red], trail: false, snd: { cast: [['wood', 1.0, .7, .10], ['~hiss', .7, 1600, 300, .18, 1.4]], land: [['~hiss', .6, 400, 2400, .14, 2], ['wet', .5, 1.4, .04]], hit: [['squelch', .45, 1.6]] },
    leave(s, x, z) {
      const a = rnd(-.6, .6), size = 1.55, pose = (t) => { const f = clamp((t - .16) / .30), b = f >= 1 ? Math.abs(Math.sin((t - .46) * 13)) * .05 * Math.exp(-(t - .46) * 6) : 0; return { x, y: .05 + (f >= 1 ? .24 * size * .2 + b : Math.sin(f * HALF) * .06), z, yaw: CAM + a, roll: -f * f * 1.45 }; };
      piece(s, size, { life: 1.35, in: .02, how: 'grow', out: .35, bye: 'burn' }, pose, [['swaplog', { mat: 'paper', d: [.135, .078, .044], c: NONE }], ['logscarf', { mat: 'paper', d: [.40, .010, .020], c: NONE }], ['shortsword', { mat: 'metal', d: EDGE, c: mul(moon.c, .1), at: [.02, .52, .72], rot: [-HALF - .25, 0, 0], sz: [.62, .62, .62] }], ['shortsword', { mat: 'metal', d: EDGE, c: mul(moon.c, .1), at: [.42, .30, .58], rot: [-HALF, -.65, 0], sz: [.62, .62, .62] }]]);
      fume(s, x, .15, z, 14, { v: [1, 3.4] }); s.bits(T.leaf, x, 1, z, 6, { c: [.12, .10, .05], add: 0, lit: 1, v: [1, 2.5], g: 2.5, spin: 5 }); s.after(.46, () => { s.say([['wood', .8, .55]], x, z); s.dust(x, .1, z, 5, { flat: true, v: [.5, 2] }); });
    },
    arrive(s, x, z) { s.sigil(x, z, 1.05, { rings: 0, fill: 'pit', life: .75, in: .05, how: 'grow', out: .5, spin: 0, c: mul(smoke.c, .4), d: SHADE }); },
    land(s, x, z, r) {
      s.ring(11, (a, i) => { const d0 = .55, L = r * rnd(.72, .98), ph = rnd(0, 6), q = a + rnd(-.12, .12); s.strand('smoke', (u) => .15 * (1 - u * .85), (u, t) => { const d = d0 + (L - d0) * u; return [x + Math.sin(q + Math.sin(u * 5 + ph) * .10) * d, .05, z + Math.cos(q + Math.sin(u * 5 + ph) * .10) * d]; }, { life: .62, draw: .12, out: .36, c: mul(smoke.c, .30), d: SHADE });
        for (let j = 0; j < 2; j++) { const d = lerp(d0, L, .5 + j * .48), h = (.62 + j * .5) * rnd(.85, 1.15); s.form('raintop', x + Math.sin(q) * d, 0, z + Math.cos(q) * d, [1.9 + j * .4, h * 1.6, 1.9 + j * .4], { mat: 'ink', d: SHADE, c: mul(violet.c, .42), dir: [Math.sin(q) * .55, 1, Math.cos(q) * .55], wait: .05 + j * .05, life: .46, in: .06, how: 'tall', out: .2, bye: 'tall' }); } });
      s.wave(x, z, .5, .3, .35); s.light(x, 1, z, 6, r, .14, { p: 1 });
    },
    hit(s, u, h) { drops(s, h.x, .7, h.z, 11, { up: 2.2, v: [2, 6], dir: [h.dx * .3, 1, h.dz * .3], cone: .3 }); },
  },

  // three screens, one lamp, and he is in front of none of them. After that he has more shadows than he should
  'Mirror Shadows': {
    pal: [paper, violet], snd: { cast: [['wood', .5, 1.6], ['wood', .5, 1.8, .10], ['wood', .55, 1.4, .20], ['whisper', .6, .7, .3]] },
    bless(s, dur) {
      const c = s.c, F = { mat: 'paper', d: [.040, .024, .022], c: NONE }, X = c.x, Z = c.z; for (let i = 0; i < 3; i++) {
        const e = (i - 1) * 1.16, b = 1.30 - Math.abs(i - 1) * .30, x = X + BX * b + RX * e, z = Z + BZ * b + RZ * e, m = i === 1 ? 1 : i ? -1 : 1, n = ['shaderun', 'shadestrike', 'shadestrike'][i];
        piece(s, 1.16, { life: 2.1, in: .12, how: 'tall', wait: i * .10, out: .35, bye: 'tall' }, { x, y: 0, z, yaw: CAM + (1 - i) * .42, pitch: -.10 }, [['shojiframe', F], ['shojipaper', { mat: 'paper', d: [.74, .66, .48], c: NONE, at: [0, 0, -.012] }], [n, { mat: 'ink', d: [.004, .003, .006], c: mul(violet.c, .05), at: (t) => [Math.sin(t * 5 + i * 2) * .07, .47, .030], rot: (t) => [0, 0, Math.sin(t * 7 + i) * .10], sz: (t) => { const k = .74 + Math.sin(t * 9 + i) * .03; return [k * m, k, .03]; } }]]);
      }
      const l = s.lamp(X + BX * .7, 1.5, Z + BZ * .7, 9, 3.6, 2.0);
      for (let j = 0; j < 2; j++) { const w = j ? -1 : 1; s.form(j ? 'shaderun' : 'shadestrike', c.x, .02, c.z, 1, { mat: 'ink', d: SHADE, c: mul(violet.c, .10), life: 0, wait: 1.6 + j * .2, in: .5, how: 'tall', out: .5, tick: (k, u, dt, t) => { const a = CAM + Math.PI + w * 1.05 + Math.sin(t * .8 + j) * .35, p = Math.sin(t * (3 + j) + j * 2); k.x = c.x + Math.sin(a) * .22; k.z = c.z + Math.cos(a) * .22; k.y = .025 + j * .006; k.yaw = a + Math.PI; k.pitch = -HALF; k.s = [w * (1.45 + p * .12), 1.75 + p * .15, .03]; } }); }
      let e = 1.2; return (dt, t) => { l.p = 9 * (.8 + .3 * Math.sin(t * 23) * Math.sin(t * 7)); if ((e -= dt) < 0) { e = .8; const a = rnd(0, TAU); s.one(T.smoke2, c.x + Math.cos(a) * .7, .1, c.z + Math.sin(a) * .7, { c: [.05, .04, .08], add: 0, lit: 0, a: .4, vy: .4, s: .2, s1: .5, life: .9 }); } };
    },
  },

  // four claws and forty feet of rope with a knot at every arm's length, so that it can be read in the dark
  'Grappling Hook': {
    pal: [steel, straw], snd: { cast: [['~hiss', .5, 900, 2600, .2, 2.4], ['rattle', .35, 2.2]], land: [['iron', .5, 1.9], ['squelch', .5, .7, .02]], hit: [['hit', .5, .8]] },
    link(s, a, b, i) {
      const A = a.slice(), B = b.slice(), dx = B[0] - A[0], dz = B[2] - A[2], l = Math.hypot(dx, dz) || 1, nx = dx / l, nz = dz / l, F = .10, D = .85, hx = (t) => clamp(t / F) - ease(clamp((t - .42) / .3)) * .16, slack = (t) => .55 * (1 - clamp(t / F)) + .05 + Math.sin(t * 60) * .10 * Math.exp(-Math.max(0, t - F) * 11) + Math.max(0, t - .72) * 2.4, at = (u, t) => { const q = hx(t) * u; return [lerp(A[0], B[0], q) + nz * Math.sin(u * 9 - t * 20) * .16 * (1 - clamp(t / F)), Math.max(.04, lerp(A[1], B[1], q) - Math.sin(u * Math.PI) * slack(t)), lerp(A[2], B[2], q) - nx * Math.sin(u * 9 - t * 20) * .16 * (1 - clamp(t / F))]; };
      s.strand('silk', .050, at, { life: D, draw: 0, out: .12, c: mul(straw.c, .10), d: [.115, .085, .050] }); const n = Math.max(2, Math.min(6, Math.round(l / .8))); for (let j = 1; j <= n; j++) s.form('ropeknot', A[0], -9, A[2], .80, { mat: 'paper', d: [.15, .11, .062], c: NONE, life: D, in: .02, out: .10, tick: (k, u, dt, t) => { [k.x, k.y, k.z] = at(j / (n + 1), t); k.yaw = j; } });
      s.form('fourclaw', B[0], B[1], B[2], 1.35, { mat: 'metal', d: [.26, .26, .31], c: mul(steel.c, .16), life: D, in: .02, out: .14, tick: (k, u, dt, t) => { const p = at(1, t); k.x = p[0] + nx * .12; k.y = p[1]; k.z = p[2] + nz * .12; k.dir = [-nx, .10, -nz]; k.roll = clamp(t / F) * 7 + (t > .42 ? .5 : 0); } });
      s.after(F, () => { drops(s, B[0], B[1], B[2], 14, { dir: [nx, .3, nz], cone: .4, v: [3, 8] }); sparks(s, B[0], B[1], B[2], 5); }); s.after(.44, () => { flesh(s, B[0], B[1], B[2], 2, -nx, -nz, .7); drops(s, B[0], B[1], B[2], 10, { dir: [-nx, .5, -nz], cone: .3, v: [3, 7] }); s.say([['~hiss', .4, 700, 1500, .12, 3]], B[0], B[2]); });
    },
  },

  // eggs, emptied through a pinhole, dried, and filled with soot, pepper and ground glass. What comes out has a face, and it knows them
  'Smoke Bomb': {
    pal: [smoke, red], snd: { cast: [['wood', .4, 2.6], ['wood', .4, 2.8, .07], ['wood', .4, 2.5, .13]], land: [['~hiss', 1.0, 300, 1500, .7, 1.1], ['~tone', .30, 82, 58, .9, 'sawtooth', .15], ['whisper', .7, .5, .2]] },
    hex(s, x, z, r) {
      for (let i = 0; i < 3; i++) { const a = CAM + (i - 1) * 2.1, S = Math.sin(a), C = Math.cos(a), X = x + S * 1.7, Z = z + C * 1.7, w = i * .05; s.form('eggbomb', X, 1.4, Z, .62, { mat: 'paper', d: [.42, .37, .31], c: NONE, wait: w, life: .13, in: 0, out: 0, tick: (k, u, dt, t) => { k.y = Math.max(.1, 1.5 - 90 * t * t); k.roll = t * 20; } }); s.after(w + .12, () => { for (let j = 0; j < 4; j++) { const q = rnd(0, TAU), v = rnd(1, 2.6); s.form('claybit', X, .15, Z, rnd(.45, .75), { mat: 'paper', d: [.42, .37, .31], c: NONE, life: 1, in: 0, out: .3, tick: (k, u, dt, t) => { k.x = X + Math.sin(q) * v * Math.min(t, .5); k.z = Z + Math.cos(q) * v * Math.min(t, .5); k.y = Math.max(.05, .15 + 2.6 * t - 8 * t * t); k.pitch = Math.min(t, .5) * 9; k.roll = Math.min(t, .5) * 7; } }); } for (let j = 0; j < 9; j++) { const o = rnd(-.2, 1.3), e = rnd(-1.5, 1.5); fume(s, X + S * o + C * e, rnd(.1, .5), Z + C * o - S * e, 2, { a: [.28, .5], v: [.2, 1.1], s: [.3, .6], s1: [.9, 1.5], life: [.9, 2.1] }); } }); }
      s.ring(9, (a) => { const X = x + Math.sin(a) * r * .72, Z = z + Math.cos(a) * r * .72; s.after(.16, () => fume(s, X, .1, Z, 4, { v: [.4, 1.4], a: [.35, .6], s: [.4, .7], s1: [1.1, 1.8], life: [1.2, 2.4] })); });
      const X = x + BX * 1.35, Z = z + BZ * 1.35, pose = (t) => ({ x: X, y: .75 + ease(clamp(t / .5)) * 1.0 + Math.sin(t * 2) * .05, z: Z, yaw: CAM + Math.sin(t * 1.7) * .22, pitch: -.42, k: .75 + ease(clamp(t / .6)) * .35 + clamp((t - 1.1) * 1.6) * .35 });
      piece(s, 2.0, { wait: .12, life: 1.75, in: .30, how: 'burn', out: .55, bye: 'burn' }, pose, [['smokeface', { mat: 'ink', d: [.050, .042, .068], c: [.34, .28, .50] }], ['smokeeyes', { mat: 'ember', c: mul(red.c, .9), d: red.d, wait: .45, life: 1.25, in: .1 }]]);
    },
    hexed(s, u, dur) { if ((s.held = (s.held || 0) + 1) > 9) return; const D = Math.min(dur, 6), ph = rnd(0, 6), y = () => 1.52 * (u.scale || 1); for (let j = 0; j < 2; j++) s.strand('smoke', (q) => (u.dead ? .0001 : .10 + .03 * Math.sin(q * 9 + ph)), (q, t) => { const a = q * TAU * 1.02 + t * (1.1 + j) + ph, r = .24 * (u.scale || 1) + .03 * Math.sin(q * 7 + t * 4); return [u.x + Math.cos(a) * r, y() + (j - .5) * .13 + Math.sin(a * 2 + t) * .03, u.z + Math.sin(a) * r]; }, { life: D, draw: .25, out: .4, c: mul(smoke.c, .16), d: SHADE }); },
  },

  // it is not the man who is nailed down
  'Shadow Bind': {
    pal: [violet, steel], snd: { cast: [['~hiss', .5, 2600, 5200, .10, 4], ['silk', .3, .7]], land: [['wood', .7, 1.1, .05], ['wood', .7, 1.25, .13], ['wood', .7, 1.0, .20], ['~tone', .18, 210, 196, 1.0, 'triangle', .22]] },
    hex(s, x, z, r) { s.sigil(x, z, r, { rings: 1, n: 5, st: 2, band: 'none', life: .9, in: .10, how: 'sweep', out: .6, spin: 0, c: mul(violet.c, .30), d: violet.d }); fume(s, x, .1, z, 8, { r: [.2, r * .8] }); },
    hexed(s, u, dur) {
      if ((s.held = (s.held || 0) + 1) > 7) return; const a = CAM + HALF - .30 + rnd(-.22, .22), z0 = (u.scale || 1) * 1.80, D = Math.min(dur, 2.6), q0 = Math.sin(a), q1 = Math.cos(a), X = u.x + q0 * .1, Z = u.z + q1 * .1, P2 = (x, y) => [X + q0 * y * z0 - q1 * x * z0, Z + q1 * y * z0 + q0 * x * z0];
      s.form('shadebound', X, .03, Z, 1, { mat: 'ink', d: SHADE, c: mul(violet.c, .09), ...lying(a), life: D, in: .14, how: 'tall', out: .3, bye: 'fade', tick: (k, v, dt, t) => { const w = Math.sin(t * 34) * .05 * Math.exp(-t * 1.2); k.s = [z0 * (1 + w), z0, .03]; k.roll = 0; } });
      [[-.46, .78], [.44, .66], [0, .92]].forEach(([px, py], i) => { const [NX, NZ] = P2(px, py), w = .05 + i * .075; s.form('pinkunai', NX, 0, NZ, 1.12, { mat: 'metal', d: [.46, .46, .55], c: mul(violet.c, .30), wait: w, life: D - w, in: 0, out: .2, bye: 'burn', dir: [.28 - i * .2, 1, .22], roll: i * 2, tick: (k, v, dt, t) => { k.y = Math.max(-.10, 3.2 * (1 - t / .06)); k.dir = [.28 - i * .2 + Math.sin(t * 70) * .10 * Math.exp(-t * 9), 1, .22]; } }); s.after(w + .06, () => { s.chips(NX, .05, NZ, 4, { v: [1, 3] }); });
        cord(s, () => [u.x + (i - 1) * .22, (1.0 + i * .2) * (u.scale || 1), u.z], [NX, .30, NZ], .017, { sag: .02, wait: w + .08, life: D - w - .1, draw: .06, c: mul(violet.c, .22), d: SHADE }); });
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5); },
  },

  // he swung from the gate of a shrine. The gate has come along
  'Hook Swing': {
    pal: [red, straw], trail: false, air: .55, high: 3.0, snd: { cast: [['~hiss', .6, 500, 1900, .4, 1.8], ['wood', .3, .8]], land: [['slam', .9, .7], ['wood', 1.0, .45, .02], ['rattle', .5, .6, .15]], hit: [['hit', .7, .7]] },
    up(s, x, z) {
      const c = s.c, X = (c.x + x) / 2 + BX * 1.2, Z = (c.z + z) / 2 + BZ * 1.2; s.strand('silk', .034, (u) => { const h = s.hand(); return [lerp(h.x || c.x, X, u), lerp(h.y || 1.4, 7.6, u), lerp(h.z || c.z, Z, u)]; }, { p: 1, life: .52, draw: .05, out: .06, c: mul(straw.c, .10), d: [.16, .12, .07] }); s.form('fourclaw', X, 7.6, Z, 1.1, { mat: 'metal', d: [.16, .16, .19], c: mul(steel.c, .1), life: .5, roll: 0, pitch: Math.PI });
    },
    land(s, x, z, r) {
      const X = x + BX * .95, Z = z + BZ * .95, size = 2.75; piece(s, size, { life: 1.6, in: 0, out: .4, bye: 'burn' }, (t) => { const f = clamp(t / .09), w = Math.exp(-Math.max(0, t - .09) * 5); return { x: X, y: 1.5 * (1 - f) + Math.abs(Math.sin(t * 30)) * .05 * w, z: Z, yaw: CAM + .16, roll: .16 * (1 - f) + Math.sin(t * 21) * .05 * w - .05, pitch: -.10 - Math.sin(t * 17) * .05 * w }; }, [['toriired', { mat: 'paper', d: [.36, .038, .022], c: NONE }], ['toriiblack', { mat: 'paper', d: [.026, .022, .026], c: NONE }]]);
      cord(s, [X - RX * .34 * size, .70 * size, Z - RZ * .34 * size], [X + RX * .34 * size, .70 * size, Z + RZ * .34 * size], (u) => .055 + .035 * Math.sin(u * Math.PI), { p: 1, sag: .28, life: 1.5, wait: .05, draw: 0, out: .3, c: mul(straw.c, .08), d: STRAW });
      for (const e of [-1, 1]) { const a = X + RX * e * .43 * size, b = Z + RZ * e * .43 * size; s.dust(a, .1, b, 9, { flat: true, v: [1, 4] }); s.chips(a, .15, b, 10); } s.sigil(x, z, r, { rings: 0, fill: 'cracks', life: 1.5, in: .05, how: 'grow', out: .8, spin: 0, c: mul(red.c, .06), d: [.02, .015, .018], a: .8 }); s.wave(x, z, .8, .3); s.ring(12, (a) => s.dust(x + Math.sin(a) * r * .5, .1, z + Math.cos(a) * r * .5, 2, { dir: [Math.sin(a), .1, Math.cos(a)], cone: .3, v: [2, 5] }));
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 9, { dir: [h.dx, .6, h.dz], cone: .5, v: [3, 8] }); },
  },

  // out of the wet place on the floor somebody stands up, does one thing, and lies down in it again
  'Umbral Legion': {
    pal: [ink, red], lead: .30, beat: .085, trail: false, snd: { cast: [['whisper', .8, .8], ['wet', .5, .6, .1]], land: [['~hiss', .7, 3400, 900, .10, 3], ['wet', .35, 1.2, .03]], hit: [['slash', .6, .9]] },
    mark(s, x, z, r, lead, i) {
      const a = CAM + Math.PI + [-.9, .9, 0, -1.7, 1.7, .4][i % 6] + rnd(-.2, .2), d = 1.65, X = x + Math.sin(a) * d, Z = z + Math.cos(a) * d, yaw = a + Math.PI, D = lead + .52; s.sigil(X, Z, .62, { rings: 0, fill: 'pool', life: D + .1, in: .12, how: 'grow', out: .3, spin: 0, c: mul(violet.c, .10), d: SHADE, a: .8 });
      piece(s, 1.62, { life: D, in: .02, out: .16, bye: 'fade' }, (t) => { const up = ease(clamp(t / (lead * .8))), dn = clamp((t - lead - .22) / .28), st = ease(clamp((t - lead + .05) / .07)); return { x: X + Math.sin(yaw) * st * .22, y: lerp(-1.75, 0, up) - dn * dn * 1.9, z: Z + Math.cos(yaw) * st * .22, yaw, pitch: lerp(-.62, .30, st) }; }, [['shadechop', { mat: 'ink', d: [.010, .008, .018], c: mul(violet.c, 1.15) }], ['smokeeyes', { mat: 'ember', c: mul(red.c, 1.0), d: red.d, at: [0, .99, .13], sz: [.42, .42, .6] }]]); fume(s, X, .1, Z, 3, { v: [.3, 1.2] });
    },
    land(s, x, z, r, i) { cut(s, [x + rnd(-.1, .1), 2.1, z], [x, .10, z + rnd(-.1, .1)], .045, { life: .22, c: mul(violet.c, 1.0) }); drops(s, x, 1.1, z, 13, { up: 1.3, v: [2, 6] }); s.bits(T.gob, x, .1, z, 5, { c: [.010, .008, .014], add: 0, lit: 1, up: 1.4, v: [1, 3], s: [.05, .1], g: 10, land: 2 }); if (i % 2 === 0) s.light(x, 1, z, 6, 2.4, .1); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5, { up: 1.5 }); },
  },

  // the sun goes out behind him, and what is left of it he puts on: a straw coat, black as a field after the fire
  'Eclipse Veil': {
    pal: [moon, violet], snd: { cast: [['~tone', .35, 220, 70, 1.0, 'sine'], ['choir', .3, .55, .1], ['silk', .5, .5, .55]] },
    bless(s, dur) {
      const c = s.c, V = new THREE.Vector3(), D = 1.35, pose = (t) => { const q = ease(clamp((t - .75) / .55)); return { x: c.x + BX * lerp(1.0, .22, q), y: lerp(2.15, 1.35, q), z: c.z + BZ * lerp(1.0, .22, q), yaw: CAM, pitch: -.62, roll: t * .25, k: ease(clamp(t / .3)) * lerp(1, .22, q) }; };
      piece(s, 1.35, { life: D, in: .02, out: .06 }, pose, [['coronarim', { mat: 'ember', c: mul(moon.c, 1.1), d: mul(violet.c, .3), sz: [1.12, 1.12, 1] }], ['coronarim', { mat: 'ember', c: mul(violet.c, .8), d: violet.d, sz: [1.2, 1.2, 1], rot: (t) => [0, 0, .7 - t * .5], at: [0, 0, -.03] }], ['moonslice', { mat: 'void', d: SHADE, c: NONE, sz: [1.12, 1.12, 1] }], ['moonslice', { mat: 'void', d: SHADE, c: NONE, sz: [1.12, 1.12, 1], rot: [0, 0, Math.PI] }]]); const l = s.lamp(c.x + BX * 1.5, 2.6, c.z + BZ * 1.5, 12, 4.5, D); l.p = 12;
      for (let i = 0; i < 9; i++) { const row = i < 5 ? 0 : 1, n = row ? 4 : 5, a = ((row ? i - 5 : i) - (n - 1) / 2) * (row ? .62 : .54) + Math.PI, r = row ? .26 : .22; s.form('strawtuft', c.x, 0, c.z, .40, { mat: 'paper', d: i % 2 ? [.105, .088, .066] : [.066, .054, .048], c: NONE, life: 0, wait: .9 + i * .04, in: .2, how: 'grow', out: .5, bye: 'burn', tick: (k, u, dt, t) => { c.body.at(row ? 'spine' : 'chest', V); const w = c.yaw + a, m = .10 * Math.sin(t * 3 + i * 1.7); k.x = V.x + Math.sin(w) * r; k.y = V.y + (row ? .10 : .20); k.z = V.z + Math.cos(w) * r; k.yaw = w; k.pitch = -.38 - m; k.s = [.62, row ? .46 : .54, .52]; } }); }
      let e = 1; return (dt, t) => { if ((e -= dt) < 0) { e = .55; c.body.at('chest', V); s.one(T.ash, V.x + rnd(-.3, .3), V.y + rnd(-.2, .2), V.z + rnd(-.3, .3), { c: [.03, .026, .03], add: 0, lit: 1, vy: -.35, s: .06, spin: 2, life: 1.2 }); } };
    },
  },

  // a paper lantern turns by the heat of its own flame, and the little cut-out men run round the walls. Then the lantern goes out, and the men do not
  'Thousand Shadows': {
    pal: [paper, violet], lead: .52, snd: { cast: [['rattle', .3, .7], ['chime', .25, .6, .1], ['whisper', .7, 1.1, .1]], land: [['~hiss', .9, 5200, 1200, .16, 2.2], ['~tone', .4, 90, 40, .5, 'triangle'], ['silk', .8, .6, .03]], hit: [['squelch', .5, 1.2]] },
    mark(s, x, z, r, lead) {
      const spin = (t) => t * 3 + t * t * 9, D = lead + .06; piece(s, 1.75, { life: D, in: .10, how: 'pop', out: .04 }, (t) => ({ x, y: .55 + Math.sin(t * 6) * .06, z, yaw: spin(t), roll: .08 }), [['turnframe', { mat: 'paper', d: [.035, .022, .024], c: NONE }], ['turnpaper', { mat: 'paper', d: [.95, .72, .40], c: mul(paper.c, .22) }]]); s.lamp(x, 1.6, z, 15, r * 1.4, lead);
      s.sigil(x, z, r, { rings: 1, spokes: 6, st: 0, band: 'none', life: D, in: .16, how: 'grow', out: .06, spin: 4.4, c: mul(paper.c, .20), d: [.05, .04, .03] });
      const N = 14; for (let i = 0; i < N; i++) { const R0 = r * (i % 2 ? .82 : .52), a0 = i / N * TAU, z0 = i % 2 ? 1.95 : 1.55; s.form('shaderun', x, .03, z, 1, { mat: 'ink', d: SHADE, c: mul(violet.c, .08), life: D + .46, wait: .05, in: .10, how: 'fade', out: .22, tick: (k, u, dt, t) => { const T0 = lead - .05, q = Math.min(t, T0), a = a0 + spin(q) * .8, g = ease(clamp((t - T0) / .16)), R = lerp(R0, .35, g); k.x = x + Math.sin(a) * R; k.z = z + Math.cos(a) * R; k.y = .025 + i * .0012; const face = lerp(0, 1, g), h = a + face * Math.PI; k.yaw = h + Math.PI; k.pitch = -HALF; const w = Math.sin(t * 22 + i) * .08; k.s = [z0 * (1 + w), z0 * (1 + g * .5), .03]; } }); }
    },
    land(s, x, z, r) {
      s.ring(12, (a, i) => cut(s, [x + Math.sin(a) * r * .95, .9 + (i % 3) * .3, z + Math.cos(a) * r * .95], [x - Math.sin(a) * r * .35, 1.2 - (i % 3) * .3, z - Math.cos(a) * r * .35], .038, { wait: i * .012, life: .30, c: mul(violet.c, .9) }));
      s.sigil(x, z, r * .98, { rings: 0, fill: 'pit', life: .9, in: .05, how: 'close', out: .6, spin: .5, c: mul(violet.c, .20), d: SHADE, a: .9 }); s.bits(T.ember, x, 1.4, z, 16, { v: [1, 4], g: 3, s: [.03, .08], c: [1.2, .55, .15] }); chaff(s, x, 1.4, z, 14, PAPER, { v: [1.5, 5], s: [.05, .13], g: 2.5 }); drops(s, x, .8, z, 26, { flat: true, v: [2, 7] }); s.wave(x, z, .8, .35); s.quake(.3, x, z);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 9, { v: [3, 8] }); },
  },

  // ================================================================================================ Tools of War
  // four points, one hole, no handle. The first thing that he was given and the last that he will let go of
  'Shuriken': {
    pal: [steel, violet], trail: false, fast: 21, snd: { cast: [['~hiss', .5, 6800, 9800, .06, 6], ['~hiss', .3, 5200, 7600, .06, 6, .03]], hit: [['slash', .3, 2.8], ['wood', .25, 2.4]] },
    shot(s, q) { s.fly(q, 'flatstar', 1.12, { mat: 'metal', d: [.50, .52, .60], c: mul(steel.c, .45), face: 'flat', rate: 34, lean: -HALF + .35 }); s.tail(q, 'light', .055, { n: 8, c: mul(violet.c, .8) }); },
    die(s, q) { this.stuck(s, q); }, wall(s, q) { this.stuck(s, q); },
    stuck(s, q) { const v = Math.hypot(q.vx, q.vz) || 1, dx = q.vx / v, dz = q.vz / v; s.form('flatstar', q.x + dx * .2, .14, q.z + dz * .2, 1.12, { mat: 'metal', d: [.40, .41, .50], c: mul(steel.c, .12), yaw: Math.atan2(dx, dz) + HALF, roll: rnd(0, 1.5), life: .9, in: 0, out: .3, bye: 'burn' }); sparks(s, q.x, .15, q.z, 4); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [h.dx, .3, h.dz], cone: .3, v: [3, 7], s: [.02, .06] }); sparks(s, h.x, h.y, h.z, 2, { v: [1, 4] }); },
  },

  // dried water chestnuts, boiled in salt. The iron ones are for people he respects
  'Caltrops': {
    pal: [steel, red], trail: false, snd: { cast: [['bone', .4, 2.4], ['bone', .4, 2.8, .05], ['rattle', .5, 1.7, .08]], land: [['rattle', .8, 2.4, .05], ['wood', .35, 1.6]], hit: [['bone', .3, 1.9]] },
    land(s, x, z, r) { s.dust(x, .1, z, 4, { flat: true }); },
    field(s, f) {
      const x = f.x, z = f.z, r = f.r, D = f.dur; piece(s, 1.35, { life: D, in: .02, out: .4, bye: 'burn' }, (t) => { const q = clamp(t / .3); return { x: x + BX * .2, y: Math.abs(Math.sin(q * 6)) * .4 * (1 - q), z: z + BZ * .2, yaw: CAM + .7 + (1 - q) * 5 }; }, [['spilltube', { mat: 'paper', d: BAMBOO, c: NONE }]]);
      for (let i = 0; i < 26; i++) { const a = i * 2.4 + rnd(-.2, .2), d = r * Math.sqrt((i + .8) / 26.5) * .97, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d, T0 = .16 + d * .10, w = i * .006, yaw = rnd(0, 6), size = rnd(.72, 1.0), hot = i % 5 === 0; s.form('waternut', x, 0, z, size, { mat: 'metal', d: hot ? [.34, .022, .030] : [.23, .23, .28], c: mul(steel.c, .20), wait: w, life: D - w, in: .02, out: .4, bye: 'burn', tick: (k, u, dt, t) => { const q = clamp(t / T0), b = clamp((t - T0) / .16); k.x = lerp(x, X, q); k.z = lerp(z, Z, q); k.y = Math.sin(q * Math.PI) * .7 + Math.sin(b * Math.PI) * .10; k.yaw = yaw + (1 - q) * 9; k.pitch = (1 - b) * 5 * (1 - q); } }); }
      s.sigil(x, z, r, { rings: 1, band: 'dots', st: 0, life: D, in: .4, how: 'grow', out: .6, spin: .05, c: mul(steel.c, .12), d: [.02, .02, .03] }); let e = .5; return (dt, t) => { if ((e -= dt) < 0) { e = .55; const [X, Z] = s.spot(x, z, r * .9); s.one(T.star, X, .3, Z, { c: mul(steel.c, .7), s: .10, s1: .02, life: .25 }); } };
    },
    hit(s, u, h) { drops(s, h.x, .12, h.z, 5, { up: 1.7, v: [.8, 2.4], s: [.02, .06] }); if (Math.random() < .4) s.pool(h.x, h.z, .35); },
  },

  // a throwing knife with three black pearls on its string. It is the string that burns
  'Kunai Burst': {
    pal: [foxfire, steel], trail: false, fast: 19, snd: { cast: [['~hiss', .5, 3600, 5600, .12, 3], ['whoosh', .5, 1.6]], land: [['fire_boom', .55, 1.5], ['fire_boom', .4, 1.9, .07], ['fire_boom', .35, 2.2, .14], ['crate', .3, 1.6, .02]], hit: [['fire_hit', .3, 1.4]] },
    shot(s, q) { s.fly(q, 'bombkunai', .74, { mat: 'metal', d: [.17, .165, .19], c: mul(foxfire.c, .10), face: 'dir', twirl: 13 }); s.tail(q, 'flame', .05, { n: 8, c: mul(foxfire.c, .6), d: foxfire.d }); let e = 0; q.tick = (dt) => { if ((e -= dt) < 0) { e = .035; s.one(T.spark, q.x, q.y + .04, q.z, { c: [1.6, .8, .25], vx: rnd(-1, 1), vy: rnd(.2, 1.4), vz: rnd(-1, 1), s: .05, life: .25, g: 4 }); s.one(T.smoke1, q.x, q.y, q.z, { c: [.09, .08, .09], add: 0, lit: 1, a: .35, s: .10, s1: .28, life: .5 }); } }; },
    land(s, x, z, r) {
      const a0 = rnd(0, TAU); for (let j = 0; j < 3; j++) s.after(j * .07, () => { const a = a0 + j * TAU / 3, X = x + Math.sin(a) * r * .38, Z = z + Math.cos(a) * r * .38, q = r * (.62 - j * .06); for (let m = 0; m < 2; m++) s.arc('flame', { x: X, y: .25 + m * .4, z: Z, yaw: a + m * 2, r: q, w: q * .55, from: 0, to: 340, lift: .3 + m * .5, dome: .3, life: .30, c: mul(foxfire.c, .8), d: foxfire.d }); s.bits(T.flame, X, .4, Z, 5, { c: mul(foxfire.c, .9), v: [.8, 2.4], up: 1, s: [.25, .5], s1: .1, life: [.2, .42], spin: 3 }); s.dust(X, .5, Z, 5, { c: [.045, .04, .045], v: [.8, 2.6], up: 1.2, life: [.6, 1.3] }); sparks(s, X, .5, Z, 7, { c: [1.4, .7, .2] }); s.light(X, 1, Z, 16, r * 1.6, .12); });
      s.sigil(x, z, r * .9, { rings: 0, fill: 'ash', life: 1.8, in: .05, out: .9, spin: 0, c: mul(foxfire.c, .14), d: [.012, .010, .010] }); s.form('bombkunai', x, 0, z, .74, { mat: 'metal', d: [.17, .165, .19], c: mul(foxfire.c, .3), dir: [.3, -1, .2], life: .9, in: 0, out: .3, bye: 'burn', tick: (k) => { k.y = .62; } }); s.chips(x, .2, z, 8);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .8, h.dz], cone: .5, v: [3, 7] }); },
  },
  // folded it goes up a sleeve. Unfolded it is as wide as a door, and it knows the way home
  'Windmill Shuriken': {
    pal: [steel, red], trail: false, fast: 15, snd: { cast: [['iron', .4, 1.9], ['whoosh', .9, .6, .04], ['~tone', .2, 96, 120, .5, 'sawtooth', .05]], land: [['iron', .4, 2.2]], hit: [['slash', .6, .6]] },
    shot(s, q) {
      const size = 1.18, w = 15; let spin = 0; piece(s, size, { life: 0, in: .02, out: .08 }, (t) => { spin = t * w; return { x: q.x, y: q.y, z: q.z, yaw: spin, pitch: -HALF + .22 }; }, [...[0, 1, 2, 3].map((i) => ['foldwing', { mat: 'metal', d: i % 2 ? [.17, .17, .20] : [.22, .22, .27], c: mul(steel.c, .30), at: [0, 0, .03 * (i - 1.5)], rot: (t) => [0, 0, i * HALF * ease(clamp(t / .14))] }]), ['foldhub', { mat: 'metal', d: [.30, .012, .020], c: mul(red.c, .25), sz: [.9, .9, .9] }]], () => q.gone);
      for (let j = 0; j < 2; j++) s.strand('light', (u) => (q.gone ? .0001 : .045 * (1 - u)), (u) => { const a = spin - u * 1.9 + j * Math.PI; return [q.x + Math.cos(a) * size * .97, q.y + Math.sin(a) * .1, q.z - Math.sin(a) * size * .97]; }, { life: .95 * 2.2, draw: .05, out: .1, c: mul(steel.c, .55), wait: .08, tick: null });
      let e = 0; q.tick = (dt) => { if ((e -= dt) < 0) { e = .07; const a = rnd(0, TAU); s.dust(q.x + Math.cos(a) * .9, .08, q.z + Math.sin(a) * .9, 1, { v: [.5, 1.6], s: [.12, .25], s1: [.4, .6] }); if (Math.random() < .4) sparks(s, q.x + Math.cos(a), .1, q.z + Math.sin(a), 2); } };
    },
    caught(s, q) { const c = s.c, h = s.hand(); s.say([['iron', .5, 1.6], ['hit', .2, 1.5]]); sparks(s, h.x || c.x, h.y || 1.2, h.z || c.z, 6); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 14, { dir: [h.dz, .2, -h.dx], cone: .35, v: [4, 10] }); if (Math.random() < .25) flesh(s, h.x, h.y, h.z, 1, h.dz, -h.dx, .6); },
  },

  // he goes over backwards and leaves the air full of needles. There is a wire through every one of them
  'Backflip Scatter': {
    pal: [steel, moon], trail: false, air: .50, high: 2.6, snd: { cast: [['jump', .5, 1.2], ['~hiss', .4, 5600, 8800, .3, 3, .1]], land: [['glass', .22, 1.7], ['~tone', .22, 880, 1320, .10, 'triangle', .10], ['~hiss', .6, 8200, 2600, .14, 4, .30]], hit: [['slash', .35, 2.6]] },
    up(s, x, z) { s.pins = []; s.to = [x, z]; for (let i = 0; i < 13; i++) { const a = i / 13 * TAU, d = 2.35 * (i % 2 ? 1 : .70), X = x + Math.sin(a) * d, Z = z + Math.cos(a) * d; s.pins.push([X, Z, a]); const w = .10 + (i * 5 % 13) * .026, f = .10; s.form('pinneedles', X, 0, Z, 2.0, { mat: 'metal', d: [.50, .52, .60], c: mul(steel.c, .6), wait: w, life: 1.6 - w, in: 0, out: .3, bye: 'burn', dir: [Math.sin(a) * -.25, -1, Math.cos(a) * -.25], tick: (k, u, dt, t) => { const q = Math.min(1, t / f), c0 = lerp(3.6, .84, q); k.y = c0; const p = t > f ? Math.sin((t - f) * 60) * .10 * Math.exp(-(t - f) * 8) : 0; k.dir = [Math.sin(a) * -.25 + p, -1, Math.cos(a) * -.25]; } }); } },
    land(s, x, z, r) {
      const N = s.pins?.length ? s.pins : Array.from({ length: 13 }, (_, i) => [x + Math.sin(i / 13 * TAU) * 2, z + Math.cos(i / 13 * TAU) * 2, 0]), n = N.length; for (let i = 0; i < n; i++) { const p = N[i], q = N[(i + 5) % n], w = i * .012; s.strand('light', .024, (u, t) => { const g = clamp((t - .30 + w) / .06), k = Math.sin(t * 90 + i) * .03 * Math.sin(u * Math.PI) * (1 - g); return [lerp(p[0], q[0], u), .95 + Math.sin(u * Math.PI) * g * .75 + k, lerp(p[1], q[1], u)]; }, { wait: w, life: .46, draw: .08, out: .12, c: mul(moon.c, 1.1) }); }
      s.after(.30, () => { s.sigil(x, z, r * .92, { rings: 1, n: 13, st: 5, band: 'none', life: .45, in: .02, out: .4, spin: 0, y: .6, c: mul(moon.c, .55), d: steel.d }); s.light(x, 1, z, 10, r * 1.4, .1); for (const p of N) sparks(s, p[0], .7, p[1], 2); drops(s, x, .8, z, 12, { flat: true, v: [3, 7] }); });
    },
    hit(s, u, h) { drops(s, h.x, .9, h.z, 9, { dir: [h.dz, .15, -h.dx], cone: .15, v: [4, 8] }); drops(s, h.x, .9, h.z, 6, { dir: [-h.dz, .15, h.dx], cone: .15, v: [4, 8] }); },
  },

  // a slip of paper on the ground, with a red eye on it. Leave it where it is
  'Blast Tags': {
    pal: [foxfire, paper], trail: false, snd: { cast: [['silk', .5, 1.6], ['wood', .3, 2.0, .06]], land: [['fire_boom', .9, .8], ['silk', .9, .5, .04], ['~tone', .4, 110, 38, .5, 'triangle']], hit: [['fire_hit', .4, .9]] },
    set(s, x, z) { const a = CAM + rnd(-.5, .5), w = rnd(0, 6), pose = (t) => ({ x, y: .07 + ease(clamp(t / .25)) * .0 + (1 - ease(clamp(t / .3))) * 1.1, z, yaw: a + (1 - ease(clamp(t / .3))) * 4, pitch: -HALF + .10 + Math.sin(t * 2.4 + w) * .05 }); piece(s, 1.12, { life: 0, in: .05, how: 'grow', out: .1 }, pose, [['blastpaper', { mat: 'paper', d: PAPER, c: NONE }], ['blastsign', { mat: 'ember', c: mul(red.c, .75), d: red.d, tick: null }]]); let e = 0; s.every?.(9, .4, () => { if (s.over) return; if ((e = (e + 1) % 3) === 0) s.one(T.ember, x + rnd(-.2, .2), .12, z + rnd(-.3, .3), { c: [1.2, .3, .1], vy: .5, s: .04, life: .8 }); }); },
    land(s, x, z, r) {
      const N = 14; for (let i = 0; i < N; i++) { const a0 = i / N * TAU, h = (i % 7) / 7, w = i * .008, size = rnd(.55, .85); for (const n of ['blastpaper', 'blastsign']) s.form(n, x, 0, z, size, { ...(n === 'blastpaper' ? { mat: 'paper', d: PAPER, c: mul(foxfire.c, .5) } : { mat: 'ember', c: mul(red.c, .9), d: red.d }), wait: w, life: .60, in: .03, out: .32, bye: 'burn', tick: (k, u, dt, t) => { const q = ease(clamp(t / .5)), a = a0 + q * 2.6, R = .25 + q * r * (.45 + h * .4); k.x = x + Math.sin(a) * R; k.z = z + Math.cos(a) * R; k.y = .3 + q * (.5 + h * 2.4); k.yaw = a + HALF * .4; k.pitch = -.35 + Math.sin(t * 17 + i) * .4; k.roll = Math.sin(t * 13 + i * 2) * .5; } }); }
      for (let j = 0; j < 3; j++) s.arc('flame', { x, y: .2 + j * .55, z, yaw: j * 2.1, r: r * (.60 + j * .17), w: r * .30, from: 0, to: 350, lift: .7, life: .40 + j * .05, c: mul(foxfire.c, .75), d: foxfire.d });
      s.sigil(x, z, r, { rings: 1, fill: 'rays', band: 'none', life: .9, in: .04, how: 'grow', out: .6, spin: .4, c: mul(foxfire.c, .35), d: [.03, .008, .003] }); s.dust(x, .5, z, 12, { c: [.05, .042, .045], up: 1.6, v: [1, 4], life: [.7, 1.7] }); s.bits([21, 23], x, .5, z, 6, { c: mul(foxfire.c, .55), up: 1.8, v: [1.5, 5], s: [.18, .34], s1: .1, life: [.25, .5], spin: 2 }); s.bits(T.ash, x, 1, z, 20, { c: [.10, .08, .07], add: 0, lit: 1, up: 1.4, v: [1, 4], g: 1.2, s: [.05, .12], spin: 4, life: [1, 2.2] }); s.light(x, 1.4, z, 26, r * 2, .22); s.wave(x, z, .8, .3); s.chips(x, .2, z, 10);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 9, { dir: [h.dx, 1, h.dz], cone: .5, v: [3, 8] }); },
  },

  // the armoury has been stood on its head. Nothing in it was tied down
  'Storm of Steel': {
    pal: [steel, violet], lead: .24, trail: false, snd: { cast: [['wood', .8, .6], ['rattle', .8, .9, .10], ['iron', .4, 1.4, .2]], land: [['anvil', .16, 2.0], ['wood', .3, 1.7, .01]], hit: [['slash', .3, 1.9]] },
    over(s, x, z, R, dur) { const D = dur + .5, L = { mat: 'paper', d: [.085, .026, .028], c: NONE }, X = x + BX * 1.6, Z = z + BZ * 1.6; piece(s, 1.7, { life: D, in: .16, how: 'pop', out: .3, bye: 'burn' }, (t) => ({ x: X, y: 4.35 + Math.sin(t * 7) * .10, z: Z, yaw: CAM + Math.sin(t * 9) * .12, roll: Math.PI + Math.sin(t * 13) * .10, pitch: .35 }), [['armsrack', L]]); s.sigil(x, z, R, { rings: 1, band: 'teeth', st: 0, life: D, in: .2, out: .4, spin: .3, c: mul(steel.c, .16), d: steel.d }); },
    mark(s, x, z, r, lead, i) {
      const n = ['sickleknife', 'prongdagger', 'hookbaton', 'shortsword'][i % 4], size = [1.95, 1.75, 1.7, 1.8][i % 4], a = rnd(0, TAU), lean = [Math.sin(a) * .35, i % 4 === 0 ? 1 : -1, Math.cos(a) * .35], deep = i % 4 === 0 ? .1 : size * .86; s.form(n, x, 6, z, size, { mat: 'metal', d: i % 4 === 2 ? [.17, .14, .15] : [.42, .43, .52], c: mul(steel.c, .30), life: lead + 1.05, in: .02, out: .35, bye: 'burn', roll: rnd(0, 6), tick: (k, u, dt, t) => { const q = clamp(t / lead), w = t > lead ? Math.sin((t - lead) * 55) * .11 * Math.exp(-(t - lead) * 7) : 0; k.y = lerp(5.4, deep, q * q); k.x = x - lean[0] * (1 - q) * 2; k.z = z - lean[2] * (1 - q) * 2; k.dir = [lean[0] + w, lean[1], lean[2] - w]; k.roll = (1 - q) * 9 + i; } });
    },
    land(s, x, z, r, i) { sparks(s, x, .15, z, 5); if (i % 2) s.chips(x, .1, z, 3, { v: [1, 3.5] }); else s.dust(x, .1, z, 2, { flat: true, v: [.4, 1.4] }); if (i % 3 === 0) s.light(x, .6, z, 6, 2, .07); },
    hit(s, u, h) { drops(s, h.x, h.y + .3, h.z, 9, { up: 1.2, v: [2, 6] }); },
  },

  // a cane, a paper cone, a breath. The frog that it came from is no longer with us either
  'Poison Darts': {
    pal: [venom, paper], trail: false, fast: 20, snd: { cast: [['~hiss', .5, 1500, 700, .05, 3], ['~hiss', .3, 2600, 1800, .05, 3, .03]], hit: [['bone', .2, 3.0], ['bubble', .3, 1.7]] },
    from(s) { const c = s.c, h = c.body.at('head', s.vM ||= new THREE.Vector3()), [dx, dz] = fwd(s); return new THREE.Vector3(h.x + dx * 1.0, Math.min(1.45, h.y), h.z + dz * 1.0); },
    wind(s) { const c = s.c, V = new THREE.Vector3(); s.form('blowpipe', c.x, 0, c.z, .92, { mat: 'paper', d: [.12, .15, .06], c: NONE, life: .85, in: .10, how: 'tall', out: .12, tick: (k, u, dt, t) => { c.body.at('head', V); const [dx, dz] = fwd(s); k.x = V.x + dx * .14; k.y = V.y - .02; k.z = V.z + dz * .14; k.dir = [dx, -.04 + Math.sin(t * 60) * .01, dz]; } }); },
    shot(s, q) { s.fly(q, 'conedart', .82, { mat: 'paper', d: q.i % 2 ? [.62, .57, .46] : [.44, .014, .022], c: NONE, face: 'dir', twirl: 22 }); s.tail(q, 'vine', .040, { n: 8, c: mul(venom.c, .55), d: venom.d }); s.one(T.smoke1, q.x, q.y, q.z, { c: [.5, .5, .5], a: .12, s: .10, s1: .3, life: .25 }); },
    die(s, q) { const v = Math.hypot(q.vx, q.vz) || 1; s.form('conedart', q.x, .30, q.z, .82, { mat: 'paper', d: [.62, .57, .46], c: NONE, dir: [q.vx / v, -.8, q.vz / v], life: .8, in: 0, out: .3, bye: 'burn' }); },
    hit(s, u, h) {
      if (Math.random() < .55) { const ph = rnd(0, 6), y0 = h.y + rnd(-.3, .3); s.form('conedart', h.x, y0, h.z, .82, { mat: 'paper', d: [.62, .57, .46], c: NONE, life: .9, in: 0, out: .2, dir: [h.dx, -.15, h.dz], tick: (k, v, dt, t) => { k.x = u.x - h.dx * .34; k.z = u.z - h.dz * .34; k.y = y0; k.dir = [h.dx, -.15 + Math.sin(t * 40) * .1 * Math.exp(-t * 7), h.dz]; } }); for (let j = 0; j < 3; j++) s.strand('vine', (w) => .012 * (1 - w), (w) => [u.x - h.dx * .30 + Math.sin(ph + j * 2.1) * w * .22 - h.dz * w * (j - 1) * .1, y0 + Math.cos(ph + j * 2.1) * w * .34, u.z - h.dz * .30 + Math.sin(ph + j * 2.1 + 1) * w * .22 + h.dx * w * (j - 1) * .1], { life: .8, draw: .3, out: .3, c: mul(venom.c, .6), d: venom.d }); }
      s.bits(T.bubble, h.x, h.y, h.z, 5, { c: mul(venom.c, .4), v: [.2, 1.4], s: [.05, .13], life: [.4, .9] }); s.bits(T.smoke2, h.x, h.y, h.z, 2, { c: [.10, .15, .04], add: 0, lit: 1, a: [.3, .5], v: [.2, .8], s: [.2, .3], s1: [.5, .7], life: [.5, .9] }); drops(s, h.x, h.y, h.z, 3, { v: [1, 3] });
    },
  },

  // the smith who made them put his own face in the middle. He is still in there, and he turns the blades himself
  'Demon Wind Shuriken': {
    pal: [violet, red], trail: false, snd: { cast: [['growl', .5, 1.5], ['iron', .5, 1.1, .05], ['~hiss', .6, 700, 2100, .5, 1.6]], hit: [['slash', .4, .8]] },
    mote(s, p, i) {
      const size = .98; let a = i; piece(s, size, { life: 0, in: .16, how: 'pop', out: .2 }, (t) => { a = t * 13 + i; return { x: p.x, y: 1.0 + Math.sin(t * 5 + i * 2) * .16, z: p.z, yaw: CAM, pitch: -.95 + Math.sin(t * 3 + i) * .12, roll: 0 }; }, [['demonstar', { mat: 'metal', d: [.085, .060, .115], c: mul(violet.c, .42), rot: (t) => [0, 0, t * 13 + i] }], ['demoneyes', { mat: 'ember', c: mul(red.c, 1.1), d: red.d, rot: (t) => [0, 0, t * 13 + i] }]], () => p.gone);
      s.strand('smoke', (u) => .17 * Math.sin(Math.min(1, .25 + u) * Math.PI) ** .7 * (1 - u * .5), (u) => { const b = (p.a || 0) - u * 1.05, R = Math.hypot(p.x - (s.cx ?? s.c.x), p.z - (s.cz ?? s.c.z)); return [p.x + (Math.cos(b) - Math.cos(p.a || 0)) * R, 1.0 + Math.sin(u * 7 + i) * .10, p.z + (Math.sin(b) - Math.sin(p.a || 0)) * R]; }, { life: 0, draw: .2, out: .3, c: mul(violet.c, .38), d: SHADE }); if (!i) { s.cx = s.c.x; s.cz = s.c.z; s.sigil(s.c.x, s.c.z, 1.6, { rings: 0, fill: 'spiral', life: 1.6, to: 3.2, in: .2, out: .9, spin: 3, c: mul(violet.c, .20), d: SHADE }); }
      let e = 0; p.tick = (dt) => { if ((e -= dt) < 0) { e = .09; s.one(T.smoke2, p.x, .9, p.z, { c: [.055, .035, .085], add: 0, lit: 0, a: .4, s: .2, s1: .5, life: .5, spin: 2 }); if (Math.random() < .3) sparks(s, p.x, 1, p.z, 1, { c: [.9, .3, .9] }); } };
    },
    die(s) { if (!s.over) s.end(.14); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 8, { dir: [h.dz, .3, -h.dx], cone: .5, v: [3, 8] }); },
  },

  // ================================================================================================ Dragon Ninpo
  // a plank, a wine jar, a helmet, a stone. The wood does not care, and nor does what comes after the stone
  'Nunchaku Flurry': {
    pal: [straw, steel], trail: false, beat: .11, snd: { cast: [['wood', .7, 1.7], ['whoosh', .5, 1.8]], again: [['wood', .6, 2.1], ['~hiss', .4, 1800, 3400, .08, 3]], hit: [['hit', .5, 1.4], ['bone', .3, 1.3]] },
    blow(s, b) {
      const j = ((s.turn | 0) + b.i) % 4, [dx, dz] = fwd(s, b.yaw), n = ['plankhalf', 'jarhalf', 'helmhalf', 'rockhalf'][j], e = (b.i - (b.n - 1) / 2) * .42, X = b.x + dx * 1.62 + dz * e, Z = b.z + dz * 1.62 - dx * e, Y = [1.15, .85, 1.25, 1.0][j], size = [1.15, 1.1, 1.15, 1.05][j], D = [PALE, [.115, .060, .040], [.060, .055, .080], [.20, .19, .20]][j], mt = ['paper', 'metal', 'metal', 'stone'][j], hitT = .05, y0 = Y - (j === 3 ? 0 : .3) * size;
      for (const m of [1, -1]) { const v = rnd(1.6, 2.6), sp = rnd(5, 9), turn = j ? (m > 0 ? 0 : Math.PI) : 0; s.form(n, X, y0, Z, size, { mat: mt, d: D, c: mul(steel.c, .06), life: .62, in: .03, how: 'pop', out: .18, bye: 'burn', yaw: CAM + turn, tick: (k, u, dt, t) => { const f = Math.max(0, t - hitT); k.x = X + RX * m * f * v + dx * f * 1.4; k.z = Z + RZ * m * f * v + dz * f * 1.4; k.y = Math.max(.08, y0 + (j ? 0 : (m > 0 ? .30 : -.0) * size) + f * 1.8 - f * f * 8); if (j) k.roll = -f * sp * .7; else { k.roll = (m > 0 ? 0 : Math.PI) + f * sp * m; if (m < 0) k.y = Math.max(.08, k.y + .30 * size); } k.pitch = f * 2 - .3; } }); }
      s.strand('chain', .030, (u, t) => { const q = (u * .8 + t * 5.5) * TAU, h = s.hand(), R = .62; return [(h.x || b.x) + dx * (.35 + Math.sin(q) * .5) + dz * Math.sin(q * 2) * R * .55, (h.y || 1.1) + .1 + Math.cos(q) * R * .7, (h.z || b.z) + dz * (.35 + Math.sin(q) * .5) - dx * Math.sin(q * 2) * R * .55]; }, { life: .17, draw: 0, out: .09, c: mul(steel.c, .3), d: [.4, .4, .45] });
      s.after(hitT, () => { s.bits(T.star, X, Y, Z, 1, { c: [1.6, 1.3, .8], v: 0, s: .55, s1: .1, life: .10 }); chaff(s, X, Y, Z, 8, D.map((v) => v * 1.6), { v: [2, 5.5] }); if (j === 1) s.bits(T.drop, X, Y, Z, 12, { c: [.30, .20, .10], add: 0, lit: 1, up: 1.5, v: [2, 5], s: [.03, .08], g: 11, life: .8 }); });
    },
    hit(s, u, h) { drops(s, h.x, h.y + .2, h.z, 5, { dir: [h.dx, .7, h.dz], cone: .5 }); },
  },

  // the wheels of the burning cart. The toll was a look at the driver, and here he is, on both sides
  'Art of the Fire Wheels': {
    pal: [foxfire, red], trail: false, snd: { cast: [['wood', .8, .5], ['fire_cast', .7, .8, .05], ['growl', .4, 1.1, .1]], hit: [['fire_hit', .3, 1.1], ['wood', .3, .9]] },
    mote(s, p, i) {
      const size = 1.12; piece(s, size, { life: 0, in: .18, how: 'pop', out: .25, bye: 'burn' }, (t) => ({ x: p.x, y: .56 * size + Math.abs(Math.sin(t * 11 + i)) * .05, z: p.z, yaw: Math.atan2(p.vx || 0, p.vz || 1) + HALF, roll: 0 }), [['oxwheel', { mat: 'paper', d: [.060, .032, .024], c: mul(foxfire.c, .32), rot: (t) => [0, 0, t * 8] }], ...[0, Math.PI].map((y) => ['wheelface', { mat: 'flesh', d: [.34, .115, .070], c: mul(foxfire.c, .20), at: [0, 0, y ? -.05 : .05], rot: (t) => [0, y, Math.sin(t * 3 + i) * .3], sz: [1.05, 1.05, 1.05] }])], () => p.gone);
      s.strand('flame', (u) => .24 * (1 - u) + .02, (u) => { const b = (p.a || 0) - u * .85, a = p.a || 0, R = Math.hypot(p.x - s.c.x, p.z - s.c.z); return [p.x + (Math.cos(b) - Math.cos(a)) * R, .34 + u * .6 + Math.sin(u * 9 + i * 2 + a * 5) * .10, p.z + (Math.sin(b) - Math.sin(a)) * R]; }, { life: 0, draw: .1, out: .2, c: mul(foxfire.c, .75), d: foxfire.d });
      const l = i < 2 ? s.lamp(p.x, .8, p.z, 9, 3.6) : null; let e = 0; p.tick = (dt) => { if (l) { l.x = p.x; l.z = p.z; } if ((e -= dt) < 0) { e = .06; const a = rnd(0, TAU); s.one(T.flame + (Math.random() * 4 | 0), p.x + Math.cos(a) * .1, .60 + Math.sin(a) * .5, p.z, { c: mul(foxfire.c, .7), vy: 1.2, vx: -(p.vx || 0) * .15, vz: -(p.vz || 0) * .15, s: rnd(.18, .30), s1: .04, life: .3 }); if (Math.random() < .3) s.one(T.ember, p.x, .1, p.z, { c: [1.4, .5, .1], vy: rnd(.5, 2), s: .04, life: .7, g: 2 }); } };
    },
    die(s) { if (!s.over) s.end(.14); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { v: [2, 6] }); s.bits(T.ember, h.x, h.y, h.z, 4, { c: [1.4, .5, .1], v: [1, 4], s: [.03, .06], g: 3 }); },
  },

  // the old one with the drums on his back is only ever heard from below. Here one runs past the drums
  'Thunder Step': {
    pal: [bolt, paper], trail: false, go: .24, snd: { cast: [['drum', .7, 1.6], ['drum', .7, 1.4, .06], ['drum', .75, 1.2, .12], ['drum', .8, 1.0, .18]], land: [['light_boom', .7, 1.2], ['thunder', .6, 1.1, .05]], hit: [['zap', .4, 1.2]] },
    leave(s, x, z) { s.a0 = [x, z]; s.d0 = 0; s.dr = []; s.bits(T.zap, x, .8, z, 6, { v: [1, 3], s: [.15, .3], life: [.08, .2] }); },
    run(s, dt) {
      const c = s.c, [x0, z0] = s.a0 || [c.x, c.z], d = Math.hypot(c.x - x0, c.z - z0), D = s.dr ||= [], [dx, dz] = fwd(s); if (d >= (s.d0 || 0) && D.length < 8) {
        s.d0 = d + .62; const e = D.length % 2 ? 1 : -1, X = c.x + dx * .5 + dz * e * .95, Z = c.z + dz * .5 - dx * e * .95, Y = 1.55 + (D.length % 3) * .12, t0 = s.G.t; D.push([X, Y, Z]); const i = D.length;
        piece(s, 1.12, { life: 1.0, in: .04, how: 'pop', out: .3, bye: 'burn' }, (t) => { const w = Math.exp(-t * 7) * Math.sin(t * 70) * .10; return { x: X, y: Y + Math.sin(t * 3 + i) * .05, z: Z, yaw: CAM + w, pitch: -.62, k: 1 + w }; }, [['stormdrum', { mat: 'paper', d: [.30, .018, .026], c: NONE }], ['stormskin', { mat: 'paper', d: [.60, .54, .42], c: mul(bolt.c, .10) }], ['stormmark', { mat: 'ink', d: [.012, .008, .016], c: mul(bolt.c, .25) }]]);
        const p = D[D.length - 2] || [x0, 1.1, z0], ph = rnd(0, 9); s.strand('volt', (u) => .10 * (1 - Math.abs(u - .5)), (u, t) => { const q = Math.sin(u * Math.PI), f = Math.floor(t * 28); return [lerp(p[0], X, u) + Math.sin(u * 23 + ph + f * 1.7) * .16 * q, lerp(p[1], Y, u) + Math.cos(u * 19 + ph + f * 2.3) * .16 * q, lerp(p[2], Z, u) + Math.sin(u * 27 + f) * .16 * q]; }, { life: .30, draw: .02, out: .16, c: mul(bolt.c, .9), d: bolt.d }); s.light(X, Y, Z, 10, 3, .08); s.sigil(X, Z, .5, { y: Y, rings: 2, st: 0, band: 'none', to: 2.2, life: .3, in: .02, out: .24, tilt: -.62, yaw: CAM, spin: 0, c: mul(bolt.c, .30), d: bolt.d });
      }
      s.one(T.zap, c.x + rnd(-.4, .4), rnd(.3, 1.6), c.z + rnd(-.4, .4), { s: rnd(.15, .3), life: .08, rot: rnd(0, 6) });
    },
    arrive(s, x, z) { for (const [X, Y, Z] of (s.dr || [])) { const ph = rnd(0, 9); s.strand('volt', (u) => .085 * (1 - u * .6), (u, t) => { const f = Math.floor(t * 26); return [lerp(X, x, u) + Math.sin(u * 21 + ph + f) * .2 * Math.sin(u * Math.PI), lerp(Y, .1, u * u), lerp(Z, z, u) + Math.cos(u * 17 + ph + f * 2) * .2 * Math.sin(u * Math.PI)]; }, { wait: .06, life: .22, draw: .03, out: .14, c: mul(bolt.c, .8), d: bolt.d }); } s.wave(x, z, .5, .3, .3); s.sigil(x, z, 1.5, { rings: 1, fill: 'cracks', life: .8, in: .03, how: 'grow', out: .6, spin: 0, c: mul(bolt.c, .35), d: [.02, .015, .03] }); s.light(x, 1, z, 14, 4, .12); },
    hit(s, u, h) { s.bits(T.zap, h.x, h.y, h.z, 3, { v: [.5, 2], s: [.15, .35], life: [.06, .16] }); drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .3, h.dz], cone: .5 }); },
  },

  // a toy from a market stall, bamboo rings on a string, that wags when a child pulls it. He pulls it harder
  'Dragon Flail': {
    pal: [leaf, red], trail: false, rate: 11, snd: { cast: [['rattle', .9, .8], ['wood', .7, .7, .05]], again: [['rattle', .4, 1.1], ['whoosh', .3, .8]], hit: [['wood', .5, .8], ['hit', .5, .7]] },
    spin(s, r, dur) {
      const c = s.c, N = 17, w = 6.6, at = (i, t) => { const lag = i * .172, g = ease(clamp(t / .3)), a = t * w - lag, R = (r * .92 - i * .012 * r) * g + .3, y = 1.0 + Math.sin(t * 7 - i * .62) * .34 * g + i * .008; return [c.x + Math.sin(a) * R, y, c.z + Math.cos(a) * R]; }, q = new THREE.Quaternion();
      for (let i = 1; i < N; i++) { const z0 = 1.12 - Math.max(0, i - 9) * .075; s.form('toyjoint', c.x, 1, c.z, z0, { mat: 'paper', d: i % 3 === 0 ? [.34, .016, .022] : i % 2 ? [.20, .26, .085] : [.15, .19, .065], c: NONE, life: 0, in: .06, wait: i * .008, out: .3, bye: 'burn', tick: (k, u, dt, t) => { const p = at(i, t), n = at(i - 1, t); k.x = p[0]; k.y = p[1]; k.z = p[2]; k.dir = [n[0] - p[0], n[1] - p[1], n[2] - p[2]]; k.roll = 0; } }); }
      const H = (t) => { const p = at(0, t), n = at(-1, t); return { x: p[0], y: p[1], z: p[2], yaw: Math.atan2(n[0] - p[0], n[2] - p[2]), pitch: -(n[1] - p[1]) * 1.6 - .12 + Math.sin(t * 19) * .10 }; }; piece(s, 1.45, { life: 0, in: .08, out: .3, bye: 'burn' }, H, [['toyhead', { mat: 'paper', d: [.36, .018, .024], c: NONE }], ['toyeyes', { mat: 'paper', d: [.70, .64, .46], c: mul(red.c, .1) }]]);
      s.arc('claw', { x: c.x, y: 1, z: c.z, r: r, w: .34, from: 0, to: 300, life: .5, c: mul(leaf.c, .4), d: leaf.d }); let e = .2; return (dt, t) => { if ((e -= dt) < 0) { e = .12; const p = at(0, t); s.dust(p[0], .1, p[2], 1, { v: [.4, 1.2] }); chaff(s, p[0], p[1], p[2], 2, [.36, .30, .14]); } };
    },
    stop(s) { const c = s.c; s.say([['rattle', .8, .7]]); chaff(s, c.x, .8, c.z, 16, [.30, .30, .12], { flat: true, v: [2, 6] }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [h.dz, .4, -h.dx], cone: .5, v: [2, 7] }); sparks(s, h.x, h.y, h.z, 1); },
  },

  // foxfire. It has been following travellers over the marsh for four hundred years, and it has nine tails now
  'Art of the Inferno': {
    pal: [foxfire, violet], trail: false, fast: 12.5, snd: { cast: [['fire_cast', .8, .9], ['~tone', .30, 520, 1240, .20, 'sawtooth'], ['~tone', .20, 1240, 640, .18, 'sawtooth', .2]], land: [['fire_boom', 1.0, .65], ['growl', .6, 1.7, .02], ['thunder', .3, .8, .1]], hit: [['fire_hit', .4, .7]] },
    shot(s, q) {
      const size = 1.30; piece(s, size, { life: 0, in: .08, how: 'pop', out: .06 }, (t) => ({ x: q.x, y: q.y + Math.sin(t * 15) * .12, z: q.z, yaw: Math.atan2(q.vx, q.vz), pitch: -Math.cos(t * 15) * .18 }), [['foxfirehead', { mat: 'molten', d: [.24, .050, .014], c: mul(foxfire.c, .95) }], ['foxslits', { mat: 'ink', d: SHADE, c: NONE }]], () => q.gone);
      const v = Math.hypot(q.vx, q.vz) || 1, nx = q.vx / v, nz = q.vz / v; for (let j = 0; j < 5; j++) { const e = (j - 2) / 2; s.strand('flame', (u) => .17 * Math.sin(Math.min(1, .22 + u * .8) * Math.PI) ** .7, (u, t) => [q.x - nx * (.25 + u * 1.7) + nz * (e * u * .85 + Math.sin(u * 7 - t * 17 + j) * .11 * u), q.y + .02 + Math.sin(t * 15 - u * 3) * .12 + (1 - Math.abs(e)) * u * .55 + Math.cos(u * 6 - t * 15 + j) * .08 * u, q.z - nz * (.25 + u * 1.7) - nx * (e * u * .85 + Math.sin(u * 7 - t * 17 + j) * .11 * u)], { life: 0, draw: .12, out: .12, c: mul(foxfire.c, .8), d: foxfire.d, before: null, tick: (k) => { if (q.gone && !k.left) { k.left = 1; s.G.fx.r.remove(k, .1); } } }); }
      const l = s.lamp(q.x, 1.2, q.z, 18, 5); let e = 0; q.tick = (dt) => { l.x = q.x; l.z = q.z; if ((e -= dt) < 0) { e = .04; s.one(T.ember, q.x, q.y, q.z, { c: [1.4, .5, .12], vx: rnd(-1, 1), vy: rnd(.3, 2), vz: rnd(-1, 1), s: .06, life: .6 }); } if (q.gone) l.p = 0; };
    },
    land(s, x, z, r) {
      s.end(.05); for (let i = 0; i < 9; i++) { const e = (i - 4) / 4, h = r * (.92 - Math.abs(e) * .22); s.form('foxtail', x, 0, z, 1, { mat: 'molten', d: [.26, .045, .012], c: mul(foxfire.c, .9), wait: Math.abs(e) * .05, life: .95, in: .14, how: 'tall', out: .3, bye: 'burn', tick: (k, u, dt, t) => { const w = Math.sin(t * 6 + i * 1.3) * .10, sp = e * 1.10; k.x = x + BX * .5 + RX * e * .75; k.z = z + BZ * .5 + RZ * e * .75; k.y = 0; k.dir = [RX * Math.sin(sp + w) + BX * .28, Math.cos(sp), RZ * Math.sin(sp + w) + BZ * .28]; k.roll = i + Math.sin(t * 5 + i); k.s = [h * 1.1, h * 1.06, h * 1.1]; } }); }
      piece(s, 2.3, { life: .85, in: .06, how: 'pop', out: .25, bye: 'burn' }, (t) => ({ x: x - BX * .1, y: .95 + Math.sin(t * 9) * .08, z: z - BZ * .1, yaw: CAM + Math.sin(t * 4) * .2, pitch: -.25 - Math.max(0, .2 - t) * 3 }), [['foxfirehead', { mat: 'molten', d: [.24, .050, .014], c: mul(foxfire.c, .9) }], ['foxslits', { mat: 'ink', d: SHADE, c: NONE }]]);
      s.arc('flame', { x, y: .3, z, r: r * .95, w: r * .5, from: 0, to: 350, lift: .5, life: .4, c: mul(foxfire.c, .7), d: foxfire.d }); s.sigil(x, z, r, { rings: 0, fill: 'fire', life: 1.7, in: .06, how: 'grow', out: .9, spin: .1, c: mul(foxfire.c, .40), d: [.05, .010, .004] }); s.bits([21, 22, 23, 24], x, .5, z, 12, { c: mul(foxfire.c, .8), up: 1, v: [2, 6], s: [.3, .6], s1: .1, life: [.25, .5] }); s.dust(x, .6, z, 10, { c: [.05, .04, .045], up: 1.6, v: [1, 4] }); s.light(x, 1.6, z, 30, r * 2, .3); s.wave(x, z, 1, .3); s.chips(x, .2, z, 10);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .9, h.dz], cone: .6 }); s.bits(T.flame, h.x, h.y, h.z, 3, { c: mul(foxfire.c, .7), v: [.4, 1.4], up: 1, s: [.2, .35], s1: .05, life: .4 }); },
  },

  // the night is painted on paper, as everybody suspected. He puts a finger through it
  'Art of the Piercing Void': {
    pal: [paper, violet], trail: false, fast: 13, snd: { cast: [['silk', 1.0, .7], ['~tone', .3, 340, 90, .35, 'sine', .03]], land: [['silk', .8, .45]], hit: [['~hiss', .6, 3200, 500, .14, 2.4]] },
    shot(s, q) {
      const size = 1.55, yaw = () => Math.atan2(q.vx, q.vz), F = { mat: 'paper', d: [.54, .50, .43], c: mul(violet.c, .05) }; let n = 0, d = 0; const side = () => { const y = yaw(); return Math.abs(Math.sin(y - CAM)) > .75 ? y - .62 * Math.sign(Math.sin(y - CAM)) : y; }, face = () => (Math.cos(side() - CAM) < 0 ? side() + Math.PI : side());
      piece(s, size, { life: 0, in: .06, how: 'grow', out: .10 }, (t) => ({ x: q.x, y: q.y + .1, z: q.z, yaw: face(), pitch: -.42, roll: t * 2.5, k: 1 + Math.sin(t * 30) * .04 }), [['tornrim', F], ['moonslice', { mat: 'void', d: SHADE, c: mul(violet.c, .5), sz: [.94, .94, 1], at: [0, 0, -.03] }], ['moonslice', { mat: 'void', d: SHADE, c: mul(violet.c, .5), sz: [.94, .94, 1], at: [0, 0, -.03], rot: [0, 0, Math.PI] }]], () => q.gone);
      q.tick = (dt) => { d += Math.hypot(q.vx, q.vz) * dt; if (d > 1.05 && n < 12) { d = 0; n++; const f = face(), X = q.x, Z = q.z, Y = q.y + rnd(-.15, .25), z0 = rnd(.55, .85), R = rnd(0, 6); piece(s, z0, { life: .75, in: .05, how: 'pop', out: .4, bye: 'pop' }, { x: X, y: Y, z: Z, yaw: f, pitch: -.42, roll: R }, [['tornrim', F], ['moonslice', { mat: 'ink', d: SHADE, c: NONE, sz: [.94, .94, 1], at: [0, 0, -.03] }], ['moonslice', { mat: 'ink', d: SHADE, c: NONE, sz: [.94, .94, 1], at: [0, 0, -.03], rot: [0, 0, Math.PI] }]]); chaff(s, X, Y, Z, 3, PAPER, { v: [.8, 2.4], s: [.05, .12], g: 1.5 }); } if (Math.random() < .5) { const a = rnd(0, TAU), R = rnd(.9, 1.5); s.one(T.ash, q.x + Math.cos(a) * R, q.y + rnd(-.6, .6), q.z + Math.sin(a) * R, { c: PAPER, add: 0, lit: 1, vx: -Math.cos(a) * 3.4 + q.vx * .5, vz: -Math.sin(a) * 3.4 + q.vz * .5, s: rnd(.05, .10), s1: .02, spin: 6, life: .35 }); } };
    },
    die(s, q) { chaff(s, q.x, q.y, q.z, 14, PAPER, { v: [1, 4], s: [.05, .14], g: 1.6 }); s.wave(q.x, q.z, .5, .2, .3); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 10, { dir: [-h.dx, .2, -h.dz], cone: .3, v: [3, 7] }); },
  },

  // the thunder has only one sandal left, and puts it down where he tells it to
  'Lightning Kick': {
    pal: [bolt, straw], trail: false, air: .52, high: 2.8, snd: { cast: [['jump', .6, 1.0], ['~hiss', .5, 2400, 6200, .4, 2, .1]], land: [['wood', 1.2, .35], ['light_boom', .9, .8, .01], ['thunder', .9, .9, .04]], hit: [['zap', .5, .8]] },
    up(s, x, z) { s.to = [x, z];
      const origin = [s.c.x, .16, s.c.z];
      discharge(s, origin, [x, .21, z], { width: .091, color: bolt.c, life: .41, bow: 2.65, wait: .117, forks: 1, bend: .061 });
       const c = s.c, yaw = Math.atan2(x - c.x, z - c.z); s.yw = yaw; s.sigil(x, z, 2.0, { rings: 2, band: 'none', st: 0, life: .5, in: .2, how: 'close', out: .05, spin: 0, c: mul(bolt.c, .20), d: bolt.d }); },
    land(s, x, z, r) {
      const yaw = CAM + .55, X = x + BX * 1.55, Z = z + BZ * 1.55, size = 2.7, D = 1.15; piece(s, size, { life: D, in: 0, out: .35, bye: 'burn' }, (t) => { const f = clamp(t / .07), w = Math.exp(-Math.max(0, t - .07) * 7); return { x: X, y: 3.4 * (1 - f) + Math.abs(Math.sin(t * 34)) * .07 * w, z: Z, yaw, pitch: .30 * (1 - f) + Math.sin(t * 26) * .05 * w, roll: Math.sin(t * 19) * .05 * w }; }, [['highsandal', { mat: 'paper', d: [.145, .078, .042], c: NONE }], ['sandalcord', { mat: 'paper', d: [.36, .014, .024], c: NONE }]]);
      s.after(.05, () => { for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + rnd(-.2, .2), L = r * rnd(.75, 1), ph = rnd(0, 9); s.strand('volt', (u) => .13 * (1 - u) + .02, (u, t) => { const f = Math.floor(t * 24), q = u * L + .4; return [x + Math.sin(a + Math.sin(u * 11 + ph + f) * .16) * q, .10 + Math.abs(Math.sin(u * 9 + f)) * .22 * (1 - u), z + Math.cos(a + Math.sin(u * 11 + ph + f) * .16) * q]; }, { life: .42, draw: .05, out: .26, c: mul(bolt.c, .85), d: bolt.d }); } for (let j = 0; j < 2; j++) { const ph = rnd(0, 9); s.strand('volt', .15, (u, t) => { const f = Math.floor(t * 26), q = Math.sin(u * Math.PI); return [X + Math.sin(u * 17 + ph + f * 1.3) * .35 * q + j * .1, lerp(1.2, 9, u), Z + Math.cos(u * 13 + ph + f * 2.1) * .35 * q]; }, { life: .22, draw: 0, out: .12, c: mul(bolt.c, 1), d: bolt.d }); } });
      for (const e of [.20, -.17]) s.form('cube', x - BX * .9 + Math.sin(yaw) * e * size, .025, z - BZ * .9 + Math.cos(yaw) * e * size, [size * .38, .02, size * .10], { mat: 'ember', c: mul(bolt.c, .55), d: bolt.d, yaw, wait: .06, life: 1.0, in: .02, out: .7, bye: 'fade' });
      s.sigil(x, z, r, { rings: 0, fill: 'cracks', life: 1.4, in: .04, how: 'grow', out: .8, spin: 0, c: mul(bolt.c, .30), d: [.02, .015, .03] }); s.dust(X, .2, Z, 12, { flat: true, v: [2, 5] }); s.chips(X, .2, Z, 14); s.light(x, 1.8, z, 30, r * 2, .16); s.wave(x, z, 1.1, .3); s.quake(.4, x, z);
    },
    hit(s, u, h) { s.bits(T.zap, h.x, h.y, h.z, 4, { v: [.5, 2], s: [.2, .4], life: [.06, .18] }); drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .5, h.dz], cone: .5, v: [3, 8] }); },
  },

  // three of the nine signs are enough. The slips light themselves
  'Ninpo Trance': {
    pal: [violet, red], snd: { cast: [['wood', .3, 2.4], ['wood', .3, 2.7, .28], ['wood', .3, 3.0, .56], ['choir', .5, .75, .7], ['~tone', .18, 111, 111, 1.6, 'triangle', .7]] },
    bless(s, dur) {
      const c = s.c; ['sealone', 'sealtwo', 'sealthree'].forEach((n, i) => { const w = i * .28; piece(s, 1.9, { wait: w, life: i === 2 ? .62 : .30, in: .05, how: 'pop', out: i === 2 ? .3 : .04, bye: i === 2 ? 'burn' : 'fade' }, (t) => ({ x: c.x + BX * .75, y: 2.45 + Math.sin(t * 6) * .03, z: c.z + BZ * .75, yaw: CAM + .25 - i * .25, pitch: -.55 }), [[n, { mat: 'flesh', d: [.38, .27, .23], c: mul(violet.c, .22) }], ['sleeves', { mat: 'paper', d: [.085, .062, .125], c: NONE, sz: [1.5, 1.5, 1.5].map((v) => v * .88 / 1.5) }]]); s.after(w, () => { s.sigil(c.x, c.z, .7 + i * .35, { rings: 1, n: 3 + i * 2, st: i ? 2 : 1, band: 'none', life: .8, in: .04, how: 'sweep', out: .5, spin: .5, c: mul(violet.c, .38), d: violet.d }); }); });
      for (let i = 0; i < 7; i++) { const a0 = i / 7 * TAU, pose = (t) => { const a = a0 + t * .75, r = .78, b = (t * .5 + i / 7) % 1; return { x: c.x + Math.sin(a) * r, y: .95 + (c.y || 0) + Math.sin(t * 1.9 + i * 1.8) * .16, z: c.z + Math.cos(a) * r, yaw: CAM + Math.sin(a - CAM) * .55, pitch: -.42, k: .88 + .12 * Math.sin(b * TAU) }; }; piece(s, .46, { life: 0, wait: .6 + i * .05, in: .2, how: 'burn', out: .4, bye: 'burn' }, pose, [['charmstrip', { mat: 'paper', d: [.54, .49, .38], c: NONE }], ['charmsign', { mat: 'ink', d: [.012, .008, .018], c: mul(violet.c, .4) }], ['charmseal', { mat: 'paper', d: [.42, .010, .018], c: NONE }]]); }
      for (let j = 0; j < 2; j++) s.strand('smoke', (u) => .05 * Math.sin(u * Math.PI) + .004, (u, t) => { const a = t * -1.7 + j * Math.PI + u * 2.6, r = .52; return [c.x + Math.sin(a) * r, .25 + u * 1.2 + Math.sin(t * 2 + u * 4) * .08, c.z + Math.cos(a) * r]; }, { life: 0, draw: .5, out: .5, wait: .8, c: mul(violet.c, .42), d: violet.d });
      let e = 1.2; return (dt, t) => { if ((e -= dt) < 0) { e = .3; const a = rnd(0, TAU); s.one(T.ember, c.x + Math.sin(a) * .7, rnd(.6, 1.4), c.z + Math.cos(a) * .7, { c: mul(violet.c, .8), vy: .6, s: .05, s1: .01, life: .8 }); } };
    },
  },

  // it lives under the volcano, in the dark, and it comes up nine times
  'True Dragon Technique': {
    pal: [foxfire, ink], lead: .26, beat: .10, trail: false, snd: { cast: [['stone', .7, .6], ['growl', .8, .7, .05]], land: [['fire_boom', .5, .9], ['roar', .32, 1.5]], hit: [['fire_hit', .4, .6]] },
    mark(s, x, z, r, lead, i) { s.sigil(x, z, .95, { rings: 0, fill: 'cracks', life: lead + .5, in: lead * .8, how: 'grow', out: .4, spin: 0, c: mul(foxfire.c, .55), d: [.06, .012, .004] }); s.bits(T.ember, x, .05, z, 5, { c: [1.4, .5, .1], r: .5, flat: true, up: 2, v: [.4, 1.4], s: [.03, .07], life: [.3, .6] }); },
    land(s, x, z, r, i) {
      const a = CAM + HALF + (i % 2 ? .25 : Math.PI - .25) + rnd(-.5, .5), dx = Math.sin(a), dz = Math.cos(a), W = 2.5, H = 2.35 + (i % 3) * .3, X0 = x - dx * W * .5, Z0 = z - dz * W * .5, D = .78, sz = 1.20, at = (v) => { const q = v * Math.PI; return [X0 + dx * v * W, Math.sin(q) * H - .25, Z0 + dz * v * W]; }, hd = (t) => clamp(t / .52) * 1.12, bend = (v, t) => Math.sin(v * 9 - t * 14) * .14;
      s.strand('flame', (u) => (.05 + .21 * Math.sin(Math.min(1, u * 1.12) * Math.PI) ** .5), (u, t) => { const v = hd(t) - (1 - u) * .85, p = at(clamp(v, -.05, 1.1)); return [p[0] + dz * bend(v, t), p[1], p[2] - dx * bend(v, t)]; }, { life: D, draw: 0, out: .14, c: mul(foxfire.c, .85), d: [.09, .016, .006] });
      s.strand('bone', (u) => .075 * Math.sin(Math.min(1, u * 1.1) * Math.PI), (u, t) => { const v = hd(t) - (1 - u) * .85, p = at(clamp(v, -.05, 1.1)); return [p[0] + dz * bend(v, t), p[1] + .21, p[2] - dx * bend(v, t)]; }, { life: D, draw: 0, out: .14, c: mul(foxfire.c, .10), d: [.020, .012, .014] });
      piece(s, sz, { life: D - .10, in: .02, out: .05 }, (t) => { const v = hd(t), p = at(v), n = at(v + .02), b = bend(v, t), l = Math.hypot(n[0] - p[0], n[2] - p[2]) || .01; return { x: p[0] + dz * b, y: p[1], z: p[2] - dx * b, yaw: a, pitch: -Math.atan2(n[1] - p[1], l) }; }, [['emberhead', { mat: 'metal', d: [.055, .026, .028], c: mul(foxfire.c, .42) }], ['emberjaw', { mat: 'metal', d: [.055, .026, .028], c: mul(foxfire.c, .42), at: [0, -.06, .02], rot: (t) => [.25 + .40 * Math.sin(clamp(t / .5) * Math.PI), 0, 0] }], ['embereyes', { mat: 'ember', c: mul(foxfire.c, 1.1), d: foxfire.d }]]);
      s.bits([21, 22, 23], X0, .3, Z0, 6, { c: mul(foxfire.c, .8), up: 1.8, v: [1, 4], s: [.25, .5], s1: .08, life: [.2, .45] }); s.chips(X0, .1, Z0, 6, { up: 2 }); s.dust(X0, .2, Z0, 3, { v: [.6, 2] }); s.light(x, 1.6, z, 14, 4, .2); s.after(.46, () => { s.bits([21, 22], X0 + dx * W, .2, Z0 + dz * W, 4, { c: mul(foxfire.c, .7), up: 1, v: [1, 3], s: [.2, .4], s1: .05, life: .35 }); s.chips(X0 + dx * W, .1, Z0 + dz * W, 4); }); if (i % 3 === 0) s.quake(.18, x, z);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { up: 1.5, v: [2, 7] }); s.bits(T.ember, h.x, h.y, h.z, 3, { c: [1.4, .5, .1], v: [1, 4], g: 3, s: [.03, .07] }); },
  },
});

/** Zanshin: small wooden slips hang from his belt behind, one for every two cuts that nobody has noticed yet. Then everything that has been cut is told so. */
export const signature = voiced({
  pal: [moon, red], snd: { mark: [], land: [['~hiss', .9, 8200, 2600, .10, 4], ['slash', .8, .8, .02], ['wood', .5, 1.1, .16]], hit: [['slash', .4, 1.2]] },
  worn(s) {
    const c = s.c, V = new THREE.Vector3(), N = 8, st = { n: 0 }; for (let i = 0; i < N; i++) { const e = (i - (N - 1) / 2) * .29, w0 = rnd(0, 6), pose = (t) => { c.body.at('hips', V); const a = c.yaw + Math.PI + e, on = clamp(st.n / 2 - i), g = ease(on); return { x: V.x + Math.sin(a) * .27, y: V.y - .02 - (i % 2) * .05, z: V.z + Math.cos(a) * .27, yaw: a, pitch: -.30 - Math.sin(t * 3 + w0) * .10, roll: Math.sin(t * 2.3 + w0) * .16, k: Math.max(.001, g) }; }; piece(s, .20, { life: 0, in: .1, out: .3, bye: 'burn' }, pose, [['tallytag', { mat: 'paper', d: [.24, .15, .085], c: NONE }], ['tallycuts', { mat: 'ember', c: mul(red.c, .55), d: red.d }]]); }
    return (dt, t, n) => { st.n += (n - st.n) * Math.min(1, dt * 9); };
  },
  mark(s, x, z, r, lead) { const c = s.c; s.arc('light', { x: c.x, y: 1.0, z: c.z, yaw: 0, r: 1.5, w: .10, from: 0, to: 350, life: .5, c: mul(moon.c, .8), d: violet.d }); s.sigil(c.x, c.z, 5.5, { rings: 1, band: 'none', st: 0, life: lead + .25, in: lead, how: 'close', out: .2, spin: 0, c: mul(moon.c, .28), d: violet.d }); s.one(T.star, c.x + Math.sin(c.yaw) * .4, 1.3, c.z + Math.cos(c.yaw) * .4, { c: mul(moon.c, 1.6), s: .5, s1: .05, life: lead }); },
  /** One of them: n cuts open in it at once. */
  land(s, x, z, r, n = 3) {
    const N = Math.max(2, Math.min(6, n | 0)), a0 = rnd(0, Math.PI); for (let i = 0; i < N; i++) { const a = a0 + i / N * Math.PI + rnd(-.15, .15), y = 1.05 + rnd(-.35, .45), L = rnd(1.1, 1.7), up = rnd(-.5, .5), A = [x - RX * Math.cos(a) * L, y - Math.sin(a) * L * .62 - up * .2, z - RZ * Math.cos(a) * L], B = [x + RX * Math.cos(a) * L, y + Math.sin(a) * L * .62 + up * .2, z + RZ * Math.cos(a) * L]; for (const p of [A, B]) p[1] = Math.max(.1, p[1]); cut(s, A, B, .050, { wait: i * .018, life: .34, out: .26 }); s.strand('blood', (u) => .042 * Math.sin(u * Math.PI) * (.7 + .4 * Math.sin(u * 27)), (u, t) => { const f = t * t * 3 * (.5 + .5 * Math.sin(u * 19)); return [lerp(A[0], B[0], .2 + u * .6), Math.max(.04, lerp(A[1], B[1], .2 + u * .6) - f), lerp(A[2], B[2], .2 + u * .6)]; }, { p: 1, wait: .12 + i * .02, life: .45, draw: .03, out: .2, c: mul(red.c, .7), d: WET }); }
    piece(s, .55, { life: .8, in: .02, out: .25, bye: 'burn' }, (t) => ({ x: x - BX * .4, y: Math.max(.12, 1.9 + t * .8 - t * t * 6), z: z - BZ * .4, yaw: CAM + t * 3, pitch: -.4 + t * 4 }), [['tallytag', { mat: 'paper', d: [.24, .15, .085], c: NONE }], ['tallycuts', { mat: 'ember', c: mul(red.c, .7), d: red.d }]]);
    s.after(.12, () => { drops(s, x, 1.2, z, 22, { v: [3, 9], cone: 1 }); s.pool(x, z, rnd(.8, 1.3)); }); s.light(x, 1.4, z, 10, 3, .1);
  },
  hit(s, u, h) { drops(s, h.x, h.y, h.z, 10, { dir: [h.dz, .4, -h.dx], cone: .4, v: [3, 9] }); },
});

/** Moonless Night: it was a paper lantern after all. One cut, and it is dark; the rest one only hears. */
export const ultimate = voiced({
  pal: [paper, red], snd: { cast: [['bell', .3, .6], ['choir', .3, .5, .1]], land: [['~hiss', 1.0, 9000, 1200, .14, 3], ['silk', 1.0, .5, .03], ['drum', .8, .45, .06], ...[.14, .20, .25, .31, .36, .42].map((d, i) => ['slash', .5, 1.1 + (i * 7 % 5) * .2, d])], hit: [['slash', .3, 1.0]] },
  mark(s, x, z, r, lead) {
    const D = lead + .95, X = x + BX * 1.5, Z = z + BZ * 1.5, size = 2.9, k = (t) => ease(clamp(t / .35)), base = { life: D, in: .02, out: .3, bye: 'burn' }; for (const e of [1, -1]) { const pose = (t) => { const f = Math.max(0, t - lead), g = f * f; return { x: X + RX * e * (f * .9 + g * .5), y: Math.max(.55, 3.35 + Math.sin(t * 2) * .05 + (e > 0 ? f * .3 : 0) - g * 4.4), z: Z + RZ * e * (f * .9 + g * .5), yaw: CAM + (e > 0 ? 0 : 0), pitch: -.35, roll: .42 + e * Math.min(1.2, f * 1.6), k: k(t) }; }; piece(s, size, base, pose, [['lanternhalf', { mat: 'paper', d: [.80, .74, .60], c: mul(paper.c, .34), rot: [0, e > 0 ? HALF : -HALF, 0] }], ['lanterncap', { mat: 'paper', d: [.030, .022, .026], c: NONE, rot: [0, e > 0 ? 0 : Math.PI, 0] }]]); }
    const l = s.lamp(X - BX, 3.2, Z - BZ, 30, r * 1.8, D); s.during(D, (dt, t) => { l.p = t < lead ? 30 * k(t) * (.9 + .1 * Math.sin(t * 31)) : Math.max(0, 30 * (1 - (t - lead) * 9)); });
    s.sigil(x, z, r, { rings: 0, fill: 'pit', life: lead + 1.6, in: lead + .1, how: 'close', out: .9, spin: 0, c: mul(violet.c, .12), d: SHADE, a: .95 }); for (let i = 0; i < 16; i++) { const [px, pz] = s.spot(x, z, r * .9), h = rnd(.8, 2.4); s.after(rnd(.1, lead), () => s.one(T.smoke2, px, h * .2, pz, { c: [.03, .024, .045], add: 0, lit: 0, a: .5, vy: .5, s: .6, s1: 1.3, life: 1.2 })); }
  },
  land(s, x, z, r) {
    const w = r * 1.25, A = [x - RX * w, 1.9, z - RZ * w], B = [x + RX * w, .7, z + RZ * w]; cut(s, A, B, .085, { life: .75, draw: .03, out: .6, c: mul(moon.c, 2) }); s.strand('blood', (u) => .075 * Math.sin(u * Math.PI) ** .4 * (.7 + .4 * Math.sin(u * 41)), (u, t) => { const f = Math.max(0, t - .2); return [lerp(A[0], B[0], u), Math.max(.04, lerp(A[1], B[1], u) - f * f * 5 * (.4 + .6 * Math.abs(Math.sin(u * 23)))), lerp(A[2], B[2], u)]; }, { p: 1, wait: .3, life: .8, draw: .12, out: .3, c: mul(red.c, .6), d: WET });
    for (let i = 0; i < 16; i++) { const a = rnd(0, TAU), [px, pz] = s.spot(x, z, r * .7), L = rnd(1.4, 2.8), y = rnd(.5, 1.7); s.after(.12 + i * .021, () => { cut(s, [px - Math.sin(a) * L, y + rnd(-.4, .4), pz - Math.cos(a) * L], [px + Math.sin(a) * L, y + rnd(-.4, .4), pz + Math.cos(a) * L], .034, { life: .26, c: mul(violet.c, 1.0) }); if (i % 2) drops(s, px, y, pz, 12, { v: [3, 8], dir: [Math.cos(a), .3, -Math.sin(a)], cone: .4 }); if (i % 4 === 0) s.pool(px, pz, rnd(.8, 1.5)); }); }
    s.bits(T.ash, x, 3, z, 34, { r: [.2, 2.4], c: [.30, .27, .22], add: 0, lit: 1, v: [.5, 2.5], g: 1.4, s: [.05, .14], spin: 4, life: [1, 2.2] }); s.bits(T.ember, x, 3, z, 16, { r: [.2, 1.4], c: [1.3, .5, .12], v: [.5, 2.5], g: 2, s: [.03, .07], life: [.6, 1.3] }); s.wave(x, z, 1.1, .4, .5); s.quake(.5, x, z);
  },
  hit(s, u, h) { drops(s, h.x, h.y, h.z, 14, { dir: [h.dx, .5, h.dz], cone: .5, v: [4, 10] }); flesh(s, h.x, h.y, h.z, 1, h.dx, h.dz, .7); },
});
