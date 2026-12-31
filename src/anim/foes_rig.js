// The body of a foe: the ordinary rig (rig.js) with what makes flesh, iron and ghosts differ laid over it from frame to frame.
//   feel     small springs on trunk, neck and head: each step, blow and turn runs through them, stiffly in a knight, late and loosely in a husk
//   drift    who does not walk: hangs over the floor, feet trailing
//   steel    what the right hand holds is kept out of its owner's body and out of the floor, and `grip` puts the left hand on the haft
//   the dead lie on the floor with the thickness they really have (measured from the model once), and what they held lies flat beside them
// A clip may carry `more`: [[seconds, {channel: [pitch, yaw, roll]}], ...], laid over the recorded pose instead of put in its place, and `toil`, what a body
// does while an attack goes on.
import { Rig } from './rig.js';
import { unload } from './load.js';
import { qMul, qInvMul, qRot, qArc, clamp, lerp, wob, DEG } from '../core/math.js';

const Q = new Float64Array(24), V = new Float64Array(9), MAJOR = /^(hips|spine|chest|b?neck|b?head|b?(arm|fore|hand|thigh|shin|foot)[LR])$/, LIMB = { armL: 'foreL', armR: 'foreR', foreL: 'handL', foreR: 'handR', thighL: 'shinL', thighR: 'shinR', shinL: 'footL', shinR: 'footR' }; for (const k of Object.keys(LIMB)) LIMB['b' + k] = 'b' + LIMB[k];          // b: the limbs of a second man on the same back
const DIR = []; for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) if (x || y || z) { const l = Math.hypot(x, y, z); DIR.push([x / l, y / l, z / l]); }

/** How thick a model is: for every bone the outermost points of what hangs on it, for every limb its radius, for the hands what they hold. Measured once. */
function girth(model, id, rw, sz) {
  if (model.girth) return model.girth; const P = model.geo.attributes.position, J = model.geo.attributes.skinIndex, K = model.geo.attributes.skinWeight, B = model.bones, S = {}, own = B.map((b, i) => { let k = i; if (/^(sk\d|hng|wg|bch\d|load)/.test(b.name)) return null; while (k >= 0 && !MAJOR.test(B[k].name)) k = B[k].parent; return k < 0 ? null : B[k].name; }); if (!J) return (model.girth = S);
  for (const k of new Set(own)) if (k) S[k] = { far: DIR.map(() => [-9, 0, 0, 0]), rad: [], pts: /^hand/.test(k) ? [] : null };
  const step = P.count > 9000 ? 2 : 1; for (let i = 0; i < P.count; i += step) {
    let j = J.getX(i), w = K.getX(i); if (w < .5) { const w2 = K.getY(i); if (w2 > w) { w = w2; j = J.getY(i); } } const k = own[j]; if (!k || w < .4) continue; const b = id[k] * 3, x = P.getX(i) - rw[b], y = P.getY(i) - rw[b + 1], z = P.getZ(i) - rw[b + 2], s = S[k];
    for (let d = 0; d < DIR.length; d++) { const D = DIR[d], v = x * D[0] + y * D[1] + z * D[2]; if (v > s.far[d][0]) { const f = s.far[d]; f[0] = v; f[1] = x; f[2] = y; f[3] = z; } }
    if (LIMB[k]) { const c = id[LIMB[k]] * 3, u = [rw[c] - rw[b], rw[c + 1] - rw[b + 1], rw[c + 2] - rw[b + 2]], l = Math.hypot(...u), t = (x * u[0] + y * u[1] + z * u[2]) / l; if (t > l * .15 && t < l * .85) s.rad.push(Math.sqrt(Math.max(0, x * x + y * y + z * z - t * t))); } else if (s.pts) s.pts.push([x, y, z]);
  }
  for (const k in S) {
    const s = S[k], seen = new Set(); s.p = []; for (const f of s.far) if (f[0] > -8) { const q = f.slice(1).map((v) => Math.round(v * 200)).join(); if (!seen.has(q)) { seen.add(q); s.p.push(f[1], f[2], f[3]); } } s.wide = s.p.reduce((a, v) => Math.max(a, Math.abs(v)), 0); s.r = s.rad.length ? s.rad.sort((a, b) => a - b)[Math.floor(s.rad.length * .6)] : 0;
    if (s.pts?.length) {                                              // the hand: is there something long in it, which way does it point, how far does it reach behind the fist
      const h = id[k] * 3, f = id['fing' + k[4]], g = f === undefined ? [0, 0, 0] : [0, 1, 2].map((c) => (rw[f * 3 + c] - rw[h + c]) * .7); let tip = null, len = 0; for (const p of s.pts) { const l = Math.hypot(p[0] - g[0], p[1] - g[1], p[2] - g[2]); if (l > len) { len = l; tip = p; } }
      if (len > .42 * sz) { const u = tip.map((v, c) => (v - g[c]) / len); let back = 0, end = null; for (const p of s.pts) { const t = -((p[0] - g[0]) * u[0] + (p[1] - g[1]) * u[1] + (p[2] - g[2]) * u[2]); if (t > back) { back = t; end = p; } }
        if (back > .3 * sz) { const v = tip.map((a, c) => a - end[c]), l = Math.hypot(...v); for (let c = 0; c < 3; c++) u[c] = v[c] / l; } const t = [0, 1, 2].reduce((a, c) => a + (tip[c] - g[c]) * u[c], 0), at = tip.map((a, c) => a - u[c] * t); let wide = 0, W = null; for (const p of s.pts) { const q = (p[0] - at[0]) * u[0] + (p[1] - at[1]) * u[1] + (p[2] - at[2]) * u[2]; if (Math.abs(q) < .15 * sz) continue; const e = [0, 1, 2].map((c) => p[c] - at[c] - u[c] * q), l = Math.hypot(...e); if (l > wide) { wide = l; W = e; } }
        const e1 = W && wide > 1e-4 ? W.map((v) => v / wide) : [1, 0, 0], e2 = [u[1] * e1[2] - u[2] * e1[1], u[2] * e1[0] - u[0] * e1[2], u[0] * e1[1] - u[1] * e1[0]], ups = []; for (let a = 0; a < 24; a++) { const cs = Math.cos(a * Math.PI / 12), sn = Math.sin(a * Math.PI / 12), d = e1.map((v, c) => v * cs + e2[c] * sn), o = { d, fist: 0, tip: 0 }; for (const p of s.pts) { const q = (p[0] - at[0]) * u[0] + (p[1] - at[1]) * u[1] + (p[2] - at[2]) * u[2]; if (Math.abs(q) < .35 * sz) o.fist = Math.max(o.fist, -(p[0] * d[0] + p[1] * d[1] + p[2] * d[2])); else if (q > 0) o.tip = Math.max(o.tip, -((p[0] - at[0]) * d[0] + (p[1] - at[1]) * d[1] + (p[2] - at[2]) * d[2])); } o.c = Math.max(o.fist, o.tip) + o.tip * .5; ups.push(o); } ups.sort((a, b) => a.c - b.c);          // which of its sides it comes to lie on
        s.steel = { u, at, len: t, back, ups: ups.filter((o) => o.c < ups[0].c + .03 * sz) }; }
    } s.far = s.rad = s.pts = null;
  } return (model.girth = S);
}

const N3 = (y = 0, p = 0, r = 0) => [p, y, r];
/** How a body gives: stiff, drag, max of its springs; step: what each footfall sends through it; hit: what its own blow does; turn: how far head and neck come after. */
export const FEEL = {
  lax: { idle: 5, stiff: 64, drag: 6.5, max: 17, turn: 1.6, step: { chest: N3(9, 15, 18), neck: N3(8, 16, 34), head: N3(16, 30, 52) }, hit: [30, 12] },          // no strength left in the neck
  loose: { idle: 4, stiff: 420, drag: 9, max: 13, turn: .8, shiver: 1.1, step: { spine: N3(10, 10, 12), chest: N3(30, 26, 24), neck: N3(0, 34, 46), head: N3(44, 54, 70) }, hit: [60, 40] },          // bones without anything between them
  heavy: { idle: 4, stiff: 88, drag: 9.5, max: 9, turn: .5, step: { root: [0, -.62, 0], hips: N3(0, 6, 8), spine: N3(0, 14, 8), chest: N3(0, 24, 16), head: N3(0, 34, 10) }, hit: [70, 30] },          // everything sinks after the foot
  iron: { idle: 2.2, stiff: 460, drag: 26, max: 5, turn: .25, step: { root: [0, -.42, 0], chest: N3(0, 20, 6), head: N3(0, 16, 0) }, hit: [46, 14] },          // plate: short and hard
  fat: { idle: 5, stiff: 46, drag: 4.2, max: 13, turn: .9, step: { root: [0, -.36, 0], hips: N3(0, 0, 16), spine: N3(6, 8, 18), chest: N3(6, 14, 26), head: N3(0, 18, 30) }, hit: [44, 26] },          // goes on swinging when the feet have stopped
  lithe: { idle: 4.5, stiff: 230, drag: 17, max: 8, turn: .9, step: { chest: N3(6, 8, 6), head: N3(6, 12, 6) }, hit: [40, 20] },
  calm: { idle: 3, stiff: 34, drag: 8, max: 7, turn: .7, step: { chest: N3(0, 4, 3), head: N3(0, 5, 4) }, hit: [22, 10] },          // robes, prayer, all the time there is
  ghost: { idle: 4.5, stiff: 15, drag: 3.6, max: 20, turn: 2.6, step: {}, hit: [26, 20] },          // everything arrives a moment later
};
const PARTS = ['root', 'hips', 'spine', 'chest', 'neck', 'head'];

export class Foe extends Rig {
  constructor(inst, def, model) {
    const own = def.pose; super(inst, { ...def, pose: (r, st, dt, add) => { own?.(r, st, dt, add); r.give(st, dt); } }, model); this.made = model.extras?.made; this.whole3 = model; def.ready?.(this); this.sz = this.tall / 1.8; this.G3 = girth(model, this.id, this.rw, this.sz); const F = typeof def.feel === 'string' ? FEEL[def.feel] : { ...FEEL[def.feel?.of || 'lithe'], ...def.feel }; this.F = F || FEEL.lithe;
    this.sp1 = PARTS.map(() => new Float64Array(6)); this.vy = 0; this.aloft = 0; this.stepped = 0; const W = this.steel = this.G3.handR?.steel; if (W && def.weapon) { this.shy = [{}]; if (def.grip && this.armR.L) { const g = this.rw, i = this.id.handL * 3, f = (this.id.fingL ?? this.id.handL) * 3, H = { s: 'L', w: 0, pull: def.grip.pull ?? true, at: (O) => { const b = this.id.handR, t = def.grip.at * this.sz; qRot(Q, 0, this.wq, b * 4, W.at[0] + W.u[0] * t, W.at[1] + W.u[1] * t, W.at[2] + W.u[2] * t); for (let c = 0; c < 3; c++) O[c] = this.wp[b * 3 + c] + Q[c]; }, axis: () => { qRot(Q, 0, this.wq, this.id.handR * 4, ...W.u); return [Q[0], Q[1], Q[2]]; }, v: { x: (g[f] - g[i]) * .7, y: (g[f + 1] - g[i + 1]) * .7, z: (g[f + 2] - g[i + 2]) * .7 } }; this.two = H; (this.holds ||= []).unshift(H); } }
    if (!def.quad && this.armR.L && this.armR.R) this.fists = { R: W && def.weapon ? 'grip' : 'free', L: this.two ? null : 'free', lean: {} };          // their hands are hands too (rig.js: wrist)
  }

  update(dt, st) {
    const S = this.sp1, h = Math.min(dt, .034); let l = 0, hit = 0; for (const e of this.events) if (e === 'stepL') l = 1; else if (e === 'stepR') l = -1; else if (e === 'hit') hit = 1; else if (e === 'fall' || e === 'quake') hit = Math.max(hit, .6);
    if (l && !this.aloft) { const k = .55 + .45 * this.run; PARTS.forEach((p, i) => { const v = this.F.step[p]; if (v) { S[i][3] += v[0] * k; S[i][4] += v[1] * k * (p === 'root' ? 1 : l); S[i][5] += v[2] * k * l; } }); } if (hit) { S[3][3] += this.F.hit[0] * hit; S[5][3] += this.F.hit[1] * 2 * hit; S[2][3] += this.F.hit[1] * hit; }
    const y = this.st.yaw0 === undefined || dt <= 0 ? 0 : Math.atan2(Math.sin(st.yaw - this.st.yaw0), Math.cos(st.yaw - this.st.yaw0)) / dt, t = clamp(y, -6, 6) * this.F.turn * h * 16; S[3][4] -= t * .5; S[4][4] -= t; S[5][4] -= t * 1.3;
    for (let i = 0; i < 6; i++) { const s = S[i], m = i ? this.F.max : .05; for (let c = 0; c < 3; c++) { s[3 + c] += (-s[c] * this.F.stiff - s[3 + c] * this.F.drag) * h; s[c] = clamp(s[c] + s[3 + c] * h, -m, m); } }
    const g = this.two; if (g) { const L = this.layers.at(-1), dead = L?.name?.startsWith('die'), off = dead || (L && L.out === null && (L.c.free || /^(hurt|rise|stagger)/.test(L.name))); let w = off ? 0 : lerp(this.def.grip.stand ?? 1, lerp(this.def.grip.walk ?? 1, this.def.grip.run ?? this.def.grip.walk ?? 1, this.run), this.moveW); if (L && !off) w = Math.max(w, L.c.free === false ? 1 : w); g.w += (w - g.w) * (1 - Math.exp(-(dead ? 16 : 9) * dt)); }
    super.update(dt, st); unload(this, dt); if (this.aloft > .5) for (let i = this.events.length; i--;) if (this.events[i] === 'stepL' || this.events[i] === 'stepR') this.events.splice(i, 1);
  }
  kick(dx, dz, s) { super.kick(dx, dz, s); const k = this.F.hit[1] / 20, S = this.sp1; S[5][3] += (Math.random() - .2) * s * 3 * k; S[5][5] += (Math.random() - .5) * s * 5 * k; S[4][5] += (Math.random() - .5) * s * 3 * k; }

  /** Springs, what a clip lays over the recording, what an attack that goes on does to a body. */
  give(st, dt) {
    if (this.def.level && this.V?.on && this.chestI !== undefined) {                                   // how the arms are carried is said of someone who stands upright: a bent back does not swing them out behind it
      const q = this.chestI * 4, w = this.wq, p = Math.asin(clamp(-2 * (w[q + 1] * w[q + 2] - w[q + 3] * w[q]), -1, 1)); this.bent = (this.bent ?? p) + (p - (this.bent ?? p)) * (1 - Math.exp(-10 * dt)); const a = this.bent * this.def.level, cs = Math.cos(a), sn = Math.sin(a), C = this.cur;
      for (const n of ['aL', 'fL', 'hL', 'aR', 'fR', 'hR']) if (this.cw[this.ci[n]] > .01) { const i = this.ci[n] * 3, y = C[i + 1], z = C[i + 2]; C[i + 1] = y * cs + z * sn; C[i + 2] = z * cs - y * sn; }
    }
    const P = this.plus, ci = this.ci, S = this.sp1, put = (c, x, y, z) => { const i = ci[c] * 3; P[i] += x; P[i + 1] += y; P[i + 2] += z; }; PARTS.forEach((c, i) => { const s = S[i], q = i && this.F.shiver ? this.F.shiver * Math.sin(this.t * 47 + i * 2) * Math.min(1, Math.hypot(s[3], s[4], s[5]) / 60) : 0; put(c, s[0] + q, s[1], s[2] + q); });
    const L0 = this.layers.at(-1), still = (1 - this.moveW) * (1 - (L0 ? L0.w * (L0.out !== null ? .3 : .85) : 0)) * (this.F.idle || 0); if (still > .05) {          // nobody stands like a picture of themselves: the weight goes from foot to foot, the head after what it hears
      const t = this.t * (this.def.moves.rest ?? 1), e = this.seed, a = wob(t * .62 + e) * still, b = wob(t * .47 + e + 11) * still, c = wob(t * .9 + e + 23) * still; put('root', a * .0032, -Math.abs(a) * .0012, b * .0012); put('hips', b * .25, a * .35, a * .5); put('spine', b * .4, -a * .2, -a * .55); put('chest', c * .5, b * .7, -a * .5); put('neck', -c * .3, c * .7, a * .4); put('head', b * .5, c * 1.6 + b, a * .5); }
    for (const L of this.layers) {
      const C = L.c, w0 = L.w * (L.out !== null ? clamp(L.out / (L.ow || .2)) : 1), w = w0 * w0 * (3 - 2 * w0); if (w < .01) continue; const t = Math.min(L.t, C.dur);
      if (C.more) { const M = C.more; let j = 0; while (j < M.length && M[j][0] <= t) j++; const a = M[j - 1], b = M[j], u = !b ? 1 : !a ? t / b[0] : (t - a[0]) / (b[0] - a[0]), e = u * u * (3 - 2 * u), A = a?.[1], Z = b ? b[1] : A; for (const c of PARTS) { const x = A?.[c], y = Z?.[c]; if (x || y) put(c, ...[0, 1, 2].map((k) => lerp(x?.[k] || 0, y?.[k] || 0, e) * w)); } }
      if (C.toil && L.t > C.toil.from) { const T = C.toil, k = w * clamp((L.t - T.from) / .2) * clamp((C.dur - L.t) / .25), s = Math.sin(L.t * T.hz), q = wob(L.t * 11 + this.seed); put('chest', T.a * .5 * q, T.a * s, 0); put('spine', T.a * .35 * q, T.a * .4 * s, 0); put('head', T.a * .8 * wob(L.t * 14), -T.a * .7 * s, T.a * .5 * q); put('hips', 0, T.a * .3 * s, 0); if (T.push) { put('hips', T.push * .4, 0, 0); put('chest', T.push * .6, 0, 0); } }
    }
  }

  /** The feet of who drifts do not walk. */
  foot(s, g, out) { super.foot(s, g, out); if (this.def.drift) { out[0] = out[1] = out[2] = 0; out[3] = 34 * this.aloft; } return out; }
  solve(dt, st, g) {
    const D = this.def.drift; if (D && this.V?.on) {                    // it hangs, it sinks a little with each breath, and what it hangs by lags behind where it goes
      const L = this.layers.at(-1), dead = L?.name?.startsWith('die') || L?.name === 'rise', want = dead ? 0 : L && L.out === null && L.c.full ? .35 : 1; this.aloft += (want - this.aloft) * (1 - Math.exp(-(dead ? 9 : 5) * dt)); const w = this.aloft, c = this.cur, i = this.ci, cw = this.cw, v = clamp(Math.hypot(st.vx || 0, st.vz || 0) / 3.2), t = this.t, B = Math.sin(t * (D.hz || 1.5)) * (D.bob ?? .03), sw = Math.sin(t * (D.hz || 1.5) * .5) * (D.sway ?? .02);
      if (w > .01) { const set = (n, x, y, z) => { const k = i[n] * 3, o = cw[i[n]], q = o + (1 - o) * w; for (let e = 0; e < 3; e++) c[k + e] = lerp(c[k + e] * o, [x, y, z][e], w) / Math.max(q, 1e-3); cw[i[n]] = q; }; set('root', sw, D.up + B, 0); set('hips', 3 + (D.lean ?? 15) * v, 0, sw * 60); const back = D.back ?? .35, f = 1.2 * Math.sin(t * 1.3), e = 1.2 * Math.sin(t * 1.1 + 2); set('kL', -.03, D.up * 1.15 + B * .4 + .03, -(.06 + back * v) + .02 * f); set('kR', -.04, D.up * .95 + B * .4 + .09 * (1 - v) + .02, -(.16 + back * 1.25 * v) + .02 * e); }
    } super.solve(dt, st, g);
  }

  /** Long arms stop at the floor: first the elbow gives, then the shoulder. */
  wring(s) { this.paw(s); super.wring(s); }
  sinew(s) { this.paw(s); super.sinew(s); }
  /** A claw may hang however it likes, but it does not break either. */
  wrist(s, first, dt) { if (this.fists[s] === 'free') { if (first) this.ease(s, 1.0, .5); } else super.wrist(s, first, dt); }
  paw(s) {
    const { id, wp, wq, lq, par, G3, sz } = this, h = id['hand' + s]; if (h !== undefined && this.fell < .1) { const W = s === 'R' && this.shy && this.steel; if (W) qRot(Q, 0, wq, h * 4, ...W.at); let need = W ? .045 * sz - wp[h * 3 + 1] - Math.min(Q[1], -.03 * sz) : .01 * sz - wp[h * 3 + 1] - Math.max(this.depth('hand' + s), -.55 * sz); for (const n of ['fore', 'arm']) { const i = id[n + s]; if (!(need > .004) || i === undefined) break; const x = wp[h * 3] - wp[i * 3], y = wp[h * 3 + 1] - wp[i * 3 + 1], z = wp[h * 3 + 2] - wp[i * 3 + 2], l = Math.hypot(x, y, z), m0 = Math.hypot(x, z), a0 = Math.asin(clamp(y / l, -1, 1)), a = clamp(Math.asin(clamp((y + need) / l, -.97, .97)) - a0, 0, 1.3) / 2, k = Math.sin(a), y0 = wp[h * 3 + 1], lean = clamp(1 - m0 / l / .5); if (lean > 0) qRot(Q, 0, wq, id.chest * 4, s === 'L' ? .4 : -.4, 1, 1); const X = x / l + (lean ? Q[0] * lean * .4 : 0), Z = z / l + (lean ? Q[2] * lean * .4 : 0), m = Math.hypot(X, Z) || 1e-6; Q[4] = -Z / m * k; Q[5] = 0; Q[6] = X / m * k;          /* an arm that hangs straight down gives forwards */ Q[7] = Math.cos(a); for (let c = 0; c < 4; c++) Q[8 + c] = wq[i * 4 + c]; qMul(wq, i * 4, Q, 4, Q, 8); qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i); need -= wp[h * 3 + 1] - y0; } }
  }

  /** What the hand holds stays out of the floor, and out of whoever holds it: the fist turns by just as much as it must. */
  clearFace(h, dt) {
    const W = this.steel, { wp, wq, lq, par, id, sz } = this, b = id.handR, L = this.layers.at(-1); if (!W || (L?.name?.startsWith('die') && this.fell > .22) || b === undefined) return; this.paw('R'); const p = b * 3, q = b * 4; let bent = false; const A = h.a ||= [0, 0, 0], turn = (x, y, z, a) => { const l = Math.hypot(x, y, z); if (l < 1e-6 || Math.abs(a) < 1e-4) return; const s = Math.sin(a / 2) / l; Q[4] = x * s; Q[5] = y * s; Q[6] = z * s; Q[7] = Math.cos(a / 2); for (let c = 0; c < 4; c++) Q[8 + c] = wq[q + c]; qMul(wq, q, Q, 4, Q, 8); bent = true; };
    const aim = () => { qRot(V, 0, wq, q, W.u[0], W.u[1], W.u[2]); qRot(V, 3, wq, q, W.at[0], W.at[1], W.at[2]); for (let c = 0; c < 3; c++) V[3 + c] += wp[p + c]; };
    for (let k = 0; k < 3; k++) {                                       // the trunk is two short pillars and a ball
      aim(); let worst = 0, X = null, n = 0, deep = false; const S = this.G3; for (const [m, e, r] of this.pillars ||= [['hips', 'spine', .8], ['spine', 'neck', .85], ['head', 'head', .9]].map(([m, e, k]) => { const P = (m === 'spine' ? S.chest : S[m])?.p || [], xs = [], zs = []; for (let i = 0; i < P.length; i += 3) { xs.push(Math.abs(P[i])); zs.push(Math.abs(P[i + 2])); } const mid = (L) => L.sort((a, b) => a - b)[Math.floor(L.length * .5)] || .1; return [m, e, clamp(Math.min(mid(xs), mid(zs)) * k, .09 * sz, .21 * sz)]; })) {
        if (id[m] === undefined || id[e] === undefined) continue; const a = id[m] * 3, z = id[e] * 3, up = m === 'head' ? .10 * sz : 0; for (const [s0, s1, sg] of [[.20 * sz, W.len, 1], [.20 * sz, W.back, -1]]) for (let i = 0; i < 9; i++) { const s = s0 + (s1 - s0) * i / 8; if (s1 <= s0) break; const x = V[3] + V[0] * s * sg, y = V[4] + V[1] * s * sg, zz = V[5] + V[2] * s * sg, dx = wp[z] - wp[a], dy = wp[z + 1] - wp[a + 1], dz = wp[z + 2] - wp[a + 2], l2 = dx * dx + dy * dy + dz * dz, t = l2 > 1e-6 ? clamp(((x - wp[a]) * dx + (y - wp[a + 1]) * dy + (zz - wp[a + 2]) * dz) / l2) : 0, ex = x - wp[a] - dx * t, ey = (y - wp[a + 1] - dy * t - up) * (up ? 1 : .4), ez = zz - wp[a + 2] - dz * t, d = Math.hypot(ex, ey, ez), over = (r - d) / s; if (over > worst) { worst = over; X = [ex, ey, ez]; n = sg; deep = d < r * .45; } }
      }
      if (!X) break; if (deep && X[0] * A[0] + X[1] * A[1] + X[2] * A[2] < 0) X = X.map((v) => -v); h.a = X; const l = Math.hypot(...X) || 1, x = X[0] / l * n, y = X[1] / l * n, z = X[2] / l * n; turn(V[1] * z - V[2] * y, V[2] * x - V[0] * z, V[0] * y - V[1] * x, Math.min(1.1, Math.atan(worst) * 1.05));
    } if (!bent) { A[0] *= .8; A[1] *= .8; A[2] *= .8; }
    aim(); const low = .025 * sz, tip = V[4] + V[1] * W.len, end = V[4] - V[1] * W.back, up = (len, sg) => { const v = clamp((low - V[4]) / len, -.98, .98) * sg, now = Math.asin(clamp(V[1], -1, 1)), a = Math.asin(v) - now; turn(-V[2], 0, V[0], a); }; if (tip < low && tip <= end) up(W.len, 1); else if (end < low) up(W.back, -1);
    if (bent) { qInvMul(lq, q, wq, par[b] * 4, wq, q); this.follow(b); if (this.fists) this.wrist('R', false); }
  }

  /** How far the skin of a bone hangs under its joint, as it is turned now. */
  depth(n) { const s = this.G3[n], q = this.id[n] * 4, w = this.wq; if (!s) return 0; const x = w[q], y = w[q + 1], z = w[q + 2], r = w[q + 3], a = 2 * (x * y + r * z), b = 1 - 2 * (x * x + z * z), c = 2 * (y * z - r * x); let m = 0; for (let i = 0; i < s.p.length; i += 3) { const v = a * s.p[i] + b * s.p[i + 1] + c * s.p[i + 2]; if (v < m) m = v; } return m; }

  /** The dead have no strength: everything sinks until something holds it, and lies on the floor as thick as it is. */
  limp(k, dt, g = 0) {
    const { wp, wq, lq, id, par, sz, G3 } = this; if (!(k > 0) && !g) { this.sink = 0; this.under = null; this.laid = null; this.eased = null; this.thick = null; this.askew = this.side = null; return; }
    const w = k * k * (3 - 2 * k), laid = this.laid ||= {}, hip = id.hips * 3 + 1, was = this.sink || 0, all = (d) => { if (d) for (let i = 0; i < this.n; i++) wp[i * 3 + 1] += d; }, soft = 1 - Math.exp(-14 * (dt || .016)), T = this.thick ||= {}, thick = (n, most) => { const v = Math.min(Math.max(-this.depth(n) * .92, this.under?.[n] || 0), most * sz); return (T[n] = T[n] === undefined ? v : T[n] + (v - T[n]) * soft); }; all(was);
    let lw = 9; for (const n of ['hips', 'chest', 'head', 'shinL', 'shinR', 'footL', 'footR', 'bhead']) if (id[n] !== undefined) lw = Math.min(lw, wp[id[n] * 3 + 1] + this.depth(n) + .012 * sz); const want = lerp(-lw * Math.max(Math.min(1, k * 4), g), Math.max(thick('hips', .42), T.under || 0, Math.min(.2 * sz, (G3.thighL?.r || 0) * 1.05)) - wp[hip], w * w), d = want * (dt > 0 ? 1 - Math.exp(-26 * dt) : 1); all(d); this.sink = was + d; if (!(w > .02) && id.bhead === undefined) return;
    /** Turn bone b until the point v of it (in its own frame) is r over the floor. only: 1 never presses it down. aside: turn it so far round first. */
    const lay = (n, vx, vy, vz, r, f, only, aside = 0, still = false, fresh = false) => {
      const i = id[n]; if (i === undefined || !(f > .01)) return; qRot(Q, 0, wq, i * 4, vx, vy, vz); const l = Math.hypot(Q[0], Q[1], Q[2]); if (l < 1e-3) return; const x = Q[0] / l, y = Q[1] / l, z = Q[2] / l, h0 = wp[i * 3 + 1], L = fresh ? null : laid[n]; let v = clamp((r - h0) / l, -.985, .985), X = x, Y = y, Z = z;
      if (aside || (only ? y < v : Math.abs(y - v) > .004)) { let hx = x, hz = z, h = Math.hypot(x, z); if (aside) { const c = Math.cos(aside), s = Math.sin(aside), o = hx; hx = o * c + hz * s; hz = hz * c - o * s; } if (h < .35) { const p = par[i]; hx += L ? L[0] : (wp[i * 3] - wp[p * 3]) * .8 / l; hz += L ? L[2] : (wp[i * 3 + 2] - wp[p * 3 + 2]) * .8 / l; h = Math.hypot(hx, hz); } if (h > 1e-3) { if (only && y >= v) v = y; const m = Math.sqrt(1 - v * v) / h, c = Math.min(1, f); X = lerp(x, hx * m, c); Y = lerp(y, v, c); Z = lerp(z, hz * m, c); const q = Math.hypot(X, Y, Z) || 1; X /= q; Y /= q; Z /= q; } }
      if (L) { const mx = lerp(16, still ? 0 : 1.4, Math.min(1, f) ** 1.5) * dt, a0 = Math.atan2(L[0], L[2]), da = Math.atan2(X * L[2] - Z * L[0], X * L[0] + Z * L[2]), a = a0 + clamp(da, -mx, mx), e0 = Math.asin(clamp(L[1], -1, 1)), e = e0 + clamp(Math.asin(clamp(Y, -1, 1)) - e0, -mx - 4 * dt, mx + 4 * dt), c = Math.cos(e); if (Math.hypot(L[0], L[2]) > .12 && Math.hypot(X, Z) > .12) { X = Math.sin(a) * c; Y = Math.sin(e); Z = Math.cos(a) * c; } }          // what lies has come to rest: it does not change its mind
      if (!fresh) laid[n] = [X, Y, Z];
      qArc(Q, 4, x, y, z, X, Y, Z); for (let c = 0; c < 4; c++) Q[8 + c] = wq[i * 4 + c]; qMul(wq, i * 4, Q, 4, Q, 8); qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i);
    };
    const rp = this.rp, to = (a, b, r, f, only) => { const j = id[b] * 3; if (id[b] !== undefined) lay(a, rp[j], rp[j + 1], rp[j + 2], r, f, only); }, lift = (n, f) => {          // the lowest point of something stiff comes up to the floor
      const s = G3[n], i = id[n]; if (!s || i === undefined) return; let m = 9, a = 0; for (let e = 0; e < s.p.length; e += 3) { qRot(Q, 0, wq, i * 4, s.p[e], s.p[e + 1], s.p[e + 2]); if (Q[1] < m) { m = Q[1]; a = e; } } if (wp[i * 3 + 1] + m < 0) lay(n, s.p[a], s.p[a + 1], s.p[a + 2], 0, f, 1, 0, false, true); };
    if (id.bhead !== undefined) { const up = (a, b, r) => { const j = id[b] * 3; lay(a, rp[j], rp[j + 1], rp[j + 2], r * sz, Math.max(g, w), 1, 0, false, true); }; for (const s of 'LR') { up('bthigh' + s, 'bshin' + s, .10); up('bshin' + s, 'bfoot' + s, .07); lift('bfoot' + s, Math.max(g, w)); } if (!(w > .02)) return; }          // the legs of the second man fold: nobody is held up by a dead one
    // nothing of the dead whips about on the floor: each part follows its place at the pace of flesh, and once it is there it stays
    const E = this.eased ||= { t: 0 }, top = this.layers.at(-1); if (w > .97 && (!top || top.t >= top.c.dur - .05)) { const c = id.chest * 4, y = wp[hip], o = E.c, d = o ? Math.abs(o[0] * wq[c] + o[1] * wq[c + 1] + o[2] * wq[c + 2] + o[3] * wq[c + 3]) : 0; E.c = [wq[c], wq[c + 1], wq[c + 2], wq[c + 3], y]; if (d > .99999 && Math.abs(o[4] - y) < .002) E.t += dt; } const slack = clamp(3 - E.t * 2), ease = (n, on) => {
      const i = id[n], q = i * 4, P = E[n], U = E[on]; if (i === undefined) return; let far = 0;
      if (P && dt > 0) { let d = P[0] * lq[q] + P[1] * lq[q + 1] + P[2] * lq[q + 2] + P[3] * lq[q + 3]; const sg = d < 0 ? -1 : 1, a = far = Math.acos(Math.min(1, Math.abs(d))), b = P[4] ? 0 : lerp(26, n === 'head' ? 7 : 16, Math.min(1, w * 1.4)) * slack * dt / 2; if (a > b) { const sn = Math.sin(a) || 1, k0 = Math.sin(a - b) / sn, k1 = Math.sin(b) / sn * sg; for (let c = 0; c < 4; c++) lq[q + c] = P[c] * k0 + lq[q + c] * k1; qMul(wq, q, wq, par[i] * 4, lq, q); this.follow(i); } }
      E[n] = [lq[q], lq[q + 1], lq[q + 2], lq[q + 3], P?.[4] || (E.t > .2 && far < .03 && (!U || U[4]))];
    };
    to(id.spine !== undefined ? 'spine' : 'hips', 'chest', Math.max(thick('chest', this.def.flat ?? .40), (T.under || 0) * .98), w); to('chest', 'neck', Math.max(.05 * sz, (T.chest || 0) * .6), w * .6, 1); to('neck', 'head', thick('head', G3.head?.wide > .36 * sz ? .5 : .22), w); ease('neck'); for (let k = 0; k < 3; k++) lift('head', w); ease('head', 'neck');
    if (id.bhead !== undefined) { to('bneck', 'bhead', thick('bhead', .26), w * .8); ease('bneck'); for (let k = 0; k < 3; k++) lift('bhead', w); ease('bhead', 'bneck'); }          // two men, one back: he behind is as dead as the other
    qRot(V, 0, wq, id.hips * 4, 0, 0, 1); const face = -V[1];          // who lies on the face has the instep on the floor, who lies on the back the heel
    for (const o of id.bhead === undefined ? [''] : ['', 'b']) for (const s of 'LR') { const fc = o ? -face : face, kn = wp[id[o + 'shin' + s] * 3 + 1], R = (n) => Math.max(.03 * sz, G3[n]?.r || 0) * .9; to(o + 'thigh' + s, o + 'shin' + s, kn > .34 * sz ? .30 * sz : R(o + 'thigh' + s), w); ease(o + 'thigh' + s); to(o + 'shin' + s, o + 'foot' + s, Math.max(.05 * sz, R(o + 'shin' + s)), w); ease(o + 'shin' + s, o + 'thigh' + s); const ft = G3[o + 'foot' + s]; if (ft && fc > .15) { let t = 0; for (let e = 0; e < ft.p.length; e += 3) if (ft.p[e + 2] > ft.p[t + 2]) t = e; lay(o + 'foot' + s, ft.p[t], ft.p[t + 1], ft.p[t + 2], .025 * sz, w * clamp(fc * 1.6)); } for (let k = 0; k < 3; k++) lift(o + 'foot' + s, w); ease(o + 'foot' + s, o + 'shin' + s); to(o + 'arm' + s, o + 'fore' + s, R(o + 'arm' + s), w * .9); ease(o + 'arm' + s); const W = G3[o + 'hand' + s]?.steel, U = W && (this.side ||= this.rest(W, id[o + 'hand' + s])); to(o + 'fore' + s, o + 'hand' + s, Math.max(.035 * sz, R(o + 'fore' + s) * .8, U ? Math.min(.55 * sz, U.fist) : 0), w); if (G3[o + 'fore' + s]?.wide > .42 * sz) for (let k = 0; k < 3; k++) lift(o + 'fore' + s, w); ease(o + 'fore' + s, o + 'arm' + s); if (!W) { for (let k = 0; k < 4; k++) lift(o + 'hand' + s, w); ease(o + 'hand' + s, o + 'fore' + s); } else this.drop(o + 'hand' + s, W, lay, w, dt); }
    if (this.def.flat) (this.under ||= {}).chest = -this.depth('chest') * .92;          // the fat and the armoured: what points down after they have been laid down holds them up, not what pointed down while they fell
    if (id.bch1 !== undefined) { const f = Math.min(1, w * 9); to('bch1', 'bch2', .03 * sz, f, w < .5); to('bch2', 'bch3', .08 * sz, f, w < .5); lay('bch3', 0, -.22, 0, .09 * sz, f, w < .5); const u = Math.min(wp[hip] - wp[id.chest * 3 + 1] - this.depth('chest') - .05 * sz, .60 * sz); T.under = lerp(T.under ?? u, u, soft); }          // the ball on its chain; and one breastplate about two men is thicker than either of them
  }
  /** Of the sides it can lie on, the one that is nearest to being down already. */
  rest(W, i) { let best = -9, B = W.ups[0]; for (const o of W.ups) { qRot(Q, 0, this.wq, i * 4, ...o.d); if (Q[1] > best) { best = Q[1]; B = o; } } return B; }
  /** What the dead still hold lies flat on the floor, beside them and not through them. */
  drop(n, W, lay, w, dt) {
    const { wp, wq, lq, id, par, sz } = this, i = id[n], h = i * 3; qRot(V, 0, wq, i * 4, ...W.u); let x = V[0], z = V[2]; const l = Math.hypot(x, z); if (l > .2) { x /= l; z /= l; const A = this.askew ||= { a: 0, to: 0 };
      if (w > .25 && !(A.done > .3)) { if (w > .97) A.done = (A.done || 0) + dt; let best = 1e9, to = A.to; for (let k = -8; k <= 8; k++) { const a = k * .26, c = Math.cos(a), s = Math.sin(a), X = x * c + z * s, Z = z * c - x * s; let cost = Math.abs(a) * .05 + Math.abs(a - A.to) * .06; for (const [b, r] of [['hips', .20], ['spine', .20], ['chest', .22], ['head', .15], ['shinL', .10], ['shinR', .10], ['footL', .07], ['footR', .07]]) { const px = wp[id[b] * 3] - wp[h], pz = wp[id[b] * 3 + 2] - wp[h + 2], t = clamp(px * X + pz * Z, -W.back, W.len), d = Math.hypot(px - X * t, pz - Z * t); if (Math.abs(t) > .1) cost += Math.max(0, r * sz - d) / sz * 4; } if (cost < best) { best = cost; to = a; } } A.to = to; } A.a += clamp(A.to - A.a, -5 * dt, 5 * dt); }
    const t = W.len, U = this.side; lay(n, W.at[0] + W.u[0] * t, W.at[1] + W.u[1] * t, W.at[2] + W.u[2] * t, Math.min(.3 * sz, U.tip) + .012 * sz, w, 0, (this.askew?.a || 0) * Math.min(1, w * 1.3), w > .97);
    if (w > .1) { qRot(V, 0, wq, i * 4, ...W.u); qRot(V, 3, wq, i * 4, ...U.d); const m = 1 - V[1] * V[1]; if (m > .04) { const X = -V[1] * V[0] / Math.sqrt(m), Y = m / Math.sqrt(m), Z = -V[1] * V[2] / Math.sqrt(m), c = V[3] * X + V[4] * Y + V[5] * Z, s = (V[4] * Z - V[5] * Y) * V[0] + (V[5] * X - V[3] * Z) * V[1] + (V[3] * Y - V[4] * X) * V[2], a = Math.atan2(s, c) * Math.min(1, w), k = Math.sin(a / 2); Q[4] = V[0] * k; Q[5] = V[1] * k; Q[6] = V[2] * k; Q[7] = Math.cos(a / 2); for (let e = 0; e < 4; e++) Q[8 + e] = wq[i * 4 + e]; qMul(wq, i * 4, Q, 4, Q, 8); qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i); } }          // the flat of the blade down
  }
}
