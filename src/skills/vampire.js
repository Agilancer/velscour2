// The Vampire's book. An old house in the evening: velvet, silver, the bath running, bats in the hangings, mirrors with nobody in them, a court that has not eaten since the last time.
// He is polite. Everything here is something one would find in a good house, and it is always the wrong thing that is in it. See kit.js for the words.
import { impact } from './aftershock.js';
import * as THREE from 'three';
import { P, T, TAU, rnd, pick, mul, lerp, ease, clamp } from './kit.js';
import { voiced } from './noise.js';

export const models = [];
const blood = P('#ff2a34', 1.3, '#3a0308'), silver = P('#dfe6f5', 1.1, '#2c3038'), velvet = P('#c01a34', 1.0, '#2a050b'), night = P('#9a86c8', .9, '#0b0812'), lace = P('#d6cade', .8, '#15101a'), candle = P('#ffcf8a', 1.3, '#4a2208'), pale = P('#ffdcd2', .9, '#6a4a44'), moon = P('#c4d2f2', 1.1, '#1a2033'), rust = P('#e2603a', 1.0, '#30100a'), wine = P('#e0304e', 1.1, '#24030c'), ivory = P('#ffeed0', .9, '#6a5c46'), thorn = P('#b04a6a', .9, '#0c0408');
const HALF = Math.PI / 2, CAM = Math.PI / 4, RX = Math.cos(CAM), RZ = -Math.sin(CAM), BX = -Math.sin(CAM), BZ = -Math.cos(CAM), NONE = [0, 0, 0];
const SILVER = [.66, .68, .74], TARNISH = [.34, .33, .34], IRON = [.13, .125, .14], VELVET = [.27, .012, .022], BLACK = [.028, .020, .026], WET = [.32, .008, .014], CLOT = [.105, .006, .011], SKIN = [.46, .38, .36], EBONY = [.105, .030, .034], IVORY = [.66, .60, .48], GUM = [.24, .040, .048], PLATE = [.30, .35, .43];
const fwd = (s, y = s.c.yaw) => [Math.sin(y), Math.cos(y)], Y1 = new THREE.Vector3(0, 1, 0), E1 = new THREE.Euler(), QG = new THREE.Quaternion(), QP = new THREE.Quaternion(), VP = new THREE.Vector3(), VD = new THREE.Vector3();
/** Standing along dir, turned by roll about itself. */
const along = (dir, roll = 0, q = new THREE.Quaternion()) => q.setFromUnitVectors(Y1, VD.set(...dir).normalize()).multiply(QP.setFromAxisAngle(Y1, roll));
/** Several solids that are one thing. pose (or pose(t)) -> {x y z yaw pitch roll q k}; a part is [shape, dress], and in the dress: at [right, up, ahead] and rot [x y z] or a function of t, sz a size of its own. gone() lets go of it early. */
const piece = (s, K, base, pose, parts, gone) => parts.map(([shape, { at, rot, sz, ...o }]) => { const mine = new THREE.Quaternion(); return s.form(shape, 0, -9, 0, K, { ...base, ...o, tick: (k, u, dt, t) => { if (gone?.()) { if (!k.left) { k.left = 1; s.G.fx.f.remove(k, .10); } return; } const p = typeof pose === 'function' ? pose(t) : pose, Z = K * (p.k ?? 1), a = typeof at === 'function' ? at(t) : at, r = typeof rot === 'function' ? rot(t) : rot, z = typeof sz === 'function' ? sz(t) : sz; if (p.q) QG.copy(p.q); else QG.setFromEuler(E1.set(p.pitch || 0, p.yaw || 0, p.roll || 0, 'YXZ')); k.x = p.x; k.y = p.y; k.z = p.z; if (a) { VP.set(a[0], a[1], a[2]).multiplyScalar(Z).applyQuaternion(QG); k.x += VP.x; k.y += VP.y; k.z += VP.z; } mine.copy(QG); if (r) mine.multiply(QP.setFromEuler(E1.set(r[0], r[1], r[2], 'ZXY'))); k.q = mine; k.s = z ? z.map((v) => v * Z) : Z; } }); });
const flesh = (s, x, y, z, n, dx = 0, dz = 0, k = 1) => s.G.gibs?.meat?.(x, y, z, n, dx, dz, k);
/** Blood that runs from a to b (points or functions of t) in a bow of height up; the head arrives after `run`, the end leaves the glass after `hold`. */
const pour = (s, a, b, o = {}) => { const A = typeof a === 'function' ? a : () => a, B = typeof b === 'function' ? b : () => b, { up = .5, run = .16, hold = .3, w = .05, wob = .05, tw = 9, ...q } = o, ph = rnd(0, 6), l = run + hold + run; return s.strand('blood', (u) => w * (.55 + .55 * Math.sin(u * 13 + ph)) + w * .35, (u, t) => { const h = clamp(t / run), e = clamp((t - run - hold) / run), v = lerp(e, h, u), p = A(t), r = B(t), y = Math.sin(v * Math.PI) * up; return [lerp(p[0], r[0], v) + Math.sin(v * tw + ph + t * 5) * wob, Math.max(.04, lerp(p[1], r[1], v) + y), lerp(p[2], r[2], v) + Math.cos(v * tw + ph + t * 5) * wob]; }, { life: l, draw: 0, out: .05, c: mul(blood.c, .55), d: WET, ...q }); };
/** Red drops with no light of their own. */
const drops = (s, x, y, z, n, o = {}) => s.gush(x, y, z, n, o);
/** Fine silver in the air. */
const glint = (s, x, y, z, n, o = {}) => s.bits(T.splinter, x, y, z, n, { c: [.70, .74, .82], add: .6, lit: 1, up: 1.2, v: [2, 6], s: [.03, .085], g: 13, land: 3, spin: 9, life: [.5, 1.2], ...o });
/** Cold breath along the floor. */
const mist = (s, x, y, z, n, o = {}) => s.dust(x, y, z, n, { c: [.15, .13, .17], a: [.16, .32], flat: true, v: [.3, 1.4], s: [.3, .6], s1: [.9, 1.5], life: [.8, 1.8], ...o });
const rot2 = (x, z, a) => [x * Math.cos(a) + z * Math.sin(a), z * Math.cos(a) - x * Math.sin(a)];

export default voiced({
  // ================================================================================================ Red Communion
  // he turns the cup over, and what runs out of it has not finished with anybody yet
  'Blood Lash': {
    pal: [blood, wine], snd: { cast: [['wet', .8, 1.3], ['whoosh', .6, 1.7], ['~hiss', .8, 2600, 6200, .05, 4, .15]], hit: [['squelch', .35, 1.5]] },
    beam(s, b) {

      // Beads of blood run back along the whip against the direction of the blow.
      for (let i = 0; i < 7; i++) {
        s.form('drop', ...b.from, [.18, .31, .18], { mat: 'flesh', c: blood.c, d: wine.d, life: 0, in: .08, out: .11,
          tick: (k, u, dt, t) => {
            const p = 1 - (t * 1.4 + i / 7) % 1, w = Math.sin(Math.PI * p), a = p * 13 + t * 5;
            k.x = lerp(b.from[0], b.to[0], p) + Math.cos(b.yaw) * w * Math.cos(a) * .57;
            k.z = lerp(b.from[2], b.to[2], p) - Math.sin(b.yaw) * w * Math.cos(a) * .57;
            k.y = lerp(b.from[1], b.to[1], p) + .58 * w * Math.sin(a); k.roll = a;
          } });
      }

      const m = (s.turn | 0) % 2 ? -1 : 1, ph = rnd(0, 6), at = (u, t, k = 0) => { const X = b.to[0] - b.from[0], Z = b.to[2] - b.from[2], l = Math.hypot(X, Z) || 1, dx = X / l, dz = Z / l, e = ease(clamp(t / .15)), L = Math.min(l, 5.4) * e * .97, side = m * Math.sin(u * Math.PI) * 1.8 * (1 - e * .62) * (1 - u * .3) + Math.sin(u * 13 - t * 25 + ph) * .46 * Math.min(1, u * 2) * (1 - u * .35) + (k ? .085 * Math.cos(u * 24 + k * 2.09 - t * 9) : 0), y = lerp(b.from[1], 1.0, u) + Math.sin(u * 11 - t * 21) * .26 * u * (1 - u * .4) + (k ? .085 * Math.sin(u * 24 + k * 2.09 - t * 9) : 0) + Math.sin(u * Math.PI) * .25 * (1 - e); return [b.from[0] + dx * u * L + dz * side, Math.max(.06, y), b.from[2] + dz * u * L - dx * side]; };
      for (let k = 1; k <= 3; k++) s.strand('blood', (u) => .066 * (1.15 - u * .70), (u, t) => at(u, t, k), { life: 0, draw: 0, out: .12, c: mul(blood.c, k === 1 ? .9 : .45), d: k === 2 ? [.16, .004, .010] : WET });
      const tip = [0, 0, 0]; s.form('lashbarb', b.from[0], b.from[1], b.from[2], .85, { mat: 'flesh', d: [.42, .012, .018], c: mul(blood.c, .5), life: 0, in: .04, tick: (k, u, dt, t) => { const p = at(1, t), q = at(.93, t); [k.x, k.y, k.z] = p; tip[0] = p[0]; tip[1] = p[1]; tip[2] = p[2]; k.dir = [p[0] - q[0], p[1] - q[1], p[2] - q[2]]; k.roll = t * 9; } });
      for (let i = 0; i < 7; i++) s.form('drop', b.from[0], -9, b.from[2], .15, { mat: 'flesh', d: WET, c: mul(blood.c, .4), life: 0, in: .1, tick: (k, u, dt, t) => { const v = 1 - ((t * 2.6 + i / 7) % 1); if (t < .16) { k.y = -9; return; } const p = at(v, t), q = at(Math.max(0, v - .05), t); [k.x, k.y, k.z] = p; k.dir = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; k.s = .15 * (.5 + Math.sin(v * Math.PI) * .7); } });
      const l = s.lamp(b.to[0], 1, b.to[2], 9, 3.4); let e = .14; return (dt, t) => { l.x = tip[0]; l.y = tip[1] + .3; l.z = tip[2]; if ((e -= dt) < 0) { e = .14; const [dx, dz] = fwd(s); drops(s, tip[0], tip[1], tip[2], 8, { dir: [dx, .5, dz], cone: .9, v: [2, 6] }); const v = rnd(.3, .8), p = at(v, t); drops(s, p[0], p[1], p[2], 2, { v: [.2, 1.2] }); } };
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5, { dir: [-h.dx, .7, -h.dz], cone: .5, v: [2, 5] }); },
  },

  // a decanter is held over each of them, upside down. It is being filled
  'Exsanguinate': {
    pal: [wine, silver], snd: { cast: [['glass', .35, .55], ['wet', .5, .7, .1]], land: [['~tone', .22, 640, 1500, .7, 'sine', .1], ['bubble', .9, .6, .15], ['bubble', .8, .8, .34], ['bubble', .7, 1.05, .52], ['choir', .3, .7]] },
    hex(s, x, z, r) { s.sigil(x, z, r, { rings: 2, pet: 14, band: 'dots', st: 0, life: 1.5, in: .3, how: 'sweep', out: .7, spin: .15, c: mul(wine.c, .40), d: mul(wine.d, .8) }); for (let i = 0; i < 9; i++) { const [X, Z] = s.spot(x, z, r * .9), h = rnd(1.2, 2.4); s.strand('blood', (u) => .022 * Math.sin(u * Math.PI) + .006, (u, t) => [X + Math.sin(u * 6 + i) * .06, clamp(t * 2 - .1 + u * .5, 0, 1) * h * (.4 + u * .6), Z + Math.cos(u * 5 + i) * .06], { wait: i * .04, life: .8, draw: .2, out: .3, c: mul(wine.c, .7), d: WET }); } s.light(x, 1.4, z, 14, r * 1.5, .4); },
    hexed(s, u, dur) {
      if ((s.held = (s.held || 0) + 1) > 9) return; const top = () => 1.75 * (u.scale || 1) + 1.12, ph = rnd(0, 6), K = .74, D = Math.min(dur, 7); let end = 0, y0 = 0, done = false;
      const pose = (t) => { if (u.dead && !end) { end = t; y0 = top(); } if (end) { const y = y0 - 7 * (t - end) ** 2; if (y < .5 && !done) { done = true; glint(s, u.x, .3, u.z, 14, { c: [.6, .5, .55] }); drops(s, u.x, .4, u.z, 22, { v: [1.5, 5], up: 1.4 }); s.pool(u.x, u.z, 1.1); s.say([['glass', .7, .8]], u.x, u.z); } if (done) return { x: u.x, y: -9, z: u.z }; return { x: u.x, y, z: u.z, pitch: Math.PI + (t - end) * 5, yaw: ph }; } const q = ease(clamp(t / .25)); return { x: u.x, y: top() + (1 - q) * .6 + Math.sin(t * 2 + ph) * .04, z: u.z, pitch: Math.PI + Math.sin(t * 1.6 + ph) * .08, yaw: ph + t * .5 }; };
      piece(s, K, { life: D, in: .15, out: .4, how: 'fade' }, pose, [['decanter', { mat: 'ghost', d: [.10, .10, .13], c: [.42, .44, .52] }], ['decanterfill', { mat: 'metal', d: [.36, .008, .016], c: mul(wine.c, .16), sz: (t) => [.96, .12 + 1.75 * clamp(t / (D * .55)), .96] }]]);
      s.strand('blood', (q) => (u.dead ? .0001 : .034 * (.6 + .5 * Math.sin(q * 17 - ph)) * (1.2 - q * .5)), (q, t) => { const T0 = top() - .72 * K, w = .20 * Math.sin(q * Math.PI) * (1 - q * .3); return [u.x + Math.sin(q * 9 - t * 6 + ph) * w, lerp(1.0 * (u.scale || 1), T0, q), u.z + Math.cos(q * 9 - t * 6 + ph) * w]; }, { life: D, draw: .3, out: .25, c: mul(wine.c, .75), d: WET });
    },
  },

  // five palings out of the park railings. The last visitor is still on them, in part
  'Crimson Spears': {
    pal: [rust, blood], fast: 17, snd: { cast: [['iron', .5, 1.7], ['whoosh', .8, .8], ['iron', .35, 2.1, .06]], hit: [['slash', .5, .7], ['squelch', .5, .8]] },
    wind(s) { const c = s.c; for (let i = 0; i < 5; i++) { const e = (i - 2) * .30, d = -.55 - Math.abs(i - 2) * -.05, [x, z] = s.ahead(d, e); s.form('paling', x, 1.0, z, 1.35, { mat: 'metal', d: IRON, c: mul(rust.c, .10), yaw: c.yaw, life: .34, in: .12, out: .06, how: 'tall', wait: i * .012, tick: (k, u, dt, t) => { k.y = lerp(.2, 1.15, ease(clamp(t / .14))); } }); } },
    shot(s, q) { s.fly(q, 'paling', 1.42, { mat: 'metal', d: [.17, .15, .16], c: mul(rust.c, .14), face: 'dir', twirl: 5 }); s.fly(q, 'gout', .34, { mat: 'flesh', d: WET, c: mul(blood.c, .4), face: 'dir', back: -.36 }); s.tail(q, 'blood', .085, { n: 9, p: 1, c: mul(blood.c, .5), d: WET }); let e = 0; q.tick = (dt) => { if ((e -= dt) < 0) { e = .05; drops(s, q.x, q.y, q.z, 1, { v: [.1, .8] }); } }; },
    die(s, q) { const v = Math.hypot(q.vx, q.vz) || 1, dx = q.vx / v, dz = q.vz / v; s.form('paling', q.x + dx * .3, .48, q.z + dz * .3, 1.42, { mat: 'metal', d: [.17, .15, .16], c: mul(rust.c, .14), dir: [dx * .55, -1, dz * .55], life: 1.1, in: 0, out: .4, bye: 'burn', tick: (k, u, dt, t) => { const w = Math.sin(t * 46) * .10 * Math.exp(-t * 6); k.dir = [dx * .55 + w, -1, dz * .55 + w]; } }); s.chips(q.x, .1, q.z, 7); drops(s, q.x, .5, q.z, 10, { dir: [dx, .5, dz], cone: .5 }); s.pool(q.x, q.z, .55); },
    hit(s, u, h) { drops(s, h.x + h.dx * .3, h.y, h.z + h.dz * .3, 10, { dir: [h.dx, .3, h.dz], cone: .25, v: [4, 10] }); },
  },

  // the red curtain he stands behind is torn open on all sides at once. It was never velvet
  'Sanguine Nova': {
    pal: [velvet, silver], snd: { cast: [['silk', 1.0, .55], ['silk', .9, .8, .05], ['iron', .3, 2.6, .06]], land: [['wet', 1.0, .55, .05], ['water', .7, .6, .1], ['~tone', .4, 120, 48, .4, 'triangle']], hit: [['squelch', .4, 1.1]] },
    land(s, x, z, r) { impact(s, x, z, r);
      const n = 11, TT = .44, R = (t) => lerp(1.15, r * .94, ease(clamp(t / TT))), H = 1.9;
      s.ring(n, (a, i) => { const ph = rnd(0, 6), K = rnd(.92, 1.08); s.form('drape', x, 0, z, 1, { mat: 'paper', d: mul(VELVET, rnd(.7, 1.3)), c: NONE, life: .98, in: 0, out: .34, bye: 'burn', tick: (k, u, dt, t) => { const q = R(t), f = clamp((t - TT) / .3), sp = 1 - clamp(t / TT); k.x = x + Math.sin(a) * q; k.z = z + Math.cos(a) * q; k.yaw = a + Math.sin(t * 9 + ph) * .10; k.pitch = -sp * .95 + f * f * 1.35; k.y = .05 + sp * .15 - f * .02; k.s = [q * TAU / n * 1.10, H * K * (1 - f * .25), 1.2 + sp]; } }); });
      s.strand('chain', .050, (u, t) => { const q = R(t), f = clamp((t - TT) / .28), a = u * TAU; return [x + Math.sin(a) * q, lerp(H + .16, .07, f * f) + Math.sin(a * 3 + t * 20) * .05 * f * (1 - clamp((t - .75) / .3)), z + Math.cos(a) * q]; }, { p: 1, life: 1.2, draw: 0, out: .3, c: mul(silver.c, .30), d: [.62, .64, .70] });
      s.after(TT - .06, () => { s.ring(16, (a) => { const X = x + Math.sin(a) * r * .9, Z = z + Math.cos(a) * r * .9; drops(s, X, .7, Z, 6, { dir: [Math.sin(a), .3, Math.cos(a)], cone: .5, v: [2, 6] }); if (Math.random() < .5) s.pool(X, Z, rnd(.7, 1.2)); }); s.say([['iron', .4, 1.5, .18]], x, z); });
      s.wave(x, z, .8, .35); s.after(.2, () => s.light(x, 1.2, z, 14, r * 1.6, .3)); mist(s, x, .15, z, 8, { v: [2, 5] });
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .6, h.dz], cone: .7 }); },
  },

  // the Countess has left the bath running
  'Pool of Communion': {
    pal: [blood, silver], snd: { cast: [['bubble', .5, .5]], land: [['slam', .6, 1.3], ['iron', .5, .8], ['water', 1.0, .6, .08], ['wet', .8, .6, .3], ['heart', .5, .7, .5]] },
    land(s, x, z, r) { s.quake(.2, x, z); s.chips(x, .1, z, 10, { flat: true }); drops(s, x, .9, z, 40, { flat: true, v: [2, 6], up: 1.6 }); s.wave(x, z, .4, .3); },
    field(s, f) {
      const x = f.x, z = f.z, K = 1.5, yaw = CAM + .95, fall = (t) => 1 - clamp(t / .13), D = f.dur, Y = .535 * K;
      piece(s, K, { life: D, in: 0, out: .5, bye: 'burn' }, (t) => ({ x, y: fall(t) * 1.6 + Math.sin(t * 40) * .02 * clamp(1 - t * 3), z, yaw, roll: Math.sin(t * 1.7) * .018 }), [['bathtub', { mat: 'metal', d: [.60, .61, .64], c: mul(silver.c, .08) }], ['disc', { mat: 'metal', d: [.30, .008, .014], c: mul(blood.c, .12), at: [0, .535, .02], sz: [.76, 1, 1.30] }], ['eveglove', { mat: 'flesh', d: [.50, .40, .38], c: mul(pale.c, .10), at: [.40, .56, -.18], rot: (t) => [.15, 0, -2.45 + Math.sin(t * .9) * .05], sz: [.62, .62, .62] }]]);
      s.after(.12, () => {
        s.sigil(x, z, f.r, { rings: 0, fill: 'pool', life: D - .1, in: 1.1, how: 'grow', out: .8, spin: .02, c: mul(blood.c, .16), d: [.060, .003, .006], a: .95 });
        for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + .2, [px, pz] = rot2(Math.sin(a) * .43 * K, Math.cos(a) * .74 * K, yaw), ph = rnd(0, 6), yy = Y + Math.max(0, Math.cos(a)) * .16 * K; s.strand('blood', (u) => .10 * (1 - u * .35) * (.7 + .3 * Math.sin(u * 5 + ph)), (u, t) => { const g = 1 + u * .35 + .03 * Math.sin(t * 5 + ph), d = u * u; return [x + px * g + Math.sin(u * 7 - t * 8 + ph) * .02, lerp(yy + .05, .03, d), z + pz * g + Math.cos(u * 7 - t * 8 + ph) * .02]; }, { wait: i * .05, life: D - .7 - i * .05, draw: .22, out: .4, c: mul(blood.c, .35), d: WET }); }
      });
      let e = .6; return (dt, t) => { if (t > D - .6) return; if ((e -= dt) < 0) { e = .42; const [X, Z] = s.spot(x, z, f.r * .85); s.sigil(X, Z, rnd(.35, .7), { rings: 3, band: 'none', to: 1.7, life: .9, in: .05, out: .7, spin: 0, c: mul(blood.c, .35), d: blood.d }); s.one(T.bubble, X, .08, Z, { c: mul(blood.c, .35), vy: .3, s: rnd(.05, .12), life: .5 }); if (Math.random() < .3) s.say([['bubble', .35, rnd(.6, .9)]], X, Z); } };
    },
    hit(s, u, h) { drops(s, h.x, .3, h.z, 4, { up: 1.6, v: [.6, 2] }); },
  },

  // the wafers are threaded on a chain, like washers. Take, and eat
  'Chains of the Host': {
    pal: [ivory, blood], beat: .11, snd: { cast: [['rattle', .6, 1.4], ['choir', .35, 1.3]], land: [['bone', .5, 1.7], ['rattle', .5, 1.9, .03]], hit: [['hit', .4, 1.2]] },
    link(s, a, b, i) {
      const A = a.slice(), B = b.slice(), dx = B[0] - A[0], dz = B[2] - A[2], l = Math.hypot(dx, dz) || 1, ph = rnd(0, 6), at = (u, t) => { const f = clamp((t - .34) / .30), g = f * f, sag = Math.sin(u * Math.PI) * (.06 + .05 * Math.sin(t * 40) * Math.exp(-t * 9) + clamp((t - .2) * 2) * .3); return [lerp(A[0], B[0], u) + Math.sin(u * 8 + ph) * .10 * g, Math.max(.05, lerp(A[1], B[1] + .1, u) - sag - g * 1.3), lerp(A[2], B[2], u) + Math.cos(u * 8 + ph) * .10 * g]; };
      s.strand('chain', .105, at, { life: .95, draw: .07, out: .22, c: mul(silver.c, .12), d: [.52, .51, .53] });
      const n = Math.max(2, Math.min(4, Math.round(l / 1.1))); for (let j = 0; j < n; j++) { const v = (j + 1) / (n + 1), r0 = rnd(0, 6); s.form('wafer', A[0], -9, A[2], .44, { mat: 'paper', d: IVORY, c: NONE, wait: .05 + v * .04, life: .85, in: .04, out: .22, bye: 'burn', tick: (k, u, dt, t) => { const w = clamp(v + .06 * Math.sin(t * 9 + r0) * Math.exp(-t * 4)); [k.x, k.y, k.z] = at(w, t + .06); k.dir = undefined; k.yaw = Math.atan2(dx, dz) + .25; k.pitch = Math.sin(t * 14 + r0) * .4 * Math.exp(-t * 3); k.roll = r0 + t * 2; } }); }
      piece(s, .80, { life: .85, in: .05, how: 'slam', out: .28, bye: 'burn', wait: .06 }, (t) => ({ x: B[0] - BX * .45, y: B[1] + .35 + Math.max(0, .1 - t) * 4 - clamp((t - .4) * 2) ** 2 * .7, z: B[2] - BZ * .45, yaw: CAM + Math.sin(t * 20) * .12 * Math.exp(-t * 6), pitch: -.62, roll: .18 + i * .5 }), [['wafer', { mat: 'paper', d: [.60, .52, .39], c: NONE }], ['cube', { mat: 'flesh', d: [.36, .008, .014], c: mul(blood.c, .2), sz: [.115, .66, .03], at: [0, -.01, .045] }], ['cube', { mat: 'flesh', d: [.36, .008, .014], c: mul(blood.c, .2), sz: [.46, .11, .03], at: [0, .09, .045] }]]);
      for (let j = 0; j < 3; j++) { const e = (j - 1) * .17, ll = rnd(.35, .7); s.strand('blood', (u) => .030 * (1.2 - u), (u, t) => { const q = clamp(t / .5); return [B[0] - BX * .50 + RX * e, B[1] + .30 + Math.abs(e) * -.4 - u * ll * q, B[2] - BZ * .50 + RZ * e]; }, { p: 1, wait: .12, life: .7, draw: .05, out: .2, c: mul(blood.c, .6), d: WET }); }
      s.after(.07, () => { s.chips(B[0], B[1] + .2, B[2], 6, { c: [.55, .48, .36], s: [.02, .06] }); s.light(B[0], 1.4, B[2], 9, 2.6, .12); });
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5, { dir: [h.dx, .4, h.dz], cone: .6 }); },
  },

  // the cellar is above the ballroom, and one of the good casks has sprung
  'Red Rain': {
    pal: [wine, rust], lead: .34, snd: { cast: [['wood', .8, .5], ['wood', .6, .7, .12], ['~tone', .3, 70, 46, .8, 'sawtooth', .1]], land: [['squelch', .28, 1.3], ['drip', .35, 1]], hit: [['wet', .2, 1.6]] },
    over(s, x, z, R, dur) {
      const K = 2.1, Y = 4.4, r0 = rnd(0, 6), D = dur + .32, yy = (t) => Y + Math.sin(t * 2.2) * .06 - clamp((t - dur) / .30) ** 2 * (Y - .7); s.cask = [x, Y - .7, z];
      piece(s, K, { life: D, in: .2, how: 'fade', out: 0 }, (t) => ({ x, y: yy(t), z, yaw: CAM + .55, pitch: 0, roll: HALF + Math.sin(t * 3 + r0) * .07 + Math.sin(t * 31) * .012 }), [['cask', { mat: 'paper', d: [.105, .052, .034], c: NONE }], ['caskhoops', { mat: 'metal', d: [.20, .18, .17], c: mul(rust.c, .06) }]]);
      s.sigil(x, z, R, { rings: 0, fill: 'pool', life: dur + 1.2, in: dur * .8, how: 'grow', out: .9, spin: 0, c: mul(wine.c, .12), d: [.055, .003, .008], a: .8 }); s.lamp(x, 3.2, z, 9, 6, D);
      s.after(D, () => { s.quake(.35, x, z); s.say([['crate', 1, .7], ['wood', .9, .6], ['water', .9, .7], ['wood', .7, .9, .1]], x, z); s.ring(11, (a, i) => { const v = rnd(2.4, 5); s.form('stave', x + Math.cos(a) * .6, .8, z + Math.sin(a) * .6, 1.7, { mat: 'paper', d: [.105, .052, .034], c: NONE, yaw: -a, v: [Math.cos(a) * v, rnd(2.5, 5), Math.sin(a) * v], g: 13, land: .10, spin: [rnd(-7, 7), rnd(-3, 3), rnd(-7, 7)], life: 1.3, in: 0, out: .4, bye: 'burn' }); }); drops(s, x, .8, z, 60, { flat: true, v: [2, 9], up: 1.5, s: [.05, .14] }); s.pool(x, z, 2.2); s.wave(x, z, .7, .3); });
    },
    mark(s, x, z, r, lead, i) { const q = s.cask || [x, 3.6, z], a = Math.atan2(x - q[0], z - q[2]); pour(s, [q[0] + Math.sin(a) * .6, q[1] + rnd(-.1, .5), q[2] + Math.cos(a) * .6], [x, .04, z], { up: .55, run: lead, hold: .10, w: .060, wob: .03, tw: 14, c: mul(wine.c, .6) }); },
    land(s, x, z, r, i) { drops(s, x, .1, z, 11, { up: 1.8, v: [1, 3.6], s: [.03, .09] }); s.sigil(x, z, .55, { rings: 2, st: 0, to: 1.8, life: .45, in: .03, out: .3, spin: 0, c: mul(wine.c, .55), d: wine.d }); if (i % 3 === 0) s.pool(x, z, rnd(.6, 1)); },
    hit(s, u, h) { drops(s, h.x, h.y + .5, h.z, 4, { v: [.6, 2] }); },
  },

  // three lockets, flown open. Each of them has your portrait in it
  'Heartseeker': {
    pal: [silver, blood], fast: 10.5, snd: { cast: [['anvil', .28, 2.4], ['rattle', .35, 2.2, .04], ['heart', .7, 1.2]], land: [['anvil', .5, 1.7], ['squelch', .9, .7, .05], ['heart', .8, .8, .08], ['gib', .5, .9, .1]], hit: [['wet', .3, 1.2]] },
    shot(s, q) {
      const ph = rnd(0, 6), a = (t) => .15 + .75 * (.5 + .5 * Math.sin(t * 24 + ph)), base = { life: 0, in: .08, out: .06 }, HV = { mat: 'metal', d: [1.0, 1.02, 1.10], c: mul(silver.c, .10) }, IN = { mat: 'flesh', d: [.42, .010, .018], c: mul(blood.c, .5) };
      piece(s, .74, base, (t) => ({ x: q.x, y: q.y + .25 + Math.sin(t * 24 + ph - 1) * .09, z: q.z, yaw: Math.atan2(q.vx, q.vz), pitch: HALF - .25, roll: Math.sin(t * 5 + ph) * .2 }), [['locketshell', { ...HV, rot: (t) => [0, -a(t), 0] }], ['locketshell', { ...HV, sz: [-1, 1, 1], rot: (t) => [0, a(t), 0] }], ['locketface', { ...IN, rot: (t) => [0, -a(t), 0] }], ['locketface', { ...IN, sz: [-1, 1, 1], rot: (t) => [0, a(t), 0] }]], () => q.gone);
      s.tail(q, 'chain', .038, { n: 13, shape: () => .038, c: mul(silver.c, .15), d: [.42, .43, .47] }); const l = s.lamp(q.x, 1.2, q.z, 6, 2.6, 2.4, { p: 1 }); let e = 0; q.tick = (dt) => { l.x = q.x; l.z = q.z; if (q.gone) l.p = 0; if ((e -= dt) < 0) { e = .07; drops(s, q.x, q.y + .1, q.z, 1, { v: [.1, .5] }); } };
    },
    land(s, x, z, r, i, y = 1) {
      const K = i ? .66 : 1.12, e0 = [0, -.95, .95][i % 3], a = (t) => (t < .10 ? lerp(1.35, 0, (t / .10) ** 2) : t < .34 ? .02 + Math.sin(t * 60) * .03 : lerp(.02, 1.75, ease(clamp((t - .34) / .10)))), HV = { mat: 'metal', d: [1.0, 1.02, 1.10], c: mul(silver.c, .12) }, IN = { mat: 'flesh', d: [.44, .010, .018], c: mul(blood.c, .6) }, X = x - BX * .5 + RX * e0, Z = z - BZ * .5 + RZ * e0;
      piece(s, K, { life: .80, in: .03, how: 'fade', out: .26, bye: 'burn' }, (t) => ({ x: X, y: 1.05 - clamp((t - .45) * 3) ** 2 * .4, z: Z, yaw: CAM, pitch: -.45, roll: Math.sin(t * 50) * .04 * clamp(1 - t * 2), k: 1 - .10 * clamp((t - .12) / .2) }), [1, -1].flatMap((m) => [['locketshell', { ...HV, sz: [m, 1, -1], at: [0, 0, .02], rot: (t) => [0, -m * a(t), 0] }], ['locketshell', { ...HV, sz: [m * .94, .94, 1], at: [0, 0, -.02], rot: (t) => [0, m * a(t), 0] }]]).concat([['locketface', { ...IN, sz: [.95, .95, 1] }], ['locketface', { ...IN, sz: [-.95, .95, 1] }]]));
      for (let j = 0; j < 7; j++) { const q = j / 7 * TAU; s.strand('blood', (u) => .045 * (1 - u), (u, t) => { const e = ease(clamp(t / .14)); return [X + RX * Math.sin(q) * (.36 + u * .8 * e), Math.max(.05, 1.05 + Math.cos(q) * (.36 + u * .7 * e) - t * t * 5 * u), Z + RZ * Math.sin(q) * (.36 + u * .8 * e)]; }, { p: 1, wait: .10 + (j % 3) * .05, life: .32, draw: .05, out: .14, c: mul(blood.c, .7), d: WET }); }
      s.after(.35, () => { drops(s, x, 1.0, z, 34, { v: [2, 7], up: .9, s: [.04, .12] }); flesh(s, x, 1, z, 3); s.pool(x, z, r * .6); s.light(x, 1.1, z, 20, r * 1.7, .2, { p: 1 }); s.wave(x, z, .4, .2, .3, 1); });
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5); },
  },

  // the cover is lifted. Everybody looks at the plate, and nobody asks who it was
  'Last Supper': {
    pal: [silver, candle], snd: { cast: [['anvil', .3, 1.3], ['~hiss', .3, 1200, 2600, .3, 2]], land: [['anvil', .55, .9], ['iron', .3, 2.2, .04], ['gib', .7, .8, .06], ['~hiss', .5, 2400, 700, .7, 1.4, .08]], hit: [['squelch', .4, .9]] },
    land(s, x, z, r, i) {
      const K = 1.5, r0 = rnd(0, 6), side = i % 2 ? 1 : -1, open = (t) => ease(clamp((t - .06) / .24)); s.form('platter', x, .04, z, K, { mat: 'metal', d: [.17, .17, .19], c: mul(silver.c, .04), yaw: r0, life: 1.7, in: .03, how: 'grow', out: .35, bye: 'burn' });
      s.form('cloche', x, .10, z, K, { mat: 'metal', d: [.50, .51, .56], c: mul(silver.c, .06), life: 1.25, in: .03, how: 'fade', out: .3, bye: 'burn', tick: (k, u, dt, t) => { const q = open(t), f = clamp((t - .42) / .5); k.y = .10 + q * 1.35 - f * f * 1.2; k.x = x + BX * q * .5 + RX * side * (q * .25 + f * 1.3); k.z = z + BZ * q * .5 + RZ * side * (q * .25 + f * 1.3); k.yaw = CAM; k.pitch = q * -.55; k.roll = -side * (q * .5 + f * 1.6); } });
      s.form('dome', x, .12, z, .40, { mat: 'flesh', d: [.34, .055, .040], c: mul(candle.c, .10), life: 1.6, wait: .02, in: .06, out: .3, bye: 'burn', tick: (k) => { k.s = [.54, .52, .54]; } }); const RB = 9; s.ring(RB, (a, j) => s.form('rib', x + Math.sin(a) * .38, .16, z + Math.cos(a) * .38, 1.12, { mat: 'bone', d: [.62, .52, .38], c: mul(blood.c, .10), wait: .03, life: 1.6, in: .10, how: 'tall', out: .3, bye: 'burn', yaw: a, tick: (k, u, dt, t) => { k.yaw = a; k.pitch = lerp(-.55, .34, open(t)); } }));
      s.after(.10, () => { flesh(s, x, .6, z, 5); drops(s, x, .6, z, 26, { v: [1.5, 5.5], up: 1.5 }); s.pool(x, z, r * .5); s.light(x, .9, z, 7, r * 1.5, .3, { p: 1 }); for (let j = 0; j < 7; j++) s.after(j * .06, () => s.dust(x + rnd(-.3, .3), .7, z + rnd(-.3, .3), 1, { c: [.30, .24, .20], a: .25, vy: 1.3, v: .2, s: .25, s1: .9 })); }); s.wave(x, z, .4, .25);
    },
    link(s, a, b, i) { const c = s.c, m = i % 2 ? 1 : -1; pour(s, [a[0], .5, a[2]], (t) => { const h = s.hand('L'); return [h.x, h.y + .15, h.z]; }, { up: 1.35 + i * .12, run: .24, hold: .28, w: .060, wob: .10 * m, tw: 7 }); s.after(.26, () => { const h = s.hand('L'); drops(s, h.x, h.y + .2, h.z, 5, { v: [.4, 1.6] }); s.light(c.x, 1.4, c.z, 8, 2.6, .2, { p: 1 }); }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [h.dx, .5, h.dz], cone: .6 }); },
  },

  // ================================================================================================ Night Court
  // the lining of his coat has been asleep up there, head down, since the morning
  'Bat Swarm': {
    pal: [night, blood], fast: 11, snd: { cast: [['wave', .5, 2.2], ['shriek', .28, 2.3], ['shriek', .22, 2.8, .07], ['silk', .5, 1.9]], hit: [['slash', .25, 2.2], ['shriek', .12, 3.0]] },
    cast(s) { const c = s.c; s.bits(T.bat, c.x, 1.3, c.z, 9, { c: [.05, .035, .05], add: 0, lit: 1, v: [2, 6], s: [.10, .20], life: [.3, .7], spin: 3 }); mist(s, c.x, .9, c.z, 5, { c: [.05, .035, .06] }); },
    shot(s, q) {
      const ph = rnd(0, 6), hz = rnd(26, 32), f = (t) => .18 + .85 * Math.sin(t * hz + ph), y0 = rnd(.25, .7), HV = { mat: 'flesh', d: [.075, .020, .034], c: mul(night.c, .30) };
      piece(s, rnd(.78, .92), { life: 0, in: .08, out: .05 }, (t) => ({ x: q.x + Math.sin(t * 7 + ph) * .20, y: q.y + y0 + Math.sin(t * hz + ph + 2.2) * .10 + Math.sin(t * 5 + ph) * .14, z: q.z + Math.cos(t * 6 + ph) * .20, yaw: Math.atan2(q.vx, q.vz) + Math.sin(t * 7 + ph) * .3, pitch: -.12, roll: Math.sin(t * 6 + ph) * .45 }), [['vampbat', { mat: 'paper', d: [.050, .034, .040], c: mul(night.c, .25), sz: [1.15, 1.15, 1.15] }], ['vampwing', { ...HV, at: [.07, .04, .02], rot: (t) => [HALF - .25, 0, f(t)] }], ['vampwing', { ...HV, at: [-.07, .04, .02], sz: [-1, 1, 1], rot: (t) => [HALF - .25, 0, -f(t)] }]], () => q.gone);
      let e = 0; q.tick = (dt) => { if ((e -= dt) < 0) { e = .035; const v = Math.hypot(q.vx, q.vz) || 1, dx = q.vx / v, dz = q.vz / v; for (const m of [1, -1]) s.one(T.mote, q.x + dx * .30 + dz * m * .05, q.y + y0 + .05, q.z + dz * .30 - dx * m * .05, { p: 1, s: .055, s1: .02, life: .10, c: mul(blood.c, 1.4) }); } };
    },
    die(s, q) { s.bits(T.bat, q.x, q.y + .3, q.z, 4, { c: [.05, .035, .05], add: 0, lit: 1, v: [1.5, 5], s: [.10, .18], life: [.3, .6], spin: 3 }); s.dust(q.x, q.y + .2, q.z, 4, { c: [.05, .035, .06], a: [.3, .5] }); drops(s, q.x, q.y, q.z, 5); },
    hit(s, u, h) { drops(s, h.x, h.y + .3, h.z, 6, { dir: [-h.dx, .6, -h.dz], cone: .5, v: [2, 5] }); },
  },

  // he walks up to the long glass, which has nobody in it, and then there is nobody in front of it either
  'Mist Step': {
    pal: [moon, silver], snd: { cast: [['~hiss', .5, 700, 2600, .22, 1.2], ['~tone', .12, 880, 440, .25, 'sine']], land: [['glass', 1.1, .7], ['glass', .8, 1.2, .06], ['~hiss', .5, 1800, 500, .5, 1.2]], hit: [['slash', .4, 1.7]] },
    leave(s, x, z) { const X = x + BX * .35, Z = z + BZ * .35; piece(s, 2.0, { life: 1.15, in: .05, how: 'fade', out: .4, bye: 'burn' }, (t) => ({ x: X, y: 0, z: Z, yaw: CAM - .18, pitch: -.30 + Math.sin(t * 6) * .02 }), [['cheval', { mat: 'metal', d: TARNISH, c: mul(silver.c, .10) }], ['chevalglass', { mat: 'metal', d: [.62, .74, .94], c: mul(moon.c, .34), rot: (t) => [Math.sin(t * 3) * .03, 0, 0] }]]); mist(s, x, .4, z, 14, { v: [.4, 1.6], vy: [.2, 1] }); s.strand('smoke', (u) => .30 * Math.sin(u * Math.PI) + .05, (u, t) => { const q = clamp(t / .3); return [lerp(x, X, u * q) + Math.sin(u * 5 + t * 6) * .16 * (1 - u), .2 + u * 1.0, lerp(z, Z, u * q)]; }, { life: .55, draw: .04, out: .3, c: mul(moon.c, .35), d: [.10, .11, .15] }); s.light(x, 1, z, 9, 3, .2); },
    arrive(s, x, z) { const X = x + BX * .62, Z = z + BZ * .62, side = Math.random() < .5 ? 1 : -1; piece(s, 2.0, { life: 1.25, in: .02, how: 'fade', out: .35, bye: 'burn' }, (t) => { const f = clamp((t - .30) / .42) ** 2; return { x: X, y: 0, z: Z, yaw: CAM + .15 * side, pitch: -.30 - f * 1.05, roll: Math.sin(t * 34) * .03 * Math.exp(-t * 6) }; }, [['cheval', { mat: 'metal', d: TARNISH, c: mul(silver.c, .10) }]]); s.after(.74, () => { s.say([['iron', .4, 1.2], ['wood', .4, .8]], X, Z); s.dust(X + BX, .1, Z + BZ, 6, { flat: true }); }); mist(s, x, .3, z, 12, { v: [1, 3] }); },
    land(s, x, z, r) {
      const X = x + BX * .55, Z = z + BZ * .55; for (let i = 0; i < 18; i++) { const a = i / 18 * TAU + rnd(-.15, .15), v = rnd(4.5, 8.5) * r / 3.5; s.form(i % 3 ? 'shard' : 'splinters', X + Math.cos(a) * .3, rnd(.7, 1.5), Z + Math.sin(a) * .3, rnd(.22, .46), { mat: 'metal', d: [.44, .52, .62], c: mul(moon.c, .35), dir: [Math.cos(a), rnd(-.1, .3), Math.sin(a)], v: [Math.cos(a) * v, rnd(1, 3), Math.sin(a) * v], g: 10, land: .06, spin: [rnd(-9, 9), rnd(-6, 6), rnd(-9, 9)], life: rnd(.6, .95), in: 0, out: .25 }); } glint(s, X, 1.1, Z, 30, { v: [3, 9] });
      s.sigil(x, z, r, { rings: 0, fill: 'web', life: .55, in: .05, how: 'grow', out: .3, spin: 0, c: mul(moon.c, .55), d: moon.d }); s.wave(x, z, .6, .25); s.light(x, 1.3, z, 22, r * 1.6, .16);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [h.dx, .4, h.dz], cone: .5 }); glint(s, h.x, h.y, h.z, 3); },
  },

  // three widows walk behind him. There is nobody under the veils; they have only kept the shape
  'Night Veil': {
    pal: [lace, night], snd: { cast: [['silk', .7, .5], ['silk', .5, .7, .14], ['whisper', .6, .8, .2], ['~tone', .16, 208, 196, 1.2, 'triangle', .1]] },
    bless(s) {
      const c = s.c, W = [-1.05, 0, 1.05].map((q, i) => ({ q, x: c.x + BX * 2, z: c.z + BZ * 2, i, K: [1.22, 1.40, 1.28][i], ph: rnd(0, 6), yaw: CAM }));
      for (const w of W) s.form('widowveil', w.x, 0, w.z, w.K, { mat: 'paper', d: [.085, .068, .105], c: mul(lace.c, .10), life: 0, in: .55, how: 'rise', out: .7, bye: 'burn', wait: w.i * .10, tick: (k, u, dt, t) => { const a = CAM + Math.PI + w.q, R = 1.32 + .10 * Math.sin(t * 1.1 + w.ph), X = c.x + Math.sin(a) * R, Z = c.z + Math.cos(a) * R, f = 1 - Math.exp(-dt * 7); const vx = X - w.x, vz = Z - w.z; w.x += vx * f; w.z += vz * f; const v = Math.hypot(vx, vz), to = v > .25 ? Math.atan2(vx, vz) : CAM - w.q * .35; w.yaw += Math.atan2(Math.sin(to - w.yaw), Math.cos(to - w.yaw)) * Math.min(1, dt * 5); k.x = w.x; k.z = w.z; k.y = .05 + .05 * Math.sin(t * 1.7 + w.ph); k.yaw = w.yaw + Math.sin(t * .8 + w.ph) * .12; k.pitch = clamp(v * .22, 0, .3) + Math.sin(t * 1.3 + w.ph) * .03; k.twist = Math.sin(t * 1.5 + w.ph) * .16; } });
      s.sigil(c.x, c.z, 1.35, { at: c, rings: 1, pet: 9, band: 'cross', life: 1.3, in: .3, how: 'sweep', out: .7, spin: .2, c: mul(lace.c, .28), d: night.d }); mist(s, c.x + BX, .3, c.z + BZ, 10, { c: [.07, .055, .09], a: [.25, .45] });
      let e = 0; return (dt) => { if ((e -= dt) < 0) { e = .3; const w = pick(W); mist(s, w.x, .08, w.z, 1, { c: [.07, .055, .09], a: .25, v: [.1, .4] }); if (Math.random() < .12) s.say([['whisper', .22, rnd(.8, 1.2)]]); } };
    },
  },

  // five lids. One would think they were leaning there, if it were not for the fingers
  'Coffin Lid': {
    pal: [silver, velvet], snd: { cast: [['wood', .8, .6], ['stone', .5, 1.2]], land: [['wood', 1.0, .45], ['wood', .9, .55, .05], ['wood', .9, .5, .10], ['stone', .8, .8, .06], ['bone', .4, .8, .3]], hit: [['wood', .3, .9]] },
    field(s, f) {
      const c = s.c, K = 1.72, a0 = Math.atan2(s.x - c.x || Math.sin(c.yaw), s.z - c.z || Math.cos(c.yaw)), yaw = Math.sin(a0) + Math.cos(a0) > 0 ? a0 : a0 + Math.PI, lean = rnd(-.05, .05), D = f.dur, up = (t) => ease(clamp(t / .16)) - clamp((t - D + .35) / .35) ** 2, S = Math.sin(yaw), C = Math.cos(yaw); let knock = 0, next = rnd(.8, 2.4), hand = .35 + f.i * .12, gr = 0;
      const pose = (t) => { const j = knock * Math.sin(t * 55) * .05; return { x: f.x + S * j, y: lerp(-K * 1.04, 0, up(t)), z: f.z + C * j, yaw, pitch: -.16 + j, roll: lean + (f.i - 2) * -.02 }; };
      piece(s, K, { life: D, in: 0, out: .05 }, pose, [['casketlid', { mat: 'paper', d: EBONY, c: NONE }], ['casketsilver', { mat: 'metal', d: SILVER, c: mul(silver.c, .08) }], ['lidfingers', { mat: 'flesh', d: SKIN, c: mul(pale.c, .08), at: (t) => [f.i % 2 ? .02 : -.03, .985 - .20 * (1 - ease(clamp((t - hand) / .22))), .055], sz: [.82, .95 , .95], rot: (t) => [Math.sin(t * 5 + f.i) * .05, 0, 0] }]]);
      s.dust(f.x, .1, f.z, 7, { flat: true, v: [1, 3] }); s.chips(f.x, .1, f.z, 7); s.quake(.09, f.x, f.z); s.sigil(f.x, f.z, .85, { rings: 0, fill: 'cracks', life: D, in: .08, out: .5, spin: 0, c: mul(velvet.c, .10), d: [.02, .012, .012], a: .8 });
      return (dt, t) => { knock *= Math.exp(-dt * 9); if (t > next && t < D - .5) { next = t + rnd(1.0, 2.4); knock = 1; s.say([['wood', .45, rnd(.6, .8)], ['wood', .35, rnd(.6, .8), .12]], f.x, f.z); s.dust(f.x + S * .2, 1.2, f.z + C * .2, 2, { a: .2, s: .15 }); } };
    },
    hit(s, u, h) { s.chips(h.x, h.y, h.z, 3); drops(s, h.x, h.y, h.z, 3); },
  },

  // the organ is playing in the chapel. The organist was buried there in the spring
  'Midnight Mass': {
    pal: [night, candle], snd: { cast: [['~tone', .3, 65, 65, 1.6, 'sawtooth'], ['~tone', .2, 98, 98, 1.6, 'square', .04]], land: [['gong', .35, .7], ['~tone', .22, 131, 131, 1.8, 'triangle', .05], ['~tone', .18, 156, 156, 1.8, 'triangle', .10], ['~tone', .16, 196, 196, 1.7, 'triangle', .15]] },
    field(s, f) {
      const N = 11, D = f.dur, H = [1.15, 1.45, 1.8, 2.2, 2.5, 2.75, 2.5, 2.2, 1.8, 1.45, 1.15], jolt = new Array(N).fill(0), cur = { x: f.x, z: f.z }, a0 = CAM + Math.PI; let e = .25, n = 0;
      const at = (i) => { const a = a0 + (i - 5) * .215, R = f.r * .84; return [cur.x + Math.sin(a) * R, cur.z + Math.cos(a) * R, a]; };
      for (let i = 0; i < N; i++) s.form('organpipe', 0, -9, 0, 1, { mat: 'metal', d: i % 2 ? [.27, .26, .29] : [.34, .31, .29], c: mul(night.c, .05), life: 0, in: .02, out: .5, bye: 'burn', wait: Math.abs(i - 5) * .035, tick: (k, u, dt, t) => { const [x, z, a] = at(i), up = ease(clamp(t / .4)), h = H[i]; jolt[i] *= Math.exp(-dt * 6); k.x = x; k.z = z; k.y = lerp(-h, 0, up) + jolt[i] * .10; k.yaw = a + Math.PI; k.roll = Math.sin(t * 60 + i) * .014 * jolt[i]; k.s = [1.75, h, 1.75]; } });
      for (let i = 0; i < N; i++) s.form('cube', 0, -9, 0, 1, { mat: 'ink', d: [.004, .003, .005], c: NONE, life: 0, in: .02, out: .4, wait: Math.abs(i - 5) * .035, tick: (k, u, dt, t) => { const [x, z, a] = at(i), h = H[i], up = ease(clamp(t / .4)); k.x = x - Math.sin(a) * .15; k.z = z - Math.cos(a) * .15; k.y = lerp(-h, 0, up) + h * .262 + jolt[i] * .10; k.yaw = a + Math.PI; k.s = [.21, h * .045, .06]; } });
      s.sigil(f.x, f.z, f.r, { at: f.follow || f, rings: 2, spokes: 0, band: 'cross', life: 0, in: .5, how: 'sweep', out: .6, spin: -.10, c: mul(night.c, .30), d: night.d, a: .8 }); const l = s.lamp(f.x + BX * 1.5, 1.8, f.z + BZ * 1.5, 7, 5, 0, { p: 1 });
      const CH = [[0, 3, 5, 7, 10], [1, 4, 6, 8, 9], [0, 2, 5, 8, 10], [1, 3, 5, 6, 9]], F = [[65, 131, 156, 196], [58, 117, 147, 175], [52, 104, 131, 156], [49, 98, 123, 147]];
      return (dt, t) => { const q = 1 - Math.exp(-dt * 6); cur.x += (f.x - cur.x) * q; cur.z += (f.z - cur.z) * q; l.x = cur.x + BX * 1.5; l.z = cur.z + BZ * 1.5; if ((e -= dt) < 0 && t < D - .8) { e = 1.05; const k = n++ % 4; for (const i of CH[k]) { jolt[i] = 1; const [x, z] = at(i); s.dust(x - BX * .28, H[i] * .28, z - BZ * .28, 2, { c: [.14, .11, .20], a: [.18, .30], dir: [-BX, .1, -BZ], cone: .5, v: [1, 2.6], s: [.12, .2], s1: [.5, .8], life: [.5, .9] }); } s.sigil(cur.x, cur.z, f.r * .35, { rings: 2, band: 'none', to: 2.7, life: .9, in: .05, out: .6, spin: 0, c: mul(night.c, .5), d: night.d }); if (n > 1) s.say(F[k].map((h, i) => ['~tone', [.15, .11, .09, .08][i], h, h, 1.0, i ? 'triangle' : 'sawtooth', i * .02])); } };
    },
    hit(s, u, h) { s.dust(h.x, h.y, h.z, 2, { c: [.12, .09, .18], a: .3 }); drops(s, h.x, h.y, h.z, 3); },
  },

  // the family hangs in the gallery. They have all turned to see who is making the noise
  'Dread Gaze': {
    pal: [blood, candle], snd: { cast: [['~tone', .25, 233, 220, .5, 'triangle'], ['wood', .3, 1.6]], land: [['~tone', .34, 311, 293, 1.0, 'sawtooth'], ['~tone', .26, 330, 311, 1.0, 'sawtooth', .02], ['~tone', .3, 78, 60, 1.1, 'square', .02], ['whisper', .7, .6, .1]] },
    hex(s, x, z, r) {
      const G = [.52, .40, .28], open = (t) => ease(clamp((t - .13) / .07)) - (t > .62 && t < .70 ? .9 : 0), a0 = CAM + Math.PI; for (let i = 0; i < 5; i++) { const q = i - 2, a = a0 + q * .54, R = 2.0 + (i % 2) * .12, K = [1.28, 1.42, 1.72, 1.42, 1.28][i], X = x + Math.sin(a) * R, Z = z + Math.cos(a) * R, y0 = [1.45, 1.75, 2.0, 1.75, 1.45][i], tilt = rnd(-.08, .08), dt0 = Math.abs(q) * .03;
        piece(s, K, { life: 1.55, wait: dt0, in: .05, how: 'fade', out: .35, bye: 'burn' }, (t) => { const f = clamp((t - 1.15) / .35) ** 2; return { x: X, y: y0 + Math.max(0, .06 - t) * 5 - f * (y0 - .7), z: Z, yaw: CAM - q * .20, pitch: -.36 - f * .3, roll: tilt + Math.sin(t * 28) * .05 * Math.exp(-t * 7) + f * q * .22 }; }, [['portraitframe', { mat: 'metal', d: i % 2 ? [.34, .23, .085] : [.38, .38, .42], c: mul(candle.c, .03) }], ['portraitdark', { mat: 'paper', d: [.040, .026, .024], c: NONE }], ['portraitface', { mat: 'paper', d: [G[0] * .9, G[1] * .92, G[2] * 1.1], c: NONE, at: [q * .02, -.02, .006], sz: [1.28, 1.16, 1] }], ['portraiteyes', { mat: 'plasma', c: mul(blood.c, 1.2), d: blood.d, at: [q * .02, .165, .018], sz: (t) => [1.35, Math.max(.05, open(t) * 2.1), 1] }]]); }
      s.after(.14, () => { s.sigil(x, z, r, { rings: 1, band: 'eyes', life: 1.1, in: .16, how: 'grow', out: .6, spin: .12, c: mul(blood.c, .50), d: blood.d }); s.wave(x, z, .7, .35); s.light(x, 1.4, z, 10, r * 1.2, .4); }); s.after(1.5, () => { s.say([['wood', .5, .9], ['wood', .4, 1.1, .05]], x, z); s.dust(x + BX * 2, .1, z + BZ * 2, 9, { flat: true, r: [.2, 1.6] }); });
    },
    hexed(s, u) { if ((s.held = (s.held || 0) + 1) > 12) return; const ph = rnd(0, .15); s.form('portraiteyes', u.x, 0, u.z, 2.4, { mat: 'plasma', c: mul(blood.c, .9), d: blood.d, life: 1.3, wait: .16 + ph, in: .05, how: 'fade', out: .3, tick: (k, q, dt, t) => { k.x = u.x; k.z = u.z; k.y = 1.75 * (u.scale || 1) + .55; k.yaw = CAM + Math.sin(t * 5) * .06; k.pitch = -.7; k.s = [4.2, 5.2 * (t % .62 > .55 ? .12 : 1), 4.2]; } }); },
  },

  // the guests have gone on dancing without the guests
  'Wings of the Court': {
    pal: [silver, wine], snd: { cast: [['wave', .6, 1.8], ['shriek', .2, 2.6, .05], ['~tone', .15, 392, 392, .3, 'triangle', .1], ['~tone', .12, 494, 494, .3, 'triangle', .3], ['~tone', .12, 587, 587, .3, 'triangle', .5]], hit: [['slash', .22, 1.9]] },
    funnel(s, o, dur) {
      const N = [[5, 1.00, .34, .74], [3, .66, .80, .60], [2, .30, 1.22, .46], [2, .44, 1.52, .40]], w = (o.i % 2 ? -1 : 1) * 5.6, r0 = rnd(0, 6), bob = (t) => Math.abs(Math.sin(t * 4.2 + o.i)) * .10, C = o.i === 1 ? [.10, .012, .024] : [.030, .022, .032];
      N.forEach(([n, R, y, K], l) => { for (let j = 0; j < n; j++) { const a0 = j / n * TAU + l * .7 + r0, ph = rnd(0, 6); s.form('bat', o.x, -9, o.z, K, { mat: 'ink', d: C, c: mul(o.i === 1 ? wine.c : silver.c, .30), life: 0, in: .3, out: .3, tick: (k, u, dt, t) => { const a = a0 + t * w * (1 + l * .05), q = ease(clamp(t / .5)), rr = R * (.2 + .8 * q) * (1 + .06 * Math.sin(t * 8 + ph)); k.x = o.x + Math.cos(a) * rr; k.z = o.z + Math.sin(a) * rr; k.y = y + bob(t) + Math.sin(t * 9 + ph) * .05; k.yaw = -a + (w > 0 ? 0 : Math.PI); k.pitch = -.95 + l * .2; k.roll = 0; k.s = [K * (.66 + .34 * Math.sin(t * 27 + ph)), K, K]; } }); } });
      s.form('colombina', o.x, 0, o.z, .98, { mat: 'metal', d: SILVER, c: mul(silver.c, .12), life: 0, in: .25, how: 'fade', out: .4, bye: 'burn', tick: (k, u, dt, t) => { k.x = o.x; k.z = o.z; k.y = 1.92 + bob(t); k.yaw = CAM + Math.sin(t * 4.2 + o.i) * .40; k.pitch = -.55; k.roll = Math.sin(t * 2.1 + o.i) * .18; } });
      s.strand('silk', (u) => .075 + .03 * Math.sin(u * 25), (u, t) => { const a = u * TAU * .92 + t * w * .8, R = 1.0 + .13 * Math.sin(a * 5 + t * 3); return [o.x + Math.cos(a) * R, .13 + .09 * Math.sin(a * 5 + t * 3) + .05, o.z + Math.sin(a) * R]; }, { life: 0, draw: .3, out: .3, p: 1, c: mul(wine.c, .5), d: o.i === 1 ? VELVET : [.05, .03, .05] });
      let e = 0; return (dt) => { if ((e -= dt) < 0) { e = .10; s.dust(o.x + rnd(-.8, .8), .08, o.z + rnd(-.8, .8), 1, { c: [.10, .08, .10], a: .25, v: [.5, 1.4] }); if (Math.random() < .25) s.bits(T.bat, o.x, rnd(.6, 1.6), o.z, 1, { c: [.05, .035, .05], add: 0, lit: 1, v: [2, 4], s: [.10, .16], life: .5 }); } };
    },
    hit(s, u, h) { drops(s, h.x, h.y + .2, h.z, 5, { dir: [h.dz, .5, -h.dx], cone: .5, v: [2, 5] }); },
  },

  // he rings. They come up from below stairs, on the end of the bell rope
  'Thralls': {
    pal: [velvet, silver], lead: .52, snd: { cast: [['bell', .45, 2.6], ['bell', .35, 2.7, .12], ['bell', .30, 2.6, .24]] },
    rise(s, x, z, i) {
      const top = 3.0, L = .52, yaw = CAM + rnd(-.3, .3); s.say([['bell', .35, 2.3 + i * .25, .02], ['stone', .5, 1.2, .1], ['silk', .5, .8, .15], ['growl', .4, 1.2, .45]], x, z);
      s.form('servantbell', x + BX * .1, top, z + BZ * .1, 1.05, { mat: 'metal', d: [.60, .52, .34], c: mul(silver.c, .06), yaw, life: 1.35, in: .06, how: 'fade', out: .3, bye: 'burn', tick: (k, u, dt, t) => { k.roll = Math.sin(t * 30) * .30 * Math.exp(-t * 2.4); k.pitch = Math.sin(t * 24) * .10 * Math.exp(-t * 2); } });
      const lift = (t) => lerp(-.7, 1.36, ease(clamp((t - .10) / (L - .10)))); s.strand('silk', .062, (u, t) => [x + Math.sin(u * 4 + t * 20) * .03 * Math.sin(u * Math.PI), lerp(top + .1, Math.max(.05, lift(t) + .1), u), z], { life: 1.0, draw: 0, out: .25, c: mul(velvet.c, .5), d: VELVET });
      s.form('thrallcollar', x, -.7, z, .62, { mat: 'metal', d: SILVER, c: mul(silver.c, .10), life: 1.05, in: 0, out: .28, bye: 'burn', tick: (k, u, dt, t) => { k.y = lift(t); k.pitch = Math.sin(t * 14) * .16 * Math.exp(-t * 2); k.yaw = yaw + Math.sin(t * 9) * .2; } }); s.form('tassel', x, 0, z, .42, { mat: 'paper', d: [.42, .025, .04], c: NONE, life: .95, in: 0, out: .3, bye: 'burn', tick: (k, u, dt, t) => { k.x = x - BX * .26 + Math.sin(t * 8) * .06; k.z = z - BZ * .26; k.y = lift(t) - .30; k.roll = Math.sin(t * 9) * .3; } });
      s.sigil(x, z, .82, { rings: 1, fill: 'pit', band: 'none', life: 1.0, in: .10, how: 'grow', out: .4, spin: 0, c: mul(velvet.c, .30), d: [.012, .006, .008] }); s.after(.12, () => { s.chips(x, .1, z, 9, { up: 1.8 }); s.dust(x, .15, z, 8, { v: [.5, 2] }); }); s.light(x, 1.2, z, 10, 3, .4);
    },
  },

  // the moon over the house is the big silver dish from the hall. Something has come to fold its wings round it
  'Eclipse of the House': {
    pal: [moon, night], snd: { cast: [['wave', .7, .7], ['~tone', .3, 110, 82, .6, 'triangle']], land: [['wave', 1.1, .5], ['shriek', .7, .6], ['shadow_boom', .7, .8], ['iron', .5, .7, .05]], hit: [['wet', .3, .8]] },
    field(s, f) {
      const x = f.x, z = f.z, D = f.dur, K = 2.45, Y = 3.15, fold = (t) => ease(clamp((t - .15) / (D * .72))), HV = { mat: 'flesh', d: [.105, .030, .046], c: mul(night.c, .14) }, near = (t) => clamp((t - D + .5) / .5);
      const pose = (t) => ({ x, y: Y + Math.sin(t * 1.6) * .07 + Math.max(0, .2 - t) * 4 - near(t) * .3, z, yaw: CAM, pitch: -.52, roll: Math.sin(t * 1.1) * .03 }), flap = (t) => Math.sin(t * 7) * .10 * (1 - fold(t));
      piece(s, K, { life: D, in: .18, how: 'fade', out: .02 }, pose, [['platter', { mat: 'metal', d: [.62, .66, .74], c: mul(moon.c, .16), rot: [HALF, 0, 0], sz: [.62, .62, .62], at: [0, 0, 0] }], ['housebat', { mat: 'paper', d: [.070, .045, .052], c: NONE, at: (t) => [0, .42 - .06 * fold(t), .10], rot: (t) => [.10 + .22 * fold(t), Math.sin(t * 2.3) * .22, 0], sz: [.50, .50, .50] }], ...[1, -1].map((m) => ['housewing', { ...HV, sz: [m, 1.0, 1], at: (t) => [m * .05, .10, .03 + .10 * fold(t)], rot: (t) => [0, -m * (fold(t) * 1.45 - .15 + flap(t)), 0] }])]);
      s.sigil(x, z, f.r, { rings: 0, fill: 'pit', life: D, in: .5, how: 'grow', out: .4, spin: -.35, c: mul(night.c, .16), d: [.010, .008, .016], a: .9 }); const l = s.lamp(x - BX * .9, 3.1, z - BZ * .9, 14, 7);
      for (let i = 0; i < 6; i++) { const a0 = i / 6 * TAU; s.strand('silk', (u) => .05 * Math.sin(u * Math.PI) + .01, (u, t) => { const q = (t * .9 + i * .17) % 1, v = clamp(q + u * .28), a = a0 + v * 3.2, R = f.r * 1.25 * (1 - v) + .3; return [x + Math.cos(a) * R, .10 + v * v * 1.5, z + Math.sin(a) * R]; }, { life: D, draw: .3, out: .2, p: 1, c: mul(night.c, .35), d: [.045, .030, .055] }); }
      return (dt, t) => { l.p = 14 * (1 - fold(t) * .92); if (Math.random() < dt * 9) { const a = rnd(0, TAU), R = f.r * rnd(.7, 1.2); s.one(T.bat, x + Math.cos(a) * R, rnd(.4, 1.6), z + Math.sin(a) * R, { c: [.05, .035, .05], add: 0, lit: 1, vx: -Math.cos(a) * 3, vz: -Math.sin(a) * 3, s: rnd(.12, .2), life: .6 }); } };
    },
    land(s, x, z, r) {
      const HV = { mat: 'flesh', d: [.105, .030, .046], c: mul(night.c, .20) }, Y = 1.5; piece(s, 1, { life: .62, in: 0, out: .30, bye: 'burn' }, (t) => ({ x, y: Y + t * 1.2, z, yaw: CAM, pitch: -.75, k: lerp(2.4, 3.9, ease(clamp(t / .16))) }), [1, -1].map((m) => ['housewing', { ...HV, sz: [m, 1, 1], at: [m * .04, 0, 0], rot: (t) => [0, -m * lerp(1.3, -.35, ease(clamp(t / .13))), m * lerp(.2, -.25, clamp(t / .4))] }]));
      s.bits(T.bat, x, 1.6, z, 34, { c: [.05, .035, .05], add: 0, lit: 1, v: [4, 11], s: [.12, .26], life: [.4, .9], spin: 4 }); s.ring(12, (a) => drops(s, x + Math.cos(a) * r * .3, .5, z + Math.sin(a) * r * .3, 5, { dir: [Math.cos(a), .5, Math.sin(a)], cone: .4, v: [4, 9] })); s.dust(x, .15, z, 20, { flat: true, v: [4, 9], c: [.08, .07, .10] }); s.sigil(x, z, r * .4, { rings: 1, band: 'teeth', to: 2.4, life: .5, in: .03, out: .35, spin: .3, c: mul(moon.c, .55), d: moon.d }); s.wave(x, z, 1.0, .4); s.light(x, 1.5, z, 40, r * 1.8, .22); s.quake(.5, x, z); s.pool(x, z, r * .5);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .5, h.dz], cone: .6 }); },
  },

  // ================================================================================================ The Long Duel
  // somebody has sewn a heart to their coat, so there can be no mistake about where
  'Riposte': {
    pal: [silver, blood], trail: false, snd: { cast: [['~hiss', .55, 5200, 9000, .07, 5], ['anvil', .12, 2.9]], hit: [['slash', .5, 2.1], ['squelch', .25, 1.7]] },
    blow(s, b) {
      const k = (s.turn | 0) % 3, [dx, dz] = fwd(s, b.yaw), R = 1.75, y = [1.10, .85, 1.35][k], e = (k - 1) * .26, Q = [b.x + dx * R + dz * e, y, b.z + dz * R - dx * e], up = [.02, .30, -.30][k], L = 1.95, D = [dx, up, dz];
      s.form('estoc', b.x, 1.1, b.z, L, { mat: 'metal', d: [.62, .64, .72], c: mul(silver.c, .30), dir: D, life: .34, in: 0, out: .10, bye: 'fade', tick: (q, u, dt, t) => { const f = t < .05 ? t / .05 : 1 - ease(clamp((t - .13) / .2)) * .8, a = -.35 + f * .75; q.x = b.x + dx * a + dz * e; q.y = y - up * (R - a); q.z = b.z + dz * a - dx * e; q.dir = D; } });
      for (const [shape, d] of [['coatheart', [[.185, .006, .014], [.12, .004, .012], [.22, .008, .014]][k]], ['coatstitch', [.42, .34, .20]]]) s.form(shape, Q[0] + BX * .05, Q[1], Q[2] + BZ * .05, .86, { mat: 'paper', d, c: NONE, yaw: CAM + (k - 1) * .3, pitch: -.45, life: .85, in: .03, how: 'slam', out: .22, bye: 'burn', tick: (q, u, dt, t) => { const f = clamp((t - .26) / .42); q.roll = Math.sin(t * 46) * .16 * Math.exp(-t * 11) + f * f * [-1.5, 1.2, 1.7][k]; q.y = Math.max(.12, Q[1] - f * f * 1.5); q.x = Q[0] + BX * .05 + dx * f * .35; q.z = Q[2] + BZ * .05 + dz * f * .35; q.pitch = lerp(-.45, -1.35, f); } });
      s.after(.045, () => { drops(s, Q[0] + dx * .3, Q[1], Q[2] + dz * .3, 9, { dir: [dx, up + .25, dz], cone: .14, v: [5, 10], s: [.03, .07] }); s.strand('blood', (u) => .05 * (1 - u) + .006, (u, t) => [Q[0] + dx * u * 1.3, Q[1] + up * u + Math.sin(u * Math.PI) * .22 - t * u * .8, Q[2] + dz * u * 1.3], { life: .38, draw: .08, out: .2 }); s.light(Q[0], Q[1], Q[2], 8, 2.2, .08); });
    },
    hit(s, u, h) { drops(s, h.x, h.y + .2, h.z, 6, { dir: [h.dx, .25, h.dz], cone: .15, v: [4, 9], s: [.02, .06] }); },
  },

  // four strokes, each one a leaf. When the last is drawn it is a wreath, and it is for them
  'Rose Flourish': {
    pal: [thorn, blood], trail: false, beat: .13, snd: { cast: [['~hiss', .5, 3400, 6400, .10, 3], ['silk', .3, 1.4]], again: [['~hiss', .5, 3900, 7000, .09, 3], ['silk', .3, 1.7]], hit: [['slash', .45, 1.3]] },
    blow(s, b) {
      if (!b.i) s.wr = { yaw: b.yaw, x: b.x, z: b.z }; const w = s.wr || { yaw: b.yaw, x: b.x, z: b.z }, yaw = w.yaw, [dx, dz] = fwd(s, yaw), lx = RX, lz = RZ, X = w.x + dx * 1.65, Z = w.z + dz * 1.65, Y = 1.30, L = 1.12, a0 = .785 + [0, 2, 1, 3][b.i % 4] * HALF, ca = Math.cos(a0), sa = Math.sin(a0), left = (b.n - 1 - b.i) * .13, D = left + .55;
      const at = (u) => { const q = u * Math.PI, r = Math.sin(q) * L, t = a0 + (u - .5) * 1.5, p = Math.cos(t) * r, h = Math.sin(t) * r; return [X + lx * p - BX * (.35 + h * -.45), Math.max(.12, Y + h * .80), Z + lz * p - BZ * (.35 + h * -.45)]; };
      s.strand('vine', (u) => .050 * (.5 + .5 * Math.sin(u * Math.PI)), (u) => at(u), { life: D, draw: .10, out: .22, c: mul(thorn.c, .55), d: [.030, .012, .018] }); s.arc('thorn', { x: b.x, y: 1.15 + (b.i % 2 ? .1 : -.1), z: b.z, yaw: b.yaw, r: b.r * .96, w: .42, from: b.side * 80, to: -b.side * 75, roll: b.side * .35, life: .28, c: mul(thorn.c, .8), d: [.05, .010, .018] });
      for (const v of [.30, .5, .70]) { const p = at(v), big = v === .5; s.form('boutonniere', p[0] - BX * .06, p[1], p[2] - BZ * .06, big ? .52 : .32, { mat: 'flesh', d: big ? [.110, .010, .020] : [.34, .012, .022], c: mul(blood.c, .22), dir: [-BX * .75 + lx * ca * .3, .75 + sa * .3, -BZ * .75 + lz * ca * .3], roll: v * 9, wait: .03 + v * .06, life: D - .06, in: .09, how: 'pop', out: .2, bye: 'burn' }); }
      s.after(D - .12, () => { const p = at(.5); s.bits(T.petal, p[0], p[1], p[2], 9, { c: [.16, .012, .022], add: 0, lit: 1, v: [1, 3.5], s: [.05, .11], g: 3.5, spin: 6, life: [.6, 1.2] }); drops(s, p[0], p[1], p[2], 5, { v: [1, 3] }); if (b.i === b.n - 1) { drops(s, X, Y, Z, 26, { dir: [dx, .2, dz], cone: .8, v: [3, 8] }); s.light(X, Y, Z, 16, 3.4, .16, { p: 1 }); s.pool(X + dx * .5, Z + dz * .5, 1.2); } });
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5, { dir: [h.dz, .3, -h.dx], cone: .7, v: [2, 6] }); },
  },

  // a carpet is rolled out along the way he means to go. It goes over them; so does he
  'Lunge of the Duke': {
    pal: [velvet, silver], trail: false, go: .24, snd: { cast: [['silk', .9, .7], ['whoosh', .7, 1.2], ['~hiss', .4, 700, 300, .25, 1]], land: [['~hiss', .6, 4800, 9000, .08, 4]], hit: [['slash', .7, 1.1], ['squelch', .5, 1]] },
    leave(s, x, z, i) {
      const c = s.c, yaw = c.yaw, [dx, dz] = fwd(s, yaw); let L = .2, stop = 0; const len = (t) => { const d = (c.x - x) * dx + (c.z - z) * dz; if (t < .27) L = Math.max(L, d + .9); else stop = clamp((t - .27) / .16); return L + ease(stop) * .9; }, base = { life: 1.45, in: 0, out: .40, bye: 'burn' };
      s.form('cube', x, .012, z, 1, { ...base, mat: 'paper', d: [.34, .014, .026], c: NONE, yaw, tick: (k, u, dt, t) => { const l = len(t); k.x = x + dx * (l / 2 - .45); k.z = z + dz * (l / 2 - .45); k.s = [1.02, .022, l]; } });
      for (const m of [1, -1]) s.form('cube', x, .02, z, 1, { ...base, mat: 'metal', d: [.58, .50, .32], c: NONE, yaw, tick: (k, u, dt, t) => { const l = len(t); k.x = x + dx * (l / 2 - .45) + dz * m * .43; k.z = z + dz * (l / 2 - .45) - dx * m * .43; k.s = [.055, .030, l]; } });
      s.form('carpetroll', x, .3, z, 1, { ...base, mat: 'paper', d: [.27, .012, .022], c: NONE, yaw, tick: (k, u, dt, t) => { const l = len(t), r = Math.max(.07, .34 - l * .040 - stop * .06); k.x = x + dx * (l - .45); k.z = z + dz * (l - .45); k.y = r + .015; k.pitch = l / r * .6; k.s = [1.04, r * 2, r * 2]; } });
    },
    run(s, dt) { const c = s.c; if (Math.random() < dt * 40) drops(s, c.x, .3, c.z, 1, { up: 1.5, v: [1, 3] }); },
    arrive(s, x, z) { const c = s.c, [dx, dz] = fwd(s); s.strand('light', (u) => .045 * Math.sin(u * Math.PI), (u) => [x + dx * (.3 + u * 2.1), 1.22, z + dz * (.3 + u * 2.1)], { p: 1, life: .20, draw: .04, out: .13, c: mul(silver.c, 1.5) }); s.after(.03, () => { drops(s, x + dx * 1.5, 1.15, z + dz * 1.5, 18, { dir: [dx, .2, dz], cone: .25, v: [4, 11] }); s.pool(x + dx * 1.7, z + dz * 1.7, .9); }); for (let i = 0; i < 6; i++) { const [X, Z] = [x - dx * rnd(0, 3) + rnd(-.4, .4), z - dz * rnd(0, 3) + rnd(-.4, .4)]; s.after(rnd(.1, .6), () => s.pool(X, Z, rnd(.25, .5), .8)); } s.light(x + dx * 1.4, 1.2, z + dz * 1.4, 12, 3, .1, { p: 1 }); s.dust(x, .1, z, 6, { dir: [dx, .1, dz], cone: .7, v: [1, 3] }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 8, { dir: [h.dx, .35, h.dz], cone: .3, v: [3, 9] }); },
  },

  // the hedge round the castle, from the point of a rapier. They say it took a hundred years; it takes him one breath
  'Thousand Thorns': {
    pal: [thorn, wine], trail: false, beat: .055, snd: { cast: [['~hiss', .4, 2600, 4600, .06, 4], ['wood', .3, 2.4]], again: [['~hiss', .35, 2900, 5200, .05, 4], ['wood', .25, 2.8]], hit: [['squelch', .3, 1.8]] },
    blow(s, b) {
      const e = b.n > 1 ? ((b.i * 5) % b.n) / (b.n - 1) - .5 : 0, a = (s.y0 = b.i ? s.y0 ?? b.yaw : b.yaw) + e * .98, [dx, dz] = fwd(s, a), y = .55 + ((b.i * 4) % 9) * .13, L = rnd(1.75, 2.15), K = L, w = b.n - b.i, D = w * .055 + .52, up = rnd(-.06, .16), r0 = rnd(0, 6);
      s.form('briarcane', b.x + dx * .45, y + .15, b.z + dz * .45, K, { mat: 'flesh', d: [.050, .018, .024], c: mul(thorn.c, .38), dir: [dx, up, dz], life: D, in: .05, how: 'tall', out: .22, bye: 'burn', tick: (k, u, dt, t) => { k.dir = [dx, up, dz]; k.roll = r0; const q = clamp(t / .045); k.s = [K * .95, K * q, K * .95]; } });
      const X = b.x + dx * (.45 + L * .95), Z = b.z + dz * (.45 + L * .95), Y = y + .15 + up * L; if (b.i % 2 === 0) s.form('rosehips', X, Y, Z, .52, { mat: 'living', d: [.34, .052, .016], c: mul(thorn.c, .20), dir: [dx * .3 - BX * .5, .8, dz * .3 - BZ * .5], roll: r0, wait: w * .055 + .04, life: .46, in: .12, how: 'pop', out: .2, bye: 'burn' }); s.after(.04, () => { drops(s, X, Y, Z, 3, { dir: [dx, .3, dz], cone: .4, v: [2, 6] }); }); if (!b.i) s.light(b.x + dx, 1.2, b.z + dz, 10, 3, .3); s.after(D, () => s.chips(b.x + dx * 1.3, y, b.z + dz * 1.3, 3, { c: [.05, .02, .03], s: [.02, .06], up: .6, v: [1, 3] }));
    },
    hit(s, u, h) { drops(s, h.x, h.y + rnd(-.2, .3), h.z, 3, { dir: [h.dx, .4, h.dz], cone: .5 }); },
  },

  // three hand glasses are held up to him by nobody. He has never been in any of them; the sword has
  'Silver Edge': {
    pal: [silver, moon], snd: { cast: [['anvil', .4, 1.9], ['~tone', .14, 1568, 1560, .9, 'sine', .05], ['~tone', .10, 2093, 2080, .9, 'sine', .15], ['~hiss', .3, 3000, 8000, .5, 3, .1]] },
    bless(s) {
      const c = s.c, N = 3, st = Array.from({ length: N }, (_, i) => ({ f: 0, i })); st.forEach((m) => { const a = (t) => m.i / N * TAU + t * 1.15; piece(s, .72, { life: 0, in: .35, how: 'pop', out: .4, wait: m.i * .10 }, (t) => { const q = a(t); return { x: c.x + Math.cos(q) * 1.12, y: (c.y || 0) + .72 + Math.sin(t * 2 + m.i * 2) * .10, z: c.z + Math.sin(q) * 1.12, yaw: CAM + Math.sin(t * 1.3 + m.i * 2) * .5, roll: .35 * Math.sin(t * 1.7 + m.i), pitch: -.55 }; }, [['handmirror', { mat: 'metal', d: SILVER, c: mul(silver.c, .10) }], ['handglass', { mat: 'metal', d: [.46, .54, .66], c: mul(moon.c, .8) }]]); });
      s.sigil(c.x, c.z, 1.2, { at: c, rings: 2, st: 0, spokes: 3, band: 'none', life: .9, in: .2, how: 'close', out: .5, spin: .5, c: mul(silver.c, .35), d: silver.d }); s.light(c.x, 1.5, c.z, 18, 4, .3); let e = .3, g = 0; return (dt, t) => { if ((g -= dt) < 0) { g = .06; const p = s.tip(), h = s.hand(), q = rnd(.15, 1); s.one(T.mote, lerp(h.x, p.x, q), lerp(h.y, p.y, q), lerp(h.z, p.z, q), { c: mul(silver.c, .9), s: .045, s1: .01, vy: -.4, life: .35 }); } if ((e -= dt) < 0) { e = 1.3; const i = (Math.random() * N) | 0, q = i / N * TAU + t * 1.15, X = c.x + Math.cos(q) * 1.12, Z = c.z + Math.sin(q) * 1.12; s.one(T.flare, X, 1.32, Z, { c: mul(moon.c, 1.0), s: .34, s1: .05, life: .22, rot: .4 }); const p = s.tip(); s.strand('light', (u) => .012, (u) => [lerp(X, p.x, u), lerp(1.32, p.y, u), lerp(Z, p.z, u)], { life: .20, draw: .05, out: .12, c: mul(moon.c, .8) }); } };
    },
  },

  // he is the little figure on the musical box, and somebody has wound it. His partner has only sent her gloves
  'Waltz': {
    pal: [moon, blood], trail: false, rate: 8.5, snd: { cast: [['~hiss', .4, 900, 2100, .3, 9], ['rattle', .4, 1.8]], again: [['~hiss', .25, 1900, 3800, .10, 2]], hit: [['slash', .25, 1.5]] },
    spin(s, r, dur) {
      const c = s.c, base = { life: 0, in: .12, how: 'grow', out: .3, bye: 'burn' }, turn = (t) => t * 4.4; for (const [n, o] of [['musicplate', { mat: 'paper', d: [.070, .040, .026], c: NONE }], ['musicpins', { mat: 'metal', d: [.33, .23, .10], c: mul(moon.c, .10) }]]) s.form(n, c.x, .03, c.z, r, { ...base, ...o, tick: (k, u, dt, t) => { k.x = c.x; k.z = c.z; k.yaw = turn(t); k.s = [r * 1.02, 1.5, r * 1.02]; } });
      const ca = CAM + 1.75; s.form('musiccomb', c.x, .22, c.z, 1.35, { ...base, mat: 'metal', d: [.20, .21, .25], c: mul(moon.c, .06), tick: (k, u, dt, t) => { const R = r + .55; k.x = c.x + Math.sin(ca) * R; k.z = c.z + Math.cos(ca) * R; k.y = .24 + Math.sin(t * 60) * .012; k.yaw = ca + Math.PI; k.pitch = .10; } });
      for (const m of [1, -1]) piece(s, .92, { life: 0, in: .15, how: 'fade', out: .25, bye: 'burn' }, (t) => { const a = c.yaw + (c.spin || 0), fx = Math.sin(a), fz = Math.cos(a), lx = fz, lz = -fx, q = .60; return { x: c.x + fx * q + lx * m * .34, y: m > 0 ? 1.02 : .92 + Math.sin(t * 5) * .04, z: c.z + fz * q + lz * m * .34, yaw: a + Math.PI, pitch: m > 0 ? .95 : .45, roll: m * -.35 }; }, [['eveglove', { mat: 'paper', d: [.62, .57, .54], c: NONE }]]);
      const TUNE = [784, 0, 988, 1175, 0, 988, 880, 0, 1047, 1319, 0, 1047, 740, 0, 880, 1175, 0, 880]; let e = 0, n = 0, h = 0; return (dt, t) => { if ((e -= dt) < 0) { e = .13; const f = TUNE[n++ % TUNE.length]; if (f) s.say([['~tone', .16, f, f * .998, .5, 'sine'], ['~tone', .06, f * 3.01, f * 3, .2, 'sine']]); } if ((h -= dt) < 0) { h = .22; const a = rnd(0, TAU); s.arc('blood', { x: c.x, y: rnd(.8, 1.35), z: c.z, yaw: a, r: r * rnd(.92, 1.02), w: .34, from: -85, to: 85, roll: rnd(-.18, .18), life: .32, p: 1, at: c, c: mul(blood.c, .6), d: [.24, .006, .012] }); drops(s, c.x + Math.sin(a) * r * .8, .9, c.z + Math.cos(a) * r * .8, 4, { dir: [Math.cos(a), .2, -Math.sin(a)], cone: .3, v: [3, 7] }); } };
    },
    stop(s) { const c = s.c; s.say([['~tone', .14, 587, 580, .9, 'sine'], ['~hiss', .3, 1400, 500, .3, 8]]); s.dust(c.x, .1, c.z, 6, { flat: true }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5, { dir: [h.dx, .4, h.dz], cone: .5, v: [2, 6] }); },
  },

  // one does not pull at a cork. One screws it in properly, puts both arms down, and lets it come
  'Heart Removal': {
    pal: [silver, blood], trail: false, lead: .40, snd: { cast: [['~hiss', .4, 1400, 2800, .16, 9], ['~hiss', .4, 1600, 3200, .14, 9, .10], ['squelch', .7, .8, .05]], land: [['gun', .18, 1.8], ['gib', 1.0, .7], ['wet', .9, .6], ['heart', .9, .6, .06]], hit: [['squelch', .8, .8]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), K = 1.36, X = b.x + dx * 1.55, Z = b.z + dz * 1.45, Y = 1.45, dir = [-dx * .12 - BX * .10 + RX * .16, 1, -dz * .12 - BZ * .10 + RZ * .16], l = Math.hypot(...dir), D = dir.map((v) => v / l), at = (t) => -.10 - .55 * (1 - ease(clamp(t / .08))) * -1 + (t < .22 ? -.42 * clamp((t - .06) / .16) : -.42 + 1.02 * ease(clamp((t - .30) / .10))), arm = (t) => (t < .22 ? lerp(2.75, .35, clamp((t - .06) / .16)) : lerp(.35, 2.85, ease(clamp((t - .24) / .12)))), SV = { mat: 'metal', d: [.42, .43, .47], c: mul(silver.c, .05) };
      const pose = (t) => { const q = at(t); return { x: X + D[0] * q, y: Y + D[1] * q, z: Z + D[2] * q, q: along(D, t < .22 ? t * 30 : 6.6, pose.q ||= new THREE.Quaternion()) }; }, still = (t) => { const p = pose(t); p.q = along(D, .6, still.q ||= new THREE.Quaternion()); return p; }, base = { life: 1.0, in: .03, how: 'fade', out: .22, bye: 'burn' };
      piece(s, K, base, pose, [['corkscrew', SV]]); piece(s, K, base, still, [1, -1].map((m) => ['screwarm', { ...SV, at: [m * .115, .60, 0], sz: [m, .95, 1.3], rot: (t) => [0, 0, -m * (Math.PI - arm(t))] }]));
      s.form('heart', X, Y, Z, .92, { mat: 'flesh', d: [.42, .014, .020], c: mul(blood.c, .35), wait: .22, life: .18, in: .02, out: 0, tick: (k, u, dt, t) => { const q = at(t + .22) - .02; k.x = X + D[0] * q; k.y = Y + D[1] * q; k.z = Z + D[2] * q; k.dir = D; k.s = .92 * (1 + .12 * Math.sin(t * 40)) * (.7 + clamp(t / .08) * .5); } });
      for (let i = 0; i < 5; i++) { const a = i * 1.3; s.strand('tendon', (u) => .040 * (1.1 - u * .5), (u, t) => { const q = at(t + .24) * u, w = Math.sin(u * Math.PI) * .16; return [X + D[0] * q + Math.cos(a) * w, Y + D[1] * q + Math.sin(a) * w - u * .02, Z + D[2] * q + Math.sin(a) * w]; }, { p: 1, wait: .24, life: .42, draw: .02, out: .12, c: mul(blood.c, .5), d: [.40, .04, .05] }); }
      s.every(.22, .04, () => { drops(s, X, Y, Z, 3, { dir: D, cone: .7, v: [1, 4], s: [.02, .06] }); });
    },
    land(s, x, z, r) { const X = x, Z = z; drops(s, X, 1.9, Z, 60, { v: [3, 9], up: .7, s: [.04, .14] }); flesh(s, X, 1.8, Z, 8, 0, 0, 1.2); s.ring(9, (a, i) => { const h = rnd(.3, 1); s.strand('blood', (u) => .070 * (1 - u * .8), (u, t) => { const e = ease(clamp(t / .16)); return [X + Math.cos(a) * u * r * .8 * e, Math.max(.05, 1.85 + u * h * e - t * t * 9 * u), Z + Math.sin(a) * u * r * .8 * e]; }, { p: 1, life: .5, draw: .04, out: .18, c: mul(blood.c, .6), d: WET }); }); s.pool(X, Z, r * .8); s.quake(.35, X, Z); s.wave(X, Z, .7, .25, .35, 1.7); s.light(X, 1.7, Z, 20, r * 2, .16, { p: 1 }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 9, { dir: [-h.dx, .5, -h.dz], cone: .5, v: [2, 7] }); },
  },

  // he comes down, and it opens round him, all the way to the walls. It is quite black, and the inside is warm
  'Black Rose Waltz': {
    pal: [wine, thorn], air: .62, high: 2.5, snd: { cast: [['silk', .5, 1.2], ['jump', .4, 1.3]], land: [['silk', 1.0, .45], ['wet', .8, .5, .04], ['~tone', .4, 98, 65, .7, 'triangle'], ['choir', .25, .55, .05]], hit: [['slash', .4, 1.2], ['squelch', .3, 1.1]] },
    over(s, dt) { const c = s.c; if (Math.random() < dt * 34) s.bits(T.petal, c.x, (c.y || 0) + rnd(.4, 1.4), c.z, 1, { c: [.05, .008, .014], add: 0, lit: 1, v: [.4, 1.4], s: [.08, .15], g: 2, spin: 6, life: [.8, 1.4] }); },
    land(s, x, z, r) {
      const RINGS = [[8, 1.30, 1.34, .36, 0], [7, .92, 1.10, .24, .4], [5, .56, .92, .12, .1]]; RINGS.forEach(([n, len, flat, r0, off], l) => s.ring(n, (a, i) => { const ph = rnd(-.05, .05), K = r * .58 * len, D = 1.15 + l * .05; s.form('rosepetal', x, .02, z, K, { mat: 'flesh', d: [[.058, .008, .016], [.075, .008, .017], [.120, .008, .018]][l], c: mul(wine.c, .34), wait: (2 - l) * .03, life: D, in: .02, out: .38, bye: 'burn', tick: (k, u, dt, t) => { const o = ease(clamp(t / .22)), A = a + off + (1 - o) * .9, f = lerp(.12, flat, o) + clamp((t - .7) * .5) * .12 + ph; k.x = x + Math.sin(A) * r0 * r * .30 * (.3 + o * .7); k.z = z + Math.cos(A) * r0 * r * .30 * (.3 + o * .7); k.y = .03 + (2 - l) * -.01 + .05; k.yaw = A + Math.PI; k.pitch = -f; const q = .35 + .65 * o; k.s = [K * 1.05 * q, K * q, K]; } }); }));
      s.ring(10, (a) => { drops(s, x + Math.cos(a) * r * .6, .4, z + Math.sin(a) * r * .6, 5, { dir: [Math.cos(a), .6, Math.sin(a)], cone: .4, v: [2, 7] }); }); s.after(.12, () => s.bits(T.petal, x, .5, z, 30, { c: [.06, .008, .014], add: 0, lit: 1, v: [2, 7], up: 1, s: [.07, .16], g: 4, spin: 6, d: 1.4, life: [.8, 1.7] })); s.sigil(x, z, r, { rings: 0, fill: 'veins', life: 1.2, in: .2, how: 'grow', out: .6, spin: 0, c: mul(wine.c, .30), d: [.030, .003, .008], a: .85 }); s.pool(x, z, r * .5); s.wave(x, z, .8, .35); s.light(x, 1.4, z, 26, r * 1.6, .3);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .5, h.dz], cone: .6 }); },
  },

  // the last act was a success. They are throwing him flowers from the boxes; the stems are steel
  'The Final Bow': {
    pal: [candle, blood], lead: .34, beat: .10, snd: { cast: [['~hiss', .5, 1800, 2600, .9, .8], ['~hiss', .4, 2600, 1700, .9, 1.2, .1], ['drum', .4, .8]], land: [['slash', .6, .9], ['anvil', .25, 2.2, .02], ['squelch', .4, .9]], hit: [['slash', .3, 1.4]] },
    mark(s, x, z, r, lead, i) {
      const a = CAM + Math.PI + rnd(-1.0, 1.0), S = Math.sin(a), C = Math.cos(a), K = 2.30, r0 = rnd(0, 6), e = i % 2 ? 1 : -1;
      const pose = (t) => { const u = clamp(t / lead), v = 1 - u, w = t > lead ? Math.sin((t - lead) * 48) * .10 * Math.exp(-(t - lead) * 7) : 0; return { x: x + S * (v * 3.6 + .12), y: -.10 + v * 4.6 + Math.sin(u * Math.PI) * .6, z: z + C * (v * 3.6 + .12), q: along([S * .28 + w, 1, C * .28 + w], r0 + v * 2, pose.a ||= new THREE.Quaternion()).multiply(QP.setFromAxisAngle(VD.set(1, 0, 0), v * e * 7.5)) }; };
      piece(s, K, { life: lead + 1.05, in: .04, how: 'fade', out: .3, bye: 'burn' }, pose, [['stagerapier', { mat: 'metal', d: [.70, .71, .76], c: mul(silver.c, .10) }], ['boutonniere', { mat: 'flesh', d: [.38, .012, .022], c: mul(blood.c, .25), at: [.02, .60, .06], rot: [.9, 0, .3], sz: [.22, .22, .22] }]]);
      s.strand('silk', (u) => .040 * (1.2 - u * .5), (u, t) => { const p = pose(t); const q = Math.sin(u * 7 - t * 9) * .12 * u; return [p.x + S * .28 + RX * (.05 + u * .55 * e) + q * .3, p.y + K * .60 + .1 - u * .45 + q, p.z + C * .28 + RZ * (.05 + u * .55 * e)]; }, { p: 1, life: lead + .8, draw: .1, out: .3, c: mul(blood.c, .5), d: VELVET });
    },
    land(s, x, z, r, i) { drops(s, x, .9, z, 20, { up: 1.6, v: [1.5, 6] }); s.bits(T.petal, x, 1.0, z, 9, { c: [.28, .014, .026], add: 0, lit: 1, v: [1, 3.4], s: [.05, .11], g: 3, spin: 6, d: 1, life: [.7, 1.4] }); s.pool(x, z, r * .6); s.chips(x, .1, z, 5); s.light(x, 1.2, z, 14, r * 2, .13); s.quake(.10, x, z); s.arc('gold', { x, y: .5, z, yaw: rnd(0, TAU), r: r * .8, w: .16, from: -150, to: 150, life: .22, c: mul(candle.c, .5), d: candle.d }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { up: 1.4 }); },
  },

  // ================================================================================================ What Waits Beneath
  // under the good carpet, under the good floor, something runs along with its hand up
  'Claw Wave': {
    pal: [rust, pale], pace: .052, snd: { cast: [['stone', .9, 1.0], ['growl', .6, .7], ['~hiss', .6, 900, 300, .5, 2]], hit: [['slash', .5, .8], ['bone', .4, .8]] },
    step(s, x, z, w, i, a, j) {
      const e = (i % 3 - 1) * .34, S = Math.sin(a), C = Math.cos(a), X = x + C * e, Z = z - S * e, K = rnd(1.15, 1.4) * (1 + i * .02), up = (t) => (t < .10 ? ease(t / .10) : 1 - clamp((t - .30) / .26) ** 2);
      piece(s, K, { life: .60, in: 0, out: .05 }, (t) => ({ x: X + S * t * .9, y: lerp(-.95 * K, .05, up(t)), z: Z + C * t * .9, yaw: a + e * .5, pitch: lerp(-.55, .55, clamp(t / .5)), roll: e * .4 }), [['talonfinger', { mat: 'flesh', d: [.20, .060, .052], c: mul(rust.c, .20) }], ['talonnail', { mat: 'bone', d: [.10, .075, .060], c: mul(pale.c, .14) }]]);
      s.chips(X, .1, Z, 7, { up: 1.6, v: [1.5, 5], s: [.05, .13] }); if (i % 2) s.dust(X, .1, Z, 3, { flat: true }); drops(s, X, .15, Z, 3, { up: 1.6, v: [1, 3.5] }); if (i === 1) { s.say([['stone', .5, 1.4]], x, z); const L = 6.2; s.strand('tendon', (u) => .10 * (.6 + .4 * Math.sin(u * 30 + j)), (u) => [x + S * u * L + C * Math.sin(u * 14 + j) * .12, .035, z + C * u * L - S * Math.sin(u * 14 + j) * .12], { life: 1.5, draw: .42, out: .6, c: mul(rust.c, .30), d: [.12, .012, .012] }); } if (i % 2 === 0) s.sigil(x, z, .8, { rings: 0, fill: 'cracks', life: 1.2, in: .04, out: .6, spin: 0, c: mul(rust.c, .16), d: [.02, .010, .010] });
    },
    hit(s, u, h) { drops(s, h.x, h.y - .2, h.z, 10, { dir: [h.dx, 1, h.dz], cone: .4, v: [3, 8] }); },
  },

  // what is in him has stopped running. It stands round him, and it has points
  'Thick Blood': {
    pal: [blood, rust], snd: { cast: [['wet', .9, .45], ['~hiss', .4, 500, 160, .6, 3, .1], ['bone', .7, .6, .32], ['bone', .6, .7, .40], ['heart', .7, .6, .5]] },
    bless(s) {
      const c = s.c, R = [[1.62, .30, .35, 0], [1.22, .78, -.5, .10]]; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; s.strand('blood', (u) => .065 * (1 - u * .5), (u, t) => { const q = clamp(t / .28), v = u * q, b = a + v * 1.4, r = lerp(.25, .78, v); return [c.x + Math.cos(b) * r, .05 + v * .55 + Math.sin(v * 9) * .03, c.z + Math.sin(b) * r]; }, { life: .62, draw: .05, out: .25, c: mul(blood.c, .6), d: WET }); }
      R.forEach(([K, y, w, tl], i) => s.form('clotcrown', c.x, y, c.z, K, { mat: 'flesh', d: i ? [.15, .007, .012] : CLOT, c: mul(blood.c, .22), life: 0, wait: .22 + i * .1, in: .22, how: 'pop', out: .5, bye: 'burn', tick: (k, u, dt, t) => { const beat = Math.max(0, Math.sin(t * 5.2)) ** 6 * .06; k.x = c.x; k.z = c.z; k.y = (c.y || 0) + y + Math.sin(t * 1.4 + i) * .02; k.yaw = t * w; k.pitch = tl; k.s = [K * (1 + beat), K * (1.1 + beat), K * (1 + beat)]; } }));
      s.after(.4, () => { s.pool(c.x, c.z, 1.3); s.light(c.x, .8, c.z, 12, 3.4, .3); }); let e = .9; return (dt) => { if ((e -= dt) < 0) { e = rnd(.25, .5); const a = rnd(0, TAU); drops(s, c.x + Math.cos(a) * .9, .30, c.z + Math.sin(a) * .9, 1, { v: [.05, .3], s: [.05, .09] }); } };
    },
  },

  // she takes the high note, and every glass in the house goes
  'Screech': {
    pal: [moon, wine], lead: .30, snd: { cast: [['~tone', .20, 1760, 1765, .34, 'sine'], ['~tone', .14, 2637, 2650, .34, 'sine', .05], ['~tone', .10, 3520, 3540, .30, 'sine', .1]], land: [['shriek', 1.0, 1.4], ['shriek', .8, 1.9, .03], ['glass', 1.2, 1.0, .04], ['glass', 1.0, 1.35, .10], ['glass', .9, .8, .17]], hit: [['~hiss', .3, 5200, 2400, .08, 4]] },
    mark(s, x, z, r, lead) {
      const RINGS = [[8, .40], [13, .68], [17, .95]]; RINGS.forEach(([n, q], l) => s.ring(n, (a, i) => { const R = r * q * rnd(.95, 1.05), X = x + Math.cos(a) * R, Z = z + Math.sin(a) * R, K = rnd(.66, .84), D = lead + l * .055 + rnd(0, .03), ph = rnd(0, 6), red = (i + l) % 3 === 0; const pose = (t) => { const v = clamp(t / lead); return { x: X + Math.sin(t * 95 + ph) * .022 * v, y: .01, z: Z + Math.cos(t * 88 + ph) * .022 * v, yaw: ph, roll: Math.sin(t * 70 + ph) * .09 * v }; };
        piece(s, K, { life: D, in: .06, how: 'fade', out: 0, wait: 0 }, pose, [['wineglass', { mat: 'ghost', d: [.10, .12, .15], c: [.26, .30, .37] }], ...(red ? [['wineinside', { mat: 'flesh', d: [.36, .010, .020], c: mul(wine.c, .4) }]] : [])]); s.after(D, () => { glint(s, X, K * .7, Z, 7, { v: [1.5, 6], s: [.05, .14] }); if (red) drops(s, X, K * .6, Z, 6, { v: [1, 4] }); }); }), 0);
    },
    land(s, x, z, r) { const c = s.c; s.sigil(x, z, r * .30, { y: 1.0, rings: 0, st: 0, band: 'waves', to: 3.2, life: .36, in: .02, out: .28, spin: .8, c: mul(moon.c, .35), d: moon.d }); s.ring(12, (a, i) => s.strand('light', .010, (u, t) => { const R = lerp(.4, r, ease(clamp(t / .22))) - u * 1.1; return [x + Math.cos(a) * Math.max(.3, R), 1.25 + Math.sin(u * 22 + i + t * 50) * .10, z + Math.sin(a) * Math.max(.3, R)]; }, { life: .30, draw: 0, out: .12, c: mul(moon.c, .8) })); s.wave(x, z, 1.1, .5, .5, 1.3); s.quake(.3); s.light(c.x, 1.5, c.z, 26, r * 1.6, .18); },
    hit(s, u, h) { drops(s, h.x, h.y + .6, h.z, 6, { v: [.8, 3] }); glint(s, h.x, h.y, h.z, 3); },
  },

  // the end of a bone sticks out of the floor. It is only an end; the rest is longer
  'Marrow Spikes': {
    pal: [ivory, blood], snd: { cast: [['bone', .5, .7], ['stone', .3, 1.6]], land: [['bone', 1.0, .6], ['bone', .9, .8, .05], ['stone', .7, 1.3], ['squelch', .8, .8, .06], ['wet', .6, .8, .1]], hit: [['bone', .3, 1.2], ['squelch', .3, 1.2]] },
    set(s, x, z, r) { const a = rnd(0, TAU); s.form('marrowbone', x, .30, z, .62, { mat: 'bone', d: [.58, .50, .37], c: mul(blood.c, .06), dir: [Math.sin(a) * .35, -1, Math.cos(a) * .35], life: 0, in: .2, out: .06, tick: (k, u, dt, t) => { k.y = .22 + .10 * ease(clamp(t / .2)) + Math.sin(t * 2.4) * .012; } }); s.sigil(x, z, .62, { rings: 0, fill: 'cracks', life: 0, in: .2, out: .1, spin: 0, c: mul(blood.c, .16), d: [.030, .008, .008] }); s.sigil(x, z, r * .72, { rings: 1, band: 'dash', life: 0, in: .3, out: .1, spin: .08, c: mul(ivory.c, .16), d: [.05, .04, .03] }); s.dust(x, .1, z, 4, { flat: true }); },
    land(s, x, z, r) {
      const N = 8; for (let i = 0; i < N; i++) { const mid = i === 0, a = i / (N - 1) * TAU + rnd(-.2, .2), R = mid ? 0 : r * rnd(.38, .62), K = mid ? 2.1 : rnd(1.15, 1.75), tl = mid ? .05 : rnd(.30, .55), X = x + Math.sin(a) * R * .7, Z = z + Math.cos(a) * R * .7, w = mid ? 0 : rnd(.01, .06), D = [Math.sin(a) * tl, 1, Math.cos(a) * tl], y = (t) => lerp(-K * .9, -.12, ease(clamp(t / .09))) - clamp((t - .75) / .35) ** 2 * K;
        for (const [shape, o] of [['marrowbone', { mat: 'bone', d: [.62, .54, .40], c: mul(blood.c, .08) }], ['marrowcore', { mat: 'flesh', d: [.42, .020, .026], c: mul(blood.c, .45) }]]) s.form(shape, X, -K, Z, K, { ...o, dir: D, roll: i, wait: w, life: 1.1, in: 0, out: .12, tick: (k, u, dt, t) => { k.y = y(t); k.s = [K * 1.15, K, K * 1.15]; k.dir = D; k.roll = i; } });
        if (mid || i % 2) { const T0 = [X + D[0] * K * .8, K * .82, Z + D[2] * K * .8]; s.strand('blood', (u) => .050 * (1 - u * .7), (u, t) => { const h = clamp((t - .05) / .2), v = u * h; return [T0[0] + Math.sin(a) * v * .8, Math.max(.05, T0[1] + v * 1.1 - v * v * 2.3 - clamp(t - .3) * 1.2), T0[2] + Math.cos(a) * v * .8]; }, { p: 1, wait: w + .05, life: .6, draw: .03, out: .25, c: mul(blood.c, .55), d: WET }); } }
      s.chips(x, .15, z, 22, { up: 2, v: [2, 7] }); s.chips(x, .4, z, 12, { c: [.55, .48, .36], up: 2, v: [2, 7] }); drops(s, x, .6, z, 30, { up: 1.8, v: [2, 7] }); s.dust(x, .15, z, 9, { flat: true, v: [1, 4] }); s.pool(x, z, r * .7); s.light(x, 1, z, 18, r * 2, .16, { p: 1 }); s.quake(.28, x, z);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 8, { up: 1.7, v: [2, 6] }); },
  },

  // he had wings, once. What has grown in their place is hungrier, and lets go when it smells you
  'Leech Wings': {
    pal: [rust, wine], go: .28, trail: false, snd: { cast: [['wet', .8, .8], ['wave', .6, 1.0], ['squelch', .5, .6]], land: [['squelch', .7, .7], ['wet', .6, 1.1, .05]], hit: [['squelch', .5, .9]] },
    leave(s) {
      const c = s.c, N = 7, yaw = c.yaw; for (const m of [1, -1]) for (let i = 0; i < N; i++) { const ph = rnd(0, 6), K = lerp(1.15, .62, i / (N - 1)) * rnd(.95, 1.05); s.form('leech', c.x, 1.3, c.z, K, { mat: 'flesh', d: i % 2 ? [.085, .032, .026] : [.115, .030, .030], c: mul(rust.c, .24), life: .42, in: .06, how: 'grow', out: .04, tick: (k, u, dt, t) => { const S = Math.sin(yaw), C = Math.cos(yaw), beat = Math.sin(t * 19) * .42, el = lerp(1.05, -.55, i / (N - 1)) + beat * (1 - i * .05), bk = -.30 - i * .09; k.x = c.x - S * .16 + C * m * .12; k.z = c.z - C * .16 - S * m * .12; k.y = (c.y || 0) + 1.38 - i * .045; const o = Math.cos(el); k.dir = [C * m * o + S * bk, Math.sin(el) + .1 * Math.sin(t * 16 + ph), -S * m * o + C * bk]; k.roll = m * 1.2; } }); }
      mist(s, c.x, .3, c.z, 5, { c: [.10, .05, .05] }); s.strand('tendon', (u) => .05 * (1 - u), (u) => [c.x - Math.sin(yaw) * u * 1.6, 1.25 - u * .4, c.z - Math.cos(yaw) * u * 1.6], { life: .36, draw: .02, out: .15, c: mul(wine.c, .4), d: [.20, .02, .03] });
    },
    run(s, dt) { const c = s.c; if (Math.random() < dt * 60) drops(s, c.x + rnd(-.9, .9), rnd(.8, 1.7), c.z + rnd(-.9, .9), 1, { v: [.2, 1] }); },
    arrive(s, x, z) {
      const L = (s.G.around?.(s.c, x, z, 4.5) || []).slice(0, 5); for (let i = 0; i < 9; i++) { const u = L[i % Math.max(1, L.length)], stick = u && i < 7, a = i / 9 * TAU, h = rnd(.6, 1.5), off = rnd(0, TAU), R = rnd(1.6, 2.8), X1 = x + Math.cos(a) * R, Z1 = z + Math.sin(a) * R, K = rnd(.42, .60), D = rnd(1.0, 1.35); let dead = 0; s.form('leech', x, 1.3, z, K, { mat: 'flesh', d: [.115, .030, .030], c: mul(rust.c, .24), life: D, in: 0, out: .2, tick: (k, q, dt, t) => { const f = clamp(t / .16), g = stick && !u.dead ? [u.x + Math.cos(off) * .28, h * (u.scale || 1), u.z + Math.sin(off) * .28] : [X1, .12, Z1]; if (stick && u.dead && !dead) dead = t; k.x = lerp(x, g[0], f); k.y = lerp(1.3, g[1], f) + Math.sin(f * Math.PI) * .5; k.z = lerp(z, g[2], f); const w = Math.sin(t * 17 + i) * .35; k.dir = stick ? [Math.cos(off) + w * .4, .15 + w, Math.sin(off)] : [Math.cos(a + w), .10, Math.sin(a + w)]; const fat = 1 + (stick ? clamp((t - .16) / .7) * 1.1 : 0); k.s = [K * fat, K * (.95 + .1 * Math.sin(t * 13)), K * fat]; } }); if (stick) s.after(D - .15, () => { const px = u.x + Math.cos(off) * .3, pz = u.z + Math.sin(off) * .3; drops(s, px, h, pz, 8, { v: [1, 4] }); }); }
      s.pool(x, z, .7); s.light(x, 1.2, z, 10, 3, .15);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [-h.dx, .5, -h.dz], cone: .7 }); },
  },

  // the family teeth. They have been handed down, and they have kept themselves in practice
  'Crown of Teeth': {
    pal: [ivory, wine], snd: { cast: [['rattle', .9, .8], ['bone', .6, 1.1, .1], ['rattle', .7, 1.1, .2]], hit: [['bone', .5, 1.4], ['squelch', .3, 1.4]] },
    mote(s, p, i, n) {
      const ph = i * 1.05, bite = (t) => { const q = (t * 2.7 + ph) % 1; return q < .55 ? Math.sin(q / .55 * HALF) * .62 : q < .66 ? .62 * (1 - (q - .55) / .11) : 0; }, G1 = { mat: 'flesh', d: GUM, c: mul(wine.c, .16) }, T1 = { mat: 'bone', d: [.70, .62, .46], c: mul(ivory.c, .05) }; let was = 0;
      piece(s, .84, { life: 0, in: .2, how: 'pop', out: .2 }, (t) => ({ x: p.x, y: 1.02 + Math.sin(t * 3 + i) * .10 + bite(t) * .06, z: p.z, yaw: CAM + Math.sin(t * 1.6 + i) * .55, pitch: -.62, roll: Math.sin(t * 2 + i) * .22 }), [['dentgum', { ...G1, at: [0, .07, 0], rot: (t) => [-bite(t) * .75, 0, 0] }], ['dentteeth', { ...T1, at: [0, .07, 0], rot: (t) => [-bite(t) * .75, 0, 0] }], ['dentgum', { ...G1, at: [0, -.07, 0], sz: [.93, -.95, .93], rot: (t) => [bite(t) * .75, 0, 0] }], ['dentteeth', { ...T1, at: [0, -.07, 0], sz: [.93, -.80, .93], rot: (t) => [bite(t) * .75, 0, 0] }]], () => p.gone);
      p.tick = (dt, t) => { const b = bite(t); if (was > .1 && b <= .02) { s.say([['bone', .14, rnd(1.5, 1.9)]], p.x, p.z, .6); drops(s, p.x, .95, p.z, 2, { v: [.4, 2] }); } was = b; }; if (!i) s.strand('beads', .035, (u) => { const c = s.c, a = u * TAU, r = 1.0; return [c.x + Math.cos(a) * r, .12 + Math.sin(a * 6) * .03, c.z + Math.sin(a) * r]; }, { life: 1.1, draw: .4, out: .4, c: mul(ivory.c, .2), d: IVORY });
    },
    die(s, p) { s.chips(p.x, 1, p.z, 9, { c: [.60, .53, .40], s: [.03, .08], v: [1.5, 5] }); drops(s, p.x, 1, p.z, 6); if (!p.i) s.say([['rattle', .7, .9]], p.x, p.z); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [h.dz, .6, -h.dx], cone: .6, v: [2, 6] }); },
  },

  // he has been a long way up. He has brought something back from there, in two pieces
  'Butcher of Angels': {
    pal: [pale, blood], air: .74, high: 3.4, snd: { cast: [['wave', .7, .6], ['choir', .4, 1.6]], land: [['slam', 1.3, .6], ['gib', 1.0, .7], ['iron', .7, .6, .06], ['iron', .6, .7, .16], ['choir', .5, .5, .05], ['stone', .6, .8]], hit: [['hit', .7, .6], ['squelch', .6, .7]] },
    over(s, dt) { const c = s.c; if (Math.random() < dt * 44) s.bits(T.feather, c.x, (c.y || 0) + rnd(.6, 1.6), c.z, 1, { c: [.62, .58, .55], add: 0, lit: 1, v: [.5, 1.6], s: [.12, .22], g: 1.4, spin: 3, d: 1, life: [1, 1.6] }); if (Math.random() < dt * 20) drops(s, c.x, (c.y || 0) + .8, c.z, 1, { v: [.2, 1] }); },
    land(s, x, z, r) {
      const K = r * .46, D = 1.55; for (const m of [1, -1]) { const X = x + RX * m * .55, Z = z + RZ * m * .55, fall = (t) => clamp(t / .09); piece(s, K, { life: D, in: 0, out: .42, bye: 'burn' }, (t) => ({ x: X, y: lerp(1.2, .16, fall(t) ** 2) + Math.max(0, Math.sin((t - .09) * 20)) * .16 * Math.exp(-t * 5), z: Z, yaw: CAM + m * -.06, pitch: -1.16 - Math.sin(t * 22) * .05 * Math.exp(-t * 3.5), roll: m * (-.10 + .14 * Math.sin(t * 18) * Math.exp(-t * 4)) }), [['pluckedwing', { mat: 'paper', d: [.42, .38, .35], c: NONE, sz: [m, 1, 1] }], ['gout', { mat: 'flesh', d: [.40, .014, .020], c: mul(blood.c, .3), at: [m * -.02, .0, .04], rot: [0, 0, m * 1.6], sz: [.16, .22, .16] }]]);
        [[.34, .28], [.80, .24]].forEach(([q, h], j) => { const NX = X + RX * m * q * K + BX * h * K * .5, NZ = Z + RZ * m * q * K + BZ * h * K * .5; s.form('nail', NX, 2, NZ, .92, { mat: 'metal', d: [.20, .17, .16], c: mul(blood.c, .06), dir: [rnd(-.15, .15), 1, rnd(-.15, .15)], wait: .10 + j * .10, life: D - .15 - j * .1, in: 0, out: .4, bye: 'burn', tick: (k, u, dt, t) => { k.y = lerp(2.2, .10, clamp(t / .05) ** 2); } }); s.after(.15 + j * .10, () => { drops(s, NX, .4, NZ, 10, { up: 1.6, v: [1, 4] }); s.quake(.12, NX, NZ); }); }); s.after(.1, () => { s.pool(X, Z, 1.3); }); }
      s.form('halo', x, .7, z, .85, { mat: 'metal', d: [.70, .50, .16], c: mul(candle.c, .25), life: 1.3, in: 0, out: .3, bye: 'burn', tick: (k, u, dt, t) => { k.x = x - BX * (.4 + t * 1.7) + RX * Math.sin(t * 2) * .5; k.z = z - BZ * (.4 + t * 1.7) + RZ * Math.sin(t * 2) * .5; const f = clamp((t - .7) / .45); k.y = .42 * (1 - f) + .06; k.yaw = -CAM + t * .9; k.pitch = 0; k.roll = 0; k.q = along([Math.cos(k.yaw) * (1 - f), f + .02, -Math.sin(k.yaw) * (1 - f)], 0, k.qq ||= new THREE.Quaternion()); } });
      s.bits(T.feather, x, .6, z, 46, { c: [.66, .62, .58], add: 0, lit: 1, v: [2, 8], up: 1.4, s: [.10, .24], g: 2.4, spin: 4, d: 1.8, life: [1, 2.2] }); drops(s, x, .6, z, 50, { flat: true, v: [3, 9], up: 1 }); flesh(s, x, .6, z, 6); s.sigil(x, z, r * .95, { rings: 0, fill: 'cracks', life: 1.7, in: .04, out: .7, spin: 0, c: mul(blood.c, .06), d: [.02, .008, .010], a: .8 }); s.dust(x, .15, z, 16, { flat: true, v: [3, 7] }); s.wave(x, z, 1.1, .35); s.light(x, 1.3, z, 36, r * 1.7, .22);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 11, { dir: [h.dx, .6, h.dz], cone: .5, v: [3, 8] }); },
  },

  // somebody has built the glasses up for him, the way they do at weddings. He takes it from the top
  'Undying': {
    pal: [blood, silver], snd: { cast: [['anvil', .2, 2.6], ['anvil', .16, 3.0, .06]], land: [['water', .8, 1.0], ['bubble', .7, .9, .12], ['bubble', .7, 1.1, .26], ['bubble', .7, 1.3, .40], ['heart', 1.0, .8, .5], ['heart', .9, .9, .8]] },
    land(s, x, z) {
      const c = s.c, K = .60, h = K * .90, ROWS = 4, X0 = x + BX * 1.35 + RX * .5, Z0 = z + BZ * 1.35 + RZ * .5, lvl = (r) => .10 + (ROWS - 1 - r) * .13, D = 1.75, cups = []; for (let r = 0; r < ROWS; r++) { const n = ROWS - r; for (let j = 0; j < n; j++) cups.push([r, (j - (n - 1) / 2) * K * .56, j]); }
      cups.forEach(([r, e, j]) => { const X = X0 + RX * e, Z = Z0 + RZ * e, y = r * h, w = lvl(r); piece(s, K, { life: D, wait: r * .025, in: .08, how: 'pop', out: .35, bye: 'burn' }, (t) => { const f = clamp((t - 1.15) / .4); return { x: X, y, z: Z, yaw: j, pitch: Math.sin(t * 9 + j) * .01, k: 1 - f * .02 }; }, [['goblet', { mat: 'metal', d: SILVER, c: mul(silver.c, .08) }], ['gobletfill', { mat: 'flesh', d: [.40, .010, .016], c: mul(blood.c, .45), at: (t) => [0, .60 + .30 * clamp((t + r * .025 - w) / .12) * (1 - clamp((t - .95) / .35)), 0] }]]); if (r) for (const m of [1, -1]) s.strand('blood', (u) => .030 * (1.1 - u * .4), (u) => [X + RX * m * (.11 + u * .03), y + K * .92 - u * h * .98, Z + RZ * m * (.11 + u * .03) - BZ * .02], { wait: w + .05, life: .75, draw: .09, out: .25, c: mul(blood.c, .6), d: WET }); });
      const top = ROWS * h; s.strand('blood', (u) => .055 * (1 - u * .4), (u) => [X0, top + 1.3 - u * 1.4, Z0], { life: .8, draw: .08, out: .25, c: mul(blood.c, .7), d: WET }); for (let i = 0; i < 4; i++) s.after(.62 + i * .07, () => pour(s, [X0 + RX * (i - 1.5) * .22, .4 + (i % 2) * .5, Z0 + RZ * (i - 1.5) * .22], () => [c.x, 1.15, c.z], { up: .75, run: .16, hold: .35, w: .045, wob: .08 }));
      s.after(.85, () => { s.light(c.x, 1.2, c.z, 26, 4, .5); s.sigil(c.x, c.z, 1.25, { at: c, rings: 1, spokes: 0, fill: 'veins', life: 1.2, in: .3, how: 'grow', out: .6, spin: 0, c: mul(blood.c, .40), d: blood.d }); s.every(.6, .05, () => { const a = rnd(0, TAU); s.one(T.drop, c.x + Math.cos(a) * .5, .2, c.z + Math.sin(a) * .5, { c: mul(blood.c, .5), vy: 2.2, s: .06, life: .5 }); }); }); drops(s, X0, .3, Z0, 14, { v: [1, 3] }); s.pool(X0, Z0, .9);
    },
  },

  // the coat was the last thing that kept it in
  'The Horror': {
    pal: [rust, blood], snd: { cast: [['gib', 1.0, .6], ['bone', 1.0, .5, .08], ['bone', .9, .6, .2], ['roar', 1.0, .7, .1], ['wet', .9, .4, .3]], again: [] },
    bless(s) {
      const c = s.c, st = { hit: 0 }; s.st = st; for (const m of [1, -1]) for (let i = 0; i < 3; i++) { const ph = rnd(0, 6), K = [1.55, 1.35, 1.10][i]; piece(s, K, { life: 0, in: .4, how: 'grow', out: .5, bye: 'burn', wait: .08 + i * .07 }, (t) => { const y = c.yaw, S = Math.sin(y), C = Math.cos(y), sw = st.hit * [.9, .7, .5][i], idle = Math.sin(t * 2.3 + ph) * .10; return { x: c.x - S * .18 + C * m * .10, y: (c.y || 0) + 1.42 - i * .20, z: c.z - C * .18 - S * m * .10, yaw: y + m * (.25 - i * .55 + idle - sw * .5), pitch: 0, roll: m * ([.35, -.05, -.45][i] + idle * .7 - sw * .55) }; }, [['horrorlimb', { mat: 'flesh', d: [.24, .050, .050], c: mul(rust.c, .20), sz: [m, 1, 1] }], ['horrorclaw', { mat: 'bone', d: [.12, .085, .065], c: mul(pale.c, .12), sz: [m, 1, 1] }]]); }
      s.after(.1, () => { drops(s, c.x, 1.3, c.z, 40, { v: [2, 7], up: .8 }); flesh(s, c.x, 1.3, c.z, 4); s.pool(c.x, c.z, 1.6); }); for (let i = 0; i < 9; i++) { const a = rnd(0, TAU), v = rnd(2, 4); s.form('stave', c.x, 1.2, c.z, rnd(.3, .5), { mat: 'paper', d: [.10, .016, .024], c: NONE, v: [Math.cos(a) * v, rnd(1.5, 4), Math.sin(a) * v], g: 7, land: .04, spin: [rnd(-6, 6), rnd(-6, 6), 0], life: 1.3, in: 0, out: .4, bye: 'burn' }); } s.quake(.5); s.wave(c.x, c.z, .8, .3); s.light(c.x, 1.4, c.z, 26, 5, .3, { p: 1 });
      let e = 0; return (dt) => { st.hit *= Math.exp(-dt * 7); if ((e -= dt) < 0) { e = .16; drops(s, c.x + rnd(-.6, .6), rnd(1, 1.9), c.z + rnd(-.6, .6), 1, { v: [.1, .6] }); } };
    },
    pulse(s, r) { const c = s.c; if (s.st) s.st.hit = 1; for (let i = 0; i < 3; i++) s.arc('claw', { x: c.x, y: .7 + i * .35, z: c.z, yaw: c.yaw + i * 2.09, r: r * .95, w: .55, from: -70, to: 70, roll: (i - 1) * .25, life: .30, wait: i * .04, c: mul(rust.c, .8), d: [.16, .010, .012] }); s.chips(c.x, .1, c.z, 10, { flat: true, r: r * .6 }); s.quake(.12); s.say([['slash', .5, .6], ['growl', .4, 1.0]]); },
  },
});

// ================================================================================================ what he is
// he throws no shadow, as is well known. With every cup there is a little more of one on the floor, and it is not a man's
export const signature = voiced({
  pal: [blood, night], snd: { cast: [['growl', .6, .5], ['whisper', .7, .5]], land: [['roar', 1.2, .55], ['silk', 1.0, .4], ['gib', 1.0, .6, .05], ['drum', 1.0, .5, .04]], hit: [['slash', .6, .6], ['squelch', .6, .7]] },
  worn(s) {
    const c = s.c, dirA = CAM + .72; let k0 = 0, l0 = 0; const flat = (k, K, y, t) => { const w = 1 + Math.sin(t * 1.6) * .05; k.x = c.x + Math.sin(dirA) * .05; k.z = c.z + Math.cos(dirA) * .05; k.y = y; k.yaw = dirA + Math.PI; k.pitch = -HALF; k.s = [K * w * (1 + .12 * Math.sin(t * 2.7) * k0), K * (2 - w), 1]; };
    s.form('beastshadow', c.x, .02, c.z, 1, { mat: 'plasma', c: mul(blood.c, .22), d: [.10, .004, .008], life: 0, in: .3, out: .4, tick: (k, u, dt, t) => flat(k, l0 * 1.045, .018, t) }); s.form('beastshadow', c.x, .03, c.z, 1, { mat: 'ink', c: mul(blood.c, .10), d: [.006, .003, .006], life: 0, in: .3, out: .4, tick: (k, u, dt, t) => flat(k, l0, .034, t) });
    const cup = []; let e = 0; return (dt, t, n, need) => { const q = clamp(n / need); k0 += (q - k0) * Math.min(1, dt * 4); l0 += ((q > 0 ? .55 + q * 2.0 : 0) * (c.dead ? 0 : 1) - l0) * Math.min(1, dt * 5); if ((e -= dt) < 0 && q > .2) { e = .7 - q * .5; const a = dirA + rnd(-.5, .5), R = l0 * rnd(.3, .9); s.one(1, c.x + Math.sin(a) * R, .08, c.z + Math.cos(a) * R, { c: [.05, .008, .014], add: 0, a: .35, vy: .5, s: .15, s1: .45, life: .8 }); } };
  },
  mark(s, x, z, r, lead) { const K = 4.2, dirA = CAM + .72; for (const [mat, k1, c, d, o] of [['plasma', 1.03, mul(blood.c, .45), [.14, .005, .010], -.02], ['ink', 1, mul(blood.c, .20), [.006, .003, .006], 0]]) s.form('beastshadow', x, .03, z, K, { mat, c, d, life: lead + .25, in: .05, how: 'fade', out: .2, bye: 'burn', tick: (k, u, dt, t) => { const q = ease(clamp(t / lead)); k.x = x + lerp(0, BX * .7, q); k.z = z + lerp(0, BZ * .7, q); k.y = .04 + o; k.yaw = lerp(dirA + Math.PI, CAM + Math.PI * 2, q); k.pitch = lerp(-HALF, -.10, q); const w = 1 + Math.sin(t * 30) * .03; k.s = [K * k1 * lerp(.6, 1, q) * w, K * k1 * lerp(.6, .92, q), 1]; } }); s.sigil(x, z, r, { rings: 0, fill: 'pit', life: lead + .1, in: lead, how: 'close', out: .1, spin: -.5, c: mul(blood.c, .25), d: [.012, .004, .008] }); mist(s, x, .2, z, 12, { c: [.07, .02, .03], a: [.3, .5], v: [1, 3] }); },
  land(s, x, z, r) {
    for (let i = 0; i < 5; i++) s.arc('claw', { x, y: .5 + i * .32, z, yaw: CAM + Math.PI + i * 1.26, r: r * rnd(.8, 1.05), w: .75, from: -80, to: 80, roll: rnd(-.35, .35), life: .36, wait: i * .03, c: mul(blood.c, .9), d: [.20, .006, .012] }); s.ring(12, (a, i) => { const h = rnd(.9, 2.0); s.strand('blood', (u) => .11 * (1 - u * .8), (u, t) => { const e = ease(clamp(t / .18)), v = u * e; return [x + Math.cos(a) * v * r, Math.max(.05, .3 + Math.sin(v * 2.4) * h - t * t * 3 * u), z + Math.sin(a) * v * r]; }, { life: .7, draw: .03, out: .25, wait: (i % 3) * .03, c: mul(blood.c, .7), d: WET }); });
    for (let i = 0; i < 14; i++) { const a = rnd(0, TAU), v = rnd(3, 7); s.form('stave', x, 1.3, z, rnd(.4, .8), { mat: 'paper', d: i % 2 ? VELVET : BLACK, c: NONE, v: [Math.cos(a) * v, rnd(2, 5), Math.sin(a) * v], g: 8, land: .04, spin: [rnd(-7, 7), rnd(-7, 7), 0], life: 1.5, in: 0, out: .4, bye: 'burn' }); } s.bits(T.bat, x, 1.5, z, 20, { c: [.05, .02, .03], add: 0, lit: 1, v: [4, 10], s: [.14, .28], life: [.5, 1], spin: 4 }); drops(s, x, 1.1, z, 90, { v: [3, 11], up: .9, s: [.05, .15] }); flesh(s, x, 1.1, z, 10, 0, 0, 1.2); s.pool(x, z, r * .9); s.quake(.8, x, z); s.wave(x, z, 1.2, .4); s.light(x, 1.4, z, 46, r * 2.4, .3);
  },
  hit(s, u, h) { drops(s, h.x, h.y, h.z, 12, { dir: [h.dx, .6, h.dz], cone: .5, v: [3, 9] }); },
});

/** The congregation is there before him. They kneel round the place in red wax, eleven of them, burning from the neck, and all the flames lean in to hear; at the word they go out together, and what has kept them upright runs to the middle over the floor and stands up as a crown. */
export const ultimate = voiced({
  pal: [blood, candle], snd: { cast: [['choir', .9, .5], ['choir', .5, .75, .22], ['~hiss', .5, 900, 5200, .34, 1.5, .04], ['~tone', .4, 55, 57, 1.1, 'triangle'], ['whisper', .7, .7, .30], ['whisper', .6, .9, .52]], land: [['~hiss', 1.2, 5200, 160, .26, 1.1], ['water', 1.3, .45, .06], ['wet', 1.2, .45, .10], ['drum', 1.1, .42], ['gong', .8, .40, .04], ['heart', 1.0, .55, .30], ['heart', .8, .55, .85], ['bubble', .8, .5, .45]], hit: [['squelch', .6, .8]] },
  mark(s, x, z, r, lead = .76) {
    const N = 11, C = s.clock(lead, 2.6), WAX = { mat: 'flesh', d: [.36, .016, .026], c: mul(blood.c, .055) }, L = s.kneel = []; s.sigil(x, z, r, { rings: 0, fill: 'veins', life: lead + 1.9, in: lead * .9, how: 'close', out: .6, spin: 0, c: mul(blood.c, .30), d: [.05, .004, .008] });
    s.ring(N, (a, i) => { const R = r * (.84 + .06 * (i % 2)), S = Math.sin(a), Q = Math.cos(a), X = x + S * R, Z = z + Q * R, K = 2.25 + (i * 7 % 5) * .08, w = (i * 4 % 11) * .014, ph = rnd(0, 6), yaw = a + Math.PI + rnd(-.12, .12), pose = (t) => ({ x: X, y: lerp(-K * .9, 0, ease(clamp(t / .20))), z: Z, yaw, pitch: .10 * ease(clamp(C.t / lead)) }), gone = () => C.t >= lead + .13; L.push([X, Z, S, Q, K, yaw]);
      piece(s, K, { life: 6, wait: w, in: 0, out: .02 }, pose, [['waxkneeler', { ...WAX, sz: () => { const e = clamp((C.t - lead) / .17) ** 1.4; return [1 + e * .20, 1 - e * .62, 1 + e * .20]; } }], ['wickflame', { mat: 'plasma', c: mul(candle.c, 1.5), d: candle.d, at: [0, .79, .03], rot: () => { const e = clamp((C.t - .16) / (lead - .16)); return [Math.sin(C.t * 17 + ph) * .10 + e * e * 1.32, 0, Math.sin(C.t * 13 + ph) * .10 * (1 - e)]; }, sz: () => { const e = clamp((C.t - .16) / (lead - .16)), on = C.t < lead ? clamp((C.t - .06) / .10) : 0; return [on * (1.15 - e * .25), on * (1 + e * e * 1.0 + Math.sin(C.t * 41 + ph) * .10) + .001, on * (1.15 - e * .25)]; } }]], gone);
      s.after(w + .03, () => { s.dust(X, .1, Z, 2, { flat: true }); s.gush(X, .3, Z, 4, { v: [1, 3] }); }); });
    for (let i = 0; i < 3; i++) { const a = CAM + Math.PI + (i - 1) * 2.1, l = s.lamp(x + Math.sin(a) * r * .72, 2.0, z + Math.cos(a) * r * .72, 0, r * .95, lead + .1, { p: 1 }); s.during(lead, (dt, t) => { const e = clamp(t / lead); l.p = 15 * clamp(t / .2) * (1 + .2 * Math.sin(t * 31 + i * 2)); l.x = x + Math.sin(a) * r * lerp(.72, .45, e * e); l.z = z + Math.cos(a) * r * lerp(.72, .45, e * e); }, () => { l.p = 0; }); }
  },
  land(s, x, z, r) {
    const L = s.kneel || []; L.forEach(([X, Z, S, Q, K, yaw], i) => {
      s.form('waxslump', X, 0, Z, 1, { mat: 'paper', d: [.155, .008, .012], c: NONE, yaw, life: rnd(2.5, 3.0), in: 0, out: .7, bye: 'burn', tick: (k, u, dt, t) => { const e = ease(clamp(t / .26)); k.s = [K * .85 * e, K * (.2 + .8 * e), K * .85 * e]; } });
      // each runs in along the floor by its own way
      const b = (i % 2 ? 1 : -1) * rnd(.5, 1.1); s.strand('blood', (u) => .17 * (.7 + .3 * Math.sin(u * 11 + i)) * (1.15 - u * .3), (u, t) => { const e = clamp((t - .62) / .5), v = lerp(e, 1, u), q = 1 - v, w = Math.sin(v * Math.PI) * b; return [x + S * r * .80 * q + Q * w, .10 + .08 * Math.sin(v * 9 + i), z + Q * r * .80 * q - S * w]; }, { life: 1.2, draw: .26, out: .25, c: mul(blood.c, .32), d: WET }); s.after(.05, () => s.pool(X - S * .6, Z - Q * .6, 1.4)); if (i % 2) s.after(.06, () => s.dust(X, 1.5, Z, 3, { c: [.10, .09, .10], a: [.25, .5], v: [.1, .4], up: 2, s: [.12, .2], s1: [.5, .9], life: [1, 1.8] })); });
    s.quake(.7, x, z); s.wave(x, z, 1.1, r * .45, .5); s.sigil(x, z, r * .98, { rings: 0, fill: 'pool', life: 2.4, in: .5, how: 'close', out: .9, spin: 0, c: mul(blood.c, .06), d: [.085, .003, .007], a: .95 });
    // where they meet it stands up: eleven points and a drop on each
    s.after(.20, () => { const P1 = 11, up = (t) => ease(clamp(t / .20)) * (1 - clamp((t - .62) / .42) ** 2); s.quake(.6, x, z); s.wave(x, z, 1.7, .6, .6); s.light(x, 1.6, z, 26, r * 1.6, .35); for (let i = 0; i < P1; i++) { const a = i / P1 * TAU + .2, H = i % 2 ? 2.6 : 3.7; const at = (v, t) => { const g = up(t), R = .95 + v * v * 1.15 + Math.sin(t * 9 + i) * .04; return [x + Math.sin(a) * R, .05 + H * g * Math.sin(v * HALF) , z + Math.cos(a) * R]; }; s.strand('blood', (u) => .34 * (1 - u) ** .8 + .035, (u, t) => at(u, t), { life: 1.02, draw: .10, out: .06, c: mul(blood.c, .35), d: WET }); s.form('orb', x, -9, z, .2, { mat: 'flesh', d: [.36, .008, .014], c: mul(blood.c, .10), life: 1.0, in: .1, out: .05, tick: (k, u, dt, t) => { const p = at(1, t); k.x = p[0]; k.y = p[1] + .10; k.z = p[2]; k.s = (i % 2 ? .13 : .19) * up(t) + .001; } }); }
      drops(s, x, .6, z, 60, { up: 2.2, v: [3, 9], s: [.05, .15] }); flesh(s, x, 1, z, 8); }); s.after(.98, () => { drops(s, x, .4, z, 46, { flat: true, v: [4, 10] }); s.quake(.3, x, z); for (let i = 0; i < 8; i++) { const [X, Z] = s.spot(x, z, r * .75); s.pool(X, Z, rnd(1.0, 1.9)); } }); for (let i = 0; i < 7; i++) { const [X, Z] = s.spot(x, z, r * .8); s.after(rnd(0, .3), () => s.pool(X, Z, rnd(.8, 1.6))); }
  },
  hit(s, u, h) { const c = s.c; pour(s, [h.x, h.y, h.z], () => [c.x, 1.2, c.z], { up: 1.2, run: .24, hold: .25, w: .040, wob: .10 }); drops(s, h.x, h.y, h.z, 10, { up: 1.5, v: [2, 6] }); },
});
