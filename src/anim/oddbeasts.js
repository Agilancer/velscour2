// The rigs of pets that do not go on four legs: the raven, the wyvern, the hydra, the slime and the iron turret. The machinery they share is in beast.js.
// Wings: a bird's wing folds in three (upper arm, forearm, hand) and its feathers fan from it in six bundles; a wyvern's has three fingers with skin between them.
// Both are told where to point, in the body's own frame (out, up, ahead), so the pose the model was made in does not matter.
import { Beast, Walker, unit3, mix4 } from './beast.js';
import { qMul, qInvMul, qEuler, qRot, qBasis, clamp, lerp, sstep, wob, TAU, DEG } from '../core/math.js';

const S = Math.sin, C = Math.cos, V = new Float64Array(96), frac = (x) => x - Math.floor(x), hill = (a, b, x) => { const t = (x - a) / (b - a); return t <= 0 || t >= 1 ? 0 : S(Math.PI * t); }, K = (keys, o = {}) => ({ keys, ...o }), SIDES = [['L', 1], ['R', -1]], wrap = (a) => Math.atan2(S(a), C(a));

/** What flies: how it holds its body against the wind, how hard it beats, when it lets itself glide. */
class Flyer extends Beast {
  constructor(inst, def, model, more) { super(inst, def, model, { root: 2, fold: 1, beat: 1, pit: 1, legs: 1, spread: 1, sweep: 1, lift: 1, ...more }); this.low = this.ch.map(() => false); this.wing = 0; this.beatA = 1; this.pitch = def.hover; this.bank = 0; this.gl = 0; this.air = 1; this.fl = [0, 0, 0, 0]; }
  reset() { this.wing = 0; this.pitch = this.def.hover; this.bank = 0; this.gl = 0; this.fl.fill(0); }
  fly(dt, st) {
    const D = this.def, h = Math.min(dt, .05), k = (a) => 1 - Math.exp(-a * h), top = D.speed || 5.6, sp = clamp(this.sp / top, 0, 1.2), y = (st.y || 0) / (st.scale || 1); this.go = sp; this.moveW = sp; this.run = sp;
    this.air = D.perch ? sstep(.04, .5, y) : 1; const want = lerp(D.hover, D.level, sstep(.15, .85, sp)) + clamp(-this.acc[3] * 5, -10, 12); this.pitch += ((this.air > .5 ? want : lerp(D.sitting ?? D.hover, want, this.air)) - this.pitch) * k(6); this.bank += (clamp(-this.bend[0] * (6 + 5 * sp) + this.acc[2] * 1.5, -46, 46) - this.bank) * k(7);
    this.gl += ((wob(this.t * .45 + this.seed) > .15 && sp > .6 ? 1 : 0) - this.gl) * k(3.5);                                             // now and then it lets the wind carry it
    const push = clamp(1 - this.gl * .9, 0, 1) * lerp(1, .82, sp) + clamp(this.acc[3] * .2, 0, .4); this.beatA += (push - this.beatA) * k(6);
  }
  /** One wing's beat: 0 the top; the way down takes longer and is done with the whole wing open, the way up with a folded one. down: 1 at the top, -1 at the bottom, late by lag. */
  stroke(lag = 0) { const D = this.def.down ?? .56, p = frac(this.wing - lag); return p < D ? C(Math.PI * p / D) : -C(Math.PI * (p - D) / (1 - D)); }
  rise(lag = 0) { const D = this.def.down ?? .56, p = frac(this.wing - lag); return p > D ? S(Math.PI * (p - D) / (1 - D)) : 0; }
  /** The body's frame: out (to its left), up (its back), ahead. */
  frame() { const q = this.id.chest * 4; qMul(V, 80, this.wq, q, this.B0 ||= this.axes(), 0); qRot(V, 84, V, 80, 1, 0, 0); qRot(V, 87, V, 80, 0, 1, 0); qRot(V, 90, V, 80, 0, 0, 1); }
  axes() { const W = this.rw, a = this.id.hips * 3, b = this.id.neck * 3; let y = W[b + 1] - W[a + 1], z = W[b + 2] - W[a + 2]; const l = Math.hypot(y, z); y /= l; z /= l; const o = new Float64Array(4); qBasis(o, 0, 1, 0, 0, 0, z, -y, 0, y, z); this.rise0 = Math.atan2(y, z) / DEG; return o; }
  /** A bone pointed along (o, u, a) of the body's frame, its other side along (p, v, b). */
  point(i, o, u, a, p, v, b) { this.place(i); const d = V; this.aim(i, d[84] * o + d[87] * u + d[90] * a, d[85] * o + d[88] * u + d[91] * a, d[86] * o + d[89] * u + d[92] * a, d[84] * p + d[87] * v + d[90] * b, d[85] * p + d[88] * v + d[91] * b, d[86] * p + d[89] * v + d[92] * b); this.calm(i, this.dt * 60 * 52, true); }
  rest3(i) { const nm = this.names[i]; this.eul(i); this.place(i); const s = this.sprOf[i]; if (s >= 0) this.dangle(this.spr[s], this.dt); this.turn(i); }
}

// ------------------------------------------------------------------------------------------------ the raven
const FANS = ['tert', 'secA', 'secB', 'priA', 'priB', 'priC'], OPEN = [-4, 2, 7, 26, 52, 84], HOLD = [0, 1, 1, 2, 2, 2];
export class Raven extends Flyer {
  constructor(inst, def, model) { super(inst, def, model); const I = this.id; this.w = SIDES.map(([s, g]) => ({ s, g, b: ['wing1', 'wing2', 'wing3'].map((n) => I[n + s]), f: FANS.map((n) => I[n + s]), c: this.ci['wing1' + s] * 3 })); this.body = this.names.map((_, i) => i).filter((i) => !/^(wing|tert|sec|pri)/.test(this.names[i])); }
  update(dt, st) {
    this.dt = dt; const D = this.def, cur = this.cur; this.sense(dt, st); this.fly(dt, st); const add = (c, x, y, z) => this.add(c, x, y, z), A = this.air, t = this.t, sp = this.go, still = st.still ? 0 : 1; this.wing = frac(this.wing + dt * lerp(4.4, 3.5, sp) * (.75 + .35 * this.beatA));
    const beat = this.beatA * A, s0 = this.stroke(.02), fold0 = 1 - A; add('fold', fold0); add('beat', beat); add('spread', lerp(lerp(1, .1, sp), 0, 1 - A)); add('legs', A * lerp(.55, 1, sp));
    const bob = (cur[this.ci.beat * 3]) * lerp(.055, .03, sp); add('root', 0, -s0 * bob - (1 - A) * D.ground, 0); add('hips', this.pitch + s0 * 3 * beat, 0, this.bank * A);
    // on its perch it looks about in starts, as birds do; in the air the head stays level
    const tick = Math.floor(t * 1.1 + this.seed), qx = S(tick * 12.9) * 34, qy = S(tick * 7.7) * 16, qz = S(tick * 4.1) * 18; this.hd ||= [0, 0, 0]; const k = 1 - Math.exp(-22 * dt); for (const [c, v] of [[0, qy], [1, Math.abs(this.look) > 3 ? this.look : qx], [2, qz]]) this.hd[c] += (v * (1 - A) * still - this.hd[c]) * k;
    add('neck', -(this.pitch - D.sitting) * .55 * A + this.hd[0] * .5, this.hd[1] * .4 + this.look * .3 * A, -this.bank * .4 * A); add('head', -(this.pitch - D.sitting) * .5 * A + this.hd[0] * .5 - s0 * 2 * beat, this.hd[1] * .6 + this.look * .3 * A, this.hd[2] - this.bank * .4 * A); add('chest', S(t * 2.4) * 1.2 * (1 - A)); add('tail1', -10 * A * (1 - sp) + s0 * 5 * beat + (1 - A) * 8, clamp(this.bend[0] * 9, -24, 24) * A, this.bank * .3 * A);
    this.fidget(dt, sp > .1 ? 1 : A, st); this.act(dt, 0); const kk = this.k; add('hips', kk[0] * .5, 0, -kk[1] * .7); add('neck', kk[0] * .5); add('head', kk[0] * .5, 0, -kk[1] * .5);
    this.solve(dt, st);
  }
  solve(dt, st) {
    const { cur, ci, tp, id } = this, g = (c, k = 0) => cur[ci[c] * 3 + k], r = ci.root * 3, h = id.hips * 3; tp[h] = cur[r]; tp[h + 1] = cur[r + 1]; tp[h + 2] = cur[r + 2]; const legs = clamp(g('legs'), -1, 1.2), spr = g('spread'), fold = clamp(g('fold')), beat = g('beat');
    for (const i of this.body) { const n = this.names[i], L = n.slice(0, -1), s = n.at(-1) === 'L' ? 1 : -1; if (L === 'thigh') { const up = -this.rootPitch(); this.eul(i, lerp(up, 34, clamp(legs)) - (legs < 0 ? -legs * 74 : 0), 0, (1 - Math.abs(legs)) * 2 * s); } else if (L === 'shin') this.eul(i, lerp(0, 30, clamp(legs)) + (legs < 0 ? legs * -8 : 0)); else if (L === 'foot') this.eul(i, lerp(0, 42, clamp(legs)) + (legs < 0 ? legs * 46 : 0)); else if (L === 'fan') this.eul(i, 0, (lerp(20, -16, clamp(spr))) * s * -1 * -1, 0); else this.eul(i); this.fk(i); this.calm(i, dt * 60 * 40, true); const q = this.sprOf[i]; if (q >= 0) { this.dangle(this.spr[q], dt); this.turn(i); } }
    this.frame(); for (const w of this.w) this.sail(w, fold, beat, g('sweep') + g('wing1' + w.s, 1) * w.g, g('lift') + g('wing1' + w.s, 0)); this.show(st);
  }
  rootPitch() { return this.cur[this.ci.hips * 3]; }
  /** One wing. All angles in the plane of the wing: 0 straight out, + ahead, - back; el: how far that plane is raised. */
  sail(w, fold, beat, sweep, lift) {
    const g = w.g, F = fold, up = this.rise(.03) * beat * (1 - F), e = clamp(F + up * .52), E = e * e * (3 - 2 * e), s1 = this.stroke(0), s2 = this.stroke(.05), s3 = this.stroke(.11), amp = 38 * beat * (1 - F), mid = 6 * (1 - F) + lift, fwd = -s1 * 9 * beat;
    const el = [mid + s1 * amp + up * 6, mid + s2 * amp * 1.05 - up * 10, mid + s3 * amp * 1.12 - up * 26].map((x) => lerp(x, -58, F)), an = [lerp(-16, -98, E), lerp(20, 72, E), lerp(-8, -92, E)].map((x, i) => x + (sweep + fwd) * (1 - F) * (i === 1 ? .7 : 1));
    for (let i = 0; i < 3; i++) { const a = an[i] * DEG, b = el[i] * DEG, ca = C(a), sa = S(a); this.point(w.b[i], ca * C(b) * g, ca * S(b), sa, sa * C(b) * g, sa * S(b), -ca); }
    const vel = -S(TAU * clamp(frac(this.wing - .08) / .56, 0, 1) * .5) * beat * (1 - F);                                             // the vanes bend up against the air on the way down
    for (let j = 0; j < 6; j++) { const seg = HOLD[j], b = el[seg] * DEG, turn = seg === 2 ? an[2] + 8 : seg === 1 ? an[1] - 20 : 0, o = lerp(OPEN[j] + clamp(turn, -60, 40) * (seg === 2 ? .8 : .35), [-8, -6, -4, -2, 0, 2][j], E), a = (o - 90) * DEG, ca = C(a), sa = S(a), k = -vel * (j > 2 ? .20 : .10); this.point(w.f[j], (ca * C(b) - S(b) * k) * g, ca * S(b) + C(b) * k, sa, -S(b) * g, C(b), 0); }
  }
}
const caw = K([[0, {}], [.10, { neck: [-16, 0, 0], head: [-14, 0, 0], jaw: [4, 0, 0], fold: .98 }], [.20, { neck: [14, 0, 0], head: [-8, 0, 0], jaw: [26, 0, 0], hips: [8, 0, 0], tail1: [-8, 0, 0], fold: .84 }, 'o'], [.38, { neck: [10, 0, 0], head: [-6, 0, 0], jaw: [22, 0, 0], hips: [7, 0, 0], fold: .86 }], [.46, { neck: [-8, 0, 0], jaw: [3, 0, 0] }], [.56, { neck: [14, 0, 0], head: [-8, 0, 0], jaw: [26, 0, 0], hips: [8, 0, 0], fold: .84 }, 'o'], [.76, { neck: [10, 0, 0], jaw: [18, 0, 0], hips: [6, 0, 0], fold: .88 }], [1.05, { fold: 1 }]], { idle: true });
const ravenClips = {
  caw: { ...caw, keys: caw.keys.map(([t, p, e]) => [t, { ...p, fold: p.fold ?? 1 }, e]) },
  preen: K([[0, { fold: 1 }], [.35, { fold: .8, neck: [18, 34, 0], head: [30, 42, 20], wing1L: [16, 0, 0] }], [.55, { fold: .78, neck: [20, 36, 0], head: [38, 46, 14], jaw: [10, 0, 0], wing1L: [16, 0, 0] }], [.7, { fold: .8, neck: [18, 34, 0], head: [28, 42, 22], wing1L: [16, 0, 0] }], [.85, { fold: .78, neck: [22, 36, 0], head: [38, 46, 14], jaw: [10, 0, 0], wing1L: [16, 0, 0] }], [1.05, { fold: .8, neck: [16, 32, 0], head: [28, 40, 22], wing1L: [16, 0, 0] }], [1.5, { fold: 1 }]], { idle: true }),
  shrug: K([[0, { fold: 1 }], [.18, { fold: .55, lift: 26, hips: [-6, 0, 0], tail1: [-14, 0, 0], spread: .8 }, 'o'], [.30, { fold: .75, lift: 6, tail1: [6, 0, 0], spread: .3 }], [.42, { fold: .6, lift: 22, hips: [-4, 0, 0], tail1: [-10, 0, 0], spread: .7 }, 'o'], [.7, { fold: 1 }]], { idle: true }),
  peck: K([[0, { fold: 1 }], [.22, { fold: 1, hips: [30, 0, 0], neck: [30, 0, 0], head: [20, 0, 0], tail1: [10, 0, 0] }], [.28, { fold: 1, hips: [32, 0, 0], neck: [34, 0, 0], head: [30, 0, 0], jaw: [14, 0, 0] }, 'i'], [.38, { fold: 1, hips: [26, 0, 0], neck: [20, 0, 0], head: [10, 0, 0] }], [.46, { fold: 1, hips: [32, 0, 0], neck: [34, 0, 0], head: [30, 0, 0], jaw: [14, 0, 0] }, 'i'], [.8, { fold: 1 }]], { idle: true }),
  // it hangs on open wings, shuts them, falls on its prey with the talons first, strikes, and beats itself up again
  swing1: K([[0, { beat: 1, spread: .4, legs: 1 }], [.10, { root: [0, .16, -.12], hips: [-22, 0, 0], beat: .3, lift: 28, spread: 1, legs: .5, neck: [10, 0, 0], head: [10, 0, 0] }, 'o'], [.24, { root: [0, -.42, .42], hips: [44, 0, 0], fold: .62, beat: 0, lift: 14, spread: 0, legs: .6, neck: [-18, 0, 0], head: [-14, 0, 0] }, 'i'], [.33, { root: [0, -.72, .78], hips: [-26, 0, 0], fold: .05, beat: 0, lift: 40, spread: 1.1, legs: -1, neck: [16, 0, 0], head: [18, 0, 0], jaw: [22, 0, 0] }, 'l'], [.40, { root: [0, -.74, .82], hips: [-18, 0, 0], fold: .05, beat: 0, lift: -18, spread: 1.1, legs: -.9, neck: [20, 0, 0], head: [22, 0, 0], jaw: [18, 0, 0] }, 'o'], [.58, { root: [0, -.34, .40], hips: [-16, 0, 0], beat: 1.35, spread: .9, legs: 0, neck: [6, 0, 0] }], [.86, { beat: 1.1, spread: .4, legs: 1 }]], { ev: [[.34, 'hit']] }),
  swing2: K([[0, { beat: 1, spread: .3, legs: 1 }], [.12, { root: [-.10, .12, -.10], hips: [-8, 0, 30], beat: .4, lift: 20, spread: .6, legs: 1 }, 'o'], [.30, { root: [.06, -.58, .66], hips: [30, 0, -34], fold: .35, beat: 0, lift: 8, spread: .2, legs: .9, neck: [-12, 0, 0], head: [6, 0, 0], jaw: [24, 0, 0] }, 'i'], [.36, { root: [.10, -.60, .74], hips: [20, 0, -40], fold: .25, beat: 0, lift: 10, legs: .9, neck: [16, 0, 0], head: [22, 0, 0], jaw: [2, 0, 0] }, 'l'], [.56, { root: [.06, -.2, .34], hips: [-12, 0, -14], beat: 1.3, spread: .8, legs: .5 }], [.82, { beat: 1, spread: .3, legs: 1 }]], { ev: [[.34, 'hit']] }),
  cast: K([[0, { beat: 1, spread: .5, legs: .6 }], [.20, { root: [0, .08, -.08], hips: [-20, 0, 0], beat: .1, lift: 34, sweep: -14, spread: 1, legs: .3, neck: [-10, 0, 0], head: [-12, 0, 0], jaw: [6, 0, 0] }, 'o'], [.30, { root: [0, -.02, .10], hips: [10, 0, 0], beat: 0, lift: -26, sweep: 26, spread: 1, legs: .3, neck: [14, 0, 0], head: [-4, 0, 0], jaw: [30, 0, 0] }, 'i'], [.42, { root: [0, -.02, .06], hips: [6, 0, 0], beat: .1, lift: -20, sweep: 18, spread: 1, legs: .4, neck: [10, 0, 0], jaw: [24, 0, 0] }], [.66, { beat: 1, spread: .5, legs: .6 }]], { ev: [[.30, 'cast']] }),
  hurt: K([[0, { beat: 1, legs: .6, spread: .6 }], [.07, { root: [0, -.05, -.12], hips: [-26, 0, 10], fold: .35, beat: .2, lift: 30, legs: -.3, spread: 1, neck: [14, 0, 0], head: [16, 0, 14], jaw: [24, 0, 0] }, 'o'], [.24, { root: [0, -.10, -.04], hips: [-12, 0, -8], beat: 1.4, spread: .9, legs: .2, jaw: [8, 0, 0] }], [.46, { beat: 1, legs: .6, spread: .6 }]]),
  // shot out of the air: a wing gives, it turns over and drops
  die: K([[0, { beat: 1, legs: .6 }], [.12, { root: [0, .02, 0], hips: [-30, 0, 30], fold: .3, beat: 0, lift: 34, legs: -.4, neck: [-20, 0, 0], head: [-20, 0, 20], jaw: [28, 0, 0], spread: 1 }, 'o'], [.40, { root: [0, -.55, 0], hips: [20, 60, 120], fold: .45, beat: 0, lift: 40, legs: .2, neck: [10, 20, 0], head: [20, 0, 0], jaw: [12, 0, 0], spread: .4 }, 'l'], [.66, { root: [0, -1.30, 0], hips: [30, 150, 176], fold: .30, beat: 0, lift: 18, legs: .5, neck: [20, 30, 0], head: [30, 10, 0], spread: .6 }, 'i'], [.80, { root: [0, -1.33, 0], hips: [34, 156, 180], fold: .18, beat: 0, lift: 4, legs: .5, neck: [26, 30, 0], head: [36, 10, 0], spread: .7 }, 'o']], { hold: true, ev: [[.66, 'thud']] }),
  come: K([[0, { root: [0, .55, -.45], hips: [-20, 0, 0], beat: .2, lift: 40, spread: 1, legs: -.4 }], [.30, { root: [0, .12, -.10], hips: [-24, 0, 0], beat: 1.4, spread: 1, legs: 0 }], [.60, { beat: 1, spread: .6, legs: .6 }]], { fade: .02 }),
  leave: K([[0, { beat: 1 }], [.12, { root: [0, -.08, 0], beat: .3, lift: 36, hips: [-10, 0, 0], legs: .2, spread: .6 }], [.70, { root: [0, 1.0, .5], hips: [-14, 0, 0], beat: 1.5, spread: .2, legs: 1 }]], { hold: true }),
};

// ------------------------------------------------------------------------------------------------ the wyvern
const FING = [['fa1', 'fa2'], ['fb1', 'fb2', 'fb3'], ['fc1', 'fc2']];
export class Wyvern extends Flyer {
  constructor(inst, def, model) {
    super(inst, def, model, { throat: 1 }); const I = this.id; this.axes0 = this.axes(); this.w = SIDES.map(([s, g]) => ({ s, g, b: ['wing1', 'wing2', 'wing3'].map((n) => I[n + s]), f: FING.map((q) => q.map((n) => I[n + s])) })); this.body = this.names.map((_, i) => i).filter((i) => !/^(wing|f[abc]\d)/.test(this.names[i])); this.sv = new Float64Array(this.n * 3).fill(1);
  }
  update(dt, st) {
    this.dt = dt; const D = this.def, cur = this.cur; this.sense(dt, st); this.fly(dt, st); const add = (c, x, y, z) => this.add(c, x, y, z), t = this.t, sp = this.go; this.wing = frac(this.wing + dt * lerp(1.45, 1.25, sp) * (.8 + .3 * this.beatA) * Math.min(1.4, (st.scale || 1) ** -.5)); const beat = this.beatA, s0 = this.stroke(.03), s1 = this.stroke(.16), s2 = this.stroke(.30);
    add('beat', beat); add('legs', lerp(.12, .85, sp)); add('root', wob(t * .3 + this.seed) * .05, -s0 * .11 * beat, 0); add('hips', this.pitch + s0 * 4 * beat, 0, this.bank); add('spine', -s1 * 3 * beat); add('chest', -s0 * 3 * beat, 0, -this.bank * .2);
    const lv = -(this.pitch - D.sitting), l = this.look; add('neck', lv * .28 + s1 * 4 * beat, l * .22 + wob(t * .22 + this.seed) * 8 * (1 - sp), -this.bank * .15); add('neck2', lv * .28 + s2 * 3 * beat, l * .22 + wob(t * .22 + this.seed + 3) * 8 * (1 - sp), -this.bank * .2); add('neck3', lv * .24, l * .22, -this.bank * .2); add('head', lv * .22 - s1 * 3 * beat, l * .22, -this.bank * .2); add('jaw', 3 + Math.max(0, S(t * 1.3)) * 4);
    for (let i = 0; i < this.tails.length; i++) add('tail' + (i + 1), S(t * 2.0 - i * .62) * (2.2 + i * .5) + s1 * 2 * beat, S(t * 1.25 - i * .55) * (3 + i * .7) - clamp(this.bend[0] * 2.6, -9, 9));
    this.act(dt, 0); const kk = this.k; add('hips', kk[0] * .35, 0, -kk[1] * .4); add('neck', kk[0] * .5, 0, -kk[1] * .3); add('head', kk[0] * .7, 0, -kk[1] * .5); this.solve(dt, st);
  }
  solve(dt, st) {
    const { cur, ci, tp, id, sv } = this, g = (c, k = 0) => cur[ci[c] * 3 + k], r = ci.root * 3, h = id.hips * 3; tp[h] = cur[r]; tp[h + 1] = cur[r + 1]; tp[h + 2] = cur[r + 2]; const legs = clamp(g('legs'), -1, 1), th = g('throat'), pt = cur[ci.hips * 3] + cur[ci.spine * 3] + cur[ci.chest * 3];
    for (const i of this.body) {
      const n = this.names[i], L = n.slice(0, -1), s = n.at(-1) === 'L' ? 1 : -1, tl = /^tail(\d)/.exec(n);
      if (L === 'thigh') this.eul(i, legs >= 0 ? lerp(-g('hips') * .85 + 8, 30, legs) : lerp(-g('hips') * .85, -56, -legs), 0, 3 * s); else if (L === 'shin') this.eul(i, legs >= 0 ? lerp(-6, 26, legs) : legs * -14); else if (L === 'hock') this.eul(i, legs >= 0 ? lerp(14, 34, legs) : legs * -6); else if (L === 'foot') this.eul(i, legs >= 0 ? lerp(30, 58, legs) : legs * 34); else if (tl) this.lash(i, +tl[1], g('hips'), dt); else this.eul(i);
      if (!tl) { this.place(i); this.turn(i); }
    }
    for (const [n, k] of [['neck', .4], ['neck2', .7], ['neck3', .9]]) { const i = id[n] * 3, b = 1 + th * k * .34; sv[i] = b; sv[i + 2] = b; const j = this.names.findIndex((_, q) => this.par[q] === id[n]); sv[j * 3] /= 1; }
    // three.js hands a parent's stretch on to its children: each takes back what it was given
    const nk = ['neck', 'neck2', 'neck3', 'head'].map((n) => id[n] * 3); let was = 1; for (let i = 0; i < 4; i++) { const w = i < 3 ? 1 + th * [.13, .24, .30][i] : 1; sv[nk[i]] = sv[nk[i] + 2] = w / was; was = w; }
    this.frame(); const fold = clamp(g('fold')); for (const w of this.w) this.sail(w, fold, g('beat'), g('sweep') + g('wing1' + w.s, 1) * w.g, g('lift') + g('wing1' + w.s, 0)); this.show(st);
  }
  /** The tail was modelled wound about the feet: in the air it streams out behind, and the bones are told so. */
  lash(i, n, pitch, dt) {
    const c = this.ci['tail' + n] * 3, u = this.cur; this.tx = n === 1 ? 0 : this.tx; this.ty = n === 1 ? 0 : this.ty; this.tx += u[c] + u[this.ci.tail * 3] * .12; this.ty += u[c + 1] + u[this.ci.tail * 3 + 1] * .12; const dn = lerp(34, 10, clamp((pitch - 8) / 40)) * Math.max(0, 1 - n * .16) + (n > 5 ? -6 * (n - 5) : 0), a = (this.tx - dn) * DEG, b = this.ty * DEG; this.place(i); this.aim(i, -S(b) * C(a), S(a), -C(b) * C(a), ...(this.th0 ||= this.under())[n - 1]); const q = this.sprOf[i]; if (q >= 0) { this.dangle(this.spr[q], dt); this.turn(i); }
  }
  under() { return this.tails.map(() => [0, -1, .001]); }
  sail(w, fold, beat, sweep, lift) {
    const g = w.g, F = fold, up = this.rise(.04) * beat * (1 - F), E = clamp(F + up * .55), s1 = this.stroke(0), s2 = this.stroke(.05), s3 = this.stroke(.12), amp = 34 * beat * (1 - F * .8), mid = 14 + lift, W = this.def.wing;
    const el = [mid + s1 * amp + up * 8, mid + s2 * amp - up * 4, mid + s3 * amp * 1.1 - up * 18], tw = (sweep - s1 * 7 * beat), at = (o, c, k = 1) => (lerp(o, c, E) + tw * k) * DEG;
    const put = (i, a, e, dr = 0) => { const b = e * DEG, ca = C(a), sa = S(a); this.point(i, (ca * C(b) - S(b) * dr) * g, ca * S(b) + C(b) * dr, sa, sa * C(b) * g, sa * S(b), -ca); }, vel = Math.max(0, S(Math.PI * clamp(frac(this.wing - .06) / .56))) * beat;
    put(w.b[0], at(W.arm[0], W.arm[1]), el[0]); put(w.b[1], at(W.fore[0], W.fore[1], .6), el[1]); put(w.b[2], at(W.fore[0] - 60, W.fore[1] - 60, .6), el[1]);
    w.f.forEach((B, j) => B.forEach((i, k) => put(i, at(W.f[j][0] - k * W.curl[0], W.f[j][1] - k * W.curl[1], .5), lerp(el[1], el[2], .5 + k * .25), vel * (.10 + k * .09))));
  }
}
const wyvernClips = {
  // the breath: draws air, the throat swells, the neck coils back and is thrown out with the jaws wide
  cast: K([[0, { beat: 1, legs: .2 }], [.26, { root: [0, .10, -.14], hips: [-12, 0, 0], neck: [-24, 0, 0], neck2: [-18, 0, 0], neck3: [16, 0, 0], head: [26, 0, 0], jaw: [6, 0, 0], throat: 1, beat: .35, lift: 24, legs: .1 }, 'o'], [.38, { root: [0, -.02, .16], hips: [8, 0, 0], neck: [22, 0, 0], neck2: [16, 0, 0], neck3: [-8, 0, 0], head: [-18, 0, 0], jaw: [40, 0, 0], throat: .7, beat: .3, lift: -12, sweep: 10, legs: .3 }, 'i'], [.62, { root: [0, -.02, .12], hips: [7, 0, 0], neck: [18, 0, 0], neck2: [14, 0, 0], neck3: [-6, 0, 0], head: [-16, 0, 0], jaw: [36, 0, 0], throat: .15, beat: .8, legs: .3 }], [.95, { beat: 1, legs: .2 }]], { ev: [[.38, 'cast']] }),
  // falls on it, both hind claws first
  swing1: K([[0, { beat: 1, legs: .3 }], [.18, { root: [0, .25, -.25], hips: [-16, 0, 0], beat: .2, lift: 30, legs: -.3, neck: [-10, 0, 0], head: [12, 0, 0] }, 'o'], [.36, { root: [0, -.50, .70], hips: [-22, 0, 0], beat: 0, lift: 34, legs: -1, neck: [20, 0, 0], neck2: [10, 0, 0], head: [6, 0, 0], jaw: [34, 0, 0], arm: [-40, 0, 0], tail: [40, 0, 0] }, 'i'], [.48, { root: [0, -.50, .74], hips: [-10, 0, 0], beat: 0, lift: -8, legs: -.7, neck: [26, 0, 0], neck2: [12, 0, 0], head: [14, 0, 0], jaw: [8, 0, 0], arm: [20, 0, 0], tail: [10, 0, 0] }, 'o'], [.95, { beat: 1.2, legs: .3 }]], { ev: [[.37, 'hit']] }),
  swing2: K([[0, { beat: 1, legs: .3 }], [.20, { root: [0, .08, -.16], hips: [-6, 0, 0], neck: [-30, -14, 0], neck2: [-20, -12, 0], neck3: [18, 0, 0], head: [30, 10, 0], jaw: [14, 0, 0], beat: .5, legs: .1 }, 'o'], [.31, { root: [0, -.30, .46], hips: [16, 0, 0], neck: [30, 8, 0], neck2: [20, 6, 0], neck3: [-6, 0, 0], head: [-20, 0, 10], jaw: [44, 0, 0], beat: .1, lift: 20, legs: .3 }, 'i'], [.36, { root: [0, -.32, .50], hips: [18, 0, 0], neck: [34, 8, 0], neck2: [22, 6, 0], neck3: [0, 0, 0], head: [2, 0, 10], jaw: [0, 0, 0], beat: .1, lift: 10, legs: .3 }, 'l'], [.50, { root: [0, -.2, .3], hips: [8, 0, 0], neck: [16, -16, 0], neck2: [8, -10, 0], head: [6, -14, -14], jaw: [2, 0, 0], beat: 1, legs: .3 }], [.85, { beat: 1, legs: .3 }]], { ev: [[.35, 'hit']] }),
  hurt: K([[0, { beat: 1, legs: .3 }], [.09, { root: [0, -.06, -.18], hips: [-18, 0, 8], neck: [20, 0, 0], neck2: [14, 0, 0], head: [22, 0, 14], jaw: [26, 0, 0], fold: .25, beat: .3, lift: 22, legs: -.2 }, 'o'], [.30, { root: [0, -.10, -.08], hips: [-6, 0, -4], neck: [-8, 0, 0], jaw: [14, 0, 0], beat: 1.4, legs: .1 }], [.55, { beat: 1, legs: .3 }]]),
  die: K([[0, { beat: 1, legs: .3 }], [.16, { root: [0, .05, 0], hips: [-28, 0, 16], neck: [-30, 0, 0], neck2: [-24, 0, 0], head: [-26, 0, 0], jaw: [40, 0, 0], beat: 0, lift: 40, legs: -.3 }, 'o'], [.46, { root: [.1, -.70, .1], hips: [66, 20, 40], fold: .5, beat: 0, lift: 40, legs: .4, neck: [6, 20, 0], neck2: [6, 20, 0], head: [10, 0, 0], jaw: [20, 0, 0], tail: [30, 0, 0] }, 'i'], [.70, { root: [.1, -1.44, .1], hips: [56, 30, 12], fold: .12, beat: 0, lift: 6, legs: .9, neck: [30, 16, 10], neck2: [24, 10, 10], neck3: [10, 0, 0], head: [-6, 0, 20], jaw: [10, 0, 0], tail: [0, 0, 0] }, 'i'], [.86, { root: [.1, -1.42, .1], hips: [54, 30, 10], fold: .08, beat: 0, lift: -24, legs: .9, neck: [36, 14, 12], neck2: [26, 8, 12], neck3: [12, 0, 0], head: [-10, 0, 26], jaw: [14, 0, 0], tail: [0, 0, 0] }, 'o']], { hold: true, ev: [[.70, 'thud']] }),
  come: K([[0, { root: [0, .9, -.5], hips: [14, 0, 0], fold: .5, beat: 0, lift: 34, legs: .5 }], [.35, { root: [0, .16, -.1], hips: [-20, 0, 0], beat: 1.3, legs: -.1, neck: [10, 0, 0] }, 'o'], [.55, { root: [0, 0, 0], hips: [-8, 0, 0], beat: 1.2, neck: [-18, 0, 0], neck2: [-14, 0, 0], head: [-12, 0, 0], jaw: [34, 0, 0], legs: .1 }], [.80, { beat: 1, neck: [-16, 0, 0], neck2: [-12, 0, 0], head: [-10, 0, 0], jaw: [30, 0, 0], legs: .1 }], [1.05, { beat: 1, legs: .2 }]], { fade: .02 }),
  leave: K([[0, { beat: 1 }], [.15, { root: [0, -.14, 0], beat: .2, lift: 34, legs: 0 }], [.70, { root: [0, 1.3, .5], hips: [-10, 0, 0], beat: 1.5, legs: .8, neck: [-10, 0, 0] }]], { hold: true }),
};

// ------------------------------------------------------------------------------------------------ the hydra
const SIX = [['fl', 0], ['mr', 0], ['bl', 0], ['fr', .5], ['ml', .5], ['br', .5]], NECK = ['a', 'b', 'c'];
export class Hydra extends Walker {
  constructor(inst, def, model) {
    super(inst, def, model, { ha: 0, hb: 0, hc: 0, ca: 1, cb: 1, cc: 1 }); const I = this.id, W = this.rw; this.low = this.ch.map(() => false); this.G = { off: SIX.map((x) => x[1]), duty: [.62, .62], T: 1, lift: [.55, .55], narrow: 1 };
    this.feet = SIX.map(([n], i) => { const b = [I[n + 1], I[n + 2], I[n + 3]], t = this.tip[b[2]], out = [W[b[2] * 3], 0, W[b[2] * 3 + 2]], l = Math.hypot(out[0], out[2]); return this.foot(W[b[2] * 3], W[b[2] * 3 + 1], W[b[2] * 3 + 2], { b, L: this.limb(b[0], b[1], b[2], [out[0] / l * .5, 1, out[2] / l * .5]), hind: 1, mate: [1, 2, 0, 4, 5, 3][i] }); });
    // where each head looks when nothing calls it, and how far that is from straight ahead
    this.neck = NECK.map((n, i) => { const b = [1, 2, 3, 4, 5].map((k) => I[n + k]), h = I['head' + n], t = this.tip[h]; return { n, i, b, h, j: I['jaw' + n], yaw: Math.atan2(t[0], t[2]) / DEG, pitch: Math.atan2(t[1], Math.hypot(t[0], t[2])) / DEG, w: 0, look: 0, s: 0 }; }); this.tuck = .16;
  }
  update(dt, st) {
    this.sense(dt, st); const { cur } = this, t = this.t, add = (c, x, y, z) => this.add(c, x, y, z), sp = this.sp, go = sp > .15 && !st.still, G = this.G, stride = .40; G.narrow = .9; G.T = stride / Math.max(sp, .05); const dph = go ? sp * dt / stride : 0; this.ph = frac(this.ph + dph); this.moveW += ((go ? 1 : 0) - this.moveW) * (1 - Math.exp(-8 * dt)); const mw = this.moveW, eye = st.look !== null && st.look !== undefined;
    add('root', wob(t * .25 + this.seed) * .012, S(t * 1.5) * .010 - mw * .04 + mw * .02 * C(TAU * 2 * this.ph), 0); add('hips', S(t * 1.5 + 1) * .6 + mw * 1.4 * S(TAU * 2 * this.ph), 0, mw * 1.6 * S(TAU * this.ph)); add('chest', S(t * 1.5) * 1.2);
    this.act(dt, mw); const kk = this.k; add('hips', kk[0] * .12, 0, -kk[1] * .14); const F = this.look / 1;
    for (const N of this.neck) {                                                             // three minds in one body: none of them keeps time with the others
      const i = N.i, w = eye && !st.still ? 1 : 0; N.w += (w - N.w) * (1 - Math.exp(-(2.6 + i * .7) * dt)); const f = [1, .83, 1.19][i], a = t * f + i * 2.4 + this.seed, h = this.ci['h' + N.n] * 3, P = cur[h], Y = cur[h + 1], R = cur[h + 2], coil = cur[this.ci['c' + N.n] * 3], away = clamp(wob(t * .33 + i * 17) * 34, -34, 34) * (1 - N.w);
      const to = lerp(away, F - N.yaw * .92, N.w), bx = kk[0] * (.7 + i * .12), bz = -kk[1] * (.7 + i * .1); for (let k = 0; k < 5; k++) { const c = this.ci[N.n + (k + 1)] * 3, u = k / 4, S1 = S(a * 1.25 - k * .75), S2 = C(a * .92 - k * .7); cur[c] += S1 * (2.6 + 1.4 * u) + P * .2 + coil * [-24, -16, 6, 20, 16][k] + bx * .25; cur[c + 1] += S2 * (3.4 + 2 * u) + to * [.03, .07, .13, .19, .20][k] + Y * .2; cur[c + 2] += S(a * .75 - k * .6) * 2.2 + R * .2 + bz * .25; }
      const c = this.ci['head' + N.n] * 3; cur[c] += -S(a * 1.25 - 3) * 5 + coil * -4 + bx * .4 - N.pitch * .25 * N.w; cur[c + 1] += to * .36 + S2of(a) * 4; cur[c + 2] += S(a * .75 - 3) * 5; cur[this.ci['jaw' + N.n] * 3] += 3 + Math.max(0, S(a * .8)) * 7;
    }
    this.tread(dt, st, G, dph, go); this.solve(dt, st);
  }
  solve(dt, st) {
    const { cur, ci, tp, id, wp, wq } = this, r = ci.root * 3, h = id.hips * 3; tp[h] = cur[r]; tp[h + 1] = cur[r + 1]; tp[h + 2] = cur[r + 2]; const legs = this.legSet ||= new Set(this.feet.flatMap((f) => f.b)); for (let i = 0; i < this.n; i++) if (!legs.has(i)) { this.eul(i); this.fk(i); }
    for (const f of this.feet) { const [a, k, w] = f.b, o = f.out, p = this.par[a] * 4, n = f.L.n; this.place(a); qRot(V, 0, wq, p, n[0], n[1], n[2]); const lim = dt * 60 * 46; this.reach(f.L, wp[a * 3], wp[a * 3 + 1], wp[a * 3 + 2], o[0], o[1], o[2], V[0], V[1], V[2]); this.put(a, f.L.q, 0); this.calm(a, lim, true); this.place(k); this.put(k, f.L.q, 4); this.calm(k, lim, true); this.place(w); qEuler(V, 4, f.s < 1 ? S(Math.PI * f.s) * 14 : 0, o[3] / DEG, 0); this.put(w, V, 4); this.calm(w, lim, true); }
    this.show(st);
  }
}
const S2of = (a) => C(a * .92 - 3.6);
/** One neck's breath (n) while the others hiss and draw aside. */
const spew = (n, i) => { const o = NECK.filter((q) => q !== n), h = 'h' + n, c = 'c' + n, j = 'jaw' + n, e = (d) => ({ ['h' + o[0]]: [-6 * d, (i ? 10 : -10) * d, 0], ['h' + o[1]]: [-6 * d, (i === 2 ? 10 : -10) * d, 0], ['jaw' + o[0]]: [14 * d, 0, 0], ['jaw' + o[1]]: [18 * d, 0, 0] }); return K([[0, {}], [.24, { [c]: 1, [h]: [-18, 0, 0], [j]: [8, 0, 0], ['head' + n]: [18, 0, 0], ...e(.6), hips: [-2, 0, 0] }, 'o'], [.36, { [c]: -.85, [h]: [34, 0, 0], [j]: [38, 0, 0], ['head' + n]: [-16, 0, 0], ...e(1), hips: [3, 0, 0], root: [0, -.02, .03] }, 'i'], [.62, { [c]: -.7, [h]: [30, 0, 0], [j]: [34, 0, 0], ['head' + n]: [-14, 0, 0], ...e(.8), hips: [2, 0, 0], root: [0, -.02, .02] }], [1.0, {}]], { ev: [[.36, 'cast']], mouth: 'mouth' + n }); };
const snapAt = (n, i) => { const h = 'h' + n, c = 'c' + n, j = 'jaw' + n; return K([[0, {}], [.22, { [c]: 1.15, [h]: [-24, 0, 0], [j]: [20, 0, 0], ['head' + n]: [16, 0, 0], hips: [-2, 0, 0] }, 'o'], [.32, { [c]: -1.1, [h]: [58, 0, 0], [j]: [46, 0, 0], ['head' + n]: [-24, 0, 0], hips: [4, 0, 0], root: [0, -.03, .06] }, 'i'], [.37, { [c]: -1.1, [h]: [62, 0, 0], [j]: [-4, 0, 0], ['head' + n]: [-6, 0, 12], hips: [4, 0, 0], root: [0, -.03, .06] }, 'l'], [.52, { [c]: -.5, [h]: [36, 12, 0], [j]: [-3, 0, 0], ['head' + n]: [0, 14, -16] }], [.95, {}]], { ev: [[.36, 'hit']], mouth: 'mouth' + n }); };
const hydraClips = {
  shot1: spew('b', 1), shot2: spew('a', 0), shot3: spew('c', 2), swing1: snapAt('b', 1), swing2: snapAt('a', 0), swing3: snapAt('c', 2),
  hurt: K([[0, {}], [.09, { ha: [-26, 10, 0], hb: [-32, -8, 0], hc: [-22, -12, 0], jawa: [26, 0, 0], jawb: [34, 0, 0], jawc: [22, 0, 0], hips: [-3, 0, 0], root: [0, -.03, -.05] }, 'o'], [.28, { ha: [10, -6, 0], hb: [6, 10, 0], hc: [12, 4, 0], jawa: [10, 0, 0], jawb: [14, 0, 0] }], [.6, {}]]),
  die: K([[0, {}], [.14, { ha: [-40, 0, 0], hb: [-46, 0, 0], hc: [-34, 0, 0], ca: .5, cb: .5, cc: .5, jawa: [40, 0, 0], jawb: [40, 0, 0], jawc: [36, 0, 0] }, 'o'], [.44, { ha: [50, 20, 30], hb: [60, 10, -10], hc: [-10, 0, -40], ca: -.6, cb: -.6, jawa: [30, 0, 0], jawb: [26, 0, 0], jawc: [30, 0, 0], root: [0, -.06, 0], hips: [3, 0, 0] }, 'i'], [.70, { ha: [96, 26, 60], hb: [120, 6, -16], hc: [70, -26, -70], ca: -1, cb: -1, cc: -1, jawa: [16, 0, 0], jawb: [14, 0, 0], jawc: [18, 0, 0], root: [0, -.10, 0], hips: [4, 0, 2] }, 'i'], [.95, { ha: [92, 26, 58], hb: [114, 6, -14], hc: [74, -26, -72], ca: -1, cb: -1, cc: -1, jawa: [12, 0, 0], jawb: [10, 0, 0], jawc: [12, 0, 0], root: [0, -.11, 0], hips: [4, 0, 2] }, 'o']], { hold: true, ev: [[.68, 'thud']] }),
  // out of the ground: the necks come up one after another and scream
  come: K([[0, { ha: [70, 0, 20], hb: [80, 0, 0], hc: [70, 0, -20], root: [0, -.55, 0] }], [.30, { ha: [40, 0, 10], hb: [-10, 0, 0], hc: [60, 0, -16], jawb: [30, 0, 0], root: [0, -.10, 0] }, 'o'], [.48, { ha: [-16, 0, 0], hb: [-22, 0, 0], hc: [20, 0, -6], jawa: [30, 0, 0], jawb: [38, 0, 0], root: [0, .02, 0] }, 'o'], [.66, { ha: [-14, 0, 0], hb: [-20, 0, 0], hc: [-16, 0, 0], jawa: [32, 0, 0], jawb: [30, 0, 0], jawc: [34, 0, 0] }, 'o'], [1.05, {}]], { fade: .02 }),
  leave: K([[0, {}], [.7, { ha: [70, 0, 24], hb: [84, 0, 0], hc: [66, 0, -24], ca: -.6, cb: -.6, cc: -.6, root: [0, -.40, 0] }, 'i']], { hold: true }),
};

// ------------------------------------------------------------------------------------------------ the slime
/** A bag of water with a will. One spring carries its height; whatever it loses in height it gains in width, so there is always as much of it. */
export class Slime extends Beast {
  constructor(inst, def, model) { super(inst, def, model, { sq: 1, up: 1, fwd: 1, armL: 0, armR: 0 }); this.low = this.ch.map((c) => c === 'sq' || c === 'up'); this.s = 0; this.sv1 = 0; this.sv = new Float64Array(this.n * 3).fill(1); this.jig = ['jf', 'jb', 'jl', 'jr'].map((n) => ({ i: this.id[n], x: 0, v: 0, d: this.rp.slice(this.id[n] * 3, this.id[n] * 3 + 3) })); this.ln = [0, 0, 0, 0]; this.feet = ['footL', 'footR'].map((n) => ({ i: this.id[n], s: 1 })); }
  reset() { this.s = this.sv1 = 0; this.ln.fill(0); this.go = 0; for (const j of this.jig) j.x = j.v = 0; }
  update(dt, st) {
    this.dt = dt; this.sense(dt, st); const D = this.def, { cur } = this, add = (c, x, y, z) => this.add(c, x, y, z), t = this.t, h = Math.min(dt, .034), H = this.H, sp = this.sp, A = this.acc; const go = sp > .35 && !st.still; if (this.fresh) this.reset(); this.moveW += ((go ? 1 : 0) - this.moveW) * (1 - Math.exp(-9 * dt)); const mw = this.moveW, per = D.period * clamp((D.speed / Math.max(sp, 1.2)) ** .35, .75, 1.6) * (st.scale > 1.5 ? 1.35 : 1), p0 = this.ph;
    if (go || this.ph > .02) this.ph += dt / per; let land = false; if (this.ph >= 1) { this.ph = go ? this.ph - 1 : 0; } const p = this.ph, CR = .20, UP = .74; if (p0 < UP && p >= UP) { land = true; this.events.push('stepL', 'stepR'); this.sv1 -= 5.2; for (const j of this.jig) j.v += .9; } 
    // gathers itself, springs, flies, bursts on the ground and rings
    const air = p > CR && p < UP ? (p - CR) / (UP - CR) : 0, y = air ? 4 * air * (1 - air) * D.high : 0, want = (p < CR && p > 0 ? -.30 * S(Math.PI * .5 * Math.min(1, p / (CR * .7))) : p < CR + .10 && p > 0 ? .42 : air ? lerp(.20, .04, air) : 0) * Math.max(mw, p > 0 ? .6 : 0) + S(t * 2.2) * .022 * (st.still ? 0 : 1);
    add('sq', want); add('up', y); add('spine', p > 0 ? lerp(10, -14, clamp(air * 1.4)) * mw * (air ? 1 : .6) : 0); add('neck', clamp(-A[3] * 3, -16, 16) + wob(t * .5 + this.seed) * 4, this.look * .3, clamp(A[2] * 3, -14, 14)); add('head', wob(t * .6 + this.seed + 9) * 6, this.look * .4 + wob(t * .4) * 8, wob(t * .5 + 4) * 5); add('arm', air ? -34 : 4 * S(t * 1.7), 0, 0); this.lift = air ? 26 * mw : -6;
    this.fidget(dt, mw, st); this.act(dt, mw); const kk = this.k;
    const goal = clamp(cur[this.ci.sq * 3], -.62, .75); this.sv1 += ((goal - this.s) * 300 - this.sv1 * 9.5) * h; this.s = clamp(this.s + this.sv1 * h, -.62, .85); const Y = 1 + this.s, X = 1 / Math.sqrt(Y);
    // the top lags behind the bottom
    const L = this.ln; L[2] += ((kk[0] * 1.5 - A[3] * 2.2) - L[0]) * 130 * h - L[2] * 7 * h; L[3] += ((-kk[1] * 1.5 + A[2] * 2.2) - L[1]) * 130 * h - L[3] * 7 * h; L[0] = clamp(L[0] + L[2] * h, -30, 30); L[1] = clamp(L[1] + L[3] * h, -30, 30);
    const { tp, id, sv } = this, r = this.ci.root * 3, i0 = id.hips * 3; sv[i0] = sv[i0 + 2] = X; sv[i0 + 1] = Y; tp[i0] = cur[r] * H; tp[i0 + 1] = this.rp[i0 + 1] * (Y - 1) + cur[r + 1] * H + cur[this.ci.up * 3]; tp[i0 + 2] = cur[r + 2] * H + cur[this.ci.fwd * 3];
    // on the ground it stays where it came down; what the unit gains meanwhile it makes up in the air
    const D1 = (1 - UP + CR) * per * mw / (st.scale || 1), off = air ? (air - .5) * D1 : p > 0 ? (.5 - frac(p - UP + 1) / (1 - UP + CR)) * D1 : 0, cy = C(st.yaw), sy = S(st.yaw); this.slip = air || p > 0 ? off : (this.slip || 0) * Math.exp(-9 * dt); tp[i0] += this.slip * (st.vx * cy - st.vz * sy); tp[i0 + 2] += this.slip * (st.vx * sy + st.vz * cy); for (const f of this.feet) f.s = air ? 0 : 1;
    for (const j of this.jig) { j.v += (-j.x * 240 - j.v * 6.5 - this.sv1 * .9 + (kk[0] * j.d[2] + kk[1] * j.d[0]) * 9) * h; j.x = clamp(j.x + j.v * h, -.24, .24); const q = j.i * 3; for (let c = 0; c < 3; c++) tp[q + c] = j.d[c] * j.x; }
    const wave = this.names; for (let i = 0; i < this.n; i++) { const n = wave[i], s = n.at(-1) === 'L' ? 1 : -1; if (n === 'spine') this.eul(i, L[0] * .25, 0, L[1] * .25); else if (n === 'chest') this.eul(i, L[0] * .35, 0, L[1] * .35); else if (n === 'neck') this.eul(i, L[0] * .5, 0, L[1] * .5); else if (n === 'head' || n === 'tip') this.eul(i, L[0] * .7, 0, L[1] * .7); else if (n === 'armL' || n === 'armR') this.eul(i, 0, 0, this.lift * s); else if (n === 'foreL' || n === 'foreR') this.eul(i, L[0] * .4, 0, this.lift * .5 * s); else this.eul(i); this.fk(i); this.calm(i, dt * 60 * 40, true); const q = this.sprOf[i]; if (q >= 0) { this.dangle(this.spr[q], dt); this.turn(i); } } this.show(st);
  }
}
const slimeClips = {
  // rears up twice its height, arms high, and falls on it with everything it has
  swing1: K([[0, {}], [.16, { sq: -.40, arm: [10, 0, 0], spine: [-6, 0, 0], neck: [-6, 0, 0], fwd: -.05 }, 'o'], [.32, { sq: .55, up: .22, fwd: .12, arm: [-150, 0, 0], fore: [-20, 0, 0], spine: [-16, 0, 0], neck: [-18, 0, 0], head: [-10, 0, 0] }, 'o'], [.42, { sq: .30, up: .20, fwd: .26, arm: [-140, 0, 0], fore: [-10, 0, 0], spine: [6, 0, 0], neck: [4, 0, 0] }], [.50, { sq: -.55, up: 0, fwd: .34, arm: [-60, 0, 0], fore: [10, 0, 0], spine: [20, 0, 0], neck: [18, 0, 0] }, 'i'], [.64, { sq: -.30, fwd: .30, arm: [-40, 0, 0], spine: [10, 0, 0], neck: [6, 0, 0] }], [.95, {}]], { ev: [[.49, 'hit']] }),
  // a slap with the whole length of one arm
  swing2: K([[0, {}], [.18, { sq: .12, spine: [-4, -26, 0], chest: [0, -26, 6], neck: [0, 20, 0], armR: [-70, 0, 50], foreR: [-20, 0, 10], armL: [10, 0, 0] }, 'o'], [.30, { sq: -.10, fwd: .16, spine: [10, 22, 0], chest: [4, 30, -6], neck: [0, -20, 0], armR: [-86, 60, 20], foreR: [-10, 30, 0], armL: [20, 0, 0] }, 'i'], [.38, { sq: -.16, fwd: .16, spine: [10, 30, 0], chest: [4, 36, -6], neck: [0, -24, 0], armR: [-60, 90, 0], foreR: [-10, 40, 0], armL: [20, 0, 0] }, 'l'], [.75, {}]], { ev: [[.29, 'hit']] }),
  cast: K([[0, {}], [.22, { sq: -.34, neck: [-10, 0, 0], arm: [20, 0, 20] }, 'o'], [.34, { sq: .46, fwd: .06, neck: [16, 0, 0], head: [20, 0, 0], arm: [-90, 0, 0], fore: [-10, 0, 0] }, 'i'], [.5, { sq: -.10, neck: [8, 0, 0], arm: [-60, 0, 0] }], [.8, {}]], { ev: [[.34, 'cast']] }),
  hurt: K([[0, {}], [.06, { sq: -.34, arm: [-30, 0, 30], neck: [-14, 0, 0], head: [-14, 0, 10] }, 'o'], [.18, { sq: .22, arm: [-10, 0, 10] }], [.40, {}]]),
  gulp: K([[0, {}], [.4, { sq: .30, neck: [-16, 0, 0], head: [-14, 0, 0], arm: [-20, 0, 24] }], [.62, { sq: -.30, neck: [8, 0, 0], head: [10, 0, 0] }, 'i'], [1.1, {}]], { idle: true }), wave: K([[0, {}], [.4, { sq: -.12, spine: [0, 0, 12], neck: [0, 0, 14], armL: [-120, 0, 30] }], [.7, { sq: .06, spine: [0, 0, -12], neck: [0, 0, -14], armL: [-140, 0, -20] }], [1.0, { sq: -.10, spine: [0, 0, 12], neck: [0, 0, 14], armL: [-120, 0, 30] }], [1.5, {}]], { idle: true }),
  die: K([[0, {}], [.12, { sq: .48, neck: [-20, 0, 0], arm: [-120, 0, 0] }, 'o'], [.36, { sq: -.52, spine: [6, 0, 10], neck: [30, 0, 20], head: [30, 0, 20], arm: [-40, 0, 40] }, 'i'], [.52, { sq: -.44, spine: [6, 0, 10], neck: [30, 0, 22], head: [34, 0, 24], arm: [-30, 0, 46] }, 'o'], [.80, { sq: -.60, spine: [8, 0, 12], neck: [40, 0, 28], head: [40, 0, 28], arm: [-20, 0, 54] }]], { hold: true, full: true, ev: [[.35, 'thud']] }),
  come: K([[0, { sq: -.60, up: 0 }], [.16, { sq: .50, up: .20, arm: [-140, 0, 0] }, 'o'], [.36, { sq: -.40, arm: [-40, 0, 20] }, 'i'], [.7, {}]], { fade: .01 }), leave: K([[0, {}], [.2, { sq: .25, arm: [-100, 0, 0], neck: [-14, 0, 0] }], [.7, { sq: -.62, neck: [20, 0, 0], arm: [-30, 0, 50] }, 'i']], { hold: true, full: true }),
};

// ------------------------------------------------------------------------------------------------ the turret
/** Four iron legs that stay where they stand while the gun above them turns; when it is told to walk, they walk, two by two. */
export class Turret extends Walker {
  constructor(inst, def, model) {
    super(inst, def, model, { barL: 1, barR: 1, aim: 1, crank: 1, legs: 1 }); const I = this.id, W = this.rw; this.low = this.ch.map((c) => c === 'legs'); this.G = { off: [0, .5, .5, 0], duty: [.54, .54], T: 1, lift: [.20, .20], narrow: 1 };
    this.feet = ['A', 'B', 'C', 'D'].map((n, i) => { const b = ['hip', 'knee', 'claw'].map((q) => I[q + n]), x = W[b[2] * 3], z = W[b[2] * 3 + 2] - W[1 * 3 + 2]; return this.foot(x, W[b[2] * 3 + 1], W[b[2] * 3 + 2], { b, L: this.limb(b[0], b[1], b[2], [x * .6, 1, z * .6]), hind: 1, mate: [3, 2, 1, 0][i], ox: Math.sign(x), oz: Math.sign(z) }); }); this.tuck = .22; this.by = null; this.rc = [0, 0, 0, 0]; this.tilt = 0; this.wh = 0; this.wv = 0; this.side = 0; this.rock = [0, 0];
  }
  spot(f, x, z, yaw, o, w = 1) { super.spot(f, x, z, this.by, o, w); }
  update(dt, st) {
    this.sense(dt, st); const { cur } = this, t = this.t, add = (c, x, y, z) => this.add(c, x, y, z), sp = this.sp, h = Math.min(dt, .034), go = sp > .25 && !st.still; if (this.fresh || this.by === null) { this.by = st.yaw; this.rc.fill(0); }
    if (go) { const m = Math.atan2(st.vx, st.vz); this.by += clamp(wrap(m - this.by), -2.8 * dt, 2.8 * dt); } const stride = .74 * Math.max(.7, Math.min(1.15, sp / 2.6)), G = this.G; G.T = stride / Math.max(sp, .05); const dph = go ? sp * dt / stride : 0; this.ph = frac(this.ph + dph); this.moveW += ((go ? 1 : 0) - this.moveW) * (1 - Math.exp(-8 * dt)); const mw = this.moveW, off = wrap(this.by - st.yaw) / DEG;
    const eye = st.look !== null && st.look !== undefined; add('root', 0, mw * (.03 * C(TAU * 2 * (this.ph - .08)) - .05) + S(t * 3.1) * .002, 0); add('hips', mw * 2 * S(TAU * 2 * this.ph), 0, mw * 2.4 * S(TAU * this.ph)); if (!eye && !st.still && !go) { const a = wob(t * .16 + this.seed) * 70; add('gun', 0, a * sstep(0, 1.5, this.quiet = (this.quiet || 0) + dt)); } else this.quiet = 0; add('tilt', eye ? 4 : -2 + wob(t * .4) * 4);
    this.act(dt, mw); const R = this.rc, kk = this.k; for (const [e] of [[0]]) if (this.events.includes('cast')) { const s = this.side ^= 1; R[s] = Math.min(.17, R[s] + .16); R[s + 2] = 0; this.wv += 26; this.rock[1] -= 60; }
    for (let s = 0; s < 2; s++) { R[s + 2] += (-R[s] * 150 - R[s + 2] * 15) * h; R[s] = Math.max(-.012, R[s] + R[s + 2] * h); } this.wv *= Math.exp(-2.4 * dt); this.wh += (this.wv + mw * 4 + .25) * dt * 57; this.rock[1] += (-this.rock[0] * 210 - this.rock[1] * 13) * h; this.rock[0] += this.rock[1] * h;
    const g = cur[this.ci.gun * 3 + 1] * 1, gy = g * DEG, back = this.rock[0]; add('hips', back * C(gy) + kk[0] * .15, off, -back * S(gy) - kk[1] * .15); cur[this.ci.gun * 3 + 1] -= off;   // the ring stays with the legs, the gun looks where the owner of the yaw looks
    this.tread(dt, st, G, dph, go); this.solve(dt, st);
  }
  solve(dt, st) {
    const { cur, ci, tp, id, wp, wq, names } = this, r = ci.root * 3, h = id.hips * 3, H = this.H; tp[h] = cur[r] * H; tp[h + 1] = cur[r + 1] * H; tp[h + 2] = cur[r + 2] * H; const legs = this.legSet ||= new Set(this.feet.flatMap((f) => f.b)), fold = clamp(cur[ci.legs * 3]);
    for (const [n, s] of [['barL', 0], ['barR', 1]]) tp[id[n] * 3 + 2] = -this.rc[s] - cur[ci[n] * 3]; for (let i = 0; i < this.n; i++) if (!legs.has(i)) { if (names[i].startsWith('wheel')) qEuler(this.lq, i * 4, (this.wh * (/[BD]/.test(names[i]) ? -1.3 : 1)) % 360, 0, 0); else if (names[i].startsWith('bar')) qEuler(this.lq, i * 4, 0, 0, 0); else this.eul(i); this.fk(i); }
    const by = wrap(this.by - st.yaw), cy = C(by), sy = S(by); for (const f of this.feet) { const [a, k, w] = f.b, o = f.out, p = this.par[a] * 4, n = f.L.n; this.place(a); qRot(V, 0, wq, p, n[0], n[1], n[2]); const ax = wp[a * 3], ay = wp[a * 3 + 1], az = wp[a * 3 + 2], ox = f.ox * .16, oz = f.oz * .12, fx = ax + ox * cy + oz * sy, fz = az + oz * cy - ox * sy, tx = lerp(o[0], fx, fold), tz = lerp(o[2], fz, fold), ty = o[1]; this.reach(f.L, ax, ay, az, tx, ty, tz, V[0], V[1], V[2]); this.put(a, f.L.q, 0); this.place(k); this.put(k, f.L.q, 4); this.place(w); qEuler(V, 4, 0, wrap(o[3]) / DEG, 0); this.put(w, V, 4); }
    this.show(st);
  }
}
const turretClips = {
  shot1: K([[0, {}], [.10, { tilt: [5, 0, 0], root: [0, -.03, 0] }, 'o'], [.16, { tilt: [-3, 0, 0] }, 'l'], [.45, {}]], { ev: [[.12, 'cast']] }),
  hurt: K([[0, {}], [.06, { gun: [0, 0, 5], tilt: [-9, 0, 0], root: [0, -.05, 0] }, 'o'], [.35, {}]]),
  // the legs give, the gun drops its barrels
  die: K([[0, {}], [.10, { root: [0, .04, 0], hips: [0, 0, 6], tilt: [-14, 0, 0] }, 'o'], [.42, { root: [0, -.50, 0], hips: [8, 0, -9], gun: [0, 14, 0], tilt: [20, 0, 0] }, 'i'], [.52, { root: [0, -.46, 0], hips: [7, 0, -8], gun: [0, 14, 0], tilt: [15, 0, 0] }, 'o'], [.66, { root: [0, -.51, 0], hips: [9, 0, -10], gun: [0, 15, 0], tilt: [23, 0, 0] }, 'i']], { hold: true, full: true, ev: [[.42, 'thud']] }),
  // unfolds: stands up out of itself, legs apart, runs its barrels out
  come: K([[0, { root: [0, -.58, 0], legs: 1, tilt: [16, 0, 0], barL: .16, barR: .16 }], [.22, { root: [0, -.40, 0], legs: .5, tilt: [16, 0, 0], barL: .16, barR: .16 }], [.42, { root: [0, .05, 0], legs: 0, tilt: [-10, 0, 0], barL: .16, barR: .16 }, 'o'], [.56, { root: [0, -.03, 0], tilt: [0, 0, 0], barL: .02, barR: .16 }, 'o'], [.68, { barL: 0, barR: .02 }, 'o'], [.85, {}]], { fade: .01, full: true }),
  leave: K([[0, {}], [.16, { root: [0, .03, 0], tilt: [-8, 0, 0] }], [.66, { root: [0, -.58, 0], legs: 1, tilt: [18, 0, 0], barL: .16, barR: .16 }, 'i']], { hold: true, full: true }),
};

export const ODD = {
  beast_raven: { kind: Raven, H: .3, air: 1.5, perch: true, speed: 5.6, hover: -4, level: 44, sitting: -2, ground: .068, down: .56, wander: 0, chains: [{ bones: ['tail2'], stiff: 40, drag: 9, wind: .4, grav: .1, max: 12, floor: .0 }], idles: ['caw', 'preen', 'shrug', 'peck'], gaits: [], clips: ravenClips, attacks: ['swing1', 'swing2'], shots: ['cast'], mouth: 'mouth' },
  beast_wyvern: { kind: Wyvern, H: .8, air: 1.5, speed: 5.6, hover: 12, level: 50, sitting: 6, stance: { root: [0, -.55, 0] }, down: .56, wander: 0, chains: [{ bones: ['tail4', 'tail5', 'tail6', 'tail7', 'tail8'], stiff: 22, taper: .08, drag: 7, wind: .6, grav: .3, max: 16 }], gaits: [], wing: { arm: [10, -28], fore: [44, 66], f: [[-22, -58], [-44, -68], [-72, -80]], curl: [9, 5] }, clips: wyvernClips, attacks: ['swing1', 'swing2'], shots: ['cast'], mouth: 'mouth' },
  beast_hydra: { kind: Hydra, H: .16, wander: 0, chains: [], gaits: [{ n: 'walk', v: .5 }], clips: hydraClips, attacks: ['swing1', 'swing2', 'swing3'], shots: ['shot1', 'shot2', 'shot3'], mouth: 'mouthb' },
  beast_slime: { kind: Slime, H: .8, speed: 4.2, period: .62, high: .34, wander: 0, chains: [{ bones: ['tip'], stiff: 20, drag: 6, wind: .8, grav: .4, max: 40 }, { bones: ['handL', 'handR'], stiff: 18, drag: 6, wind: .5, grav: .5, max: 34 }], idles: ['gulp', 'wave'], gaits: [{ n: 'walk', v: 1.6 }, { n: 'run', v: 4.2 }], clips: slimeClips, attacks: ['swing1', 'swing2'], shots: ['cast'], mouth: 'head' },
  beast_turret: { kind: Turret, H: .6, wander: 0, chains: [], gaits: [{ n: 'walk', v: 1.2 }, { n: 'run', v: 2.8 }], clips: turretClips, attacks: ['shot1'], shots: ['shot1'], mouth: 'mouthL' },
};
