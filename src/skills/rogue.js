// The Nightblade's book. Razors, red silk thread, cards and coins, venom vials, doors in the dark: wine red, black, poison green only in drops.
// Everything she uses came out of somebody's house: the barber's, the lady's dressing room, the card table, the kitchen drawer. See kit.js for the words.
import { spare } from './discharge.js';
import * as THREE from 'three';
import { P, T, TAU, rnd, pick, mul, lerp, ease, clamp } from './kit.js';
import { voiced } from './noise.js';

export const models = ['kris_dagger', 'black_dagger', 'serrated_dagger', 'ruby_dagger', 't_chandelier'];
const wine = P('#ff1f3d', 1.6, '#4a040e'), rose = P('#ff6f86', 1.2, '#5a0c1c'), venom = P('#8dff3a', 1.5, '#16400a'), brass = P('#ffc264', 1.3, '#5a3208'), ivory = P('#ffeccc', 1.0, '#7a6c54'), steel = P('#cfdcf2', 1.2, '#23272f'), dusk = P('#d0568a', 1.1, '#14060e'), ash = P('#a89aa4', .7, '#1c171c'), amber = P('#ff9a3c', 1.6, '#4a1a06'), blush = P('#ffb0b8', 1.0, '#7a1c30'), smoke = P('#8a6a86', .8, '#0c080c');
const HALF = Math.PI / 2, CAM = Math.PI / 4, RX = Math.cos(CAM), RZ = -Math.sin(CAM), BX = -Math.sin(CAM), BZ = -Math.cos(CAM), STEEL = [.80, .82, .90], SILK = [.40, .018, .035], INK = [.012, .009, .012], IVORY = [.66, .60, .48], BRASS = [.66, .42, .14], WOOD = [.17, .095, .055], TIMBER = [.120, .072, .046], OXBLOOD = [.190, .014, .020], REEL = [.105, .064, .040], CLOT = [.150, .006, .011], LACQUER = [.30, .028, .032], HORN = [.10, .022, .028], GLASS = [.10, .16, .12], TIN = [.30, .24, .20], LEATHER = [.22, .12, .065];
const fwd = (s, y = s.c.yaw) => [Math.sin(y), Math.cos(y)], X1 = new THREE.Vector3(1, 0, 0), Y1 = new THREE.Vector3(0, 1, 0), Z1 = new THREE.Vector3(0, 0, 1), W1 = new THREE.Quaternion();
/** A flat thing held level: turned to yaw, its plane tipped by bank, opened by roll in that plane (+Y points ahead). */
const level = (yaw, bank, roll, pitch = HALF) => new THREE.Quaternion().setFromAxisAngle(Y1, yaw).multiply(W1.setFromAxisAngle(Z1, bank)).multiply(W1.setFromAxisAngle(X1, pitch)).multiply(W1.setFromAxisAngle(Z1, roll));
/** Several shapes that are one thing: pose (or pose(t)) -> {x y z yaw pitch roll k q}; a part may have a size of its own (sz), a place in it ([left, up, ahead], turned by yaw only) and a dress. */
const group = (s, parts, K, base, pose) => parts.map(([shape, o]) => s.form(shape, 0, -9, 0, K, { ...base, ...o, tick: (k, u, dt, t) => { const q = typeof pose === 'function' ? pose(t) : pose, Z = K * (q.k ?? 1); k.x = q.x; k.y = q.y; k.z = q.z; if (o.at) { const S = Math.sin(q.yaw || 0), C = Math.cos(q.yaw || 0), [a, b, c] = o.at; k.x += (C * a + S * c) * Z; k.y += b * Z; k.z += (C * c - S * a) * Z; } k.s = o.sz ? o.sz.map((v) => v * Z) : Z; if (q.q) k.q = q.q; else { k.yaw = q.yaw || 0; k.pitch = q.pitch || 0; k.roll = q.roll || 0; } o.on?.(k, t, dt, Z); } }));
/** A razor: open 0 (shut) to 1 (straight). It is held level, unless up. */
const razor = (s, K, base, pose) => [['razorblade', { mat: 'metal', d: STEEL, c: mul(wine.c, .10) }, 1], ['razoredge', { mat: 'plasma', c: mul(steel.c, .8), d: steel.d, bye: 'fade' }, 1], ['razorscale', { mat: 'flesh', d: HORN, c: mul(wine.c, .12) }, 0]].forEach(([shape, o, b]) => s.form(shape, 0, -9, 0, K, { life: .5, in: .02, out: .14, how: 'fade', bye: 'burn', ...base, ...o, tick: (k, u, dt, t) => { const q = pose(t), r = (q.roll || 0) + (b ? (1 - q.open) * 2.95 : 0); k.x = q.x; k.y = q.y; k.z = q.z; if (q.up) k.q = level(q.yaw, 0, r, q.pitch || 0); else k.q = level(q.yaw, q.bank || 0, r); } }));
/** Red silk from a to b (points, or functions of t), hanging by sag. */
const thread = (s, a, b, o = {}) => { const A = typeof a === 'function' ? a : () => a, B = typeof b === 'function' ? b : () => b, g = o.sag || 0, G = typeof g === 'function' ? g : () => g; return s.strand('silk', o.w || .020, (u, t) => { const p = A(t), q = B(t), h = Math.sin(u * Math.PI) * G(t); return [lerp(p[0], q[0], u), Math.max(.03, lerp(p[1], q[1], u) - h), lerp(p[2], q[2], u)]; }, { c: mul(wine.c, .9), d: [.42, .015, .03], draw: .05, ...o }); };
/** A door that stands by itself: open(t) is how far, in radians. It comes as a line and goes as one. */
const door = (s, x, z, yaw, K, life, open, o = {}) => { const C = Math.cos(yaw), S = Math.sin(yaw), w = (t) => Math.max(.02, Math.min(1, t / (o.in ?? .07), (life - t) / .13)), base = { life, in: 0, out: 0, yaw, wait: o.wait || 0 }, still = { tick: (k, u, dt, t) => { k.s = [K * w(t), K, K]; } }, hung = { tick: (k, u, dt, t) => { const q = w(t); k.s = [K * q, K, K]; k.x = x - C * .27 * K * q + S * .10 * K; k.z = z + S * .27 * K * q + C * .10 * K; k.yaw = yaw - open(t); } };
  s.form('doorframe', x, 0, z, K, { ...base, mat: 'bone', d: o.wood || TIMBER, c: [0, 0, 0], ...still }); s.form('doordark', x, 0, z, K, { ...base, mat: 'bone', d: [.030, .016, .016], c: [0, 0, 0], ...still }); s.form('doorfar', x, 0, z, K, { ...base, mat: 'aura', d: [.1, .01, .02], c: mul(wine.c, .7), ...still });
  s.form('doorleaf', x, 0, z, K, { ...base, mat: 'bone', d: o.paint || OXBLOOD, c: [0, 0, 0], ...hung }); s.form('dooriron', x, 0, z, K, { ...base, mat: 'metal', d: [.13, .125, .13], c: [0, 0, 0], ...hung }); s.form('doordamp', x, 0, z, K, { ...base, mat: 'bone', d: [.040, .038, .022], c: [0, 0, 0], ...hung }); };
/** Green, in drops. */
const spit = (s, x, y, z, n, o = {}) => s.bits([T.drop, T.drop, T.gob], x, y, z, n, { c: mul(venom.c, .8), add: .7, up: 1.1, v: [1, 5], s: [.03, .08], g: 11, land: 2, st: .12, life: 1.2, ...o });
/** Black that has no flame to blame. */
const soot = (s, x, y, z, n, o = {}) => s.dust(x, y, z, n, { c: [.030, .020, .028], a: [.4, .75], ...o });
const meat = (s, x, y, z, n, dx = 0, dz = 0, k = 1) => s.G.gibs.meat(x, y, z, n, dx, dz, k);
/** A painted model where the game stands, a plain solid of it where nothing is drawn. */
const thing = (s, name, x, y, z, k, life, tick, o = {}) => (s.G.prop ? s.statue(name, x, y, z, k, life, tick, o) : s.form('glb:' + name, x, y, z, k, { mat: 'metal', life, tick: tick && ((q, u, dt, t) => { tick(q, dt, t); }) }));
/** One end of a thing is tied to somebody's head. */
const headOf = (u, v) => (u.body?.at ? u.body.at('head', v) : v.set(u.x, 1.6 * (u.scale || 1), u.z));

export default voiced({
  // ================================================================================================ Assassination
  // two razors fall open out of two sleeves, and a red thread is left hanging where they went
  'Sinister Strike': {
    pal: [steel, wine], trail: false, beat: .13, snd: { cast: [['~hiss', .6, 3800, 7600, .10, 3], ['whoosh', .4, 1.9]], again: [['~hiss', .6, 4400, 8200, .09, 3], ['whoosh', .35, 2.1]], hit: [['slash', .5, 1.6]] },
    blow(s, b) {
      const m = (b.i + (s.turn | 0)) % 2 ? -1 : 1, y = 1.25 - b.i * .14, R = .92, a0 = b.yaw + m * 1.4, a1 = b.yaw - m * 1.2, TT = .15, h = (t) => lerp(a0, a1, ease(clamp(t / TT))), Y = (t) => y + m * .22 * (h(t) - b.yaw) * .5;
      razor(s, .98, { life: .36 }, (t) => { const a = h(t); return { x: b.x + Math.sin(a) * R, y: Y(t), z: b.z + Math.cos(a) * R, yaw: a, bank: m * .25, open: clamp(t / .06) - clamp((t - .22) / .10) }; });
      s.arc('light', { y, r: R + .98, w: .30, from: m * 78, to: -m * 66, roll: m * .11, life: .26, c: mul(steel.c, .7), d: mul(steel.d, .5) });
      const ph = rnd(0, 6), sw = (u, t) => { const a = lerp(a0, a1, u), r = R + .86, f = clamp((t - .16) / .55); return [b.x + Math.sin(a) * r, Math.max(.04, y + m * .11 * (a - b.yaw) + Math.sin(u * 13 + ph + t * 4) * .06 * f - f * f * (.9 + .5 * Math.sin(u * 5 + ph))), b.z + Math.cos(a) * r]; }; s.strand('silk', .022, sw, { life: .85, draw: TT, out: .2, c: mul(wine.c, 1.0), d: [.45, .015, .03] });
    },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 7, { dir: [h.dx, .4, h.dz], cone: .35, v: [3, 8] }); },
  },

  // he was laced up rather tight. She cuts the lace
  'Eviscerate': {
    pal: [wine, blush], trail: false, snd: { cast: [['~hiss', .5, 2600, 5200, .12, 2]], hit: [['slash', .8, .8], ['squelch', .9, .7], ['silk', .8, .7], ['gib', .6, .9, .1]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), x = b.x + dx * 1.45, z = b.z + dz * 1.45, K = 1.42, y0 = .16, g = (t) => ease(clamp((t - .10) / .16)) * .42 + clamp((t - .26) / .5) * .16, fall = (t) => clamp((t - .42) / .4) ** 2 * .5;
      for (const m of [1, -1]) s.form('corsethalf', x, y0, z, [m * K, K, K], { mat: 'paper', d: [.36, .035, .055], c: [0, 0, 0], life: .95, in: .03, how: 'fade', out: .3, bye: 'burn', tick: (k, u, dt, t) => { const q = g(t); k.x = x + RX * m * q * .9 - BX * .16; k.z = z + RZ * m * q * .9 - BZ * .16; k.y = y0 - fall(t); k.yaw = CAM + m * q * 1.7; k.roll = -m * q * .25; k.s = [m * K, K, K]; } });
      s.strand('silk', .026, (u, t) => { const i = u * 10, n = Math.floor(i), f = i - n, q = .05 + g(t) * .9, a = (n % 2 ? -1 : 1) * q, X = lerp(a, -a, f), Y = y0 + K * (.08 + .165 * i / 2); return [x + RX * X - BX * .24, Y, z + RZ * X - BZ * .24]; }, { life: .20, draw: 0, out: .05, c: mul(ivory.c, .8), d: [.5, .42, .34] });
      s.strand('light', (u) => .045 * Math.sin(u * Math.PI), (u) => [x - BX * .34 + RX * (u - .5) * .3, y0 + 1.5 - u * 1.5, z - BZ * .34 + RZ * (u - .5) * .3], { wait: .05, life: .16, draw: .05, out: .08, c: mul(steel.c, 1.3), p: 1 });
      for (let i = 0; i < 6; i++) s.after(.10, () => { const m = i % 2 ? 1 : -1, w = rnd(.3, .9), v = rnd(.6, 1.6); s.strand('silk', .020, (u, t) => { const e = ease(clamp(t / .15)); return [x + RX * m * (.1 + u * w * e) - BX * .3, y0 + K * (.1 + i * .15) + Math.sin(u * 8 + i) * .05 - t * t * 6 * u + v * t * u, z + RZ * m * (.1 + u * w * e) - BZ * .3]; }, { life: .5, draw: 0, out: .2, c: mul(ivory.c, .7), d: [.5, .42, .34] }); });
      s.after(.11, () => { meat(s, x - BX * .2, .95, z - BZ * .2, 7, dx, dz, 1); s.gush(x, 1.0, z, 26, { v: [1.5, 6], up: 1, s: [.04, .12] }); for (let i = 0; i < 3; i++) s.strand('tendon', (u) => .055 * (1 - u * .3), (u, t) => { const e = clamp(t / .28), a = i * 2.1; return [x - BX * (.2 + u * .5 * e) + RX * Math.sin(u * 7 + a) * .16 * e, Math.max(.05, .95 - u * 1.0 * e + Math.sin(u * 9 + a) * .05), z - BZ * (.2 + u * .5 * e) + RZ * Math.sin(u * 7 + a) * .16 * e]; }, { life: 1.0, draw: .12, out: .25, c: mul(blush.c, .5), d: [.42, .06, .07] }); s.pool(x, z, 1.3); s.light(x, 1, z, 12, 3, .15); });
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 9, { dir: [h.dx, .5, h.dz], cone: .8 }); },
  },

  // where she stood there is a cut-out of her, in black paper. It folds up. She is behind him with a bodkin
  'Backstab': {
    pal: [smoke, wine], trail: false, snd: { cast: [['~hiss', .4, 900, 3600, .14, 1.4]], land: [['slash', .7, .9]], hit: [['squelch', .7, 1]] },
    leave(s, x, z) { const yaw = s.c.yaw, K = 1.68; s.form('cutstabber', x, 0, z, K, { mat: 'ink', d: INK, c: mul(wine.c, .7), yaw: CAM + 1.25, life: .95, in: 0, out: .25, bye: 'burn', tick: (k, u, dt, t) => { const q = clamp((t - .42) / .22) ** 2; k.pitch = q * HALF * .97; k.y = .02 + q * .02; k.twist = Math.sin(t * 9) * .06 * (1 - q); } }); soot(s, x, .9, z, 5, { v: [.2, .9], r: .3 }); s.after(.64, () => { s.dust(x + Math.sin(yaw) * .5, .08, z, 5, { flat: true, v: [.6, 1.6], c: [.10, .09, .09] }); s.say([['~hiss', .3, 900, 300, .08, 1.5]], x, z); }); },
    arrive(s, x, z) {
      const t0 = s.G.nearest?.(s.c, x, z, 4), X = t0 ? t0.x : s.x ?? x, Z = t0 ? t0.z : s.z ?? z, a = Math.atan2(X - x, Z - z), [dx, dz] = fwd(s, a), y = 1.18, K = 1.5; if (t0) s.c.face?.(X, Z); s.c.yaw = a;
      s.form('stiletto', x, y, z, K, { mat: 'metal', d: STEEL, c: mul(wine.c, .14), dir: [dx, .10, dz], life: .8, in: .02, out: .18, how: 'fade', bye: 'burn', wait: .06, tick: (k, u, dt, t) => { const e = ease(clamp(t / .06)), w = clamp((t - .5) / .15); k.x = X + dx * (-1.15 + e * .65 - w * .5); k.z = Z + dz * (-1.15 + e * .65 - w * .5); k.y = y; } });
      for (const m of [1, -1]) s.strand('silk', (u) => .055 * (.5 + u), (u, t) => { const w = Math.sin(t * 13 + u * 6 + m) * .10 * u; return [X - dx * (.42 + u * .75) + dz * (m * u * .22 + w), y - .02 - u * u * .5 + Math.sin(t * 11 + u * 5) * .06 * u, Z - dz * (.42 + u * .75) - dx * (m * u * .22 + w)]; }, { wait: .08, life: .62, draw: .08, out: .15, p: 1, c: mul(wine.c, .8), d: SILK });
      s.after(.11, () => { s.gush(X + dx * .4, y, Z + dz * .4, 22, { dir: [dx, .25, dz], cone: .22, v: [4, 11] }); s.light(X, y, Z, 14, 3, .14, { p: 1 }); s.pool(X + dx * .9, Z + dz * .9, 1.0); }); soot(s, x, .8, z, 8, { v: [.4, 1.6], r: .3 });
    },
  },

  // the conjuror's oldest: a string of little flags, and another, and another, and where is he keeping them all
  'Rupture': {
    pal: [wine, rose], trail: false, snd: { cast: [['silk', .7, 1.2]], hit: [['slash', .6, 1.2], ['squelch', .5, 1.2], ['silk', .7, 1.4, .10], ['silk', .7, 1.6, .22], ['silk', .7, 1.8, .34], ['wet', .5, 1, .6]] },
    blow(s, b) {

      // Three slashes open at one incision and fan apart towards their tips.
      if (spare(s, 3)) for (let i = -1; i <= 1; i++) {
        const a = b.yaw + i * .23;
        s.strand('blood', u => .018 + .12 * Math.sin(Math.PI * u), u => {
          const d = b.r * (.42 + .61 * u), w = .58 * Math.sin(u * Math.PI);
          return [b.x + Math.sin(a) * d + Math.cos(a) * w, .37 + u * (1.15 + .46 * i), b.z + Math.cos(a) * d - Math.sin(a) * w];
        }, { c: i ? wine.c : rose.c, wait: (i + 1) * .032, draw: .085, life: .38, out: .23, bye: true });
      }

      const [dx, dz] = fwd(s, b.yaw), A = [b.x + dx * 1.5, 1.15, b.z + dz * 1.5], c = s.c, at = (v, t) => { const h = s.hand('L'), hx = h.x - dx * .1, hy = h.y + .25, hz = h.z - dz * .1; if (v <= 1) { const q = Math.sin(v * Math.PI) * .95; return [lerp(A[0], hx, v), lerp(A[1], hy, v) + q, lerp(A[2], hz, v)]; } const w = v - 1; return [hx - dx * w * 1.7 + dz * w * .8, Math.max(.35, hy + .25 * Math.sin(Math.min(1, w * 2) * Math.PI) - w * w * 1.5), hz - dz * w * 1.7 - dx * w * .8]; };
      s.strand('silk', .020, (u, t) => at(u * Math.min(1.9, t * 3.3), t), { life: .82, draw: 0, out: .1, c: mul(wine.c, .8), d: SILK });
      for (let i = 0; i < 9; i++) { let drop = null; const ph = rnd(0, 6), C = [[.56, .020, .040], [.66, .46, .40], [.34, .010, .028]][i % 3]; s.form('pennant', A[0], -9, A[2], .5, { mat: 'paper', d: C, c: [0, 0, 0], yaw: CAM + rnd(-.4, .4), life: 1.55, in: 0, out: .3, bye: 'burn', tick: (k, u, dt, t) => { const v = t * 3.3 - i * .215; if (v < .02) { k.y = -9; return; } if (t < .80) { const p = at(Math.min(v, 1.9), t); k.x = p[0]; k.y = p[1] + .03; k.z = p[2]; k.s = .40 * Math.min(1, .25 + v * 3); k.roll = Math.sin(t * 12 + ph) * .30; k.pitch = -.45 * Math.min(1, v) + Math.sin(t * 9 + ph) * .2; } else { drop ||= [rnd(-1, 1), rnd(.2, 1.4), rnd(-1, 1)]; drop[1] -= 5 * dt; if (k.y > .10) { k.x += drop[0] * dt; k.y += drop[1] * dt; k.z += drop[2] * dt; k.pitch = Math.min(1.45, k.pitch + dt * 5); } else k.y = .09; } } }); }
      s.every(.8, .06, () => { const p = at(rnd(0, 1.1), 0); s.gush(p[0], p[1] - .2, p[2], 1, { v: [.1, .6], s: [.04, .08] }); }); s.after(.02, () => s.arc('blood', { x: A[0], y: 1.2, z: A[2], yaw: b.yaw + 1.5, r: .55, w: .18, from: -60, to: 70, life: .3, c: mul(wine.c, .6), d: [.30, .008, .012] })); s.after(.9, () => s.pool(b.x + dx * .7, b.z + dz * .7, 1.0));
    },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 8, { dir: [-h.dx, .6, -h.dz], cone: .4, v: [2, 6] }); },
  },

  // the tailor's shears, one snip each way, and what they were dipped in
  'Mutilate': {
    pal: [venom, steel], trail: false, beat: .17, snd: { cast: [['~hiss', .7, 2400, 5600, .10, 4], ['anvil', .3, 2]], again: [['~hiss', .7, 2700, 6000, .09, 4], ['anvil', .3, 2.3]], hit: [['slash', .7, 1.2], ['squelch', .5, 1.4]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), w = (b.i + (s.turn | 0)) % 2 ? -1 : 1, K = 1.55, px = b.x + dx * .52, pz = b.z + dz * .52, y = 1.16, bank = w * .62, op = (t) => (t < .05 ? lerp(.2, .82, t / .05) : lerp(.82, .035, clamp((t - .05) / .06) ** 2));
      for (const m of [1, -1]) s.form('shearblade', px, y, pz, [m * K, K, K], { mat: 'metal', d: [.40, .42, .43], c: mul(venom.c, .16), life: .40, in: .02, how: 'fade', out: .15, bye: 'burn', tick: (k, u, dt, t) => { k.q = level(b.yaw, bank, -m * op(t)); k.x = px + dx * .25 * ease(clamp(t / .1)); k.z = pz + dz * .25 * ease(clamp(t / .1)); k.y = y + m * .015; } });
      s.after(.105, () => { const x = px + dx * 1.15, z = pz + dz * 1.15; for (const m of [1, -1]) { spit(s, x, y, z, 9, { dir: [dz * m * Math.cos(bank) + dx * .3, Math.sin(bank) * m + .3, -dx * m * Math.cos(bank) + dz * .3], cone: .3, v: [3, 7] }); s.strand('light', (u) => .05 * (1 - u), (u) => [x + dz * m * Math.cos(bank) * u * 1.1, y + m * Math.sin(bank) * u * 1.1, z - dx * m * Math.cos(bank) * u * 1.1], { life: .16, draw: .03, out: .1, p: 1, c: mul(steel.c, 1.2) }); } s.bits(T.flare, x, y, z, 1, { p: 1, v: 0, s: .5, s1: .1, life: .10 }); s.light(x, y, z, 14, 3, .12, { p: 1 }); }); s.every(.5, .05, () => { const f = rnd(.4, 1.5); s.one(T.drop, px + dx * f, y - .05, pz + dz * f, { c: mul(venom.c, .9), vy: -.5, g: 8, land: 2, s: rnd(.03, .06), life: .9 }); });
    },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 7, { dir: [h.dx, .5, h.dz], cone: .6 }); spit(s, h.x, h.y, h.z, 4); },
  },

  // four brass rings, and the thing they were looking for goes out at the back
  'Kidney Shot': {
    pal: [brass, wine], trail: false, snd: { cast: [['whoosh', .7, .9]], hit: [['hit', 1, .6], ['iron', .5, 1.6], ['squelch', .8, .7], ['gib', .6, 1.2, .05]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), y = 1.02, K = 1.4, R = (t) => lerp(.35, 1.18, clamp(t / .07) ** 1.6) - clamp((t - .40) / .2) * .5, roll = -Math.atan2(dx * RX + dz * RZ, dx * BX + dz * BZ); group(s, [['knuckles', { mat: 'metal', d: [.60, .37, .12], c: mul(brass.c, .10) }], ['knuckleteeth', { mat: 'bone', d: [.72, .64, .46], c: mul(wine.c, .10) }]], K, { life: .62, in: .02, how: 'fade', out: .14, bye: 'burn' }, (t) => ({ x: b.x + dx * R(t) - BX * .35, y: y + .35 + (t > .07 && t < .2 ? Math.sin(t * 110) * .015 : 0), z: b.z + dz * R(t) - BZ * .35, yaw: CAM, pitch: -.72, roll })); s.lamp(b.x + dx * 1.2 - BX * 1.2, 2.3, b.z + dz * 1.2 - BZ * 1.2, 9, 3, .6);
      const x = b.x + dx * 1.5, z = b.z + dz * 1.5; s.after(.065, () => {
        for (let i = 0; i < 4; i++) { const q = (i - 1.5) * .28; s.form('ring', x + dz * q, y + .05, z - dx * q, .17, { mat: 'plasma', dir: [dx, 0, dz], life: .34, in: .02, to: 1.9, out: .24, c: mul(brass.c, 1.1), d: brass.d }); } s.wave(x, z, .5, .18, .3, y); s.quake(.22); s.light(x, y, z, 16, 3.4, .14); s.bits(T.spark, x, y, z, 9, { dir: [-dx, .3, -dz], cone: .9, v: [3, 8], s: [.02, .05] });
        const V = [dx * 4.6 + rnd(-.6, .6), 3.4, dz * 4.6 + rnd(-.6, .6)]; let wet = 0; s.form('kidney', x + dx * .35, y + .05, z + dz * .35, .52, { mat: 'flesh', d: [.36, .022, .030], c: mul(wine.c, .14), v: V, g: 11, land: .16, spin: [7, 3, 5], life: 1.6, in: 0, out: .35, bye: 'burn', tick: (k, u, dt, t) => { if (t < .7 && k.y > .2) s.gush(k.x, k.y, k.z, 1, { v: [.1, .5], s: [.04, .09] }); else if (!wet) { wet = 1; s.gush(k.x, .15, k.z, 12, { flat: true, v: [1, 3] }); s.pool(k.x, k.z, .8); s.say([['squelch', .7, .8]], k.x, k.z); } } });
        s.gush(x + dx * .3, y, z + dz * .3, 20, { dir: [dx, .35, dz], cone: .3, v: [3, 9] });
      });
    },
  },

  // the whole shelf at once, thrown down round her feet: every bottle had a skull on the label
  'Envenom': {
    pal: [venom, ash], lead: .36, snd: { cast: [['whoosh', .5, 1.3], ['~tone', .1, 2100, 2080, .1, 'sine', .08]], land: [['glass', 1.1, 1], ['glass', .9, 1.3, .05], ['bubble', .8, .8, .15], ['bubble', .7, 1.1, .32], ['~hiss', .5, 3000, 900, .8, 1.5, .1]], hit: [['squelch', .3, 1.5]] },
    mark(s, x, z, r, lead) { const n = 9; s.ring(n, (a, i) => { const R = r * (i % 2 ? .82 : .55), sp = rnd(4, 9) * (i % 2 ? 1 : -1), T0 = lead * rnd(.9, 1); group(s, [['vial', { mat: 'ghost', d: [.05, .09, .06], c: [.26, .40, .30] }], ['vialfill', { mat: 'plasma', c: mul(venom.c, .30), d: venom.d, sz: [1, .45, 1] }]], .60, { life: T0, in: .04, out: 0 }, (t) => { const u = clamp(t / T0); return { x: x + Math.cos(a) * R * u, y: .95 + Math.sin(u * Math.PI) * 1.15 - u * .85, z: z + Math.sin(a) * R * u, yaw: a, pitch: t * sp, roll: t * 3 }; }); }); },
    land(s, x, z, r) {
      s.ring(9, (a, i) => { const R = r * (i % 2 ? .82 : .55), X = x + Math.cos(a) * R, Z = z + Math.sin(a) * R, q = rnd(.62, .95); s.sigil(X, Z, q, { rings: 0, fill: 'pool', life: rnd(1.7, 2.3), in: .14, how: 'grow', out: .7, spin: 0, c: mul(venom.c, .16), d: [.012, .038, .008] }); s.bits(T.splinter, X, .15, Z, 10, { c: [.40, .55, .45], add: .5, lit: 1, up: 1.4, v: [1.5, 5], s: [.03, .09], g: 13, land: 3, spin: 9, life: [.7, 1.4] }); spit(s, X, .15, Z, 10, { up: 1.6, v: [1.5, 5] }); s.after(.10 + rnd(0, .2), () => s.one(T.skull, X, .45, Z, { c: mul(venom.c, .45), vy: .9, s: .22, s1: .34, life: .7, rot: 0, spin: 0 })); s.strand('water', (u) => .055 * Math.sin(u * Math.PI) + .012, (u) => { const w = R * (1 - u * .8), b = a + u * .9 + Math.sin(u * 7 + i) * .10; return [x + Math.cos(b) * w, .06, z + Math.sin(b) * w]; }, { wait: .08, life: 1.5, draw: .5, out: .5, c: mul(venom.c, .55), d: mul(venom.d, .9) }); });
      s.every(1.4, .06, (() => { let i = 0; return () => { const a = (i++ * 4 % 9) / 9 * TAU, R = r * (i % 2 ? .82 : .55); s.one(T.bubble, x + Math.cos(a) * R + rnd(-.4, .4), .1, z + Math.sin(a) * R + rnd(-.4, .4), { c: mul(venom.c, .6), vy: rnd(.3, .9), s: rnd(.04, .11), life: rnd(.4, .8) }); }; })()); s.dust(x, .15, z, 10, { flat: true, r: [.5, r * .7], v: [.2, .8], c: [.06, .11, .035], a: [.2, .4], life: [1, 1.8] }); s.light(x, .8, z, 18, r * 1.6, .3);
    },
    hit(s, u, h) { spit(s, h.x, h.y, h.z, 8, { dir: [h.dx, .8, h.dz], cone: .7 }); },
  },

  // a list, in a neat hand. She crosses out as she goes
  'Vendetta': {
    pal: [wine, ivory], snd: { cast: [['~hiss', .4, 2400, 1400, .35, 2], ['thunder', .3, .5, .2], ['~tone', .4, 98, 92, 1.1, 'sawtooth', .15]] },
    bless(s) {
      const c = s.c, K = 1.5, N = 7, W = Array.from({ length: N }, () => [rnd(.10, .17), rnd(.05, .12)]), born = s.G.t, P0 = () => [c.x + BX * .62 - RX * .72, .62 + Math.sin(s.G.t * 1.3) * .05, c.z + BZ * .62 - RZ * .72], lean = () => Math.sin(s.G.t * .9) * .06;
      const words = W.flatMap(([a, b], i) => [['cube', { mat: 'ink', d: INK, c: [0, 0, 0], sz: [a, .020, .006], at: [-.17 + a / 2, .76 - i * .085, .035] }], ['cube', { mat: 'ink', d: INK, c: [0, 0, 0], sz: [b, .020, .006], at: [-.13 + a + b / 2, .757 - i * .085, .035] }]]); group(s, [['namelist', { mat: 'paper', d: IVORY, c: [0, 0, 0], how: 'tall', in: .25 }], ...words, ['waxseal', { mat: 'flesh', d: [.42, .015, .025], c: mul(wine.c, .15), sz: [.16, .16, .16], at: [.12, .145, .05] }]], K, { life: 0, in: .3, how: 'fade', out: .4 }, () => { const p = P0(); return { x: p[0], y: p[1], z: p[2], yaw: CAM + .22 + lean() }; });
      const strike = (i) => { if (s.over || i >= N) return; const y = .76 - i * .085 + .008, w = W[i][0] + W[i][1] + .09; s.strand('blood', (u) => .024 + .010 * Math.sin(u * 9), (u) => { const p = P0(), yaw = CAM + .22 + lean(), X = (-.20 + u * w) * K, f = .05 * K; return [p[0] + Math.cos(yaw) * X + Math.sin(yaw) * f, p[1] + (y + Math.sin(u * 5 + i) * .006 + u * .01) * K, p[2] - Math.sin(yaw) * X + Math.cos(yaw) * f]; }, { life: 0, draw: .14, out: .3, c: mul(wine.c, .9), d: [.50, .010, .020] }); const p = P0(); s.gush(p[0], p[1] + y * K, p[2], 3, { v: [.3, 1], s: [.03, .06] }); s.say([['~hiss', .35, 1800, 3600, .12, 3]]); }; strike.n = 0;
      s.sigil(c.x, c.z, 1.1, { at: c, rings: 1, band: 'dash', life: .9, in: .1, out: .5, c: mul(wine.c, .32) }); s.light(c.x, 1.2, c.z, 16, 4, .4); let e = .45; return (dt) => { if ((e -= dt) < 0) { e = 1.8; strike(strike.n++); } };
    },
    pulse(s) { const c = s.c; s.light(c.x, 1.2, c.z, 8, 3, .2); },
  },

  // she cut the rope of the chandelier and came down with it
  'Death from Above': {
    pal: [amber, wine], air: .68, high: 2.7, snd: { cast: [['jump', .6, 1.2], ['~hiss', .4, 1600, 700, .3, 2]], land: [['slam', 1.3, .7], ['glass', 1.2, .8], ['chime', .7, 1.4, .05], ['rattle', .9, 1, .1], ['gib', .7, .8]], hit: [['hit', .7, .7], ['squelch', .6, .8]] },
    up(s, x, z) {
      const A = .68, top = 5.6, K = 1.35, Y = (t) => lerp(top, .02, clamp((t - .22) / (A - .22)) ** 2.1), r0 = rnd(0, 6); thing(s, 't_chandelier', x, top, z, K, A + 1.35, (k, dt, t) => { k.y = Y(t); k.yaw = r0 + Math.sin(t * 4) * .15; const w = clamp((t - A) / .1); k.pitch = Math.sin(t * 9) * .08 * (1 - w) + w * .20; k.roll = w * .12; }, { out: .5 });
      s.strand('chain', .055, (u, t) => { const y = Y(t); return [x, lerp(y + 1.5 * K, top + 5, u) - (t > .22 ? 0 : 0), z]; }, { life: .24, draw: 0, out: .02, c: [.12, .10, .08], d: [.20, .16, .11] }); s.strand('chain', .055, (u, t) => { const y = Y(t + .22), l = Math.min(1.5, .8 + t * 2); return [x + Math.sin(u * 6 + t * 10) * .22 * u, y + (1.4 + u * l) * K, z + Math.cos(u * 5 + t * 12) * .20 * u]; }, { wait: .22, life: A - .24, draw: 0, out: .05, c: [.12, .10, .08], d: [.20, .16, .11] }); s.beam?.('beam', [x, top + 2.6, z], [x + .8, top + 2.9, z - .8], .06, { p: 1, c: steel.c, life: .12 });
      const l = s.lamp(x, top, z, 20, 6, A + .1); s.G.during(A, (dt, t) => { l.y = Y(t) + .5; for (let i = 0; i < 2; i++) { const a = rnd(0, TAU); s.one(T.flame, x + Math.cos(a) * .7 * K, Y(t) + .75 * K, z + Math.sin(a) * .7 * K, { c: mul(amber.c, 1.1), vy: 1.5, s: rnd(.10, .18), life: .3 }); } }); s.sigil(x, z, 1.7, { rings: 0, fill: 'pit', life: A, in: A, spin: .1, c: [.05, .03, .02], d: [.010, .007, .007], a: .55 });
    },
    land(s, x, z, r) {
      s.ring(13, (a, i) => { const v = rnd(2.2, 5.5), k = rnd(.24, .36); s.form('candle', x + Math.cos(a) * .8, .5, z + Math.sin(a) * .8, k, { mat: 'paper', d: [.62, .54, .40], c: [0, 0, 0], v: [Math.cos(a) * v, rnd(2.5, 5), Math.sin(a) * v], g: 15, land: .06, spin: [rnd(-8, 8), rnd(-4, 4), rnd(-8, 8)], life: rnd(1.3, 1.9), in: 0, out: .35, bye: 'burn', tick: (f, u, dt, t) => { if (Math.random() < dt * 9) s.one(T.flame, f.x, f.y + .1, f.z, { c: amber.c, vy: .8, s: .12, life: .28 }); } }); });
      s.sigil(x, z, r * .85, { rings: 0, fill: 'cracks', life: 1.5, in: .04, out: .6, spin: 0, c: mul(amber.c, .22), d: [.03, .02, .015] }); s.bits(T.ember, x, .6, z, 40, { flat: true, v: [2, 8], vy: [1, 6], g: 9, land: 3, s: [.02, .055], life: [.6, 1.4] }); s.bits(T.splinter, x, .4, z, 26, { c: [.75, .70, .62], add: .5, lit: 1, up: 1.3, v: [2, 7], s: [.03, .08], g: 13, land: 3, spin: 8, life: [.6, 1.3] }); s.gush(x, .5, z, 34, { flat: true, v: [3, 8], up: 1 }); s.pool(x, z, r * .9); s.dust(x, .15, z, 16, { flat: true, v: [2, 5] }); s.wave(x, z, 1, .3); s.light(x, .9, z, 46, r * 2.4, .35); for (let i = 0; i < 4; i++) { const [X, Z] = s.spot(x, z, r * .9); s.after(rnd(.1, .4), () => s.every(.8, .12, () => s.one(pick([21, 22, 23, 24]), X + rnd(-.1, .1), .12, Z + rnd(-.1, .1), { c: mul(amber.c, .9), vy: rnd(.8, 1.6), s: rnd(.14, .24), life: .35 }))); }
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 12, { v: [2, 7] }); },
  },

  // ================================================================================================ Subtlety
  // she runs, and leaves herself behind at every third step, cut out of the dark
  'Shadowstrike': {
    pal: [dusk, wine], go: .24, trail: false, snd: { cast: [['~hiss', .6, 500, 2600, .22, 1]], land: [['slash', .6, 1.1]], hit: [['slash', .7, 1], ['squelch', .3, 1.2]] },
    leave(s, x, z) { s.q0 = { x, z, d: 9, a: [x, 1.12, z] }; soot(s, x, .7, z, 8, { v: [.3, 1.4], r: .3 }); },
    run(s, dt, t) { const c = s.c, q = s.q0; if (Math.hypot(c.x - q.x, c.z - q.z) > .95 || q.d === 9) { q.d = 0; q.x = c.x; q.z = c.z; const m = Math.random() < .5 ? 1 : -1; s.form('cutrunner', c.x, .02, c.z, 1.8, { mat: 'ink', d: INK, c: mul(dusk.c, 1.1), yaw: c.yaw, life: .92, in: 0, out: .28, bye: 'burn', tick: (k, u, d2, a) => { const w = clamp((a - .30) / .26) ** 2; k.roll = m * w * HALF * .97; k.y = .02 + w * .03; } }); } if (Math.random() < .7) soot(s, c.x, rnd(.2, 1.4), c.z, 1, { v: [.1, .5] }); },
    arrive(s, x, z) { const A = s.q0.a, [dx, dz] = fwd(s); s.strand('light', (u) => .055 * Math.sin(u * Math.PI) ** .5, (u) => [lerp(A[0], x + dx * .8, u), 1.12, lerp(A[2], z + dz * .8, u)], { life: .42, draw: .05, out: .3, p: 1, c: mul(wine.c, 1.4), d: wine.d }); s.arc('smoke', { x, z, y: 1.1, r: 1.9, w: .8, from: 100, to: -70, roll: .3, life: .34, c: mul(dusk.c, .5), d: [.02, .012, .018] }); s.gush(x + dx * .7, 1.1, z + dz * .7, 12, { dir: [dx, .3, dz], cone: .3, v: [4, 9] }); s.dust(x, .1, z, 6, { flat: true, dir: [dx, .1, dz], cone: .8, v: [1, 4] }); },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 7, { dir: [h.dz, .4, -h.dx], cone: .4, v: [2, 7] }); },
  },

  // somebody puts the candle out. After that there is only the smell of the wick
  'Stealth': {
    pal: [ash, amber], snd: { cast: [['whisper', .7, 1], ['~hiss', .5, 5000, 1200, .22, 2, .26], ['iron', .3, 1.8, .24]] },
    bless(s) {
      const c = s.c, [x, z] = [c.x - BX * .35 + RX * .85, c.z - BZ * .35 + RZ * .85], K = 1.25, L = { life: 1.15, in: .04, out: .22, bye: 'burn' }; s.form('candle', x, 0, z, K, { mat: 'paper', d: IVORY, c: [0, 0, 0], ...L, how: 'rise', life: .95 }); s.form('flameTongue', x, K * .98, z, [.26, .46, .26], { mat: 'plasma', p: 1, life: .27, in: .05, out: .03, bye: 'grow', tick: (k, u, dt, t) => { k.roll = Math.sin(t * 20) * .10; } }); const l = s.lamp(x, 1.7, z, 20, 5, .27, { p: 1 }); s.form('snuffer', x, 0, z, .80, { mat: 'metal', d: BRASS, c: mul(amber.c, .14), ...L, how: 'fade', tick: (k, u, dt, t) => { const e = clamp((t - .06) / .20) ** 2, o = clamp((t - .72) / .3); k.y = lerp(2.5, K * .62, e) + ease(o) * .9; k.roll = (1 - e) * .5 + o * .3; } });
      s.after(.27, () => { soot(s, c.x, .8, c.z, 16, { r: .5, v: [.3, 1.4], life: [.8, 1.6], s: [.3, .6], s1: [.8, 1.4] }); s.wave(c.x, c.z, -.5, .3, .5); for (let i = 0; i < 2; i++) s.strand('smoke', (u) => .03 + u * .10, (u, t) => [x + Math.sin(u * 7 - t * 4 + i * 2) * .16 * u, K + .1 + u * (.5 + t * 1.1), z + Math.cos(u * 6 - t * 3 + i) * .16 * u], { life: 1.4, draw: .4, out: .6, c: [.44, .40, .42], d: [.16, .14, .15] }); });
      s.after(.35, () => { if (s.over) return; s.sigil(c.x, c.z, .95, { at: c, rings: 0, fill: 'pit', life: 0, in: .5, out: .5, spin: .5, c: [.03, .02, .03], d: [.008, .006, .008], a: .7 }); for (let i = 0; i < 2; i++) s.strand('smoke', .10, (u, t) => { const a = u * 2.6 + t * (i ? -.9 : 1.1) + i * 3; return [c.x + Math.cos(a) * (.55 + i * .12), .12 + i * .22 + Math.sin(u * 5 + t) * .06, c.z + Math.sin(a) * (.55 + i * .12)]; }, { life: 0, soft: true, draw: .4, out: .5, c: [.10, .08, .10], d: [.03, .022, .03] }); }); const v = s.hand('R').clone(); let e = 0, w = 1.0, X = c.x, Z = c.z; return (dt) => { if (Math.hypot(c.x - X, c.z - Z) > .55) { X = c.x; Z = c.z; soot(s, X, .12, Z, 2, { flat: true, v: [.1, .5], s: [.2, .3], s1: [.4, .7] }); } if ((w -= dt) < 0) { w = rnd(1.4, 2.4); const p = c.body.at('head', v), S = Math.sin(c.yaw), C = Math.cos(c.yaw); for (const m of [.045, -.045]) s.one(T.flare, p.x + S * .13 + C * m, p.y + .06, p.z + C * .13 - S * m, { p: 1, s: .16, s1: .02, life: .26, rot: 0 }); } };
    },
  },

  // face powder, a great deal of it, and something under the rose
  'Choke Powder': {
    pal: [blush, ash], snd: { cast: [['chest', .4, 2]], land: [['~hiss', .9, 700, 2600, .30, .8], ['whoosh', .6, .5]], hit: [['~hiss', .4, 900, 500, .18, 3]] },
    hex(s, x, z, r) {
      const c = s.c, [dx, dz] = fwd(s), X = x + dx * .55, Z = z + dz * .55, yaw = c.yaw, K = 1.05, y = .50, open = (t) => ease(clamp((t - .02) / .10)) * 2.1; s.form('tinbase', X, y, Z, K, { mat: 'metal', d: BRASS, c: mul(blush.c, .10), yaw, life: .8, in: .03, how: 'pop', out: .2, bye: 'burn' }); s.form('tinlid', X, y, Z, K, { mat: 'metal', d: BRASS, c: mul(blush.c, .10), yaw, life: .8, in: .03, out: .2, bye: 'burn', tick: (k, u, dt, t) => { k.x = X - dx * .36 * K; k.z = Z - dz * .36 * K; k.y = y + .24 * K; k.pitch = -open(t); } });
      s.form('dome', X, y + .10 * K, Z, [.43 * K, .13 * K, .30 * K], { mat: 'paper', d: [.72, .38, .42], c: [0, 0, 0], yaw, life: .8, in: .05, out: .2, bye: 'burn' }); const puff = [[.95, .50, .55], [.80, .34, .42], [1.0, .74, .70]]; s.after(.05, () => { for (let i = 0; i < 4; i++) s.after(i * .07, () => { s.ring(9, (a) => { const q = r * (.25 + i * .22); s.dust(x + Math.cos(a) * q * .4, .35 + rnd(0, .5), z + Math.sin(a) * q * .4, 1, { dir: [Math.cos(a), .22, Math.sin(a)], cone: .25, v: [r * 1.4, r * 2.2], d: 2.8, c: pick(puff), a: [.45, .75], s: [.35, .6], s1: [.9, 1.5], life: [.9, 1.8] }); }, i * .3); s.bits(T.mote, x, .8, z, 12, { flat: true, v: [1, r * 2], vy: [.4, 2.4], d: 1.5, g: .6, c: mul(blush.c, .9), s: [.02, .05], life: [.9, 1.9] }); }); s.form('funnel', X, y + .15, Z, [.5, 1.1, .5], { mat: 'smoke', d: [.50, .22, .26], c: blush.c, life: .5, in: .06, how: 'tall', out: .3, a: .8 }); });
      for (let i = 0; i < 5; i++) s.strand('smoke', (u) => .30 * Math.sin(u * Math.PI) + .02, (u, t) => { const a = i * 1.257 + u * 1.7 + t * .9, R = r * (.15 + u * .8) * ease(clamp(t / .5)); return [x + Math.cos(a) * R, .35 + Math.sin(u * 5 + i * 2) * .22 + u * .3, z + Math.sin(a) * R]; }, { life: 1.3, draw: .2, out: .9, a: .5, c: [.62, .34, .36], d: [.36, .14, .18] }); s.sigil(x, z, r, { rings: 0, fill: 'ash', life: 2.4, in: .4, out: 1, spin: 0, c: mul(blush.c, .25), d: [.12, .05, .06], a: .7 }); s.light(x, 1, z, 14, r * 1.4, .3);
    },
    hexed(s, u) { const v = s.hand('R').clone(); s.every(1.6, .16, () => { if (u.dead) return; const p = headOf(u, v); const q = u.yaw || 0; s.dust(p.x + Math.sin(q) * .15, p.y - .05, p.z + Math.cos(q) * .15, 2, { dir: [Math.sin(q), -.1, Math.cos(q)], cone: .5, v: [.3, 1.2], c: [.95, .46, .52], a: [.5, .8], s: [.12, .2], s1: [.3, .5], life: [.5, .9] }); }); },
  },

  // a full purse, swung by its strings. He may keep the change
  'Cheap Shot': {
    pal: [rose, brass], trail: false, snd: { cast: [['whoosh', .7, .8], ['coin', .3, .8]], hit: [['hit', 1, .7], ['coin', .8, 1], ['coin', .7, 1.3, .06], ['coin', .6, .9, .13], ['rattle', .5, 2.4, .1]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), px = b.x + dx * .45, pz = b.z + dz * .45, py = 1.18, L = .92, A = .13, th = (t) => lerp(-3.0, .42, clamp(t / A) ** 1.5) + (t > A ? Math.sin((t - A) * 14) * .3 * Math.exp(-(t - A) * 5) : 0), pt = (t, q = 1) => { const a = th(t); return [px + dx * Math.cos(a) * L * q, py + Math.sin(a) * L * q, pz + dz * Math.cos(a) * L * q]; };
      s.form('purse', px, py, pz, .95, { mat: 'flesh', d: LEATHER, c: mul(brass.c, .08), life: .42, in: .01, out: .16, bye: 'burn', tick: (k, u, dt, t) => { const p = pt(t), a = th(t); k.x = p[0]; k.y = p[1]; k.z = p[2]; k.dir = [-dx * Math.cos(a), -Math.sin(a) + .001, -dz * Math.cos(a)]; k.s = t > A ? [1.0, .95 - clamp((t - A) / .12) * .4, 1.0] : .95; } }); thread(s, () => { const h = s.hand('R'); return [h.x, h.y, h.z]; }, (t) => pt(t, 1), { life: .42, draw: 0, out: .1, w: .018, c: mul(rose.c, .7) });
      s.arc('gold', { x: px, y: py, z: pz, yaw: b.yaw, roll: HALF, r: L + .24, w: .42, from: -150, to: 28, life: .24, c: mul(brass.c, .5), d: mul(brass.d, .6) });
      s.after(A, () => { const p = pt(A); for (let i = 0; i < 14; i++) s.form('coin', p[0], p[1], p[2], rnd(.13, .19), { mat: 'metal', d: [.62, .40, .12], c: mul(brass.c, .3), v: [dx * rnd(-1, 4) + rnd(-2.4, 2.4), rnd(1.5, 6), dz * rnd(-1, 4) + rnd(-2.4, 2.4)], g: 14, land: .03, spin: [rnd(-16, 16), rnd(-9, 9), rnd(-16, 16)], life: rnd(1.2, 1.9), in: 0, out: .25 }); s.bits(T.coin, p[0], p[1], p[2], 18, { p: 1, v: [2, 7], up: 1.3, g: 13, land: 3, s: [.04, .08], spin: 9, life: [.6, 1.2] }); s.bits(T.flare, p[0], p[1], p[2], 1, { p: 1, v: 0, s: .9, s1: .2, life: .11 }); s.light(p[0], p[1], p[2], 20, 3.6, .16, { p: 1 }); s.quake(.2); s.wave(p[0], p[2], .5, .2, .3, p[1]); });
    },
    hit(s, u) { const v = s.hand('R').clone(); for (let i = 0; i < 4; i++) s.form('coin', u.x, -9, u.z, .16, { mat: 'metal', d: [.62, .40, .12], c: mul(brass.c, .5), life: 1.3, in: .1, out: .2, wait: .1, tick: (k, _, dt, t) => { const p = headOf(u, v), a = i * TAU / 4 + t * 5; k.x = p.x + Math.cos(a) * .34; k.y = p.y + .34 + Math.sin(a * 2) * .04; k.z = p.z + Math.sin(a) * .34; k.pitch = t * 9 + i; k.yaw = a; } }); },
  },

  // there was always a door there. It opens for her, and the other end of it opens somewhere worse
  'Shadowstep': {
    pal: [wine, smoke], trail: false, snd: { cast: [['wood', .5, 1.5], ['~tone', .2, 420, 300, .22, 'sawtooth']], land: [['gate', .5, 1.6], ['hit', .8, .5], ['wood', .9, .7], ['~hiss', .6, 300, 1400, .5, 1]], hit: [['hit', .5, .8]] },
    leave(s, x, z) { door(s, x, z, CAM + .35, 2.1, .72, (t) => (t < .22 ? 1.9 - clamp((t - .10) / .10) ** 2 * 1.9 : 0), { in: .05 }); s.after(.20, () => { s.dust(x, .4, z, 7, { v: [.5, 1.8] }); s.quake(.12, x, z); s.say([['wood', .8, .8]], x, z); }); soot(s, x, .8, z, 5, { v: [.2, .9] }); },
    arrive(s, x, z) { door(s, x + BX * .72, z + BZ * .72, CAM - .30, 2.25, .95, (t) => (t < .7 ? ease(clamp(t / .06)) * 2.35 + Math.sin(t * 30) * .10 * Math.exp(-t * 9) : 2.35 * (1 - clamp((t - .7) / .1) ** 2)), { in: .03 }); s.after(.79, () => { s.say([['wood', .8, .9]], x, z); }); },
    land(s, x, z, r) { const a0 = CAM - .30; for (let i = 0; i < 9; i++) { const q = a0 + (i - 4) * .20, l = r * rnd(.75, 1.05); s.strand('smoke', (u) => .30 * (1 - u * .6), (u, t) => { const e = ease(clamp(t / .28)); return [x + BX * .5 + Math.sin(q) * u * l * e * 1.2 + Math.cos(q) * Math.sin(u * 6 + i) * .10, .10 + .10 * Math.sin(u * 4 + i), z + BZ * .5 + Math.cos(q) * u * l * e * 1.2]; }, { life: .95, draw: 0, out: .5, c: [.09, .03, .05], d: [.018, .008, .014] }); } s.sigil(x, z, r, { rings: 1, fill: 'pit', life: .8, in: .10, out: .45, spin: 1.2, c: mul(wine.c, .35), d: [.012, .006, .010], a: .8 }); s.bits(T.splinter, x + BX * .5, 1, z + BZ * .5, 16, { c: LACQUER, add: 0, lit: 1, dir: [-BX, .5, -BZ], cone: .8, v: [2, 7], g: 13, land: 3, spin: 9, s: [.04, .10] }); soot(s, x, .3, z, 14, { flat: true, v: [2, 5] }); s.wave(x, z, .9, .3); s.light(x, 1.1, z, 24, r * 1.6, .25); s.quake(.25, x, z); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 7, { dir: [h.dx, .4, h.dz], cone: .5 }); },
  },

  // a string of dancers cut out of one sheet of black paper: fold, snip, and unfold
  'Shadow Dance': {
    pal: [dusk, rose], snd: { cast: [659, 784, 988, 784, 1175, 988].map((f, i) => ['~tone', .16, f, f * .995, .5, 'sine', i * .11]).concat([['~hiss', .4, 3000, 6000, .10, 4], ['silk', .5, 1.2, .1]]) },
    bless(s) {
      const c = s.c, n = 9, R = 1.62, K = .66, low = (a) => 1 - .52 * clamp((-Math.sin(a) * BX - Math.cos(a) * BZ) * 1.6), w = () => s.G.t * .9, op = (t) => ease(clamp(t / .55)), born = s.G.t, ang = (i, t) => 2.4 + w() + (i - (n - 1) / 2) / n * TAU * op(t), hop = (i) => Math.abs(Math.sin(s.G.t * 4.2 + i * HALF)) * .10; for (let i = 0; i < n; i++) s.form('cutdancer', c.x, 0, c.z, K, { mat: 'ink', d: INK, c: mul(dusk.c, 1.3), life: 0, in: .1, out: .4, how: 'tall', bye: 'burn', tick: (k, u, dt, t) => { const a = ang(i, t); k.x = c.x + Math.sin(a) * R; k.z = c.z + Math.cos(a) * R; k.y = .03 + hop(i); k.yaw = a; const q = low(a); k.s = [i % 2 ? -K : K, K * q, K]; k.pitch = (1 - q) * .9; k.roll = Math.sin(s.G.t * 4.2 + i * HALF) * .07; } });
      s.strand('silk', .018, (u, t) => { const i = u * (n - 1), a = ang(i, t), f = i % 1; return [c.x + Math.sin(a) * R * 1.01, .03 + K * .80 * low(a) + hop(Math.round(i)) - Math.sin(f * Math.PI) * .12, c.z + Math.cos(a) * R * 1.01]; }, { life: 0, draw: 0, out: .3, c: mul(wine.c, .9), d: SILK }); const l = s.lamp(c.x, 1.0, c.z, 6, 3, 0, { p: 1 }); s.bits(T.petal, c.x, 1, c.z, 10, { c: [.02, .015, .02], add: 0, lit: 1, v: [1, 3], s: [.04, .08], spin: 5, life: [.6, 1.2] }); return () => { l.x = c.x; l.z = c.z; };
    },
    pulse(s) { const c = s.c; s.sigil(c.x, c.z, 1.2, { rings: 1, life: .4, in: .03, to: 1.6, how: 'fade', out: .25, c: mul(dusk.c, .5) }); },
  },

  // the ace of spades, face up. Everybody at the table knows what that means
  'Marked for Death': {
    pal: [ivory, wine], snd: { cast: [['~hiss', .4, 3000, 5200, .10, 3]], land: [['hit', .8, .5], ['~tone', .5, 82, 78, 1.2, 'triangle'], ['~tone', .3, 87, 83, 1.2, 'triangle']], hit: [['~hiss', .3, 2600, 4200, .08, 4]] },
    hex(s, x, z, r) {
      const K = r * 1.12, L = .13; group(s, [['playcard', { mat: 'paper', d: IVORY, c: [0, 0, 0] }], ['spadesign', { mat: 'ink', d: INK, c: mul(wine.c, .10) }]], K, { life: 2.1, in: .04, how: 'fade', out: .5, bye: 'burn' }, (t) => { const e = clamp(t / L), b = t > L ? Math.exp(-(t - L) * 9) * Math.abs(Math.sin((t - L) * 26)) * .10 : 0; return { x, y: lerp(3.2, .045, e * e) + b, z, yaw: CAM - .16 + (1 - e) * .9, pitch: -HALF + (1 - e) * .8 + b * .4 }; });
      s.after(L, () => { s.ring(16, (a) => s.dust(x + Math.cos(a) * r * .4, .1, z + Math.sin(a) * r * .5, 1, { dir: [Math.cos(a), .1, Math.sin(a)], cone: .2, v: [2, 4] })); s.quake(.24, x, z); s.wave(x, z, .5, .3, .4, .2); s.sigil(x, z, r, { y: .09, rings: 1, band: 'dash', life: 1.6, in: .1, out: .5, spin: .2, c: mul(wine.c, .40) }); s.light(x, 1.2, z, 16, r * 1.6, .3, { p: 1 }); });
    },
    hexed(s, u, d) {
      const v = s.hand('R').clone(), T0 = Math.min(d || 4, 5), k0 = u.scale || 1; group(s, [['playcard', { mat: 'paper', d: IVORY, c: [0, 0, 0] }], ['spadesign', { mat: 'ink', d: INK, c: mul(wine.c, .10) }], ['cardback', { mat: 'paper', d: [.42, .02, .035], c: [0, 0, 0] }]], .52 * k0, { life: T0, in: .15, how: 'pop', out: .3, wait: .1 }, (t) => { const p = headOf(u, v); return { x: p.x, y: p.y + (.72 + Math.sin(t * 2.4) * .04) * k0 + (u.dead ? -9 : 0), z: p.z, yaw: CAM + Math.sin(t * 1.9) * .9 }; });
      thread(s, () => { const p = headOf(u, v); return [p.x, p.y + .46 * k0, p.z]; }, () => [u.x, u.dead ? -5 : 1.0 * k0, u.z], { life: T0, wait: .1, draw: .1, out: .2, w: .014 });
    },
  },

  // black cloth, lined with red, thrown round her once and let fall; it stays about her knees and will not let anything through
  'Cloak of Shadows': {
    pal: [smoke, wine], snd: { cast: [['wind', .5, .7], ['silk', .9, .5], ['~hiss', .6, 300, 900, .4, 1]], hit: [['block', .4, .6]] },
    bless(s) {
      const c = s.c, n = 9, o = { life: 0, in: .16, out: .4, bye: 'burn' }; for (let i = 0; i < n; i++) for (const q of [0, 1]) s.form('cloakfold', c.x, 0, c.z, 1, { ...o, mat: q ? 'flesh' : 'ink', d: q ? [.26, .010, .022] : INK, c: q ? mul(wine.c, .10) : mul(smoke.c, .9), how: 'fade', tick: (k, u, dt, t) => { const e = ease(clamp((t - .42) / .5)), g = c._cloak || 0, a = i / n * TAU + (1 - ease(clamp(t / .4))) * -3.4 + s.G.t * .35, open = clamp((-Math.sin(a) * BX - Math.cos(a) * BZ) * 2 + .5), H = lerp(1.95, .56, e) * lerp(1, .42, open) * Math.min(1, .3 + t * 5), R = lerp(.62, .92, e) + g * .25 - q * .045; k.x = c.x + Math.sin(a) * R; k.z = c.z + Math.cos(a) * R; k.y = .05 + g * .2; k.yaw = a; k.pitch = -(.05 + g * .5) - e * .10 - Math.sin(s.G.t * 2.3 + i * 1.7) * .05; k.s = [lerp(1.0, 1.35, e), H, 1.0]; } });
      s.sigil(c.x, c.z, 1.15, { at: c, rings: 0, fill: 'pit', life: 0, in: .4, out: .4, spin: -.4, c: mul(wine.c, .14), d: [.010, .006, .010], a: .8 }); soot(s, c.x, .5, c.z, 14, { flat: true, r: [.3, .8], v: [.4, 1.6] }); s.wave(c.x, c.z, -.4, .3, .4); c._cloak = 0; return (dt) => { c._cloak = Math.max(0, (c._cloak || 0) - dt * 2.5); if (Math.random() < dt * 5) { const a = rnd(0, TAU); soot(s, c.x + Math.cos(a) * .8, .12, c.z + Math.sin(a) * .8, 1, { v: [.1, .3], s: [.2, .3], s1: [.4, .7] }); } };
    },
    pulse(s) { s.c._cloak = 1; soot(s, s.c.x, .5, s.c.z, 6, { flat: true, v: [1, 2.6] }); },
  },

  // a hatch in the floor under each of them, and somebody waiting under it
  'Secret Technique': {
    pal: [wine, brass], beat: .11, lead: .26, snd: { cast: [['wood', .4, 1.8]], land: [['wood', .8, .8], ['slash', .7, .8]], hit: [['squelch', .7, .8]] },
    mark(s, x, z, r, lead, i) {
      const K = 1.18, yaw = CAM + [.2, -.35, .5, -.1][i % 4], S = Math.sin(yaw), C = Math.cos(yaw), life = 1.12, base = { life, in: .05, how: 'fade', out: .16, bye: 'burn', yaw }; s.form('hatchrim', x, .02, z, K, { ...base, mat: 'paper', d: WOOD, c: [0, 0, 0] }); s.form('cube', x, .025, z, [K * .92, .02, K * .92], { ...base, mat: 'void', d: [.10, .006, .02], c: mul(wine.c, .10) }); const a = (t) => (t < .8 ? ease(clamp((t - .09) / .13)) * 1.95 : 1.95 * (1 - clamp((t - .8) / .10) ** 2)); s.form('hatchlid', x - S * .44 * K, .06, z - C * .44 * K, K, { ...base, mat: 'paper', d: LACQUER, c: [0, 0, 0], tick: (k, u, dt, t) => { k.pitch = -a(t); } }); s.after(.10, () => soot(s, x, .1, z, 5, { up: 1.5, v: [.6, 2] })); s.after(.9, () => { s.say([['wood', .5, .9]], x, z); s.dust(x, .1, z, 5, { flat: true, v: [1, 2.4] }); });
    },
    land(s, x, z, r, i) {
      const life = .60, Y = (t) => lerp(-1.6, .06, ease(clamp(t / .07))) - clamp((t - .34) / .22) ** 2 * 1.7, l = rnd(-.10, .10); s.form('upfist', x, -2, z, 1.0, { mat: 'ink', d: INK, c: mul(wine.c, .55), life, in: 0, out: .05, yaw: CAM + 1, tick: (k, u, dt, t) => { k.y = Y(t); k.roll = l; } }); s.form('stiletto', x, -2, z, 1.45, { mat: 'metal', d: STEEL, c: mul(wine.c, .18), life, in: 0, out: .05, yaw: CAM, roll: l, tick: (k, u, dt, t) => { k.y = Y(t) + .72; } }); s.after(.05, () => { s.gush(x, 1.3, z, 18, { up: 1.8, v: [2, 6] }); s.light(x, .7, z, 16, 3.2, .18); s.pool(x, z, .8); });
    },
  },

  // ================================================================================================ Knives
  // the knife is hers, so there is a thread on it
  'Throwing Knife': {
    pal: [steel, rose], trail: false, snd: { cast: [['throw', .6, 1.4], ['~hiss', .3, 3600, 6400, .08, 4]], hit: [['arrowhit', .7, 1.1], ['slash', .3, 1.6]] },
    shot(s, q) { s.fly(q, 'throwknife', 1.0, { face: 'dir', mat: 'metal', d: STEEL, c: mul(steel.c, .15), in: .02, linger: .02 }); s.tail(q, 'light', .045, { n: 7, c: mul(steel.c, .5), d: steel.d }); const k = thread(s, () => { const h = s.hand('R'); return [h.x, h.y, h.z]; }, () => [q.x, q.y, q.z], { life: 0, draw: 0, sag: (t) => (q.gone ? (q.z0 = (q.z0 || 0) + .035) : Math.sin(t * 30) * .05), w: .020, p: 1, c: mul(wine.c, .8) }); s.G.during(2, () => { if (q.gone && !k.gone) s.G.fx.r.remove(k, .28); }, () => { if (!k.gone) s.G.fx.r.remove(k, .1); }); },
    die(s, q) { const v = Math.hypot(q.vx, q.vz) || 1, dx = q.vx / v, dz = q.vz / v; s.form('throwknife', q.x - dx * .2, q.y, q.z - dz * .2, 1.0, { mat: 'metal', d: STEEL, c: mul(steel.c, .15), dir: [dx, -.08, dz], life: .36, in: 0, out: .12, bye: 'burn', tick: (k, u, dt, t) => { const b = clamp((t - .16) / .2); k.x = q.x - dx * (.2 + b * b * 2.4); k.z = q.z - dz * (.2 + b * b * 2.4); } }); s.bits(T.spark, q.x, q.y, q.z, 5, { dir: [-dx, .4, -dz], cone: .7, v: [2, 6], s: [.02, .04] }); },
    wall(s, q) { this.die(s, q); s.chips(q.x, q.y, q.z, 4); },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 7, { dir: [h.dx, .3, h.dz], cone: .3, v: [3, 7] }); },
  },

  // a lady's fan that opens all the way round. The ribs were never ivory
  'Fan of Knives': {
    pal: [rose, steel], trail: false, fast: 15, snd: { cast: [['~hiss', .7, 1800, 5200, .16, 2], ['rattle', .7, 2, .02]], land: [], hit: [['slash', .4, 1.5], ['arrowhit', .4, 1.4]] },
    from(s) { return s._vf ||= { x: s.c.x, y: 1.05, z: s.c.z }; },
    shot(s, q) {
      if (!q.i) { const c = s.c, x = c.x, z = c.z, o = { life: .52, in: 0, out: .24, bye: 'burn' }; s.form('cockade', x, 1.02, z, 1, { ...o, mat: 'paper', d: [.46, .022, .045], c: [0, 0, 0], tick: (k, u, dt, t) => { const e = .25 + ease(clamp(t / .10)) * 1.45; k.s = [e, 1.1, e]; k.yaw = c.yaw + t * 1.2; k.y = 1.02 - t * .5; } }); s.sigil(x, z, 1.7, { y: 1.05, rings: 2, spokes: 10, life: .28, in: .06, out: .15, spin: .4, c: mul(steel.c, .4) }); s.after(.18, () => { s.bits(T.petal, x, 1, z, 26, { c: [.44, .03, .05], add: 0, lit: 1, flat: true, r: [.4, 1.5], v: [1, 3.4], vy: [0, 2], g: 3, land: 2, s: [.05, .12], spin: 6, life: [.8, 1.6] }); }); s.light(x, 1.1, z, 18, 4, .16, { p: 1 }); s.wave(x, z, .5, .22, .3, 1); }
      s.fly(q, 'glb:kris_dagger', 1.05, { face: 'dir', back: .45, mat: 'metal', d: STEEL, c: mul(rose.c, .20), in: .03 }); s.tail(q, 'silk', .040, { n: 7, c: mul(rose.c, .7), d: SILK });
    },
    die(s, q) { s.bits(T.spark, q.x, q.y, q.z, 4, { p: 1, v: [1, 4], s: [.02, .04] }); },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 5, { dir: [h.dx, .3, h.dz], cone: .4, v: [2, 6] }); },
  },

  // one needle, one thread. When it stops they are all sewn to each other, and then she pulls
  'Ricochet Blade': {
    pal: [wine, steel], trail: false, snd: { cast: [['throw', .6, 1.1], ['~hiss', .4, 4000, 7000, .1, 4]], hit: [['ricochet', .4, 1.3], ['slash', .5, 1.4]] },
    shot(s, q) { const h = s.hand('R'), N = s.nodes = [[h.x, h.y, h.z]]; s.web = []; s.fly(q, 'sewneedle', 1.15, { face: 'dir', mat: 'metal', d: [.95, .96, 1.0], c: mul(steel.c, .5), in: .02, linger: .02 }); const run = thread(s, () => N[N.length - 1], () => [q.x - q.vx * .035, q.y, q.z - q.vz * .035], { life: 0, draw: 0, sag: .05, w: .022 }); s.run = run; let e = 0; s.G.during(4, (dt) => { if (q.gone) return; if ((e += dt) > .03) { e = 0; s.one(T.flare, q.x + q.vx * .035, q.y, q.z + q.vz * .035, { p: 1, s: .22, s1: .04, life: .10 }); } }); },
    turn(s, q) { const N = s.nodes, a = N[N.length - 1], b = [q.x, q.y, q.z]; N.push(b); s.web.push(thread(s, a, b, { life: 2.6, draw: 0, out: .12, w: .022, sag: (t) => (s.taut ? 0 : .10 + .05 * Math.sin(t * 5)) })); s.bits(T.spark, q.x, q.y, q.z, 8, { p: 1, v: [2, 7], s: [.02, .05] }); s.light(q.x, q.y, q.z, 12, 3, .12, { p: 1 }); },
    die(s, q) { const N = s.nodes, a = N[N.length - 1], b = [q.x, q.y, q.z]; s.G.fx.r.remove(s.run, .02); N.push(b); s.web.push(thread(s, a, b, { life: 2.6, draw: 0, out: .12, w: .022, sag: () => (s.taut ? 0 : .10) })); s.after(.16, () => { s.taut = true; s.say([['~tone', .3, 700, 1500, .12, 'triangle'], ['~hiss', .5, 3000, 7000, .12, 3], ['squelch', .5, 1.2, .08]], b[0], b[2]); for (const k of s.web) { k.c = mul(wine.c, 2.4); k.w = .035; } s.after(.09, () => { for (const k of s.web) s.G.fx.r.remove(k, .10); for (let i = 1; i < N.length; i++) for (let j = 0; j < 4; j++) { const u = rnd(.1, 1); s.gush(lerp(N[i - 1][0], N[i][0], u), lerp(N[i - 1][1], N[i][1], u), lerp(N[i - 1][2], N[i][2], u), 2, { v: [.5, 3] }); } }); }); },
    hit(s, u, h) { s.gush(h.x, h.y + .1, h.z, 8, { dir: [h.dx, .4, h.dz], cone: .4, v: [2, 7] }); },
  },

  // the kitchen drawer, upside down
  'Rain of Daggers': {
    pal: [steel, ivory], lead: .30, snd: { cast: [['crate', .5, 1.6], ['rattle', .8, 2.2, .05]], land: [['anvil', .35, 2.4], ['~hiss', .3, 5000, 2500, .04, 4]], hit: [['arrowhit', .4, 1.2]] },
    over(s, x, z, r, dur) { s.sigil(x, z, r, { rings: 1, life: dur + .3, in: .15, out: .3, spin: .15, c: mul(steel.c, .14) }); s.lamp(x, 3.6, z, 16, r * 1.7, dur + 1.4, { p: 1 }); s.bits(T.splinter, x, 5, z, 16, { c: [.5, .5, .55], add: .3, lit: 1, v: [.5, 2], g: 9, land: 2, spin: 9, s: [.04, .08], life: 1.2 }); },
    mark(s, x, z, r, lead, i) { const n = i % 3, K = rnd(1.10, 1.30), tx = rnd(-.22, .22), tz = rnd(-.22, .22), sp = rnd(-5, 5), y1 = [.68, .48, .66][n] * K, life = lead + rnd(1.4, 2.0), o = { life, in: 0, out: .28, bye: 'burn', dir: [tx, -1, tz], roll: rnd(0, 6) }, go = (k, u, dt, t) => { const f = Math.max(0, 1 - t / lead); k.x = x - tx * f * 6; k.z = z - tz * f * 6; k.y = y1 + f * 6; if (t > lead) { const w = Math.sin((t - lead) * 60) * .10 * Math.exp(-(t - lead) * 7); k.dir = [tx + w, -1, tz + w]; } else k.roll += sp * dt; }; s.form(['carver', 'chopper', 'meatfork'][n], x, 6, z, K, { ...o, mat: 'flesh', d: [.25, .26, .31], c: mul(steel.c, .40), tick: go }); s.form('cutgrip', x, 6, z, [K * .82, K * .84, K * .82], { ...o, mat: 'paper', d: i % 2 ? [.20, .085, .040] : [.055, .030, .028], c: [0, 0, 0], tick: go }); s.strand('light', (u) => .030 * u, (u, t) => { const f = Math.max(0, 1 - t / lead), g = Math.min(1, f + .22 * (1 - u)); return [x - tx * g * 6, y1 + g * 6, z - tz * g * 6]; }, { life: lead + .05, draw: 0, out: .05, c: mul(steel.c, .4) }); },
    land(s, x, z, r, i) { s.bits(T.spark, x, .08, z, 5, { v: [1, 5], up: 1, s: [.02, .045] }); s.chips(x, .06, z, 4, { v: [1, 3] }); if (i % 5 === 2) { s.bits(T.splinter, x, .3, z, 16, { c: [.75, .72, .66], add: .15, lit: 1, up: 1.1, v: [1.5, 5], s: [.05, .12], g: 13, land: 3, spin: 8, life: [.8, 1.6] }); s.say([['glass', .5, .8]], x, z); } if (i % 4 === 0) s.light(x, .6, z, 8, 2.6, .12); },
    hit(s, u, h) { s.gush(h.x, 1.4, h.z, 8, { up: 1.2, v: [2, 5] }); },
  },

  // five darts of blown glass, each with a mouthful in it
  'Poisoned Volley': {
    pal: [venom, brass], trail: false, fast: 17, snd: { cast: [['~hiss', .6, 1200, 3800, .10, 2], ['~hiss', .4, 1400, 4200, .10, 2, .05]], hit: [['glass', .5, 1.6], ['squelch', .3, 1.6]] },
    shot(s, q) { const K = .92; s.fly(q, 'dartsteel', K, { face: 'dir', mat: 'metal', d: BRASS, c: mul(venom.c, .10), in: .02, linger: .02 }); s.fly(q, 'dartglass', K, { face: 'dir', mat: 'ghost', d: [.05, .09, .06], c: [.5, .75, .6], in: .02, linger: .02 }); s.fly(q, 'orb', [.15 * K, .27 * K, .15 * K], { face: 'dir', mat: 'plasma', c: mul(venom.c, .6), d: venom.d, in: .02, linger: .02 }); s.tail(q, 'light', .06, { n: 9, c: mul(venom.c, .5), d: venom.d }); const l = q.i % 2 ? null : s.lamp(q.x, q.y, q.z, 6, 2.4, 0); let e = 0; q.own = (dt) => { if (l) { l.x = q.x; l.y = q.y; l.z = q.z; } if ((e += dt) > .035) { e = 0; s.one(T.drop, q.x, q.y - .05, q.z, { c: mul(venom.c, .8), vy: -.4, g: 9, land: 2, s: rnd(.03, .06), life: .8 }); } }; q.off = () => { if (l) s.G.stage.lights.remove(l); }; s.G.during(3, () => { if (q.gone && q.off) { q.off(); q.off = null; } }, () => { q.off?.(); q.off = null; }); },
    move(s, q, dt) { q.own?.(dt); },
    die(s, q) { s.bits(T.splinter, q.x, q.y, q.z, 9, { c: [.4, .55, .45], add: .4, lit: 1, v: [1.5, 5], s: [.03, .07], g: 12, land: 3, spin: 9, life: [.5, 1] }); spit(s, q.x, q.y, q.z, 14, { v: [1, 4.5] }); s.bits(T.flare, q.x, q.y, q.z, 1, { c: mul(venom.c, .9), v: 0, s: .55, s1: .1, life: .10 }); s.light(q.x, q.y, q.z, 10, 2.6, .16); },
    wall(s, q) { this.die(s, q); },
    hit(s, u, h) { const v = s.hand('R').clone(); s.every(.9, .12, () => { if (!u.dead) s.one(T.bubble, u.x + rnd(-.25, .25), rnd(.6, 1.5), u.z + rnd(-.25, .25), { c: mul(venom.c, .6), vy: .5, s: rnd(.05, .10), life: .5 }); }); s.gush(h.x, h.y, h.z, 4, { dir: [h.dx, .3, h.dz], cone: .4 }); },
  },

  // the floor has razors in its cuffs too
  'Fangs of the Earth': {
    pal: [blush, wine], lead: .20, snd: { cast: [['stone', .5, 1.4]], land: [['~hiss', .9, 2600, 7000, .16, 3], ['anvil', .5, 1.6], ['anvil', .4, 1.9, .07], ['slash', .8, .7, .04], ['rattle', .5, 2, .5]], hit: [['slash', .5, .8], ['squelch', .5, 1]] },
    mark(s, x, z, r, lead) { s.sigil(x, z, r, { rings: 0, spokes: 13, fill: 'none', life: lead + .9, in: lead, out: .4, spin: 0, how: 'sweep', c: mul(wine.c, .35) }); s.ring(13, (a) => s.dust(x + Math.cos(a) * r * .7, .05, z + Math.sin(a) * r * .7, 1, { v: [.2, .8], s: [.12, .2], s1: [.3, .5] })); },
    land(s, x, z, r) {
      for (const [n, R, w, K, a0] of [[5, .34, 0, 1.75, .3], [9, .86, .05, 1.45, .1]]) s.ring(n, (a, i) => { const q = a + a0, X = x + Math.cos(q) * r * R, Z = z + Math.sin(q) * r * R, k0 = K * rnd(.9, 1.12), yw = -q, op = (t) => (t < .60 ? ease(clamp(t / .075)) * 1.12 - .12 * clamp((t - .075) / .08) : 1 - clamp((t - .60) / .11) ** 2); s.form('razorblade', X, .03, Z, k0, { mat: 'paper', d: [.50, .54, .64], c: [0, 0, 0], wait: w + i * .006, life: .78, in: 0, out: .06, yaw: yw, tick: (k, u, dt, t) => { k.roll = -(1 - op(t)) * HALF * 1.02 + op(t) * .30; k.y = .05 + (1 - op(t)) * -.02; } }); s.form('razoredge', X, .03, Z, k0, { mat: 'plasma', c: mul(steel.c, .8), d: steel.d, wait: w + i * .006, life: .74, in: 0, out: .04, yaw: yw, tick: (k, u, dt, t) => { k.roll = -(1 - op(t)) * HALF * 1.02 + op(t) * .30; k.y = .05 + (1 - op(t)) * -.02; } }); s.form('cube', X, .02, Z, [.34 * k0, .07, .15 * k0], { mat: 'metal', d: HORN, c: mul(wine.c, .10), wait: w, life: .85, in: .03, how: 'fade', out: .1, yaw: yw }); s.after(w + .03, () => { if (i % 2 === 0) s.gush(X, .9, Z, 4, { up: 1.6, v: [1, 5] }); s.chips(X, .05, Z, 3, { v: [1, 4] }); }); });
      s.bits(T.spark, x, .3, z, 22, { p: 0, flat: true, r: [.2, r * .8], v: [1, 4], vy: [2, 7], g: 11, s: [.02, .05] }); s.light(x, .9, z, 22, r * 1.8, .2); s.quake(.30, x, z); s.after(.70, () => { s.say([['rattle', .8, 1.7], ['wood', .4, 1.7]], x, z); s.gush(x, .5, z, 12, { flat: true, v: [1, 4] }); s.pool(x, z, r * .7); });
    },
    hit(s, u, h) { s.gush(h.x, .8, h.z, 12, { up: 2, v: [2, 7] }); },
  },

  // two coins, for the eyes. She pays in advance
  'Between the Eyes': {
    pal: [brass, ivory], trail: false, snd: { cast: [['~tone', .35, 2100, 2080, .5, 'sine'], ['~tone', .2, 4210, 4190, .35, 'sine'], ['whoosh', .4, 2.2, .04]], hit: [['coin', .8, .8], ['hit', .8, 1.1], ['bone', .7, 1.1]] },
    shot(s, q) { s.fly(q, 'coin', .52, { face: 'spin', mat: 'metal', d: [.66, .44, .14], c: mul(brass.c, .5), spin: [0, 0, 0], in: .02, rate: 40, linger: .02 }); s.tail(q, 'light', .10, { n: 16, c: mul(brass.c, 1.1), d: brass.d }); s.tail(q, 'light', .022, { n: 26, c: mul(ivory.c, 1.6), d: ivory.d, out: .3 }); const h = s.hand('R'); s.bits(T.flare, h.x, h.y, h.z, 1, { v: 0, s: .7, s1: .1, life: .12 }); s.form('ring', h.x, h.y, h.z, .16, { mat: 'plasma', dir: [q.vx, 0, q.vz], life: .2, in: .02, to: 3, out: .15, c: mul(brass.c, .8), d: brass.d }); },
    die(s, q) { s.bits(T.coin, q.x, q.y, q.z, 3, { v: [1, 3], g: 12, land: 3, s: [.05, .08], life: 1 }); },
    hit(s, u, h) {
      const v = s.hand('R').clone(), k0 = u.scale || 1; for (const m of [1, -1]) { let F = null; s.form('coin', u.x, -9, u.z, .25 * k0, { mat: 'metal', d: [.80, .55, .18], c: mul(brass.c, .5), life: 2.0, in: .07, how: 'slam', out: .25, tick: (k, _, dt, t) => { if (t < 1.05) { const p = headOf(u, v); k.x = p.x + RX * m * .15 * k0 - BX * .16; k.z = p.z + RZ * m * .15 * k0 - BZ * .16; k.y = p.y + .12 * k0; k.dir = [-BX, .55, -BZ]; } else { F ||= [RX * m * .8, 1.6, RZ * m * .8]; F[1] -= 14 * dt; k.y += F[1] * dt; if (k.y > .04) { k.x += F[0] * dt; k.z += F[2] * dt; k.dir = [Math.sin(t * 13), .5, Math.cos(t * 11)]; } else { k.y = .04; k.dir = [.05, 1, 0]; } } } }); }
      s.gush(h.x, 1.6 * k0, h.z, 16, { dir: [h.dx, .35, h.dz], cone: .18, v: [5, 12] }); s.wave(u.x, u.z, .5, .16, .3, 1.6); s.light(h.x, 1.6, h.z, 16, 3, .14);
    },
  },

  // the barber's sign comes up behind her, and the stripes go on turning after it has gone: a red one, a white one, and one that is ground to an edge
  'Razor Trance': {
    pal: [rose, ivory], snd: { cast: [['~hiss', .6, 3000, 6500, .12, 4], ['~hiss', .6, 3000, 6500, .12, 4, .2], ['~hiss', .6, 3200, 7000, .12, 4, .36], ['~tone', .3, 330, 440, .6, 'triangle', .1]] },
    bless(s) {
      const c = s.c, K = 2.1, X = c.x + BX * .85, Z = c.z + BZ * .85, L = { life: 1.7, in: .14, how: 'rise', out: .3, bye: 'burn' }; s.form('barberpole', X, 0, Z, K, { ...L, mat: 'paper', d: IVORY, c: [0, 0, 0], yaw: 0 }); s.form('barberstripe', X, 0, Z, K, { ...L, mat: 'flesh', d: [.46, .020, .035], c: mul(rose.c, .12), tick: (k, u, dt, t) => { k.yaw = t * 6; } });
      for (let i = 0; i < 3; i++) s.strand('silk', (u) => .075 * Math.sin(u * Math.PI) ** .4, (u, t) => { const a = u * 7.5 + s.G.t * 3.2 + i * TAU / 3, R = .60 + Math.sin(u * Math.PI) * .10; return [c.x + Math.cos(a) * R, .08 + u * 1.95, c.z + Math.sin(a) * R]; }, { life: 0, draw: .5, out: .4, wait: .15, c: mul(i === 1 ? ivory.c : wine.c, .6), d: i === 1 ? [.50, .45, .38] : SILK, a: .85 });
      s.strand('light', .030, (u, t) => { const a = u * 7.5 + s.G.t * 3.2 + TAU / 2, R = .72 + Math.sin(u * Math.PI) * .10; return [c.x + Math.cos(a) * R, .08 + u * 1.95, c.z + Math.sin(a) * R]; }, { life: 0, draw: .5, out: .4, wait: .15, c: mul(steel.c, 1.5), d: steel.d }); s.light(c.x, 1.2, c.z, 14, 4, .3); return () => {};
    },
    pulse(s) { const c = s.c; s.bits(T.spark, c.x, 1.2, c.z, 5, { p: 1, flat: true, v: [2, 5], s: [.02, .04] }); },
  },

  // the widow of the square, on a visit. She drops everything for you
  "Executioner's Blade": {
    pal: [wine, amber], lead: .62, snd: { cast: [['wood', .8, .5], ['drum', .5, 1.6, .05], ['drum', .5, 1.6, .13], ['drum', .5, 1.6, .21], ['drum', .6, 1.6, .29], ['drum', .6, 1.6, .37], ['drum', .7, 1.6, .45]], land: [['~hiss', .9, 1200, 5200, .10, 2], ['anvil', .9, .5], ['slam', 1.4, .5], ['gib', .9, .7, .04]], hit: [['slash', .9, .6], ['squelch', .7, .7]] },
    mark(s, x, z, r, lead) {
      const K = 3.5, X = x + BX * .25, Z = z + BZ * .25, yaw = CAM + .12, life = lead + 1.25, base = { life, yaw, in: .16, how: 'rise', out: .35, bye: 'burn' }; s.form('guillotine', X, 0, Z, K, { ...base, mat: 'paper', d: [.20, .085, .05], c: [0, 0, 0] }); const Y = (t) => (t < lead - .09 ? .80 + Math.sin(t * 60) * .004 : lerp(.80, .16, clamp((t - lead + .09) / .09) ** 1.6) + (t > lead ? Math.exp(-(t - lead) * 12) * Math.abs(Math.sin((t - lead) * 40)) * .03 : 0)) * K; s.form('guillblade', X, .8 * K, Z, K * 1.04, { ...base, in: .16, how: 'fade', mat: 'metal', d: STEEL, c: mul(wine.c, .22), tick: (k, u, dt, t) => { k.y = Y(t); } });
      s.strand('silk', .030, (u, t) => [X, lerp(Y(t) + .2 * K, 1.03 * K, u), Z + .02], { wait: .1, life: lead - .2, draw: 0, out: .02, c: mul(wine.c, .7), d: SILK }); s.sigil(x, z, r, { rings: 1, fill: 'none', band: 'dash', life: lead + .2, in: .3, out: .2, spin: 0, c: mul(wine.c, .16) }); s.dust(X, .1, Z, 12, { flat: true, r: [.4, 1.1], v: [1, 3] }); const l = s.lamp(x - BX * 1.6, 2.4, z - BZ * 1.6, 14, 6, life, { p: 1 });
    },
    land(s, x, z, r) {
      const C = Math.cos(CAM + .12), S = -Math.sin(CAM + .12); s.quake(.7, x, z); s.wave(x, z, 1.2, .35); s.light(x, 1.2, z, 40, r * 2.2, .3); for (const m of [1, -1]) { s.strand('blood', (u) => .20 * (1 - u) + .03, (u) => [x + C * m * u * r * 1.15, .06, z + S * m * u * r * 1.15], { life: 1.9, draw: .07, out: .6, c: mul(wine.c, .5), d: [.34, .008, .012] }); s.gush(x + C * m * .5, .5, z + S * m * .5, 26, { dir: [C * m, .7, S * m], cone: .35, v: [4, 12], s: [.05, .13] }); for (let i = 1; i < 4; i++) s.G.stage.gore.splat(x + C * m * i * r * .3, z + S * m * i * r * .3, 1.0, 1.4, undefined, 4 + i % 3, .9); }
      meat(s, x, .8, z, 9, -BX, -BZ, 1.1); s.chips(x, .1, z, 14, { v: [2, 6] }); s.dust(x, .1, z, 14, { flat: true, v: [2, 6] }); s.form('wicker', x - BX * 1.3, 0, z - BZ * 1.3, .95, { mat: 'paper', d: [.34, .22, .11], c: [0, 0, 0], life: 1.3, in: .08, how: 'pop', out: .3, bye: 'burn' }); s.form('skull', x - BX * .4, 1.0, z - BZ * .4, .42, { mat: 'flesh', d: [.42, .10, .08], c: mul(wine.c, .2), v: [-BX * 2.3, 2.6, -BZ * 2.3], g: 13, land: .30, spin: [6, 2, 3], life: 1.2, in: 0, out: .3, bye: 'burn' });
    },
    hit(s, u, h) { s.gush(h.x, 1.3, h.z, 18, { v: [3, 9], up: 1.3 }); },
  },

  // ================================================================================================ Crimson Tempest
  // she draws one line in the air and it begins to weep
  'Hemorrhage': {
    pal: [wine, smoke], trail: false, snd: { cast: [['~hiss', .4, 1600, 4200, .12, 2], ['wet', .3, 1.4]], hit: [['slash', .5, 1], ['squelch', .5, .8], ['drip', .4, 1, .3]] },
    blow(s, b) {
      const m = (s.turn | 0) % 2 ? -1 : 1, R = b.r * .82, y = 1.42, a0 = b.yaw + m * 1.15, a1 = b.yaw - m * 1.15, P0 = (u) => { const a = lerp(a0, a1, u); return [b.x + Math.sin(a) * R, y + m * (u - .5) * -.42, b.z + Math.cos(a) * R]; }; s.strand('blood', (u) => .095 * Math.sin(u * Math.PI) ** .5 + .008, (u) => P0(u), { life: .95, draw: .10, out: .2, c: mul(wine.c, 1.3), d: [.46, .008, .018] }); s.strand('light', .014, (u) => P0(u), { life: .30, draw: .10, out: .15, c: mul(rose.c, 1.6) });
      s.arc('blood', { y: y - .02, r: R + .10, w: .55, from: m * 66, to: -m * 66, roll: m * .16, life: .34, c: mul(wine.c, .5), d: [.30, .006, .014] }); for (let i = 0; i < 11; i++) { const u0 = (i + .5 + rnd(-.3, .3)) / 11, p = P0(u0), w = rnd(.032, .068), t0 = u0 * .10 + rnd(0, .06), v = rnd(1.6, 3.4); s.strand('blood', (u) => w * (.55 + 1.1 * u ** 4), (u, t) => { const head = Math.min(p[1] - .03, t * v + t * t * 3), tail = clamp((t - .52) / .32) ** 2 * p[1]; return [p[0], Math.max(.03, p[1] - lerp(tail, Math.max(head, tail), u)), p[2]]; }, { wait: t0, life: .86, draw: 0, out: .10, c: mul(wine.c, .8), d: [.42, .006, .014] }); s.after(t0 + .34, () => { s.gush(p[0], .10, p[2], 5, { up: 1, v: [.5, 2], s: [.03, .06] }); if (i % 3 === 1) s.pool(p[0], p[2], rnd(.35, .6), .8); }); }
      s.light(b.x + Math.sin(b.yaw) * R, 1.2, b.z + Math.cos(b.yaw) * R, 10, 3, .2);
    },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 9, { dir: [h.dx, .3, h.dz], cone: .5, v: [2, 6] }); },
  },

  // it is raining, so she has brought something. It is not raining water
  'Crimson Tempest': {
    pal: [wine, brass], lead: .20, snd: { cast: [['~hiss', .7, 400, 1800, .10, 1], ['silk', .7, .7]], land: [['wave', .8, .8], ['~hiss', .9, 900, 3200, .5, .8], ['squelch', .8, .6], ['whoosh', .7, .7, .05]], hit: [['squelch', .5, 1]] },
    mark(s, x, z, r, lead) {
      const c = s.c, K = 1.55, D = [-BX * .60, .74, -BZ * .60], life = lead + .95; for (const [shape, o] of [['parasol', { mat: 'paper', d: [.48, .014, .030], c: [0, 0, 0] }], ['parasolstick', { mat: 'metal', d: BRASS, c: mul(brass.c, .1) }]]) s.form(shape, x, 1.5, z, K, { ...o, dir: D, life, in: 0, out: .28, bye: 'burn', tick: (k, u, dt, t) => { const e = ease(clamp(t / .13)); k.x = c.x + BX * .85; k.z = c.z + BZ * .85; k.y = 1.05; k.s = shape === 'parasol' ? [K * (.10 + .90 * e), K * (1.7 - .7 * e), K * (.10 + .90 * e)] : K; k.roll = t * t * 14 + t * 3; } }); s.wave(x, z, .4, .2, .3, 1.4);
    },
    land(s, x, z, r) {
      const n = 9; for (let i = 0; i < n; i++) { const a0 = i / n * TAU; s.strand('blood', (u) => .13 * (1 - u) ** .6 + .015, (u, t) => { const e = ease(clamp(t / .42)), R = lerp(.75, r * 1.04, (1 - u) * e + u * e * .35), a = a0 + t * 5.5 * (1 - t * .5) - (1 - u) * 1.35 * e; return [x + Math.cos(a) * R, Math.max(.06, 1.45 * (1 - ((1 - u) * e) ** 1.5) + .10), z + Math.sin(a) * R]; }, { life: .72, draw: 0, out: .22, c: mul(wine.c, .9), d: [.36, .006, .014] }); } s.ring(26, (a, i) => s.after(i % 4 * .05, () => { s.gush(x + Math.cos(a) * 1.3, 1.4, z + Math.sin(a) * 1.3, 3, { dir: [Math.cos(a - .8), .15, Math.sin(a - .8)], cone: .22, v: [r * 1.3, r * 2.4], s: [.05, .11] }); }));
      s.sigil(x, z, r, { rings: 1, fill: 'spiral', life: .95, in: .3, out: .5, spin: 2.5, c: mul(wine.c, .16), d: [.05, .002, .005] }); s.after(.35, () => s.ring(9, (a) => s.G.stage.gore.splat(x + Math.cos(a) * r * .75, z + Math.sin(a) * r * .75, 1.1, 1.6, -a, 4 + (Math.random() * 3 | 0), .85))); s.pool(x, z, r * .5); s.wave(x, z, 1, .34); s.light(x, 1.2, z, 30, r * 1.8, .35); s.quake(.35, x, z);
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 9, { dir: [h.dx, .4, h.dz], cone: .5, v: [2, 7] }); },
  },

  // the gown stands out when she turns, and there is a hem on it you would not want to touch
  'Blood Dance': {
    pal: [rose, wine], rate: 15, snd: { cast: [['silk', 1, .6], ['whoosh', .7, .7]], again: [['silk', .5, 1.2], ['~hiss', .3, 3000, 5000, .07, 3]], hit: [['slash', .45, 1.1]] },
    spin(s, r, dur) {
      const c = s.c, n = 7, K = r * .74, R = (t) => K * (.35 + .65 * ease(clamp(t / .28))) * (1 - clamp((t - dur + .2) / .2) * .5), Y = (t) => .84 + Math.sin(t * 7) * .06, A = () => (c.spin || 0) * .8 + c.yaw; s.form('gown', c.x, 1, c.z, K, { mat: 'paper', d: [.46, .014, .034], c: [0, 0, 0], life: 0, in: .05, out: .25, bye: 'burn', tick: (k, u, dt, t) => { const q = R(t); k.x = c.x; k.z = c.z; k.y = Y(t); k.yaw = A(); k.s = [q, q * (1.35 - .55 * ease(clamp(t / .4))), q]; } });
      for (let i = 0; i < n; i++) s.form('glb:ruby_dagger', c.x, -9, c.z, .62, { mat: 'metal', d: STEEL, c: mul(wine.c, .22), life: 0, in: .1, out: .15, tick: (k, u, dt, t) => { const q = R(t) * .98, a = A() + i / n * TAU + .11; k.x = c.x + Math.sin(a) * q; k.z = c.z + Math.cos(a) * q; k.y = Y(t) - .30 * q * .8 / K * 1.3; k.dir = [Math.sin(a) + Math.cos(a) * .35, -.12, Math.cos(a) - Math.sin(a) * .35]; } });
      for (let i = 0; i < 3; i++) s.strand('silk', (u) => .05 * (1 - u) + .01, (u, t) => { const q = R(t) * (1.02 + u * .10), a = A() + i / 3 * TAU - u * 1.7; return [c.x + Math.sin(a) * q, Y(t) - .22 - u * .10, c.z + Math.cos(a) * q]; }, { life: 0, draw: .1, out: .2, p: 1, c: mul(wine.c, .7), d: SILK }); let e = 0; return (dt, t) => { if ((e += dt) > .045) { e = 0; const a = rnd(0, TAU), q = R(t); s.gush(c.x + Math.sin(a) * q, .7, c.z + Math.cos(a) * q, 2, { dir: [Math.sin(a) - Math.cos(a) * .8, .25, Math.cos(a) + Math.sin(a) * .8], cone: .2, v: [2, 5], s: [.03, .07] }); if (Math.random() < .3) s.pool(c.x + Math.sin(a) * q, c.z + Math.cos(a) * q, rnd(.3, .6), .7); } };
    },
    stop(s) { const c = s.c; s.gush(c.x, .8, c.z, 22, { flat: true, r: [.6, 1.4], v: [1, 4] }); s.bits(T.petal, c.x, .8, c.z, 16, { c: [.40, .015, .03], add: 0, lit: 1, flat: true, r: [.4, 1.4], v: [.5, 2], g: 3, land: 2, s: [.05, .11], spin: 6, life: [.8, 1.5] }); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 6, { dir: [h.dx, .3, h.dz], cone: .4, v: [3, 7] }); },
  },

  // five reels turn over five heads, and wind it off them like silk
  'Open the Vein': {
    pal: [wine, ivory], beat: .12, lead: .18, snd: { cast: [['rattle', .6, 1.2], ['silk', .5, .8]], land: [['wet', .7, 1.3], ['rattle', .5, 1.6, .05]], hit: [['squelch', .4, 1.3]] },
    mark(s, x, z, r, lead, i) {
      const K = .74, y = 2.65, yaw = CAM + rnd(-.4, .4), life = lead + 1.15, S = Math.cos(yaw), C = -Math.sin(yaw), off = [S * -.5 * K, C * -.5 * K], drop = (t) => clamp((t - lead - .85) / .28) ** 2 * (y - .3), base = { life, in: .12, how: 'pop', out: .06 }, q = (t) => level(yaw + HALF, 0, 0), pose = (k, t) => { k.x = x + off[0]; k.z = z + off[1]; k.y = y - drop(t); k.dir = [S, 0, C]; k.roll = t * 13; };
      s.form('spool', x, y, z, K, { ...base, mat: 'bone', d: REEL, c: [0, 0, 0], tick: (k, u, dt, t) => pose(k, t) }); s.form('spoolsilk', x, y, z, K, { ...base, mat: 'flesh', d: CLOT, c: mul(wine.c, .02), tick: (k, u, dt, t) => { pose(k, t); const f = .55 + .75 * clamp((t - lead) / .8); k.s = [K * f, K, K * f]; } }); s.strand('light', .010, (u, t) => [x, lerp(y - .1, 1.0, u), z], { life: lead + .1, draw: lead, out: .05, c: mul(rose.c, 1.2) });
      s.after(lead + 1.12, () => { s.gush(x, .4, z, 26, { v: [1.5, 6], up: 1.1, s: [.04, .11] }); s.pool(x, z, 1.1); s.chips(x, .3, z, 6, { c: [.42, .30, .18] }); s.say([['squelch', .6, .8], ['wood', .4, 1.4]], x, z); });
    },
    land(s, x, z) { const w0 = rnd(0, 6); s.strand('blood', (u, t) => .055 * (1 - .55 * u) * (1 + .4 * Math.sin(u * 22 - t * 26)), (u, t) => [x + Math.sin(u * 5 - t * 9 + w0) * .11 * Math.sin(u * Math.PI), lerp(1.0, 2.60, u), z + Math.cos(u * 6 - t * 8 + w0) * .11 * Math.sin(u * Math.PI)], { life: .84, draw: .10, out: .12, c: mul(wine.c, .9), d: [.42, .008, .016] }); s.gush(x, 1.1, z, 9, { up: 2, v: [1, 4] }); s.light(x, 1.4, z, 14, 3, .25); s.every(.7, .06, () => s.gush(x + rnd(-.1, .1), rnd(1.1, 2.4), z + rnd(-.1, .1), 1, { v: [.1, .7], s: [.03, .06] })); },
  },

  // a hand of five dealt round her, all diamonds. The edges have been sharpened
  'Blade Vortex': {
    pal: [ivory, brass], snd: { cast: [0, 1, 2, 3, 4].map((i) => ['~hiss', .45, 2600 + i * 300, 5200 + i * 300, .06, 3, i * .06]), hit: [['slash', .4, 1.7], ['~hiss', .3, 4000, 7000, .05, 4]] },
    mote(s, p, i) {
      const c = s.c, K = .98, L = group(s, [['playcard', { mat: 'paper', d: [.80, .74, .62], c: [0, 0, 0] }], ['diamondsign', { mat: 'flesh', d: [.52, .012, .025], c: mul(wine.c, .12) }]], K, { life: 0, in: .16, how: 'pop', out: .2, wait: i * .05 }, (t) => { const a = Math.atan2(p.x - c.x, p.z - c.z); return { x: p.x, y: 1.08 + Math.sin(t * 4 + i * 1.3) * .14, z: p.z, yaw: a + Math.sin(t * 2.2 + i) * .35, pitch: -.12, roll: -.34 }; });
      s.tail(p, 'light', .050, { n: 14, c: mul(steel.c, 1.0), d: steel.d, up: -.05 }); p.cards = L; s.bits(T.spark, p.x, 1, p.z, 3, { p: 1, v: [1, 3], s: [.02, .04] });
    },
    die(s, p) { for (const k of p.cards || []) s.G.fx.f.remove(k, .2); s.bits(T.petal, p.x, 1, p.z, 7, { c: IVORY, add: 0, lit: 1, v: [1, 3], g: 4, land: 2, s: [.05, .10], spin: 7, life: [.7, 1.3] }); },
    hit(s, u, h) { const a = rnd(-.6, .6), y = 1.1 * (u.scale || 1); s.strand('light', (q) => .035 * Math.sin(q * Math.PI), (q) => [h.x + RX * (q - .5) * 1.1, y + a * (q - .5), h.z + RZ * (q - .5) * 1.1], { life: .18, draw: .04, out: .1, c: mul(steel.c, 1.2) }); s.gush(h.x, h.y, h.z, 5, { dir: [h.dx, .3, h.dz], cone: .4, v: [2, 6] }); },
  },

  // the good bottle, the one shaped like a heart. It pours itself, and it knows where it is wanted
  'Crimson Vial': {
    pal: [rose, wine], snd: { cast: [['~tone', .3, 500, 900, .05, 'sine'], ['bubble', .7, .8, .05]], land: [['bubble', .8, .7], ['bubble', .8, .8, .16], ['bubble', .8, .95, .32], ['~tone', .22, 330, 660, .7, 'triangle', .2], ['heart', .6, 1, .5]] },
    land(s, x, z) {
      const c = s.c, K = 1.15, tip = (t) => ease(clamp((t - .12) / .28)) * 2.05, end = 1.05, V = (t) => { const o = clamp((t - end) / .35); return [c.x + RX * (.95 + o * .5) + BX * .25, 1.75 + Math.sin(t * 3) * .04 - o * o * 1.6, c.z + RZ * (.95 + o * .5) + BZ * .25]; }, lip = (t) => { const p = V(t), a = tip(t); return [p[0] - RX * Math.sin(a) * K * 1.0, p[1] + Math.cos(a) * K * 1.0, p[2] - RZ * Math.sin(a) * K * 1.0]; };
      group(s, [['heartglass', { mat: 'ghost', d: [.10, .05, .06], c: [.42, .25, .28] }], ['heartfill', { mat: 'flesh', c: mul(wine.c, .5), d: [.46, .008, .02], out: .78, bye: 'draw' }]], K, { life: end + .32, in: .08, how: 'pop', out: .04 }, (t) => { const p = V(t); return { x: p[0], y: p[1], z: p[2], yaw: CAM, roll: tip(t) + clamp((t - end) / .3) * 1.5 }; });
      s.strand('blood', (u) => .060 * (1 - u * .35), (u, t) => { const p = lip(t + .30), a = u * 5.2 + t * 2, w = Math.sin(u * Math.PI), R = .55 * w; return [lerp(p[0], c.x, u) + Math.cos(a) * R * .8, lerp(p[1], 1.15, u) - w * .25, lerp(p[2], c.z, u) + Math.sin(a) * R * .8]; }, { wait: .30, life: .80, draw: .22, out: .22, bye: true, c: mul(wine.c, 1.2), d: [.46, .008, .02] }); s.after(.5, () => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; s.strand('light', (u) => .022 * (1 - u), (u) => [c.x + Math.cos(a + u * 1.4) * .33 * u ** .5, 1.15 + Math.sin(i * 2.1) * u * .75, c.z + Math.sin(a + u * 1.4) * .33 * u ** .5], { life: .75, draw: .3, out: .3, c: mul(rose.c, 1.4), d: rose.d }); } s.light(c.x, 1.2, c.z, 22, 4, .5); s.sigil(c.x, c.z, 1.1, { rings: 2, pet: 6, life: .9, in: .15, out: .5, c: mul(rose.c, .7) }); s.every(.7, .05, () => { const a = rnd(0, TAU); s.one(pick([T.mote, T.mote, T.cross]), c.x + Math.cos(a) * .5, rnd(.2, 1), c.z + Math.sin(a) * .5, { vy: 1.3, s: rnd(.05, .10), life: .8, rot: 0 }); }); });
      s.after(end + .32, () => { const p = V(end + .32); s.bits(T.splinter, p[0], .2, p[2], 14, { c: [.6, .4, .42], add: .4, lit: 1, up: 1.1, v: [1.5, 4], s: [.03, .08], g: 13, land: 3, spin: 9, life: [.6, 1.2] }); s.say([['glass', .6, 1.4]], p[0], p[2]); });
    },
  },

  // she throws up a handkerchief, and nothing happens. By the time it is down all of it has already happened
  'Thousand Cuts': {
    pal: [steel, wine], lead: .02, snd: { cast: [['~hiss', .4, 5000, 9000, .06, 5]], land: [['~hiss', .5, 4600, 8800, .07, 5], ['~tone', .05, 3100, 3000, .2, 'sine']], hit: [['slash', .3, 2]] },
    land(s, x, z, r, i) {
      const n = s.k?.m?.n || 9; if (!i) { const T1 = (n - 1) * .178 + .32; s.form('kerchief', x, 2.9, z, 1.25, { mat: 'paper', d: [.70, .64, .56], c: [0, 0, 0], yaw: CAM, life: T1, in: .08, how: 'fade', out: .01, tick: (k, u, dt, t) => { k.y = lerp(2.9, 2.0, clamp(t / T1)) + Math.sin(t * 5) * .06; k.x = x + Math.sin(t * 2.6) * .22; k.roll = Math.sin(t * 2.6 + 1) * .5; k.pitch = -.5 + Math.sin(t * 3.4) * .3; k.yaw = CAM + Math.sin(t * 1.7) * .5; } }); s.after(T1, () => { for (let j = 0; j < 10; j++) s.form('kerchief', x + rnd(-.45, .45), rnd(1.3, 2.0), z + rnd(-.45, .45), rnd(.26, .46), { mat: 'paper', d: j % 3 ? [.46, .025, .04] : [.66, .60, .52], c: [0, 0, 0], v: [rnd(-1.6, 1.6), rnd(.4, 2), rnd(-1.6, 1.6)], g: 4.5, land: .08, spin: [rnd(-4, 4), rnd(-3, 3), rnd(-4, 4)], life: rnd(1.1, 1.8), in: 0, out: .35, bye: 'burn' }); }); } const W = s.lines ||= [], c0 = s.cut0 ||= [x, z], rem = Math.max(.1, (n - 1 - i) * .178 + .30), a = i * 2.4 + rnd(-.3, .3), tl = rnd(-.45, .45), l = r * rnd(1.15, 1.5), y = rnd(.7, 1.5), D = [Math.cos(a) * l, tl * l * .7, Math.sin(a) * l], ox = lerp(c0[0], x, .35), oz = lerp(c0[1], z, .35), pt = (u) => [ox + D[0] * (u - .5) * 2, Math.max(.08, y + D[1] * (u - .5) * 2), oz + D[2] * (u - .5) * 2];
      W.push([s.strand('light', (u) => .030 * Math.sin(u * Math.PI) ** .4, pt, { life: rem + .42, draw: .035, out: .25, c: mul(steel.c, 1.5), d: steel.d }), pt]); s.one(T.flare, ...pt(1), { c: mul(steel.c, 1.4), s: .45, s1: .05, life: .10 }); if (i % 2 === 0) s.light(ox, 1.2, oz, 10, 3, .08);
      if (i === n - 1) s.after(.30, () => { s.say([['silk', 1, .6], ['squelch', 1, .6], ['gib', .7, .9], ['~tone', .4, 90, 45, .4, 'sine']], ox, oz); for (const [k, p] of W) { k.c = mul(wine.c, 1.5); k.d = [.45, .006, .015]; k.mat = 'blood'; k.w = (u) => .085 * Math.sin(u * Math.PI) ** .5; for (let j = 0; j < 4; j++) { const q = p(rnd(.15, .85)); s.gush(q[0], q[1], q[2], 5, { v: [1, 4.5], up: 1 }); } const g = p(.5); s.G.stage.gore.splat(g[0] + rnd(-.6, .6), g[2] + rnd(-.6, .6), .5, r * 1.5, -Math.atan2(p(1)[2] - p(0)[2], p(1)[0] - p(0)[0]) + HALF, 13 + (Math.random() * 2 | 0), .9); } s.wave(ox, oz, .9, .3); s.light(ox, 1.2, oz, 26, r * 2, .3, { p: 1 }); s.quake(.3, ox, oz); meat(s, ox, 1, oz, 5); });
    },
    hit(s, u, h) { s.gush(h.x, h.y + rnd(-.3, .5), h.z, 3, { dir: [h.dx, .3, h.dz], cone: .5, v: [2, 5] }); },
  },

  // a needle of something from the hospital, and you can read her pulse from across the street
  'Adrenaline Rush': {
    pal: [wine, venom], snd: { cast: [['~hiss', .4, 3000, 1200, .12, 3], ['heart', .9, 1, .15], ['heart', .9, 1.15, .45], ['heart', .9, 1.3, .70], ['heart', .9, 1.5, .90], ['~tone', .2, 220, 880, .8, 'sawtooth', .1]] },
    bless(s) {
      const c = s.c, S = () => [Math.sin(c.yaw), Math.cos(c.yaw)], TR = [[0, 0], [.10, 0], [.16, .10], [.21, .02], [.27, 0], [.30, -.12], [.34, .92], [.375, -.40], [.41, .06], [.45, 0], [.53, .02], [.60, .20], [.66, .22], [.72, .04], [.78, 0], [.86, 0], [.93, 0], [1, 0]], R = .98;
      const jab = (t) => { const [a, b] = S(), e = 1 - ease(clamp(t / .09)); return [c.x + b * (.12 + e * .8), .92 + e * .45, c.z - a * (.12 + e * .8)]; }; s.form('syringe', c.x, -9, c.z, .92, { mat: 'metal', d: BRASS, c: mul(venom.c, .14), life: .62, in: .04, how: 'fade', out: .14, bye: 'burn', tick: (k, u, dt, t) => { const p = jab(t), [a, b] = S(); k.x = p[0]; k.y = p[1]; k.z = p[2]; k.dir = [b, .55, -a]; } }); s.strand('light', (u) => .075 * Math.sin(u * Math.PI) ** .3, (u, t) => { const p = jab(t), [a, b] = S(), q = (.36 + u * .26 * (1 - clamp((t - .10) / .3))) * .80; return [p[0] + b * q, p[1] + .55 * q, p[2] - a * q]; }, { life: .46, draw: 0, out: .08, p: 1, c: mul(venom.c, 1.1), d: venom.d });
      for (let i = 0; i < 6; i++) { const j = i >> 1, thick = i % 2; s.strand('light', thick ? .075 : .026, (u, t) => { const [v, h] = TR[Math.round(u * 17)], a = -((v + j) / 3) * TAU + s.G.t * 1.25, hot = Math.exp(-((((s.G.t * 1.5 + j * .33) % 1) - .3) ** 2) * 14); return [c.x + Math.cos(a) * R, 1.0 + h * (.35 + .75 * hot), c.z + Math.sin(a) * R]; }, { life: 0, wait: .15 + j * .12, draw: 0, out: .4, c: mul(thick ? wine.c : rose.c, thick ? .45 : 1.7), d: wine.d }); } s.after(.10, () => { spit(s, c.x + S()[1] * .3, .95, c.z - S()[0] * .3, 7, { v: [.6, 2] }); for (let i = 0; i < 5; i++) s.strand('light', (u) => .030 * (1 - u * .7), (u) => { const [a, b] = S(), w = .20 + Math.sin(u * 9 + i * 2) * .06; return [c.x + b * (.26 - u * .3 * (i % 3)) + a * w, .95 + (i < 3 ? u * .85 : -u * .7), c.z - a * (.26 - u * .3 * (i % 3)) + b * w]; }, { life: 1.1, draw: .4, out: .5, p: 1, c: mul(venom.c, 1.1), d: venom.d }); });
      const l = s.lamp(c.x, 1.1, c.z, 6, 3); let e = 0, X = c.x, Z = c.z; return (dt) => { l.x = c.x; l.z = c.z; const v = (s.G.t * 1.55) % 1; l.p = 4 + 9 * Math.exp(-(((v - .2) * 12) ** 2)); if ((e += dt) > .65) { e = 0; s.sigil(c.x, c.z, .55, { at: c, y: .06, rings: 1, life: .5, in: .02, to: 2.2, how: 'fade', out: .4, spin: 0, c: mul(wine.c, .8) }); } if (Math.hypot(c.x - X, c.z - Z) > .4) { const a = X, b = Z; X = c.x; Z = c.z; s.strand('light', .018, (u) => [lerp(a, X, u), .5 + (e * 40 % 3) * .4, lerp(b, Z, u)], { life: .22, draw: 0, out: .2, c: mul(wine.c, .8) }); } };
    },
  },

  // thirty of them, each on its own red thread over its own head; and she has the scissors
  'Night of Knives': {
    pal: [dusk, steel], lead: .72, snd: { cast: [['choir', .5, .7], ['whisper', .7, .8], ['~tone', .4, 58, 55, 2, 'triangle']], land: [['~hiss', .45, 3500, 7500, .05, 5], ['anvil', .4, 1.5], ['slash', .4, .9]], hit: [['squelch', .4, 1], ['arrowhit', .4, .8]] },
    over(s, x, z, r, dur) { s.sigil(x, z, r, { rings: 1, fill: 'pit', life: dur + .9, in: .5, out: .6, spin: .15, c: mul(dusk.c, .12), d: [.012, .007, .014], a: .7 }); soot(s, x, 3.6, z, 20, { flat: true, r: [.5, r], v: [.1, .5], life: [1.6, 2.8], s: [.6, 1], s1: [1.2, 1.9], a: [.2, .4] }); s.lamp(x, 3.2, z, 22, r * 1.8, dur + .8, { p: 1 }); s.after(dur + .75, () => { s.say([['gate', .6, .7]], x, z); }); },
    mark(s, x, z, r, lead, i) {
      const K = rnd(1.5, 1.85), H = rnd(2.1, 2.9), yaw = rnd(0, 6), cut = lead - .11, name = ['glb:black_dagger', 'glb:serrated_dagger', 'stiletto'][i % 3], ph = rnd(0, 6), sway = (t) => Math.sin(t * 5 + ph) * .07 * (1 - clamp(t / cut) * .6), Y = (t) => (t < cut ? H + (1 - ease(clamp(t / .28))) * 2.2 : lerp(H, K * .80, clamp((t - cut) / .11) ** 1.7)); s.form(name, x, H, z, K, { mat: 'metal', d: [.92, .92, 1.0], c: mul(steel.c, .22), dir: [.001, -1, 0], roll: yaw, life: lead + rnd(.9, 1.4), in: .08, how: 'fade', out: .3, bye: 'burn', tick: (k, u, dt, t) => { const w = sway(Math.min(t, cut)); k.x = x + w; k.z = z - w; k.y = Y(t); k.roll = yaw + (t < cut ? t * 1.6 : cut * 1.6); const q = t > lead ? Math.sin((t - lead) * 70) * .07 * Math.exp(-(t - lead) * 8) : 0; k.dir = [w * -.5 + q + .001, -1, w * .5]; } });
      thread(s, (t) => [x + sway(Math.min(t, cut)), Math.min(H + 5, Y(Math.min(t, cut)) + (t > cut ? (t - cut) * 12 : 0) + .02), z - sway(Math.min(t, cut))], [x, H + 5.5, z], { life: cut + .14, draw: 0, out: .10, w: .021 }); s.after(cut, () => { s.one(T.flare, x, H + .1, z, { c: mul(steel.c, 1.2), s: .5, s1: .06, life: .10 }); s.say([['~hiss', .22, 5200, 8800, .05, 5]], x, z); });
    },
    land(s, x, z, r, i) { s.gush(x, .5, z, 7, { up: 1.5, v: [1.5, 5] }); s.chips(x, .06, z, 4, { v: [1, 4] }); s.sigil(x, z, .75, { rings: 0, fill: 'cracks', life: 1.0, in: .03, out: .5, spin: 0, c: mul(wine.c, .30), d: [.03, .01, .015] }); if (i % 3 === 0) { s.light(x, .7, z, 14, 3.4, .14); s.quake(.12, x, z); } if (i % 2) s.G.stage.gore.splat(x, z, .8, 1.1, undefined, 4 + i % 3, .8); },
    hit(s, u, h) { s.gush(h.x, 1.4, h.z, 10, { up: 1.4, v: [2, 7] }); },
  },
});

/** She was a barber's daughter. The bowl a bleeder holds under the arm hangs at her hip and every cut fills it; when it runs over, the shop opens: his chair comes up under the quarry, the white cloth goes round the neck, and the razor, as long as a door is high, is drawn across once. The others get a cloth too. */
export const signature = voiced({
  pal: [wine, ivory], snd: { cast: [['iron', .8, .55], ['silk', .9, .5, .07], ['~hiss', .35, 5200, 7800, .22, 5, .20]], land: [['slash', 1.3, .42], ['wet', 1, .7, .04], ['slam', .7, .7], ['bubble', .9, .6, .16], ['wet', .7, .55, .34], ['wet', .5, .5, .58]], hit: [['slash', .7, .85], ['squelch', .6, .9]] },
  worn(s) {
    const c = s.c, v = s.hand('R').clone(), K = .66; let fill = 0, was = 0, k0 = 0; const at = [0, 0, 0], place = (k, up = 0) => { const S = Math.sin(c.yaw), C = Math.cos(c.yaw); k.x = at[0]; k.y = at[1] + up; k.z = at[2]; k.yaw = c.yaw - .5; k.roll = .10 + k0 * .12; k.pitch = -.04; }, b0 = { life: 0, in: .3, how: 'pop', out: .25, bye: 'burn' };
    s.form('bleedbowl', c.x, -9, c.z, K, { ...b0, mat: 'metal', d: mul(BRASS, .62), c: mul(brass.c, .02), tick: (k) => { const p = c.body.at('hips', v), S = Math.sin(c.yaw), C = Math.cos(c.yaw); at[0] = p.x - C * .40 + S * .16; at[1] = p.y + .06; at[2] = p.z + S * .40 + C * .16; place(k); } }); s.form('bleedfill', c.x, -9, c.z, K, { ...b0, mat: 'metal', d: [.20, .005, .010], c: mul(wine.c, .012), tick: (k) => { const y = lerp(-.150, .012, fill), w = lerp(.105, .258, fill ** .6); place(k, y * K); k.s = [w * K, K * (.8 + k0), w * K]; } });
    return (dt, t, n, need) => { fill += (Math.min(1, n / need) - fill) * Math.min(1, dt * 6); k0 = Math.max(0, k0 - dt * 4); if (n > was) { k0 = 1; for (let i = 0; i < 3; i++) s.one(T.drop, at[0] + rnd(-.1, .1), at[1] + .28, at[2] + rnd(-.1, .1), { c: [.34, .008, .012], add: 0, lit: 1, g: 9, vy: -1, land: 2, s: .05, life: .6 }); } was = n; if (fill > .9 && Math.random() < dt * 7) { const a = rnd(0, TAU); s.one(T.drop, at[0] + Math.sin(a) * .36 * K, at[1], at[2] + Math.cos(a) * .36 * K, { c: [.30, .008, .012], add: 0, lit: 1, g: 9, land: 2, s: .055, life: 1 }); } };
  },
  mark(s, x, z, r, lead) {
    const K = 1.95, Y = CAM + .22, [fx, fz] = fwd(s, Y), rx = fz, rz = -fx, end = lead + 1.75, N = 1.12 * K, C = s.clock(lead, 2.2); s.sigil(x, z, r, { rings: 0, fill: 'tiles', band: 'none', life: lead + 2.1, in: .16, out: .5, spin: 0, c: mul(ivory.c, .22), d: [.10, .088, .078], yaw: Y });
    const up = (t) => ({ x, z, y: lerp(-2.7, 0, 1 + 1.9 * (clamp(t / .15) - 1) ** 3 + .9 * (clamp(t / .15) - 1) ** 2) - clamp((t - end) / .28) ** 2 * 3.2, yaw: Y }), base = { life: end + .3, in: 0, out: .02 };
    group(s, [['barberchair', { mat: 'metal', d: [.15, .125, .085], c: mul(brass.c, .012) }], ['barberpad', { mat: 'flesh', d: OXBLOOD, c: mul(wine.c, .02) }],
      ['bleedbowl', { at: [.02, .32, .98], mat: 'metal', d: mul(BRASS, .62), c: mul(brass.c, .02), on: (k) => { k.s = K * 1.15; k.yaw = Y + Math.PI; } }], ['bleedfill', { at: [.02, .32, .98], mat: 'metal', d: [.20, .005, .010], c: mul(wine.c, .012), on: (k, t) => { const f = ease(clamp((t - lead - .10) / .7)), w = lerp(.10, .258, f ** .6) * K * 1.15; k.s = [w, K, w]; k.y += lerp(-.15, .015, f) * K * 1.15; } }],
      ['lathered', { at: [0, 1.12, 0], mat: 'flesh', d: [.42, .30, .24], c: [0, 0, 0], on: (k, t) => nod(k, t) }], ['lather', { at: [0, 1.12, 0], mat: 'paper', d: [.92, .90, .86], c: mul(ivory.c, .06), on: (k, t) => nod(k, t) }]], K, base, up);
    const nod = (k, t) => { const e = ease(clamp((t - lead) / .13)), a = -.10 - e * 1.05 + Math.sin(clamp((t - lead) / .8) * 9) * .06 * e; k.pitch = a; k.s = K * 1.28; k.x -= fx * e * .10 * K; k.z -= fz * e * .10 * K; if (t < .12) k.y -= 1; };
    // the cloth comes down on him, and stays when the chair has gone
    for (const [shape, o] of [['barbersheet', { mat: 'paper', d: [.80, .77, .70], c: mul(ivory.c, .05) }], ['barberstain', { mat: 'bone', d: [.27, .006, .012], c: mul(wine.c, .010), wet: 1 }]]) s.form(shape, x, -9, z, K, { ...o, life: end + 1.7, in: 0, out: .7, bye: 'burn', yaw: Y, tick: (k, u, dt, t) => { const f = ease(clamp((t - .07) / .17)), d = clamp((t - end) / .30), w = 1 + (1 - f) * .30 + d * .35; k.y = lerp(N + 2.6, N, f) - d * d * (N - .16); k.s = [K * w, K * lerp(1 - (1 - f) * .45, .10, d), K * w]; k.dis = o.wet ? 1 - ease(clamp((t - lead - .03) / .62)) : 0; if (o.wet) k.a = t < lead + .02 ? 0 : 1; } });
    // the razor swings open over him, comes down to the throat and is drawn
    const R = 2.75; razor(s, R, { life: lead + .34, in: .04, out: .12 }, (t) => { const o = ease(clamp((t - .03) / .20)), e = clamp((t - lead + .10) / .15), q = e * e * (3 - 2 * e), a = clamp((t - lead + .22) / .12), side = lerp(1.25, .95, a) + q * 2.0, f = .13 + (1 - a) * .50; return { x: x + rx * side + fx * K * f, z: z + rz * side + fz * K * f, y: lerp(N + 1.1, N + .03, a) + e * .05, yaw: Y - HALF - (1 - o) * .4, bank: .55 - a * .35, open: o }; });
    s.after(lead - .10, () => s.strand('light', (u) => .05 * Math.sin(u * Math.PI) ** .7, (u) => [x + fx * K * .15 + rx * lerp(-1.7, 2.6, u), N + .04, z + fz * K * .15 + rz * lerp(-1.7, 2.6, u)], { life: .34, draw: .16, out: .16, c: mul(ivory.c, 1.5), d: STEEL })); s.lamp(x + fx * 2 + rx, 3.0, z + fz * 2 + rz, 20, 6, end + .6, { p: 1 }); s.after(.02, () => { s.dust(x, .1, z, 10, { flat: true, v: [1, 4] }); s.quake(.25, x, z); });
    s.after(lead, () => { if (!C.t) return; for (const [w, k] of [[0, 1], [.17, .85], [.35, .7], [.55, .55], [.78, .4], [1.05, .25]]) s.after(w, () => { s.gush(x + fx * .3, N - .05, z + fz * .3, (22 * k + 4) | 0, { dir: [fx * .8 + rx * .35, .55, fz * .8 + rz * .35], cone: .34, v: [2.5 * k + 1, 7.5 * k + 1], s: [.05, .13] }); }); for (const m of [-.09, 0, .10]) s.strand('blood', (u) => .055 * (1.1 - u * .4), (u, t) => [x + fx * K * (.13 + .22 * Math.sin(u * 1.5)) + rx * K * m * (1 + u), N - .03 - u * .62 * K, z + fz * K * (.13 + .22 * Math.sin(u * 1.5)) + rz * K * m * (1 + u)], { life: 1.2, draw: .35 + Math.abs(m) * 2, out: .3, c: mul(wine.c, .16), d: [.32, .008, .014] }); });
  },
  land(s, x, z, r) { const [fx, fz] = fwd(s, CAM + .22); s.wave(x, z, 1.1, .4, .45); s.light(x + fx, 1.2, z + fz, 9, 5, .2); s.quake(.45, x, z); meat(s, x + fx * .4, 1.9, z + fz * .4, 5, fx * 2, fz * 2); s.after(.10, () => { s.pool(x + fx * 1.2, z + fz * 1.2, 2.1); s.pool(x + fx * .3, z + fz * .3, 1.6); }); s.after(.5, () => s.pool(x + fx * 2.0, z + fz * 1.7, 1.5)); s.after(1.40, () => { s.dust(x, .1, z, 9, { flat: true, v: [1, 3] }); s.pool(x, z, 2.3); }); },
  // the others: a cloth falls on the shoulders of each (u, the i-th), a razor passes, the cloth goes red from the neck and lies there when he has gone
  tie(s, u, x, z, i) { const k1 = u.scale || 1, K = 1.62 * k1, hold = .42, Y = CAM + rnd(-.5, .5), [fx, fz] = fwd(s, Y), rx = fz * (i % 2 ? 1 : -1), rz = -fx * (i % 2 ? 1 : -1), P0 = { x: u.x, z: u.z }; let gone = 0; const at = () => { if (!u.dead) { P0.x = u.x; P0.z = u.z; } return P0; };
    for (const [shape, o] of [['barbersheet', { mat: 'paper', d: [.80, .77, .70], c: mul(ivory.c, .05) }], ['barberstain', { mat: 'bone', d: [.27, .006, .012], c: mul(wine.c, .010), wet: 1 }]]) s.form(shape, u.x, -9, u.z, K, { ...o, life: 2.7, in: 0, out: .6, bye: 'burn', yaw: Y, tick: (k, q, dt, t) => { const p = at(), f = ease(clamp(t / .16)); if (o.wet) gone = clamp(gone + (t > hold + .10 && (u.dead || t > hold + .55) ? dt / .22 : 0)); const w = 1 + (1 - f) * .3 + gone * .35; k.x = p.x; k.z = p.z; k.y = lerp(3.4, 1.42, f) * k1 - gone * gone * (1.42 * k1 - .13); k.s = [K * w, K * lerp(1 - (1 - f) * .45, .10, gone), K * w]; k.dis = o.wet ? 1 - ease(clamp((t - hold) / .30)) : 0; if (o.wet) k.a = t < hold ? 0 : 1; } });
    s.after(hold - .09, () => { const p = at(); razor(s, 1.5, { life: .24, out: .08 }, (t) => { const e = clamp(t / .13); return { x: p.x + rx * lerp(.3, 1.5, e) + fx * .22, z: p.z + rz * lerp(.3, 1.5, e) + fz * .22, y: 1.46 * k1, yaw: Math.atan2(-rx, -rz), bank: .3, open: 1 }; }); }); s.after(hold + .02, () => { const p = at(); s.gush(p.x + fx * .2, 1.4 * k1, p.z + fz * .2, 18, { dir: [fx + rx * .5, .7, fz + rz * .5], cone: .4, v: [2, 7] }); s.pool(p.x + fx * .5, p.z + fz * .5, 1.1); s.after(.16, () => s.gush(p.x, 1.35 * k1, p.z, 8, { up: 2.4, v: [1, 3] })); }); },
  hit(s, u, h) { s.gush(h.x, h.y, h.z, 12, { v: [2, 8], up: 1.2 }); },
});





/** A mousetrap as big as the room. The boards are old, the bait is somebody's heart and still going, the bar stands cocked with every knife from the kitchen drawer tied to it in red thread; and then it goes off. */
export const ultimate = voiced({
  pal: [wine, brass], snd: { cast: [['wood', 1.1, .42], ['rattle', .8, .6, .10], ['iron', .5, 1.3, .22], ['drum', .5, .5, .30], ['drum', .4, .5, .44], ['iron', .4, 1.5, .52], ['drum', .5, .5, .66], ['drum', .4, .5, .80]], land: [['slam', 1.5, .42], ['wood', 1.3, .7], ['anvil', .9, .9, .02], ['gib', 1.2, .6, .03], ['wet', 1, .5, .10], ['wood', .8, .5, .13], ['~tone', .4, 210, 188, 1.1, 'triangle', .04], ['rattle', .7, .7, .20]], hit: [['squelch', .7, .8]] },
  mark(s, x, z, r, lead) {
    const K = r * .96, Y = CAM + Math.PI, [fx, fz] = fwd(s, Y), lx = fz, lz = -fx, C = s.clock(lead, 1.9), life = lead + 2.0, sn = lead - .085, H = .055 * K, ax = x + fx * .13 * K, az = z + fz * .13 * K, shut = (t) => { const e = clamp((t - sn) / .085), a = t - lead; return Math.PI * (e < 1 ? e ** 1.7 : 1) - (a > 0 ? Math.abs(Math.sin(a * 26)) * .10 * Math.exp(-a * 9) : 0) + (t < sn ? -.05 - .05 * clamp(t / sn) + Math.sin(t * 70) * .012 * clamp(t / sn) : 0); }, gone = (t) => clamp((t - life + .34) / .34) ** 2 * 2.4, Y0 = (t) => lerp(-.9, H, ease(clamp(t / .17))) - gone(t) + (C.t > lead ? Math.sin((C.t - lead) * 34) * .10 * Math.exp(-(C.t - lead) * 7) : 0);
    s.keepSeen(x, z, r + 2, H + .05, life); const base = { life, in: 0, out: .02, yaw: Y }, put = (o) => ({ ...base, ...o, tick: (k, u, dt, t) => { k.y = Y0(t) + (o.h || 0) * K; o.on?.(k, t); } }), W = [.170, .112, .066];
    s.form('trapboard', ax, 0, az, K, put({ mat: 'bone', d: W, c: [0, 0, 0] })); s.form('trapbrand', ax - fx * .60 * K + lx * .26 * K, 0, az - fz * .60 * K + lz * .26 * K, K * .46, put({ mat: 'bone', d: [.20, .012, .016], c: [0, 0, 0], h: .004, yaw: CAM })); s.form('trapcoil', ax, 0, az, K, put({ mat: 'metal', d: [.30, .28, .27], c: mul(brass.c, .02), h: .036 })); s.form('trappan', ax, 0, az, K, put({ mat: 'metal', d: mul(BRASS, .7), c: mul(brass.c, .03), on: (k, t) => { if (C.t > lead) k.y -= .02 * K; } }));
    for (const [shape, d, c] of [['trapbar', [.34, .33, .34], mul(wine.c, .03)], ['trapknives', [.80, .82, .90], mul(ivory.c, .16)]]) s.form(shape, ax, 0, az, K, put({ mat: 'metal', d, c, h: .040, on: (k, t) => { k.pitch = -shut(C.t); } }));
    const lag = s.form('trapbar', ax, -9, az, K, { mat: 'ghost', c: mul(wine.c, .5), d: wine.d, a: 0, life: life, in: 0, out: 0, yaw: Y, tick: (k, u, dt, t) => { k.y = Y0(t) + .04 * K; k.pitch = -shut(C.t - .028); k.a = C.t > sn ? .55 : 0; if (C.t > lead + .06) return false; } });
    const bx = ax - fx * .34 * K, bz = az - fz * .34 * K; s.form('trapbait', bx, 0, bz, K * 1.25, { mat: 'flesh', d: [.36, .030, .034], c: mul(wine.c, .10), life, in: 0, out: .02, yaw: CAM + .3, tick: (k, u, dt, t) => { if (C.t > lead) return false; const b = Math.max(0, Math.sin(t * 13)) ** 6 * .16; k.y = Y0(t) + .16 * K; k.s = K * 1.25 * (1 + b); } }); const lp = s.lamp(bx, 1.8, bz, 0, 5, lead + .5); s.during(lead, (dt, t) => { lp.p = 5 + Math.max(0, Math.sin(t * 13)) ** 6 * 16; }, () => { lp.p = 0; });
    // red thread: what holds the knives, and what holds the bar back
    for (const m of [-.34, -.12, .12, .34]) s.strand('silk', .026, (u, t) => { const a = shut(C.t), q = (.745 - .02) * K, cy = Math.cos(a) * q, sy = Math.sin(a) * q, w = Math.sin(u * 40) * .05; return [ax + fx * (cy * u + .0) + lx * (m * K + w), Y0(t) + .045 * K + sy * u + Math.abs(Math.cos(u * 40)) * .08, az + fz * (cy * u) + lz * (m * K + w)]; }, { life: life - .3, draw: 0, wait: .16, out: .2, c: mul(wine.c, .55), d: SILK });
    s.after(.03, () => { s.quake(.3, x, z); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; s.dust(x + Math.sin(a) * K * .55, .1, z + Math.cos(a) * K * .6, 2, { flat: true, v: [1, 3] }); } }); s.lamp(x + fx * 2, 3.4, z + fz * 2, 13, 9, life, { p: 1 }); s.trap = { ax, az, fx, fz, lx, lz, K, H, bx, bz };
  },
  land(s, x, z, r) {
    const q = s.trap; if (!q) return; const { ax, az, fx, fz, lx, lz, K, H } = q, X = ax - fx * .745 * K, Z = az - fz * .745 * K; s.quake(1.1, x, z); s.wave(X, Z, 2.0, .5, .55); s.light(X, 1.6, Z, 16, 7, .18); s.strand('light', (u) => .11 * Math.sin(u * Math.PI) ** .6, (u) => [X + lx * lerp(-.5, .5, u) * K, H + .12, Z + lz * lerp(-.5, .5, u) * K], { life: .26, draw: .02, out: .2, c: mul(ivory.c, 1.6), d: ivory.d });
    // the board splits, the bait bursts, and everything under the bar comes out at the sides of it
    s.sigil(X, Z, K * .46, { rings: 0, fill: 'cracks', y: H + .035, life: 1.55, in: .05, out: .3, spin: 0, c: mul(wine.c, .05), d: [.030, .010, .008] }); s.sigil(q.bx, q.bz, K * .34, { rings: 0, fill: 'pool', y: H + .03, life: 1.5, in: .22, out: .3, spin: 0, c: mul(wine.c, .02), d: [.16, .005, .008] }); s.gush(q.bx, .8, q.bz, 40, { v: [3, 11], up: 1.5, s: [.06, .16] }); meat(s, q.bx, .8, q.bz, 9);
    for (let i = 0; i < 9; i++) { const w = lerp(-.40, .40, i / 8) * K, px = X + lx * w, pz = Z + lz * w, d = i % 2 ? 1 : -1; s.gush(px, .5, pz, 10, { dir: [fx * d, .9, fz * d], cone: .5, v: [3, 9], s: [.05, .13] }); s.sigil(px + fx * d * .4, pz + fz * d * .4, rnd(.45, .8) * (1 + (i % 3) * .5), { rings: 0, fill: 'pool', y: H + .025 + i * .001, life: 1.5, in: .16, out: .3, spin: 0, yaw: i, c: mul(wine.c, .02), d: [.15, .005, .008] }); s.form('splintlath', px, H + .1, pz, rnd(.5, 1.1), { mat: 'bone', d: [.34, .25, .16], c: [0, 0, 0], v: [fx * d * rnd(1, 4) + rnd(-1, 1), rnd(4, 8), fz * d * rnd(1, 4) + rnd(-1, 1)], g: 15, spin: [rnd(-9, 9), 4, rnd(-9, 9)], land: .05, life: 2.2, in: 0, out: .5, bye: 'burn', yaw: i }); }
    s.ring(8, (a, i) => { const d = rnd(1, r * .8); s.after(.06 + i * .02, () => s.pool(x + Math.sin(a) * d, z + Math.cos(a) * d, rnd(1.2, 2.2))); }); s.after(.12, () => { for (let i = 0; i < 6; i++) s.pool(X + lx * lerp(-.4, .4, i / 5) * K, Z + lz * lerp(-.4, .4, i / 5) * K, 1.5); meat(s, X, .8, Z, 8, -fx * 3, -fz * 3); }); s.dust(X, .2, Z, 16, { flat: true, r: [.4, 3], v: [2, 6] }); s.after(1.45, () => { s.quake(.3, x, z); s.dust(x, .1, z, 12, { flat: true, r: [1, 4], v: [1, 3] }); });
  },
  hit(s, u, h) { s.gush(h.x, 1.0, h.z, 16, { v: [3, 9], up: 1.3 }); },
});
