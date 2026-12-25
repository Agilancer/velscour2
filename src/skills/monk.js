// The Monk's book. Prayer beads, lotus, brush and ink, gongs, a dragon of the river kind, a tiger that is only its stripes, incense: saffron, ink, jade green.
// He owns nothing, so everything here belongs to the temple: roof tiles, brooms, bowls, bells, the wooden man in the yard. See kit.js for the words.
import { P, T, TAU, rnd, pick, mul, lerp, ease, clamp } from './kit.js';
import { voiced } from './noise.js';

export const models = [];
const saffron = P('#ffb13d', 1.7, '#8a4a08'), inkwash = P('#ffd9a0', .8, '#08070a'), jade = P('#6fe0a4', 1.5, '#0d4a33'), lotus = P('#ffb0c4', 1.3, '#8c2b4c'), gold = P('#ffd36a', 1.8, '#7a4a0c'), vermil = P('#ff4a26', 1.9, '#6a0c06'), milk = P('#fff0d0', 1.2, '#8f7f60'), sea = P('#9fe8e0', 1.2, '#0a3d4a'), coal = P('#ff7a24', 2.4, '#5c1404'), dawn = P('#ffa07a', 1.7, '#a02c2c'), haze = P('#cfc6e0', .7, '#3a3448'), pine = P('#e0b070', .8, '#3a2010'), iron = P('#a8c4e8', 1.2, '#14161c');
const HALF = Math.PI / 2, CAM = Math.PI / 4, RX = Math.cos(CAM), RZ = -Math.sin(CAM), BX = -Math.sin(CAM), BZ = -Math.cos(CAM), WOOD = [.34, .22, .12], PINE = [.46, .32, .17], BRONZE = [.42, .26, .09], GILT = [.56, .36, .10], PATINA = [.19, .24, .17], CLOTH = [.55, .26, .04], SAND = [.40, .36, .28], INK = [.010, .009, .011], PINK = [.62, .27, .34], RED = [.46, .035, .018], STONE = [.32, .31, .29];
const fwd = (s, y = s.c.yaw) => [Math.sin(y), Math.cos(y)], back = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
/** Something that sits on him: at a bone, [left, up, ahead] of it in his own frame; dir where its +Y points, or it stands and turns with him. */
const on = (s, shape, bone, [l, h, f], size, dir, o = {}) => { const c = s.c, v = s.hand('R').clone(), turn = (a, u, w) => { const S = Math.sin(c.yaw), C = Math.cos(c.yaw); return [S * w + C * a, u, C * w - S * a]; }; return s.form(shape, c.x, -9, c.z, size, { life: 0, in: .2, out: .4, ...o, tick: (k, u, dt, t) => { const p = c.body.at(bone, v), D = typeof dir === 'function' ? dir(t) : dir, q = turn(l, h, f); k.x = p.x + q[0]; k.y = p.y + q[1]; k.z = p.z + q[2]; if (D) k.dir = turn(...D); else k.yaw = c.yaw + (o.turn || 0); o.on?.(k, t, dt); } }); };
/** Drops of ink. */
const blot = (s, x, y, z, n, o = {}) => s.G.fx.p.burst(x, y, z, { n, t: [T.drop, T.drop, T.gob], c: [.012, .010, .013], add: 0, lit: 1, up: 1.1, v: [1, 5], s: [.04, .12], g: 11, land: 2, st: .12, life: 1.4, ...o });
/** A dragon's head out of two halves and two lamps: pose(t) -> {x y z yaw pitch roll open k}. */
const loong = (s, K, life, o, pose) => { const put = (k, q, l, h, f, open = 0) => { const cy = Math.cos(q.yaw), sy = Math.sin(q.yaw), cp = Math.cos(q.pitch || 0), sp = Math.sin(q.pitch || 0), z = K * (q.k ?? 1), Y = h * cp - f * sp, F = h * sp + f * cp; k.x = q.x + (cy * l + sy * F) * z; k.y = q.y + Y * z; k.z = q.z + (-sy * l + cy * F) * z; k.yaw = q.yaw; k.pitch = (q.pitch || 0) + open; }, base = { life, in: .05, out: .18, how: 'fade', bye: 'burn', ...o }; s.form('loonghead', 0, -9, 0, K, { ...base, tick: (k, u, dt, t) => { const q = pose(t); k.s = K * (q.k ?? 1); put(k, q, 0, 0, 0); } }); s.form('loongjaw', 0, -9, 0, K, { ...base, tick: (k, u, dt, t) => { const q = pose(t); k.s = K * (q.k ?? 1); put(k, q, 0, .0, -.06, q.open || 0); } }); for (const e of o.eyes === 0 ? [] : [1, -1]) s.form('orb', 0, -9, 0, K * .10, { ...base, bye: 'fade', mat: 'plasma', p: 0, c: mul(o.eye || jade.c, 1.3), d: jade.d, tick: (k, u, dt, t) => { const q = pose(t); put(k, q, e * .19, .235, .085); } }); };
/** A thing that breaks and lies about. */
const fall = (s, shape, x, y, z, size, v, o = {}) => s.form(shape, x, y, z, size, { v, g: 17, land: .06, spin: [rnd(-9, 9), rnd(-6, 6), rnd(-9, 9)], life: rnd(1.0, 1.5), in: 0, out: .35, bye: 'burn', ...o });

export default voiced({
  // ================================================================================================ Martial Arts
  // everything they give a novice to break, one after the other: the board, the roof tile, the brick
  'Fist of Fury': {
    pal: [pine, saffron], trail: false, beat: .11, snd: { cast: [['whoosh', .5, 1.5], ['crate', .5, 1.6, .05]], again: [['whoosh', .4, 1.7], ['block', .45, 1.3, .04]], hit: [['hit', .5, 1.2]] },
    blow(s, b) {
      const [dx, dz] = fwd(s, b.yaw), k = (b.i + (s.turn | 0)) % 3, D = 1.18 + b.i * .12, x = b.x + dx * D, z = b.z + dz * D, y = [1.25, 1.0, 1.4][b.i % 3], M = [{ mat: 'paper', d: PINE, c: mul(pine.c, .10) }, { mat: 'stone', d: [.13, .15, .18], c: [.02, .02, .03] }, { mat: 'stone', d: [.36, .13, .07], c: [.05, .015, .01] }][k];
      for (const m of [1, -1]) s.form(['halfboard', 'rooftile', 'slab'][k], x, y, z, [[1.15, 1.15, 1.1], [1.15, 1.0, .62], [.46, .85, .42]][k], { ...M, yaw: b.yaw + (k === 1 ? HALF : 0), roll: k ? 0 : m > 0 ? 0 : Math.PI, life: 1.3, in: .02, how: 'fade', out: .35, bye: 'burn', tick: (q, u, dt, t) => { if (k) { q.x0 ??= m * .26; if (!q.v) { q.x = x + dz * q.x0; q.z = z - dx * q.x0; } } if (t > .035 && !q.v) { q.v = [dx * rnd(3, 5) + dz * m * rnd(1.4, 3), rnd(1.5, 4), dz * rnd(3, 5) - dx * m * rnd(1.4, 3)]; q.g = 17; q.land = .07; q.spin = [rnd(-9, 9), rnd(-5, 5), m * rnd(4, 11)]; } } });
      s.after(.035, () => { s.chips(x, y, z, 11, { c: [[.42, .29, .15], [.14, .15, .18], [.36, .13, .07]][k], dir: [dx, .3, dz], cone: .9, v: [2, 7], s: [.03, .10] }); s.dust(x, y, z, 4, { c: k === 2 ? [.34, .16, .10] : [.36, .31, .24], v: [.6, 2.4], s: [.12, .22], s1: [.4, .7], a: [.2, .4] }); s.form('ring', x, y, z, .34, { mat: 'ghost', p: 1, dir: [dx, 0, dz], life: .16, in: .02, to: 2.4, out: .12, a: .7 }); s.light(x, y, z, 8, 2.6, .10, { p: 1 }); });
    },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 5, { dir: [h.dx, .5, h.dz], cone: .5, v: [2, 6] }); },
  },

  // the posts in the yard come up to be stepped on, and he goes over them with one foot out
  'Flying Kick': {
    pal: [saffron, pine], go: .30, trail: false, snd: { cast: [['whoosh', .7, 1.1], ['wood', .5, 1.2]], land: [['hit', .7, .7]], hit: [['hit', .8, .8], ['block', .4, .8]] },
    leave(s, x, z) { s.q0 = { x, z, d: 0, n: 0, y: 1, vx: 0, vz: 0 }; const q = s.q0, c = s.c; for (let i = 0; i < 2; i++) s.strand('silk', (u) => .11 * (1 - u * .6), (u) => { const p = q.h?.[Math.min(q.h.length - 1, Math.round(u * 15))] || [c.x, 1.3, c.z]; return [p[0] + Math.sin(u * 9 + i * 2) * .08 * u, p[1] + (i ? .10 : -.06) * u + Math.sin(u * 7 + i * 3) * .07 * u, p[2] + Math.cos(u * 8 + i) * .08 * u]; }, { life: .95, draw: 0, out: .45 }); },
    run(s, dt, t) { const c = s.c, q = s.q0, u = clamp(t / .30); c.y = Math.sin(u * Math.PI) * .95; (q.h ||= []).unshift([c.x, c.y + 1.15, c.z]); if (q.h.length > 16) q.h.pop(); if (Math.hypot(c.x - q.x, c.z - q.z) > .85) { q.x = c.x; q.z = c.z; const top = Math.max(.35, c.y), X = c.x, Z = c.z, K = 1.45, w = rnd(-.10, .10), l = rnd(0, 6); s.form('plumpost', X, -9, Z, K, { mat: 'living', d: WOOD, c: mul(pine.c, .12), yaw: l, life: 1.5, in: 0, out: 0, tick: (k, _, d2, a) => { const e = 1 - (1 - clamp(a / .07)) ** 2, o = clamp((a - 1.05) / .4); k.y = lerp(-K, top - K, e) - o * o * (top + .1); k.pitch = w * clamp((a - .08) / .2) + o * .1; k.roll = -w * clamp((a - .08) / .3); } }); s.dust(X, .1, Z, 5, { flat: true, v: [.6, 2], c: [.26, .23, .19] }); s.chips(X, .05, Z, 5, { v: [1, 3] }); s.say([['wood', .4, 1 + q.n++ * .16]], X, Z); } },
    arrive(s, x, z) { const c = s.c, [dx, dz] = fwd(s); c.y = 0; const X = x + dx * .9, Z = z + dz * .9; s.sigil(X, Z, .55, { y: 1.1, tilt: HALF, yaw: c.yaw, rings: 2, fill: 'none', spokes: 14, life: .24, in: .03, to: 2.1, how: 'fade', c: mul(saffron.c, .8) }); s.dust(x, .2, z, 10, { flat: true, dir: [dx, .1, dz], cone: 1, v: [2, 5] }); s.wave(X, Z, .5, .22); s.quake(.20, x, z); s.light(X, 1.1, Z, 16, 4, .2); },
    hit(s, u, h) { s.gush(h.x, h.y + .3, h.z, 9, { dir: [h.dx, .6, h.dz], cone: .4, v: [3, 8] }); },
  },

  // one breath, one brush, all the way round him: the circle is painted on the floor with his heel
  'Sweeping Crescent': {
    pal: [inkwash, saffron], trail: false, snd: { cast: [['~hiss', .5, 700, 2600, .34, 1.2], ['whoosh', .6, .8]], hit: [['hit', .6, .9], ['squelch', .3, 1.4]] },
    blow(s, b) {
      const { x, z } = b, R = b.r * .80, n = 15, a0 = s.c.yaw + 2.6; s.arc('brush', { y: .42, r: b.r * 1.02, w: .75, from: 150, to: -190, life: .5, c: mul(inkwash.c, .9), d: INK });
      for (let i = 0; i < n; i++) { const a = a0 - i / n * TAU * .94, w = .16 * i / n, fat = 1.25 - i / n * .62; s.form('brushmark', x + Math.sin(a) * R, .035 + i * .0012, z + Math.cos(a) * R, [fat * 1.6, .78 * R / 1.55, .4], { mat: 'ink', c: mul(saffron.c, i > 11 ? .5 : .16), d: INK, yaw: a - HALF, pitch: HALF, wait: w, life: 1.75 - w, in: .04, how: 'draw', out: .6, bye: 'burn' }); if (i % 2) s.after(w, () => blot(s, x + Math.sin(a) * (R + .15), .3, z + Math.cos(a) * (R + .15), 3, { dir: [Math.sin(a - 1), .5, Math.cos(a - 1)], cone: .5, v: [2, 6] })); }
      s.ring(9, (a) => s.dust(x + Math.sin(a) * R, .1, z + Math.cos(a) * R, 1, { dir: [Math.sin(a), .1, Math.cos(a)], v: [1, 3], c: [.10, .095, .10] })); s.wave(x, z, .35, .2);
    },
    hit(s, u, h) { blot(s, h.x, h.y - .4, h.z, 5); s.gush(h.x, h.y - .3, h.z, 6, { dir: [h.dx, .6, h.dz], cone: .5 }); },
  },

  // the wooden man from the yard stands behind them, and he takes it apart through them, arm by arm
  'Hundred Fists': {
    pal: [saffron, pine], beat: .085, trail: false, snd: { cast: [['wood', .6, 1.0]], again: [['wood', .5, 1.35], ['whoosh', .25, 2]], hit: [['hit', .35, 1.5]] },
    blow(s, b) {
      const [dx, dz] = fwd(s); if (!b.i) { const X = b.x + dx * 2.25, Z = b.z + dz * 2.25, K = 2.15, w = s.w = { X, Z, K, j: 0, end: 0 }; const jolt = (k, t) => { w.j *= .82; k.x = X + dx * w.j; k.z = Z + dz * w.j; k.roll = w.r || 0; }; s.form('woodman', X, 0, Z, K, { mat: 'living', d: WOOD, c: mul(pine.c, .14), yaw: s.c.yaw + Math.PI, life: 1.35, in: .07, how: 'rise', out: .4, bye: 'burn', tick: (k, u, dt, t) => { jolt(k, t); if (w.end) { w.r = lerp(w.r || 0, .34, .12); k.pitch = -w.r * .6; } } }); w.arm = [[.62, .5], [.62, -.5], [.48, .28], [.48, -.28], [.36, 0]].map(([h, a], i) => { const y = s.c.yaw + Math.PI + a, d = [Math.sin(y), .06, Math.cos(y)]; return s.form('woodarm', X + d[0] * .2, h * K, Z + d[2] * .2, K * .92, { mat: 'living', d: [.42, .28, .15], c: mul(pine.c, .16), dir: d, life: 1.3, in: .08, how: 'rise', out: .3, bye: 'burn', tick: (k) => { if (!k.v) { k.x = X + d[0] * .2 + dx * w.j; k.z = Z + d[2] * .2 + dz * w.j; } } }); }); s.dust(X, .1, Z, 8, { flat: true, v: [1, 2.5] }); }
      const w = s.w, m = b.i % 2 ? 1 : -1, y = 1.15 + (b.i % 3 - 1) * .24, L = .22 * m, x0 = b.x + dx * .7 + dz * L, z0 = b.z + dz * .7 - dx * L; w.j = .20; s.form('upfist', x0, y, z0, .52, { mat: 'aura', p: 0, c: mul(saffron.c, 1.1), dir: [dx, 0, dz], roll: m > 0 ? 0 : Math.PI, life: .15, in: .02, out: .10, how: 'fade', v: [dx * 9, 0, dz * 9] }); s.strand('light', (u) => .06 * (1 - u), (u) => [x0 + dx * (1.1 - u * 1.2), y, z0 + dz * (1.1 - u * 1.2)], { life: .14, draw: .02, out: .1 });
      const a = w.arm[b.i]; if (a) s.after(.03, () => { const e = a.dir; a.v = [e[0] * 2 + dz * m * 4 + rnd(-1, 1), rnd(4, 7), e[2] * 2 - dx * m * 4 + rnd(-1, 1)]; a.g = 17; a.land = .07; a.dir = null; a.yaw = Math.atan2(e[0], e[2]); a.pitch = HALF; a.roll = 0; a.spin = [rnd(-14, 14), rnd(-5, 5), rnd(-9, 9)]; s.chips(a.x, a.y, a.z, 6, { c: [.44, .31, .17], v: [2, 5] }); });
      if (b.i === b.n - 1) s.after(.03, () => { w.end = 1; w.j = .4; s.chips(w.X, 1.2, w.Z, 24, { c: [.44, .31, .17], dir: [dx, .5, dz], cone: 1, v: [2, 8], s: [.04, .14] }); s.wave(w.X, w.Z, .45, .2); s.quake(.18); s.light(w.X, 1.2, w.Z, 14, 4, .16); s.say([['crate', .7, .8]], w.X, w.Z); });
    },
    hit(s, u, h) { s.gush(h.x, h.y + rnd(-.2, .4), h.z, 3, { dir: [h.dx, .4, h.dz], cone: .5, v: [2, 6] }); },
  },

  // he keeps that hand in hot iron sand. The sand remembers it: wherever it strikes, it stands on end
  'Iron Palm': {
    pal: [iron, coal], trail: false, snd: { cast: [['whoosh', .6, .6]], hit: [['anvil', .5, .7], ['iron', .7, .8], ['hit', .7, .6]], land: [['~hiss', .5, 5200, 900, .5, 3], ['~tone', .4, 62, 40, .5, 'sawtooth']] },
    blow(s, b) {
      const [dx, dz] = fwd(s), x = b.x + dx * 1.15, z = b.z + dz * 1.15, K = 1.9; for (let i = 0; i < 3; i++) s.form('ironsand', x + dx * i * .10, 1.15, z + dz * i * .10, K * [1, .72, .5][i], { mat: 'metal', d: [[.10, .10, .115], [.06, .06, .07], [.15, .10, .08]][i], c: mul(i === 2 ? coal.c : iron.c, .25), yaw: s.c.yaw, roll: i, life: .75, in: .035, how: 'slam', out: .22, bye: 'burn', tick: (k, u, dt, t) => { const w = 1 + Math.sin(t * 60 + i) * .07 * Math.exp(-t * 5); k.s = [K * [1, .72, .5][i] * w, K * [1, .72, .5][i] * w, K * [1, .72, .5][i] * (1.25 - t * .5)]; } });
      for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + .2, q = .55 + (i % 2) * .4; s.strand('stitch', (u) => .055 * Math.sin(u * Math.PI) + .02, (u) => { const e = Math.sin(u * Math.PI) * q, f = (u - .5) * 1.7; return [x + dx * f + dz * Math.cos(a) * e, 1.15 + Math.sin(a) * e * .95, z + dz * f - dx * Math.cos(a) * e]; }, { life: .5, wait: .02, draw: .06, out: .2, c: mul(iron.c, .5), d: [.04, .042, .05] }); }
      s.bits(T.ember, x, 1.15, z, 16, { p: 1, dir: [dx, .3, dz], cone: 1, v: [2, 7], g: 8, land: 3, s: [.02, .05] }); s.light(x, 1.2, z, 18, 4, .16, { p: 1 }); s.quake(.24);
      s.after(.55, () => s.G.fx.p.burst(x, 1.1, z, { n: 40, t: T.splinter, c: [.05, .05, .058], add: 0, lit: 1, r: .4, v: [.2, 1.4], s: [.02, .045], g: 13, land: 3, life: [.8, 1.5] }));
    },
    land(s, x, z, r) { const n = 26; for (let i = 0; i < n; i++) { const q = i / n * TAU, l = i % 2; s.form('ironsand', x + Math.cos(q) * r * (.52 + l * .30), .02, z + Math.sin(q) * r * (.52 + l * .30), .30 - l * .08, { mat: 'metal', d: [.075, .075, .085], c: mul(iron.c, .16), dir: undefined, pitch: -HALF, yaw: q, wait: .03 + l * .04, life: 1.2, in: .05, how: 'grow', out: .5, bye: 'burn' }); } s.sigil(x, z, r, { rings: 0, fill: 'rays', life: 1.6, in: .06, out: .9, spin: 0, c: mul(iron.c, .10), d: [.02, .02, .026] }); s.dust(x, .1, z, 8, { flat: true, v: [1, 3], c: [.08, .08, .09] }); s.wave(x, z, .4, .2); },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 11, { dir: [h.dx, .5, h.dz], cone: .5, v: [3, 8] }); },
  },

  // a crane the height of a house, on one leg, turning
  'Spinning Crane Kick': {
    pal: [milk, vermil], snd: { cast: [['wind', .8, 1.2], ['shriek', .35, 1.5]], hit: [['whoosh', .5, 1.4], ['slash', .4, 1.2]] },
    funnel(s, o, dur) {
      const K = 2.5, W = 3.4, turn = (t) => t * 6.2, bob = (t) => Math.sin(t * 6) * .10, lift = clamp; s.form('crane', o.x, 0, o.z, K, { at: o, mat: 'bone', d: [.66, .64, .60], c: mul(milk.c, .10), life: 0, in: .22, how: 'tall', tick: (k, u, dt, t) => { k.yaw = turn(t); k.y = bob(t) * .3; k.pitch = Math.sin(t * 5) * .05; } }); s.form('orb', 0, 0, 0, [.15, .08, .18], { mat: 'flesh', d: RED, c: mul(vermil.c, .3), life: 0, in: .3, tick: (k, u, dt, t) => { const a = turn(t); k.x = o.x + Math.sin(a) * .375 * K; k.z = o.z + Math.cos(a) * .375 * K; k.y = 1.10 * K + bob(t) * .3; } });
      for (const m of [1, -1]) for (const l of [0, 1]) s.form('cranewing', 0, 0, 0, W, { mat: l ? 'ink' : 'bone', d: l ? INK : [.70, .68, .64], c: l ? mul(milk.c, .10) : mul(milk.c, .08), life: 0, in: .25, how: 'grow', tick: (k, u, dt, t) => { const a = turn(t), e = clamp(t / .3); k.s = [m * W * (l ? .98 : 1), W * (l ? .55 : .85), W]; k.yaw = a; k.x = o.x + Math.cos(a) * m * .14; k.z = o.z - Math.sin(a) * m * .14; k.y = (.66 - l * .025) * K + bob(t); k.roll = m * (.20 + Math.sin(t * 7) * .16) * e; k.pitch = .10; } });
      for (const m of [1, -1]) s.strand('smoke', (u) => .30 * (1 - u * .7), (u, t) => { const a = turn(t) - m * 0 + (m > 0 ? 0 : Math.PI) - u * -2.2, R = W * .92; return [o.x + Math.cos(a) * R * (1 - u * .1), .66 * K + bob(t) - u * .7, o.z - Math.sin(a) * R * (1 - u * .1)]; }, { life: 0, draw: .3, c: mul(milk.c, .7), d: [.30, .30, .34] });
      s.sigil(o.x, o.z, 1.9, { at: o, rings: 0, fill: 'ripple', life: 0, in: .3, spin: 3, c: mul(milk.c, .30), d: [.05, .05, .06] }); const L = s.lamp(o.x + 1, 2.2, o.z + 1, 8, 5); let e = 0;
      return (dt, t) => { L.x = o.x + 1; L.z = o.z + 1; if ((e += dt) > .06) { e = 0; const a = turn(t) + rnd(0, 1.5), R = rnd(.8, 2.6); s.one(T.feather, o.x + Math.cos(a) * R, rnd(.6, 1.9), o.z - Math.sin(a) * R, { c: [.62, .60, .56], add: 0, lit: 1, s: rnd(.10, .2), vx: -Math.sin(a) * 3, vz: -Math.cos(a) * 3, vy: rnd(-.4, .8), g: 1.2, spin: 4, life: 1.1 }); s.dust(o.x + Math.cos(a) * 1.4, .08, o.z - Math.sin(a) * 1.4, 1, { flat: true, dir: [-Math.sin(a), .1, -Math.cos(a)], v: [1, 3] }); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 5, { dir: [h.dx, .3, h.dz], cone: .3, v: [3, 7] }); },
  },

  // he touches them, once, with two fingers. Then the chart of the body hangs behind them, and its points go out one by one
  'Quivering Palm': {
    pal: [jade, vermil], trail: false, lead: .62, snd: { cast: [['~tone', .3, 990, 990, .7, 'sine'], ['~tone', .2, 1485, 1480, .6, 'sine', .04]], hit: [['heart', .8, 1.1]], land: [['heart', 1, .7], ['gib', .7, .9], ['~tone', .3, 330, 60, .4, 'sine']] },
    blow(s, b) { const [dx, dz] = fwd(s), x = b.x + dx * 1.0, z = b.z + dz * 1.0; for (let i = 0; i < 3; i++) s.sigil(x + dx * i * .22, z + dz * i * .22, .22 + i * .12, { y: 1.25, tilt: HALF, yaw: s.c.yaw, rings: 1, fill: 'none', wait: i * .05, life: .45, in: .03, to: 2.2, how: 'fade', c: mul(jade.c, .9) }); s.light(x, 1.2, z, 7, 2.5, .2); },
    mark(s, x, z, r, lead) {
      const H = 2.9, X = x + BX * .7, Z = z + BZ * .7, at = (u, v) => [X + RX * u * H, .12 + v * H, Z + RZ * u * H], line = (L, i) => { const n = L.length - 1; s.strand('beads', .05, (u) => { const q = Math.min(n - 1e-4, u * n), j = q | 0, f = q - j; return at(lerp(L[j][0], L[j + 1][0], f), lerp(L[j][1], L[j + 1][1], f)); }, { wait: i * .025, life: lead + .10 - i * .025, draw: .16, out: .08, c: mul(jade.c, 1.0), d: jade.d }); };
      const body = [[[0, 1.0], [.075, .945], [.075, .87], [.03, .82], [.04, .79], [.16, .765], [.21, .63], [.245, .47], [.27, .38]], [[.27, .38], [.215, .47], [.165, .60], [.13, .67], [.115, .52], [.13, .42], [.115, .24], [.10, .05], [.15, .0]], [[.15, 0], [.055, .02], [.045, .24], [.0, .40]]]; body.forEach((L, i) => { line(L, i); line(L.map(([u, v]) => [-u, v]), i); }); line([[0, .97], [0, .80], [0, .62], [0, .40]], 3); line([[-.07, .72], [0, .69], [.07, .72], [.05, .55], [-.05, .55], [-.07, .72]], 4);
      s.pts = [[0, .955], [0, .84], [.115, .735], [-.115, .735], [0, .64], [0, .50], [.05, .28], [-.05, .28]].map(([u, v]) => at(u, v)); s.pts.forEach((p, i) => { s.form('orb', ...p, .13, { mat: 'plasma', wait: .12 + i * .05, life: lead - .10 - i * .05, in: .04, how: 'pop', out: .03, tick: (k, u, dt, t) => { k.s = .13 * (1 + .35 * Math.sin(t * 26)); } }); s.after(.12 + i * .05, () => { s.say([['~tone', .16, 520 + i * 90, 520 + i * 90, .10, 'sine']], x, z); }); }); s.lamp(X + 1, 1.8, Z + 1, 7, 4, lead);
    },
    land(s, x, z, r) { s.pts?.forEach((p, i) => { s.gush(p[0], p[1], p[2], 7, { v: [2, 8], up: .4 }); s.form('orb', ...p, .16, { p: 1, mat: 'plasma', life: .12, in: .01, to: 2.4, out: .1, a: .8 }); }); s.gush(x, 1.2, z, 30, { v: [3, 9], up: .9, s: [.04, .13] }); s.pool(x, z, 2.0, .95); s.G.gibs?.meat?.(x, 1.2, z, 3, 0, 0, 1); s.light(x, 1.4, z, 26, 5, .25, { p: 1 }); s.wave(x, z, .8, .22 * r); s.quake(.34, x, z); },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 4); },
  },

  // four more arms come out of his back, bronze, each with something of its own to do
  'Asura Stance': {
    pal: [vermil, gold], snd: { cast: [['growl', .7, .6], ['bone', .6, .7, .05], ['bone', .5, .9, .16], ['iron', .5, .8, .25], ['~tone', .35, 110, 98, .9, 'sawtooth', .1]] },
    bless(s) {
      const c = s.c, L = [[1, .24, 1.0, .9, 'lawwheel', .42], [-1, .24, 1.0, .9, 'butterlamp', .46], [1, .06, 1.25, .12, 'dagger', .62], [-1, .06, 1.25, .12, 'joss', .8]];
      L.forEach(([m, h, a, u0, item, k], i) => { const sway = (t) => [m * (a + Math.sin(t * 2.1 + i) * .08), u0 + Math.sin(t * 1.7 + i * 2) * .12, -.22 + Math.sin(t * 1.3 + i) * .10], K = .98; on(s, 'sparearm', 'chest', [m * .10, h, -.16], [K, K, K], sway, { mat: 'metal', d: BRONZE, c: mul(gold.c, .12), wait: .10 + i * .07, in: .16, how: 'tall' }); const v = s.hand('R').clone(); s.form(item, c.x, -9, c.z, k, { mat: item === 'dagger' ? 'metal' : item === 'joss' ? 'paper' : 'metal', d: item === 'joss' ? [.5, .10, .04] : GILT, c: mul(gold.c, .2), wait: .24 + i * .07, life: 0, in: .12, how: 'pop', out: .3, tick: (q, _, dt, t) => { const p = c.body.at('chest', v), D = sway(t + .14), n = Math.hypot(...D), S = Math.sin(c.yaw), C = Math.cos(c.yaw), l = m * .10 + D[0] / n * K * .97, f = -.16 + D[2] / n * K * .97; q.x = p.x + C * l + S * f; q.z = p.z - S * l + C * f; q.y = p.y + h + D[1] / n * K * .97; q.yaw = c.yaw; if (item === 'lawwheel') q.roll = t * 5; else q.dir = item === 'dagger' ? [C * m * .5, .9, -S * m * .5] : [0, 1, 0]; } }); });
      const v = s.hand('R').clone(), h0 = () => c.body.at('head', v); for (let i = 0; i < 9; i++) s.form('flameTongue', c.x, -9, c.z, .42, { mat: 'ember', p: 0, wait: .3 + i * .02, life: 0, in: .2, how: 'tall', a: .8, tick: (k, u, dt, t) => { const p = h0(), a = (i / 8 - .5) * 3.6, S = Math.sin(c.yaw), C = Math.cos(c.yaw), R = .30; k.x = p.x - S * .20 + C * Math.sin(a) * R; k.z = p.z - C * .20 - S * Math.sin(a) * R; k.y = p.y + .10 + Math.cos(a) * R; k.dir = [C * Math.sin(a) - S * .3, Math.cos(a) + .25, -S * Math.sin(a) - C * .3]; k.s = .30 + .08 * Math.sin(t * 9 + i * 2); } });
      s.after(.1, () => { const [dx, dz] = fwd(s); s.gush(c.x - dx * .2, 1.4, c.z - dz * .2, 26, { dir: [-dx, .4, -dz], cone: .9, v: [2, 7] }); s.pool(c.x - dx * .7, c.z - dz * .7, 1.2, .8); s.quake(.2); }); s.light(c.x, 1.6, c.z, 22, 5, .4); const l = s.lamp(c.x, 2.0, c.z, 8, 3.6); return () => { l.x = c.x; l.z = c.z; };
    },
    fade(s) { const c = s.c; for (let i = 0; i < 4; i++) fall(s, 'sparearm', c.x + rnd(-.3, .3), 1.3, c.z + rnd(-.3, .3), .9, [rnd(-3, 3), rnd(1, 4), rnd(-3, 3)], { mat: 'metal', d: BRONZE, c: mul(gold.c, .1) }); s.say([['iron', .5, .6], ['iron', .4, .8, .12]], c.x, c.z); },
  },

  // nine strokes: the sign for wrath. He writes it on them, and it is not finished until they are
  'Grandmaster Flurry': {
    pal: [vermil, inkwash], beat: .085, lead: .84, trail: false, snd: { cast: [['slash', .4, 1.5]], again: [['~hiss', .3, 900, 3000, .07, 1.2], ['whoosh', .3, 1.8]], hit: [['slash', .35, 1.6]], land: [['slam', .8, .8], ['~hiss', .6, 3600, 300, .5, 1], ['fire_boom', .5, .8]] },
    blow(s, b) {
      const [dx, dz] = fwd(s), G = s.g ||= { x: b.x + dx * 1.5 + BX * 1.0, z: b.z + dz * 1.5 + BZ * 1.0 }, H = 3.0, at = (u, v) => [G.x + RX * u * H, .30 + v * H, G.z + RZ * u * H];
      const S = [[[-.28, .96], [-.40, .67], [-.08, .47]], [[-.10, .88], [-.24, .62], [-.46, .46]], [[-.52, .74], [-.25, .765], [.0, .79]], [[.06, .90], [.42, .93], [.28, .64], [.04, .47]], [[.12, .82], [.30, .60], [.52, .45]], [[-.36, .32], [-.42, .22], [-.50, .10]], [[-.20, .35], [-.14, .05], [.20, .03], [.27, .19]], [[.0, .38], [.05, .31], [.08, .22]], [[.32, .36], [.41, .28], [.50, .14]]][b.i]; if (!S) return; const n = S.length - 1, left = .84 - b.i * .085, W = [1, 1, 1.05, .9, 1.25, 1.2, .95, 1.1, 1.2][b.i];
      s.strand('blood', (u) => .20 * W * (.55 + .75 * Math.sin(Math.min(1, u * 1.25 + .1) * 2.4)) * (u > .85 ? 1 - (u - .85) * 3 : 1), (u) => { const q = Math.min(n - 1e-4, u * n), j = q | 0, f = q - j, g = f * f * (3 - 2 * f); return at(lerp(S[j][0], S[j + 1][0], g), lerp(S[j][1], S[j + 1][1], f)); }, { life: left + .16, draw: .06, out: .14, flow: 0, c: mul(vermil.c, .55), d: [.34, .016, .008] });
      const e = at(...S[n]), m = b.i % 2 ? 1 : -1; blot(s, ...e, 4, { c: [.34, .016, .010], v: [1, 4] }); s.arc('blood', { y: 1.1, r: b.r * .9, w: .5, from: -60 * m, to: 60 * m, roll: rnd(-.8, .8), life: .18, c: mul(vermil.c, .6), d: [.20, .01, .006] }); if (!b.i) s.lamp(G.x + 1.4, 1.8, G.z + 1.4, 8, 4.5, .95);
    },
    land(s, x, z, r) { const G = s.g || { x, z }; for (let i = 0; i < 40; i++) { const u = rnd(-.5, .5) * 2.8, v = rnd(.3, 3.2); s.one(pick([T.gob, T.drop, T.drop]), G.x + RX * u, v, G.z + RZ * u, { c: [.36, .016, .010], add: 0, lit: 1, vx: rnd(-1, 5), vz: rnd(-1, 5), vy: rnd(-1, 4), g: 12, land: 2, s: rnd(.06, .18), life: 1.4 }); } s.sigil(x, z, r * 1.2, { rings: 0, fill: 'cracks', life: 2, in: .05, out: 1, c: mul(vermil.c, .5), d: [.03, .008, .006] }); s.bits([21, 22, 23], x, 1, z, 14, { v: [2, 6], s: [.2, .4], s1: .05, life: [.3, .6] }); s.pool(x, z, 1.8, .9); s.light(x, 1.5, z, 34, 6, .25); s.wave(x, z, .9, .25 * r); s.quake(.4, x, z); },
    hit(s, u, h) { s.gush(h.x, h.y + rnd(-.3, .5), h.z, 4, { dir: [h.dx, .3, h.dz], cone: .4, v: [3, 8] }); },
  },

  // ================================================================================================ Spirit & Mantras
  // two fish, one of ink and one of milk, chasing each other through whoever is in the way
  'Chi Bolt': {
    pal: [jade, milk], fast: 13, trail: false, snd: { cast: [['bubble', .4, 1.2], ['~tone', .22, 440, 660, .16, 'sine'], ['~tone', .18, 660, 440, .16, 'sine', .06]], hit: [['wet', .4, 1.5], ['~tone', .2, 880, 440, .12, 'sine']] },
    cast(s) { const [x, z] = s.ahead(.7); s.sigil(x, z, .5, { y: 1.15, tilt: HALF, yaw: s.c.yaw, rings: 1, fill: 'spiral', spin: 8, life: .3, in: .06, to: 1.7, how: 'fade', c: mul(jade.c, .6), d: mul(jade.d, .4) }); },
    shot(s, q) {
      for (const e of [0, 1]) { const w = (t) => t * 12 + e * Math.PI, o = [0, 0, 0], R = .27; s.fly(q, 'yinfish', .62, { face: 'yaw', mat: e ? 'bone' : 'ink', d: e ? [.78, .75, .68] : INK, c: e ? mul(milk.c, .25) : mul(jade.c, 1.0), in: .05, on: (k, t, dt) => { const v = Math.hypot(q.vx, q.vz) || 1, a = w(t), r = R * clamp(t / .12); o[0] = q.vz / v * Math.cos(a) * r; o[1] = Math.sin(a) * r; o[2] = -q.vx / v * Math.cos(a) * r; k.x += o[0]; k.y += o[1]; k.z += o[2]; k.yaw += Math.sin(t * 22 + e * 2) * .28; k.roll = a + HALF; (k.h ||= []).unshift([k.x, k.y, k.z]); if (k.h.length > 14) k.h.pop(); q['f' + e] = k; } }); s.strand(e ? 'silk' : 'smoke', (u) => (e ? .075 : .13) * (1 - u * .9), (u) => { const h = q['f' + e]?.h; return h?.[Math.min(h.length - 1, Math.round(u * 13))] || [q.x, q.y, q.z]; }, { life: 0, draw: 0, src: q, feed: [], max: 2, out: .25, c: e ? mul(milk.c, .7) : [.03, .03, .035], d: e ? mul(jade.d, 1.2) : [.012, .012, .015] }); }
      q.lamp = s.lamp(q.x, 1, q.z, 6, 3); q.tick = () => { q.lamp.x = q.x; q.lamp.z = q.z; };
    },
    die(s, q) { s.G.stage.lights.remove(q.lamp); s.sigil(q.x, q.z, .4, { y: q.y, tilt: HALF, yaw: Math.atan2(q.vx, q.vz), rings: 1, fill: 'ripple', life: .35, in: .03, to: 2.2, how: 'fade', c: mul(jade.c, .6), d: mul(jade.d, .3) }); blot(s, q.x, q.y, q.z, 6); s.bits(T.bubble, q.x, q.y, q.z, 5, { v: [.5, 2] }); },
    hit(s, u, h) { blot(s, h.x, h.y, h.z, 4); s.gush(h.x, h.y, h.z, 5, { dir: [h.dx, .3, h.dz], cone: .4 }); s.sigil(h.x, h.z, .30, { y: h.y, tilt: HALF, yaw: Math.atan2(h.dx, h.dz), rings: 1, life: .3, in: .02, to: 2.4, how: 'fade', c: mul(jade.c, .8) }); },
  },

  // the flower shuts over him, breathes twice, and lets him out
  'Mantra of Healing': {
    pal: [lotus, gold], snd: { cast: [['choir', .35, 1.2], ['~tone', .22, 262, 262, 1.4, 'sine', .05], ['~tone', .18, 392, 392, 1.3, 'sine', .15], ['drip', .4, 1.2, .5]] },
    land(s, x, z) {
      const c = s.c; s.ring(16, (a, i) => { const l = i % 2, n = l ? .30 : .44, K = l ? 1.65 : 2.05, w = l ? .03 : 0; s.form('lotusleaf', x, 0, z, 1, { mat: 'flesh', d: l ? [.70, .40, .45] : PINK, c: mul(lotus.c, l ? .30 : .16), yaw: -a - HALF, wait: w, life: 1.75 + rnd(0, .1), in: 0, out: .45, bye: 'burn', tick: (k, u, dt, t) => { const g = clamp(t / .22), shut = ease(clamp((t - .10) / .30)), op = clamp((t - 1.0) / .42), br = Math.sin(t * 8) * .035 * shut * (1 - op); k.pitch = lerp(-1.42, l ? .02 : -.10, shut) - ease(op) * (l ? 1.0 : 1.35) + br; k.s = [K * .95 * ease(g), K * ease(g), K * ease(g)]; k.x = c.x + Math.cos(a) * n; k.z = c.z + Math.sin(a) * n; k.y = .04; } }); }, .1);
      s.sigil(x, z, 1.9, { at: c, rings: 0, fill: 'ripple', life: 1.9, in: .2, out: .7, spin: .4, c: mul(jade.c, .22), d: [.010, .05, .04] }); s.lamp(x, 1.2, z, 10, 4.2, 1.6, { p: 1 }); s.light(x, 1.2, z, 14, 4, .4); s.during(1.5, (dt, t) => { if (t > .4 && Math.random() < .55) s.one(T.mote, c.x + rnd(-.5, .5), rnd(.5, 1.6), c.z + rnd(-.5, .5), { p: 1, vy: rnd(.7, 2), s: rnd(.03, .07), life: 1.1 }); if (t > 1 && Math.random() < .4) s.one(T.petal, c.x + rnd(-.9, .9), rnd(.6, 1.4), c.z + rnd(-.9, .9), { c: [.62, .27, .34], add: 0, lit: 1, vx: rnd(-1, 1), vy: rnd(.2, 1), vz: rnd(-1, 1), g: 1.5, s: .11, spin: 3, life: 1.2 }); });
    },
  },

  // the temple bell comes down out of the dark and stops just over the floor. The log is already on its way
  'Radiant Bell': {
    pal: [gold, jade], lead: .52, snd: { cast: [['whoosh', .5, .5]], land: [['bell', 1.1, .42], ['gong', .7, .7], ['~tone', .5, 98, 97, 2.6, 'sine'], ['~tone', .25, 247, 245, 2.0, 'sine']], hit: [['~tone', .3, 180, 60, .2, 'sine']] },
    mark(s, x, z, r, lead) {
      const K = 2.35, X = x + BX * 1.55, Z = z + BZ * 1.55, ya = Math.atan2(RX, RZ), shake = (t) => (t > lead ? Math.exp(-(t - lead) * 2.2) : 0); s.sigil(x, z, r, { rings: 1, band: 'dots', life: lead + .1, in: lead, how: 'close', spin: .5, c: mul(gold.c, .5) });
      s.form('bonsho', X, 9, Z, K, { mat: 'metal', d: PATINA, c: mul(gold.c, .16), life: 1.85, in: 0, out: 0, tick: (k, u, dt, t) => { const e = clamp(t / (lead * .55)), o = clamp((t - 1.45) / .4); k.y = lerp(8, .32, 1 - (1 - e) ** 3) + Math.sin(clamp((t - lead * .55) / .2) * Math.PI) * .10 + o * o * 8; const h = shake(t); k.roll = Math.sin((t - lead) * 11) * .085 * h; k.pitch = Math.sin((t - lead) * 9) * .03 * h; k.s = [K * (1 + Math.sin(t * 95) * .012 * h), K, K * (1 - Math.sin(t * 95) * .012 * h)]; } });
      s.form('bellbeam', X, 1.05, Z, [1.6, 1.6, 1.75], { mat: 'living', d: WOOD, c: mul(gold.c, .06), yaw: ya, wait: .06, life: 1.5, in: .10, how: 'fade', out: .3, tick: (k, u, dt, t0) => { const t = t0 + .06, a = clamp(t / (lead * .65)), b = clamp((t - lead * .65) / (lead * .35)), d = t < lead ? lerp(1.35 + ease(a) * 1.0, .98, b * b) : .98 + (1 - Math.exp(-(t - lead) * 5)) * .55 + Math.sin((t - lead) * 5) * .08; k.x = X - RX * d; k.z = Z - RZ * d; k.y = 1.05 + (d - .98) ** 2 * .10; } });
      for (const m of [.62, 2.0]) s.strand('chain', .05, (u, t) => { const d = 1.2 + m; return [X - RX * d, 1.15 + u * 7, Z - RZ * d]; }, { life: 1.5, wait: .06, draw: 0, out: .3, c: [.12, .10, .08], d: [.05, .045, .04] }); s.c0 = [X, Z];
    },
    land(s, x, z, r) { const [X, Z] = s.c0 || [x, z]; for (let i = 0; i < 4; i++) { s.sigil(X, Z, r * .55, { y: .95, rings: 1, fill: 'none', wait: i * .11, life: .75, in: .02, to: 3.0, how: 'fade', out: .5, c: mul(gold.c, 1.1 - i * .2), spin: 0 }); s.sigil(X, Z, r * .6, { rings: 1, fill: 'ripple', wait: i * .11, life: .85, in: .03, to: 2.6, how: 'fade', out: .55, c: mul(gold.c, .35), d: mul(gold.d, .10), spin: 0 }); } s.wave(X, Z, 1.2, .5, .7, 1); s.after(.22, () => s.wave(X, Z, .6, .4, .6, 1)); s.quake(.45, x, z); s.light(X + 1, 1.4, Z + 1, 30, r * 3, .5); s.lamp(X + 1.4, 1.8, Z + 1.4, 8, 5, 1.0); s.ring(20, (a) => s.dust(X + Math.cos(a) * 1.2, .06, Z + Math.sin(a) * 1.2, 1, { dir: [Math.cos(a), .05, Math.sin(a)], cone: .1, v: [3, 6] })); },
    hit(s, u, h) { s.gush(u.x, 1.6 * (u.scale || 1), u.z, 9, { dir: [h.dx, .5, h.dz], cone: .9, v: [1, 5] }); },
  },

  // a dry garden: raked gravel, three stones, a pine kept small, a lamp. Nobody walks on it twice
  'Inner Peace': {
    pal: [jade, saffron], snd: { land: [['~hiss', .4, 3200, 1400, .8, 2.5], ['stone', .5, .8, .1], ['drip', .5, .9, .7], ['pipe', .3, .8, .4]] },
    field(s, f) {
      const { x, z, r } = f, d = [.40, .375, .32], at = (u, v) => [x + (RX * u - BX * v) * r, z + (RZ * u - BZ * v) * r], g = { mat: 'stone', d, c: [.02, .018, .014], life: 0, out: .5, bye: 'burn' }; s.form('disc', x, .0, z, [r * 2.06, 1.2, r * 2.06], { ...g, d: mul(d, .80), in: .35, how: 'grow' });
      const rake = (X, Z, R, i) => s.form('ring', X, .035, Z, [R * 2, .9, R * 2], { ...g, wait: .10 + i * .05, in: .25, how: 'grow' }); for (let i = 0; i < 5; i++) rake(x, z, r * (.98 - i * .105), i); const rocks = [[-.50, -.40, .62, 1.25], [.52, -.22, .44, .8], [.30, .56, .30, .55]]; rocks.forEach(([u, v, k, h], i) => { const [X, Z] = at(u, v); s.form('boulder', X, -.05, Z, [k * r * .55, k * h * r * .55, k * r * .5], { mat: 'stone', d: [[.17, .18, .17], [.13, .145, .14], [.20, .20, .185]][i], c: mul(jade.c, .08), yaw: i * 2, wait: .12 + i * .1, life: 0, in: .22, how: 'rise', out: .5, bye: 'rise' }); for (let j = 0; j < 2; j++) rake(X, Z, k * r * (.36 + j * .10), 4 + i + j); });
      const [lx, lz] = at(-.16, -.74), [px, pz] = at(.70, -.62); s.form('stonelamp', lx, 0, lz, 1.05, { mat: 'stone', d: [.30, .30, .28], c: mul(jade.c, .05), yaw: .4, wait: .3, life: 0, in: .3, how: 'rise', out: .5, bye: 'rise' }); s.form('orb', lx, .69, lz, .17, { p: 1, mat: 'plasma', c: mul(saffron.c, .9), wait: .5, life: 0, in: .3 }); s.form('smallpine', px, -.02, pz, 1.05, { mat: 'living', d: [.10, .19, .075], c: mul(jade.c, .10), yaw: CAM, wait: .35, life: 0, in: .4, how: 'tall', out: .5, bye: 'burn' });
      const L = s.lamp(lx + .3, .9, lz + .3, 9, 4, 0, { p: 1, flick: .1 }); let e = 0; return (dt, t) => { if ((e += dt) > .16) { e = 0; const [X, Z] = s.spot(x, z, r * .9); s.one(T.mote, X, rnd(.2, 1.2), Z, { c: mul(jade.c, .8), vx: rnd(-.3, .3), vy: rnd(.1, .4), vz: rnd(-.3, .3), s: rnd(.03, .06), life: rnd(1, 1.8) }); if (Math.random() < .4) s.one(T.leaf, X, 1.6, Z, { c: [.10, .20, .07], add: 0, lit: 1, vx: .3, vy: -.3, s: .07, g: .5, spin: 2, land: 2, life: 2 }); } };
    },
  },

  // a book of bamboo slips unrolls round him. It has a quotation for every occasion
  'Mantra of Retribution': {
    pal: [saffron, vermil], snd: { cast: [['rattle', .6, 1.1], ['wood', .4, 1.4, .1], ['wood', .4, 1.6, .2], ['whisper', .5, .8, .1]] },
    bless(s) {
      const c = s.c, N = 18, st = s.st = { r: .72, v: 0, hot: 0 }; for (let i = 0; i < N; i++) s.form('slip', c.x, 0, c.z, .56, { mat: 'paper', d: [.42, .31, .14], c: mul(saffron.c, .4), wait: i * .03, life: 0, in: .10, how: 'tall', out: .3, tick: (k, u, dt, t) => { const a = i / N * TAU * .97 + s.G.t * .55, w = Math.sin(s.G.t * 1.6 + a * 3) * .03, R = st.r + w; k.x = c.x + Math.sin(a) * R; k.z = c.z + Math.cos(a) * R; k.y = .42 + Math.sin(a * 2 + s.G.t) * .05 + (st.r - .72) * .10; k.yaw = a; k.pitch = -.10 - (st.r - .72) * .35; const h = .35 + st.hot * 2.2; k.c = mul(st.hot > .3 ? vermil.c : saffron.c, h); k.s = .56 + (st.r - .72) * .16; } });
      for (const y of [.19, .375]) s.strand('stitch', .022, (u) => { const a = u * TAU * .955 + s.G.t * .55; return [c.x + Math.sin(a) * (st.r + .015), .42 + y * (.56 + (st.r - .72) * .16) / .56 + Math.sin(a * 2 + s.G.t) * .05 + (st.r - .72) * .10, c.z + Math.cos(a) * (st.r + .015)]; }, { life: 0, draw: .5, p: 1, c: [.5, .06, .03], d: [.28, .03, .015] });
      s.light(c.x, 1.2, c.z, 12, 4, .4); const l = s.lamp(c.x, .9, c.z, 4, 2.6); return (dt) => { l.x = c.x; l.z = c.z; l.p = 4 + st.hot * 10; st.hot = Math.max(0, st.hot - dt * 2.4); st.v += ((.72 - st.r) * 60 - st.v * 9) * dt; st.r = clamp(st.r + st.v * dt, .6, 3); };
    },
    pulse(s, r) { const c = s.c, st = s.st; st.v = 15; st.hot = 1; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + rnd(0, .5); s.one(T.rune, c.x + Math.sin(a), .8, c.z + Math.cos(a), { p: 1, vx: Math.sin(a) * 6, vz: Math.cos(a) * 6, d: 3, s: .16, s1: .05, life: .5 }); } s.sigil(c.x, c.z, r * .4, { rings: 0, band: 'runes', life: .5, in: .02, to: 2.5, how: 'fade', c: mul(vermil.c, .5), spin: 1 }); s.say([['rattle', .35, 1.5], ['whisper', .3, 1.3]], c.x, c.z); },
    fade(s) { const c = s.c; for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; fall(s, 'slip', c.x + Math.sin(a) * .7, .8, c.z + Math.cos(a) * .7, .5, [Math.sin(a) * 1.5, rnd(1, 2.5), Math.cos(a) * 1.5], { mat: 'paper', d: [.42, .31, .14] }); } s.say([['rattle', .5, .7]], c.x, c.z); },
  },

  // seven cold hands on seven jade chains go out from a ring over his head, take hold, and come home
  'Spirit Chains': {
    pal: [jade, sea], snd: { cast: [['iron', .5, 1.4], ['rattle', .5, .7], ['~tone', .3, 220, 330, .5, 'triangle']], land: [['iron', .6, 1.1, .14], ['~hiss', .3, 400, 1800, .4, 2, .25]], hit: [['stone', .4, 1.5], ['squelch', .3, 1]] },
    land(s, x, z, r) {
      const c = s.c, R = (t) => (t < .13 ? lerp(.4, r, ease(t / .13)) : t < .26 ? r : lerp(r, .75, ease(clamp((t - .26) / .36)))), H = 2.55, Y = (t) => lerp(1.4, .85, clamp(t / .13)); s.form('jadering', x, H, z, .95, { mat: 'ice', d: [.09, .34, .20], c: mul(jade.c, .5), pitch: HALF, life: .95, in: .06, how: 'pop', out: .25, spin: [0, 6, 0] });
      s.ring(7, (a, i) => { const dx = Math.cos(a), dz = Math.sin(a); s.strand('chain', .13, (u, t) => { const q = R(t), sag = Math.sin(u * Math.PI) * (t < .26 ? .15 : .45) * -1; return [x + dx * lerp(.42, q, u), lerp(H, Y(t), u) + sag * .6, z + dz * lerp(.42, q, u)]; }, { life: .78, draw: 0, out: .18, c: mul(jade.c, .7), d: [.05, .22, .14] }); s.form('openhand', x, 1, z, .78, { mat: 'ice', d: [.10, .38, .24], c: mul(jade.c, .6), life: .78, in: .04, out: .18, how: 'grow', bye: 'burn', tick: (k, u, dt, t) => { const q = R(t); k.x = x + dx * q; k.z = z + dz * q; k.y = Y(t); k.dir = [dx, -.35 - clamp((t - .13) / .1) * .5, dz]; } }); s.after(.14, () => { s.gush(x + dx * r, .9, z + dz * r, 2, { v: [1, 4] }); s.bits(T.ice, x + dx * r, .9, z + dz * r, 3, { v: [1, 3], g: 7, s: [.03, .07] }); }); s.after(.3, () => s.dust(x + dx * r * .7, .1, z + dz * r * .7, 3, { dir: [-dx, .1, -dz], cone: .3, v: [2, 5] })); }, .3);
      s.sigil(x, z, r, { rings: 1, band: 'waves', life: .8, in: .13, out: .3, how: 'grow', spin: -1.4, c: mul(jade.c, .55) }); s.light(x, 1.8, z, 20, r * 1.6, .35); s.after(.55, () => s.wave(x, z, -.5, .3, .35));
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 6, { dir: [-h.dx, .5, -h.dz], cone: .4 }); },
  },

  // the sea from the woodcut, with all its claws
  'Purifying Wave': {
    pal: [sea, milk], pace: .062, snd: { cast: [['wave', .8, 1], ['~hiss', .6, 260, 1600, .8, .9]], land: [['wet', .7, .7]], hit: [['wet', .6, 1], ['~hiss', .3, 1800, 500, .2, 1]] },
    step(s, x, z, w, i, a) {
      const [dx, dz] = fwd(s, a), H = 1.25 + Math.min(1, i / 5) * .85, W = w * 1.55 + .4; s.form('seaclaw', x, 0, z, [W, H, H * .92], { mat: 'ice', d: [.035, .17, .20], c: mul(sea.c, .34), yaw: a, life: .52, in: .07, how: 'rise', out: .20, bye: 'rise', tick: (k, u) => { k.x = x + dx * u * .75; k.z = z + dz * u * .75; k.pitch = -.12 + u * .40; } });
      s.G.fx.p.burst(x + dx * .5, H * .85, z + dz * .5, { n: 9, t: [T.bubble, T.mote, T.drop], c: [.62, .66, .62], add: 0, lit: 1, dir: [dx, .6, dz], cone: .8, v: [1.5, 5], s: [.04, .11], g: 11, land: 3, life: [.4, .9] }); s.sigil(x, z, w * 1.15, { rings: 0, fill: 'ripple', wait: .05, life: 1.5, in: .1, out: .9, spin: 0, c: mul(sea.c, .20), d: [.008, .035, .045] }); for (const m of [1, -1]) s.dust(x + dz * m * w, .3, z - dx * m * w, 1, { c: [.42, .48, .47], dir: [dz * m, .5, -dx * m], v: [1, 3], s: [.2, .35], a: [.2, .35], life: [.3, .6] }); if (i % 2) s.light(x, 1, z, 9, 3.5, .2);
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 7, { dir: [h.dx, .5, h.dz], cone: .5 }); s.bits(T.bubble, h.x, h.y, h.z, 6, { c: [.5, .6, .58], add: 0, lit: 1, v: [1, 4], g: 8 }); },
  },

  // the spire of a pagoda, nine rings on its rod, laid through them lengthwise and turned
  'Pillar of Nirvana': {
    pal: [gold, milk], snd: { cast: [['choir', .5, .7], ['~tone', .35, 196, 196, 1.6, 'triangle'], ['~tone', .22, 294, 296, 1.6, 'triangle', .1], ['chime', .5, .6]], hit: [['chime', .25, 1.6]] },
    beam(s, b) {
      const at = (u) => [lerp(b.from[0], b.to[0], u), lerp(b.from[1], b.to[1], u), lerp(b.from[2], b.to[2], u)], D = () => [b.to[0] - b.from[0], b.to[1] - b.from[1], b.to[2] - b.from[2]]; s.strand('light', (u) => .13 + .03 * Math.sin(u * 30), (u) => at(u), { life: 0, draw: .12, a: .9 }); s.strand('light', .40, (u) => at(u), { life: 0, draw: .14, a: .28, c: mul(gold.c, .6) });
      for (let i = 0; i < 9; i++) { const K = 1.75 - i * .125; s.form('spirering', 0, -9, 0, K, { mat: 'metal', d: GILT, c: mul(gold.c, .35), wait: i * .035, life: 0, in: .12, how: 'pop', tick: (k, u, dt, t) => { const q = (.10 + i * .098) * clamp(t / .10) + Math.sin(t * 9 - i * .7) * .012, p = at(q); k.x = p[0]; k.y = p[1]; k.z = p[2]; k.dir = D(); k.roll = t * (i % 2 ? 5 : -5) + i; } }); }
      s.form('gem', 0, -9, 0, .8, { mat: 'glass', p: 1, c: mul(gold.c, .8), d: mul(gold.d, 1), life: 0, wait: .2, in: .12, tick: (k, u, dt, t) => { const p = at(.985); k.x = p[0]; k.y = p[1]; k.z = p[2]; k.dir = D(); k.roll = t * 7; } }); const L = [s.lamp(0, 1.2, 0, 11, 4.5), s.lamp(0, 1.2, 0, 11, 4.5)]; let e = 0;
      return (dt, t) => { L.forEach((l, i) => { const p = at(.3 + i * .5); l.x = p[0]; l.z = p[2]; }); if ((e += dt) > .05) { e = 0; const p = at(rnd(.05, 1)); s.one(T.petal, p[0], p[1], p[2], { c: [.66, .42, .12], add: 0, lit: 1, vx: rnd(-1.6, 1.6), vy: rnd(0, 2), vz: rnd(-1.6, 1.6), g: 4, s: .08, spin: 5, land: 2, life: .9 }); const q = at(1); s.bits(T.spark, q[0], q[1], q[2], 2, { v: [2, 6], g: 7, s: [.02, .05] }); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 3, { dir: [h.dx, .3, h.dz], cone: .4 }); },
  },

  // the wheel of the law turns behind his shoulders, and wherever he puts a foot, something flowers
  'Avatar of Enlightenment': {
    pal: [gold, lotus], snd: { cast: [['gong', .9, .8], ['choir', .6, .6, .1], ['~tone', .4, 131, 131, 2, 'sine', .1], ['~tone', .3, 196, 196, 1.8, 'sine', .3], ['chime', .5, .9, .5]] },
    bless(s) {
      const c = s.c; for (const [k, m, w, d] of [[1.62, 'metal', 1.1, GILT], [1.05, 'metal', -1.7, BRONZE]]) on(s, 'lawwheel', 'chest', [0, .32, -.34], k, null, { mat: m, d, c: mul(gold.c, .30), in: .4, how: 'pop', wait: .12, on: (q, t) => { q.roll = t * w; } });
      s.ring(12, (a, i) => { const K = 1.5, X = c.x, Z = c.z; s.form('lotusleaf', X, .03, Z, K, { mat: 'flesh', d: i % 2 ? [.70, .40, .45] : PINK, c: mul(lotus.c, .22), yaw: -a - HALF, life: 1.5, in: 0, out: .5, bye: 'burn', tick: (k, u, dt, t) => { const e = ease(clamp(t / .35)); k.s = [K * e, K * e, K * e]; k.pitch = lerp(.1, -1.30 + (i % 2) * .35, ease(clamp((t - .1) / .4))); k.x = X + Math.cos(a) * .35; k.z = Z + Math.sin(a) * .35; } }); });
      s.sigil(c.x, c.z, 2.4, { pet: 16, rings: 2, spokes: 8, life: 1.5, in: .4, out: .7, spin: .3, c: mul(gold.c, .6) }); for (let i = 0; i < 3; i++) s.form('cutcloud', 0, .1, 0, [.85, .7, .7], { mat: 'paper', d: [.52, .46, .36], c: mul(gold.c, .10), yaw: CAM, wait: .3 + i * .1, life: 0, in: .3, how: 'pop', tick: (k, u, dt, t) => { const a = i / 3 * TAU + t * .5; k.x = c.x + Math.cos(a) * .72; k.z = c.z + Math.sin(a) * .72; k.y = .06 + Math.sin(t * 2 + i) * .05; } });
      s.light(c.x, 1.8, c.z, 36, 7, .6); s.wave(c.x, c.z, .7, .5, .7); const l = s.lamp(c.x, 1.9, c.z, 11, 4.6); let px = c.x, pz = c.z, n = 0; return (dt, t) => { l.x = c.x; l.z = c.z; if (Math.hypot(c.x - px, c.z - pz) > .8) { px = c.x; pz = c.z; const m = n++ % 2 ? .16 : -.16, X = c.x + Math.cos(c.yaw) * m, Z = c.z - Math.sin(c.yaw) * m; s.form('lotus', X, 0, Z, .62, { mat: 'flesh', d: PINK, c: mul(lotus.c, .3), yaw: rnd(0, 6), life: 1.4, in: .2, how: 'pop', out: .6, bye: 'burn' }); s.bits(T.mote, X, .2, Z, 3, { v: [.2, .8], up: 1 }); } if (Math.random() < .15) s.one(T.mote, c.x + rnd(-.7, .7), rnd(.2, 2), c.z + rnd(-.7, .7), { vy: .6, s: .04, life: 1.2 }); };
    },
    fade(s) { const c = s.c; fall(s, 'lawwheel', c.x, 1.6, c.z, 1.6, [0, 1.5, 0], { mat: 'metal', d: GILT, spin: [3, 0, 8], land: .1 }); s.say([['gong', .4, 1.3]], c.x, c.z); },
  },

  // ================================================================================================ Dragon & Tiger
  // it lives in his sleeve. It comes out as far as the elbow, bites once, and goes back in
  'Dragon Strike': {
    pal: [coal, gold], trail: false, snd: { cast: [['roar', .30, 1.7], ['~hiss', .5, 300, 1500, .22, 1]], hit: [['fire_hit', .7, .9]], land: [['bone', .7, .6], ['fire_boom', .4, 1.3]] },
    blow(s, b) {
      const [dx, dz] = fwd(s), x0 = b.x + dx * .5, z0 = b.z + dz * .5, m = [1, -1, 1][(s.turn | 0) % 3], up = [.0, .1, -.25][(s.turn | 0) % 3], T0 = .13, far = 2.05, D = (t) => (t < T0 ? lerp(.1, far, 1 - (1 - t / T0) ** 2) : far - clamp((t - .28) / .2) ** 2 * 1.4), P0 = (d) => { const u = d / far, w = Math.sin(u * 3.0) * .38 * m; return [x0 + dx * d + dz * w, 1.15 + up * u + Math.sin(u * 4.2) * .16, z0 + dz * d - dx * w]; };
      loong(s, 1.12, .52, { mat: 'metal', d: [.50, .10, .03], c: mul(coal.c, .30), eye: gold.c }, (t) => { const d = D(t), p = P0(d); return { x: p[0], y: p[1], z: p[2], yaw: s.c.yaw + Math.cos(d / far * 3) * -.35 * m * -1, pitch: .06, roll: 0, open: t < T0 * .8 ? .75 * clamp(t / .06) : .75 * (1 - clamp((t - T0 * .8) / .045)) }; });
      s.strand('flame', (u) => .34 * (1 - u * .55) + .05, (u, t) => P0(Math.max(0, D(t) - .25 - u * 1.9)), { life: .5, draw: 0, out: .2 }); for (let i = 0; i < 5; i++) s.form('loongbody', 0, -9, 0, 1, { mat: 'metal', d: [.44, .085, .03], c: mul(coal.c, .25), life: .48, in: .03, out: .16, bye: 'burn', how: 'fade', tick: (k, u, dt, t) => { const d = D(t) - .36 - i * .30, p = P0(d), q = P0(d + .1), K = .58 - i * .06; k.s = d < -.1 ? .001 : [K, .36, K]; k.x = p[0]; k.y = p[1]; k.z = p[2]; k.dir = [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; } });
      const [lx, lz] = [x0 + dx * 1.4, z0 + dz * 1.4]; s.light(lx, 1.2, lz, 16, 4, .3); s.during(.4, (dt, t) => { const p = P0(D(t)); s.bits([21, 22, 23], p[0], p[1], p[2], 1, { dir: [-dx, .6, -dz], cone: .6, v: [1, 3], s: [.14, .28], s1: .04, life: [.25, .5] }); });
    },
    land(s, x, z, r) { const [dx, dz] = fwd(s); s.after(.10, () => { s.bits(T.ember, x, 1.1, z, 14, { v: [2, 6], g: 7, land: 3 }); s.gush(x, 1.2, z, 8, { dir: [dx, .4, dz], cone: 1, v: [2, 7] }); s.sigil(x, z, r * .7, { rings: 0, fill: 'ash', life: 2.2, in: .1, out: 1.2, c: mul(coal.c, .15), d: [.02, .012, .01] }); s.quake(.14, x, z); }); },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 5, { dir: [h.dx, .5, h.dz], cone: .4 }); },
  },

  // nobody sees a tiger in the grass. They see the stripes, and by then the stripes are moving
  'Tiger Pounce': {
    pal: [saffron, jade], go: .30, trail: false, snd: { cast: [['growl', .9, .9], ['~hiss', .5, 500, 1800, .3, 1]], land: [['bone', .8, .5], ['squelch', .7, .8], ['roar', .3, 1.2]], hit: [['slash', .5, .7], ['squelch', .5, 1]] },
    leave(s, x, z) {
      const c = s.c, yaw = c.yaw, [dx, dz] = fwd(s), B = [[.86, .50, -.02], [.58, .60, .02], [.30, .60, .03], [.02, .54, .01], [-.26, .54, .0], [-.54, .60, .02], [-.80, .52, 0], [-1.12, .20, .16], [-1.34, .16, .30], [-1.54, .13, .42], [1.16, .37, .13], [1.34, .27, .16]], pos = { x, z, t: 0 }; s.G.during(.62, (dt, t) => { if (t < .30) { pos.x = c.x; pos.z = c.z; } else { pos.x += dx * dt * 2.2; pos.z += dz * dt * 2.2; } });
      const hop = (t) => Math.sin(clamp(t / .42) * Math.PI) * .55, nod = (t) => Math.cos(clamp(t / .42) * Math.PI) * -.38, body = (f, h, t) => { const p = nod(t), Y = 1.02 + hop(t) + Math.sin(p) * -f + h * Math.cos(p); return [pos.x + dx * (f * Math.cos(p)), Y, pos.z + dz * (f * Math.cos(p))]; };
      B.forEach(([f, r, h], i) => s.form('stripe', x, -9, z, 1, { mat: 'ink', d: INK, c: mul(saffron.c, .85), yaw, life: .58, in: .05, how: 'fade', wait: i > 9 ? 0 : i * .006, out: .22, bye: 'burn', tick: (k, u, dt, t) => { const p = body(f, h, t); k.x = p[0]; k.y = p[1]; k.z = p[2]; k.s = [r * 1.75, r * 1.95, 1.05]; k.pitch = nod(t); k.yaw = yaw + Math.sin(f * 2 + t * 12) * .06; } }));
      s.form('orb', x, -9, z, 1, { mat: 'ghost', c: mul(saffron.c, .32), d: mul(saffron.d, .35), a: .55, yaw, life: .55, in: .06, how: 'fade', out: .2, tick: (k, u, dt, t) => { const p = body(-.05, -.05, t); k.x = p[0]; k.y = p[1]; k.z = p[2]; k.s = [.98, 1.02, 2.3]; k.pitch = nod(t); } });
      for (const m of [1, -1]) { s.form('orb', x, -9, z, [.10, .065, .06], { p: 1, mat: 'plasma', yaw, life: .55, in: .04, out: .12, tick: (k, u, dt, t) => { const p = body(1.44, .20, t); k.x = p[0] + dz * m * .13; k.y = p[1]; k.z = p[2] - dx * m * .13; } }); for (const f of [.78, -.72]) s.form('pawclaws', x, -9, z, .55, { mat: 'bone', d: [.55, .48, .38], c: [0, 0, 0], yaw, life: .5, in: .05, out: .2, bye: 'burn', tick: (k, u, dt, t) => { const g = f > 0 ? .55 : -.25, p = body(f + g * Math.sin(clamp(t / .4) * 2.4), -.72, t); k.x = p[0] + dz * m * .28; k.y = Math.max(.05, p[1]); k.z = p[2] - dx * m * .28; k.pitch = nod(t); } }); }
      s.dust(x, .1, z, 9, { flat: true, dir: [-dx, .2, -dz], cone: .6, v: [2, 5] });
    },
    run(s) { const c = s.c; if (Math.random() < .5) s.one(T.leaf, c.x + rnd(-.4, .4), rnd(.2, 1), c.z + rnd(-.4, .4), { c: [.20, .20, .06], add: 0, lit: 1, s: .1, vy: 1.5, g: 3, spin: 5, life: .8 }); },
    land(s, x, z, r) {
      const [dx, dz] = fwd(s), X = x + dx * .9, Z = z + dz * .9; for (const [m, f, up] of [[1, .35, 1], [-1, .35, 1], [1, .22, 0], [-1, .22, 0]]) s.form('fang', X + dz * m * .34 + dx * f, up ? 2.7 : -.7, Z - dx * m * .34 + dz * f, up ? 1.25 : .95, { mat: 'bone', d: [.62, .55, .42], c: mul(saffron.c, .06), dir: up ? [-dx * .15, -1, -dz * .15] : [dx * .1, 1, dz * .1], life: .62, in: .03, how: 'fade', out: .22, bye: 'burn', tick: (k, u, dt, t) => { const e = clamp(t / .09) ** 2, o = clamp((t - .30) / .25); k.y = up ? lerp(2.8, 1.35, e) + o * .8 : lerp(-.7, .15, e) - o * .8; } });
      s.after(.09, () => { s.gush(X, 1, Z, 26, { v: [3, 9], up: 1 }); s.pool(X, Z, 1.8, .9); s.wave(X, Z, .5, .22); s.quake(.32, X, Z); s.bits(T.ember, X, 1, Z, 12, { v: [2, 6], g: 7 }); s.light(X, 1.2, Z, 20, 4, .2); for (let i = 0; i < 4; i++) { const o = (i - 1.5) * .26; s.form('gash', X + dz * o - dx * .3, .03, Z - dx * o - dz * .3, [.30, .5, 1.6], { mat: 'void', d: [.06, .008, .006], c: mul(saffron.c, .25), yaw: s.c.yaw, wait: i * .012, life: 2.2, in: .06, how: 'draw', out: .8, bye: 'fade' }); } });
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 8, { dir: [h.dx, .3, h.dz], cone: .4, v: [3, 8] }); },
  },

  // the lotus in his hands is on fire, and it lets go of its leaves
  'Flaming Lotus': {
    pal: [coal, lotus], fast: 11, trail: false, snd: { cast: [['fire_cast', .7, 1.3], ['~tone', .25, 523, 262, .5, 'triangle']], hit: [['fire_hit', .5, 1.4], ['slash', .3, 1.7]] },
    cast(s) { const c = s.c; s.form('lotus', c.x, .75, c.z, .9, { mat: 'molten', d: coal.d, c: mul(coal.c, .9), life: .55, in: .05, how: 'pop', out: .3, bye: 'burn', to: 1.7, spin: [0, 5, 0] }); s.sigil(c.x, c.z, 1.7, { pet: 6, rings: 1, fill: 'none', life: .6, in: .08, out: .35, to: 1.5, spin: .8, c: mul(coal.c, .7) }); s.light(c.x, 1, c.z, 20, 5, .3); s.bits(T.ember, c.x, 1, c.z, 14, { flat: true, v: [2, 6], up: .5 }); },
    shot(s, q) { s.fly(q, 'lotusleaf', [1.0, 1.35, 1.1], { mat: 'molten', d: coal.d, c: mul(coal.c, .8), in: .08, back: .5, on: (k, t) => { k.dir = [q.vx, Math.sin(t * 9 + q.i) * 2, q.vz]; k.roll = t * 6 + q.i; } }); s.fly(q, 'lotusleaf', [.55, .95, .7], { mat: 'flesh', p: 1, d: PINK, c: mul(coal.c, .25), in: .08, back: .34, on: (k, t) => { k.dir = [q.vx, Math.sin(t * 9 + q.i) * 2, q.vz]; k.roll = t * 6 + q.i; k.y += .02; } }); s.tail(q, 'flame', .20, { n: 11 }); if (q.i % 2 === 0) { q.lamp = s.lamp(q.x, 1, q.z, 6, 3); } q.tick = () => { if (q.lamp) { q.lamp.x = q.x; q.lamp.z = q.z; } if (Math.random() < .4) s.one(T.ash, q.x, q.y, q.z, { c: [.10, .06, .05], add: 0, lit: 1, s: .07, vy: .4, spin: 4, life: .9 }); }; },
    die(s, q) { if (q.lamp) s.G.stage.lights.remove(q.lamp); s.bits([21, 22, 23], q.x, q.y, q.z, 4, { v: [.6, 2.5], s: [.15, .3], s1: .04, life: [.3, .6] }); for (let i = 0; i < 3; i++) s.one(T.petal, q.x, q.y, q.z, { c: [.5, .16, .12], add: 0, lit: 1, vx: rnd(-2, 2), vy: rnd(0, 2), vz: rnd(-2, 2), g: 5, land: 2, s: .13, spin: 5, life: 1.2 }); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 5, { dir: [h.dx, .3, h.dz], cone: .4 }); s.bits(T.ember, h.x, h.y, h.z, 5, { v: [1, 4], g: 6 }); },
  },

  // the festival dragon: red paper over bamboo hoops, a man's breath to carry it, and somebody has set it alight
  'Breath of the Wyrm': {
    pal: [vermil, gold], snd: { cast: [['drum', .7, 1.2], ['drum', .6, 1.5, .16], ['drum', .6, 1.2, .3], ['fire_cast', .9, .6], ['~hiss', .6, 380, 900, 1.6, .8]], hit: [['fire_hit', .4, 1.1]] }, from: (s) => { const h = s.c.body.at('head', s.hv ||= s.hand('R').clone()); h.y -= .06; return h; },
    beam(s, b) {
      const N = 9, L = () => Math.min(b.l, 6.2), yaw = (u, t) => b.yaw + Math.sin(t * 5.2 - u * 3.4) * .36 * u, at = (u, t) => { const e = clamp(t / .28), a = yaw(u, t), d = .35 + u * L() * ease(e); return [b.from[0] + Math.sin(a) * d, lerp(b.from[1], 1.15, clamp(u * 2)) + Math.sin(t * 8 - u * 7) * .32 * clamp(u * 3), b.from[2] + Math.cos(a) * d]; }, dir = (u, t) => { const p = at(Math.max(0, u - .03), t), q = at(u, t); return [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; };
      for (let i = 0; i < N; i++) { const u = .05 + i * .092; s.form('hoop', 0, -9, 0, 1, { mat: 'living', d: [.46, .30, .10], c: mul(gold.c, .25), life: 0, in: .05, how: 'fade', tick: (k, _, dt, t) => { const p = at(u, t), K = .42 + Math.sin(u * 2.7) * .38; [k.x, k.y, k.z] = p; k.dir = dir(u, t); k.s = [K, .8, K]; } }); s.form('column', 0, -9, 0, 1, { mat: 'paper', d: i % 2 ? [.50, .035, .015] : [.40, .025, .012], c: mul(gold.c, .35), life: 0, in: .05, how: 'fade', tick: (k, _, dt, t) => { const p = at(u, t), q = at(u + .092, t), D = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], K = (.42 + Math.sin(u * 2.7) * .38) * .94; [k.x, k.y, k.z] = p; k.dir = D; k.s = [K, Math.hypot(...D) * 1.04, K]; k.dis = clamp((t - .75 - u * .3) / .9) * .75; } }); }
      loong(s, 1.35, 0, { mat: 'paper', d: [.52, .045, .015], c: mul(gold.c, .45), eye: gold.c }, (t) => { const p = at(.93, t), D = dir(.93, t); return { x: p[0], y: p[1] + .05, z: p[2], yaw: Math.atan2(D[0], D[2]), pitch: -Math.atan2(D[1], Math.hypot(D[0], D[2])) * .6, open: .25 + .35 * Math.abs(Math.sin(t * 11)) }; });
      const M = [s.lamp(0, 1.3, 0, 13, 4.5, 0, { flick: .3 }), s.lamp(0, 1.3, 0, 11, 4.5, 0, { p: 1, flick: .3 })]; let e = 0; return (dt, t) => { M.forEach((l, i) => { const p = at(.35 + i * .5, t); l.x = p[0]; l.z = p[2]; }); if ((e += dt) > .025) { e = 0; for (let i = 0; i < 2; i++) { const u = rnd(.1, 1), p = at(u, t), a = yaw(u, t); s.one(pick([21, 22, 23, 24]), p[0] + rnd(-.2, .2), p[1] + rnd(0, .4), p[2] + rnd(-.2, .2), { p: 0, vx: Math.sin(a) * 2, vy: rnd(1, 2.6), vz: Math.cos(a) * 2, s: rnd(.25, .5), s1: .05, a: .8, life: rnd(.3, .6) }); } const p = at(rnd(.2, 1), t); s.one(T.ash, p[0], p[1], p[2], { c: [.30, .03, .015], add: 0, lit: 1, vx: rnd(-1, 1), vy: rnd(.5, 2), vz: rnd(-1, 1), g: 1, s: .09, spin: 5, life: 1.2 }); } };
    },
    hit(s, u, h) { s.bits(T.ember, h.x, h.y, h.z, 3, { v: [1, 4], g: 6 }); s.gush(h.x, h.y, h.z, 2, { dir: [h.dx, .3, h.dz], cone: .4 }); },
  },

  // the mark of the king stands on its brow. The rest of the face is only there while it roars
  'Tiger Roar': {
    pal: [inkwash, saffron], snd: { cast: [['roar', 1, .8], ['growl', .8, .7, .1], ['~tone', .5, 60, 34, 1, 'sawtooth']], hit: [['~hiss', .3, 300, 120, .2, 1]] },
    land(s, x, z, r) {
      const X = x + BX * .9, Z = z + BZ * .9, H = 3.3, B = [[-.13, .95, .13, .96, 1.0], [-.10, .86, .10, .87, 1.0], [-.15, .76, .15, .77, 1.1], [0, .98, 0, .75, .9]]; for (const m of [1, -1]) B.push([.20 * m, .93, .40 * m, .80, 1.2], [.52 * m, .80, .30 * m, .66, 1.3], [.60 * m, .60, .34 * m, .52, 1.4], [.57 * m, .40, .33 * m, .40, 1.3], [.46 * m, .20, .27 * m, .28, 1.2], [.09 * m, .62, .30 * m, .70, 1.15], [.03 * m, .50, .15 * m, .40, 1.1], [.15 * m, .40, .24 * m, .16, 1.2], [.23 * m, .15, .0, .02, 1.1]);
      const out = (t) => (t < .16 ? 1 + t * .4 : 1.064 + ease(clamp((t - .16) / .42)) * .85), at = (u, v, t) => { const q = out(t), w = Math.sin(t * 70) * .012 * (t < .4 ? 1 : 0); return [X + RX * (u + w) * H * q, .12 + (v * H * q), Z + RZ * (u + w) * H * q]; };
      B.forEach(([x0, y0, x1, y1, w], i) => { const L = Math.hypot(x1 - x0, y1 - y0) * H; s.form('brushmark', X, -9, Z, 1, { mat: 'ink', d: INK, c: mul(saffron.c, 1.0), yaw: CAM, roll: Math.atan2(-(x1 - x0), y1 - y0), wait: i * .004, life: .72, in: .05, how: 'draw', out: .30, bye: 'burn', tick: (k, u, dt, t) => { const p = at(x0, y0, t), q = out(t); k.x = p[0]; k.y = p[1]; k.z = p[2]; k.s = [1.75 * w * q, L * 1.12 * q, 1]; } }); });
      for (const m of [1, -1]) { s.form('orb', X, -9, Z, [.34, .20, .1], { p: 1, mat: 'plasma', c: mul(jade.c, 1.2), d: jade.d, yaw: CAM, roll: m * .45, life: .62, in: .05, out: .16, tick: (k, u, dt, t) => { const p = at(.17 * m, .605, t); k.x = p[0]; k.y = p[1]; k.z = p[2]; } }); for (const [u0, v0, d] of [[.12, .37, -1], [.115, .06, 1]]) s.form('fang', X, -9, Z, .78, { mat: 'bone', d: [.70, .63, .48], c: [0, 0, 0], dir: [0, d, 0], life: .62, in: .06, how: 'grow', out: .2, bye: 'burn', tick: (k, u, dt, t) => { const p = at(u0 * m, v0, t); k.x = p[0] + .03; k.y = p[1]; k.z = p[2] + .03; } }); }
      for (let i = 0; i < 3; i++) s.sigil(x, z, r * .35, { rings: 1, fill: 'none', wait: .08 + i * .09, life: .45, in: .02, to: 2.9, how: 'fade', out: .3, spin: 0, c: mul(saffron.c, .8 - i * .2) }); s.ring(26, (a) => s.dust(x + Math.cos(a) * .7, .1, z + Math.sin(a) * .7, 1, { dir: [Math.cos(a), .12, Math.sin(a)], cone: .15, v: [5, 9] })); s.after(.12, () => { s.wave(x, z, 1.2, .55, .5); s.quake(.55, x, z); }); s.light(x, 1.5, z, 16, r * 1.8, .4, { p: 1 }); s.lamp(X + 1.4, 1.8, Z + 1.4, 7, 4, .6, { p: 1 });
    },
    hit(s, u, h) { s.gush(h.x, 1.5 * (u.scale || 1), h.z, 6, { dir: [h.dx, .5, h.dz], cone: .5 }); },
  },

  // he goes up on a string of firecrackers and comes down on the rest of the box
  'Fiery Ascent': {
    pal: [gold, vermil], air: .62, high: 3.2, snd: { cast: [['~hiss', .6, 600, 3800, .5, 1.5], ['gun', .4, 1.8, .08], ['gun', .4, 2.0, .16], ['gun', .35, 1.7, .25]], land: [['gun', .7, 1.2], ['gun', .6, 1.6, .06], ['gun', .6, 1.4, .12], ['gun', .5, 1.9, .17], ['fire_boom', .7, 1.2]], hit: [['fire_hit', .5, 1.3]] },
    up(s) { const c = s.c, pop = (x, y, z) => { s.form('orb', x, y, z, .26, { mat: 'plasma', life: .08, in: .01, out: .06, to: 1.9 }); s.bits(T.spark, x, y, z, 5, { v: [2, 6], g: 7, s: [.02, .05] }); for (let i = 0; i < 3; i++) s.one(T.petal, x, y, z, { c: [.52, .03, .015], add: 0, lit: 1, vx: rnd(-2.5, 2.5), vy: rnd(0, 2.5), vz: rnd(-2.5, 2.5), g: 5, land: 2, s: rnd(.06, .12), spin: 7, life: 1.5 }); s.one(1, x, y, z, { c: [.3, .28, .25], add: 0, lit: 1, a: .35, s: .2, s1: .7, vy: .6, life: .8 }); };
      s.cr = 0; s.during(.62, (dt, t) => { if (t > .03 && (s.cr += dt) > .032) { s.cr = 0; const y = Math.max(.15, c.y - rnd(.1, .7)); pop(c.x + rnd(-.22, .22), y, c.z + rnd(-.22, .22)); } }); for (let i = 0; i < 14; i++) s.form('cracker', c.x, 0, c.z, .42, { mat: 'flesh', d: RED, c: mul(gold.c, .10), life: .60 - i * .034, in: .02, out: .02, tick: (k, u, dt, t) => { const h = .20 + i * .15, y = Math.max(.05, c.y - h + .3), m = i % 2 ? 1 : -1; k.x = c.x + RX * m * .10 + Math.sin(t * 14 + i * .6) * .10 * i * .12; k.z = c.z + RZ * m * .10 + Math.cos(t * 13 + i * .5) * .08 * i * .12; k.y = y; k.dir = [RX * m, -.55, RZ * m]; } }); s.pop = pop; s.dust(c.x, .1, c.z, 10, { flat: true, v: [1, 4] }); s.light(c.x, .6, c.z, 16, 4, .2); },
    over(s) { const c = s.c; if (Math.random() < .5) s.one(T.ember, c.x, c.y + .2, c.z, { vy: -2, vx: rnd(-1, 1), vz: rnd(-1, 1), s: .05, life: .5 }); },
    land(s, x, z, r) {
      s.ring(18, (a, i) => { const R = r * (.35 + (i % 3) * .28), X = x + Math.cos(a) * R, Z = z + Math.sin(a) * R, w = .02 + (i % 3) * .09 + rnd(0, .05); s.form('cracker', X, .05, Z, .5, { mat: 'flesh', d: RED, c: mul(gold.c, .1), life: w + .02, in: .01, out: .01, how: 'fade', v: [Math.cos(a) * 1.5, 1.5, Math.sin(a) * 1.5], g: 9, spin: [rnd(-9, 9), 0, rnd(-9, 9)] }); s.after(w, () => s.pop?.(X, rnd(.1, .7), Z)); });
      s.ring(15, (a, i) => { const up = .5 + (i % 3) * .5, R = r * (1.25 - (i % 3) * .22); s.strand('light', (u) => .055 * (1 - u * .85), (u, t) => { const e = clamp(t / .30 - u * .35); return [x + Math.cos(a) * R * ease(e), .3 + e * (1 - e) * 4 * up * 1.3 + (1 - e) * .1, z + Math.sin(a) * R * ease(e)]; }, { life: .52, draw: 0, out: .2, p: i % 2, a: .9 }); }); s.sigil(x, z, r, { rings: 0, fill: 'ash', life: 2.4, in: .1, out: 1.2, c: mul(vermil.c, .25), d: [.03, .012, .01] }); s.light(x, 1.2, z, 36, r * 2, .3); s.lamp(x, 1.4, z, 10, r * 1.6, .7, { flick: .5 }); s.wave(x, z, .8, .3); s.quake(.4, x, z); s.dust(x, .2, z, 12, { c: [.30, .28, .26], v: [1, 4] });
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 8, { dir: [h.dx, .7, h.dz], cone: .5 }); s.bits(T.spark, h.x, h.y, h.z, 5, { v: [2, 6], g: 8 }); },
  },

  // two hands of live coal come up out of the floor on either side of them, and applaud
  'Inferno Palm': {
    pal: [coal, vermil], lead: .46, snd: { cast: [['~hiss', .6, 180, 700, .5, 1], ['stone', .6, .8]], land: [['slam', 1, .9], ['fire_boom', .9, .7], ['~hiss', .6, 4000, 300, .5, .8]], hit: [['fire_hit', .7, .7]] },
    mark(s, x, z, r, lead) {
      const K = r * 1.55, far = r * .98, T1 = lead * .55; s.sigil(x, z, r, { rings: 0, fill: 'cracks', life: lead + 2, in: lead, how: 'grow', out: 1.2, c: mul(coal.c, .7), d: [.03, .012, .01], spin: 0 });
      for (const m of [1, -1]) { const y0 = Math.atan2(-RX * m, -RZ * m); s.form('openhand', x, -9, z, K, { mat: 'molten', d: coal.d, c: mul(coal.c, .75), yaw: y0, life: lead + .62, in: 0, out: .34, bye: 'burn', tick: (k, u, dt, t) => { const e = 1 - (1 - clamp(t / T1)) ** 3, a = clamp((t - T1) / (lead - T1)), h = t < lead ? a ** 2.6 : 1, b = t > lead ? Math.sin((t - lead) * 40) * .02 * Math.exp(-(t - lead) * 8) : 0, d = lerp(far + Math.sin(a * Math.PI) * .35, r * .17, h) + b * K; k.x = x + RX * m * d; k.z = z + RZ * m * d; k.y = lerp(-K * .95, -.02, e); k.s = [K * m * 1, K, K]; k.pitch = -.34 * Math.sin(a * Math.PI) * 1; } }); s.after(.02, () => { const X = x + RX * m * far, Z = z + RZ * m * far; s.chips(X, .1, Z, 14, { v: [2, 6] }); s.dust(X, .2, Z, 6, { v: [1, 3] }); s.bits([21, 22, 23], X, .1, Z, 8, { up: 1.4, v: [1, 4], s: [.2, .4], s1: .05, life: [.3, .6] }); s.quake(.14, X, Z); }); }
      s.lamp(x, 1.6, z, 12, r * 2, lead + .5, { flick: .3 }); s.during(lead, () => { const m = Math.random() < .5 ? 1 : -1; s.one(T.ember, x + RX * m * far + rnd(-.4, .4), rnd(.2, K * .8), z + RZ * m * far + rnd(-.4, .4), { vy: rnd(.6, 2), s: rnd(.03, .07), life: .8 }); });
    },
    land(s, x, z, r) { for (let i = 0; i < 26; i++) { const a = rnd(-.5, .5), v = rnd(3, 9), d = rnd(-1, 1); s.one(pick([21, 22, 23, 24]), x, rnd(.4, r * 1.2), z, { vx: -BX * v * d + RX * a * 2, vy: rnd(1, 6), vz: -BZ * v * d + RZ * a * 2, d: 2.5, s: rnd(.4, .9), s1: .08, a: .85, life: rnd(.35, .7) }); } s.bits(T.ember, x, 1.2, z, 26, { v: [3, 9], g: 7, land: 3 }); s.ring(3, (a) => s.form('ring', x, .9, z, r * .7, { mat: 'plasma', dir: [RX, 0, RZ], life: .24, in: .02, to: 2.6, out: .18, a: .6, wait: (a / TAU) * .08 })); s.light(x, 1.5, z, 40, r * 2.6, .3); s.gush(x, 1.1, z, 26, { v: [3, 9] }); s.pool(x, z, 2.0, .85); s.G.gibs?.meat?.(x, 1, z, 3, 0, 0, 1); s.wave(x, z, 1.1, .4); s.quake(.55, x, z); },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 9, { v: [2, 7] }); },
  },

  // three pillars of wind, three dragons to a pillar, and none of them will be the lowest
  'Nine-Dragon Gale': {
    pal: [coal, jade, saffron], snd: { cast: [['wind', 1, .7], ['fire_cast', .7, .7], ['roar', .35, 1.3, .1], ['roar', .3, 1.6, .3]], hit: [['fire_hit', .4, 1.5]] },
    funnel(s, o) {
      const C = [coal, jade, saffron][o.i % 3], D = [[.46, .08, .03], [.05, .26, .14], [.42, .22, .04]][o.i % 3], H = 3.5, dirn = o.i % 2 ? -1 : 1, at = (j, u, t) => { const h = clamp(u) * H, a = (t * 5.2 + j * TAU / 3 + u * 5.4) * dirn, R = .42 + Math.sin(clamp(u) * 2.6) * .55; return [o.x + Math.cos(a) * R, .15 + h, o.z + Math.sin(a) * R]; }, top = (j, t) => .72 + .24 * Math.sin(t * 2.1 + j * 2.1);
      for (let j = 0; j < 3; j++) { s.strand('flame', (u) => .23 * (1 - u * .75), (u, t) => at(j, top(j, t) - .05 - u * .74, t), { life: 0, draw: .4, c: mul(C.c, .8), d: C.d }); const mood = (t) => { const u = top(j, t), p = at(j, u, t), q = at(j, u + .05, t); return { x: p[0], y: p[1], z: p[2], yaw: Math.atan2(q[0] - p[0], q[2] - p[2]), pitch: -.35, open: .3 + .3 * Math.sin(t * 9 + j * 2) }; }; loong(s, .78, 0, { mat: 'metal', d: D, c: mul(C.c, .35), eye: gold.c }, mood); }
      s.sigil(o.x, o.z, 1.5, { at: o, rings: 0, fill: 'fire', life: 0, in: .4, spin: 6 * dirn, c: mul(C.c, .55), d: mul(C.d, .5) }); const L = s.lamp(o.x, 1.8, o.z, 11, 4.5, 0, { c: undefined, flick: .2 }); L.c = C.c.map((v) => v / Math.max(...C.c)); let e = 0; return (dt, t) => { L.x = o.x; L.z = o.z; if ((e += dt) > .06) { e = 0; const p = at(0, rnd(0, 1), t); s.one(T.ember, p[0], p[1], p[2], { c: C.c, vx: rnd(-2, 2), vy: rnd(.5, 2), vz: rnd(-2, 2), s: rnd(.03, .07), life: .7 }); s.dust(o.x, .05, o.z, 1, { flat: true, r: [.4, 1], v: .6, vy: [.6, 1.6], a: [.15, .3] }); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 4, { dir: [0, 1, 0], cone: .5, v: [3, 7] }); s.bits(T.ember, h.x, h.y, h.z, 4, { v: [1, 4], g: 6 }); },
  },

  // the river god comes down head first, all of him, and it takes a while until all of him has gone into the floor
  'Cataclysmic Dragon Slam': {
    pal: [coal, gold, vermil], lead: .66, snd: { cast: [['roar', 1, .6], ['wind', .9, .5]], land: [['slam', 1.3, .6], ['fire_boom', 1, .6], ['stone', .9, .7, .1], ['stone', .7, .6, .35], ['~tone', .9, 58, 22, 1.4, 'sine']], hit: [['gib', .5, .8]] },
    mark(s, x, z, r, lead) {
      const A0 = CAM + Math.PI + .9, ax = Math.sin(A0), az = Math.cos(A0), px = az, pz = -ax, LEN = 13, N = 17, G = .62, spd = LEN / lead, P0 = (d) => { const u = d / LEN; if (u >= 1) return [x, -(d - LEN), z]; const v = 1 - Math.max(-.2, u), w = Math.sin(v * 5.2) * 1.9 * v; return [x + ax * v * v * 6.2 + px * w, Math.max(0, 10.5 * v ** 1.25), z + az * v * v * 6.2 + pz * w]; }, D = (t) => (t < lead ? t * spd : LEN + (t - lead) * 9.5), dirAt = (d) => { const p = P0(d - .12), q = P0(d + .12); return [q[0] - p[0], q[1] - p[1], q[2] - p[2]]; }, life = lead + N * G / 9.5 + .35;
      s.sigil(x, z, r, { rings: 0, fill: 'pool', life: lead + .1, in: lead, how: 'grow', c: [.02, .008, .006], d: [.012, .008, .008], a: .85 }); s.sigil(x, z, r, { rings: 2, band: 'keys', life: lead + .05, in: lead * .8, how: 'sweep', spin: 0, c: mul(coal.c, .6) });
      loong(s, 1.95, lead + .22, { mat: 'metal', d: [.52, .10, .03], c: mul(coal.c, .35), eye: gold.c }, (t) => { const d = D(t) + .3, p = P0(d), q = dirAt(d); return { x: p[0], y: p[1], z: p[2], yaw: Math.atan2(q[0], q[2]) , pitch: Math.atan2(-q[1], Math.hypot(q[0], q[2])), open: .55 }; });
      for (let i = 0; i < N; i++) s.form('loongbody', 0, -9, 0, 1, { mat: 'metal', d: i % 2 ? [.50, .095, .03] : [.44, .075, .025], c: mul(coal.c, .28), life, in: 0, out: 0, tick: (k, u, dt, t) => { const d = D(t) - .35 - i * G, p = P0(d), K = (1.38 - Math.max(0, i - 5) * .085) * (i < 2 ? .92 : 1); [k.x, k.y, k.z] = p; if (d > LEN + G) k.y = -9; k.dir = dirAt(d); k.s = [K, G * 1.12, K]; k.roll = Math.sin(d * .8) * .4; } }); s.strand('flame', (u) => .5 * (1 - u * .8), (u, t) => P0(Math.min(LEN - .2, D(t) - 1 - u * 5)), { life: life - .1, draw: 0, out: .3, p: 1 }); s.strand('flame', (u) => .34 * (1 - u * .8), (u, t) => { const p = P0(Math.min(LEN - .2, D(t) - N * G + 1.2 - u * 2.4)); return [p[0], p[1], p[2] + Math.sin(u * 8 + t * 9) * .2]; }, { life: life - .05, draw: 0, out: .2 });
      s.lamp(x, 2.4, z, 14, r * 2.2, life, { flick: .2 }); s.G.after(lead, () => s.during(N * G / 9.5, () => { if (Math.random() < .7) { const a = rnd(0, TAU); s.chips(x + Math.cos(a) * .8, .1, z + Math.sin(a) * .8, 2, { dir: [Math.cos(a), 1.2, Math.sin(a)], cone: .3, v: [3, 8], s: [.06, .16] }); s.one(pick([21, 22, 23]), x + Math.cos(a) * .8, .2, z + Math.sin(a) * .8, { vx: Math.cos(a) * 2, vy: rnd(2, 5), vz: Math.sin(a) * 2, s: rnd(.4, .7), s1: .08, a: .8, life: .5 }); } if (Math.random() < .25) s.quake(.12, x, z); }));
    },
    land(s, x, z, r) {
      s.sigil(x, z, r * 1.25, { rings: 0, fill: 'cracks', life: 3.4, in: .08, out: 1.6, spin: 0, c: mul(coal.c, .9), d: [.03, .012, .01] }); s.sigil(x, z, .95, { y: .07, rings: 0, fill: 'pit', life: 2.4, in: .04, out: .6, c: mul(coal.c, .6), d: [.01, .004, .003] }); s.ring(14, (a, i) => { const R = 1.15 + (i % 2) * .5, k = rnd(.6, 1.15), X = x + Math.cos(a) * R, Z = z + Math.sin(a) * R; s.form('flag', X, -.1, Z, [k, k * .8, k], { mat: 'stone', d: [.27, .25, .25], c: mul(coal.c, .10), yaw: HALF - a, pitch: -HALF, life: 2.4, in: 0, out: .4, bye: 'rise', tick: (q, u, dt, t) => { const e = 1 - (1 - clamp(t / .12)) ** 2; q.pitch = -HALF + e * (.85 - (i % 2) * .3); q.y = -.1 + e * .22 + Math.sin(t * 40 + i) * .01 * (t < 1 ? 1 : 0); } }); });
      s.ring(22, (a) => { s.dust(x + Math.cos(a) * 1.2, .1, z + Math.sin(a) * 1.2, 1, { dir: [Math.cos(a), .2, Math.sin(a)], cone: .2, v: [4, 8], s: [.4, .7], s1: 1.6 }); s.gush(x + Math.cos(a) * r * .5, .5, z + Math.sin(a) * r * .5, 1, { v: [2, 6] }); }); s.chips(x, .2, z, 34, { v: [4, 12], s: [.06, .2] }); s.bits([21, 22, 23, 24], x, .4, z, 22, { up: 1.2, v: [3, 9], s: [.4, .9], s1: .1, life: [.4, .8] }); s.light(x, 1.6, z, 60, r * 2.6, .35); s.wave(x, z, 1.5, .3 * r, .7); s.quake(1, x, z);
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 14, { dir: [h.dx, 1, h.dz], cone: .6, v: [4, 10] }); s.pool(u.x, u.z, 1.4, .8); },
  },

  // ================================================================================================ Transcendence
  // he pushes the sun up over the edge of them, red, with two bars of cloud across it, the way it is always printed
  'Palm of the Dawn': {
    pal: [dawn, milk], trail: false, snd: { cast: [['~tone', .30, 294, 440, .30, 'triangle'], ['~hiss', .4, 900, 2600, .22, 1.4], ['chime', .3, .8]], hit: [['holy_hit', .5, .9], ['hit', .5, 1.1]] },
    blow(s, b) {
      const [dx, dz] = fwd(s), n = (s.turn | 0) % 3, m = n === 1 ? -1 : 1, D = 1.5, x = b.x + dx * D, z = b.z + dz * D, K = [1.5, 1.35, 1.75][n]; s.form('disc', x, 0, z, [K, .9, K], { mat: 'flesh', d: [.62, .055, .035], c: mul(dawn.c, .5), dir: [Math.sin(CAM), .35, Math.cos(CAM)], life: .52, in: .04, how: 'fade', out: .24, bye: 'burn', tick: (k, u, dt, t) => { k.y = lerp(.2, 1.25, ease(clamp(t / .16))); } });
      for (let i = 0; i < 2; i++) s.form('cutcloud', x, 0, z, [1.35, .8, .8], { mat: 'paper', d: [.60, .54, .44], c: mul(dawn.c, .12), yaw: CAM, wait: .04 + i * .03, life: .46, in: .06, how: 'grow', out: .2, bye: 'burn', tick: (k, u, dt, t) => { const e = (i ? 1 : -1) * m * (1.1 - ease(clamp(t / .4)) * .75); k.x = x + RX * e + .28 + i * .06; k.z = z + RZ * e + .28 + i * .06; k.y = .72 + i * .55; } });
      s.arc('gold', { yaw: s.c.yaw, y: 1.05, r: b.r * 1.15, w: .7, from: -75 * m, to: 75 * m, roll: .12 * m, life: .34, c: mul(dawn.c, .75), d: mul(dawn.d, .3) }); s.ring(9, (a, i) => { const q = (i / 8 - .5) * 2.7; s.strand('light', (u) => .05 * (1 - u), (u, t) => { const R0 = K * .56 + u * (.35 + t * 2.4); return [x + RX * Math.sin(q) * R0, 1.25 + Math.cos(q) * R0, z + RZ * Math.sin(q) * R0]; }, { wait: .08, life: .26, draw: .05, out: .16, c: mul(dawn.c, .8) }); }); s.light(x, 1.3, z, 18, 4.5, .3); s.lamp(x + .5, 1.4, z + .5, 7, 3.4, .45);
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 6, { dir: [h.dx, .5, h.dz], cone: .5 }); s.bits(T.petal, h.x, h.y, h.z, 3, { c: [.6, .1, .08], add: 0, lit: 1, v: [1, 3], g: 3, s: [.08, .12] }); },
  },

  // he is standing in a singing bowl as wide as the room. The rim is struck: the sand on the floor lies down in figures
  'Resonating Bellstrike': {
    pal: [gold, haze], snd: { cast: [['anvil', .5, .5]], land: [['~tone', .5, 174, 174, 2.8, 'sine'], ['~tone', .35, 349, 351, 2.4, 'sine', .02], ['~tone', .2, 698, 703, 1.6, 'sine', .04], ['gong', .35, 1.9]], hit: [['~tone', .2, 120, 70, .2, 'triangle']] },
    land(s, x, z, r) {
      const W = r * 1.92; s.form('singbowl', x, -9, z, 1, { mat: 'metal', d: BRONZE, c: mul(gold.c, .25), life: 1.35, in: 0, out: 0, tick: (k, u, dt, t) => { const e = 1 - (1 - clamp(t / .10)) ** 3, o = clamp((t - 1.0) / .35), h = Math.sin(t * 85) * .012 * Math.exp(-t * 2.4); k.s = [W * (1 + h), 1.9, W * (1 - h)]; k.y = lerp(-.75, -.12, e) - o * o * .8; } });
      const figs = [[6, 2, 6, 0], [8, 3, 12, 8], [12, 5, 24, 0]]; figs.forEach(([n, st, pet, sp], i) => s.sigil(x, z, r * .84, { y: .075, n, st, pet, spokes: sp, rings: i, fill: 'none', wait: .05 + i * .26, life: i === 2 ? .85 : .34, in: .05, how: 'fade', out: i === 2 ? .4 : .06, spin: 0, c: [.50, .42, .28], d: SAND })); s.during(1.0, (dt, t) => { for (let i = 0; i < 2; i++) { const a = rnd(0, TAU), R = rnd(.1, .84) * r; s.one(T.mote, x + Math.cos(a) * R, .1, z + Math.sin(a) * R, { c: [.46, .39, .27], add: 0, lit: 1, vy: rnd(1.4, 3) * Math.exp(-t), g: 11, land: 2, s: rnd(.03, .06), life: .6 }); } });
      for (let i = 0; i < 3; i++) s.sigil(x, z, W * .52, { y: .62, rings: 1, fill: 'none', wait: .02 + i * .13, life: .6, in: .02, to: 1.45 + i * .1, how: 'fade', out: .4, spin: 0, c: mul(gold.c, .9 - i * .22) }); s.ring(16, (a) => s.one(T.spark, x + Math.cos(a) * W * .5, .6, z + Math.sin(a) * W * .5, { vx: Math.cos(a) * 2, vy: 2.4, vz: Math.sin(a) * 2, g: 8, s: .05, life: .6 })); s.light(x, 1.4, z, 24, r * 2.2, .4); s.lamp(x, 1.5, z, 8, r * 1.8, 1); s.wave(x, z, .9, .4, .6); s.after(.28, () => s.wave(x, z, .5, .4, .6)); s.quake(.32, x, z);
    },
    hit(s, u, h) { s.gush(u.x, 1.55 * (u.scale || 1), u.z, 7, { v: [1, 4], up: 1.4 }); },
  },

  // what stood there was only a robe. It takes a moment to notice
  'Zen Dash': {
    pal: [haze, saffron], trail: false, snd: { cast: [['silk', .8, 1], ['~tone', .2, 660, 330, .4, 'sine']], land: [['chime', .5, .7], ['~hiss', .4, 5200, 1200, .7, 2]], hit: [['holy_hit', .4, 1.2]] },
    leave(s, x, z) { const yaw = s.c.yaw; s.form('emptyrobe', x, 0, z, 1, { mat: 'bone', d: CLOTH, c: mul(saffron.c, .08), yaw, life: 1.5, in: 0, out: .4, bye: 'burn', tick: (k, u, dt, t) => { const e = clamp((t - .16) / .42), f = e * e * (3 - 2 * e), w = 1.62; k.s = [w * (1 + f * .55) * .82, lerp(1.72, .13, f), w * (1 + f * .85) * .95]; k.yaw = yaw + f * .5; k.roll = Math.sin(t * 9) * .05 * (1 - e); } }); s.after(.5, () => s.dust(x, .1, z, 7, { flat: true, v: [.6, 2] })); s.bits([1, 2, 3], x, 1.2, z, 6, { c: [.42, .38, .46], add: 0, lit: 1, a: .4, v: [.2, .8], up: .8, s: [.2, .3], s1: .8, life: [.8, 1.4] }); },
    land(s, x, z, r) {
      const n = 11; s.ring(n, (a, i) => { const R = r * .74, X = x + Math.cos(a) * R, Z = z + Math.sin(a) * R, l = [Math.cos(a) * .10, 1, Math.sin(a) * .10], w = i * .012, H = 1.15; s.form('joss', X, 0, Z, [1.6, H, 1.6], { mat: 'paper', d: [.44, .09, .035], c: mul(saffron.c, .10), dir: l, wait: w, life: 1.35, in: .06, how: 'rise', out: .4, bye: 'burn' }); s.form('orb', X + l[0] * H, H, Z + l[2] * H, .085, { p: 1, mat: 'plasma', c: mul(coal.c, 1.0), d: coal.d, wait: w + .05, life: 1.2, in: .04, out: .3 }); s.strand('smoke', (u) => .05 + u * .16, (u, t) => [X + l[0] + Math.sin(u * 6 - t * 3 + i) * .16 * u, H + u * 1.7, Z + l[2] + Math.cos(u * 5 - t * 2.6 + i) * .16 * u], { wait: .08, life: 1.35, draw: .4, out: .6, c: [.55, .50, .60], d: [.16, .14, .18] }); });
      s.form('ring', x, .9, z, r * .5, { mat: 'smoke', p: 0, c: [.8, .75, .85], d: [.3, .27, .33], life: .6, in: .03, to: 3.6, out: .4, a: .9 }); s.sigil(x, z, r, { rings: 2, spokes: 11, life: .8, in: .1, out: .4, spin: .3, c: mul(saffron.c, .45) }); s.light(x, 1.2, z, 16, 4.5, .3, { p: 1 }); s.lamp(x, 1.1, z, 6, 3.4, 1.1, { p: 1 }); s.wave(x, z, .4, .4, .5);
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 7, { dir: [h.dx, .4, h.dz], cone: .5 }); },
  },

  // six beads as big as a head, with the small ones between them, on one cord. He is saying them
  'Orbiting Prayer Beads': {
    pal: [saffron, pine], snd: { cast: [['wood', .6, .8], ['wood', .5, .9, .10], ['wood', .5, 1, .20], ['whisper', .5, .7, .1]], hit: [['wood', .7, .7], ['hit', .5, .8]] },
    mote(s, p, i, n) {
      const R = () => Math.hypot(p.x - s.c.x, p.z - s.c.z) || 2.1; s.form('carvedbead', p.x, 1, p.z, .58, { mat: 'living', d: [.30, .13, .055], c: mul(saffron.c, .30), life: 0, in: .18, how: 'pop', wait: i * .05, tick: (k, u, dt, t) => { if (p.gone) { s.G.fx.f.remove(k, .25); return; } k.x = p.x; k.z = p.z; k.y = .95 + Math.sin(t * 3 + i * 1.05) * .10; k.yaw = -p.a; k.pitch = HALF; k.roll = t * 4; } });
      for (const j of [1, 2, 3]) s.form('orb', p.x, 1, p.z, .20 - Math.abs(j - 2) * .03, { mat: 'living', d: [.42, .22, .09], c: mul(saffron.c, .12), life: 0, in: .2, wait: i * .05 + .05, tick: (k, u, dt, t) => { if (p.gone) { s.G.fx.f.remove(k, .25); return; } const a = p.a + j / 4 * TAU / n, r = R(); k.x = s.c.x + Math.cos(a) * r; k.z = s.c.z + Math.sin(a) * r; k.y = .95 + Math.sin(t * 3 + (i + j / 4) * 1.05) * .10; } });
      if (!i) { p.cord = s.strand('stitch', .028, (u) => { const a = p.a + u * TAU, r = R(); return [s.c.x + Math.cos(a) * r, .95, s.c.z + Math.sin(a) * r]; }, { life: 0, draw: .3, c: [.5, .10, .04], d: [.30, .05, .02] }); p.lamp = s.lamp(s.c.x, 1, s.c.z, 5, 3.6); p.tick = () => { p.lamp.x = s.c.x; p.lamp.z = s.c.z; }; } if (i % 2) { const f = p.tick; p.tick = (dt, t) => { f?.(dt, t); if (Math.random() < .10) s.one(T.rune, p.x, 1.2, p.z, { vy: .7, s: .11, life: .7 }); }; }
    },
    die(s, p) { s.chips(p.x, 1, p.z, 5, { c: [.30, .15, .07], v: [1, 3] }); if (p.cord) { s.G.fx.r.remove(p.cord, .2); s.G.stage.lights.remove(p.lamp); } },
    hit(s, u, h) { s.gush(h.x, h.y + .2, h.z, 7, { dir: [h.dx, .6, h.dz], cone: .5, v: [2, 7] }); s.chips(h.x, h.y, h.z, 3, { c: [.34, .17, .08] }); },
  },

  // it is autumn, and the yard is his to sweep. The brooms have learned it by now
  'Sweeping Gale': {
    pal: [vermil, saffron], snd: { cast: [['~hiss', .5, 1400, 3200, .3, 1.6], ['~hiss', .5, 1600, 3400, .3, 1.6, .4], ['wind', .6, 1.4]], hit: [['~hiss', .4, 2600, 900, .14, 1.5], ['wood', .4, 1.4]] },
    funnel(s, o) {
      const m = o.i % 2 ? -1 : 1, K = 2.05, sw = (t) => Math.sin(t * 7.5 + o.i); s.form('broom', o.x, 0, o.z, K, { mat: 'living', d: [.44, .31, .13], c: mul(saffron.c, .08), life: 0, in: .15, how: 'tall', tick: (k, u, dt, t) => { const w = sw(t), a = o.a + HALF; k.x = o.x + Math.sin(a) * w * .55; k.z = o.z + Math.cos(a) * w * .55; k.y = .02 + Math.abs(Math.cos(t * 7.5 + o.i)) * .06; k.yaw = o.a; k.roll = -w * .42; k.pitch = -.30; } });
      const C = [[.50, .06, .02], [.55, .20, .03], [.50, .32, .06], [.36, .04, .03]]; for (let i = 0; i < 15; i++) { const h0 = i / 15, sp = rnd(5, 7.5) * m, ph = i * 2.4, k0 = rnd(.34, .56); s.form('maple', o.x, 0, o.z, k0, { mat: 'flesh', d: C[i % 4], c: mul(vermil.c, .06), life: 0, wait: i * .03, in: .2, how: 'pop', tick: (k, u, dt, t) => { const h = (h0 + t * .22) % 1, a = ph + t * sp, R = .45 + h * 1.35; k.x = o.x + Math.cos(a) * R; k.z = o.z + Math.sin(a) * R; k.y = .12 + h * 2.5; k.yaw = -a; k.pitch = t * 5 + i; k.roll = t * 3.1 + i; k.s = k0 * Math.min(1, (1 - h) * 6, .3 + h * 8); } }); }
      for (let i = 0; i < 2; i++) s.strand('smoke', (u) => .10 + u * .20, (u, t) => { const a = (t * 7 + i * Math.PI + u * 4.6) * m, R = .4 + u * 1.3; return [o.x + Math.cos(a) * R, .1 + u * 2.3, o.z + Math.sin(a) * R]; }, { life: 0, draw: .3, c: [.38, .33, .26], d: [.13, .11, .09] }); let e = 0; return (dt, t) => { if ((e += dt) > .05) { e = 0; const w = sw(t), a = o.a + HALF, X = o.x + Math.sin(a) * w * .8, Z = o.z + Math.cos(a) * w * .8; s.dust(X, .06, Z, 1, { flat: true, dir: [Math.sin(o.a), .1, Math.cos(o.a)], cone: .6, v: [1, 3], c: [.24, .20, .15] }); s.one(T.leaf, X, .1, Z, { c: pick(C), add: 0, lit: 1, vx: rnd(-2, 2), vy: rnd(1, 3), vz: rnd(-2, 2), g: 4, land: 2, spin: 6, s: rnd(.06, .11), life: 1.4 }); } };
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 4, { dir: [h.dx, .4, h.dz], cone: .5 }); },
  },

  // the gongs of the long gallery come up one behind the other, and one blow goes through all of them
  'Wave of Light': {
    pal: [gold, vermil], pace: .066, snd: { cast: [['whoosh', .5, .7]], land: [['gong', .8, 1], ['gong', .5, 1.26, .20], ['gong', .45, 1.5, .40], ['gong', .4, 2, .60]], hit: [['holy_hit', .5, .8]] },
    step(s, x, z, w, i, a) {
      const [dx, dz] = fwd(s, a); if (i % 2) { const K = 1.55, h = (t) => Math.exp(-t * 3); s.form('gongframe', x, 0, z, K, { mat: 'living', d: [.36, .045, .025], c: mul(gold.c, .10), yaw: a, life: 1.25, in: .07, how: 'rise', out: .30, bye: 'rise' }); s.form('gong', x, 0, z, 1.10, { mat: 'metal', d: [.50, .32, .10], c: mul(gold.c, .45), yaw: a, life: 1.25, in: .07, how: 'fade', out: .30, bye: 'burn', tick: (k, u, dt, t) => { const e = 1 - (1 - clamp(t / .08)) ** 2, o = clamp((t - .95) / .3), q = Math.max(0, t - .07); k.y = lerp(-.6, .86, e) - o * o * 1.5; k.pitch = -Math.sin(q * 12) * .42 * h(q); k.s = 1.10 * (1 + Math.sin(t * 90) * .02 * h(q)); } }); s.after(.07, () => { for (let j = 0; j < 2; j++) s.sigil(x, z, .5, { y: .92, tilt: HALF, yaw: a, rings: 1, fill: j ? 'none' : 'rays', wait: j * .09, life: .42, in: .02, to: 2.7, how: 'fade', out: .3, spin: 0, c: mul(gold.c, 1 - j * .35), d: mul(gold.d, .2) }); s.light(x + .4, 1.1, z + .4, 18, 4, .28); s.wave(x, z, .3, .2, .35); }); s.dust(x, .1, z, 4, { flat: true, v: [1, 3] }); }
      else { s.strand('light', (u) => .16 * Math.sin(u * Math.PI) + .02, (u) => [x + dx * (u - .5) * 2.3, .95 + Math.sin(u * 8 + i) * .05, z + dz * (u - .5) * 2.3], { life: .28, draw: .05, out: .18 }); s.sigil(x, z, w, { rings: 0, fill: 'rays', life: .7, in: .06, out: .5, spin: 0, c: mul(gold.c, .35), d: mul(gold.d, .15) }); }
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 9, { dir: [h.dx, .5, h.dz], cone: .5, v: [3, 8] }); },
  },

  // seven locks between the seat and the crown, each a flower of so many leaves. They turn, and then they open
  'Chakras Open': {
    pal: [jade, vermil], snd: { cast: [0, 1, 2, 3, 4, 5, 6].map((i) => ['~tone', .2, 262 * [1, 1.122, 1.26, 1.335, 1.498, 1.682, 1.888][i], 262 * [1, 1.122, 1.26, 1.335, 1.498, 1.682, 1.888][i], 1.4 - i * .1, 'sine', i * .09]).concat([['bell', .4, 2.2, .7]]) },
    bless(s) {
      const c = s.c, C = [['#ff3a24', 4], ['#ff8a2a', 6], ['#ffd23a', 10], ['#58e07a', 12], ['#4ac8f0', 16], ['#5a62ff', 2], ['#d08aff', 20]].map(([h, n]) => [P(h, 1.7, h, .12), n]), Y = [.42, .66, .90, 1.14, 1.38, 1.62, 1.92], K = [];
      C.forEach(([p, n], i) => { const w = i % 2 ? -1 : 1; s.after(i * .09, () => { if (s.over) return; K.push([s.sigil(c.x, c.z, i === 6 ? .52 : .40, { at: c, y: Y[i], pet: n, rings: 1, fill: 'none', life: 0, in: .16, how: 'close', spin: w * (1.2 + i * .15), c: mul(p.c, .9), d: p.d }), i]); s.sigil(c.x, c.z, .45, { at: c, y: Y[i], pet: n, rings: 1, life: .5, in: .03, to: 3.2, how: 'fade', out: .4, spin: w * 3, c: mul(p.c, .7) }); s.bits(T.mote, c.x, Y[i], c.z, 6, { c: p.c, flat: true, v: [1, 3], s: [.03, .06] }); s.light(c.x, Y[i], c.z, 10, 3, .2); }); });
      s.strand('light', .035, (u) => [c.x, .35 + u * 1.7, c.z], { life: 0, draw: .7, a: .7, c: mul(milk.c, .7) }); const v = s.hand('R').clone(); s.after(.68, () => { if (s.over) return; s.form('eye', c.x, -9, c.z, .20, { mat: 'flesh', d: [.6, .55, .46], c: mul(vermil.c, .4), life: 0, in: .15, how: 'tall', tick: (k) => { const p = c.body.at('head', v); k.x = p.x + Math.sin(c.yaw) * .13; k.z = p.z + Math.cos(c.yaw) * .13; k.y = p.y + .14; k.yaw = c.yaw; } }); s.wave(c.x, c.z, .6, .4, .5, 1.6); s.light(c.x, 1.9, c.z, 26, 5, .35); });
      const l = s.lamp(c.x, 1.3, c.z, 6, 3.2); let e = 0; return (dt, t) => { l.x = c.x; l.z = c.z; for (const [k, i] of K) k.a = .75 + .35 * Math.sin(t * 3 - i * .8); if ((e += dt) > .1) { e = 0; const i = Math.random() * 7 | 0, a = rnd(0, TAU); s.one(T.mote, c.x + Math.cos(a) * .4, Y[i], c.z + Math.sin(a) * .4, { c: C[i][0].c, vy: .8, s: .04, life: .6 }); } };
    },
  },

  // the clouds are parted from above by somebody who wants to put his hand down
  'Heavenly Palm': {
    pal: [gold, milk], lead: .60, snd: { cast: [['choir', .7, .5], ['~tone', .4, 65, 131, .6, 'triangle']], land: [['slam', 1.3, .5], ['gong', .8, .6], ['~tone', .8, 49, 30, 1.6, 'sine'], ['~hiss', .5, 3000, 200, .7, .8]], hit: [['hit', .8, .5], ['gib', .4, .7]] },
    mark(s, x, z, r, lead) {
      const K = r * 2.25, X = x + BX * -.42 * K, Z = z + BZ * -.42 * K, top = 9; s.sigil(x, z, r, { rings: 0, fill: 'pool', life: lead, in: lead, how: 'grow', c: [.02, .015, .008], d: [.01, .009, .008], a: .8 }); s.sigil(x, z, r * 1.05, { spokes: 8, rings: 2, life: lead + .1, in: lead * .7, how: 'close', spin: .6, c: mul(gold.c, .55) });
      s.form('openhand', X, top, Z, [K, K, K * 1.1], { mat: 'metal', d: GILT, c: mul(gold.c, .22), pitch: HALF, yaw: CAM + Math.PI, life: lead + .95, in: 0, out: .45, bye: 'burn', tick: (k, u, dt, t) => { const e = clamp(t / lead) ** 3.2, o = clamp((t - lead - .32) / .6); k.y = lerp(top, .10 * K * 1.1, e) + ease(o) * 2.6 + (t > lead ? Math.sin((t - lead) * 50) * .05 * Math.exp(-(t - lead) * 9) : 0); k.pitch = HALF + (1 - e) * .28; } }); s.ring(7, (a, i) => { const R = r * 1.25; s.form('cutcloud', x, 5, z, [1.9, 1.2, 1.2], { mat: 'paper', d: [.60, .55, .46], c: mul(gold.c, .18), yaw: CAM + rnd(-.2, .2), life: lead + .5, in: .16, how: 'grow', out: .35, bye: 'burn', tick: (k, u, dt, t) => { const q = R * (.35 + ease(clamp(t / lead)) * .75); k.x = x + Math.cos(a) * q; k.z = z + Math.sin(a) * q; k.y = 4.6 - clamp(t / lead) ** 2 * 1.4 + (i % 2) * .4; } }); }); s.lamp(x, 2.6, z, 14, r * 2.2, lead + .8);
    },
    land(s, x, z, r) {
      const K = r * 2.25, X = x + BX * -.42 * K, Z = z + BZ * -.42 * K; s.form('openhand', X, .015, Z, [K * 1.02, K * 1.02, .10], { mat: 'void', d: [.05, .035, .015], c: mul(gold.c, .75), pitch: HALF, yaw: CAM + Math.PI, wait: .1, life: 2.7, in: 0, out: 1.2, bye: 'fade' }); s.sigil(x, z, r * 1.3, { rings: 0, fill: 'cracks', life: 2.8, in: .05, out: 1.3, spin: 0, c: mul(gold.c, .35), d: [.018, .014, .010] }); s.ring(30, (a) => { s.dust(x + Math.cos(a) * r * .8, .1, z + Math.sin(a) * r * .8, 1, { dir: [Math.cos(a), .15, Math.sin(a)], cone: .15, v: [5, 10], s: [.4, .7], s1: 1.6 }); s.gush(x + Math.cos(a) * r * .7, .2, z + Math.sin(a) * r * .7, 2, { dir: [Math.cos(a), .4, Math.sin(a)], cone: .2, v: [4, 9] }); }); s.chips(x, .2, z, 24, { v: [4, 11], s: [.05, .16] }); s.pool(x, z, 2.6, .95); s.light(x, 2, z, 50, r * 2.6, .35); s.wave(x, z, 1.4, .3 * r, .7); s.quake(.95, x, z);
    },
    hit(s, u, h) { s.gush(u.x, .3, u.z, 14, { flat: true, v: [4, 10], up: .3 }); s.pool(u.x, u.z, 1.5, .9); },
  },

  // it took four of them nine days to pour it, one grain after the other. He blows on it
  'Nirvana Flash': {
    pal: [jade, vermil, saffron], beat: .34, snd: { cast: [['~hiss', .3, 4800, 6400, .8, 3]], land: [['chime', .6, .5], ['~tone', .4, 392, 588, .3, 'triangle'], ['~hiss', .6, 2400, 600, .5, 1]], hit: [['holy_hit', .5, .7]] },
    land(s, x, z, r, i) {
      const C = [[.05, .30, .24], [.46, .06, .03], [.52, .36, .08], [.52, .49, .42], [.06, .12, .34]], sand = (R, o, j) => s.sigil(x, z, R, { y: .05 + j * .008, rings: 1, life: 1.15 - i * .34 + .06, in: .12, how: 'sweep', out: .10, spin: 0, cov: 1, ...o }); if (!i) s.m0 = [x, z];
      if (i === 0) { sand(r * .98, { fill: 'tiles', rings: 0, c: mul(C[3], .35), d: mul(C[4], .55) }, 0); sand(r * .42, { n: 8, st: 3, pet: 8, fill: 'pool', c: C[2], d: C[1] }, 3); } if (i === 1) { sand(r * .70, { band: 'keys', pet: 16, fill: 'none', c: C[2], d: C[0] }, 2); sand(r * .72, { n: 4, st: 1, fill: 'none', c: C[3], d: C[1] }, 4); }
      const hue = pick(C); s.sigil(x, z, r * .3, { rings: 1, pet: 12, life: .42, in: .02, to: 3.4, how: 'fade', out: .28, spin: 0, c: mul(s.p[i % 3].c, .9) }); s.light(x, 1.4, z, 26, r * 2, .22, { p: i % 3 }); s.wave(x, z, .5 + i * .3, .4, .5);
      if (i === 2) { for (let j = 0; j < 70; j++) { const a = rnd(0, TAU), R = Math.sqrt(Math.random()) * r, k = C[Math.min(3, R / r * 4) | 0], v = rnd(3, 9); s.one(pick([1, 2, 3]), x + Math.cos(a) * R, rnd(.05, .4), z + Math.sin(a) * R, { c: k, add: 0, lit: 1, a: .75, vx: Math.cos(a + .7) * v, vy: rnd(.5, 3), vz: Math.sin(a + .7) * v, d: 2.2, s: rnd(.12, .28), s1: rnd(.4, .9), spin: 2, life: rnd(.7, 1.4) }); } s.ring(8, (a, q) => s.strand('smoke', (u) => .42 * (1 - u * .6), (u, t) => { const e = ease(clamp(t / .6)), w = a + u * 1.1 + e * .6, R = r * (.3 + e * 1.0) - u * .8 * e; return [x + Math.cos(w) * R, .25 + e * .6 * (1 - u), z + Math.sin(w) * R]; }, { life: .75, draw: .06, out: .4, c: mul(C[q % 5], 2.2), d: C[q % 5] })); s.quake(.4, x, z); s.ring(14, (a) => s.gush(x + Math.cos(a) * r * .6, .7, z + Math.sin(a) * r * .6, 1, { v: [2, 6] })); } else for (let j = 0; j < 22; j++) { const a = rnd(0, TAU), R = rnd(.3, 1) * r * (.45 + i * .3); s.one(T.mote, x + Math.cos(a) * R, 1.6, z + Math.sin(a) * R, { c: pick(C), add: 0, lit: 1, vy: -2, g: 9, land: 3, s: .045, life: .6 }); } void hue;
    },
    hit(s, u, h) { s.gush(h.x, h.y, h.z, 6, { dir: [h.dx, .5, h.dz], cone: .5 }); },
  },
});

/** Seven butter lamps stand in the air behind him and light one after the other. When the last is lit, all the hands are there. */
export const signature = voiced({
  pal: [gold, saffron], snd: { land: [['gong', 1, .7], ['choir', .8, .8], ['~tone', .6, 98, 97, 2.4, 'sine'], ['slam', .7, .7, .05]], hit: [['holy_hit', .6, .7]] },
  worn(s) {
    const c = s.c, L = [], v = s.hand('R').clone(); for (let i = 0; i < 7; i++) { const put = (k, up) => { const p = c.body.at('chest', v), a = (i - 3) * .42, S = Math.sin(c.yaw), C = Math.cos(c.yaw), R = .92, l = Math.sin(a) * R, f = -.38; k.x = p.x + C * l + S * f; k.z = p.z - S * l + C * f; k.y = p.y + .05 + Math.cos(a) * .62 + Math.sin(s.G.t * 1.8 + i) * .03 + up; }; const e = { on: 0 }; s.form('butterlamp', c.x, -9, c.z, .30, { mat: 'metal', d: GILT, c: mul(gold.c, .20), life: 0, in: .3, tick: (k) => put(k, 0) }); s.form('flameTongue', c.x, -9, c.z, .3, { mat: 'ember', p: 1, life: 0, in: .1, tick: (k, u, dt, t) => { put(k, .12); e.on += ((e.lit ? 1 : 0) - e.on) * Math.min(1, dt * 8); k.s = [.26 * e.on + .001, (.34 + .06 * Math.sin(t * 13 + i * 2)) * e.on + .001, .26 * e.on + .001]; } }); L.push(e); }
    const l = s.lamp(c.x, 1.9, c.z, 0, 3); let was = 0; return (dt, t, n) => { l.x = c.x; l.z = c.z; l.p = n * .9; L.forEach((e, i) => { e.lit = i < n; }); if (n > was) { const p = c.body.at('chest', v); s.bits(T.ember, p.x, p.y + .6, p.z, 5, { p: 1, v: [.4, 1.4], up: 1 }); } was = n; };
  },
  land(s, x, z, r, i) {
    if (i) { s.sigil(x, z, r * .7, { rings: 2, pet: 12 + i * 6, spokes: i > 1 ? 24 : 0, life: .7, in: .03, to: 1.42, how: 'fade', out: .45, spin: i % 2 ? .5 : -.5, c: mul(gold.c, .9) }); s.ring(24, (a) => s.dust(x + Math.cos(a) * r * .5, .1, z + Math.sin(a) * r * .5, 1, { dir: [Math.cos(a), .1, Math.sin(a)], cone: .1, v: [4, 8] })); s.wave(x, z, 1.1, .5, .6); s.quake(.5, x, z); s.light(x, 1.6, z, 40, r * 1.8, .3); return; }
    const c = s.c, X = x + BX * .55, Z = z + BZ * .55, rows = [[7, 1.25, .92, 2.9], [11, 2.05, 1.02, 3.35], [15, 2.95, 1.12, 3.75]]; let j = 0; rows.forEach(([n, R, K, w], q) => { for (let k = 0; k < n; k++, j++) { const a = (n > 1 ? k / (n - 1) - .5 : 0) * w, ord = Math.abs(k / (n - 1) - .5) * 2, wait = q * .06 + ord * .16; s.form('openhand', X, -9, Z, K, { mat: 'metal', d: q === 1 ? BRONZE : GILT, c: mul(gold.c, .26), yaw: CAM, life: 1.25 - wait, wait, in: .10, how: 'grow', out: .34, bye: 'burn', tick: (h, u, dt, t0) => { const t = t0 + wait, push = t > .34 ? Math.sin(clamp((t - .34) / .16) * Math.PI) * .5 : 0, RR = R * (.35 + .65 * back(clamp(t0 / .22))) , aa = a * (.2 + .8 * ease(clamp(t0 / .24))); h.x = X + RX * Math.sin(aa) * RR - BX * push - BX * (2 - q) * .10; h.z = Z + RZ * Math.sin(aa) * RR - BZ * push - BZ * (2 - q) * .10; h.y = 1.25 + Math.cos(aa) * RR * .92 - K * .30; h.roll = -aa * .92; h.pitch = -.18 + push * .5; } }); } });
    s.form('lawwheel', X, 1.75, Z, 1.5, { mat: 'metal', d: GILT, c: mul(gold.c, .5), yaw: CAM, life: 1.3, in: .08, how: 'pop', out: .35, bye: 'burn', tick: (k, u, dt, t) => { k.roll = t * 2.2; } }); for (let k = 0; k < 3; k++) s.sigil(X, Z, 3.6 - k, { y: 1.4, tilt: HALF, yaw: CAM, pet: 24 - k * 8, rings: 1, wait: k * .05, life: 1.0, in: .2, out: .4, spin: k % 2 ? .4 : -.4, c: mul(gold.c, .30) });
    s.sigil(x, z, r, { pet: 16, rings: 2, spokes: 8, life: 1.6, in: .1, out: .8, spin: .2, c: mul(gold.c, .7) }); s.lamp(x + 1.2, 2.2, z + 1.2, 16, 8, 1.2); s.light(x, 1.8, z, 46, 9, .5); s.after(.38, () => { s.wave(x, z, 1.6, .5, .7); s.quake(.6, x, z); s.ring(20, (a) => s.gush(x + Math.cos(a) * r * .7, 1, z + Math.sin(a) * r * .7, 2, { dir: [Math.cos(a), .4, Math.sin(a)], cone: .3, v: [3, 8] })); });
  },
  hit(s, u, h) { s.gush(h.x, h.y, h.z, 12, { dir: [h.dx, .5, h.dz], cone: .5, v: [3, 9] }); s.pool(u.x, u.z, 1.3, .8); },
});

/** Seven strokes of one brush, point to point through all of them, and then he signs it. */
export const ultimate = voiced({
  pal: [vermil, jade, inkwash], snd: { cast: [0, 1, 2, 3, 4, 5, 6].flatMap((i) => [['~hiss', .5, 700 + i * 160, 3000 + i * 200, .14, 1.2, .05 + i * .1], ['~tone', .18, 147 * 1.122 ** i, 147 * 1.122 ** i, .5, 'triangle', .05 + i * .1]]), land: [['stone', 1.2, .6], ['slam', 1.3, .7], ['squelch', .8, .5], ['gong', .8, .5]], hit: [['slash', .5, .6], ['gib', .5, 1]] },
  mark(s, x, z, r, lead) {
    const R = r * .82, pt = (i) => [Math.cos(i * 2.6928) * R, Math.sin(i * 2.6928) * R]; for (let i = 0; i < 7; i++) { const w = .04 + i * .095, [a0, b0] = pt(i), [a1, b1] = pt(i + 1), dx = (a1 - a0) / (2 * R), dz = (b1 - b0) / (2 * R), bow = (i % 2 ? 1 : -1) * .35; const at = (u) => { const q = -.10 + u * 1.2, e = Math.sin(u * Math.PI) * bow; return [x + lerp(a0, a1, q) + dz * e, 0, z + lerp(b0, b1, q) - dx * e]; };
      const L = Math.hypot(a1 - a0, b1 - b0) * 1.2, ang = Math.atan2(a1 - a0, b1 - b0), p0 = at(0); s.form('brushmark', p0[0], .05 + i * .012, p0[2], [6.6, L * .98, .5], { mat: 'ink', d: INK, c: mul(vermil.c, .22), yaw: ang, pitch: HALF, wait: w, life: lead + 1.9 - w, in: .09, how: 'draw', out: .8, bye: 'burn' }); s.strand('blood', (u) => .26 * Math.sin(Math.min(1, u * 1.1) * Math.PI) ** .6 * (1 - u * .4) + .02, (u) => { const p = at(1 - u); return [p[0], 1.0 + Math.sin(u * 3) * .25, p[2]]; }, { wait: w, life: .34, draw: 0, out: .28, c: mul(vermil.c, .7), d: [.16, .010, .008] }); s.after(w + .05, () => { const e = at(.98); blot(s, e[0], .4, e[2], 9, { dir: [dx, .5, dz], cone: .4, v: [3, 8] }); s.wave((a0 + a1) / 2 + x, (b0 + b1) / 2 + z, .25, .2, .25); const m = at(.5); s.gush(m[0], 1, m[2], 6, { dir: [dx, .4, dz], cone: .4, v: [3, 8] }); }); }
    s.form('stoneseal', x, 12, z, 2.9, { mat: 'ice', d: [.10, .31, .19], c: mul(jade.c, .30), yaw: CAM, wait: lead * .5, life: lead * .5 + 1.15, in: 0, out: .0, tick: (k, u, dt, t) => { const T0 = lead * .5, e = clamp(t / T0) ** 2.4, o = clamp((t - T0 - .30) / .7); k.y = lerp(12, 0, e) + o * o * 13; k.yaw = CAM + (1 - e) * .9; } }); s.lamp(x + 1.6, 2.6, z + 1.6, 9, 7, lead + 1, { p: 0 });
  },
  land(s, x, z, r) {
    s.form('sealprint', x, .11, z, [r * .74, r * .74, .6], { mat: 'flesh', d: [.44, .022, .012], c: mul(vermil.c, .35), pitch: -HALF, yaw: CAM, wait: .08, life: 3.0, in: 0, out: 1.1, bye: 'burn' }); s.sigil(x, z, r * 1.05, { rings: 0, fill: 'cracks', life: 3, in: .06, out: 1.4, spin: 0, c: mul(vermil.c, .5), d: [.02, .010, .010] }); s.ring(30, (a) => { s.gush(x + Math.cos(a) * 1.1, .2, z + Math.sin(a) * 1.1, 3, { dir: [Math.cos(a), .5, Math.sin(a)], cone: .25, v: [5, 12], s: [.05, .16] }); s.dust(x + Math.cos(a) * 1.4, .1, z + Math.sin(a) * 1.4, 1, { dir: [Math.cos(a), .12, Math.sin(a)], cone: .15, v: [5, 11], s1: 1.6 }); }); blot(s, x, .5, z, 30, { v: [4, 11] }); s.pool(x, z, 3.2, .95); s.G.gibs?.meat?.(x, .8, z, 8, 0, 0, 1.4); s.chips(x, .2, z, 30, { v: [4, 12], s: [.06, .18] }); s.light(x, 2, z, 50, r * 2.2, .3); s.wave(x, z, 1.9, .3 * r, .8); s.quake(1.2, x, z);
  },
  hit(s, u, h) { s.gush(h.x, h.y, h.z, 20, { dir: [h.dx, .6, h.dz], cone: .6, v: [4, 11] }); s.pool(u.x, u.z, 1.8, .9); },
});
