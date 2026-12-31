// The rig of animals, and of things that move like none. It shows the same face as rig.js (update, play, learn, one, stop, playing, kick, at, events), so bodies need not know
// which of the two they wear. What each animal is and does is written in beasts.js; the skeletons come from tools/pets.
//
// Four-legged ones (Quad) walk by stepping: a paw that is down stays on its spot of the ground, in the world, until its turn comes; then it swings to where the body will be.
// So nothing slides, whatever the body does above. The gait says whose turn it is; the spine, the neck and the head answer to it.
//
// Clips are written in channels:
//   root                    [left, up, forwards] shift of the pelvis, in leg lengths
//   any bone                [pitch, yaw, roll] degrees; + pitch dips what is in front and lifts what is behind, + yaw turns to its left, + roll tips to its right
//   tail                    the same, spread over the whole tail; ears: both ears; flex: [arch of the back, bend to the left, twist]
//   pFL pFR pHL pHR         [outwards, up, forwards]: a paw taken off its spot and held there, in leg lengths from where it stands at rest; pF, pH: both
//   tFL tFR tHL tHR         [turn of the long bone of the foot, turn of the paw]: + folds it back, - stretches it out
// `add: true` lays a clip over whatever the body is doing. A clip can be played in the mirror: play('~bite').
import * as THREE from 'three';
import { respire } from './stir.js';
import { qMul, qInvMul, qEuler, qArc, qPart, qRot, qBasis, EASE, clamp, lerp, sstep, wob, TAU, DEG } from '../core/math.js';

const T = new Float64Array(96), hum = (a, p) => (a ? a[0] * Math.cos(TAU * (p - a[1])) + (a[2] ? a[2] * Math.cos(TAU * 2 * (p - a[3])) : 0) : 0), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), frac = (x) => x - Math.floor(x), ease = (t) => t * t * (3 - 2 * t);
export const unit3 = (a, i) => { const l = Math.hypot(a[i], a[i + 1], a[i + 2]) || 1; a[i] /= l; a[i + 1] /= l; a[i + 2] /= l; return l; };
export function mix4(o, i, b, j, t) { const d = o[i] * b[j] + o[i + 1] * b[j + 1] + o[i + 2] * b[j + 2] + o[i + 3] * b[j + 3] < 0 ? -t : t; let l = 0; for (let c = 0; c < 4; c++) { o[i + c] = o[i + c] * (1 - t) + b[j + c] * d; l += o[i + c] ** 2; } l = 1 / Math.sqrt(l); for (let c = 0; c < 4; c++) o[i + c] *= l; }
/** Quaternion of the frame whose y runs along d and whose z leans towards p. */
export function frameQ(o, i, dx, dy, dz, px, py, pz) {
  let l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l; const t = px * dx + py * dy + pz * dz; let zx = px - dx * t, zy = py - dy * t, zz = pz - dz * t; l = Math.hypot(zx, zy, zz); if (l < 1e-5) { zx = -dz; zy = 0; zz = dx; l = Math.hypot(zx, zz) || 1; } zx /= l; zy /= l; zz /= l;
  qBasis(o, i, dy * zz - dz * zy, dz * zx - dx * zz, dx * zy - dy * zx, dx, dy, dz, zx, zy, zz);
}
/** The same with its x along n, the normal of the plane a limb bends in: this one holds even when a bone points along the pole. */
function frameN(o, i, dx, dy, dz, nx, ny, nz) { let l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l; const t = nx * dx + ny * dy + nz * dz; nx -= dx * t; ny -= dy * t; nz -= dz * t; l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; qBasis(o, i, nx, ny, nz, dx, dy, dz, ny * dz - nz * dy, nz * dx - nx * dz, nx * dy - ny * dx); }
const PAIRS = { tF: ['tFL', 'tFR'], tH: ['tHL', 'tHR'], pF: ['pFL', 'pFR'], pH: ['pHL', 'pHR'], ears: ['earL', 'earR'], wing: ['wingL', 'wingR'], hand: ['handL', 'handR'], arm: ['armL', 'armR'], fore: ['foreL', 'foreR'] };
const flip = (n) => (n.at(-1) === 'L' ? n.slice(0, -1) + 'R' : n.at(-1) === 'R' ? n.slice(0, -1) + 'L' : n);

/** Turn a readable clip into tracks. keys: [time, {channel: [a, b, c]}, ease]. A key is a whole pose: what it does not name is at rest. */
function compile(clip, rig, mir) {
  const tr = [], pair = (n) => PAIRS[n] && rig.ci[n] === undefined, keys = clip.keys.map(([t, pose, e = 's']) => { const o = {}; for (const n in pose) if (pair(n)) { const v = typeof pose[n] === 'number' ? [pose[n], 0, 0] : pose[n]; o[PAIRS[n][0]] = v; o[PAIRS[n][1]] = rig.kind[rig.ci[PAIRS[n][1]]] === 0 ? [v[0], -v[1], -v[2]] : v; } for (const n in pose) if (!pair(n)) o[n] = typeof pose[n] === 'number' ? [pose[n], 0, 0] : pose[n]; return [t, o, e]; }), all = new Set(keys.flatMap((k) => Object.keys(k[1])));
  for (const n of all) {
    const c = rig.ci[mir ? flip(n) : n]; if (c === undefined) continue; const k = { c, t: [], v: [], e: [] }, K = rig.kind[c], m = !mir ? [1, 1, 1] : K === 0 ? [1, -1, -1] : K === 2 && !/^p[FH]/.test(n) ? [-1, 1, 1] : [1, 1, 1]; tr.push(k);
    for (const [t, o, e] of keys) { const v = o[n] || [0, 0, 0]; k.t.push(t); k.v.push(v[0] * m[0], v[1] * m[1], v[2] * m[2]); k.e.push(EASE[e]); }
  }
  return { ...clip, dur: clip.dur || clip.keys[clip.keys.length - 1][0], tracks: tr, ev: clip.ev || [] };
}

// ------------------------------------------------------------------------------------------------ what all of them share
/** How thick the flesh round each tail bone is, measured once on the model: a bushy tail lies on the ground, not in it. */
const FAT = new WeakMap(), THICK = (model) => {
  let F = FAT.get(model); if (F) return F; FAT.set(model, F = {}); const B = model.bones, at = [], G = model.geo?.attributes; B.forEach((b, i) => { at[i] = b.pos.map((x, k) => x + (b.parent < 0 ? 0 : at[b.parent][k])); }); if (!G?.skinIndex) return F; const D = {};
  for (let v = 0; v < G.position.count; v++) { let c = 0; for (let k = 1; k < 4; k++) if (G.skinWeight.getComponent(v, k) > G.skinWeight.getComponent(v, c)) c = k; const i = G.skinIndex.getComponent(v, c); if (!/^tail/.test(B[i].name)) continue; const t = model.extras.tips?.[B[i].name] || [0, 0, -.1], q = [G.position.getX(v) - at[i][0], G.position.getY(v) - at[i][1], G.position.getZ(v) - at[i][2]], k = clamp((q[0] * t[0] + q[1] * t[1] + q[2] * t[2]) / (t[0] ** 2 + t[1] ** 2 + t[2] ** 2)); (D[i] ||= []).push(Math.hypot(q[0] - t[0] * k, q[1] - t[1] * k, q[2] - t[2] * k)); }
  for (const i in D) F[i] = D[i].sort((a, b) => a - b)[Math.floor(D[i].length * .85)]; return F;
};
/** The sole of a paw, measured once on the skin that hangs on its bone. y: how far it lies above the floor as it was modelled (not every model was set down with care); up, on: how far the joint must rise and go forward when the heel comes up by 0, 2, 4 ... 70 degrees, so that the paw rolls over its toes and neither sinks, floats nor slides. toe: how long it is, for a model that says nothing. */
const SOLES = new WeakMap(); export const soleOf = (model, i, y, z, toe) => {
  let F = SOLES.get(model); if (!F) SOLES.set(model, F = {}); if (F[i]) return F[i]; const G = model.geo?.attributes, V = [];
  if (G?.skinIndex) for (let v = 0; v < G.position.count; v++) { let c = 0; for (let k = 1; k < 4; k++) if (G.skinWeight.getComponent(v, k) > G.skinWeight.getComponent(v, c)) c = k; if (G.skinIndex.getComponent(v, c) === i) V.push([G.position.getY(v) - y, G.position.getZ(v) - z]); }
  const off = V.length > 8 ? Math.min(...V.map((p) => p[0])) + y : 0, P = V.length > 8 ? V : [[-y, 0], [-y, toe]], S = { y: off, up: [], on: [] }, h = y - off; let on = 0, was = null;
  for (let j = 0; j <= 35; j++) { const a = j * 2 * DEG, s = Math.sin(a), c = Math.cos(a); let k = P[0], lo = 9; for (const p of P) { const q = p[0] * c - p[1] * s; if (q < lo) { lo = q; k = p; } } if (was) on += was[0] - (was[1][0] * s + was[1][1] * c); S.up.push(-lo - h); S.on.push(on); was = [k[0] * s + k[1] * c, k]; } return (F[i] = S);
}; const roll2 = (L, a) => { const x = clamp(a / 2, 0, 34.99), i = Math.floor(x); return L[i] + (L[i + 1] - L[i]) * (x - i); };
export class Beast {
  /** inst from glb.instance(); def from beasts.js. more: channels beyond the bones. */
  constructor(inst, def, model, more = {}) {
    this.o = inst; this.def = def; const B = model.bones, n = this.n = B.length, E = model.extras; this.par = B.map((b) => b.parent); this.id = Object.fromEntries(B.map((b, i) => [b.name, i])); this.names = B.map((b) => b.name);
    this.rp = new Float64Array(n * 3); this.rw = new Float64Array(n * 3); this.lq = new Float64Array(n * 4); this.wq = new Float64Array(n * 4); this.wp = new Float64Array(n * 3); this.tp = new Float64Array(n * 3); this.sc = new Float64Array(n).fill(1); this.sv = null; this.was = new Float64Array(n * 4);
    B.forEach((b, i) => { for (let k = 0; k < 3; k++) { this.rp[i * 3 + k] = b.pos[k]; this.rw[i * 3 + k] = b.pos[k] + (b.parent < 0 ? 0 : this.rw[b.parent * 3 + k]); } this.lq[i * 4 + 3] = 1; });
    const kid = B.map((_, i) => B.findIndex((b) => b.parent === i)); this.tip = B.map((b, i) => E.tips?.[b.name] || (kid[i] >= 0 ? B[kid[i]].pos : [0, -.1, 0])); this.F0 = new Float64Array(n * 4); B.forEach((b, i) => { const c = E.chord?.[b.name] || [0, 0, 1]; frameQ(this.F0, i * 4, ...this.tip[i], ...c); });
    // channels: 0 a turn added to how it stands, 1 as given, 2 a shift
    this.ch = []; this.kind = []; this.ci = {}; const ch = (c, k) => { this.ci[c] = this.ch.length; this.ch.push(c); this.kind.push(k); }; ch('root', 2); for (const b of B) ch(b.name, 0); ch('tail', 0); ch('flex', 0); for (const c in more) if (this.ci[c] === undefined) ch(c, more[c]); else this.kind[this.ci[c]] = more[c];
    this.base = new Float64Array(this.ch.length * 3); this.cur = new Float64Array(this.ch.length * 3); this.cw = new Float64Array(this.ch.length); this.tails = this.names.filter((x) => /^tail\d/.test(x)).map((x) => this.id[x]);
    for (const c in def.stance || {}) for (const q of PAIRS[c] && this.ci[c] === undefined ? PAIRS[c] : [c]) { const v = def.stance[c]; this.base.set(this.kind[this.ci[q]] === 0 && q.at(-1) === 'R' && q !== c ? [v[0], -v[1], -v[2]] : v, this.ci[q] * 3); }
    this.clips = {}; for (const k in def.clips) this.clips[k] = compile(def.clips[k], this);
    this.spr = []; for (const c of def.chains || []) c.bones.forEach((nm, j) => { const i = this.id[nm]; if (i === undefined) return; const v = this.tip[i], L = Math.hypot(...v); this.spr.push({ i, L, v: v.map((x) => x / L), p: new Float64Array(3), q: new Float64Array(3), k: (c.stiff ?? 14) * (1 - j * (c.taper ?? .1)), g: c.grav ?? 1, d: c.drag ?? 5, wind: c.wind ?? .3, r: Math.max(.012 * (def.H || .7) / .7, (THICK(model)[i] || 0) * .8), cs: Math.cos((c.max ?? 26) * DEG), sn: Math.sin((c.max ?? 26) * DEG) }); });
    this.kq = new Float64Array(n * 4); this.sprOf = new Int16Array(n).fill(-1); this.spr.forEach((s, j) => (this.sprOf[s.i] = j)); this.H = def.H || this.rw[(this.id.hips ?? 0) * 3 + 1];
    this.layers = []; this.events = []; this.ph = Math.random(); this.t = Math.random() * 50; this.k = [0, 0, 0, 0, 0, 0]; this.moveW = 0; this.run = 0; this.look = 0; this.seed = Math.random() * 100; this.st = { x: 0, y: 0, z: 0, yaw: 0, scale: 1 }; this.acc = [0, 0, 0, 0]; this.bend = [0, 0]; this.rest = 1 + Math.random() * 4; this.hub = [0, 0, 0];
  }

  learn(name, clip) { return (this.clips[name] ||= compile(clip, this)); }
  /** A clip by name; '~name' is the same in the mirror. */
  play(name, { speed = 1, fade = .09, hold = false, at = 0, loop } = {}) {
    let c = this.clips[name]; if (!c && name[0] === '~' && this.def.clips[name.slice(1)]) c = this.clips[name] = compile(this.def.clips[name.slice(1)], this, true); if (!c) return null; if (!c.add) for (const l of this.layers) if (!l.c.add) l.out = Math.min(l.out ?? 9, (c.fade ?? fade) * 1.6);
    const L = { c, name, t: at, w: 0, speed, fade: c.fade ?? fade, out: null, hold: hold || c.hold, loop: loop ?? c.loop }; this.layers.push(L); if (!c.idle) { this.rest = 2 + Math.random() * 4; } return L;
  }
  one(name) { const L = (this.kinds ||= {})[name] ||= Object.keys(this.clips).filter((k) => k[0] !== '~' && k.replace(/\d+$/, '') === name); return L[Math.floor(Math.random() * L.length)] || null; }
  stop(fade = .15) { for (const l of this.layers) l.out = Math.min(l.out ?? 9, fade); }
  playing(name) { const l = this.layers[this.layers.length - 1]; return l && l.out === null && (!name || l.name === name) ? l : null; }
  kick(dx, dz, s) { const c = Math.cos(this.st.yaw), n = Math.sin(this.st.yaw); this.k[3] += (dx * n + dz * c) * s * 12; this.k[4] += (dx * c - dz * n) * s * 12; }

  add(c, x, y = 0, z = 0) { const i = this.ci[c] * 3; if (i >= 0) { this.cur[i] += x; this.cur[i + 1] += y; this.cur[i + 2] += z; } }

  /** How it moves, seen from itself: speed, how fast it turns, how hard it pushes off. */
  sense(dt, st) {
    this.dt_ = dt; const s = this.st, sc = st.scale || 1, cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), vx = ((st.vx || 0) * cy - (st.vz || 0) * sy) / sc, vz = ((st.vx || 0) * sy + (st.vz || 0) * cy) / sc; this.fresh = s.yaw0 === undefined; this.t += dt * (this.def.tempo || 1); this.events.length = 0;
    this.yv = this.fresh || dt <= 1e-4 ? 0 : clamp(wrap(st.yaw - s.yaw0) / dt, -12, 12); s.yaw0 = st.yaw; this.vx = vx; this.vz = vz; this.sp = Math.hypot(vx, vz); const A = this.acc, h = Math.min(dt, .034), k = 1 - Math.exp(-7 * h); if (this.fresh) { A[0] = vx; A[1] = vz; A[2] = A[3] = 0; this.bend[0] = this.bend[1] = 0; }
    A[2] += ((vx - A[0]) - A[2]) * (1 - Math.exp(-14 * h)); A[3] += ((vz - A[1]) - A[3]) * (1 - Math.exp(-14 * h)); A[0] += (vx - A[0]) * k; A[1] += (vz - A[1]) * k; const Q = this.bend; Q[1] += ((this.yv - Q[0]) * 90 - Q[1] * 17) * h; Q[0] += Q[1] * h;                         // the turn, as the spine feels it
    if (st.look !== null && st.look !== undefined && !st.still) { const a = wrap(st.look - st.yaw), m = Math.abs(a) > 2.4 ? 0 : clamp(a, -1.25, 1.25) / DEG; this.look += (m - this.look) * (1 - Math.exp(-6 * dt)); } else this.look *= Math.exp(-3 * dt);
    this.cur.set(this.base); this.cw.fill(0); s.x = st.x; s.y = st.y || 0; s.z = st.z; s.yaw = st.yaw; s.scale = sc;
  }

  /** Clips, laid over what the gait has made. */
  act(dt, mw) {
    const { layers: Ls, cur, base, cw } = this;
    for (let q = Ls.length - 1; q >= 0; q--) {
      const L = Ls[q], pt = L.t, C = L.c; L.t += dt * L.speed; if (L.out === null) for (const e of C.ev) if (e[0] >= pt && e[0] < L.t) this.events.push(e[1]);
      if (C.loop && L.loop !== false && L.t >= C.dur) L.t %= C.dur; else if (L.t >= C.dur && !L.hold && L.out === null) L.out = C.out ?? .2; if (C.idle && L.out === null && (mw > .15 || this.look > 3 || this.look < -3 || this.k[0] ** 2 + this.k[1] ** 2 > 4)) L.out = .25; L.w = Math.min(1, L.w + dt / L.fade); if (L.out !== null) { L.out -= dt; L.ow = L.ow ?? Math.max(.02, L.out + dt); if (L.out <= 0) Ls.splice(q, 1); }
    }
    for (const L of Ls) {
      const C = L.c, w0 = L.w * (L.out !== null ? clamp(L.out / L.ow) : 1), ww = ease(w0);
      for (const k of C.tracks) {
        const low = this.low[k.c] && !C.full, w = low ? ww * (1 - mw * .92) : ww; if (w <= 0) continue; const n = k.t.length, i = k.c * 3; let j = 0; while (j < n - 1 && L.t >= k.t[j + 1]) j++; const a = j < n - 1 && L.t > k.t[j] ? k.e[j + 1]((L.t - k.t[j]) / (k.t[j + 1] - k.t[j])) : 0;
        for (let c = 0; c < 3; c++) { const v0 = k.v[j * 3 + c], v = j < n - 1 ? v0 + (k.v[j * 3 + 3 + c] - v0) * a : v0; cur[i + c] = C.add ? cur[i + c] + v * w : lerp(cur[i + c], (this.kind[k.c] === 1 ? 0 : base[i + c]) + v, w); } cw[k.c] = cw[k.c] + (1 - cw[k.c]) * w;
      }
    }
    const K = this.k, h = Math.min(dt, .034); for (let c = 0; c < 2; c++) { K[c + 3] += (-K[c] * 170 - K[c + 3] * 15) * h; K[c] = clamp(K[c] + K[c + 3] * h, -38, 38); }
  }

  /** Something to do while there is nothing to do. */
  fidget(dt, mw, st) {
    const I = this.def.idles; if (!I || st.still || dt <= 0) return; if (mw > .05 || this.layers.some((l) => !l.c.add) || Math.abs(this.look) > 3) { this.rest = Math.max(this.rest, 1.2); return; } this.rest -= dt; if (this.rest > 0) return; this.rest = 2.5 + Math.random() * 5; const n = I[Math.floor(Math.random() * I.length)]; this.play(Math.random() < .5 ? n : '~' + n, { speed: .9 + Math.random() * .2 });
  }

  // ---- bones
  eul(i, x = 0, y = 0, z = 0) { const c = this.ci[this.names[i]] * 3, u = this.cur; qEuler(this.lq, i * 4, u[c] + x, u[c + 1] + y, u[c + 2] + z); }
  /** Where a bone is, from its parent. */
  place(i) { const { wp, wq, rp, tp } = this, p = this.par[i], a = i * 3; if (p < 0) { wp[a] = rp[a] + tp[a]; wp[a + 1] = rp[a + 1] + tp[a + 1]; wp[a + 2] = rp[a + 2] + tp[a + 2]; return; } const s = this.sc[p]; qRot(wp, a, wq, p * 4, (rp[a] + tp[a]) * s, (rp[a + 1] + tp[a + 1]) * s, (rp[a + 2] + tp[a + 2]) * s); wp[a] += wp[p * 3]; wp[a + 1] += wp[p * 3 + 1]; wp[a + 2] += wp[p * 3 + 2]; }
  turn(i) { const p = this.par[i]; if (p < 0) for (let c = 0; c < 4; c++) this.wq[i * 4 + c] = this.lq[i * 4 + c]; else qMul(this.wq, i * 4, this.wq, p * 4, this.lq, i * 4); }
  fk(i) { this.place(i); this.turn(i); }
  /** A bone told where to point, (dx, dy, dz), and where its inner side looks; both as the creature sees them. */
  aim(i, dx, dy, dz, cx, cy, cz) { const { F0, wq, lq } = this; frameQ(T, 0, dx, dy, dz, cx, cy, cz); T[4] = -F0[i * 4]; T[5] = -F0[i * 4 + 1]; T[6] = -F0[i * 4 + 2]; T[7] = F0[i * 4 + 3]; qMul(wq, i * 4, T, 0, T, 4); this.local(i); }
  local(i) { const p = this.par[i]; if (p < 0) for (let c = 0; c < 4; c++) this.lq[i * 4 + c] = this.wq[i * 4 + c]; else qInvMul(this.lq, i * 4, this.wq, p * 4, this.wq, i * 4); }
  /** What two bones need to know to reach: a hip or shoulder, k knee or elbow, f the end; pole: which way it bends when it stands straight. */
  limb(a, k, f, pole) {
    const R = this.rw, P = (i) => [R[i * 3], R[i * 3 + 1], R[i * 3 + 2]], h = P(a), e = P(k), w = P(f), d = [w[0] - h[0], w[1] - h[1], w[2] - h[2]], L = Math.hypot(...d), u = d.map((x) => x / L), hk = [e[0] - h[0], e[1] - h[1], e[2] - h[2]], t = hk[0] * u[0] + hk[1] * u[1] + hk[2] * u[2], q = [hk[0] - u[0] * t, hk[1] - u[1] * t, hk[2] - u[2] * t], l = Math.hypot(...q), pl = l < L * .02 ? pole : q.map((x) => x / l), o = { l1: Math.hypot(...hk), l2: Math.hypot(w[0] - e[0], w[1] - e[1], w[2] - e[2]), n: [u[1] * pl[2] - u[2] * pl[1], u[2] * pl[0] - u[0] * pl[2], u[0] * pl[1] - u[1] * pl[0]], q: new Float64Array(8), r: new Float64Array(8) };
    frameN(o.r, 0, ...hk, ...o.n); frameN(o.r, 4, w[0] - e[0], w[1] - e[1], w[2] - e[2], ...o.n); for (let c = 0; c < 3; c++) { o.r[c] *= -1; o.r[4 + c] *= -1; } return o;
  }
  /** Two bones reaching from (hx..) for a point (tx..), hinged about (nx..): a hinge never flips over, a direction to bend towards does. The turns of both go to L.q. */
  reach(L, hx, hy, hz, tx, ty, tz, nx, ny, nz) {
    let dx = tx - hx, dy = ty - hy, dz = tz - hz, d = Math.hypot(dx, dy, dz) || 1e-5; const mx = (L.l1 + L.l2) * .9975, mn = Math.max(Math.abs(L.l1 - L.l2) * 1.03 + 1e-4, (L.l1 + L.l2) * (L.near || 0)), D = clamp(d, mn, mx); dx /= d; dy /= d; dz /= d; const a = (L.l1 * L.l1 - L.l2 * L.l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L.l1 * L.l1 - a * a)), t = nx * dx + ny * dy + nz * dz; nx -= dx * t; ny -= dy * t; nz -= dz * t; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; const qx = ny * dz - nz * dy, qy = nz * dx - nx * dz, qz = nx * dy - ny * dx;
    const kx = dx * a + qx * h, ky = dy * a + qy * h, kz = dz * a + qz * h; frameN(T, 8, kx, ky, kz, nx, ny, nz); frameN(T, 12, dx * D - kx, dy * D - ky, dz * D - kz, nx, ny, nz); qMul(L.q, 0, T, 8, L.r, 0); qMul(L.q, 4, T, 12, L.r, 4);
  }
  put(i, q, j) { for (let c = 0; c < 4; c++) this.wq[i * 4 + c] = q[j + c]; this.local(i); }
  /** Flesh has weight: a limb in the air turns no faster than this (degrees). Where it was is kept in this.was. */
  calm(i, lim, on) { const { wq, was } = this, q = i * 4; if (on && !this.fresh) { const d = Math.min(1, Math.abs(wq[q] * was[q] + wq[q + 1] * was[q + 1] + wq[q + 2] * was[q + 2] + wq[q + 3] * was[q + 3])); if (d < Math.cos(lim * DEG * .5)) { const a = 2 * Math.acos(d) / DEG; for (let c = 0; c < 4; c++) T[60 + c] = wq[q + c]; for (let c = 0; c < 4; c++) wq[q + c] = was[q + c]; mix4(wq, q, T, 60, lim / a); this.local(i); } } for (let c = 0; c < 4; c++) was[q + c] = wq[q + c]; }

  /** One spring bone: its end is a weight with inertia that wants to be where the pose says. */
  dangle(S, dt) {
    const li = Math.max(this.limp || 0, this.slack || 0), SK = S.k * (1 - .85 * li), SG = S.g + 2.2 * li, cs = li ? Math.cos(Math.min(1.35, Math.acos(S.cs) + .7 * li)) : S.cs, sn = li ? Math.sqrt(1 - cs * cs) : S.sn;                                             // limp, when it lies dead: nothing holds the tail or the ears up any more
    const { wq, wp, lq, st } = this, i = S.i, p = this.par[i], q = i * 4, sc = st.scale, cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), LS = S.L * sc, P = S.p, Q = S.q; const up = this.sprOf[p] >= 0 ? this.kq : wq; qMul(this.kq, q, up, p * 4, lq, q); qRot(T, 20, this.kq, q, S.v[0], S.v[1], S.v[2]);   // wants what the pose wants, not what its shaken parent does: a chain of springs that follow each other is a whip
    const ox = wp[i * 3], oy = wp[i * 3 + 1], oz = wp[i * 3 + 2], bx = st.x + (ox * cy + oz * sy) * sc, by = st.y + oy * sc, bz = st.z + (oz * cy - ox * sy) * sc, dx = T[20] * cy + T[22] * sy, dy = T[21], dz = T[22] * cy - T[20] * sy;
    if (!S.on || (P[0] - bx) ** 2 + (P[1] - by) ** 2 + (P[2] - bz) ** 2 > (LS * 3 + .3) ** 2) { S.on = true; S.b = [bx, by, bz]; P[0] = bx + dx * LS; P[1] = by + dy * LS; P[2] = bz + dz * LS; Q[0] = Q[1] = Q[2] = 0; } const N = dt > .02 ? 2 : 1, h = Math.min(dt, .05) / N, dr = Math.exp(-S.d * h), B = S.b, u = 1 / Math.max(dt, 1e-4), vx = (bx - B[0]) * u, vy = (by - B[1]) * u, vz = (bz - B[2]) * u, w = wob(this.t * .9 + i * .13) * S.wind * LS * (1 - li);
    for (let m = 0; m < N && h > 1e-4; m++) {                                                        // Q is its speed, so that uneven frames do not make it wild
      const ax = P[0], ay = P[1], az = P[2], left = (N - m) * h; for (let c = 0; c < 3; c++) { const go = c === 0 ? vx : c === 1 ? vy : vz, want = (c === 0 ? bx + dx * LS : c === 1 ? by + dy * LS : bz + dz * LS) - go * left, f = (want - P[c]) * SK * 14 + (c === 1 ? -SG * LS * 9 : w * 9), v = go * .93;                  // what it hangs on has moved on: the pull is measured from where that was, or every tail would be driven forwards by its own speed
        Q[c] = v + (Q[c] + f * h - v) * dr; P[c] += Q[c] * h; }
      const ex = P[0] - bx, ey = P[1] - by, ez = P[2] - bz, l = Math.hypot(ex, ey, ez) || 1; P[0] = bx + ex / l * LS; P[1] = by + ey / l * LS; P[2] = bz + ez / l * LS; Q[0] = (P[0] - ax) / h; Q[1] = (P[1] - ay) / h; Q[2] = (P[2] - az) / h;
    } B[0] = bx; B[1] = by; B[2] = bz;
    const mx = P[0] - bx, my = P[1] - by, mz = P[2] - bz; T[24] = mx * cy - mz * sy; T[25] = my; T[26] = mx * sy + mz * cy; unit3(T, 24); const dt0 = T[24] * T[20] + T[25] * T[21] + T[26] * T[22];
    if (dt0 < cs) { let ex = T[24] - T[20] * dt0, ey = T[25] - T[21] * dt0, ez = T[26] - T[22] * dt0; const l = sn / (Math.hypot(ex, ey, ez) || 1); T[24] = T[20] * cs + ex * l; T[25] = T[21] * cs + ey * l; T[26] = T[22] * cs + ez * l; P[0] = bx + (T[24] * cy + T[26] * sy) * LS; P[1] = by + T[25] * LS; P[2] = bz + (T[26] * cy - T[24] * sy) * LS; for (let c = 0; c < 3; c++) Q[c] = (c === 0 ? vx : c === 1 ? vy : vz) + (Q[c] - (c === 0 ? vx : c === 1 ? vy : vz)) * .5; }            // as far as it bends
    const lo = st.y + S.r * sc; if (P[1] < lo && by > lo - LS * .7) { P[1] = lo; const back = LS * .4, hx = P[0] - bx - sy * back, hz = P[2] - bz - cy * back, l = Math.hypot(hx, hz) || 1e-4, r = Math.sqrt(Math.max(0, LS * LS - (by - lo) ** 2)); P[0] = bx + hx / l * r; P[2] = bz + hz / l * r; const X = P[0] - bx, Y = P[1] - by, Z = P[2] - bz; T[24] = X * cy - Z * sy; T[25] = Y; T[26] = X * sy + Z * cy; unit3(T, 24); }
    T[28] = -wq[p * 4]; T[29] = -wq[p * 4 + 1]; T[30] = -wq[p * 4 + 2]; T[31] = wq[p * 4 + 3]; qRot(T, 32, T, 28, T[24], T[25], T[26]); qRot(T, 36, lq, q, S.v[0], S.v[1], S.v[2]); qArc(T, 40, T[36], T[37], T[38], T[32], T[33], T[34]); qMul(T, 44, T, 40, lq, q); for (let c = 0; c < 4; c++) lq[q + c] = T[44 + c];         // keeps whatever twist the pose gave it
  }

  /** Give the skeleton to the picture. */
  show(st) {
    const B = this.o.bones, { lq, rp, tp, sc, sv, n } = this; for (let i = 0; i < n; i++) { const q = i * 4, a = i * 3, b = B[i]; b.quaternion.set(lq[q], lq[q + 1], lq[q + 2], lq[q + 3]); if (tp[a] || tp[a + 1] || tp[a + 2] || b.moved) { b.position.set(rp[a] + tp[a], rp[a + 1] + tp[a + 1], rp[a + 2] + tp[a + 2]); b.moved = true; } if (sv) b.scale.set(sv[a], sv[a + 1], sv[a + 2]); else if (sc[i] !== 1 || b.scale.x !== 1) b.scale.setScalar(sc[i]); }
    const r = this.o.root, s = st.scale || 1; r.position.set(st.x, st.y || 0, st.z); r.rotation.set(0, st.yaw, 0); r.scale.setScalar(s);
  }
  /** World position of a bone's origin, or of a named point ('mouth'). */
  at(name, v = new THREE.Vector3()) { const pt = this.o.points[name]; if (pt) { this.o.root.updateMatrixWorld(true); return pt.getWorldPosition(v); } const i = (this.id[name] ?? this.id.chest ?? 0) * 3, s = this.st, c = Math.cos(s.yaw), n = Math.sin(s.yaw), x = this.wp[i] * s.scale, z = this.wp[i + 2] * s.scale; return v.set(s.x + x * c + z * n, s.y + this.wp[i + 1] * s.scale, s.z + z * c - x * n); }
}

// ------------------------------------------------------------------------------------------------ feet that stay where they are put
/** How far a paw has got in its swing: picks up speed over the first part r, travels, sets down over the last. The longer the stride the shorter r, or the paw would fly out in front of what the leg can reach. */
const swing = (s, r) => { const v = 1 / (1 - r); return s < r ? v * s * s / (2 * r) : s > 1 - r ? 1 - v * (1 - s) ** 2 / (2 * r) : v * (s - r / 2); };
/** Mixed into whatever walks: this.feet = [{x, y, z rest place, ...}]. */
export class Walker extends Beast {
  foot(x, y, z, o = {}) { return { x, y, z, px: 0, pz: 0, py: 0, yaw: 0, fx: 0, fz: 0, fyaw: 0, s: 1, up: 0, lift: 0, out: new Float64Array(4), ...o }; }
  /** Where its spot lies in the world when the body stands at (x, z, yaw). */
  spot(f, x, z, yaw, o, w = 1) { const c = Math.cos(yaw), s = Math.sin(yaw), k = this.st.scale, X = (f.x * w + (f.sx || 0)) * k, Z = (f.z + (f.sz || 0)) * k * (1 - (this.tuck || 0) * this.moveW); o[0] = x + X * c + Z * s; o[1] = z + Z * c - X * s; }
  /** G: {off, duty, T: seconds of one round, lift, narrow}; go: is it under way. */
  tread(dt, st, G, dph, go) {
    const s = this.st, vx = st.vx || 0, vz = st.vz || 0, F = this.feet, S = s.scale, LL = this.H * S; let air = 0; for (const f of F) if (f.s < 1) air++;
    F.forEach((f, i) => {
      if (this.fresh || (f.px - s.x) ** 2 + (f.pz - s.z) ** 2 > (LL * 4 + Math.hypot(f.x, f.z) * S) ** 2) { this.spot(f, s.x, s.z, s.yaw, T); f.px = T[0]; f.pz = T[1]; f.yaw = s.yaw; f.s = 1; f.up = 0; }
      const duty = G.duty[f.hind ? 0 : 1], p = frac(this.ph + G.off[i]); f.p = p;
      if (f.s >= 1) {
        let lift = 0; if (go) { if ((p >= duty && p < duty + (1 - duty) * .55) || (p > duty * .72 && p < duty && f.over > .05)) lift = G.lift[f.hind ? 0 : 1]; } else if (!f.held) { this.spot(f, s.x, s.z, s.yaw, T); const e = Math.hypot(T[0] - f.px, T[1] - f.pz) / LL, y = Math.abs(wrap(f.yaw - s.yaw)), mate = F[f.mate ?? i], w = Math.abs(this.yv); if ((e > (this.def.ease ? .06 : .09) || y > .42) && (air === 0 || (air === 1 && mate.s < 1 && mate !== f) || e > .6)) { lift = .07 + Math.min(.12, e * .25); air++; f.quick = (.09 + .17 * Math.sqrt(this.H)) / (1 + w * .12); } }          // turning on the spot: the faster it comes round, the quicker the steps, one diagonal after the other
        if (lift) { f.s = 0; f.fx = f.px; f.fz = f.pz; f.fyaw = f.yaw; f.lift = lift; f.free = !go; f.tx = undefined; }
      }
      if (f.s < 1) {
        const quick = f.quick || .22, rem = p > duty * .5 ? 1 - p : 0, left = go ? rem * G.T : (1 - f.s) * quick; f.s = Math.min(1, f.s + (go ? clamp((1 - f.s) * dph / Math.max(rem, dph, 1e-5), dt / .8, dt / .10) : dt / quick)); const mid = go ? duty * G.T * (G.lead ?? .5) : Math.min(1, Math.abs(this.yv)) * quick * .8, Y = s.yaw + clamp(this.yv * (left + mid), -.7, .7), mv = (go ? this.moveW : 0) * (f.under || 0) * S; this.spot(f, s.x + vx * (left + mid) + Math.sin(Y) * mv, s.z + vz * (left + mid) + Math.cos(Y) * mv, Y, T, go ? G.narrow ?? 1 : 1);      // it lands when its turn comes, however early it left
        if (f.tx === undefined) { f.tx = T[0]; f.tz = T[1]; } else { const k = 1 - Math.exp(-14 * dt); f.tx += (T[0] - f.tx) * k; f.tz += (T[1] - f.tz) * k; }
        const e = swing(f.s ** (f.hind ? .95 : .9), clamp(.6 * LL / (Math.hypot(f.tx - f.fx, f.tz - f.fz) + 1e-4), .13, .5)); f.px = lerp(f.fx, f.tx, e); f.pz = lerp(f.fz, f.tz, e); f.yaw = f.fyaw + wrap(Y - f.fyaw) * e; f.up = f.s >= 1 ? 0 : Math.sin(Math.PI * f.s ** .82) ** 1.15 * f.lift; if (f.s >= 1) { f.land = 4; this.events.push(i & 1 ? 'stepR' : 'stepL'); }
      }
      const dx = (f.px - s.x) / S, dz = (f.pz - s.z) / S, c = Math.cos(s.yaw), n = Math.sin(s.yaw), o = f.out; o[0] = dx * c - dz * n; o[1] = f.y + f.up * this.H; o[2] = dx * n + dz * c; o[3] = wrap(f.yaw - s.yaw);
    });
  }
}

// ------------------------------------------------------------------------------------------------ on four legs
const UNDER = [-.05, -.04], LEGS = [['L', 1], ['R', 1], ['L', 0], ['R', 0]];                                          // HL HR FL FR, as the gaits count them
export class Quad extends Walker {
  constructor(inst, def, model) {
    super(inst, def, model, { pFL: 2, pFR: 2, pHL: 2, pHR: 2, tFL: 0, tFR: 0, tHL: 0, tHR: 0, lie: 0 }); const I = this.id, W = this.rw; this.trunk = this.names.map((x, i) => i).filter((i) => /^(hips|spine|spine2|chest|neck|neck2|head)$/.test(this.names[i])); this.after = this.names.map((x, i) => i).filter((i) => !this.trunk.includes(i) && !/^(clav|arm|fore|hand|paw|thigh|shin|hock|foot)[LR]$/.test(this.names[i]));
    this.low = this.ch.map((c) => c === 'root' || /^([pt][FH][LR]|lie)$/.test(c)); this.feet = LEGS.map(([s, hind], n) => {
      const b = (hind ? ['thigh', 'shin', 'hock', 'foot'] : ['arm', 'fore', 'hand', 'paw']).map((x) => I[x + s]), [a, k, w, f] = b, tip = this.tip[f], S = soleOf(model, f, W[f * 3 + 1], W[f * 3 + 2], Math.hypot(tip[0], tip[2]));
      return this.foot(W[f * 3], W[f * 3 + 1] - clamp(S.y, -.03 * this.H, .03 * this.H), W[f * 3 + 2], { hind, b, clav: hind ? -1 : I['clav' + s], L: this.limb(a, k, w, [0, 0, hind ? 1 : -1]), v: [W[w * 3] - W[f * 3], W[w * 3 + 1] - W[f * 3 + 1], W[w * 3 + 2] - W[f * 3 + 2]], S, c: this.ci['p' + (hind ? 'H' : 'F') + s] * 3, ci: this.ci['p' + (hind ? 'H' : 'F') + s], ct: this.ci['t' + (hind ? 'H' : 'F') + s] * 3, mate: [3, 2, 1, 0][n], th: 0, back: W[f * 3 + 2] - W[a * 3 + 2], sg: s === 'L' ? 1 : -1 });
    });
    this.gw = def.gaits.map((g, i) => (i ? 0 : 1)); this.g = 0; this.pit = 0; this.dropY = 0; this.span = Math.abs(W[I.chest * 3 + 2] - W[I.hips * 3 + 2]); this.nT = this.tails.length;
    // the ribs widen: which bones, and what hangs on them and must not widen with them
    const rib = { spine: [1, .8], spine2: [1.15, .6], chest: [.9, .3] }; this.ribs = this.names.map((n, i) => [i, this.par[i], rib[n], rib[this.names[this.par[i]]]]).filter((x) => x[2] || x[3]);
  }

  /** Standing is not nothing. Everything here is laid under the clips, for whoever stands; what a beast says of itself (beasts.js):
   *  breath: how fast, radians a second · ribs: how much they widen, .035 of the body · heave: { hump, piston } shoulder blades that rise with each breath, and by turns, in leg lengths
   *  ease: { T: [9, 18] seconds until the weight goes over to the other side, rest: [out, forward] where the resting hind paw is put, tip: [long bone, paw] how it stands on its toes, lean, drop: the pelvis over the leg that carries and down on the one that rests, fore: [L forward, R forward], wide }
   *  hunt: { low, bob, T, weave }: a head carried low that dips to the scent, and goes from side to side while the eyes stay on what they look at · wander: how far it looks round · ear: how lively the ears are
   *  sway: { a, b, T, lag, lift, gust }: the tail, degrees a bone at the root and at the tip, seconds of a round, how much later each bone is than the last, how much of it comes and goes */
  live(dt, mw, st, add) {
    const D = this.def, H = this.H, h = Math.min(dt, .034), rnd = Math.random, k = (a) => 1 - Math.exp(-a * dt), t = this.t, slow = .55 + .6 * Math.sqrt(H), on = st.still ? 0 : 1 - (this.limp || 0), calm = (1 - mw) * on, L = this.lv ||= { p: rnd(), puff: 0, y: 0, vy: 0, x: 0, vx: 0, ty: 0, tx: 0, w: rnd() * 2, ears: [0, 1].map(() => ({ x: 0, v: 0, to: 0, w: .5 + rnd() * 3 })), side: rnd() < .5 ? 1 : -1, wait: 3 + rnd() * 8, at: 9, q: [0, 0] };
    // breath: in quickly, out slowly, a rest; after a run faster and deeper, and it takes a while to come back
    L.puff += ((this.run * mw) - L.puff) * k(this.run * mw > L.puff ? .5 : .16); L.p += dt * (D.tempo || 1) * (D.breath || 2.1) / TAU * (1 + L.puff * 1.1); const r = this.breath = respire(L.p) * on, m = (r - .42) * 2 * calm; this.wide = 1 + (D.ribs ?? .035) * (1 + L.puff * .5) * r; add('root', wob(t * .23 + this.seed) * .008 * calm, (r - .42) * .010 * on, 0); add('spine2', m * .8); add('chest', -m * 1.1); add('neck', m * .8); add('head', -m * .4);
    const U = D.heave; for (const f of this.feet) if (!f.hind) f.hv = U ? H * on * ((U.hump || 0) * (1 - r) + (U.piston || 0) * calm * (.5 + .5 * f.sg * Math.sin(L.p * Math.PI))) : 0;                          // one shoulder up with this breath, the other with the next
    // where it looks: the head goes there at once and stays, it does not swim about; an ear has gone before it
    if ((L.w -= dt) <= 0) { const a = D.wander ?? 15, home = rnd() < .38; L.ty = home ? (rnd() - .5) * a * .5 : (rnd() < .5 ? -1 : 1) * (.45 + rnd() * .55) * a * 1.5; L.tx = (rnd() - .5) * a * .6; L.w = (.9 + rnd() * 3.4) * slow; if (!home) { const e = L.ears[L.ty > 0 ? 0 : 1]; e.to = -.35; e.w = .5 + rnd(); } }
    const eye = Math.abs(this.look) < 3 ? 1 : 0, w0 = 8 / slow; for (const [x, vx, to] of [['y', 'vy', L.ty], ['x', 'vx', L.tx]]) { L[vx] += ((to * eye - L[x]) * w0 * w0 - 1.7 * w0 * L[vx]) * h; L[x] += L[vx] * h; } const ly = (L.y + wob(t * .37 + this.seed) * (D.wander ?? 15) * .12 * eye) * calm, lx = L.x * calm; add('chest', 0, ly * .08); add('neck', lx * .3, ly * .34); add('head', lx * .7, ly * .60, ly * .14);
    // each ear for itself
    if (this.id.earL !== undefined) { const a = D.ear ?? 1; L.ears.forEach((e, i) => { if ((e.w -= dt) <= 0) { if (e.to) { e.to = 0; e.w = (.6 + rnd() * 3.6) * slow; } else if (rnd() < .3) { e.to = 1.15; e.w = .07; } else { e.to = .4 + rnd() * .6; e.w = .4 + rnd() * 1.8; } } e.v += ((e.to - e.x) * 520 - e.v * 24) * h; e.x += e.v * h; const s = i ? -1 : 1, x = e.x * a * on * (1 - .7 * mw); add(i ? 'earR' : 'earL', x * 4, x * 30 * s, -x * 13 * s); }); }
    const P = D.hunt; if (P) { const u = frac(t / P.T + this.seed), dip = (a, b, c) => sstep(a, b, u) * (1 - sstep(b, c, u)), d = dip(.04, .13, .34) + .6 * dip(.40, .47, .62), v = wob(t * .34 + this.seed + 9) * (P.weave || 0) * calm, n2 = this.id.neck2 !== undefined, x = (P.low + P.bob * d) * calm; add('neck', x * (n2 ? .6 : 1), v * (n2 ? .6 : 1)); if (n2) add('neck2', x * .4, v * .4); add('head', -(P.low * .62 + P.bob * .85 * d) * calm, -v * .95, -v * .15); }
    const Y = D.sway; if (Y) { const n = this.nT, g = Y.gust || 0, e = on * (1 - .6 * mw) * (1 - g + g * sstep(-.15, .45, wob(t * .24 + this.seed * 3))); for (let i = 0; i < n; i++) { const u = i / Math.max(1, n - 1), q = TAU * t / Y.T - i * (Y.lag ?? .7); add('tail' + (i + 1), Math.sin(q * .5 + 1) * (Y.lift || 0) * (.4 + u) * e, (Y.a + (Y.b - Y.a) * u ** 1.4) * Math.sin(q) * e); } }
    // the weight: three legs carry, one rests; after a while the resting leg is put under the body again, and the other one has its turn. With somebody before it no beast rests a leg
    const Z = D.ease; if (!Z) return; const free = calm > .6 && !this.layers.some((l) => !l.c.add && !l.c.idle), easy = free && (st.look === null || st.look === undefined); L.at += dt; if (free && (L.wait -= dt) <= 0) { const [a, b] = Z.T || [9, 18]; L.side = -L.side; L.wait = a + rnd() * (b - a); L.at = 0; }
    const go = this.go, turn = 1.1 * slow, R0 = Z.rest || [0, .10]; this.feet.forEach((f, i) => { if (!f.hind) { f.sx = (Z.wide || 0) * f.sg * H * !go; f.sz = (Z.fore?.[i - 2] || 0) * H * !go; return; } const me = L.side === f.sg && L.at > turn, q = L.q[i] += ((me && easy && f.s >= 1 ? 1 : 0) - L.q[i]) * k((me && easy ? 2.4 : 5) / slow); f.sx = go ? 0 : ((Z.wide || 0) + (me ? R0[0] : 0)) * f.sg * H; f.sz = go ? 0 : (me ? R0[1] : Z.back || 0) * H; if (Z.tip) add(i ? 'tHR' : 'tHL', Z.tip[0] * q, Z.tip[1] * q); });
    const c = (L.c = (L.c || 0) + ((free ? (L.at < turn ? 0 : L.side) : 0) - (L.c || 0)) * k(2.2 / slow)) * calm, dr = Z.drop ?? 3; add('root', -c * (Z.lean ?? .04), -Math.abs(c) * (Z.sink ?? .008), 0); add('hips', 0, c * dr * .5, -c * dr); add('spine', 0, 0, c * dr * .4); add('spine2', 0, -c * dr * .4, c * dr * .5); add('chest', 0, -c * dr * .3, c * dr * .45); add('neck', 0, 0, -c * dr * .3);
  }

  show(st) {
    super.show(st); if (this.sv) return; const w = this.wide || 1, B = this.o.bones, { rp, tp } = this, d = w - 1;
    for (const [i, p, me, up] of this.ribs) { const b = B[i], x = 1 + (me ? d * me[0] : 0), y = 1 + (me ? d * me[1] : 0), X = 1 + (up ? d * up[0] : 0), Y = 1 + (up ? d * up[1] : 0), s = this.sc[i]; b.scale.set(s * x / X, s * y / Y, s); if (up) { b.position.x = (rp[i * 3] + tp[i * 3]) / X; b.position.y = (rp[i * 3 + 1] + tp[i * 3 + 1]) / Y; b.moved = true; } }          // what hangs on the ribs takes back what it was given: shoulders, neck and head stay as they are
  }

  update(dt, st) {
    const D = this.def, gs = D.gaits, H = this.H, h = Math.min(dt, .034); this.sense(dt, st); const { sp, cur, k: K } = this, t = this.t, A = this.acc, add = (c, x, y, z) => this.add(c, x, y, z), still = !!st.still;
    // ---- which gait, and where in it
    while (this.g < gs.length - 1 && sp > gs[this.g].to * 1.06) this.g++; while (this.g > 0 && sp < gs[this.g - 1].to * .92) this.g--; let sum = 0; for (let i = 0; i < gs.length; i++) { this.gw[i] += ((i === this.g ? 1 : 0) - this.gw[i]) * (1 - Math.exp(-(this.fresh ? 999 : 9) * dt)); sum += this.gw[i]; }
    const G = this.G ||= { off: [0, 0, 0, 0], duty: [0, 0], lift: [0, 0], fold: [0, 0], under: [0, 0] }; G.off.fill(0); G.duty.fill(0); G.lift.fill(0); G.fold.fill(0); G.under.fill(0); G.narrow = G.stride = G.crouch = 0; for (let i = 0; i < gs.length; i++) { const w = this.gw[i] / sum, g = gs[i]; if (w < 1e-3) continue; for (let q = 0; q < 4; q++) G.off[q] += g.off[q] * w; for (let q = 0; q < 2; q++) { G.duty[q] += g.duty[q] * w; G.lift[q] += g.lift[q] * w; G.fold[q] += g.fold[q] * w; G.under[q] += (g.under || UNDER)[q] * w; } G.narrow += (g.narrow ?? 1) * w; G.crouch += (g.crouch || 0) * w; G.stride += g.stride * (this.def.fit && g.n === 'run' ? clamp(2.65 * (g.v * g.v / (9.8 * H)) ** .3 / g.stride, .5, 1) : 1) * H * (Math.max(sp, g.v * .35) / g.v) ** (g.exp ?? .55) * w; }
    this.go = this.go ? sp > gs[0].v * .10 : sp > gs[0].v * .16; if (still) this.go = false; const mw = this.moveW += ((this.go ? clamp(.35 + sp / gs[0].v * .8) : 0) - this.moveW) * (1 - Math.exp(-(this.fresh ? 999 : 9) * dt)); this.run = 1 - this.gw[0] / sum; G.T = G.stride / Math.max(sp, .02); const dph = this.go ? sp * dt / G.stride : 0; this.ph = frac(this.ph + dph);
    for (const f of this.feet) f.under = G.under[f.hind ? 0 : 1] * H - f.back;                       // walking, the middle of a step lies under the joint that carries it, not where the paw happened to rest
    // ---- standing: breath, small looks about
    this.live(dt, mw, st, add);
    // ---- the gait in the back
    let y = 0, pitch = 0, roll = 0, hy = 0, fx = 0, nod = 0, sway = 0, bow = 0, tl = 0, er = 0; const p = this.ph; for (let i = 0; i < gs.length; i++) { const w = this.gw[i] / sum * mw, g = gs[i]; if (w < 1e-3) continue; y += hum(g.y, p) * w; pitch += (hum(g.pitch, p) + (g.lean || 0)) * w; roll += hum(g.roll, p) * w; hy += hum(g.yaw, p) * w; fx += (hum(g.flex, p) + (g.arch || 0)) * w; nod += (hum(g.nod, p) + (g.neck || 0)) * w; sway += hum(g.sway, p) * w; bow += (g.head || 0) * w; tl += ((g.tail || 0) + hum(g.tailb, p)) * w; er += (g.ears || 0) * w; }
    add('root', sway, y, -A[3] * .05); add('hips', pitch - A[3] * 1.1, hy, roll + A[2] * 1.2); add('spine', 0, -hy * .7, -roll * .5); add('spine2', 0, -hy * .5, -roll * .5); add('chest', 0, -hy * .5, -roll * .55); add('flex', fx); add('neck', nod * .5 + bow * .5); add('neck2', bow * .3); add('head', nod * .5, hy * .4, roll * .4); add('tail', tl); if (er && this.id.earL !== undefined) { add('earL', 0, 34 * er, -12 * er); add('earR', 0, -34 * er, 12 * er); }
    // ---- turning: the spine goes into the bend, the body leans, the tail swings out
    const b = clamp(this.bend[0] * (D.bend ?? 7), -34, 34), lean = clamp(this.bend[0] * sp * (D.bank ?? 1.1), -16, 16); add('hips', 0, -b * .30, -lean); add('flex', 0, b * .85); add('neck', 0, b * .25, lean * .3); add('head', 0, b * .28, lean * .5); add('tail', 0, -b * 1.2);
    if (!D.noLook) { const l = this.look - clamp(b, -Math.abs(this.look), Math.abs(this.look)) * .3; if (this.id.neck2 !== undefined) { add('neck', 0, l * .30); add('neck2', 0, l * .28); add('head', 0, l * .40); } else { add('neck', 0, l * .45); add('head', 0, l * .5); } }
    D.pose?.(this, st, dt, add, mw); this.fidget(dt, mw, st); this.act(dt, mw); this.limp = clamp(Math.abs(cur[this.ci.lie * 3]) / 70);
    if (K[0] ** 2 + K[1] ** 2 > .01) { add('root', K[1] * .0035, 0, K[0] * .0035); add('hips', K[0] * .15, 0, -K[1] * .22); add('flex', K[0] * .4, K[1] * .35, -K[1] * .5); add('neck', K[0] * .5, 0, -K[1] * .4); add('head', K[0] * .8, K[1] * .3, -K[1] * .7); }
    // ---- feet
    for (const f of this.feet) f.held = this.cw[f.ci] > .3; this.tread(dt, st, G, dph, this.go); this.solve(dt, st, G, mw);
  }

  /** The trunk from the pelvis forward; F: the back's own bend, shared out. */
  spine() {
    const { cur, ci, tp, id } = this, r = ci.root * 3, H = this.H, f = ci.flex * 3, a = cur[f], b = cur[f + 1], w = cur[f + 2], h = id.hips * 3; tp[h] = cur[r] * H; tp[h + 1] = cur[r + 1] * H - this.dropY; tp[h + 2] = cur[r + 2] * H; let up = 0, tw = 0;
    for (const i of this.trunk) {
      const nm = this.names[i], c = ci[nm] * 3; let x = 0, y = 0, z = 0; if (nm === 'hips') { x = -a * .5 + this.pit; } else if (nm === 'spine' || nm === 'spine2') { x = a * .36; y = b * .36; z = w * .36; } else if (nm === 'chest') { x = a * .28; y = b * .28; z = w * .28; }
      if (/^(hips|spine|spine2|chest)$/.test(nm)) { up += x + cur[c]; tw += z + cur[c + 2]; } else { const s = this.def.level ?? .8, q = id.neck2 === undefined ? (nm === 'neck' ? .45 : .55) : nm === 'neck' ? .3 : nm === 'neck2' ? .3 : .4; x = -(up - this.pit0) * s * q; z = -tw * s * q; }        // the head stays level whatever the back does
      this.eul(i, x, y, z); this.fk(i);
    }
  }

  solve(dt, st, G, mw) {
    const { wp, wq, cur, cw } = this, H = this.H; this.pit0 = 0; const goal = (f, o) => { const c = f.c, w = cw[f.ci] * sstep(0, .09, Math.hypot(cur[c], cur[c + 1], cur[c + 2]));                        // a clip that asks for nothing leaves the paw where it stands, instead of pushing it over the floor to where the model had it
      o[0] = lerp(f.out[0], f.x + cur[c] * H * f.sg, w); o[1] = lerp(f.out[1], f.y + Math.max(-.02, cur[c + 1]) * H, w); o[2] = lerp(f.out[2], f.z + cur[c + 2] * H, w); o[3] = lerp(f.out[3], 0, w); };
    // ---- let the body down where a planted leg would be too short for it; on the run hardly at all: there a paw that does not reach its mark comes down where it can
    this.spine(); let dh = 0, df = 0; const D = this.def; for (const f of this.feet) { goal(f, f.g ||= new Float64Array(4)); const g = f.g; this.cannon(f, G, mw); const a = f.b[0]; if (f.hind) this.place(a); else { this.blade(f, 0); this.place(a); } const x = g[4] - wp[a * 3], z = f.wz - wp[a * 3 + 2], X = f.wx - wp[a * 3], m = (f.L.l1 + f.L.l2) * .985, v = Math.sqrt(Math.max(H * H * .004, m * m - X * X - z * z)), over = Math.max(0, wp[a * 3 + 1] - f.wy - v) * (f.s < 1 ? sstep(.82, 1, f.s) : 1) * (1 - Math.min(1, Math.abs(cur[this.ci.lie * 3]) / 80)); f.over = over / H; if (f.hind) dh = Math.max(dh, over); else { f.want = Math.min(over, H * (D.glide ?? .11)); df = Math.max(df, over - f.want); } }
    const most = H * (this.go ? lerp(.22, .10, this.run) : .3); dh = Math.min(dh, most); df = Math.min(df, most); const give = (was, now) => (this.fresh ? now : was + (now - was) * (1 - Math.exp(-(now > was ? 34 : this.go ? 2.4 : 13) * dt))); this.dY = give(this.dY || 0, dh); this.dF = give(this.dF || 0, df); this.dP = Math.atan2(this.dF - this.dY, this.span) / DEG * .9;                     // it gives way quickly and comes up slowly: under way it carries itself just as low as its legs need, instead of bobbing at every step
     if (this.dY > 1e-4 || Math.abs(this.dP) > .02) { this.dropY = this.dY; this.pit = this.dP; this.pit0 = this.pit; this.spine(); this.dropY = 0; this.pit = 0; }
    for (const f of this.feet) { if (!f.hind) { const w = f.want + (f.hv || 0) + (f.s < 1 ? -.03 * H * Math.sin(Math.PI * f.s) * mw : 0); f.gl = this.fresh ? w : f.gl + (w - f.gl) * (1 - Math.exp(-26 * dt)); if (!this.go && f.s >= 1) f.gl = Math.max(f.gl, f.want); } this.leg(f, G, mw, dt); }
    for (const i of this.after) { const nm = this.names[i], q = this.tails.indexOf(i), c = this.ci.tail * 3; if (q >= 0) { const n = this.nT, w = q === 0 ? .45 : .55 / (n - 1), o = this.cw[this.ci.tail]; this.eul(i, cur[c] * w, cur[c + 1] * w, cur[c + 2] * w); } else this.eul(i); this.place(i); const s = this.sprOf[i]; if (s >= 0) this.dangle(this.spr[s], dt); this.turn(i); }
    this.show(st);
  }

  /** The shoulder blade: no joint holds it, it hangs in muscle. It swings with the leg and glides down the ribs to lengthen the step (g), up when the leg is carried forward. */
  blade(f, g) { const c = f.clav, q = this.id.chest * 4, W = this.wq, t = this.tp, i = c * 3; T[28] = -W[q]; T[29] = -W[q + 1]; T[30] = -W[q + 2]; T[31] = W[q + 3]; qRot(t, i, T, 28, 0, -g, 0); this.eul(c, f.cl); this.fk(c); }

  /** The long bone of the foot: how far it leans, and so where the wrist or the hock must be. */
  cannon(f, G, mw) {
    const g = f.g, H = this.H, R = this.rw, a = f.b[0] * 3, i = (f.hind ? this.id.hips : this.id.chest) * 3, hz = R[a + 2] - R[i + 2] + this.wp[i + 2], hy = R[a + 1] - R[i + 1] + this.wp[i + 1], ang = Math.atan2(hz - g[2] - (R[a + 2] - f.z), Math.max(H * .3, hy - g[1])) / DEG * (1 - Math.min(1, Math.abs(this.cur[this.ci.lie * 3]) / 80)), D = this.def, w = this.cw[f.ci], u = f.s, sw = u < 1 ? 1 : 0, lie = this.cur[this.ci.lie * 3], up = 1 - Math.min(1, Math.abs(lie) / 80);
    const bump = sw ? Math.sin(Math.PI * u ** .72) : 0, fold = (G.fold[f.hind ? 0 : 1] * (f.free ? .5 : 1)) * bump * (1 - w) + clamp((g[1] - f.y) / H * (f.hind ? 150 : 210), 0, f.hind ? 62 : 95) * w * up, reach = sw ? -14 * sstep(.6, .92, u) * (1 - w) * mw : 0; f.th = clamp(ang * (f.hind ? D.hockK ?? .75 : D.wristK ?? .85), -34, 52) + fold + reach + this.cur[f.ct]; f.cl = clamp(ang * (D.scap ?? .7), -23, 23);
    qEuler(T, 48, f.th, g[3] / DEG, lie); const roll = Math.max(0, f.th - (D.heel ?? 30)); f.pw = sw ? lerp(f.th * .9, -12 * mw, sstep(.35, .95, u)) * (1 - w) + Math.min(70, f.th * 1.1) * w : (roll * .85 * (1 - w) + Math.min(70, Math.max(0, fold) * 1.1) * w) + this.cur[f.ct + 1]; if (!sw) f.d0 = roll2(f.S.on, f.pw); const dz = (f.d0 || 0) * (1 - w) * (sw ? 1 - sstep(0, .35, u) : 1), lift = roll2(f.S.up, f.pw) + Math.sin(Math.max(0, -f.pw) * DEG) * (D.sole || 0) * H, ya = g[3];          // the heel comes up and the toes stay where they are, to the millimetre
    qRot(T, 52, T, 48, f.v[0], f.v[1], f.v[2]); f.dx = Math.sin(ya) * dz; f.dz = Math.cos(ya) * dz; f.bx = g[0] + f.dx; f.by = g[1] + lift; f.bz = g[2] + f.dz; f.wx = f.bx + T[52]; f.wy = f.by + T[53]; f.wz = f.bz + T[54]; f.cq ||= new Float64Array(8); for (let c = 0; c < 4; c++) f.cq[c] = T[48 + c]; qEuler(f.cq, 4, f.pw, g[3] / DEG, lie); g[4] = f.wx;
  }

  leg(f, G, mw, dt) {
    const { wp, wq } = this, [a, k, w, b] = f.b; this.cannon(f, G, mw); f.L.near = Math.max((f.s < 1 ? (this.def.near ?? .5) * Math.sin(Math.PI * f.s) : 0) * (1 - this.cw[f.ci]) * mw, .4 * this.cw[f.ci]);                    // a leg in the air never folds up all the way, unless the body is so low that it must
   if (!f.hind) this.blade(f, f.gl); this.place(a); f.L.near = Math.min(f.L.near, Math.max(.3, (wp[a * 3 + 1] - f.wy) / (f.L.l1 + f.L.l2))); const p = f.hind ? this.id.hips : this.id.chest, P = f.L.n; qRot(T, 56, wq, p * 4, P[0], P[1], P[2]); this.reach(f.L, wp[a * 3], wp[a * 3 + 1], wp[a * 3 + 2], f.wx, f.wy, f.wz, T[56], T[57], T[58] + f.sg * (f.hind ? this.def.knee ?? .10 : this.def.elbow ?? .06));
    const air = f.s < 1 || this.cw[f.ci] > .02, lim = dt * 60 * (clamp(29 + 9 / this.H, 36, 46) + (air ? 0 : 10)); this.put(a, f.L.q, 0); this.calm(a, lim, true); this.place(k); this.put(k, f.L.q, 4); this.calm(k, lim, true); this.place(w); this.put(w, f.cq, 0); this.calm(w, lim, true); this.place(b); this.put(b, f.cq, 4); this.calm(b, lim, true);
    if (f.land > 0) { f.land--; const s = this.st, S = s.scale, c = Math.cos(s.yaw), n = Math.sin(s.yaw), x = wp[b * 3] - f.dx, z = wp[b * 3 + 2] - f.dz, X = s.x + (x * c + z * n) * S, Z = s.z + (z * c - x * n) * S; if (f.s >= 1 && this.cw[f.ci] < .02 && Math.hypot(X - f.px, Z - f.pz) < this.H * S * .35) { f.px = X; f.pz = Z; } }   // it stands where the leg got to, not where it was meant to: a paw that is down never creeps to its mark
  }
}
