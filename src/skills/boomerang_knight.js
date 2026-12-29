// The Boomerang Knight's book. The falconer: everything leaves the hand and everything comes back, most of it sharper. Turning steel with jade let into it, falcons made and living,
// sashes in the wind, coins with an edge filed on them, and whatever the dust devils have picked up on the way here. See kit.js for the words.
import { spare } from './discharge.js';
import * as THREE from 'three';
import { P, T, K, TAU, rnd, pick, mul, lerp, ease, clamp } from './kit.js';
import { voiced } from './noise.js';

export const models = [];
const jade = P('#4fe0a8', 1.2, '#04241a'), mint = P('#d2fff0', 1.0, '#16302a'), steel = P('#cfe0e4', 1.0, '#1e2628'), dusk = P('#ff8a6a', 1.4, '#3a0c24'), rose = P('#c884ff', 1.2, '#1c0a3a'), teal = P('#8ff4ff', 1.5, '#06303a'), copper = P('#e0a070', .9, '#30160a'), dust = P('#c8b088', .7, '#2a2014'), blood = P('#ff3a3a', 1.2, '#30060a'), sea = P('#9fd8e6', 1.0, '#0a2430'), hail = P('#d6f2ff', 1.1, '#14303e'), slate = P('#9fb4bc', .7, '#12181c');
const HALF = Math.PI / 2, CAM = Math.PI / 4, RX = Math.cos(CAM), RZ = -Math.sin(CAM), BX = -Math.sin(CAM), BZ = -Math.cos(CAM), NONE = [0, 0, 0];
const STEEL = [.30, .33, .37], BRIGHT = [.48, .52, .57], DARK = [.085, .098, .112], JADE = [.030, .165, .108], JADELT = [.10, .34, .235], LEATHER = [.105, .058, .032], WOOD = [.15, .098, .058], CREAM = [.45, .42, .33], CLOTH = [.075, .27, .20], FEATHER = [.115, .130, .155], BAR = [.44, .38, .29], BRASS = [.30, .205, .085], COPPER = [.30, .135, .066], VERDI = [.10, .25, .195], STONE = [.185, .20, .19], WET = [.32, .008, .014], GRASS = [.15, .19, .085], HORN = [.36, .27, .10];
const fwd = (s, y = s.c.yaw) => [Math.sin(y), Math.cos(y)], E1 = new THREE.Euler(), QG = new THREE.Quaternion(), QP = new THREE.Quaternion(), VP = new THREE.Vector3(), Y1 = new THREE.Vector3(0, 1, 0), VD = new THREE.Vector3();
/** Lying on the air with its head (+Y) the way it goes: yaw, how far its left side is lifted, how far its nose is down. */
const skim = (yaw, bank = 0, nose = 0, q = new THREE.Quaternion()) => q.setFromEuler(E1.set(HALF + nose, yaw, 0, 'YXZ')).multiply(QP.setFromAxisAngle(Y1, bank));
const along = (dir, roll = 0, q = new THREE.Quaternion()) => q.setFromUnitVectors(Y1, VD.set(...dir).normalize()).multiply(QP.setFromAxisAngle(Y1, roll));
/** Several solids that are one thing. pose (or pose(t)) -> {x y z yaw pitch roll q k}; a part is [shape, dress], and in the dress: at [right, up, ahead] and rot [x y z], sz a size of its own, all three also as functions of t. gone() lets go of it early. */
const piece = (s, size, base, pose, parts, gone) => parts.map(([shape, { at, rot, sz, ...o }]) => { const mine = new THREE.Quaternion(); return s.form(shape, 0, -9, 0, size, { ...base, ...o, tick: (k, u, dt, t) => { if (gone?.()) { if (!k.left) { k.left = 1; s.G.fx.f.remove(k, .10); } return; } const p = typeof pose === 'function' ? pose(t) : pose, Z = size * (p.k ?? 1), a = typeof at === 'function' ? at(t) : at, r = typeof rot === 'function' ? rot(t) : rot, z = typeof sz === 'function' ? sz(t) : sz; if (p.q) QG.copy(p.q); else QG.setFromEuler(E1.set(p.pitch || 0, p.yaw || 0, p.roll || 0, 'YXZ')); k.x = p.x; k.y = p.y; k.z = p.z; if (a) { VP.set(a[0], a[1], a[2]).multiplyScalar(Z).applyQuaternion(QG); k.x += VP.x; k.y += VP.y; k.z += VP.z; } mine.copy(QG); if (r) mine.multiply(QP.setFromEuler(E1.set(r[0], r[1], r[2], 'ZXY'))); k.q = mine; k.s = z ? z.map((v) => v * Z) : Z; } }); });
const drops = (s, x, y, z, n, o = {}) => s.gush(x, y, z, n, o);
const flesh = (s, x, y, z, n, dx = 0, dz = 0, k = 1) => s.G.gibs?.meat?.(x, y, z, n, dx, dz, k);
/** Sparks where steel has met something. */
const sparks = (s, x, y, z, n, o = {}) => s.bits(T.splinter, x, y, z, n, { c: [.80, .95, .86], add: .8, up: 1, v: [2, 7], s: [.02, .06], g: 13, land: 2, spin: 9, life: [.2, .55], ...o });
/** Dust off this floor, going somewhere. */
const blown = (s, x, y, z, n, o = {}) => s.dust(x, y, z, n, { c: [.17, .15, .115], a: [.2, .42], v: [.8, 3], s: [.2, .4], s1: [.6, 1.0], life: [.5, 1.1], ...o });
/** A thread of wind: thin, pale, there and gone. */
const breath = (s, f, w = .03, o = {}) => s.strand('light', (u) => w * Math.sin(u * Math.PI) ** .7 + .001, f, { life: .4, draw: .16, out: .2, c: mul(mint.c, .5), d: mint.d, ...o });
/** A missile of several parts lying flat and turning: rate turns, lean how far from level. Gives back a function: how far it has turned. */
const thrown = (s, q, size, parts, { rate = 16, lean = .22, up = 0, ...o } = {}) => { let a = 0; piece(s, size, { life: 0, in: .03, how: 'grow', out: .08, ...o }, (t) => { a = t * rate; return { x: q.x, y: q.y + up, z: q.z, yaw: a, pitch: -HALF + lean }; }, parts, () => q.gone); return () => a; };
/** The line the tip of a turning thing has left in the air: R out from its middle, `ago` seconds of it. */
const tipline = (s, q, spin, R, rate, mat, w, { ago = .16, off = 0, life = 3, ...o } = {}) => { const H = []; let t0 = -1; return s.strand(mat, (u) => (q.gone ? .0001 : w * (1 - u) + .001), (u, t) => { if (t !== t0) { t0 = t; H.unshift([t, q.x, q.y, q.z]); while (H.length > 40) H.pop(); } const T0 = t - u * ago; let i = 0; while (i < H.length - 1 && H[i][0] > T0) i++; const n = H[Math.max(0, i - 1)], o = H[i], f = clamp((n[0] - T0) / Math.max(.0001, n[0] - o[0])), h = [lerp(n[0], o[0], f), lerp(n[1], o[1], f), lerp(n[2], o[2], f), lerp(n[3], o[3], f)], a = spin() - (t - h[0]) * rate + off; return [h[1] + Math.cos(a) * R, h[2] + Math.sin(a) * .06, h[3] - Math.sin(a) * R]; }, { life, draw: 0, out: .1, ...o }); };
/** A thin line that follows a point: at(t) is where it is. */
const tipless = (s, at, w, c) => s.strand('light', (u) => w * (1 - u) + .001, (u, t) => at(Math.max(0, t - u * .10)), { life: 0, draw: .1, out: .1, c });

export default voiced({
  // ================================================================================================ Throwing
  // the one he learned on. It was his mother's; the jade in the elbow is where her thumb went
  'Curved Boomerang': {
    pal: [mint, jade], trail: false, fast: 16, snd: { cast: [['throw', .8, 1.2], ['~hiss', .3, 700, 1300, .5, 5]], hit: [['slash', .4, 1.5], ['wood', .25, 1.7]] },
    shot(s, q) {

      // Alternating wind hooks hug the spinning edge on both legs of the throw.
      if (spare(s, 2)) for (const side of [-1, 1]) {
        s.strand('light', u => .127 * (1 - u), (u, t) => {
          const a = t * 23 - u * 2.26, d = side * (.64 + .22 * u);
          return [q.x + d * Math.cos(a), q.y + .18 * Math.sin(a) * side, q.z + d * Math.sin(a)];
        }, { c: side > 0 ? mint.c : jade.c, draw: .073, life: 0, out: .15, feed: [], src: q, max: 6 });
      }
      const a = thrown(s, q, 1.22, [['elbowrang', { mat: 'metal', d: STEEL, c: mul(steel.c, .20) }], ['elbowjade', { mat: 'metal', d: JADE, c: mul(jade.c, .40) }]], { rate: 19, lean: .30 }); tipline(s, q, a, .60, 19, 'light', .062, { ago: .15, off: -.45, c: mul(mint.c, .55) }); tipline(s, q, a, .60, 19, 'light', .030, { ago: .10, off: Math.PI + .45, c: mul(jade.c, .45) }); },
    caught(s, q) { const h = s.hand(), a0 = Math.atan2(q.vx, q.vz); s.say([['hit', .3, 1.9], ['wood', .3, 1.3]]); for (let i = 0; i < 3; i++) { const o = i * 2.1; breath(s, (u, t) => { const a = a0 + o + u * 2.4 + t * 5, r = .22 + t * .8; return [h.x + Math.cos(a) * r, h.y + (i - 1) * .10, h.z + Math.sin(a) * r]; }, .035, { life: .28, draw: .06, out: .16 }); } },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .3, h.dz], cone: .35, v: [3, 7], s: [.02, .07] }); },
  },

  // two of them, sewn to the two ends of one sash. What walks between them learns what the sash is for
  'Twin Boomerangs': {
    pal: [jade, steel], trail: false, fast: 15, snd: { cast: [['throw', .6, 1.5], ['throw', .6, 1.3, .05], ['silk', .7, 1.1, .08]], hit: [['slash', .4, 1.9], ['silk', .3, 1.7]] },
    shot(s, q) {
      const L = s.two ||= [], n = L.push(q), sgn = n % 2 ? 1 : -1, a = thrown(s, q, .88, [['hookrang', { mat: 'metal', d: n % 2 ? BRIGHT : [.20, .225, .25], c: mul(steel.c, .22), sz: [sgn, 1, 1] }]], { rate: 15 * sgn, lean: .24 }); void a;
      if (n % 2 === 0) return; const p = q, end = (b, o) => (!b || b.gone ? o : [b.x, b.y, b.z]), h0 = s.hand(); let A = [p.x, p.y, p.z], B = [h0.x || p.x, h0.y || p.y, h0.z || p.z];
      for (const e of [1, -1]) s.strand('silk', (u) => (p.gone && (!L[n] || L[n].gone) ? .0001 : e > 0 ? .115 : .040), (u, t) => { const o = L[n] || p; A = end(p, A); B = end(L[n], B); const l = Math.hypot(A[0] - B[0], A[2] - B[2]), v = Math.sin(u * Math.PI), bx = -((p.vx || 0) + (o.vx || 0)) * .035, bz = -((p.vz || 0) + (o.vz || 0)) * .035, w = Math.sin(u * 11 - t * 16) * .10 * v; return [lerp(A[0], B[0], u) + bx * v, lerp(A[1], B[1], u) + w + (e > 0 ? 0 : .075) - v * Math.min(.3, l * .06), lerp(A[2], B[2], u) + bz * v]; }, { life: 3, draw: 0, out: .1, c: e > 0 ? mul(jade.c, .14) : mul(mint.c, .2), d: e > 0 ? CLOTH : CREAM });
    },
    caught(s, q) { const h = s.hand(q.i ? 'L' : 'R'); s.say([['silk', .4, 1.5], ['hit', .2, 2.2]]); s.bits(T.splinter, h.x, h.y, h.z, 4, { c: CLOTH, add: 0, lit: 1, v: [.6, 2], s: [.04, .08], g: 2, life: [.4, .8] }); },
    hit(s, u, h) { drops(s, h.x, h.y - .1, h.z, 8, { dir: [h.dz, .2, -h.dx], cone: .3, v: [3, 8], s: [.02, .07] }); },
  },

  // a ring with the names of the last fourteen it has been through. It says one every time it is struck
  'Chakram': {
    pal: [mint, steel], trail: false, fast: 18, snd: { cast: [['~tone', .22, 1480, 1500, .35, 'sine'], ['~hiss', .4, 3000, 5200, .2, 5]], hit: [['slash', .35, 2.4]] },
    shot(s, q) { q.no = 0; const a = thrown(s, q, .94, [['chakring', { mat: 'metal', d: BRIGHT, c: mul(steel.c, .22) }], ['chakrunes', { mat: 'ember', c: mul(jade.c, .95), d: jade.d }]], { rate: 27, lean: .34 }); for (let j = 0; j < 2; j++) tipline(s, q, a, .47, 6, 'light', .026, { ago: .13, off: j * Math.PI, c: mul(mint.c, .8) }); },
    turn(s, q) { q.no++; const X = q.x, Y = q.y, Z = q.z, f = 1320 * [1, 1.125, 1.25, 1.5, 1.6875, 1.875, 2][Math.min(6, q.no)]; s.say([['~tone', .26, f, f * .997, .5, 'sine'], ['~tone', .08, f * 2.7, f * 2.69, .25, 'sine'], ['anvil', .16, 2.4]], X, Z); sparks(s, X, Y, Z, 6); s.form('chakring', X, Y, Z, .94, { mat: 'ghost', c: mul(mint.c, .22), d: mint.d, yaw: CAM, pitch: -.7, life: .30, in: 0, out: .28, to: 1.5 }); },
    caught(s) { const h = s.hand(); s.say([['~tone', .18, 1320, 900, .16, 'sine'], ['hit', .2, 2.4]]); sparks(s, h.x, h.y, h.z, 3, { v: [1, 3] }); },
    hit(s, u, h) { drops(s, h.x, h.y + .15, h.z, 6, { dir: [h.dz, .15, -h.dx], cone: .12, v: [4, 9], s: [.02, .05] }); },
  },

  // four stone of iron with a bend in it. It does not fly, it is only late in falling
  'Heavy Rang': {
    pal: [slate, copper], trail: false, fast: 11, snd: { cast: [['whoosh', 1.0, .42], ['iron', .5, .6], ['~hiss', .6, 130, 330, .9, 1.4]], hit: [['slam', .6, .8], ['iron', .4, .7]] },
    shot(s, q) {
      const a = thrown(s, q, 1.55, [['anvilrang', { mat: 'metal', d: [.135, .145, .16], c: mul(steel.c, .16) }], ['anvilbands', { mat: 'metal', d: COPPER, c: mul(copper.c, .22) }]], { rate: 9.5, lean: .30, up: -.15 }); tipline(s, q, a, 1.05, 9.5, 'smoke', .20, { ago: .30, off: -.40, c: mul(slate.c, .30), d: [.03, .034, .04] });
      let e = 0, n = 0; q.tick = (dt) => { if ((e -= dt) < 0) { e = .115; n++; const X = q.x + rnd(-.3, .3), Z = q.z + rnd(-.3, .3); s.sigil(X, Z, rnd(.6, .9), { rings: 0, band: 'none', st: 0, fill: 'cracks', life: 1.5, in: .04, out: .7, spin: 0, yaw: rnd(0, 6), c: [.05, .045, .04], d: [.02, .018, .016] }); s.chips(X, .06, Z, 5); blown(s, X, .1, Z, 2, { flat: true }); if (n % 2) s.say([['~hiss', .4, 150, 420, .16, 1.6]], X, Z); s.quake(.06, X, Z); } };
    },
    caught(s) { const c = s.c, h = s.hand(), [dx, dz] = fwd(s); s.say([['iron', .7, .8], ['slam', .5, 1.2]]); s.quake(.22); sparks(s, h.x, h.y, h.z, 9); for (const e of [1, -1]) blown(s, c.x + dz * e * .25, .08, c.z - dx * e * .25, 5, { dir: [-dx, .1, -dz], cone: .3, v: [2, 5] }); s.chips(c.x, .08, c.z, 6, { dir: [-dx, .5, -dz], cone: .5 }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 14, { dir: [h.dx, .5, h.dz], cone: .6, v: [3, 9], s: [.04, .12] }); if (Math.random() < .3) flesh(s, h.x, h.y, h.z, 1, h.dx, h.dz, .8); s.wave(h.x, h.z, .35, .2, .22); },
  },

  // it wears a hood until it is thrown. Over whoever he means there hangs a lure, two wings and a weight, going round
  'Seeking Rang': {
    pal: [mint, copper], trail: false, fast: 14.5, snd: { cast: [['bell', .25, 3.0], ['bell', .2, 3.4, .07], ['shriek', .28, 2.3, .10], ['throw', .5, 1.0]], hit: [['slash', .5, 1.2], ['squelch', .3, 1.6]] },
    shot(s, q) {
      let y0 = Math.atan2(q.vx, q.vz), b = 0; const Q = new THREE.Quaternion(); piece(s, 1.12, { life: 0, in: .05, how: 'grow', out: .1 }, (t) => { const y = Math.atan2(q.vx, q.vz), d = Math.atan2(Math.sin(y - y0), Math.cos(y - y0)); y0 = y; b += (clamp(d * 9, -1.1, 1.1) - b) * .22; return { x: q.x, y: q.y + .1 + Math.sin(t * 8) * .05, z: q.z, q: skim(y, b + Math.sin(t * 21) * .13, -.12, Q) }; }, [['kestrang', { mat: 'metal', d: [.235, .26, .295], c: mul(steel.c, .26) }], ['kesthood', { mat: 'paper', d: [.27, .035, .028], c: NONE }]], () => q.gone); s.tail(q, 'light', .040, { n: 8, c: mul(mint.c, .5) });
      if (q.target) { let L = q.target, k = 1; const pose = (t) => { if (q.target && !q.target.dead) L = q.target; if (q.back || L.dead) k = Math.max(.001, k - .07); const a = t * 9; return { x: L.x + Math.cos(a) * .26, y: 2.35 * (L.scale || 1) + .15, z: L.z + Math.sin(a) * .26, yaw: -a, pitch: -.5, roll: .5, k }; }; piece(s, .62, { life: 1.9, in: .10, how: 'pop', out: .2, bye: 'burn' }, pose, [['falconlure', { mat: 'paper', d: BAR, c: NONE }]]); s.strand('vine', .016, (u, t) => { const p = pose(t); return [lerp(p.x, L.x, u), p.y + u * 1.1 + .06 * k, lerp(p.z, L.z, u)]; }, { life: 1.7, draw: .1, out: .3, c: mul(copper.c, .12), d: LEATHER }); }
    },
    caught(s) { const h = s.hand(); s.say([['bell', .2, 3.2], ['hit', .2, 1.7]]); s.bits(T.feather, h.x, h.y + .2, h.z, 5, { c: [.30, .26, .20], add: 0, lit: 1, v: [.6, 2], s: [.08, .15], g: 1.2, spin: 4, life: [.8, 1.5] }); },
    hit(s, u, h) { drops(s, h.x, h.y + .2, h.z, 11, { dir: [h.dx, .7, h.dz], cone: .4, v: [3, 8] }); s.bits(T.feather, h.x, h.y + .3, h.z, 3, { c: [.30, .26, .20], add: 0, lit: 1, v: [1, 3], s: [.08, .14], g: 1.4, spin: 5, life: [.8, 1.4] }); },
  },

  // he has filed an edge on a ducat. Nobody has ever been able to refuse it
  'Ricochet Rang': {
    pal: [copper, mint], trail: false, fast: 17, snd: { cast: [['coin', .9, .8], ['~tone', .20, 2100, 2600, .30, 'triangle', .02]], hit: [['slash', .3, 2.0], ['coin', .3, .6]] },
    shot(s, q) { q.no = 0; piece(s, .92, { life: 0, in: .03, out: .06 }, (t) => ({ x: q.x, y: q.y, z: q.z, yaw: t * 21, pitch: -.42 }), [['edgecoin', { mat: 'paper', d: [.36, .225, .085], c: NONE }], ['coinfalcon', { mat: 'paper', d: [.080, .052, .026], c: NONE }]], () => q.gone); s.tail(q, 'light', .050, { n: 7, c: mul(copper.c, .7), d: copper.d }); },
    turn(s, q) { q.no++; const X = q.x, Y = q.y, Z = q.z; s.say([['coin', .8, 1 + q.no * .14], ['ricochet', .35, 1.9]], X, Z); sparks(s, X, Y, Z, 9, { c: [1, .8, .45], v: [3, 9] }); for (let i = 0; i < 3; i++) { const a = rnd(0, TAU), v = rnd(1, 2.4); s.form('clippedcoin', X, Y, Z, rnd(.15, .24), { mat: 'metal', d: i ? BRASS : COPPER, c: mul(copper.c, .2), v: [Math.cos(a) * v, rnd(2, 4), Math.sin(a) * v], g: 11, land: .03, spin: [rnd(-12, 12), 9, rnd(-12, 12)], life: 1.2, in: 0, out: .3, bye: 'burn' }); } },
    caught(s) { const h = s.hand(), X = h.x, Y = h.y, Z = h.z; s.say([['coin', .7, 1.3], ['coin', .4, 1.7, .42]]); piece(s, .46, { life: .55, in: 0, out: .1 }, (t) => ({ x: X, y: Y + .1 + t * 5.4 - t * t * 11, z: Z, yaw: CAM, pitch: t * 26 }), [['edgecoin', { mat: 'paper', d: [.36, .225, .085], c: NONE }], ['coinfalcon', { mat: 'paper', d: [.080, .052, .026], c: NONE }]]); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [-h.dz, .4, h.dx], cone: .2, v: [4, 9], s: [.02, .06] }); },
  },

  // it goes in as far as the axle and then it goes to them. The floor is slower than they are, but not by much
  'Buzzsaw': {
    pal: [copper, steel], trail: false, pace: .075, snd: { cast: [['saw', .9, .8], ['~tone', .22, 180, 520, .3, 'sawtooth']], land: [['saw', .9, 1.2, .2], ['~hiss', .7, 1800, 2600, .8, 2, .1]], hit: [['saw', .4, 1.6], ['squelch', .6, .9]] },
    step(s, x, z, w, i, a) {
      const sx = Math.sin(a), sz = Math.cos(a), M = s.saw; s.to = [x, z]; s.last = s.G.t;
      if (!M) { s.saw = 1; let X = x - sx * .8, Z = z - sz * .8, down = 0, sp = 0; piece(s, 2.05, { life: 2.6, in: .05, how: 'pop', out: .2 }, (t) => { const d = Math.hypot(s.to[0] - X, s.to[1] - Z), q = Math.min(1, .30); X += (s.to[0] - X) * q; Z += (s.to[1] - Z) * q; if (s.G.t - s.last > .16) down = Math.min(1, down + .05); sp += .55 * (1 - down * .8); void d; return { x: X, y: .30 - down * down * 1.5, z: Z, yaw: a + HALF + Math.sin(t * 13) * .05, roll: -sp }; }, [['ripdisc', { mat: 'metal', d: BRIGHT, c: mul(steel.c, .22) }], ['riphub', { mat: 'metal', d: COPPER, c: mul(copper.c, .22) }]]); }
      s.form('cube', x - sx * .5, .012, z - sz * .5, [.13, .02, 1.16], { mat: 'void', d: [.010, .009, .008], c: mul(copper.c, .16), yaw: a, life: 1.9, wait: .03, in: .04, out: .6, bye: 'burn' });
      for (const e of [1, -1]) { const q = rnd(.10, .16); s.form('slab', x - sx * .5 + sz * e * .17, .03, z - sz * .5 - sx * e * .17, [q, q * 1.2, .36 + rnd(0, .2)], { mat: 'stone', d: [.20, .19, .175], c: NONE, yaw: a + rnd(-.3, .3), roll: e * -.7, life: 1.8, wait: .03, in: .05, how: 'pop', out: .4, bye: 'burn' }); }
      s.bits(T.splinter, x - sx * .2, .25, z - sz * .2, 11, { dir: [-sx, 1.25, -sz], cone: .22, c: [1.6, .8, .3], add: 1, v: [6, 12], s: [.02, .055], g: 15, land: 2, spin: 6, life: [.35, .8] }); s.chips(x, .15, z, 4, { dir: [-sx, 1.4, -sz], cone: .3, v: [4, 8] }); if (i % 3 === 0) { blown(s, x, .15, z, 3, { dir: [-sx, .7, -sz], cone: .4, v: [2, 5] }); s.light(x, .5, z, 8, 2.6, .1); }
    },
    hit(s, u, h) { drops(s, h.x, .6, h.z, 22, { dir: [-h.dx, 1.6, -h.dz], cone: .28, v: [5, 12], s: [.03, .09] }); flesh(s, h.x, .7, h.z, 1, -h.dx, -h.dz, .7); s.pool(h.x, h.z, .7); },
  },

  // she comes down out of the dark to his shoulder. Every so often she goes to see to something, and is back before one has looked
  'Catch & Release': {
    pal: [jade, copper], snd: { cast: [['shriek', .30, 1.9], ['silk', .5, 1.6, .25], ['bell', .22, 2.7, .42], ['bell', .18, 3.3, .50]] },
    bless(s) {
      const c = s.c, V = new THREE.Vector3(), Q = new THREE.Quaternion(), CY = 4.6, near = () => ((Math.cos(c.yaw) - Math.sin(c.yaw)) >= 0 ? 1 : -1); let side = near(); const away = (t) => (t < .62 ? 1 - t / .62 : (t % CY) > 3.3 ? Math.sin(((t % CY) - 3.3) / (CY - 3.3) * Math.PI) : 0), perch = () => { c.body.at('chest', V); const l = [Math.cos(c.yaw) * side, -Math.sin(c.yaw) * side]; return [V.x + l[0] * .27 - Math.sin(c.yaw) * .04, V.y + .20, V.z + l[1] * .27 - Math.cos(c.yaw) * .04]; };
      const sits = (t) => away(t) <= .001, sit = (t) => { const p = perch(); return { x: p[0], y: p[1], z: p[2], yaw: c.yaw + .15, roll: Math.sin(t * 2.1) * .05, pitch: .05, k: sits(t) ? 1 : .001 }; }, turn = (t) => { const q = t * .7; return Math.sin(Math.round(Math.sin(q) * 2)) * .8; };
      piece(s, .46, { life: 0, in: 0, out: .2 }, sit, [['kestsit', { mat: 'paper', d: [.20, .205, .225], c: NONE }], ['kestcap', { mat: 'paper', d: [.32, .030, .026], c: NONE, rot: (t) => [0, turn(t), 0] }], ['kestjess', { mat: 'metal', d: BRASS, c: mul(copper.c, .15) }]]);
      let lx = c.x, lz = c.z; const fly = (t) => { const w = away(t), p = perch(), f = t < .62 ? 0 : ((t % CY) - 3.3) / (CY - 3.3), a = CAM + 2.4 + (t < .62 ? t * 2 : f * TAU * 1.15), R = 1.75 * w, x = p[0] + Math.cos(a) * R, y = p[1] + (t < .62 ? w * 2.6 : -w * .15), z = p[2] + Math.sin(a) * R, vx = x - lx, vz = z - lz, yaw = Math.hypot(vx, vz) > .002 ? Math.atan2(vx, vz) : c.yaw; lx = x; lz = z; return { x, y, z, q: QG.setFromEuler(E1.set(t < .62 ? .5 : 0, yaw, -.45 * w, 'YXZ')).clone(), k: w > .001 ? 1 : .001 }; };
      const flap = (t) => Math.sin(t * 24) * .55 + .1; piece(s, .86, { life: 0, in: 0, out: .2 }, fly, [['glidebody', { mat: 'paper', d: [.20, .205, .225], c: NONE }], ['glidemarks', { mat: 'paper', d: BAR, c: NONE }], ['glidewing', { mat: 'paper', d: FEATHER, c: NONE, at: [.07, .03, .04], rot: (t) => [0, 0, flap(t)] }], ['glidewing', { mat: 'paper', d: FEATHER, c: NONE, at: [-.07, .03, .04], sz: [-1, 1, 1], rot: (t) => [0, 0, -flap(t)] }]]); void Q;
      let was = 1; return (dt, t) => { const w = away(t) > .001 ? 1 : 0; if (w !== was) { if (w || t < 1) side = near(); const p = perch(); if (!w) { s.bits(T.feather, p[0], p[1] + .1, p[2], 4, { c: [.22, .23, .24], add: 0, lit: 1, v: [.4, 1.4], s: [.06, .11], g: 1, spin: 4, life: [.7, 1.3] }); s.say([['bell', .14, 3.1]]); if (t > 1) drops(s, p[0], p[1], p[2], 3, { v: [.4, 1.2], s: [.02, .05] }); } else s.say([['silk', .25, 2.1]]); was = w; } };
    },
    fade(s) { const c = s.c; s.say([['shriek', .16, 2.3]]); s.bits(T.feather, c.x, 1.9, c.z, 6, { c: [.22, .23, .24], add: 0, lit: 1, v: [.6, 2], up: 1, s: [.08, .14], g: 1, spin: 4, life: [.8, 1.6] }); },
  },

  // the last light of the day, cut off along the edge of the world. It goes out low, and the evening comes back with it
  'Horizon Rang': {
    pal: [dusk, rose], trail: false, fast: 11.5, snd: { cast: [['choir', .5, .7], ['~hiss', .7, 260, 900, 1.2, 1.2], ['~tone', .25, 110, 165, 1.1, 'triangle']], hit: [['arcane_boom', .35, 1.2], ['slash', .6, .7]] },
    shot(s, q) {
      const K = 4.3, w = 6.2, a = thrown(s, q, K, [['duskblade', { mat: 'metal', d: [.050, .036, .070], c: mul(rose.c, .40) }], ['duskline', { mat: 'ember', c: mul(dusk.c, 1.25), d: dusk.d }]], { rate: w, lean: .10, up: -.45 }); for (let j = 0; j < 2; j++) tipline(s, q, a, K * .50, w, j ? 'light' : 'smoke', j ? .045 : .16, { ago: .42, off: j ? Math.PI + .15 : -.15, c: j ? mul(dusk.c, .9) : mul(rose.c, .40), d: rose.d });
      const l = s.lamp(q.x, .8, q.z, 15, 5.5, 3); let e = 0; q.tick = (dt) => { l.x = q.x; l.z = q.z; if ((e -= dt) < 0) { e = .06; const b = a() + rnd(-.8, .8), R = K * rnd(.36, .5), X = q.x + Math.sin(b) * R, Z = q.z + Math.cos(b) * R; s.one(T.mote, X, rnd(.4, 1.1), Z, { c: mul(Math.random() < .5 ? dusk.c : rose.c, 1.1), s: .09, s1: .01, vy: rnd(-.1, .5), life: rnd(.5, 1) }); if (Math.random() < .3) s.chips(X, .1, Z, 1); } }; s.dim = l;
    },
    caught(s) { const h = s.hand(); if (s.dim) s.dim.p = 0; s.say([['choir', .3, 1.0], ['anvil', .3, 1.2]]); s.strand('light', (u) => .05 * Math.sin(u * Math.PI), (u) => [h.x + RX * (u - .5) * 3.4, h.y + .1, h.z + RZ * (u - .5) * 3.4], { life: .45, draw: .05, out: .35, c: mul(dusk.c, 1.2) }); },
    die(s) { if (s.dim) s.dim.p = 0; },
    hit(s, u, h) { drops(s, h.x, .9, h.z, 20, { dir: [h.dz, .12, -h.dx], cone: .2, v: [4, 11], s: [.03, .09] }); s.bits(T.mote, h.x, .9, h.z, 8, { c: dusk.c, v: [1, 5], s: [.05, .1], life: [.3, .8] }); if (Math.random() < .35) flesh(s, h.x, .9, h.z, 1, h.dx, h.dz, .8); },
  },

  // ================================================================================================ Bladesmanship
  // twice, as she does it: down with the left foot, down with the right, and then one looks at what is in it
  'Cross Cut': {
    pal: [copper, blood], trail: false, beat: .13, snd: { cast: [['slash', .5, 1.35], ['bone', .3, 1.9, .03]], again: [['slash', .5, 1.6], ['bone', .3, 2.2, .03]], hit: [['squelch', .4, 1.4]] },
    blow(s, b) {
      const m = b.i % 2 ? -1 : 1, [dx, dz] = fwd(s, b.yaw), X = b.x + dx * 1.65, Z = b.z + dz * 1.65, at = (q) => { const e = lerp(-1, 1, q); return [X + RX * m * e * .95 - BX * .15, 1.95 - q * 1.55 - Math.sin(q * Math.PI) * .12, Z + RZ * m * e * .95 - BZ * .15]; }, go = (t) => ease(clamp((t - .03) / .17)), D = .42;
      const pose = (t) => { const q = go(t), p = at(q); return { x: p[0], y: p[1] + .30, z: p[2], yaw: CAM + m * .5, pitch: .15, roll: m * lerp(.75, -.55, q) }; }, grip = (t) => lerp(-.65, .55, clamp((t - .05) / .15)), base = { life: D, in: .04, how: 'fade', out: .16, bye: 'burn' };
      piece(s, 1.12, base, pose, [['stoopshank', { mat: 'paper', d: [.135, .120, .115], c: NONE }], ...[[-.62, 1], [0, 1.15], [.62, 1], [Math.PI, .85]].map(([a, k]) => ['stooptoe', { mat: 'paper', d: a === 0 ? [.215, .185, .15] : [.165, .145, .125], c: NONE, at: [Math.sin(a) * .06, .02, Math.cos(a) * .06], rot: (t) => [grip(t), a, 0], sz: [k, k, k] }])]);
      for (let j = -1; j <= 1; j++) s.strand('blood', (u) => .048 * Math.sin(u * Math.PI) ** .6 * (1 - Math.abs(j) * .3), (u, t) => { const p = at(u); return [p[0] + j * .13 - RX * m * .1, Math.max(.05, p[1] - .10 + j * m * .16 - Math.max(0, t - .2) ** 2 * 5 * (.4 + .6 * Math.abs(Math.sin(u * 17 + j)))), p[2] - BZ * .1]; }, { p: 1, wait: .06, life: .50, draw: .12, out: .2, c: mul(blood.c, .7), d: WET });
    },
    hit(s, u, h) { const m = Math.random() < .5 ? 1 : -1; drops(s, h.x, h.y + .2, h.z, 9, { dir: [RX * m, -.1, RZ * m], cone: .35, v: [3, 8], s: [.02, .08] }); },
  },

  // he cuts, and lets go of the air that was in front of the blade
  'Wind Slash': {
    pal: [mint, dust], trail: false, fast: 15,
    // wound up low behind the left knee, then one long cut from there up over the right shoulder, and he stays there to look after it
    clip: K(.80, [[.10, 'step'], [.25, 'hit']], [[.13, { chest: [22, 62, 0], spine: [12, 22, 0], hips: [4, 16, 0], aR: [.10, -.86, .50], fR: [.62, -.72, .10], hR: [.70, -.60, -.38], aL: [.52, -.60, -.60], fL: [.30, -.50, -.80], hL: [0, -.2, -.9], root: [-.03, -.30, -.12], kL: [.05, 0, .46], kR: [.05, 0, -.46], head: [-10, -48, 0] }, 'o'], [.20, { chest: [12, 6, 0], spine: [6, 2, 0], hips: [0, 0, 0], aR: [-.30, -.20, .92], fR: [-.40, .10, .90], hR: [-.30, .36, .88], aL: [.66, -.50, -.40], fL: [.70, -.50, -.40], root: [0, -.20, .12], kL: [.05, 0, .50], kR: [.05, 0, -.40], head: [-4, -6, 0] }, 'i'], [.27, { chest: [-16, -48, 0], spine: [-8, -18, 0], hips: [-4, -10, 0], aR: [-.80, .56, .06], fR: [-.56, .82, -.10], hR: [-.30, .90, -.30], aL: [.84, -.30, .30], fL: [.80, -.10, .56], root: [.02, -.10, .24], kL: [.05, 0, .50], kR: [.05, 0, -.44], head: [6, 34, 0] }, 'o'], [.56, { chest: [-18, -54, 0], spine: [-8, -20, 0], hips: [-4, -12, 0], aR: [-.82, .58, -.04], fR: [-.60, .78, -.18], hR: [-.36, .86, -.36], aL: [.84, -.34, .28], fL: [.80, -.16, .54], root: [.02, -.11, .25], kL: [.05, 0, .50], kR: [.05, 0, -.44], head: [6, 38, 0] }]]),
    snd: { cast: [['wind', .55, 2.0], ['~hiss', .6, 1500, 4200, .16, 1.4]], hit: [['whoosh', .4, 1.9], ['slash', .3, 1.2]] },
    shot(s, q) {
      const m = (s.turn | 0) % 2 ? -1 : 1, yaw = Math.atan2(q.vx, q.vz), Q = new THREE.Quaternion(), lx = Math.cos(yaw), lz = -Math.sin(yaw), W = 1.15; piece(s, 2.5, { life: 0, in: .07, how: 'grow', out: .12 }, (t) => ({ x: q.x, y: q.y, z: q.z, q: skim(yaw, m * .52, 0, Q), k: 1 + t * .35 }), [['airblade', { mat: 'smoke', c: mul(mint.c, .34), d: [.13, .19, .175], sz: [1, 1, .4] }], ['airrib', { mat: 'holo', c: mul(mint.c, 1.3), d: mint.d }], ['airrib', { mat: 'holo', c: mul(mint.c, .5), d: mint.d, at: [0, .09, .05], sz: [1.12, 1.05, 1] }], ['airrib', { mat: 'holo', c: mul(steel.c, .35), d: mint.d, at: [0, -.13, -.05], sz: [.86, .92, 1] }]], () => q.gone);
      for (let j = 0; j < 4; j++) { const o = (j - 1.5) / 1.5; s.strand('light', (u) => (q.gone ? .0001 : .030 * (1 - u) + .002), (u, t) => { const l = u * Math.min(2.4, t * 14), e = o * W * (1 + t * .35) * (1 - u * .28), v = Math.hypot(q.vx, q.vz) || 1; return [q.x - q.vx / v * (l + Math.abs(o) * .55) + lx * e, q.y - e * m * .50 + Math.sin(u * 7 - t * 20 + j) * .06 * u, q.z - q.vz / v * (l + Math.abs(o) * .55) + lz * e]; }, { life: 1.4, draw: 0, out: .1, c: mul(mint.c, .45) }); }
      let e = 0; q.tick = (dt) => { if ((e -= dt) < 0) { e = .045; for (const k of [1, -1]) blown(s, q.x + lx * k * .5, .08, q.z + lz * k * .5, 1, { dir: [lx * k, .12, lz * k], cone: .2, v: [2, 4], s: [.14, .26], s1: [.45, .7], life: [.35, .7] }); if (Math.random() < .5) s.bits(T.leaf, q.x + rnd(-.6, .6), .3, q.z + rnd(-.6, .6), 1, { c: [.16, .17, .07], add: 0, lit: 1, dir: [q.vx, 3, q.vz], cone: .5, v: [2, 5], s: [.06, .10], g: 2, spin: 7, life: [.6, 1.1] }); } };
    },
    wall(s, q) { blown(s, q.x, .8, q.z, 8, { dir: [-q.vx, 2, -q.vz], cone: 1, v: [1, 4] }); s.wave(q.x, q.z, .4, .2, .25); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 9, { dir: [h.dx, .1, h.dz], cone: .18, v: [6, 12], s: [.02, .06] }); s.wave(h.x, h.z, .22, .12, .18); },
  },

  // the weathercock on every roof he passes turns to look, and goes on turning
  'Gale Rush': {
    pal: [mint, copper], trail: false, go: .22, snd: { cast: [['wind', 1.0, 1.5], ['~tone', .16, 640, 1500, .5, 'triangle', .04]], land: [['iron', .25, 2.6], ['whoosh', .6, 1.4]], hit: [['slash', .5, 1.0]] },
    leave(s, x, z) {
      const [dx, dz] = fwd(s), yaw = s.c.yaw, X = x - BX * .1 + dx * .1, Z = z - BZ * .1 + dz * .1; s.a0 = [x, z]; let sp = 0; piece(s, 1.35, { life: 1.35, in: .06, how: 'tall', out: .3, bye: 'burn' }, (t) => { sp = 34 * Math.exp(-t * 2.6); return { x: X, y: 0, z: Z, yaw: yaw + .4, roll: Math.sin(t * 44) * .10 * Math.exp(-t * 4) }; }, [['vanerod', { mat: 'metal', d: [.075, .082, .088], c: mul(steel.c, .08) }], ['cockvane', { mat: 'metal', d: [.10, .27, .205], c: mul(copper.c, .14), at: [0, 1.12, 0], sz: [.72, .72, .72], rot: (t) => [0, HALF - .4 + 13 * (1 - Math.exp(-t * 2.6)) * 1.0, 0] }]]);
      s.dust(x, .1, z, 7, { c: [.17, .15, .115], dir: [-dx, .1, -dz], cone: .5, v: [2, 6] });
      const L = () => Math.hypot(s.c.x - x, s.c.z - z); let l = .1; for (let j = 0; j < 6; j++) { const o = (j - 2.5) * .17, y = .35 + (j * 5 % 6) * .22, ph = rnd(0, 6); s.strand(j % 3 === 1 ? 'silk' : 'light', j % 3 === 1 ? ((u) => .05 * Math.sin(u * Math.PI) ** .5) : ((u) => .035 * Math.sin(u * Math.PI) ** .7), (u, t) => { if (t < .26) l = Math.max(l, L()); const d = l * (1 - (1 - u) * 1.0) - .2 * j * .3, c = u * 6 + ph - t * 14; return [x + dx * d + dz * (o + Math.sin(c) * .10), y + Math.cos(c) * .10, z + dz * d - dx * (o + Math.sin(c) * .10)]; }, { wait: j * .012, life: .62, draw: 0, out: .35, c: j % 3 === 1 ? mul(jade.c, .12) : mul(mint.c, .55), d: CLOTH }); }
    },
    run(s, dt) { const c = s.c; if (Math.random() < dt * 40) s.bits(T.leaf, c.x, .4, c.z, 1, { c: [.18, .17, .07], add: 0, lit: 1, v: [1, 3], up: 1, s: [.06, .11], g: 2, spin: 7, life: [.7, 1.3] }); },
    arrive(s, x, z) { const [dx, dz] = fwd(s); blown(s, x, .1, z, 10, { dir: [dx, .15, dz], cone: .45, v: [3, 7] }); s.wave(x + dx * .5, z + dz * .5, .5, .25, .3); for (let i = 0; i < 3; i++) breath(s, (u, t) => { const a = s.c.yaw + (i - 1) * .35, d = .3 + u * 1.6 + t * 3; return [x + Math.sin(a) * d, .6 + i * .3 + Math.sin(u * 5 + i) * .08, z + Math.cos(a) * d]; }, .04, { life: .35, draw: .08 }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 10, { dir: [h.dx, .3, h.dz], cone: .25, v: [5, 11] }); },
  },

  // a collar of short blades, points out. It is not vanity: things go for the throat
  'Blade Barrier': {
    pal: [steel, jade], snd: { cast: [...[0, .05, .10, .15, .20, .25, .30].map((d, i) => ['iron', .28, 2.0 + i * .12, d]), ['block', .4, 1.5, .36]] },
    bless(s) {
      const c = s.c, V = new THREE.Vector3(), N = 9; let flick = 0; for (let i = 0; i < N; i++) piece(s, .27 + (i % 3) * .03, { life: 0, wait: i * .035, in: .10, how: 'pop', out: .25, bye: 'burn' }, (t) => { c.body.at('chest', V); const a = i / N * TAU + t * .85, o = clamp((t - .3) * 4), r = lerp(.95, .345, ease(o)) + flick * .16; return { x: V.x + Math.sin(a) * r, y: V.y + .13 + Math.sin(a * 3 + t * 2) * .015, z: V.z + Math.cos(a) * r, yaw: a, pitch: 1.22 - flick * .1 + (1 - o) * .4, roll: Math.sin(t * 3 + i) * .08 }; }, [['collarfin', { mat: 'metal', d: i % 3 ? [.155, .175, .195] : [.075, .20, .15], c: mul(i % 3 ? steel.c : jade.c, .16) }]]);
      s.sigil(c.x, c.z, .95, { at: c, rings: 1, band: 'teeth', n: 9, st: 0, life: 1.0, in: .25, how: 'close', out: .5, spin: .85, c: mul(jade.c, .35), d: jade.d }); let e = 2; return (dt) => { flick = Math.max(0, flick - dt * 3.4); if ((e -= dt) < 0) { e = rnd(2.2, 3.4); flick = 1; s.say([['~hiss', .12, 5200, 7400, .08, 5]]); } };
    },
    fade(s) { const c = s.c; s.say([['iron', .25, 1.7], ['iron', .2, 1.5, .07]]); sparks(s, c.x, 1.4, c.z, 8, { flat: true, v: [2, 5] }); },
  },

  // a windmill, lying down. The cloth went years ago, and it is the laths that do it
  'Whirling Slash': {
    pal: [dust, steel], trail: false, snd: { cast: [['wood', .5, .55], ['whoosh', 1.0, .75, .03], ['whoosh', .7, .95, .15], ['silk', .5, .7, .05]], hit: [['wood', .3, .9], ['slash', .35, .9]] },
    blow(s, b) {
      const c = s.c, R = b.r * 1.02, m = b.side || 1, D = .62, a0 = b.yaw + m * 1.4, turn = (t) => a0 - m * (ease(clamp(t / .46)) * TAU * .98); for (let i = 0; i < 4; i++) piece(s, R, { life: D, in: .08, how: 'grow', out: .18, bye: 'burn' }, (t) => { const a = turn(t) + i * HALF; return { x: c.x, y: .50 + Math.sin(a - CAM) * .04, z: c.z, q: QG.setFromEuler(E1.set(HALF, a, 0, 'YXZ')).multiply(QP.setFromAxisAngle(Y1, m * .42)).clone() }; }, [['millarm', { mat: 'paper', d: WOOD, c: NONE, sz: [m, 1, 1] }], ['millrag', { mat: 'paper', d: i % 2 ? [.27, .245, .195] : [.105, .145, .115], c: NONE, sz: [m, 1, 1] }]]);
      for (let j = 0; j < 4; j++) s.strand('smoke', (u) => .09 * (1 - u) + .004, (u, t) => { const a = turn(t - u * .12) + j * HALF; return [c.x + Math.sin(a) * R * .97, .52, c.z + Math.cos(a) * R * .97]; }, { life: .52, draw: .05, out: .2, c: mul(dust.c, .42), d: [.11, .10, .08] }); s.ring(9, (a) => blown(s, c.x + Math.sin(a) * R * .7, .08, c.z + Math.cos(a) * R * .7, 2, { dir: [Math.cos(a) * -m, .15, Math.sin(a) * m], cone: .3, v: [2, 5] })); s.bits(T.splinter, c.x, .6, c.z, 8, { r: [.6, R], c: [.30, .27, .20], add: 0, lit: 1, flat: true, v: [2, 5], s: [.03, .08], g: 4, spin: 7, life: [.5, 1.1] });
    },
    hit(s, u, h) { drops(s, h.x, .8, h.z, 12, { dir: [h.dz, .35, -h.dx], cone: .4, v: [3, 9] }); s.chips(h.x, .8, h.z, 3, { c: [.20, .13, .075] }); },
  },

  // six of her feathers, one after the other. They were steel by the time they arrived
  'Blade Flurry': {
    pal: [steel, mint], trail: false, beat: .065, snd: { cast: [['~hiss', .4, 5600, 8200, .05, 7], ['~tone', .10, 2500, 2480, .12, 'sine', .02]], again: [['~hiss', .36, 6100, 8800, .05, 7], ['~tone', .09, 2800, 2780, .12, 'sine', .02]], hit: [['slash', .22, 2.7], ['squelch', .2, 1.9]] },
    blow(s, b) {
      if (!b.i) s.y0 = b.yaw; const [dx, dz] = fwd(s, s.y0 ?? b.yaw), n = b.n, i = b.i, e = ((i * 5) % n) / (n - 1) - .5, h = s.hand(i % 2 ? 'L' : 'R'), A = [h.x || b.x, h.y || 1.2, h.z || b.z], a = (s.y0 ?? b.yaw) + e * 1.05, R = 1.75 + (i % 2) * .30, B = [b.x + Math.sin(a) * R, .10, b.z + Math.cos(a) * R], f = .055, K = 1.22 + (i % 3) * .10, left = (n - 1 - i) * .065 + .55, D = [Math.sin(a) * -.55, 1, Math.cos(a) * -.55], Q = new THREE.Quaternion();
      s.form('steelquill', A[0], A[1], A[2], K, { mat: 'metal', d: i % 3 ? BRIGHT : [.13, .32, .25], c: mul(i % 3 ? steel.c : jade.c, .20), life: left, in: 0, out: .2, bye: 'burn', tick: (k, u, dt, t) => { const q = clamp(t / f), w = t > f ? Math.sin((t - f) * 85) * .20 * Math.exp(-(t - f) * 11) : 0; k.x = lerp(A[0], B[0], q); k.y = lerp(A[1], B[1], q); k.z = lerp(A[2], B[2], q); k.q = along([D[0] + w * dz, D[1], D[2] - w * dx], .6 + i, Q); } });
      s.strand('light', (u) => .030 * Math.sin(u * Math.PI) + .001, (u) => [lerp(A[0], B[0] + D[0] * .4, u), lerp(A[1], .9, u), lerp(A[2], B[2] + D[2] * .4, u)], { life: .16, draw: .03, out: .10, c: mul(steel.c, .9) }); s.after(f, () => { s.chips(B[0], .06, B[2], 3, { v: [1, 4] }); sparks(s, B[0], .1, B[2], 2); });
      if (i === n - 1) s.after(left - .06, () => { for (let j = 0; j < n; j++) { const q = (s.y0 ?? b.yaw) + (j / (n - 1) - .5) * 1.05; drops(s, b.x + Math.sin(q) * 1.85, .7, b.z + Math.cos(q) * 1.85, 4, { dir: [dx, .8, dz], cone: .5, v: [2, 6] }); } });
    },
    hit(s, u, h) { drops(s, h.x, h.y + rnd(-.3, .3), h.z, 4, { dir: [h.dx, .5, h.dz], cone: .25, v: [3, 8], s: [.02, .06] }); },
  },

  // seeds of the iron sycamore. They come down turning, and wherever one goes in there is something growing by morning
  'Razor Wind Arc': {
    pal: [jade, dust], trail: false, fast: 13.5, snd: { cast: [['~hiss', .4, 900, 1500, .4, 7], ['~hiss', .4, 1100, 1800, .4, 7, .05], ['~hiss', .4, 1300, 2100, .4, 7, .10]], hit: [['slash', .3, 1.75], ['wood', .3, 2.1]] },
    shot(s, q) {
      const m = q.i % 2 ? -1 : 1, rate = 24 * m, sp = thrown(s, q, 1.28, [['samwing', { mat: 'metal', d: [.33, .37, .33], c: mul(mint.c, .20), sz: [1, m, 1] }], ['samnut', { mat: 'paper', d: [.055, .135, .085], c: NONE, sz: [1.25, 1.25, 1.25] }]], { rate, lean: .30, up: Math.abs(q.i - 1) * -.12 }); tipline(s, q, sp, .98, rate, 'light', .045, { ago: .17, c: mul(jade.c, .55) });
    },
    root(s, q) { const v = Math.hypot(q.vx, q.vz) || 1, X = q.x - q.vx / v * .1, Z = q.z - q.vz / v * .1, y = rnd(0, 6); piece(s, 1.0, { life: 1.1, in: 0, out: .3, bye: 'burn' }, (t) => ({ x: X, y: .06, z: Z, yaw: CAM + (y % 1 - .5), roll: 1.25 + Math.sin(t * 50) * .18 * Math.exp(-t * 9), pitch: -.2 }), [['samwing', { mat: 'metal', d: [.33, .37, .33], c: mul(mint.c, .12) }], ['samnut', { mat: 'paper', d: [.055, .135, .085], c: NONE }]]); s.strand('vine', (u) => .022 * (1 - u * .7), (u, t) => { const g = ease(clamp((t - .15) / .4)), a = y + u * 3; return [X + Math.sin(a) * .22 * u * g, .03 + u * .46 * g, Z + Math.cos(a) * .22 * u * g]; }, { wait: .1, life: 1.0, draw: .3, out: .3, c: mul(jade.c, .3), d: [.03, .09, .04] }); s.chips(X, .05, Z, 4); s.say([['wood', .25, 2.4]], X, Z); },
    die(s, q) { this.root(s, q); }, wall(s, q) { this.root(s, q); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dz, .4, -h.dx], cone: .3, v: [3, 8], s: [.02, .07] }); },
  },

  // three sashes from his belt with a knife tied in the end of each. The dance is quite old; there used to be more villages that knew it
  'Bladestorm Dance': {
    pal: [jade, blood], trail: false, rate: 12, snd: { cast: [['silk', .8, .8], ['drum', .4, 1.7], ['drum', .4, 1.7, .15], ['drum', .4, 2.1, .30]], again: [['silk', .25, 1.3], ['~hiss', .22, 3800, 6400, .08, 5]], hit: [['slash', .3, 1.45]] },
    spin(s, r, dur) {
      const c = s.c, N = 3, V = new THREE.Vector3(), COL = [[CLOTH, jade], [CREAM, mint], [[.25, .030, .034], blood]], at = (i, u, t) => { const o = ease(clamp(t / .35)), a = t * 7.4 + i / N * TAU - u * 2.1, R = lerp(.20, r * .98, u * o); return [c.x + Math.cos(a) * R, 1.0 + Math.sin(u * 5.2 - t * 6 + i * 2) * .26 * u + u * .06, c.z + Math.sin(a) * R]; };
      for (let i = 0; i < N; i++) { const [d, p] = COL[i]; s.strand('silk', (u) => .14 * (1 - u * .35) * (.75 + .25 * Math.sin(u * 13 + i)), (u, t) => at(i, u, t), { life: 0, draw: .2, out: .2, c: mul(p.c, .10), d }); s.strand('silk', (u) => .035, (u, t) => { const q = at(i, u, t); q[1] += .10; return q; }, { life: 0, draw: .2, out: .2, c: mul(steel.c, .10), d: mul(d, .4) }); piece(s, .62, { life: 0, in: .15, how: 'pop', out: .15 }, (t) => { const p1 = at(i, 1, t), p0 = at(i, .93, t); return { x: p1[0], y: p1[1], z: p1[2], q: along([p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], t * 9) }; }, [['sashtalon', { mat: 'metal', d: BRIGHT, c: mul(steel.c, .25) }]]); tipless(s, (t) => at(i, 1, t), .035, mul(steel.c, .55)); }
      void V; void dur; let e = 0, n = 0; return (dt, t) => { if ((e -= dt) < 0) { e = .15; n++; const p = at(n % N, 1, t); blown(s, p[0], .08, p[2], 1, { v: [.6, 2] }); if (n % 3 === 0) s.say([['drum', .28, n % 2 ? 1.7 : 2.1]]); if (n % 2) drops(s, p[0], p[1], p[2], 2, { v: [2, 5], s: [.02, .06] }); } };
    },
    stop(s) { const c = s.c; s.say([['drum', .5, 1.2], ['silk', .5, .7]]); s.bits(T.splinter, c.x, 1, c.z, 9, { c: CLOTH, add: 0, lit: 1, r: [.3, 1.2], v: [1, 3], s: [.05, .10], g: 2, spin: 4, life: [.6, 1.2] }); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [h.dz, .3, -h.dx], cone: .4, v: [3, 7] }); },
  },

  // it hangs from the dark on a chain, and has been swinging since before they came in. He has only to say when
  "Executioner's Guillotine": {
    pal: [blood, steel], trail: false, lead: .34, snd: { cast: [['rattle', .6, .6], ['~hiss', .9, 260, 90, .7, 1.4], ['whoosh', .9, .5, .16]], land: [['slash', 1.0, .5], ['gib', .9, .8, .02], ['wet', .7, .7, .06], ['iron', .4, .5, .05]], hit: [['squelch', .7, .7]] },
    blow(s, b) {
      const m = b.side || 1, [dx, dz] = fwd(s, b.yaw), L = 4.7, X = b.x + dx * 1.6, Z = b.z + dz * 1.6, Y = 5.35, ang = (t) => m * 1.45 * Math.cos(clamp(t / .68, 0, 1.25) * Math.PI) * (t > .68 ? .85 : 1), D = .92, dir = (a) => [RX * Math.sin(a), -Math.cos(a), RZ * Math.sin(a)], K = 2.05;
      piece(s, K, { life: D, in: .10, how: 'fade', out: .24, bye: 'burn' }, (t) => { const a = ang(t), d = dir(a); return { x: X + d[0] * L, y: Y + d[1] * L, z: Z + d[2] * L, yaw: CAM, roll: a, pitch: 0 }; }, [['pendmoon', { mat: 'paper', d: [.105, .112, .125], c: NONE }], ['pendmoon', { mat: 'metal', d: [.62, .66, .72], c: mul(steel.c, .30), at: [0, -.045, .004], sz: [1.03, 1.03, .45] }]]);
      for (let i = 0; i < 13; i++) { const l = 1.1 + i * .20; s.form('pendlink', X, Y, Z, .92, { mat: 'metal', d: [.10, .105, .115], c: mul(steel.c, .08), life: D, in: .10, how: 'fade', out: .24, bye: 'burn', tick: (k, u, dt, t) => { const d = dir(ang(t - (13 - i) * .003)), Q = k.qq ||= new THREE.Quaternion(); k.x = X + d[0] * l * 1.23; k.y = Y + d[1] * l * 1.23; k.z = Z + d[2] * l * 1.23; k.q = along([-d[0], -d[1], -d[2]], 0, Q); } }); }
      s.strand('blood', (u) => .20 * Math.sin(u * Math.PI) ** .6 + .004, (u, t) => { const a = ang(.34 + (u - .15) * .30), d = dir(a), f = Math.max(0, t - .12); return [X + d[0] * (L + .30), Math.max(.05, Y + d[1] * (L + .30) - f * f * 7 * u), Z + d[2] * (L + .30)]; }, { wait: .36, life: .5, draw: .10, out: .22, c: mul(blood.c, .7), d: WET }); s.v = [-RX * m, -RZ * m];
    },
    land(s, x, z, r) { const [vx, vz] = s.v || [1, 0]; drops(s, x, 1.1, z, 58, { dir: [vx, .45, vz], cone: .30, v: [5, 13], s: [.04, .13] }); drops(s, x, 1.0, z, 26, { v: [2, 6] }); flesh(s, x, 1.2, z, 8, vx, vz, 1.2); s.pool(x, z, r * .7); for (let i = 1; i < 5; i++) s.pool(x + vx * i * .7 + rnd(-.2, .2), z + vz * i * .7 + rnd(-.2, .2), .9 - i * .15); s.sigil(x, z, .9, { rings: 0, band: 'none', st: 0, fill: 'cracks', life: 1.4, in: .05, out: .6, spin: 0, c: [.05, .03, .03], d: [.02, .008, .008] }); s.quake(.45, x, z); s.wave(x, z, .7, .25, .3); s.light(x, 1.3, z, 16, r * 1.8, .14); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 9, { dir: [h.dz, .2, -h.dx], cone: .3, v: [4, 10] }); },
  },

  // ================================================================================================ Gale Knight
  // a meadow, for as long as it takes to lie down
  'Gust': {
    pal: [mint, dust], trail: false, snd: { cast: [['~hiss', 1.0, 240, 1300, .5, .7], ['silk', .5, .5, .05], ['wave', .4, 1.7]], hit: [['whoosh', .5, 1.3]] },
    land(s, x, z, r) {
      const RINGS = [[7, .30], [11, .56], [15, .84]]; RINGS.forEach(([n, d], l) => s.ring(n, (a, i) => { const A = a + l * .4 + rnd(-.12, .12), R = r * d * rnd(.92, 1.06), w = .05 + d * .24, K = rnd(1.25, 1.7); s.form('windgrass', x + Math.sin(A) * R, 0, z + Math.cos(A) * R, K, { mat: 'paper', d: mul([.20, .235, .105], rnd(.75, 1.4)), c: NONE, yaw: A, life: 1.35 - l * .06, in: .05, how: 'tall', out: .34, bye: 'tall', tick: (k, u, dt, t) => { const q = clamp((t - w) / .09); k.pitch = q * 1.10 - Math.max(0, t - w - .30) * .5 + Math.sin(t * 28 + i) * .09 * q; } }); }));
      for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + rnd(-.2, .2), y = rnd(.3, 1.1), b = rnd(-.4, .4); breath(s, (u, t) => { const d = .5 + (u * .6 + clamp(t / .4)) * r * .72, q = a + b * u; return [x + Math.sin(q) * d, y + Math.sin(u * 6 + i) * .10, z + Math.cos(q) * d]; }, .075, { life: .48, draw: .14, out: .26, c: mul(mint.c, .55) }); }
      s.ring(16, (a) => blown(s, x + Math.sin(a) * .7, .12, z + Math.cos(a) * .7, 2, { dir: [Math.sin(a), .10, Math.cos(a)], cone: .2, v: [5, 9], life: [.4, .8] })); s.bits(T.leaf, x, .4, z, 22, { c: [.19, .20, .08], add: 0, lit: 1, r: [.4, r * .6], flat: true, v: [4, 9], up: .3, s: [.07, .13], g: 2.2, d: 1.2, spin: 7, life: [.8, 1.6] }); s.wave(x, z, 1.0, .35, .4, .5); s.quake(.12, x, z);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5, { dir: [h.dx, .3, h.dz], cone: .4, v: [4, 9] }); blown(s, h.x, .6, h.z, 3, { dir: [h.dx, .2, h.dz], cone: .4, v: [2, 5] }); },
  },

  // it has come across eleven farms. It brought something from each of them
  'Gale Vortex': {
    pal: [dust, mint], trail: false, snd: { cast: [['wind', .8, .8]], land: [['~hiss', .8, 200, 520, 1.6, 1.1], ['wood', .4, .8, .3], ['rattle', .4, .7, .5], ['silk', .4, .4, .2]], hit: [['wood', .3, 1.2]] },
    land(s, x, z, r) { s.ring(12, (a) => blown(s, x + Math.sin(a) * r, .1, z + Math.cos(a) * r, 2, { dir: [-Math.sin(a) + Math.cos(a), .15, -Math.cos(a) - Math.sin(a)], cone: .2, v: [2, 5] })); },
    field(s, f) {
      const H = 3.4, R = (u) => .16 + u ** 1.6 * 1.25, sway = (y, t) => [Math.sin(t * 1.7 + y * .9) * .13 * y, Math.cos(t * 1.3 + y * .8) * .11 * y]; for (let j = 0; j < 12; j++) s.strand('smoke', (u) => .17 * Math.sin(u * Math.PI) ** .6 + .01, (u, t) => { const lo = (j % 4) * .22, v = lo + u * .34, y = v * H, a = (j % 4) * .8 + Math.floor(j / 4) * TAU / 3 + t * (9 - lo * 3) + u * 3.4, [ox, oz] = sway(y, t); return [f.x + ox + Math.cos(a) * R(v), y + .03, f.z + oz + Math.sin(a) * R(v)]; }, { life: 0, wait: (j % 4) * .06, draw: .3, out: .4, c: mul(dust.c, .16), d: j % 3 ? [.105, .088, .068] : [.17, .148, .118] });
      const JUNK = [['strayshutter', 1.0, { mat: 'paper', d: [.070, .105, .090], c: NONE }], ['strayboot', .92, { mat: 'paper', d: [.115, .062, .036], c: NONE }], ['straypail', .90, { mat: 'metal', d: [.20, .215, .225], c: mul(steel.c, .08) }], ['clippedcoin', .3, { mat: 'metal', d: BRASS, c: mul(copper.c, .1) }], ['strayboot', .8, { mat: 'paper', d: [.070, .062, .055], c: NONE }], ['strayshutter', .7, { mat: 'paper', d: [.17, .055, .045], c: NONE }]]; JUNK.forEach(([shape, K, o], i) => s.form(shape, f.x, .1, f.z, K, { ...o, life: 0, wait: i * .14, in: .25, how: 'grow', out: .3, bye: 'burn', tick: (k, u, dt, t) => { const v = .22 + .62 * (.5 + .5 * Math.sin(t * 1.3 + i * 2.2)), y = v * H * .82, a = i * 1.15 + t * (6.2 - v * 1.6), [ox, oz] = sway(y, t), q = R(v) + .34; k.x = f.x + ox + Math.cos(a) * q; k.y = y; k.z = f.z + oz + Math.sin(a) * q; k.yaw = -a * 1.6; k.pitch = t * (2.2 + i * .4); k.roll = t * 1.7 + i; } }));
      s.sigil(f.x, f.z, f.r * .9, { rings: 0, band: 'none', fill: 'spiral', life: 0, in: .4, out: .5, spin: 4, c: mul(dust.c, .20), d: [.05, .042, .030] }); let e = 0, g = 0; return (dt) => { if ((e -= dt) < 0) { e = .06; const a = rnd(0, TAU), q = f.r * rnd(.5, 1); blown(s, f.x + Math.cos(a) * q, .1, f.z + Math.sin(a) * q, 1, { dir: [-Math.cos(a) * .7 - Math.sin(a), .1, -Math.sin(a) * .7 + Math.cos(a)], cone: .15, v: [2, 4], s: [.2, .35] }); if (Math.random() < .5) s.bits(T.splinter, f.x + rnd(-.6, .6), rnd(.2, 2.4), f.z + rnd(-.6, .6), 1, { c: [.33, .26, .13], add: 0, lit: 1, v: [2, 5], s: [.04, .10], g: 1, spin: 8, life: [.5, 1] }); } if ((g -= dt) < 0) { g = .8; s.say([['~hiss', .4, 260, 460, .9, 1.2], ['wood', .15, rnd(.8, 1.4), rnd(0, .5)]], f.x, f.z); } };
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 4, { dir: [h.dz, .6, -h.dx], cone: .3, v: [2, 6] }); },
  },

  // two sashes that are always blowing the way he is going, and a child's windmill he bought for somebody
  'Tailwind Aura': {
    pal: [jade, mint], snd: { cast: [['wind', .5, 1.3], ['silk', .6, 1.3, .15], ['chime', .15, 2.2, .3]] },
    bless(s) {
      const c = s.c, V = new THREE.Vector3(); let vx = 0, vz = 0, lx = c.x, lz = c.z; for (const e of [1, -1]) for (const w of [1, 0]) s.strand('silk', (u) => (w ? .095 * (1 - u * .3) : .022), (u, t) => { c.body.at('chest', V); const S = Math.sin(c.yaw), C = Math.cos(c.yaw), o = ease(clamp(t / .6)), l = u * 1.25 * o, k = Math.sin(u * 6.5 - t * 9 + e) * .13 * u, y = V.y + .16 - u * u * .30 + Math.sin(u * 5 - t * 7 + e * 2) * .09 * u; return [V.x + C * e * (.15 + .10 * u) - S * (.10 + l) + C * k - vx * u * .05, y + (w ? 0 : .085), V.z - S * e * (.15 + .10 * u) - C * (.10 + l) - S * k - vz * u * .05]; }, { life: 0, draw: .3, out: .4, c: w ? mul(jade.c, .12) : mul(copper.c, .2), d: w ? (e > 0 ? CLOTH : [.05, .20, .16]) : [.40, .33, .17] });
      piece(s, .30, { life: 0, in: .3, how: 'pop', out: .3, bye: 'burn' }, () => { c.body.at('chest', V); const S = Math.sin(c.yaw), C = Math.cos(c.yaw); return { x: V.x - C * .20 - S * .17, y: V.y + .42, z: V.z + S * .20 - C * .17, yaw: CAM + .2, pitch: -.35, roll: .30 }; }, [['toyvanes', { mat: 'paper', d: [.40, .43, .37], c: NONE, rot: (t) => [0, 0, t * 11] }], ['toyvanes', { mat: 'paper', d: [.27, .035, .034], c: NONE, at: [0, 0, -.02], sz: [.8, .8, .8], rot: (t) => [0, 0, t * 11 + .78] }], ['toystick', { mat: 'paper', d: WOOD, c: NONE }]]);
      let e = 0; return (dt) => { const q = Math.min(1, dt * 5); vx += ((c.x - lx) / Math.max(.001, dt) - vx) * q; vz += ((c.z - lz) / Math.max(.001, dt) - vz) * q; lx = c.x; lz = c.z; if ((e -= dt) < 0) { e = rnd(.5, .9); const a = c.yaw + Math.PI + rnd(-.5, .5), y = rnd(.3, 1.4), x = c.x, z = c.z, o = rnd(-.5, .5); breath(s, (u, t) => { const d = u * 1.1 + t * 2.4 - 1.0; return [x + Math.sin(a) * d + Math.cos(a) * (o + Math.sin(u * 5) * .06), y + Math.sin(u * 4 + o) * .06, z + Math.cos(a) * d - Math.sin(a) * o]; }, .022, { life: .5, c: mul(mint.c, .35) }); } };
    },
  },

  // the north-west wind has a face, and it has been under the flagstones all this time with its cheeks full
  'Wind Spout': {
    pal: [mint, slate], trail: false, lead: .40, snd: { cast: [['stone', .8, .6], ['~hiss', .5, 900, 300, .38, 1.2]], land: [['~hiss', 1.2, 160, 1500, .7, .8], ['pipe', .7, .6], ['slam', .6, .9]], hit: [['whoosh', .6, .9], ['bone', .3, 1.1]] },
    mark(s, x, z, r, lead) {
      const K = r * .90, D = lead + .95; piece(s, K, { life: D, in: .16, how: 'grow', out: .30, bye: 'burn' }, (t) => { const q = clamp(t / lead), puff = t < lead ? 1 + q * q * .17 : 1 - ease(clamp((t - lead) / .12)) * .10; return { x: x + BX * .1 * K, y: -.16 * K + q * .20 * K, z: z + BZ * .1 * K, yaw: CAM, pitch: -.98, k: puff }; }, [['zephyrmark', { mat: 'paper', d: [.030, .036, .036], c: NONE }], ['zephyrface', { mat: 'stone', d: [.40, .42, .39], c: NONE, sz: (t) => { const q = t < lead ? clamp(t / lead) : 1 - clamp((t - lead) / .15); return [1 + q * .16, 1, 1]; } }], ['zephyrhair', { mat: 'stone', d: [.23, .245, .235], c: NONE }]]);
      s.sigil(x, z, r, { rings: 1, band: 'waves', st: 0, life: lead + .3, in: .2, how: 'close', out: .25, spin: -.8, c: mul(mint.c, .35), d: mint.d }); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; breath(s, (u, t) => { const q = clamp(t / lead), d = r * (1.1 - q * .9) * (1 - u * .3), b = a + u * 1.0 + q * 1.4; return [x + Math.sin(b) * d, .30 + u * .3 * q, z + Math.cos(b) * d]; }, .035, { life: lead, draw: .1, out: .12 }); } s.chips(x, .1, z, 9, { flat: true, r: [.3, r * .5] });
    },
    land(s, x, z, r) {
      for (let j = 0; j < 15; j++) { const lo = (j % 5) * .17, w = j % 3 ? .17 : .05; s.strand(j % 3 ? 'smoke' : 'light', (u) => w * Math.sin(u * Math.PI) ** .6 + .004, (u, t) => { const v = lo + u * .32, y = v * 5.2 * ease(clamp(t / .16)), R = .16 + v ** 1.4 * r * .26 * (1 + t * .8), a = (j % 5) * 1.1 + Math.floor(j / 5) * TAU / 3 + u * 3.6 - t * 15; return [x + Math.cos(a) * R, .30 + y, z + Math.sin(a) * R]; }, { life: .78, wait: (j % 5) * .02, draw: .07, out: .34, c: mul(mint.c, j % 3 ? .26 : .6), d: [.16, .20, .19] }); }
      s.bits(T.splinter, x, .4, z, 24, { c: [.19, .20, .19], add: 0, lit: 1, dir: [0, 1, 0], cone: .30, v: [6, 14], s: [.05, .15], g: 13, land: 3, spin: 9, life: [.8, 1.6] }); blown(s, x, .3, z, 12, { dir: [0, 1, 0], cone: .4, v: [3, 9] }); s.ring(10, (a) => blown(s, x + Math.sin(a) * .6, .1, z + Math.cos(a) * .6, 1, { dir: [Math.sin(a), .1, Math.cos(a)], cone: .2, v: [4, 7] })); drops(s, x, .8, z, 16, { dir: [0, 1, 0], cone: .35, v: [5, 11] }); s.wave(x, z, 1.0, .3, .4, 1.4); s.quake(.35, x, z);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [0, 1, 0], cone: .4, v: [4, 9] }); },
  },

  // rings of sickles, one above the other, and every second one goes the other way
  'Razor Tornado': {
    pal: [steel, blood], trail: false, snd: { cast: [['saw', .4, 1.9], ['~hiss', .7, 800, 2300, .8, 1.5], ['iron', .4, 1.2, .1]], hit: [['slash', .35, 1.35], ['squelch', .25, 1.2]] },
    funnel(s, o) {
      const m = o.i % 2 ? -1 : 1, N = 6; for (let i = 0; i < N; i++) { const v = i / (N - 1), K = .52 + v ** 1.5 * 1.55, dir = i % 2 ? -m : m; s.form('reapring', o.x, 0, o.z, K, { mat: 'metal', d: i % 2 ? [.070, .082, .094] : [.120, .134, .152], c: mul(i % 2 ? jade.c : steel.c, .12), life: 0, wait: i * .05, in: .20, how: 'pop', out: .25, tick: (k, u, dt, t) => { const y = .16 + v * 2.95; k.x = o.x + Math.sin(t * 3.1 + v * 2.4) * .22 * v; k.z = o.z + Math.cos(t * 2.7 + v * 2.4) * .22 * v; k.y = y + Math.sin(t * 5 + i) * .04; k.yaw = t * (13 - v * 4) * dir; k.pitch = Math.sin(t * 4 + i * 1.4) * .10; k.roll = Math.cos(t * 4 + i * 1.4) * .10; } }); }
      for (let j = 0; j < 2; j++) s.strand(j ? 'blood' : 'light', (u) => (j ? .06 : .035) * (.4 + u), (u, t) => { const y = u * 3.0, a = (u * 7 + t * 12) * m + j * Math.PI, R = .20 + u ** 1.4 * .80; return [o.x + Math.sin(t * 3.1 + u * 2.4) * .22 * u + Math.cos(a) * R, .10 + y, o.z + Math.cos(t * 2.7 + u * 2.4) * .22 * u + Math.sin(a) * R]; }, { life: 0, draw: .3, out: .25, c: j ? mul(blood.c, .45) : mul(steel.c, .6), d: WET });
      let e = 0, g = rnd(0, .3); return (dt) => { if ((e -= dt) < 0) { e = .09; sparks(s, o.x + rnd(-.3, .3), .08, o.z + rnd(-.3, .3), 2, { v: [2, 5] }); s.chips(o.x, .06, o.z, 1); if (Math.random() < .3) s.pool(o.x + rnd(-.4, .4), o.z + rnd(-.4, .4), rnd(.2, .4), .6); } if ((g -= dt) < 0) { g = .34; s.say([['~hiss', .20, 2600, 3900, .24, 4]], o.x, o.z); } };
    },
    hit(s, u, h) { drops(s, h.x, rnd(.5, 1.6), h.z, 9, { dir: [h.dx, .4, h.dz], cone: .3, v: [4, 10] }); if (Math.random() < .08) flesh(s, h.x, 1, h.z, 1, h.dx, h.dz, .6); },
  },

  // he leaves a top spinning where he stood. It is still spinning when they have turned round, and he has been behind them for some time
  'Tempest Dash': {
    pal: [teal, copper], trail: false, snd: { cast: [['~tone', .3, 420, 1700, .22, 'sawtooth'], ['zap', .5, 1.5, .05]], land: [['zap', .7, 1.1], ['~hiss', .5, 2200, 5200, .3, 3], ['iron', .4, 2.0, .03]], hit: [['zap', .3, 1.8]] },
    leave(s, x, z) { const pose = (t) => { const w = clamp((t - .35) / .75), a = t * 5.5; return { x: x + Math.cos(a) * .15 * w, y: .62 + Math.sin(w * 3) * .02 - w * w * .20, z: z + Math.sin(a) * .15 * w, q: QG.setFromEuler(E1.set(Math.sin(a) * w * .75, 0, Math.cos(a) * w * .75, 'XZY')).multiply(QP.setFromAxisAngle(Y1, -34 * (t - t * t * .32))).clone() }; }; piece(s, 1.20, { life: 1.25, in: .06, how: 'pop', out: .25, bye: 'burn' }, pose, [['steeltop', { mat: 'metal', d: [.17, .22, .235], c: mul(steel.c, .20) }], ['topbands', { mat: 'metal', d: JADELT, c: mul(teal.c, .28) }]]); s.sigil(x, z, .5, { rings: 2, band: 'none', st: 0, life: .8, in: .05, to: 1.8, out: .6, spin: 0, c: mul(teal.c, .35), d: teal.d }); sparks(s, x, .08, z, 9, { c: teal.c, flat: true }); },
    arrive(s, x, z) { s.light(x, .8, z, 7, 4, .14); },
    land(s, x, z, r) {
      piece(s, r * 1.38, { life: .60, in: .07, how: 'pop', out: .2 }, (t) => ({ x, y: .16, z, yaw: -22 * (t - t * t * .45) }), [['topfins', { mat: 'paper', d: [.060, .085, .092], c: NONE }], ['topfins', { mat: 'metal', d: [.20, .30, .32], c: mul(teal.c, .55), at: [0, .012, 0], sz: [1.035, .4, 1.035], rot: () => [0, .06, 0] }]]); s.sigil(x, z, r * .98, { rings: 1, band: 'dash', n: 24, st: 0, life: .6, in: .05, out: .35, spin: 9, c: mul(teal.c, .55), d: teal.d });
      s.ring(6, (a, i) => { const ph = rnd(0, 9); s.strand('volt', .045, (u, t) => { const b = a - t * 9 + u * 1.15, d = r * (.92 + u * .20) + Math.sin(u * 23 + ph + t * 60) * .07; return [x + Math.sin(b) * d, .18 + Math.abs(Math.sin(u * 17 + ph)) * .20, z + Math.cos(b) * d]; }, { life: .42, draw: .05, out: .2, wait: i * .012, c: teal.c, d: teal.d }); }); s.bits(T.zap, x, .4, z, 10, { r: [r * .5, r], c: teal.c, v: [1, 4], s: [.10, .22], life: [.12, .35] }); sparks(s, x, .1, z, 22, { r: [r * .6, r], c: [1, 1.1, 1.2], flat: true, v: [4, 9] }); s.wave(x, z, .8, .3, .35); s.quake(.2, x, z); s.light(x, 1, z, 11, r * 2, .2);
    },
    hit(s, u, h) { drops(s, h.x, .7, h.z, 8, { dir: [h.dz, .3, -h.dx], cone: .3, v: [4, 9] }); s.bits(T.zap, h.x, h.y, h.z, 2, { c: teal.c, v: [.5, 2], s: [.10, .18], life: [.1, .25] }); },
  },

  // six of them were waiting up there. They fold, and for a moment there is nothing at all in the sky
  'Sky Cutter': {
    pal: [mint, blood], lead: .30, beat: .14, snd: { cast: [['shriek', .35, 1.7], ['shriek', .25, 2.1, .16]], land: [['~hiss', .7, 5200, 900, .16, 1.6], ['squelch', .5, 1.1], ['silk', .5, 1.9, .04]], hit: [['slash', .4, 1.1]] },
    mark(s, x, z, r, lead, i) {
      const a = CAM + Math.PI + [-.9, .7, -.25, 1.1, .2, -1.25][i % 6], S = Math.sin(a), C = Math.cos(a), A = [x - S * 3.4, 6.8, z - C * 3.4], M = [x, .55, z], O = [x + S * 3.6, 5.6, z + C * 3.6], Q = new THREE.Quaternion(), D = lead + .42, at = (t) => { if (t < lead) { const q = (t / lead) ** 1.7; return [lerp(A[0], M[0], q), lerp(A[1], M[1], q), lerp(A[2], M[2], q)]; } const q = (t - lead) / .42; return [lerp(M[0], O[0], q), M[1] - .30 * Math.sin(Math.min(1, q * 3) * Math.PI) + (O[1] - M[1]) * q * q, lerp(M[2], O[2], q)]; };
      piece(s, 1.35, { life: D, in: .05, how: 'grow', out: .14, bye: 'fade' }, (t) => { const p = at(t), b = at(t + .015); return { x: p[0], y: p[1], z: p[2], q: along([b[0] - p[0], b[1] - p[1] + .0001, b[2] - p[2]], a + (t > lead ? (t - lead) * 5 : 0), Q) }; }, [['stoopbird', { mat: 'paper', d: i % 2 ? [.090, .102, .125] : [.115, .092, .072], c: NONE }], ['stoopbars', { mat: 'paper', d: [.52, .47, .38], c: NONE }]]);
      s.strand('light', (u) => .040 * Math.sin(u * Math.PI) ** .6 + .001, (u, t) => at(Math.max(0, Math.min(D, t) - (1 - u) * .13)), { life: D, draw: 0, out: .1, c: mul(mint.c, .55) }); s.sigil(x, z, r * .55, { rings: 1, band: 'none', st: 0, life: lead, in: lead * .8, how: 'close', out: .05, spin: 0, c: mul(mint.c, .28), d: mint.d });
    },
    land(s, x, z, r, i) { const a = CAM + Math.PI + [-.9, .7, -.25, 1.1, .2, -1.25][i % 6], S = Math.sin(a), C = Math.cos(a); drops(s, x, .9, z, 24, { dir: [S, .75, C], cone: .32, v: [4, 11] }); for (const e of [-1, 0, 1]) s.strand('blood', (u) => .05 * Math.sin(u * Math.PI), (u) => [x + S * (u - .4) * 1.5 + C * e * .15, .06 + Math.max(0, u - .5) * .9, z + C * (u - .4) * 1.5 - S * e * .15], { p: 1, life: .40, draw: .06, out: .22, c: mul(blood.c, .6), d: WET }); s.bits(T.feather, x, .9, z, 6, { c: [.20, .20, .20], add: 0, lit: 1, v: [1, 3], up: 1, s: [.09, .17], g: 1.3, spin: 4, life: [.8, 1.6] }); s.chips(x, .06, z, 5); s.pool(x + S * .4, z + C * .4, rnd(.4, .7)); s.wave(x, z, .4, .18, .22); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .8, h.dz], cone: .4, v: [3, 8] }); },
  },

  // it is quite still where he walks. All round him, at some distance, there is a wall of weather, and it is moving with him
  'Eye of the Hurricane': {
    pal: [slate, teal], trail: false, snd: { cast: [['wind', .8, .6]], land: [['thunder', .5, .7], ['~hiss', .9, 150, 380, 2.2, .9]], hit: [['thunder', .25, 1.6]] },
    field(s, f) {
      const N = 24, R = () => f.r * .90, o = (t) => 1.35 - .35 * ease(clamp(t / .6)); for (let i = 0; i < N; i++) { const h = rnd(.9, 1.25), rr = [1, .88, 1.08][i % 3], w = .62 + (i % 3) * .05, y = .18 + (i % 3) * .16; s.form('cloudbank', f.x, y, f.z, 1, { mat: 'smoke', d: i % 4 === 0 ? [.120, .140, .152] : [.052, .064, .074], c: mul(slate.c, .10), life: 0, wait: i * .02, in: .4, how: 'grow', out: .5, tick: (k, u, dt, t) => { const a = i / N * TAU + t * w, q = R() * rr * o(t); k.x = f.x + Math.cos(a) * q; k.z = f.z + Math.sin(a) * q; k.y = y + Math.sin(t * 2 + i) * .05; k.yaw = -a; k.s = [h * 1.15, h * .85, h * 2.1]; } }); }
      s.sigil(f.x, f.z, f.r * .72, { at: f, rings: 0, band: 'none', st: 0, fill: 'spiral', life: 0, in: .8, how: 'sweep', out: .5, spin: 1.1, c: mul(slate.c, .14), d: [.022, .028, .032] }); for (let j = 0; j < 9; j++) s.strand('smoke', (u) => (.20 + (j % 3) * .06) * Math.sin(u * Math.PI) ** .6, (u, t) => { const a = j * .7 + t * (1.2 + (j % 3) * .25) + u * 1.7, q = R() * (.84 + (j % 3) * .10 + .04 * Math.sin(u * 5 + j)) * o(t); return [f.x + Math.cos(a) * q, .30 + (j % 3) * .38 + .14 * Math.sin(u * 4 + t + j), f.z + Math.sin(a) * q]; }, { life: 0, draw: .5, out: .5, c: mul(slate.c, .20), d: j % 2 ? [.055, .068, .078] : [.13, .150, .162] });
      let e = 0, g = .5; return (dt, t) => { if ((e -= dt) < 0) { e = .04; for (let i = 0; i < 3; i++) { const a = rnd(0, TAU), q = R() * rnd(.82, 1.15); s.one(T.drop, f.x + Math.cos(a) * q, rnd(.9, 1.9), f.z + Math.sin(a) * q, { c: [.40, .52, .56], add: 0, lit: 1, a: .9, vx: -Math.sin(a) * 4, vz: Math.cos(a) * 4, vy: -4, s: .08, life: .36, st: .14 }); } } if ((g -= dt) < 0) { g = rnd(.35, .9); const a = rnd(0, TAU), q = R(), b = a + rnd(.35, .8), ph = rnd(0, 9); s.strand('volt', .05, (u, tt) => { const c0 = lerp(a, b, u) + tt * .6, j = Math.sin(u * 27 + ph + tt * 50) * .12; return [f.x + Math.cos(c0) * (q + j), .25 + Math.abs(Math.sin(u * 13 + ph)) * .5, f.z + Math.sin(c0) * (q + j)]; }, { p: 1, life: .22, draw: .03, out: .12, c: mul(teal.c, .9), d: teal.d }); s.light(f.x + Math.cos(a) * q, .8, f.z + Math.sin(a) * q, 11, 3.2, .12, { p: 1 }); if (Math.random() < .5) s.say([['thunder', .2, rnd(1.1, 1.6)]], f.x, f.z); } void t; };
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5, { dir: [h.dx, .3, h.dz], cone: .4, v: [3, 8] }); s.bits(T.zap, h.x, h.y, h.z, 3, { c: teal.c, v: [.6, 2], s: [.10, .2], life: [.1, .3] }); },
  },

  // somebody's sea, with what was on it
  'Cataclysmic Typhoon': {
    pal: [sea, hail], trail: false, snd: { cast: [['wave', 1.0, .6], ['water', .8, .5, .1], ['wood', .7, .45, .3], ['~hiss', .9, 120, 420, 1.8, .8]], hit: [['water', .4, 1.1], ['cold_hit', .3, 1.0]] },
    funnel(s, o) {
      const m = o.i % 2 ? -1 : 1, H = 3.3, R = (u) => .13 + .42 * u ** 1.8 + .22 * (1 - u) ** 6, sway = (y, t) => [Math.sin(t * 1.9 + y * .8 + o.i) * .16 * y, Math.cos(t * 1.6 + y * .7 + o.i) * .16 * y]; for (let j = 0; j < 3; j++) s.strand('water', (u) => (.15 + .09 * u) * Math.sin(Math.min(1, u * 1.4 + .12) * HALF), (u, t) => { const y = u * H, a = j * TAU / 3 + (t * 9 + u * 5.6) * m, [ox, oz] = sway(y, t); return [o.x + ox + Math.cos(a) * R(u), y + .04, o.z + oz + Math.sin(a) * R(u)]; }, { life: 0, draw: .4, out: .35, c: mul(sea.c, .16), d: j ? [.026, .052, .058] : [.050, .088, .092] });
      const W = [['wreckprow', 1.35, { mat: 'paper', d: [.105, .070, .046], c: NONE }, 1.3], ['wreckspar', 1.25, { mat: 'paper', d: [.20, .175, .135], c: NONE }, 1.9], ['straypail', .8, { mat: 'paper', d: [.12, .08, .05], c: NONE }, 1.1], ['wreckspar', 1.0, { mat: 'paper', d: [.115, .205, .18], c: NONE }, 1.4], ['strayshutter', 1.1, { mat: 'paper', d: [.13, .085, .055], c: NONE }, 2.0]][o.i % 5]; s.form(W[0], o.x, .1, o.z, W[1], { ...W[2], life: 0, wait: .15, in: .3, how: 'grow', out: .3, bye: 'burn', tick: (k, u, dt, t) => { const y = W[3] + Math.sin(t * 1.4 + o.i) * .55, a = t * 5.6 * m + o.i, [ox, oz] = sway(y, t), q = R(y / H) + .30; k.x = o.x + ox + Math.cos(a) * q; k.y = y; k.z = o.z + oz + Math.sin(a) * q; k.yaw = -a + HALF; k.pitch = Math.sin(t * 2.3) * .7; k.roll = t * 1.9 * m; } });
      for (let i = 0; i < 4; i++) s.form('hailknob', o.x, 1, o.z, rnd(.14, .26), { mat: 'ice', c: mul(hail.c, .08), d: [.22, .30, .34], life: 0, wait: i * .1, in: .2, out: .2, tick: (k, u, dt, t) => { const v = (t * .55 + i * .25) % 1, y = H * (1 - v * v), a = i * 1.7 + t * 7.5 * m, [ox, oz] = sway(y, t), q = R(y / H) + .10; k.x = o.x + ox + Math.cos(a) * q; k.y = Math.max(.08, y); k.z = o.z + oz + Math.sin(a) * q; k.pitch = t * 6; k.roll = t * 4; } });
      s.sigil(o.x, o.z, 1.15, { at: o, rings: 2, band: 'waves', st: 0, life: 0, in: .4, out: .4, spin: 3 * m, c: mul(sea.c, .28), d: [.030, .062, .075] }); let e = 0, g = rnd(0, .8); return (dt) => { if ((e -= dt) < 0) { e = .11; const a = rnd(0, TAU); s.bits(T.drop, o.x + Math.cos(a) * .4, .15, o.z + Math.sin(a) * .4, 2, { c: [.34, .46, .50], add: 0, lit: 1, dir: [Math.cos(a), 1.1, Math.sin(a)], cone: .3, v: [2, 5], s: [.04, .10], g: 10, land: 2, life: [.4, .8] }); s.dust(o.x, .15, o.z, 1, { c: [.22, .28, .30], a: [.2, .4], v: [.6, 2], s: [.25, .4], s1: [.7, 1], life: [.4, .8] }); } if ((g -= dt) < 0) { g = 1.1; if (o.i < 2) s.say([['~hiss', .35, 200, 480, 1.0, .9], ['wood', .15, rnd(.5, .8), .3]], o.x, o.z); } };
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5, { dir: [h.dz, .5, -h.dx], cone: .4, v: [3, 7] }); s.bits(T.ice, h.x, h.y, h.z, 3, { c: [.45, .58, .64], add: 0, lit: 1, v: [1, 4], s: [.05, .11], g: 8, spin: 6, life: [.4, .8] }); },
  },

  // ================================================================================================ Tempest Orbit
  // on a strap, for now. He is teaching it the way home
  'Orbiting Rang': {
    pal: [jade, copper], trail: false, snd: { cast: [['silk', .4, .9], ['bell', .25, 2.4, .08], ['whoosh', .6, 1.0, .05]], hit: [['wood', .35, 1.45], ['slash', .25, 1.6]] },
    mote(s, p, i) {
      const m = i % 2 ? -1 : 1; piece(s, 1.18, { life: 0, in: .16, how: 'pop', out: .15 }, (t) => ({ x: p.x, y: 1.0 + Math.sin(t * 3 + i * 3) * .10, z: p.z, yaw: t * 15 * m, pitch: -HALF + .30 }), [['trirang', { mat: 'metal', d: i ? [.14, .32, .25] : STEEL, c: mul(i ? jade.c : steel.c, .22) }], ['trirangeye', { mat: 'metal', d: i ? BRASS : JADE, c: mul(i ? copper.c : jade.c, .30) }]], () => p.gone);
      s.strand('vine', (u) => (p.gone ? .0001 : .042 - u * .012), (u, t) => { const h = s.hand(i ? 'L' : 'R'), v = Math.sin(u * Math.PI); return [lerp(h.x, p.x, u) - (p.vx || 0) * .045 * v, lerp(h.y, 1.0 + Math.sin(t * 3 + i * 3) * .10, u) - v * .16, lerp(h.z, p.z, u) - (p.vz || 0) * .045 * v]; }, { life: 0, draw: .15, out: .12, c: mul(copper.c, .16), d: [.22, .125, .070] });
      for (const v of [.42, .70]) s.form('jessbell', p.x, 1, p.z, .13, { mat: 'metal', d: BRASS, c: mul(copper.c, .25), life: 0, in: .2, out: .1, tick: (k, u, dt, t) => { const h = s.hand(i ? 'L' : 'R'), w = Math.sin(v * Math.PI); if (p.gone) k.s = .001; k.x = lerp(h.x, p.x, v) - (p.vx || 0) * .045 * w; k.y = lerp(h.y, 1, v) - w * .16 - .06; k.z = lerp(h.z, p.z, v) - (p.vz || 0) * .045 * w; void t; } });
      let e = 0; p.tick = (dt) => { if ((e -= dt) < 0) { e = .75; if (!i) s.say([['bell', .10, rnd(2.2, 2.7)]]); } };
    },
    die(s) { if (!s.over) s.end(.12); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [h.dx, .3, h.dz], cone: .35, v: [3, 8], s: [.02, .07] }); },
  },

  // eight plates that were a chakram once. They go round him like a skirt, and close up where it is needed
  'Chakram Shield': {
    pal: [steel, copper], snd: { cast: [['iron', .5, 1.0], ['iron', .4, 1.15, .12], ['iron', .4, 1.3, .24], ['block', .6, .9, .38]] },
    bless(s) {
      const c = s.c, V = new THREE.Vector3(), N = 8; let e = 0, shut = 0; for (let i = 0; i < N; i++) piece(s, .29, { life: 0, wait: i * .03, in: .12, how: 'fade', out: .3, bye: 'burn' }, (t) => { c.body.at('hips', V); const o = ease(clamp(t / .42)), a = i / N * TAU + t * .55 + (1 - o) * 2.2, r = lerp(1.35, .33, o) - shut * .02; return { x: V.x + Math.sin(a) * r, y: V.y - .06 + (i % 2) * .035, z: V.z + Math.cos(a) * r, yaw: a, pitch: -.24 - (1 - o) * .6 }; }, [['waistleaf', { mat: 'metal', d: i % 2 ? [.125, .140, .155] : [.20, .115, .062], c: mul(i % 2 ? steel.c : copper.c, .13) }]]);
      s.sigil(c.x, c.z, 1.4, { at: c, rings: 2, band: 'dots', n: 8, st: 0, life: .9, in: .2, how: 'close', out: .4, spin: 1.2, c: mul(steel.c, .28), d: steel.d }); return (dt) => { shut = Math.max(0, shut - dt * 3); if ((e -= dt) < 0) { e = 3; shut = 1; } };
    },
    fade(s) { const c = s.c; s.say([['iron', .3, .8], ['iron', .25, .7, .09]]); for (let i = 0; i < 4; i++) { const a = rnd(0, TAU); s.form('waistleaf', c.x, .9, c.z, .29, { mat: 'metal', d: [.125, .140, .155], c: mul(steel.c, .10), v: [Math.sin(a) * 2, 2, Math.cos(a) * 2], g: 10, land: .05, spin: [5, 3, 4], life: 1.1, in: 0, out: .4, bye: 'burn' }); } },
  },

  // he takes the wheel apart from the inside. It has eight spokes, and it is a good wheel, so they all come back to it
  'Blade Ring Nova': {
    pal: [copper, steel], trail: false, fast: 13.5, snd: { cast: [['wood', .7, .6], ['iron', .5, 1.5, .02], ['whoosh', .7, 1.15, .04], ['~tone', .18, 240, 480, .2, 'square']], hit: [['slash', .35, 1.55], ['bone', .2, 1.6]] },
    shot(s, q) {
      const c = s.c, Q = new THREE.Quaternion(); if (!q.i) { s.back = 0; piece(s, 1.75, { life: .55, in: .02, out: .25, bye: 'burn' }, (t) => ({ x: c.x, y: .42, z: c.z, yaw: t * -5, pitch: -HALF, k: 1 + ease(clamp(t / .5)) * .85 }), [['wheelrim', { mat: 'paper', d: [.135, .085, .048], c: NONE }]]); blown(s, c.x, .1, c.z, 10, { flat: true, v: [3, 6] }); }
      const a0 = q.a ?? Math.atan2(q.vx, q.vz); piece(s, 1.16, { life: 0, in: .03, out: .07 }, (t) => { const v = Math.hypot(q.vx, q.vz), y = Math.atan2(q.vx, q.vz); void v; return { x: q.x, y: q.y - .15, z: q.z, q: skim(q.back ? a0 : y, t * 16, 0, Q) }; }, [['spokeblade', { mat: 'metal', d: q.i % 2 ? BRIGHT : [.31, .19, .105], c: mul(q.i % 2 ? steel.c : copper.c, .20), at: [0, -.5, 0] }]], () => q.gone); s.tail(q, 'light', .040, { n: 7, c: mul(copper.c, .55), d: copper.d });
    },
    caught(s) { const c = s.c; if (++s.back === 1) { let n = 0; piece(s, .95, { life: .75, in: .08, how: 'pop', out: .22, bye: 'burn' }, (t) => ({ x: c.x, y: .14, z: c.z, yaw: t * 7 * (1 - t * .6), pitch: -HALF }), [['wheelrim', { mat: 'paper', d: [.135, .085, .048], c: NONE }], ...Array.from({ length: 8 }, (_, i) => ['spokeblade', { mat: 'metal', d: i % 2 ? BRIGHT : [.31, .19, .105], c: mul(i % 2 ? steel.c : copper.c, .14), rot: [0, 0, i / 8 * TAU], sz: () => { const k = (n = s.back) > i ? .46 : .001; return [k, k, k]; } }])]); void n; } s.say([['wood', .22, 1.0 + s.back * .08]]); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [h.dx, .2, h.dz], cone: .2, v: [4, 9], s: [.02, .07] }); },
  },

  // three copper cups on a stick, and a sleeve to say where it is coming from. When the cups stop, that is the time to worry
  'Gale Barrier': {
    pal: [teal, copper], snd: { cast: [['~tone', .14, 300, 900, .5, 'triangle'], ['wind', .5, 1.7, .1], ['zap', .3, 2.0, .35]] },
    bless(s) {
      const c = s.c, V = new THREE.Vector3(); let v = 12; const at = (e, y) => { c.body.at('chest', V); const S = Math.sin(c.yaw), C = Math.cos(c.yaw); return [V.x + C * e - S * .20, V.y + y, V.z - S * e - C * .20]; }; let a = 0, lt = 0; piece(s, .34, { life: 0, in: .3, how: 'pop', out: .3, bye: 'burn' }, (t) => { a += (t - lt) * v; lt = t; const p = at(.17, .62); return { x: p[0], y: p[1], z: p[2], yaw: 0, roll: .10 }; }, [['windcups', { mat: 'metal', d: COPPER, c: mul(copper.c, .22), rot: () => [0, a, 0] }], ['windmast', { mat: 'metal', d: [.10, .115, .125], c: mul(steel.c, .08) }]]);
      piece(s, .46, { life: 0, in: .4, out: .3, bye: 'burn' }, (t) => { const p = at(-.19, .40); return { x: p[0], y: p[1], z: p[2], yaw: c.yaw + Math.sin(t * 2.2) * .25, pitch: .12 + Math.sin(t * 5) * .08 }; }, [['windsock', { mat: 'paper', d: [.42, .41, .34], c: NONE }], ['windsockdark', { mat: 'paper', d: [.055, .23, .20], c: NONE }]]);
      for (let j = 0; j < 3; j++) breath(s, (u, t) => { const q = j * TAU / 3 + u * 1.7 + t * 6, r = .55 + t * .7; return [c.x + Math.cos(q) * r, .3 + j * .45, c.z + Math.sin(q) * r]; }, .045, { life: .7, draw: .2, out: .35, c: mul(teal.c, .5) });
      let e = 1; return (dt, t) => { v += ((Math.sin(t * .8) > .92 ? 2 : 12) - v) * Math.min(1, dt * 3); if ((e -= dt) < 0) { e = rnd(1.1, 2.2); const p = at(.17, .62), b = rnd(0, TAU), X = c.x + Math.cos(b) * .55, Z = c.z + Math.sin(b) * .55, ph = rnd(0, 9); s.strand('volt', .022, (u, tt) => [lerp(p[0], X, u) + Math.sin(u * 19 + ph + tt * 40) * .06 * Math.sin(u * Math.PI), lerp(p[1], .05, u), lerp(p[2], Z, u) + Math.cos(u * 23 + ph) * .06 * Math.sin(u * Math.PI)], { life: .20, draw: .03, out: .12, c: mul(teal.c, .8), d: teal.d }); s.one(T.zap, X, .08, Z, { c: teal.c, s: .14, life: .15 }); } };
    },
  },

  // three rings through each other and three of those. Between them it smells of rain
  'Tri-Chakram Orbit': {
    pal: [teal, steel], trail: false, snd: { cast: [['zap', .5, 1.2], ['~tone', .16, 990, 1000, .5, 'sine'], ['~tone', .16, 1188, 1198, .5, 'sine', .07], ['~tone', .16, 1485, 1496, .5, 'sine', .14]], hit: [['zap', .35, 1.45], ['slash', .25, 2.1]] },
    mote(s, p, i, n) {
      const L = s.tri ||= []; L[i] = p; const y = (j, t) => .95 + Math.sin(t * 4 + j * 2.1) * .16; piece(s, .92, { life: 0, in: .18, how: 'pop', out: .15 }, (t) => ({ x: p.x, y: y(i, t), z: p.z, yaw: CAM + Math.sin(t * 2 + i) * .3, pitch: -.95 }), [['triskring', { mat: 'metal', d: BRIGHT, c: mul(teal.c, .26), rot: (t) => [0, 0, t * -11] }], ['triskhub', { mat: 'metal', d: [.055, .17, .19], c: mul(teal.c, .55), rot: (t) => [0, 0, t * -11] }]], () => p.gone);
      if (i === n - 1) for (let j = 0; j < 3; j++) { const ph = j * 3.1; s.strand('volt', (u) => (L[0]?.gone ? .0001 : .030 + .012 * Math.sin(u * Math.PI)), (u, t) => { const A = L[j], B = L[(j + 1) % 3], k = Math.floor(t * 18), w = Math.sin(u * Math.PI), q = Math.sin(u * 21 + ph + k * 2.3) * .17 * w, g = Math.sin(u * 34 + ph * 2 + k * 1.7) * .11 * w; return [lerp(A.x, B.x, u) + (A.x + B.x - 2 * s.c.x) * .16 * w + q, lerp(y(j, t), y((j + 1) % 3, t), u) + g, lerp(A.z, B.z, u) + (A.z + B.z - 2 * s.c.z) * .16 * w + q]; }, { life: 0, draw: .2, out: .12, c: mul(teal.c, .75), d: teal.d }); }
      let e = rnd(0, .3); p.tick = (dt) => { if ((e -= dt) < 0) { e = rnd(.2, .5); s.one(T.zap, p.x, 1, p.z, { c: teal.c, s: .20, life: .12 }); if (!i && Math.random() < .5) s.say([['zap', .10, rnd(1.8, 2.4)]]); } };
    },
    die(s) { if (!s.over) s.end(.12); },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 5, { dir: [h.dz, .3, -h.dx], cone: .3, v: [3, 8] }); s.bits(T.zap, h.x, h.y, h.z, 3, { c: teal.c, v: [1, 3], s: [.10, .20], life: [.1, .28] }); },
  },

  // the whole purse. They were none of them honest coins to begin with
  'Slicing Maelstrom': {
    pal: [copper, jade], trail: false, rate: 14, snd: { cast: [['coin', .8, .7], ['coin', .7, .9, .06], ['coin', .7, .8, .11], ['~hiss', .6, 500, 1500, .7, 1.8]], again: [['coin', .22, 1.6], ['~hiss', .2, 2400, 3400, .14, 6]], hit: [['slash', .22, 1.85], ['coin', .2, .5]] },
    spin(s, r) {
      const c = s.c, N = 40; for (let i = 0; i < N; i++) { const v = i / N, arm = i % 4, half = i % 5 === 0, K = rnd(.24, .37), D = [BRASS, COPPER, VERDI, [.25, .27, .29]][(i * 7) % 4], ph = rnd(0, 6), w = rnd(9, 16); s.form(half ? 'clippedcoin' : 'holedcoin', c.x, .5, c.z, K, { mat: 'metal', d: D, c: mul((i * 7) % 4 === 2 ? jade.c : copper.c, .16), life: 0, wait: v * .22, in: .12, how: 'pop', out: .22, tick: (k, u, dt, t) => { const q = 1 - ((v + t * .42) % 1), R = lerp(.62, r * 1.0, q), a = arm * HALF + (1 - q) * 3.9 + t * 5.2; k.x = c.x + Math.cos(a) * R; k.z = c.z + Math.sin(a) * R; k.y = .16 + (R / r) ** 2 * .82 + Math.sin(t * 5 + ph) * .05; k.yaw = t * w + ph; k.pitch = -1.1 + Math.sin(t * 7 + ph) * .5; } }); }
      for (let j = 0; j < 4; j++) s.strand('smoke', (u) => .10 * Math.sin(u * Math.PI) ** .6, (u, t) => { const R = lerp(.55, r, 1 - u), a = j * HALF + u * 3.9 + t * 5.2 - .2; return [c.x + Math.cos(a) * R, .10 + (R / r) ** 2 * .72, c.z + Math.sin(a) * R]; }, { life: 0, draw: .3, out: .25, c: mul(jade.c, .20), d: [.05, .085, .075] }); s.sigil(c.x, c.z, r * .95, { at: c, rings: 0, band: 'none', fill: 'spiral', life: 0, in: .3, out: .3, spin: 5, c: mul(copper.c, .14), d: [.035, .026, .018] });
      let e = 0; return (dt) => { if ((e -= dt) < 0) { e = .08; const a = rnd(0, TAU), R = r * rnd(.6, 1); sparks(s, c.x + Math.cos(a) * R, rnd(.3, .9), c.z + Math.sin(a) * R, 1, { c: [1, .8, .45] }); } };
    },
    stop(s) { const c = s.c; s.say([['coin', .6, .6], ['coin', .5, .9, .10], ['coin', .4, 1.3, .22], ['coin', .3, 1.1, .33]]); for (let i = 0; i < 14; i++) { const a = rnd(0, TAU), v = rnd(2, 5); s.form('holedcoin', c.x + Math.cos(a) * 1.2, .5, c.z + Math.sin(a) * 1.2, rnd(.2, .32), { mat: 'metal', d: pick([BRASS, COPPER, VERDI]), c: mul(copper.c, .1), v: [Math.cos(a) * v, rnd(1.5, 4), Math.sin(a) * v], g: 12, land: .03, spin: [9, 7, 5], life: 1.1, in: 0, out: .35, bye: 'burn' }); } },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 6, { dir: [h.dz, .35, -h.dx], cone: .45, v: [3, 8], s: [.02, .07] }); },
  },

  // three hoops, sent down the hill with a stick. One hears them a long way off, for the last time
  'Razor Ring Fissure': {
    pal: [steel, jade], trail: false, pace: .062, snd: { cast: [['wood', .5, 1.6], ['~tone', .15, 700, 560, .5, 'triangle', .04]], land: [['~hiss', .6, 1200, 1900, .8, 5], ['anvil', .22, 1.9, .25], ['anvil', .2, 1.7, .40]], hit: [['slash', .4, .85], ['bone', .25, 1.3]] },
    step(s, x, z, w, i, a, j) {
      const sx = Math.sin(a), sz = Math.cos(a), M = s.hoops ||= [], K = 1.42 - j * .10; let h = M[j]; if (!h) { h = M[j] = { x, z, last: s.G.t }; let X = x - sx * .9, Z = z - sz * .9, roll = 0, down = 0; const m = j % 2 ? 1 : -1; piece(s, K, { life: 2.6, in: .06, how: 'pop', out: .25, bye: 'burn' }, (t) => { const px = X, pz = Z; X += (h.x - X) * .28; Z += (h.z - Z) * .28; roll += Math.hypot(X - px, Z - pz) / (K * .48); if (s.G.t - h.last > .20) down = Math.min(1, down + .035); const f = down < 1 ? down * down : 1; return { x: X, y: lerp(K * .47, .06, f) + Math.abs(Math.sin(down * 9)) * .10 * (1 - down) * (down > .3 ? 1 : 0), z: Z, q: QG.setFromEuler(E1.set(0, a + Math.sin(t * 9 + j) * .06, m * (.16 + f * 1.38), 'YXZ')).multiply(QP.setFromEuler(E1.set(roll, 0, 0))).clone() }; }, [['rollhoop', { mat: 'metal', d: j === 1 ? [.16, .40, .30] : [.56, .61, .66], c: mul(j === 1 ? jade.c : steel.c, .30), sz: [1, 1, 1] }], ['rollhoop', { mat: 'paper', d: DARK, c: NONE, sz: [.90, .90, .90] }]]); }
      h.x = x; h.z = z; h.last = s.G.t; s.form('hoopcut', x - sx * .45, .014, z - sz * .45, [1.1, 1, .66], { mat: 'void', d: [.010, .013, .013], c: mul(jade.c, .34), yaw: a + (i % 2 ? .16 : -.16), life: 1.3 - i * .02, wait: .03, in: .04, out: .7, bye: 'burn' }); sparks(s, x - sx * .3, .08, z - sz * .3, 4, { dir: [-sx, .9, -sz], cone: .25, v: [3, 7] }); if (i % 2) s.chips(x, .05, z, 2, { dir: [sz * (j - 1), 1, -sx * (j - 1)], cone: .6 });
    },
    hit(s, u, h) { drops(s, h.x, .7, h.z, 15, { dir: [h.dx, .9, h.dz], cone: .18, v: [4, 11], s: [.02, .08] }); s.pool(h.x, h.z, .5); },
  },

  // the sixth was finished the winter he lost the first. He winds them all himself, every evening, and does not let anybody watch
  'Tempest Sovereign': {
    pal: [teal, jade], trail: false, snd: { cast: [['shriek', .3, 1.4], ['iron', .3, 1.8, .1], ['shriek', .25, 1.55, .2], ['thunder', .4, 1.2, .35]], hit: [['zap', .3, 1.25], ['slash', .3, 1.8]] },
    mote(s, p, i) {
      const y = (t) => 1.12 + Math.sin(t * 2.2 + i * 1.05) * .30, fl = (t) => { const q = (t * .8 + i * .37) % 1; return q < .38 ? Math.sin(q / .38 * TAU * 2) * .42 : .12; }; piece(s, 1.16, { life: 0, wait: i * .03, in: .22, how: 'grow', out: .2 }, (t) => ({ x: p.x, y: y(t), z: p.z, q: QG.setFromEuler(E1.set(-Math.cos(t * 2.2 + i * 1.05) * .20, Math.atan2(p.vx || 0, p.vz || 1), -.42, 'YXZ')).clone() }), [['glidebody', { mat: 'metal', d: [.19, .225, .25], c: mul(steel.c, .20) }], ['glidemarks', { mat: 'ember', d: teal.d, c: mul(teal.c, .95) }], ['glidewing', { mat: 'metal', d: [.29, .33, .36], c: mul(teal.c, .20), at: [.07, .03, .05], rot: (t) => [0, 0, fl(t)] }], ['glidewing', { mat: 'metal', d: [.29, .33, .36], c: mul(teal.c, .20), at: [-.07, .03, .05], sz: [-1, 1, 1], rot: (t) => [0, 0, -fl(t)] }]], () => p.gone);
      let e = rnd(.3, 1.6); p.tick = (dt, t) => { if ((e -= dt) < 0) { e = rnd(1.0, 2.2); const X = p.x + rnd(-.4, .4), Z = p.z + rnd(-.4, .4), A = [p.x, y(t), p.z], ph = rnd(0, 9); s.strand('volt', .040, (u, q) => [lerp(A[0], X, u) + Math.sin(u * 23 + ph + q * 50) * .10 * Math.sin(u * Math.PI), lerp(A[1], .05, u), lerp(A[2], Z, u) + Math.cos(u * 19 + ph) * .10 * Math.sin(u * Math.PI)], { life: .18, draw: .03, out: .10, c: mul(teal.c, .9), d: teal.d }); sparks(s, X, .06, Z, 3, { c: teal.c }); if (Math.random() < .35) s.say([['zap', .14, rnd(1.4, 2)]], p.x, p.z); } };
    },
    die(s, p) { s.bits(T.feather, p.x, 1.1, p.z, 2, { c: [.24, .28, .30], add: 0, lit: 1, v: [1, 3], s: [.08, .14], g: 3, spin: 6, life: [.5, 1] }); },
    hit(s, u, h) { drops(s, h.x, h.y + .2, h.z, 6, { dir: [h.dx, .6, h.dz], cone: .4, v: [3, 8] }); s.bits(T.zap, h.x, h.y, h.z, 2, { c: teal.c, v: [1, 3], s: [.10, .18], life: [.1, .25] }); },
  },

  // the floor closes like an eye that has seen enough. Three blinks, and in the third there is something looking back
  'Supernova Vortex': {
    pal: [teal, slate], trail: false, lead: .28, beat: .34, snd: { cast: [['gate', .6, .8], ['~tone', .3, 60, 240, 1.0, 'triangle']], land: [['iron', .8, .7], ['light_boom', .6, 1.3]], hit: [['zap', .3, 1.0], ['slash', .3, 1.05]] },
    mark(s, x, z, r, lead, i) {
      if (i) return; const N = 12, D = lead + .34 * 2 + .42, STEP = [1.02, .66, .18, -.02], open = (t) => { const k = Math.min(3, Math.floor((t - lead + .34 * 1) / .34)), f = ease(clamp(((t - lead + .34) % .34) / .16)); return t < 0 ? 1.02 : lerp(STEP[Math.max(0, Math.min(3, k))], STEP[Math.max(0, Math.min(3, k + 1))], f); }, K = r * .40;
      for (let j = 0; j < N; j++) { const a = j / N * TAU; piece(s, K, { life: D, in: .14, how: 'grow', out: .22, bye: 'burn' }, (t) => { const o = open(t), R = r * .46; return { x: x + Math.sin(a + t * .25) * R, y: .035 + (j % 3) * .012, z: z + Math.cos(a + t * .25) * R, yaw: a + t * .25 + HALF + .30 + o * 1.05 }; }, [['irisvane', { mat: 'paper', d: j % 2 ? [.050, .060, .070] : [.078, .092, .104], c: NONE }], ['irisvane', { mat: 'metal', d: [.10, .30, .31], c: mul(teal.c, .60), at: [0, -.006, 0], sz: [1.03, .6, 1.03] }], ['irisbolt', { mat: 'metal', d: COPPER, c: mul(copper.c, .20), at: [0, .02, 0], sz: [.62, .62, .62] }]]); }
      s.sigil(x, z, r * .48, { rings: 0, band: 'none', st: 0, fill: 'rays', y: .015, life: D, in: .1, out: .2, spin: 1.5, c: mul(teal.c, .30), d: teal.d }); s.sigil(x, z, r, { rings: 2, band: 'keys', n: 36, st: 0, life: D, in: .2, how: 'sweep', out: .3, spin: -.4, c: mul(teal.c, .22), d: teal.d });
    },
    land(s, x, z, r, i) {
      const last = i >= 2, n = last ? 11 : 5; s.ring(9, (a) => sparks(s, x + Math.sin(a) * r * (.38 - i * .13), .10, z + Math.cos(a) * r * (.38 - i * .13), 3)); for (let j = 0; j < 7; j++) { const a = j / 7 * TAU + i; breath(s, (u, t) => { const d = r * (1.0 - clamp(t / .28) * .8) * (1 - u * .25), b = a + u * .9 + t * 3; return [x + Math.sin(b) * d, .35 + (j % 3) * .3, z + Math.cos(b) * d]; }, .05, { life: .30, draw: .06, out: .12, c: mul(teal.c, .45) }); }
      s.quake(last ? .5 : .18, x, z); s.wave(x, z, last ? 1.3 : -.6, .4, .4); if (!last) { s.light(x, .4, z, 10, r, .12); return; }
      for (let j = 0; j < n; j++) { const a = j / n * TAU + rnd(-.1, .1), h = rnd(1.4, 2.8), R = r * rnd(.55, .95), ph = rnd(0, 9); s.strand('volt', (u) => .10 * (1 - u) + .012, (u, t) => { const e = ease(clamp(t / .09)); return [x + Math.sin(a) * (.5 + u * R) * e + Math.sin(u * 21 + ph + t * 30) * .16, .12 + Math.sin(u * Math.PI) * h, z + Math.cos(a) * (.5 + u * R) * e + Math.cos(u * 17 + ph) * .16]; }, { life: .42, draw: .07, out: .22, wait: (j % 3) * .03, c: teal.c, d: teal.d }); }
      s.ring(14, (a, k) => s.form('shard', x + Math.sin(a) * .8, .5, z + Math.cos(a) * .8, rnd(.22, .42), { mat: 'metal', d: [.20, .30, .32], c: mul(teal.c, .5), v: [Math.sin(a) * rnd(5, 9), rnd(3, 7), Math.cos(a) * rnd(5, 9)], g: 14, land: .05, spin: [8, 6, k], life: 1.0, in: 0, out: .3, bye: 'burn' })); drops(s, x, .9, z, 40, { r: [1, r * .6], v: [3, 9] }); s.bits(T.zap, x, .8, z, 14, { r: [.5, r * .8], c: teal.c, v: [1, 4], s: [.14, .30], life: [.12, .4] }); s.light(x, 1.6, z, 40, r * 1.6, .28); s.pool(x + 1, z + .6, 1);
    },
    hit(s, u, h) { drops(s, h.x, h.y, h.z, 7, { dir: [-h.dx, .4, -h.dz], cone: .4, v: [3, 9] }); s.bits(T.zap, h.x, h.y, h.z, 2, { c: teal.c, v: [1, 3], s: [.10, .20], life: [.1, .3] }); },
  },
});

/** Trick Shot. Eight throwing knives across his back in a leather fan. When all eight are out there is a wire through every one of them, and he has the end of it. */
export const signature = voiced({
  pal: [mint, blood], snd: { cast: [['~hiss', .4, 4600, 7600, .10, 5]], land: [['~tone', .3, 420, 2300, .16, 'sawtooth'], ['~hiss', .9, 7600, 2400, .16, 4, .12], ['gib', .8, .9, .16], ['slash', .7, 1.0, .14]], hit: [['slash', .35, 1.95], ['anvil', .12, 2.8]] },
  worn(s) {
    const c = s.c, V = new THREE.Vector3(), st = { n: 0 }; for (let i = 0; i < 8; i++) { const e = (i - 3.5) / 3.5; piece(s, .235, { life: 0, in: .1, out: .25, bye: 'burn' }, () => { c.body.at('chest', V); const S = Math.sin(c.yaw), C = Math.cos(c.yaw), g = ease(clamp(st.n - i)); return { x: V.x - S * (.17 + (1 - Math.abs(e)) * .03) + C * e * .13, y: V.y + .02 + (1 - e * e) * .05, z: V.z - C * (.17 + (1 - Math.abs(e)) * .03) - S * e * .13, q: QG.setFromEuler(E1.set(-.32, c.yaw, -e * 1.05, 'YXZ')).clone(), k: Math.max(.001, g) }; }, [['backknife', { mat: 'metal', d: i % 2 ? [.20, .225, .25] : [.085, .21, .16], c: mul(i % 2 ? steel.c : jade.c, .16) }]]); }
    return (dt, t, n) => { st.n += (n - st.n) * Math.min(1, dt * 10); };
  },
  link(s, a, b, i, n) {
    const left = (n - i) * .09 + .42, A = [...a], B = [...b], yaw = Math.atan2(B[0] - A[0], B[2] - A[2]), Q = new THREE.Quaternion(); A[1] = i ? 1.15 + (i % 3) * .16 : A[1]; B[1] = 1.15 + ((i + 1) % 3) * .16; s.strand('light', (u, t) => .013 + (t > left - .30 ? .010 : 0), (u, t) => { const v = Math.sin(u * Math.PI), k = clamp((t - (left - .34)) / .10); return [lerp(A[0], B[0], u), lerp(A[1], B[1], u) - v * .22 * (1 - k) + Math.sin(t * 95 + u * 30) * .03 * v * k, lerp(A[2], B[2], u)]; }, { life: left + .10, draw: .08, out: .12, c: mul(mint.c, .9) });
    piece(s, .62, { life: left, in: 0, out: .1 }, (t) => { const q = clamp(t / .085); return { x: lerp(A[0], B[0], q), y: lerp(A[1], B[1], q), z: lerp(A[2], B[2], q), q: q < 1 ? skim(yaw, t * 40, 0, Q) : skim(yaw, .6, .35 + Math.sin(t * 60) * .18 * Math.exp(-(t - .085) * 9), Q) }; }, [['backknife', { mat: 'metal', d: i % 2 ? BRIGHT : [.13, .32, .25], c: mul(mint.c, .25) }]]); s.say([['~hiss', .4, 5200, 8200, .06, 6], ['anvil', .14, 2.2 + i * .12, .06]], b[0], b[2]);
  },
  land(s, x, z, r, web = []) { for (const [a, b] of web) { const l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, dx = (b[0] - a[0]) / l, dz = (b[2] - a[2]) / l; s.strand('blood', (u) => .055 * (.5 + .5 * Math.sin(u * 23)) * Math.sin(u * Math.PI) ** .4 + .004, (u, t) => [lerp(a[0], b[0], u), Math.max(.04, 1.2 - t * t * 5 * (.4 + .6 * Math.abs(Math.sin(u * 17)))), lerp(a[2], b[2], u)], { p: 1, wait: .05, life: .5, draw: .06, out: .2, c: mul(blood.c, .65), d: WET }); for (let k = 0; k < Math.min(5, l); k++) { const q = rnd(.1, .9), X = lerp(a[0], b[0], q), Z = lerp(a[2], b[2], q), e = Math.random() < .5 ? 1 : -1; drops(s, X, 1.15, Z, 6, { dir: [dz * e, .2, -dx * e], cone: .15, v: [3, 8], s: [.02, .07] }); } s.pool(b[0], b[2], rnd(.6, 1)); flesh(s, b[0], 1.1, b[2], 2, dz, -dx, .9); } if (!web.length) { s.strand('light', .02, (u) => [x + lerp(-r, r, u), 1.1, z], { life: .3, draw: .05, out: .15 }); drops(s, x, 1, z, 12); } s.wave(x, z, .7, .3); s.light(x, 1.2, z, 14, r * 1.4, .12); },
  hit(s, u, h) { drops(s, h.x, h.y, h.z, 8, { dir: [h.dz, .2, -h.dx], cone: .3, v: [3, 9] }); sparks(s, h.x, h.y, h.z, 2); },
});

/** Cyclone Tempest. He threw this one eleven years ago. */
export const ultimate = voiced({
  pal: [hail, jade], snd: { cast: [['wind', 1.0, .5], ['~hiss', .9, 90, 420, .8, 1.2], ['shriek', .3, 1.2, .15]], land: [['slam', 1.0, .6], ['~hiss', 1.1, 300, 1600, .9, 1.1], ['iron', .8, .5, .02], ['whoosh', 1.0, .55, .18], ['whoosh', .9, .65, .40], ['shatter', .6, .8, .1]], hit: [['slash', .4, .75], ['cold_hit', .3, 1.2]] },
  mark(s, x, z, r, lead = .76) {
    const D = lead + 1.15, K = r * 1.42, turn = (t) => 3 * t + 15 * Math.max(0, t - lead * .4) - Math.max(0, t - lead - .8) ** 2 * 6; piece(s, K, { life: D, in: .22, how: 'grow', out: .32, bye: 'fade' }, (t) => { const q = clamp(t / lead), f = Math.max(0, t - lead - .75); return { x: x + BX * (1 - q) * 3 + BX * f * f * 9, y: lerp(5.2, .36, q * q * q) + f * f * 14, z: z + BZ * (1 - q) * 3 + BZ * f * f * 9, yaw: turn(t), pitch: -HALF + (1 - q) * .28 + f * .4, k: lerp(.40, 1, ease(q)) * (1 - clamp(f * 2.2) * .55) }; }, [['tempestrang', { mat: 'paper', d: [.078, .092, .106], c: NONE }], ['tempestrang', { mat: 'metal', d: [.40, .45, .49], c: mul(hail.c, .30), sz: [1.025, 1.025, .35] }], ['tempestjade', { mat: 'metal', d: JADE, c: mul(jade.c, .55) }]]);
    s.sigil(x, z, r, { rings: 2, band: 'waves', st: 4, life: lead + .4, in: lead * .8, how: 'sweep', out: .4, spin: 1.6, c: mul(jade.c, .40), d: jade.d }); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, y = .3 + (i * 3 % 10) * .16; breath(s, (u, t) => { const q = clamp(t / lead), d = r * (1.15 - q * .35) * (1 - u * .15), b = a + u * 1.1 + t * (1 + q * 5); return [x + Math.sin(b) * d, y + Math.sin(u * 5 + i) * .12, z + Math.cos(b) * d]; }, .07, { wait: i * .02, life: lead + .8, draw: .25, out: .35, c: mul(hail.c, .42) }); }
  },
  land(s, x, z, r) {
    let g = 0, h = 0; s.during(.85, (dt, t) => { if ((g -= dt) < 0) { g = .035; const a = rnd(0, TAU), d = r * rnd(.35, 1); blown(s, x + Math.sin(a) * d, .1, z + Math.cos(a) * d, 1, { c: [.20, .24, .25], dir: [Math.cos(a), .2, -Math.sin(a)], cone: .15, v: [4, 8] }); drops(s, x + Math.sin(a) * d * .8, .5, z + Math.cos(a) * d * .8, 3, { dir: [Math.cos(a), .35, -Math.sin(a)], cone: .25, v: [5, 11] }); if (Math.random() < .5) sparks(s, x + Math.sin(a) * d, .08, z + Math.cos(a) * d, 2); } if ((h -= dt) < 0) { h = .05; const [X, Z] = s.spot(x, z, r * .95), K = rnd(.22, .50), y0 = rnd(3.5, 5); s.form('hailknob', X, y0, Z, K, { mat: 'ice', c: mul(hail.c, .22), d: [.42, .54, .60], v: [1.5, -13, 0], g: 6, land: K * .3, spin: [7, 5, 3], life: 1.1, in: .02, out: .35, bye: 'burn' }); s.after(.30, () => { s.bits(T.ice, X + .4, .1, Z, 3, { c: [.45, .58, .64], add: 0, lit: 1, v: [2, 5], s: [.04, .10], g: 10, spin: 6, life: [.3, .7] }); }); } void t; });
    for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; s.strand('light', (u) => .09 * Math.sin(u * Math.PI) ** .7 + .002, (u, t) => { const b = a + u * 1.3 + t * 9, d = r * (.60 + .36 * u); return [x + Math.sin(b) * d, .42 + Math.sin(u * 6 + i) * .06, z + Math.cos(b) * d]; }, { life: .80, draw: .08, out: .30, c: mul(hail.c, .50) }); }
    flesh(s, x, .9, z, 8, 0, 0, 1.2); s.ring(7, (a) => { const d = r * rnd(.3, .8); s.pool(x + Math.sin(a) * d, z + Math.cos(a) * d, rnd(.7, 1.4)); }); s.sigil(x, z, r * .98, { rings: 0, band: 'none', st: 0, fill: 'spiral', life: 1.6, in: .1, out: .8, spin: 3, c: mul(hail.c, .22), d: [.03, .045, .05] }); s.quake(.8, x, z); s.wave(x, z, 1.3, .45, .5); s.light(x, 1.4, z, 26, r * 1.6, .3);
  },
  hit(s, u, h) { drops(s, h.x, .8, h.z, 16, { dir: [h.dz, .3, -h.dx], cone: .35, v: [5, 12] }); if (Math.random() < .5) flesh(s, h.x, .8, h.z, 1, h.dz, -h.dx, .8); },
});
