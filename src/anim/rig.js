// The animation rig. Nothing here is keyframed bone by bone: a creature has a stance, a gait worked out from how fast it really moves
// (feet stay planted), action clips written as poses, inverse kinematics for the legs, and springs for everything that dangles.
//
// Poses are written in channels, in the creature's own terms:
//   hips spine chest neck head jaw + any extra bone   [pitch, yaw, roll] degrees; + pitch leans forward, + yaw turns to its left, + roll tips to its right... of the viewer
//   aL fL hL / aR fR hR    directions of upper arm, forearm and hand (or weapon): [outwards, up, forwards], measured from the chest
//   root                   [left, up, forwards] shift of the pelvis, in leg lengths
//   kL kR                  [outwards, up, forwards] shift of a foot, in leg lengths
//   sh                     [yaw, pitch, roll] of the shield, measured from the chest
//   gr                     [left hand, right hand, -] 1 = planted on the ground (crawlers)
//
// A creature with `moves` stands and goes as real bodies did (motion.js): recorded idling and walking lie under everything else, a clip may be made of recorded
// moves itself (`parts`, see cuts.js), and each channel is handed over between what was recorded and what is written here (cw: 0 recorded, 1 written).
import * as THREE from 'three';
import { sample, blend, move, perform, memory, turn, BONE, P as MP, KN, SIZE, REST } from './motion.js';
import { qSet, qMul, qInvMul, qEuler, qArc, qPart, qRot, qBasis, EASE, clamp, lerp, sstep, wob, TAU, DEG } from '../core/math.js';

const EUL = 0, DIR = 1, LOWER = new Set(['root', 'kL', 'kR', 'hips']);
const T = new Float64Array(64), MA = new Float64Array(SIZE), MB = new Float64Array(SIZE), MC = new Float64Array(SIZE);                       // scratch
const SO = new Float64Array(6);
const SHIELD = new Float64Array(4); qBasis(SHIELD, 0, 0, -1, 0, 0, 0, 1, -1, 0, 0);                             // a shield on a left hand: its top at the thumb, its face away from the palm
const CH = { hips: 'hips', spine: 'spine', chest: 'chest', neck: 'neck', head: 'head', clavL: 'aL', clavR: 'aR', armL: 'aL', armR: 'aR', foreL: 'fL', foreR: 'fR', handL: 'hL', handR: 'hR', footL: 'kL', footR: 'kR' };
const unit3 = (a, i) => { const l = Math.hypot(a[i], a[i + 1], a[i + 2]) || 1; a[i] /= l; a[i + 1] /= l; a[i + 2] /= l; return l; };

/** Turn a readable clip into tracks. keys: [time, {channel: [a,b,c]}, ease]. ev: [time, name]. A channel that is null at a key belongs to the recording (or the stand) at that moment, and goes over to what the next key says on the way there: without it a key late in a deed holds from its first moment. */
// [pitch, yaw, roll]: every direction has two ways of being written (the other is [180 - pitch, yaw + 180, roll + 180]), and each of them any number of turns apart. T becomes the one nearest to where the thing is now;
// a shield that is led from the one to the other as if they were two directions turns a somersault in his fist.
function nearest(T, cur, i) {
  let a = 0, b = 0; const O = [180 - T[0], T[1] + 180, T[2] + 180]; for (let c = 0; c < 3; c++) { T[c] += 360 * Math.round((cur[i + c] - T[c]) / 360); O[c] += 360 * Math.round((cur[i + c] - O[c]) / 360); a += Math.abs(T[c] - cur[i + c]); b += Math.abs(O[c] - cur[i + c]); }
  if (b < a) for (let c = 0; c < 3; c++) T[c] = O[c];
}
function compile(clip, rig) {
  if (rig.def.soft && clip.home > clip.dur - .12) clip = { ...clip, home: undefined };          // sets out for home when it is all but over: too late to be a way, the stand would snatch the weapon. The soft end does it instead
  const tr = [];
  for (const [t, pose, ease = 's'] of clip.keys || []) for (const name in pose) {
    const mir = name === 'arms' || name === 'fores' || name === 'hands' || name === 'feet';          // both sides at once
    for (const ch of mir ? { arms: ['aL', 'aR'], fores: ['fL', 'fR'], hands: ['hL', 'hR'], feet: ['kL', 'kR'] }[name] : [name]) {
      const c = rig.ci[ch]; if (c === undefined) continue;
      let k = tr.find((x) => x.c === c); if (!k) tr.push(k = { c, t: [], v: [], e: [], at: clip.late?.[ch] ?? clip.late?.[name], to: clip.soon?.[ch] ?? clip.soon?.[name] }); const p = pose[name]; k.t.push(t); k.v.push(...(p === null ? [NaN, NaN, NaN] : typeof p === 'number' ? [p, 0, 0] : p)); k.e.push(EASE[ease]);
    }
  }
  for (const k of tr) if (k.v.some(Number.isNaN)) { k.w = k.t.map((_, i) => +!Number.isNaN(k.v[i * 3])); const n = k.t.length; for (let i = 0; i < n; i++) if (!k.w[i]) { let j = i; while (j < n && !k.w[j]) j++; if (j >= n) { j = i; while (j >= 0 && !k.w[j]) j--; } for (let c = 0; c < 3; c++) k.v[i * 3 + c] = j < 0 ? 0 : k.v[j * 3 + c]; } }
  return { ...clip, dur: clip.dur || clip.keys[clip.keys.length - 1][0], tracks: tr, ev: clip.ev || [] };
}

const LEAN = [.40, .20], SIDE = [.46, .36], FLEX = .95, TURN = 1.4, MOVE = .42, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], unit = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, off = (v, n) => { const d = dot(v, n); return [v[0] - n[0] * d, v[1] - n[1] * d, v[2] - n[2] * d]; };          // what an arm can do, in radians (wrist): along the arm or towards the thumb
const GRIP = 8;                                                        // a second hand lets go and takes hold again within an eighth of a second, never from one picture to the next
export class Rig {
  /** inst from glb.instance(); def from creatures.js */
  constructor(inst, def, model) {
    this.tall = model?.height || 1.8;
    this.o = inst; this.def = def; const B = model.bones, n = this.n = B.length; this.par = B.map((b) => b.parent); this.id = Object.fromEntries(B.map((b, i) => [b.name, i]));
    this.rp = new Float64Array(n * 3); this.rw = new Float64Array(n * 3); this.lq = new Float64Array(n * 4); this.wq = new Float64Array(n * 4); this.wp = new Float64Array(n * 3); this.sc = new Float64Array(n).fill(1);
    B.forEach((b, i) => { for (let k = 0; k < 3; k++) { this.rp[i * 3 + k] = b.pos[k]; this.rw[i * 3 + k] = b.pos[k] + (b.parent < 0 ? 0 : this.rw[b.parent * 3 + k]); } });
    const w = (nm) => { const i = this.id[nm]; return i === undefined ? null : [this.rw[i * 3], this.rw[i * 3 + 1], this.rw[i * 3 + 2]]; };
    const dir = (a, b) => { const v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
    this.leg = {}; this.armR = {}; this.legLen = 1;
    for (const s of 'LR') {
      const h = w('thigh' + s), k = w('shin' + s), f = w('foot' + s), a = w('arm' + s), e = w('fore' + s), hd = w('hand' + s), pt = model.points['hand' + s], sg = s === 'L' ? 1 : -1;
      if (h) this.leg[s] = this.limb(h, k, f);
      if (a) { const tip = pt ? [hd[0] + pt.pos[0], hd[1] + pt.pos[1], hd[2] + pt.pos[2]] : [hd[0] + (hd[0] - e[0]) * .3, hd[1] + (hd[1] - e[1]) * .3, hd[2] + (hd[2] - e[2]) * .3]; const wd = def.weapon && def.weapon[s]; this.armR[s] = { a: dir(a, e), f: dir(e, hd), h: wd ? dir([0, 0, 0], [wd[0] * sg, wd[1], wd[2]]) : dir(hd, tip), ik: this.limb(a, e, hd), hip: tip }; }
    }
    this.legLen = this.leg.L ? this.leg.L.l1 + this.leg.L.l2 : 1; this.easy = false; this.away = { R: 0, L: 0 }; this.melt = null;
    // channels
    const ex = (def.extra || []).filter((b) => this.id[b] !== undefined); this.ch = ['root', 'hips', 'spine', 'chest', 'neck', 'head', 'jaw', 'kL', 'kR', 'sh', 'gr', ...ex, 'aL', 'aR', 'fL', 'fR', 'hL', 'hR']; this.ci = Object.fromEntries(this.ch.map((c, i) => [c, i]));
    this.kind = this.ch.map((c) => (/^[afh][LR]$/.test(c) ? DIR : EUL)); this.lower = this.ch.map((c) => LOWER.has(c)); this.base = new Float64Array(this.ch.length * 3); this.cur = new Float64Array(this.ch.length * 3);
    for (const s of 'LR') if (this.armR[s]) { const sg = s === 'L' ? 1 : -1; for (const k of 'afh') { const d = this.armR[s][k]; this.base.set([d[0] * sg, d[1], d[2]], this.ci[k + s] * 3); } }
    this.raw = this.base.slice(); this.stand(this.base, def.stance);
    if (def.quad) this.base.set([1, 1, 0], this.ci.gr * 3);
    this.eul = new Int16Array(n).fill(-1); for (const c of ['hips', 'spine', 'chest', 'neck', 'head', 'jaw', ...ex]) if (this.id[c] !== undefined) this.eul[this.id[c]] = this.ci[c];
    this.clips = {}; for (const k in def.clips) this.clips[k] = compile(def.clips[k], this); this.calm = def.poise ? compile(def.poise, this) : null;
    // springs: one entry per bone of every chain
    this.spr = []; const kids = B.map(() => -1); B.forEach((b, i) => { if (b.parent >= 0 && kids[b.parent] < 0) kids[b.parent] = i; });
    for (const c of def.chains || []) c.bones.forEach((nm, j) => {
      const i = this.id[nm]; if (i === undefined) return; const nx = c.bones[j + 1] !== undefined ? this.id[c.bones[j + 1]] : -1, v = nx >= 0 ? [this.rp[nx * 3], this.rp[nx * 3 + 1], this.rp[nx * 3 + 2]] : c.tip || [0, -(c.len || .25), 0], L = Math.hypot(...v);
      this.spr.push({ i, nm, L, v: v.map((x) => x / L), p: new Float64Array(3), q: new Float64Array(3), k: (c.stiff ?? 6) * (c.taper ? 1 - j * c.taper : 1), g: c.grav ?? 9, d: c.drag ?? 3, wall: c.wall, pad: c.pad || .06, wind: c.wind ?? 1, low: c.low || 0, leg: j === 0 ? c.leg : null, on1: c.leg, j, hem: /^sk\d/.test(nm), lie: Math.atan2(Math.hypot(v[0], v[2]), -v[1]) });
    });
    this.sprOf = new Int16Array(n).fill(-1); this.spr.forEach((s, j) => (this.sprOf[s.i] = j));
    this.kindOf = B.map((b) => { const m = /^(clav|arm|fore|hand|pauld|thigh|shin|foot)([LR])$/.exec(b.name); return m ? m[1] + ':' + m[2] : ''; });
    this.layers = []; this.events = []; this.ph = Math.random(); this.t = Math.random() * 50; this.k = [0, 0, 0, 0, 0, 0]; this.px = null; this.moveW = 0; this.run = 0; this.look = 0; this.lookP = 0; this.gA = {}; this.st = { x: 0, y: 0, z: 0, yaw: 0, scale: 1 };
    if (def.moves) this.record(B, w, dir);
    this.plus = new Float64Array(this.ch.length * 3); this.cw = new Float64Array(this.ch.length).fill(1); this.footDown = [0, 0]; this.seed = Math.random() * 100; this.shield = new THREE.Quaternion(); this.chestI = this.id.chest;
  }

  /** How this body stands, written into a set of channels. */
  stand(base, stance) { for (const c in stance || {}) { const L = { arms: ['aL', 'aR'], fores: ['fL', 'fR'], hands: ['hL', 'hR'] }[c] || [c]; for (const q of L) if (this.ci[q] !== undefined) { base.set(stance[c], this.ci[q] * 3); if (this.kind[this.ci[q]] === DIR) unit3(base, this.ci[q] * 3); } } return base; }
  /** What he carries is put away: he stands, walks and runs as the same man with free hands (def.peace: stance, poise, gait, moves, runPose), and what hangs on hip and back hangs there (arms.js). how: 'deed', a clip lies over it and hides the change; 'now', at once and without a way there; or nothing: he is needed, the body melts over in a third of a second. */
  change(easy, how) {
    const P = this.def.peace, V = this.V; if (easy === this.easy || !P) return; const HANDS = ['fists', 'shy', 'close', 'holds', 'palm'], put = (o, v) => { for (const k of ['w', 'idle', 'mi', 'mw']) o[k] = v[k]; return o; };
    const S = this.sides ||= [{ def: this.def, base: this.base, calm: this.calm }, { def: { ...this.def, ...P, peace: P, gait: { ...this.def.gait, ...P.gait }, moves: { ...this.def.moves, ward: false, plumb: null, level: undefined, keep: null, ...P.moves }, runPose: P.runPose || null, stance: { ...this.def.stance, ...P.stance } }, base: this.stand(this.raw.slice(), { ...this.def.stance, ...P.stance }), calm: P.poise ? compile(P.poise, this) : null, fists: { R: 'free', L: 'free' }, shy: null, close: null, holds: null, palm: null, v: { w: null, idle: null, mi: memory(), mw: memory() } }];
    const from = S[+this.easy], to = S[+easy]; for (const k of HANDS) { from[k] = this[k]; this[k] = to[k] ?? null; } this.def = to.def; this.base = to.base; this.calm = to.calm; this.easy = easy; if (this.pW !== undefined) this.pW = 0; let d = 0;
    if (V) { from.v = put({}, V); put(V, to.v); const a = from.v.w?.at, b = this.ways()?.at, i = this.run > .5 ? 1 : 0; if (a && b) { d = (b[i] - a[i]) / TAU; this.ph = (this.ph + d + 2) % 1; } }          // the same foot is ahead in both
    this.melt = how === 'now' ? null : { from, d, t: 1, all: how !== 'deed', lq: this.lq.slice(), r: this.at0 ? [...this.at0] : null }; if (how === 'now') this.away.R = this.away.L = +easy;
  }
  /** The deeds that put away and take up say when each thing leaves the hand and when it is in it (`stows`, `fetches`: { R: [from, to], L: … }) and when the body changes over beneath them (`turns`). Any other deed needs the weapons, and they are in his hands within a tenth of a second. */
  settle(dt) {
    const L = this.playing(), c = L?.c, A = this.away; if (c?.turns !== undefined && L.t >= c.turns) this.change(!!c.stows, 'deed');
    for (const s of 'RL') { const w = c?.stows?.[s] || c?.fetches?.[s], k = w && sstep(w[0], w[1], L.t); A[s] = w ? (c.stows ? Math.max(k, this.easy ? A[s] : 0) : Math.min(1 - k, A[s])) : A[s] + clamp(+this.easy - A[s], -dt / .10, dt / .16); }
    if (this.easy && this.holds) for (const h of this.holds) if (h.rest) h.w += ((this.layers.some((l) => l.out === null) ? 0 : 1) - h.w) * (1 - Math.exp(-7 * dt));          // his hand lies on what hangs there, standing and going: it would swing through it otherwise
  }
  /** While he goes over from one way of being to the other the feet run on in both, and what is on its way from the one to the other never stops in between. */
  ebb(dt, ph, mw, run, fx, fz, k, long) {
    const m = this.melt, V = this.V; if ((m.t -= dt / .30) <= 0) { this.melt = null; return; } const F = m.from; if (!V || !F.v?.w) return; const N = m.n ||= new Float64Array(SIZE), D = this.def, keep = { w: V.w, idle: V.idle, mi: V.mi, mw: V.mw }; N.set(V.M);
    Object.assign(V, F.v); this.def = F.def; this.under(V.w, dt, (ph - m.d + 2) % 1, mw, run, fx, fz, k, long); for (const q in keep) F.v[q] = V[q]; Object.assign(V, keep); this.def = D; const e = sstep(0, 1, 1 - m.t); blend(V.M, N, e, e, m.b ||= memory());
  }

  /** What recorded motion needs to know of this skeleton: which bone is which, and how each arm lay when it was made. */
  record(B, w, dir) {
    const n = this.n, V = this.V = { M: new Float64Array(SIZE), U: new Float64Array(SIZE), S: new Float64Array(SIZE), R: new Float64Array(60), RS: new Float64Array(60), kw: new Float64Array(this.ch.length), sw: new Float64Array(this.ch.length), tw: new Float64Array(this.ch.length), fix: new Float64Array(24), of: new Int8Array(n).fill(-1), up: new Int8Array(n).fill(-1), c: new Int16Array(n), idle: null, on: false, k: 1, mi: memory(), mw: memory(), md: memory(), mb: memory(n), ms: memory(n), mt: memory(n), mh: memory(1) }; for (const b in BONE) { const i = this.id[b]; if (i !== undefined) { V.of[i] = BONE[b]; V.c[i] = this.ci[CH[b]]; } }
    for (let i = 0; i < n; i++) { let p = this.par[i]; while (p >= 0 && V.of[p] < 0) p = this.par[p]; V.up[i] = p < 0 ? -1 : V.of[p]; }
    for (const s of 'LR') { const A = this.armR[s]; if (!A) continue; const q = s === 'L' ? 0 : 1, f = w('fing' + s), h = w('hand' + s), hand = f ? dir(h, f) : A.f; let z = [0, 0, 1], a = [q ? -1 : 1, 0, 0]; [A.a, A.f, hand].forEach((d, j) => { qArc(T, 0, ...a, ...d); qRot(T, 4, T, 0, ...z); z = [T[4], T[5], T[6]]; a = d; this.frameQ(T, 8, ...d, ...z); for (let c = 0; c < 3; c++) V.fix[(j * 2 + q) * 4 + c] = -T[8 + c]; V.fix[(j * 2 + q) * 4 + 3] = T[11]; }); }
    V.sh = new Float64Array(8); for (const [j, k] of [[0, 2], [4, 4]]) { for (let c = 0; c < 4; c++) T[c] = V.fix[k * 4 + c] * (c < 3 ? -1 : 1); qMul(V.sh, j, T, 0, SHIELD, 0); }                    // the shield against the forearm, and against the hand
  }
  /** The recorded clips this creature goes by, once they are there. */
  ways() { const V = this.V, D = this.def.moves; if (V.w) return V.w; const g = (r) => (r ? move(r) : null), I = (Array.isArray(D.idle) ? D.idle : [D.idle]).map(g), W = {}; if (!I[0]) return null; for (const k of ['walk', 'run']) { W[k] = {}; for (const d of 'fblr') { const m = D[k]?.[d]; if (m && !g(m)) return null; W[k][d] = g(m); } } if (!W.walk.f) return null; W.walk.b ||= W.walk.f; W.walk.l ||= W.walk.f; W.walk.r ||= W.walk.f; for (const d of 'fblr') W.run[d] ||= W.walk[d]; for (const k of ['walk', 'run']) { const o = D.over?.[k]; if (o) { W['o' + k] = g(o); if (!W['o' + k]) return null; } } W.at = [W.walk.f, W.run.f].map((m) => { let x = 0, y = 0; for (let k = 0; k < 16; k++) { sample(m, (m.go[1] < 0 ? 1 - k / 16 : k / 16) * m.dur, MA); const z = MA[MP + 5] - MA[MP + 8]; x += z * Math.cos(k * TAU / 16); y += z * Math.sin(k * TAU / 16); } return Math.atan2(y, x); });      // where in its round each recording has the left foot ahead
    return (V.w = { idle: I.filter(Boolean), ...W }); }
  /** How far one round of steps goes, in leg lengths, going (fx, fz). */
  stride(W, fx, fz, run) { const ax = Math.abs(fx), az = Math.abs(fz), s = ax + az || 1, len = (w) => { const a = w[fz < 0 ? 'b' : 'f'].go, b = w[fx > 0 ? 'l' : 'r'].go; return (az * Math.abs(a[1] || a[0]) * az + ax * Math.abs(b[0] || b[1]) * ax) / s; }; return lerp(len(W.walk), len(W.run), run) || 1; }
  /** How fast a real leg would go with these steps, leg lengths a second. */
  pace(W, fz, run, len) { const k = fz < 0 ? 'b' : 'f'; return len / lerp(W.walk[k].dur, W.run[k].dur, run); }
  /** Standing and going, as recorded, into V.M. A recording of someone going backwards, used by one who goes forwards (or the other way about), is played from its end: feet push the ground the right way. */
  under(W, dt, ph, mw, run, fx, fz, k, long) {
    const V = this.V, M = V.M, D = this.def.moves; let I = V.idle; if (!I) I = V.idle = { m: W.idle[0], t: Math.random() * W.idle[0].dur, was: null, k: 0 }; I.t += dt * (D.rest || 1);
    if (I.t >= I.m.dur) { I.t %= I.m.dur; const n = W.idle.length > 1 ? (I.m !== W.idle[0] ? W.idle[0] : Math.random() < (D.fidget ?? .3) ? W.idle[1 + Math.floor(Math.random() * (W.idle.length - 1))] : I.m) : I.m; if (n !== I.m) { I.was = I.m; I.wt = I.t; I.k = 1; V.mi.on.fill(0); I.m = n; I.t = 0; } }
    sample(I.m, I.t, M); if (I.was) {                      // from one way of standing to the next: the feet do not slide across, they take a step each, one after the other
      I.k -= dt / (I.far > .05 ? .72 : .5); if (I.k <= 0) { I.was = null; I.far = 0; } else {
        I.wt = (I.wt + dt) % I.was.dur; const e = I.k * I.k * (3 - 2 * I.k), G = I.foot ||= new Float64Array(6); for (let c = 0; c < 6; c++) G[c] = M[MP + 3 + c]; sample(I.was, I.wt, MA); let far = 0; for (let q = 0; q < 2; q++) far = Math.max(far, Math.hypot(MA[MP + 3 + q * 3] - G[q * 3], MA[MP + 5 + q * 3] - G[q * 3 + 2])); I.far = Math.max(I.far || 0, far); const old = I.old ||= new Float64Array(6); for (let c = 0; c < 6; c++) old[c] = MA[MP + 3 + c]; blend(M, MA, e, e, V.mi);
        if (I.far > .05) for (let q = 0; q < 2; q++) { const u = clamp(q ? I.k * 2 : I.k * 2 - 1), f = u * u * (3 - 2 * u), i = MP + 3 + q * 3; for (let c = 0; c < 3; c++) M[i + c] = lerp(G[q * 3 + c], old[q * 3 + c], f); M[i + 1] += Math.sin(Math.PI * f) * Math.min(.10, Math.hypot(old[q * 3] - G[q * 3], old[q * 3 + 2] - G[q * 3 + 2]) * .5); }
      } } if (mw < .002) return;
    const ax = Math.abs(fx), az = Math.abs(fz), u = ax / (ax + az || 1), z = fz < 0 ? 'b' : 'f', x = fx > 0 ? 'l' : 'r'; let got = 0;
    const put = (m, w, o, way) => { if (w < .01) return; const A = got ? MA : MB; sample(m, (way && m.go[1] * way < 0 ? 1 - ph : ph) * m.dur, A); if (o) blend(A, sample(o, o.go ? ph * o.dur : (this.t * (D.over.rate || 1)) % o.dur, MC), D.over.w ?? 1, 0); got += w; if (got > w) blend(MB, MA, w / got); }; for (const [g, w, o] of [[W.walk, 1 - run, W.owalk], [W.run, run, W.orun]]) { put(g[z], w * (1 - u), o, fz < 0 ? -1 : 1); put(g[x], w * u, o); }
    for (let q = 0; q < 2; q++) { MB[MP + 3 + q * 3] *= 1 + (long - 1) * u; MB[MP + 5 + q * 3] *= 1 + (long - 1) * (1 - u); } MB[MP + 1] -= Math.max(0, long - 1) * .09; if (D.level !== undefined && run < .99) { const m = W.walk[z]; if (m.lo === undefined) { m.lo = 9; for (let q = 0; q < 24; q++) m.lo = Math.min(m.lo, sample(m, m.dur * q / 24, MA)[MP + 1]); } MB[MP + 1] -= Math.max(0, (MB[MP + 1] - m.lo) * (1 - D.level[0]) + D.level[1]) * (1 - run); }          // `level`: a man under a door of iron does not bounce; at the longest moment of the step the legs pull him down, so between the steps he stays as low
    if (D.limp) { const s = Math.sin(ph * TAU); MB[MP + 1] -= D.limp * Math.max(0, s); MB[MP] -= D.limp * .5 * s; }
    if (k < .99) for (let q = 0; q < 2; q++) { const i = MP + 3 + q * 3; MB[i] = lerp(REST[3 + q * 3], MB[i], k); MB[i + 2] *= k; } blend(M, MB, mw, mw, V.mw);
  }

  /** Recorded steps never quite fit the ground they are played on: the part of the sole that is down (heel first, then toes) is pinned to its spot in the world until it lifts. */
  plant(dt, mw) {
    const M = this.V.M, s = this.now, sc = s.scale || 1, LL = this.legLen, c = Math.cos(s.yaw), n = Math.sin(s.yaw), F = this.soles ||= [0, 1].map(() => ({ on: -1, x: 0, z: 0, X: 0, Z: 0 })), out = 1 - Math.exp(-13 * dt);
    F.forEach((f, q) => {
      const L = this.leg['LR'[q]], m = MP + 3 + q * 3, r = (q ? BONE.footR : BONE.footL) * 4; if (!L) return; qRot(SO, 0, M, r, 0, -L.f[1], -.05); qRot(SO, 3, M, r, 0, -L.f[1], .13); const j = SO[1] < SO[4] ? 0 : 1, ax = L.f[0] - (this.inward?.[0] || 0) * (q ? -1 : 1) + (M[m] - REST[3 + q * 3]) * LL + SO[j * 3], ay = L.f[1] + (M[m + 1] - REST[4 + q * 3]) * LL + SO[j * 3 + 1], az = L.f[2] + (M[m + 2] - REST[5 + q * 3]) * LL + SO[j * 3 + 2];
      const wx = s.x + (ax * c + az * n) * sc, wz = s.z + (az * c - ax * n) * sc, fast = f.j === j ? Math.hypot(wx - f.wx, wz - f.wz) / Math.max(dt, 1e-4) : 99; f.j = j; f.wx = wx; f.wz = wz; const put = (x, z) => { f.X = s.x + (x * c + z * n) * sc; f.Z = s.z + (z * c - x * n) * sc; }; if (mw < .3 || ay > .045 || dt <= 0 || (this.toe && this.toe[q] > 42) /* stretched to the tips of the toes: it lifts */ || (f.on < 0 && fast > (ay > .02 ? .45 : .6) * Math.hypot(s.vx, s.vz) + .1) /* still on its way */) f.on = -1; else { if (f.on !== j) { f.on = j; put(ax + f.x, az + f.z); } const dx = (f.X - s.x) / sc, dz = (f.Z - s.z) / sc, x = dx * c - dz * n - ax, z = dx * n + dz * c - az; if (Math.hypot(x, z) > LL * .3) f.on = -1; else { f.x = x; f.z = z; } }
      if (f.on < 0) { f.x -= f.x * out; f.z -= f.z * out; } M[m] += f.x / LL; M[m + 2] += f.z / LL;
      const go = Math.hypot(s.vx, s.vz), up = f.on < 0 && mw > .3 && go > .3 && fast < 90 ? Math.max(0, .05 - ay) * clamp((fast / go - .7) * 1.6) : 0; f.up = (f.up || 0) + (up - (f.up || 0)) * (1 - Math.exp(-(f.on < 0 ? 22 : 34) * dt)); M[m + 1] += f.up / LL;          // a foot on its way does not brush the floor
    });
  }

  limb(h, k, f) {
    const d = [f[0] - h[0], f[1] - h[1], f[2] - h[2]], L = Math.hypot(...d), u = d.map((x) => x / L), hk = [k[0] - h[0], k[1] - h[1], k[2] - h[2]], t = hk[0] * u[0] + hk[1] * u[1] + hk[2] * u[2], pole = [hk[0] - u[0] * t, hk[1] - u[1] * t, hk[2] - u[2] * t], pl = Math.hypot(...pole);
    if (pl < .01) { pole[0] = 0; pole[1] = 0; pole[2] = 1; } else for (let i = 0; i < 3; i++) pole[i] /= pl;
    const o = { h, f, l1: Math.hypot(...hk), l2: Math.hypot(f[0] - k[0], f[1] - k[1], f[2] - k[2]), pole, r1: new Float64Array(4), r2: new Float64Array(4) };
    this.frameQ(o.r1, 0, hk[0], hk[1], hk[2], ...pole); this.frameQ(o.r2, 0, f[0] - k[0], f[1] - k[1], f[2] - k[2], ...pole); return o;
  }

  /** Quaternion of the frame whose y runs along d and whose z leans towards pole. */
  frameQ(o, i, dx, dy, dz, px, py, pz) {
    let l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l; const t = px * dx + py * dy + pz * dz; let zx = px - dx * t, zy = py - dy * t, zz = pz - dz * t; l = Math.hypot(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
    qBasis(o, i, dy * zz - dz * zy, dz * zx - dx * zz, dx * zy - dy * zx, dx, dy, dz, zx, zy, zz);
  }

  /** A clip of its own, learnt the first time it is used. */
  learn(name, clip) { return (this.clips[name] ||= compile(clip, this)); }
  play(name, { speed = 1, fade = .09, hold = false, at = 0, loop } = {}) {
    const c = this.clips[name]; if (!c) return null; if (this.easy && c.turns === undefined) this.change(false); this.stop(fade * 1.6);
    const L = { c, name, t: at, w: 0, speed, fade: c.fade ?? fade, out: null, hold: hold || c.hold, loop: loop ?? c.loop, e: 0 }; this.layers.push(L); return L;
  }
  /** One of several clips of a kind: hurt, hurt2, hurt3. */
  one(name) { const L = (this.kinds ||= {})[name] ||= Object.keys(this.clips).filter((k) => k.replace(/\d+$/, '') === name); return L[Math.floor(Math.random() * L.length)] || null; }
  stop(fade = .15) { for (const l of this.layers) { if (l.out === null) l.out = fade; else if (fade < l.out) { if (l.ow) l.ow *= fade / l.out; l.out = fade; } } }          // one that is already on its way out goes quicker from where it is, it does not jump
  /** How somebody stands when nothing happens (def.poise, a slow loop of keys): the weight on one leg, hips against shoulders, and over again. It lies under everything: a step or a blow takes it away, and it comes back when they are over.
   *  Trunk, head and feet: so much more than the stance and the recording give; arms (aL fL hL ...): where they point. */
  poise(t, mw) {
    const C = this.calm; this.poised = 0; if (!C) return; let w = 1 - mw; for (const L of this.layers) w *= 1 - L.w * (L.out !== null ? clamp(L.out / (L.ow ?? Math.max(.02, L.out))) : 1) * (L.c.home === undefined || L.t < L.c.home ? 1 : 1 - sstep(L.c.home, Math.max(L.c.dur, L.c.home + .16), L.t)); if (C.back) { const dt = clamp(t - (this.pT ?? t), 0, .05); this.pT = t; w = this.pW = Math.min(w, (this.pW ?? w) + dt / C.back); } w = w * w * (3 - 2 * w); if (w < .002) return; this.poised = w; const { cur, cw, plus: PL } = this, at = (t + this.seed) % C.dur;
    for (const k of C.tracks) { const n = k.t.length, i = k.c * 3, o = cw[k.c]; let j = 0; while (j < n - 1 && at >= k.t[j + 1]) j++; const a = j < n - 1 && at > k.t[j] ? k.e[j + 1]((at - k.t[j]) / (k.t[j + 1] - k.t[j])) : 0; for (let c = 0; c < 3; c++) { const v = k.v[j * 3 + c]; T[c] = j < n - 1 ? v + (k.v[j * 3 + 3 + c] - v) * a : v; }
      if (this.kind[k.c] === EUL) { for (let c = 0; c < 3; c++) PL[i + c] += T[c] * w; continue; } cw[k.c] = o + (1 - o) * w; const u = w / cw[k.c]; unit3(cur, i); unit3(T, 0); for (let c = 0; c < 3; c++) cur[i + c] = lerp(cur[i + c], T[c], u); }
  }
  playing(name) { const l = this.layers[this.layers.length - 1]; return l && l.out === null && (!name || l.name === name) ? l : null; }
  /** Shove the upper body: direction in the world, strength in degrees. */
  kick(dx, dz, s) { const c = Math.cos(this.st.yaw), n = Math.sin(this.st.yaw); this.k[3] += (dx * n + dz * c) * s * 14; this.k[4] += (dx * c - dz * n) * s * 14; }

  /** st: {x, y, z, yaw, scale, vx, vz, look (world yaw of the target or null), still} */
  update(dt, st) {
    if (this.def.peace) this.settle(dt); const D = this.def, G = D.gait, cur = this.cur, ci = this.ci, LL = this.legLen, sc = st.scale || 1; this.t += dt * (D.tempo || 1); const t = this.t; this.events.length = 0;
    // ---- how it moves, in its own frame
    const cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), vx = ((st.vx || 0) * cy - (st.vz || 0) * sy) / sc, vz = ((st.vx || 0) * sy + (st.vz || 0) * cy) / sc; let sp = Math.hypot(vx, vz); const yawv = this.st.yaw0 === undefined || dt <= 0 ? 0 : Math.atan2(Math.sin(st.yaw - this.st.yaw0), Math.cos(st.yaw - this.st.yaw0)) / dt, turn = Math.abs(yawv); this.st.yaw0 = st.yaw; const eff = Math.max(sp, Math.min(1.2, turn * .10));
    const Y = this.V, V = Y && this.ways(), PL = this.plus, cw = this.cw; PL.fill(0); this.moveW += (clamp(eff / (G.walk * .45)) - this.moveW) * (1 - Math.exp(-12 * dt)); this.run += (sstep(G.walk * 1.05, G.runAt || G.walk * 2.4, sp) - this.run) * (1 - Math.exp(-8 * dt)); const mw = this.moveW, run = this.run;
    const wy = this.way ||= [0, 1], wk = 1 - Math.exp(-16 * Math.max(dt, .001)); if (sp > .05) { wy[0] += (vx / sp - wy[0]) * (mw < .1 ? 1 : wk); wy[1] += (vz / sp - wy[1]) * (mw < .1 ? 1 : wk); } const fx = sp > .05 ? wy[0] : 0, fz = sp > .05 ? wy[1] : 1, len = V ? this.stride(V, fx, fz, run) : 0, long = this.long = V ? (this.long || 1) + (clamp(Math.pow(Math.max(.05, eff / LL / this.pace(V, fz, run, len)), .42), .72, 1.34) * lerp(G.step ?? .9, G.leap ?? 1, run) - (this.long || 1)) * wk : 1, stride = LL * (V ? len * long : lerp(G.stride || 1.5, G.runStride || 3.0, run)), duty = lerp(G.duty || .62, G.runDuty || .40, run), wasPh = this.ph; this.ph = (this.ph + eff * dt / stride) % 1; const ph = this.ph;
    cur.set(this.base); if (V) { this.under(V, dt, ph, mw, run, fx, fz, eff > .01 ? clamp(sp / eff) : 0, long); if (this.melt) this.ebb(dt, ph, mw, run, fx, fz, eff > .01 ? clamp(sp / eff) : 0, long); this.now = st; this.plant(dt, mw); if (D.moves.limp) { const s = Math.sin(ph * TAU) * mw, a = D.moves.limp * 90; this.plus[ci.hips * 3 + 2] += a * s; this.plus[ci.chest * 3 + 2] -= a * 1.3 * s; this.plus[ci.chest * 3] += a * Math.max(0, s); } cw.fill(0); const K = D.moves.keep; for (const c in K || {}) { const v = K[c], w = typeof v === 'number' ? v : lerp(v[0], lerp(v[1], v[2] ?? v[1], run), mw); for (const q of { arms: ['aL', 'aR'], fores: ['fL', 'fR'], hands: ['hL', 'hR'], left: ['aL', 'fL', 'hL'], right: ['aR', 'fR', 'hR'] }[c] || [c]) if (ci[q] !== undefined) cw[ci[q]] = w; } this.poise(t, mw); this.V.on = true; Y.U.set(Y.M); Y.kw.set(cw); Y.sw.fill(0); Y.tw.fill(0); Y.has = Y.low = 0; } else { cw.fill(1); this.poise(t, mw); if (this.V) this.V.on = false; }
    const add = (c, x, y, z) => { const i = ci[c] * 3; cur[i] += x; cur[i + 1] += y; cur[i + 2] += z; };
    const plus = (c, x, y, z) => { const i = ci[c] * 3; PL[i] += x; PL[i + 1] += y; PL[i + 2] += z; }; if (V && D.moves.add) for (const c in D.moves.add) plus(c, ...D.moves.add[c]);
    if (V && dt > 0) {                                                 // a body has weight: it leans into starting, stopping and turning
      const A = this.lean ||= [0, 0, 0, 0, 0, 0], h = Math.min(dt, .034), k = 1 - Math.exp(-9 * h); const ax = vx - A[0], az = vz - A[1]; A[0] += ax * k; A[1] += az * k; const tz = clamp(az * 3.2, -13, 13), tx = clamp(ax * 3.2 + (D.moves.bank ?? 1) * clamp(yawv, -5, 5) * clamp(sp / 4) * 2.6, -13, 13); A[4] += ((tz - A[2]) * 120 - A[4] * 15) * h; A[5] += ((tx - A[3]) * 120 - A[5] * 15) * h; A[2] += A[4] * h; A[3] += A[5] * h;
      const m = 1 - (st.still ? 1 : 0); plus('hips', A[2] * .45 * m, 0, -A[3] * .45 * m); plus('spine', A[2] * .35 * m, 0, -A[3] * .3 * m); plus('head', -A[2] * .4 * m, 0, A[3] * .4 * m);
    }
    // ---- standing: breath, weight shift, the twitch of the not quite dead
    const br = Math.sin(t * (G.breath || 1.7)), tw = G.twitch || 0, sw = G.sway ?? 1; add('chest', br * 1.6 * (G.breathe ?? 1), 0, 0); add('neck', -br * .8, 0, 0); add('root', wob(t * .35 + this.seed) * .035 * sw * (1 - mw), -.012 * (1 + br) - (G.crouch || 0), 0);
    if (tw) { const s = this.seed, q = Math.max(0, wob(t * 1.3 + s) - .25) * 1.8, f = wob(t * 17 + s), g = wob(t * 13 + s + 9); plus('head', f * 9 * tw * q, g * 14 * tw * q, wob(t * 15 + s + 4) * 12 * tw * q + wob(t * .7 + s) * 9 * tw); plus('neck', 0, g * 6 * tw * q, f * 5 * tw * q); plus('chest', 0, g * 4 * tw * q, 0); add('aL', f * .1 * tw * q, 0, g * .1 * tw * q); add('aR', g * .1 * tw * q, 0, f * .1 * tw * q); }
    // ---- the walk
    const s1 = Math.sin(ph * TAU), c1 = Math.cos(ph * TAU), s2 = Math.sin(ph * TAU * 2), lp = G.limp || 0, am = mw * (1 + (G.armSwing ?? .3));
    add('root', -s1 * (G.weave ?? .05) * mw, mw * lerp(-.02 + .03 * -Math.cos(ph * TAU * 2 + .6), -.05 + .07 * -Math.cos(ph * TAU * 2 + 1.1), run) * (G.bob ?? 1) - lp * .06 * mw * Math.max(0, s1), 0);
    const lean = (G.lean ?? 4) * mw + (G.runLean ?? 14) * run; add('hips', lean * .4 * fz, c1 * 7 * mw * (G.twist ?? 1), lp * 5 * s1 * mw + s1 * 3 * mw); add('spine', lean * .3 * fz, 0, -fx * lean * .4); add('chest', lean * .5 * fz + s2 * 2 * mw * (G.bob ?? 1), -c1 * 13 * mw * (G.twist ?? 1), lp * -6 * s1 * mw); add('neck', -lean * .5 * fz, c1 * 3 * mw, 0); add('head', -lean * .4 * fz - s2 * 2 * mw, c1 * 3 * mw, (G.loll || 0) * s1 * mw);
    const as = (G.armSwing ?? .3) * mw * (1 + run); add('aL', 0, as * .15, -c1 * as); add('aR', 0, as * .15, c1 * as); add('fL', 0, run * .4 * as, run * .5 - c1 * as * .7); add('fR', 0, run * .4 * as, run * .5 * (D.weapon ? .2 : 1) + c1 * as * .7);
    if (D.runPose && run > .01) for (const c in D.runPose) { const i = ci[c] * 3, v = D.runPose[c]; for (let k = 0; k < 3; k++) cur[i + k] = this.kind[ci[c]] === DIR ? lerp(cur[i + k], v[k] + (c[0] === 'a' ? (k === 2 ? (c[1] === 'L' ? -c1 : c1) * as * .6 : 0) : 0), run) : cur[i + k] + v[k] * run; }
    const CY = G.carry; if (CY && mw > .01) {                           // whoever carries something walks with it: the whole arm goes with the opposite leg from the shoulder, the forearm a little later, the hand last and least; the shoulders turn against the hips
      const w = (v) => (v ? lerp(v[0], v[1], run) * mw * fz : 0), la = (CY.late ?? .07) * TAU, p0 = ph * TAU - (V ? V.at[0] + Math.atan2(Math.sin(V.at[1] - V.at[0]), Math.cos(V.at[1] - V.at[0])) * run : 0), sw = (c, d, k) => { const i = ci[c] * 3, a = d * DEG, cs = Math.cos(a), sn = Math.sin(a), y = cur[i + 1], z = cur[i + 2]; if (k) { cur[i + 1] = y * cs + z * sn; cur[i + 2] = z * cs - y * sn; } };
      for (const [s, g] of [['L', -w(CY.L)], ['R', w(CY.R)]]) if (g) { const b = Math.abs(g) * .28; sw('a' + s, g * Math.cos(p0), 1); sw('f' + s, g * 1.35 * Math.cos(p0 - la) + b * Math.cos(2 * p0 - la), 1); sw('h' + s, g * (CY.hand ?? .55) * Math.cos(p0 - la * 2) + b * 1.4 * Math.cos(2 * p0 - la * 2.2), 1); }
      const u = w(CY.turn) * Math.cos(p0); if (u) { plus('hips', 0, -u * .30, 0); plus('spine', 0, u * .55, 0); plus('chest', 0, u * .75, w(CY.turn) * .22 * Math.sin(p0)); plus('neck', 0, -u * .4, 0); plus('head', 0, -u * .6, 0); } if (CY.nod) plus('head', w(CY.nod) * Math.cos(2 * p0 - .9), 0, 0);
    }
    if (st.look !== null && st.look !== undefined) { const a = Math.atan2(Math.sin(st.look - st.yaw), Math.cos(st.look - st.yaw)), m = Math.abs(a) > 2.2 ? 0 : clamp(a, -1.1, 1.1) / DEG; this.look += (m - this.look) * (1 - Math.exp(-7 * dt)); } else this.look *= Math.exp(-4 * dt);
    if (!D.noLook) { plus('chest', 0, this.look * .22, 0); plus('neck', 0, this.look * .30, 0); plus('head', 0, this.look * .36, 0); }
    if (D.moves?.gaze) this.gaze(D.moves.gaze, dt, plus);
    if (D.pose) D.pose(this, st, dt, add);
    // ---- actions on top
    for (let q = this.layers.length - 1; q >= 0; q--) {
      const L = this.layers[q], pt = L.t; L.t += dt * L.speed; const C = L.c;
      if (L.out === null) for (const e of C.ev) if (e[0] >= pt && e[0] < L.t) this.events.push(e[1]);
      if (C.loop && L.loop !== false && L.t >= C.dur) L.t %= C.dur; else if (L.t >= C.dur && !L.hold && L.out === null) L.out = Math.max(C.out ?? .2, D.soft || 0);          // soft: a hero whose weapon is so long that a short way home is a snap (own/<class>.js)
     
      L.w = Math.min(1, L.w + dt / L.fade); if (L.out !== null) { L.out -= dt; L.ow = L.ow ?? Math.max(.02, L.out + dt); if (L.out <= 0) this.layers.splice(q, 1); }
    }
    for (const L of this.layers) {
      const C = L.c, w0 = L.w * (L.out !== null ? clamp(L.out / L.ow) : 1) * (C.home === undefined || L.t < C.home ? 1 : 1 - .82 * sstep(C.home, Math.max(C.dur, C.home + .16), L.t)),          // home: from here on the body is on its way back, long before the clip is over
        ww = w0 * w0 * (3 - 2 * w0);
      if (C.parts && V && perform(C, Math.min(L.t, C.dur), MA, MC, L.m2 ||= memory())) {
        const lw = C.full ? ww : ww * (1 - mw * .9), W = 1 - (1 - Y.has) * (1 - ww); blend(Y.M, MA, 0, lw, L.m1 ||= memory()); if (Y.has < .001) Y.S.set(MA); else if (W > 0) blend(Y.S, MA, ww / W, ww / W, L.m3 ||= memory()); Y.has = W; Y.low = 1 - (1 - Y.low) * (1 - lw);
        for (let c = 0; c < cw.length; c++) if (!C.keep?.includes(this.ch[c])) { const w = this.lower[c] ? lw : ww; cw[c] *= 1 - w; Y.sw[c] = 1 - (1 - Y.sw[c]) * (1 - w); Y.tw[c] *= 1 - w; }
      }
      for (const k of C.tracks) {
        let on = 1; if (k.w) { const n = k.t.length; let j = 0; while (j < n - 1 && L.t >= k.t[j + 1]) j++; on = j < n - 1 && L.t > k.t[j] ? lerp(k.w[j], k.w[j + 1], sstep(k.t[j], k.t[j + 1], L.t)) : k.w[j]; if (on <= 0) continue; }
        let w = on * (this.lower[k.c] && !C.full ? ww * (1 - mw * .9) : ww) * (k.at === undefined ? 1 : sstep(k.at, k.at + .3, L.t)) * (k.to === undefined ? 1 : 1 - sstep(k.to, k.to + .3, L.t)); if (w <= 0) continue; if (V) { const o = cw[k.c]; cw[k.c] = o + (1 - o) * w; Y.tw[k.c] += (1 - Y.tw[k.c]) * w; w /= cw[k.c]; } const n = k.t.length, i = k.c * 3; let j = 0; while (j < n - 1 && L.t >= k.t[j + 1]) j++;
        const dirn = this.kind[k.c] === DIR; let a = 0;
        if (j < n - 1 && L.t > k.t[j]) a = k.e[j + 1]((L.t - k.t[j]) / (k.t[j + 1] - k.t[j]));
        for (let c = 0; c < 3; c++) { const v0 = k.v[j * 3 + c], v = j < n - 1 ? v0 + (k.v[j * 3 + 3 + c] - v0) * a : v0; T[c] = v; }
        if (dirn) { unit3(cur, i); unit3(T, 0); for (let c = 0; c < 3; c++) cur[i + c] = lerp(cur[i + c], T[c], w); } else if (k.c === ci.sh || k.c === ci.gr) { if (w < 1) nearest(T, cur, i); for (let c = 0; c < 3; c++) cur[i + c] = lerp(cur[i + c], T[c], w); }
        else { const lo = this.lower[k.c] || k.c === ci.chest || k.c === ci.spine ? 1 : 1; for (let c = 0; c < 3; c++) cur[i + c] = lerp(cur[i + c], this.base[i + c] + T[c], w * lo); }
      }
    }
    // ---- a beam that is held (strain: from which second of the clip): the body leans into it, is pushed back, catches itself again, trembles; it never stands like a photograph
    const H = this.layers[this.layers.length - 1]; if (H && H.c.strain !== undefined && H.t > H.c.strain) {
      const e = H.t - H.c.strain, q = clamp(e / .22) * (H.hold ? 1 : clamp((H.c.dur - H.t) / .16 + .1)) * H.w, s = e * 5.2 + this.seed, sag = Math.sin(e * 3.4) * .5 + .5 * Math.sin(e * 7.7 + 1), jit = wob(t * 23) * .5 + wob(t * 31 + 5) * .35;
      plus('hips', sag * 1.6 * q, Math.sin(s) * 2.2 * q, 0); plus('spine', (sag * 2.4 + jit * .8) * q, Math.sin(s + .5) * 1.6 * q, 0); plus('chest', (sag * 3 + jit * 1.6) * q, (Math.sin(s + 1) * 2.6 + jit) * q, Math.sin(s * .7) * 1.4 * q); plus('neck', -sag * 2 * q, -Math.sin(s + 1) * 1.6 * q, 0); plus('head', (-sag * 2.6 + jit * 1.2) * q, -Math.sin(s + 1.2) * 2 * q, 0); plus('root', 0, -.018 * (1 + sag) * q, (-.03 * sag - .012) * q);
    }
    if (D.moves?.give) this.give(D.moves.give, H, dt, plus);
    // ---- recoil
    const K = this.k; for (let c = 0; c < 2; c++) { K[c + 3] += (-K[c] * 190 - K[c + 3] * 17) * dt; K[c] += K[c + 3] * dt; K[c] = clamp(K[c], -46, 46); }
    if (Math.abs(K[0]) + Math.abs(K[1]) > .05) { plus('spine', K[0] * .35, 0, -K[1] * .35); plus('chest', K[0] * .5, K[1] * .3, -K[1] * .5); plus('neck', K[0] * .4, 0, -K[1] * .4); plus('head', K[0] * .8, 0, -K[1] * .8); plus('hips', K[0] * .12, 0, -K[1] * .12); }
    if (D.style && this.id.head !== undefined) {                      // eyes up: seen from fifty degrees above, somebody who looks further down than 22 degrees is a crown without a face; the neck gives back what the back bends, no more than a neck can (the nose at most 52 degrees over the chest)
      const Q = this.wq, dn = (i) => Math.asin(clamp(-2 * (Q[i * 4 + 1] * Q[i * 4 + 2] - Q[i * 4 + 3] * Q[i * 4]), -1, 1)) / DEG, e = this.eyes || 0, L = this.layers[this.layers.length - 1], nose = dn(this.id.head) + e, want = L && /^(die|wake|pray|drink)/.test(L.name) ? 0 : clamp(Math.min(nose - 22, 52 - (dn(this.id.chest) - nose)), 0, 24);
      this.eyes = e + clamp((want - e) * (1 - Math.exp(-14 * dt)), -150 * dt, 150 * dt); if (this.eyes > .05) { plus('neck', -this.eyes * .45, 0, 0); plus('head', -this.eyes * .55, 0, 0); }
    }
    this.solve(dt, st, { ph, duty, stride, mw, run, fx, fz, lp }); if (st.still) return;
    const f0 = (wasPh + 0) % 1, f1 = ph; if (mw > .5) { if (f1 < f0) this.events.push('stepL'); if (f0 < .5 && f1 >= .5) this.events.push('stepR'); }
  }

  /** The eyes stay on the enemy. A recorded man turns his head with his whole body; where that takes the face away from straight ahead, neck and head give back the share g.by of it, never more than g.most degrees. The chin goes no higher than g.up degrees over the horizon, or as high as the clip says (`chin`): a head thrown back further shows a throat and a broken neck. It goes no lower than g.low degrees over it (four fifths of what is missing is given back, never more than 26): from the game's camera a man who looks at his boots is a tuft of hair in a collar. From the blow on (hit, cast, throw) the least is g.nape: the back has bent, and the neck gives it back (never more than 38). Who flinches bows no deeper than g.flinch. Who prays may bow, and so may a clip that says `bow`. Nobody is held who spins (he looks away further than g.lost), who falls or who lies, nor in a clip that says `away`. */
  gaze(g, dt, plus) {
    const h = this.id.head * 4, W = this.wq, x = 2 * (W[h] * W[h + 2] + W[h + 3] * W[h + 1]), z = 1 - 2 * (W[h] * W[h] + W[h + 1] * W[h + 1]), free = this.layers.some((L) => L.out === null && (L.c.away || L.c.hold)), had = this.eyes || 0, l = Math.hypot(x, z), off = l > .3 ? Math.atan2(x, z) / DEG - had : 0, lost = g.lost ?? 125, w = free ? 0 : 1 - sstep(lost - 25, lost, Math.abs(off)), to = Math.max(-g.most, Math.min(g.most, -off * g.by)) * w;
    this.eyes = had + (to - had) * (1 - Math.exp(-(g.quick ?? 14) * Math.max(0, dt))); plus('neck', 0, this.eyes * .42, 0); plus('head', 0, this.eyes * .58, 0);
    if (g.up) { const L = this.layers[this.layers.length - 1], top = L && L.out === null && L.c.chin || g.up, c = this.chin || 0, raw = Math.asin(clamp(2 * (W[h + 1] * W[h + 2] - W[h + 3] * W[h]), -1, 1)) / DEG + c, hit = L && L.out === null && g.nape !== undefined ? L.c.ev.find((e) => /^(hit|cast|throw)/.test(e[1])) : 0, af = hit ? sstep(hit[0] - .02, hit[0] + .10, L.t) : 0, flinch = L && /^hurt/.test(L.name), sole = flinch ? g.flinch : g.low === undefined ? undefined : lerp(g.low, Math.max(g.low, g.nape ?? g.low), af), low = sole !== undefined && w > 0 && !(L && (L.c.bow || L.name === 'pray')) ? Math.min(lerp(26, 38, af), Math.max(0, sole - raw) * .8) * w : 0, over = this.layers.some((x) => x.c.hold) ? 0 : Math.max(0, raw - Math.max(top, sole ?? -90)) - low; this.chin = c + (over - c) * (1 - Math.exp(-(over > c && over > 0 ? 40 : 12) * Math.max(0, dt))); if (Math.abs(this.chin) > .05) { plus('neck', this.chin * .45, 0, 0); plus('head', this.chin * .55, 0, 0); } }
  }
  /** A blow is not over when it has landed. g[0] metres more the hips sink within a seventh of a second of every hit, cast and throw, the back bends g[1] degrees after them, and both come up again. And nobody holds a deed like a photograph: when hands, head and hips have stood still for a tenth of a second, he breathes and shifts his weight until the deed is over (not in a clip that is held or strained: those have a life of their own). */
  give(g, L, dt, plus) {
    const W = this.wp, B = this.beat ||= { at: new Float64Array(12), L: null, still: 0, on: 0 }; let v = 0; ['handL', 'handR', 'head', 'hips'].forEach((n, k) => { const i = this.id[n] * 3; if (!(i >= 0)) return; for (let c = 0; c < 3; c++) { v += Math.abs(W[i + c] - B.at[k * 3 + c]); B.at[k * 3 + c] = W[i + c]; } });
    if (!L || L.hold || L.c.hold || L.c.loop || L.c.strain !== undefined || /^(die|wake|rise|drink|stow|fetch)/.test(L.name)) { B.L = null; B.on *= Math.exp(-9 * dt); return; }
    if (B.L !== L) { B.L = L; B.still = 0; B.go = false; } const out = sstep(0, 1, L.w) * (L.out !== null ? sstep(0, 1, L.out / L.ow) : 1); let e = 9; for (const x of L.c.ev) if (/^(hit|cast|throw)/.test(x[1]) && L.t >= x[0]) e = L.t - x[0];
    const s = sstep(0, .14, e) * (1 - sstep(.18, .46, e)) * out; if (s > .001) { plus('root', 0, -g[0] * s, 0); plus('hips', g[1] * .3 * s, 0, 0); plus('spine', g[1] * .4 * s, 0, 0); plus('chest', g[1] * .6 * s, 0, 0); }
    B.still = dt > 0 && v < .30 * dt ? B.still + dt : Math.max(0, B.still - 2 * dt); if (B.still > .10) B.go = true; B.on += ((B.go && L.t < L.c.dur - .12 ? 1 : 0) - B.on) * (1 - Math.exp(-7 * dt)); const q = B.on * out; if (q < .01) return;
    const p = L.t * 6.6 + this.seed; plus('root', 0, -.010 * (1 - Math.cos(p)) * q, 0); plus('hips', 0, Math.sin(p * .5) * 2.4 * q, 0); plus('spine', -Math.sin(p) * 1.2 * q, Math.sin(p * .5 + .4) * 1.4 * q, 0); plus('chest', -Math.sin(p + .5) * 2.6 * q, 0, Math.sin(p * .5 + .8) * 1.4 * q); plus('neck', Math.sin(p + .5) * 1.4 * q, -Math.sin(p * .5) * 1.8 * q, 0); plus('head', Math.sin(p + .2) * 1.2 * q, 0, 0);
  }
  /** A tall shield hangs in its straps: when the forearm slopes it turns on the arm towards upright (about the way it faces), by the share p.by of what is missing and never more than p.most degrees. A shield that lies flat, or stands on its head, is left as it is. */
  plumb(o, p) {
    qRot(T, 48, T, o, 0, 0, 1); const nx = T[48], ny = T[49], nz = T[50], l = Math.sqrt(Math.max(0, 1 - ny * ny)); if (l < .25) return; qRot(T, 52, T, o, 0, 1, 0); const wx = -nx * ny / l, wy = l, wz = -nz * ny / l, c = T[52] * wx + T[53] * wy + T[54] * wz, s = (T[53] * wz - T[54] * wy) * nx + (T[54] * wx - T[52] * wz) * ny + (T[52] * wy - T[53] * wx) * nz, a = Math.atan2(s, c), m = p.most * DEG, w = sstep(.25, .6, l) * (1 - sstep(1.9, 2.7, Math.abs(a))), t = Math.max(-m, Math.min(m, a * p.by)) * w, h = Math.sin(t / 2);
    T[56] = nx * h; T[57] = ny * h; T[58] = nz * h; T[59] = Math.cos(t / 2); for (let i = 0; i < 4; i++) T[60 + i] = T[o + i]; qMul(T, o, T, 56, T, 60);
  }
  /** The shield makes way for the weapon in time: a clip's `ward` (tools/motion/ward.mjs works it out: [first second, then out and up in degrees, 25 a second]) turns the whole shield arm in its shoulder, out about the chest's upright and up about its breadth, on top of whatever moves it. */
  ward() {
    let a = 0, b = 0; for (const L of this.layers) { const W = L.c.ward; if (!W) continue; const n = (W.length - 1) / 2, x = (L.t - W[0]) * 25; if (x <= 0 || x >= n - 1) continue; const i = Math.floor(x), f = x - i, w = sstep(0, 1, L.w) * (L.out !== null ? sstep(0, 1, L.out / L.ow) : 1); a += lerp(W[1 + i * 2], W[3 + i * 2], f) * w; b += lerp(W[2 + i * 2], W[4 + i * 2], f) * w; }
    if (Math.abs(a) + Math.abs(b) < .05) return false; const { wq, lq, par } = this, u = this.id.armL, c = this.chestI * 4, Q = this.wardQ ||= new Float64Array(4); qEuler(T, 0, -b, a, 0); qMul(T, 4, wq, c, T, 0); qSetInv(T, 8, wq, c); qMul(Q, 0, T, 4, T, 8);
    for (let k = 0; k < 4; k++) T[12 + k] = wq[u * 4 + k]; qMul(wq, u * 4, Q, 0, T, 12); qInvMul(lq, u * 4, wq, par[u] * 4, wq, u * 4); this.follow(u); return true;
  }
  /** Two bones reaching for a point. Writes world rotations of both into (o,i) and (o,i+4). */
  reach(o, i, limb, hx, hy, hz, tx, ty, tz, px, py, pz) {
    let dx = tx - hx, dy = ty - hy, dz = tz - hz, d = Math.hypot(dx, dy, dz) || 1e-4; const mx = (limb.l1 + limb.l2) * .998, mn = Math.abs(limb.l1 - limb.l2) * 1.02 + .01, D = clamp(d, mn, mx); dx /= d; dy /= d; dz /= d;
    const a = (limb.l1 * limb.l1 - limb.l2 * limb.l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, limb.l1 * limb.l1 - a * a)), t = px * dx + py * dy + pz * dz; let qx = px - dx * t, qy = py - dy * t, qz = pz - dz * t; const l = Math.hypot(qx, qy, qz) || 1; qx /= l; qy /= l; qz /= l;
    const kx = dx * a + qx * h, ky = dy * a + qy * h, kz = dz * a + qz * h; this.frameQ(T, 40, kx, ky, kz, qx, qy, qz); this.frameQ(T, 44, dx * D - kx, dy * D - ky, dz * D - kz, qx, qy, qz);
    qSetInv(T, 48, limb.r1, 0); qMul(o, i, T, 40, T, 48); qSetInv(T, 48, limb.r2, 0); qMul(o, i + 4, T, 44, T, 48);
  }

  /** How wide he goes. The models were built with their legs spread, and every recorded step was laid on top of that: he walked with his boots half a metre apart. `moves: { track: { stand, walk, run, side, toes } }`: how far each ankle is from the middle where the recording has none of its own, in leg lengths (a man walks with a hand between his boots and runs almost on a line), and how many degrees a boot may be turned out while he stands; the knee turns with it. Measured by tools/tests/stance.mjs. */
  treadle(g, V) {
    const I = this.inward ||= [0, 0, 0], K = this.def.moves?.track, L = this.leg.L; I[1] = I[2] = 0; if (!K || !L) { I[0] = 0; return; } const f = Math.abs(L.f[0]), LL = this.legLen; I[0] = f - LL * lerp(K.stand ?? f / LL, lerp(K.side ?? f / LL, lerp(K.walk ?? f / LL, K.run ?? K.walk ?? f / LL, g.run), Math.min(1, Math.abs(g.fz))), g.mw);
    const w = (this.poised || 0) * (1 - g.mw); if (V && K.toes && w > .001) for (let q = 0; q < 2; q++) { qRot(T, 12, V.M, (q ? 14 : 13) * 4, 0, 0, 1); const y = Math.atan2(T[12], T[14]), m = K.toes * DEG; if (Math.abs(y) > m) I[1 + q] = (Math.sign(y) * m - y) * w; }
  }

  foot(s, g, out) {
    const o = (s === 'L' ? 0 : .5) + (g.off || 0), p = (g.ph + o) % 1, d = g.duty; let z, y = 0, pit = 0;
    if (p < d) { const q = p / d; z = .5 - q; pit = q > .72 ? (q - .72) / .28 * 34 : (1 - Math.min(1, q / .14)) * -16; } else { const q = (p - d) / (1 - d), e = q * q * (3 - 2 * q); z = -.5 + e; y = Math.sin(q * Math.PI) ** .8; pit = lerp(38, -18, e); }
    const G = this.def.gait, lift = lerp(G.lift ?? .13, G.runLift ?? .30, g.run) * (s === 'L' && g.lp ? 1 - g.lp * .8 : 1), st = g.stride * g.duty * z; out[0] = st * g.fx * g.mw; out[1] = y * lift * this.legLen * g.mw; out[2] = st * g.fz * g.mw; out[3] = pit * g.mw * (g.fz < 0 ? -.5 : 1) * lerp(.6, 1, g.run); return out;
  }

  /** What is driven into the ground reaches the ground, however long it is: from `from` to `to` (a clip's `stones`: [[from, to]...]) the arm goes up or down in its shoulder, thirty degrees at most, until the head of the weapon lies on the floor. */
  stones() {
    let w = 0; for (const L of this.layers) if (L.c.stones) for (const [a, b] of L.c.stones) w = Math.max(w, sstep(0, 1, L.w) * (L.out !== null ? sstep(0, 1, L.out / L.ow) : 1) * sstep(a - .05, a, L.t) * (1 - sstep(b, b + .14, L.t))); if (w < .001) return; const h = this.shy.find((x) => x.s === 'R'), { wp, wq, lq, par, id } = this, j = id.handR, u = id.armR; if (!h) return;
    qRot(T, 0, wq, j * 4, ...h.u); qRot(T, 4, wq, j * 4, ...h.p); const [x, y, z] = [0, 1, 2].map((c) => wp[j * 3 + c] + T[4 + c] + T[c] * h.len - wp[u * 3 + c]), l = Math.hypot(x, z), d = Math.hypot(l, y); if (l < .05) return; const low = y - h.r * 1.6 * Math.sqrt(Math.max(0, 1 - T[1] * T[1])), to = clamp((y - low - wp[u * 3 + 1]) / d, -.99, .99), a = clamp(Math.asin(to) - Math.asin(clamp(y / d, -1, 1)), -30 * DEG, 30 * DEG) * w, k = Math.sin(a / 2) / l;
    T[8] = -z * k; T[9] = 0; T[10] = x * k; T[11] = Math.cos(a / 2); for (let c = 0; c < 4; c++) T[12 + c] = wq[u * 4 + c]; qMul(wq, u * 4, T, 8, T, 12); qInvMul(lq, u * 4, wq, par[u] * 4, wq, u * 4); this.follow(u);
  }
  /** Whoever has struck stands: a clip's `soles` ([[from, to, 'L', 'R' or 'LR', how far the heel is up in degrees]...]) says when which boot is on the floor, whatever the recording did there. It comes down in the eight hundredths before; the hips follow by as much as the leg is too short for. What it cures is found by tools/tests/landed.mjs. */
  stands(mw) {
    const W = this.sole ||= [0, 0], H = this.heel ||= [0, 0]; W[0] = W[1] = 0; for (const L of this.layers) if (L.c.soles) { const w0 = sstep(0, 1, L.w) * (L.out !== null ? sstep(0, 1, L.out / L.ow) : 1) * (1 - mw); for (const [a, b, who = 'LR', up = 0] of L.c.soles) { const w = w0 * sstep(a - .08, a, L.t) * (1 - sstep(b, b + .14, L.t)); for (let q = 0; q < 2; q++) if (who.includes('LR'[q]) && w > W[q]) { W[q] = w; H[q] = up; } } }
  }

  /** A boot is put down and stays where it is until it is lifted: a clip's `steps` ([[from, to, 'L' or 'R', how high it is lifted in metres (.08), how far its heel is up once it is down, in degrees, 'home': to where it stands when he stands]...], the times may go on into the way home; `on`: only from that second). Between its steps a boot stands where it came down, whatever the recording does with it;
   *  a deed begins with the boots where they are, so blow follows upon blow without a slide. This is how recordings that begin the other foot forward are played: he changes his feet, one after the other. Found by tools/tests/glide.mjs. */
  steps(ft, mw) {
    const Y = this.lift ||= [0, 0], N = this.faced ||= [null, null]; Y[0] = Y[1] = 0; N[0] = N[1] = null; let k = 1 - mw; if (!this.layers.length && mw < .01 && this.trod) { const S = this.stood ||= [[0, 0, 0], [0, 0, 0]]; for (let q = 0; q < 2; q++) for (let c = 0; c < 3; c++) S[q][c] = this.trod[q][c]; } if (k < .01) { for (const L of this.layers) L.feet = null; return; }
    for (let i = this.layers.length - 1; i >= 0 && k > .01; i--) {
      const L = this.layers[i], T = L.t, out = L.out !== null ? clamp(L.out / L.ow) : 1; if (!L.c.steps && this.def.moves?.tread && !L.c.hold && !L.c.loop && !L.c.loose) { this.treads(ft, L, k, out); return; } if (!L.c.steps || T < (L.c.on || 0)) { k *= 1 - sstep(0, 1, L.w) * out; continue; } if (!L.feet) L.feet = [0, 1].map((q) => ({ x: this.trod?.[q][0] ?? ft[q][0], z: this.trod?.[q][1] ?? ft[q][2], a: this.trod?.[q][2] ?? 0, i: 0, up: 0, of: L.c.steps.filter((s) => s[2] === 'LR'[q]) }));
      for (let q = 0; q < 2; q++) {
        const A = L.feet[q], o = ft[q]; this.pivot(A); while (A.i < A.of.length && T >= A.of[A.i][1]) { A.x = this.trod[q][0]; A.z = this.trod[q][1]; A.a = this.trod[q][2]; A.up = A.of[A.i][4] || 0; A.i++; A.at = null; } const s = A.of[A.i], on = s && T > s[0], u = on ? (T - s[0]) / (s[1] - s[0]) : 0, f = sstep(0, .84, u) /* it is over the spot before it comes down */, w = k * (s ? 1 : A.home ? 1 : sstep(0, 1, out)), b = Math.sin(Math.PI * u), H = s?.[5] && this.stood?.[q] || (!s && A.of.at(-1)?.[5] ? A.home : null), at = u > .8 ? A.at ||= H ? [H[0], H[1]] : [o[0], o[2]] : H || null /* once it comes down its spot is settled, wherever the recording goes on to */, tx = at ? at[0] : o[0], tz = at ? at[1] : o[2]; if (s?.[5]) A.home = H;
        o[0] = lerp(o[0], lerp(A.x, tx, f), w); o[2] = lerp(o[2], lerp(A.z, tz, f), w); this.sole[q] = Math.max(this.sole[q], w); this.heel[q] = lerp(this.heel[q], lerp(A.up, s?.[4] || 0, f) + b * (1 - u) * 44, w); Y[q] = b * (s?.[3] ?? .08) * w; N[q] = [A.a, f, w, H ? H[2] : null, A];
      } return;
    }
  }

  /** A boot that stands and is dragged round by the hips turns on its ball, not on its heel. */
  pivot(A) { if (A.to === undefined || A.to === null) return; const l = this.legLen * .135, a = A.a * DEG, b = A.to * DEG; A.x += l * (Math.sin(a) - Math.sin(b)); A.z += l * (Math.cos(a) - Math.cos(b)); A.a = A.to; A.to = null; }
  /** The same for every deed that does not say it itself (a hero's `moves: { tread: true }`; `loose: true` on a deed that is not to have it): a boot stands until the recording has it a span away or in the air, then it steps there, one after the other; what the recording lifts high goes as it was recorded. On the way home the last step is into the stand. */
  treads(ft, L, k, out) {
    const T = L.t, LL = this.legLen, Y = this.lift, N = this.faced; if (!L.feet) L.feet = [0, 1].map((q) => ({ x: this.trod?.[q][0] ?? ft[q][0], z: this.trod?.[q][1] ?? ft[q][2], a: this.trod?.[q][2] ?? 0, go: null, free: false, s: 1, t: T }));
    for (let q = 0; q < 2; q++) {
      const A = L.feet[q], B = L.feet[1 - q], o = ft[q], S = this.stood?.[q], h = o[1] - this.leg['LR'[q]].f[1], home = S && L.out !== null && out < .72, dt = Math.max(0, T - A.t); A.t = T; this.pivot(A);
      if (A.go && T >= A.go.b) { A.x = this.trod[q][0]; A.z = this.trod[q][1]; A.a = this.trod[q][2]; A.home = A.go.home; A.go = null; if (h > .14 && !A.home) { A.free = true; A.s = 0; } }
      if (A.free) { if (h < .055) { A.free = false; A.x = o[0]; A.z = o[2]; A.a = this.trod[q][2]; } else { Y[q] = 0; continue; } }
      A.s = Math.min(1, A.s + dt / .06); if (!A.go) { const tx = home ? S[0] : o[0], tz = home ? S[1] : o[2], d = Math.hypot(tx - A.x, tz - A.z), wait = B.go && T < B.go.a + (B.go.b - B.go.a) * .7; if (!A.home && !wait && (d > (home ? .03 : .16) || h > .14)) { const D = Math.max(.09, Math.min(.19, .09 + d * .11)); A.go = { a: T, b: T + (home ? Math.min(D, Math.max(.07, L.out - .01)) : D), home, h: Math.min(.10, .03 + d * .14) }; } }
      const G = A.go, u = G ? clamp((T - G.a) / (G.b - G.a)) : 0, f = sstep(0, .84, u), b = Math.sin(Math.PI * u), H = (G?.home || A.home) && S, w = k * A.s, at = u > .8 ? G.at ||= H ? [S[0], S[1]] : [o[0], o[2]] : H ? S : null, tx = at ? at[0] : o[0], tz = at ? at[1] : o[2], g = this.heel[q] * this.sole[q];
      o[0] = lerp(o[0], lerp(A.x, tx, f), k); o[2] = lerp(o[2], lerp(A.z, tz, f), k); this.heel[q] = lerp(g, b * (1 - u) * 40, G ? b : 0); this.sole[q] = Math.max(this.sole[q], w); Y[q] = b * (G?.h || 0) * w; N[q] = [A.a, f, w, H ? S[2] : null, A];
    }
  }

  solve(dt, st, g) {
    const { n, par, rp, rw, lq, wq, wp, cur, ci, id } = this, LL = this.legLen, sc = st.scale || 1, IK = this.ik || (this.ik = new Float64Array(64)), ft = this.ft || (this.need = [0, 0], this.toe = [0, 0], this.ft = [new Float64Array(4), new Float64Array(4), new Float64Array(4), new Float64Array(4)]);
    if (this.close) for (const s in this.close) { const k = this.close[s], a = ci['fing' + s], b = ci['tip' + s]; if (a !== undefined) cur[a * 3 + 2] *= k[0]; if (b !== undefined) cur[b * 3 + 2] *= k[1]; }          // the poses write a closed fist as 74 and 85: how far this hand closes round what it holds, fist.js knows
    const PL = this.plus, cw = this.cw, V = this.V?.on ? this.V : null, M = V?.M, R = V?.R, cy = Math.cos(st.yaw), sy = Math.sin(st.yaw), SK = this.def.moves?.sink; let rx = cur[ci.root * 3] * LL, ry = cur[ci.root * 3 + 1] * LL, rz = cur[ci.root * 3 + 2] * LL, drop = 0; const hi = id.hips, eu = (o, i, c) => qEuler(o, i, cur[c * 3] + PL[c * 3], cur[c * 3 + 1] + PL[c * 3 + 1], cur[c * 3 + 2] + PL[c * 3 + 2]);
    eu(T, 0, ci.hips); if (V) {                                       // hand the recorded pose over to this skeleton
      for (const [A, B] of [[R, V.U], [V.RS, V.S]]) { if (A === V.RS && V.has < .001) break; for (let c = 0; c < 60; c++) A[c] = B[c]; for (let k = 0; k < 6; k++) qMul(A, (7 + k) * 4, B, (7 + k) * 4, V.fix, k * 4); } if (V.has > .001) { const A = V.RS; for (let c = 0; c < 4; c++) { T[c + 8] = A[c]; A[c] = M[c]; } turn(A, 0, T, 8, Math.min(1, V.low / V.has), V.mh, 0); }            // the torso keeps its aim while the legs run on beneath it
      const w = cw[ci.root], a = ci.root * 3; rx = lerp(M[MP] * LL, rx, w) + PL[a] * LL; ry = lerp((M[MP + 1] - REST[1]) * LL, ry, w) + PL[a + 1] * LL; rz = lerp(M[MP + 2] * LL, rz, w) + PL[a + 2] * LL; const c = ci.hips * 3; qEuler(T, 4, PL[c], PL[c + 1], PL[c + 2]); qMul(T, 8, M, 0, T, 4); turn(T, 8, T, 0, cw[ci.hips], V.mb, hi); for (let q = 0; q < 4; q++) T[q] = T[8 + q];
    }
    const ME = this.melt?.all ? this.melt : null, me = ME ? sstep(0, 1, ME.t) : 0; if (ME?.r) { rx = lerp(rx, ME.r[0], me); ry = lerp(ry, ME.r[1], me); rz = lerp(rz, ME.r[2], me); mix4(T, 0, ME.lq, hi * 4, me); } if (this.def.peace) { const a = this.at0 ||= [0, 0, 0]; a[0] = rx; a[1] = ry; a[2] = rz; }
    this.treadle(g, V); const IN = this.inward; for (let q = 0; q < 2; q++) { const s = 'LR'[q], L = this.leg[s]; if (!L) continue; const o = ft[q], k = ci['k' + s] * 3, sg = q ? -1 : 1; this.foot(s, g, o); o[0] += L.f[0] + cur[k] * LL * sg; o[1] += L.f[1] + cur[k + 1] * LL; o[2] += L.f[2] + cur[k + 2] * LL; o[1] += Math.max(0, Math.sin(Math.max(0, o[3]) * DEG)) * L.f[1] * .9; o[3] += clamp(cur[k + 1] * 60, 0, 40); if (V) { const w = cw[ci['k' + s]], m = MP + 3 + q * 3; for (let c = 0; c < 3; c++) o[c] = lerp(L.f[c] + (M[m + c] - REST[3 + q * 3 + c]) * LL, o[c], w); } o[0] += (PL[k] * LL - IN[0]) * sg; o[1] += PL[k + 1] * LL; o[2] += PL[k + 2] * LL; }
    this.stands(g.mw); this.steps(ft, st.air ? 1 : g.mw); for (let q = 0; q < 2; q++) { const w = this.sole[q], L = this.leg['LR'[q]]; if (w > .001 && L) { const a = this.heel[q] * DEG; ft[q][1] = lerp(ft[q][1], L.f[1] * Math.cos(a) + LL * .135 * Math.sin(a), w); } ft[q][1] += this.lift[q]; } if (this.def.moves?.ankle) this.balls(ft, dt);
    if (this.leg.L && !st.air) for (let q = 0; q < 2; q++) { const L = this.leg['LR'[q]], o = ft[q]; qRot(T, 4, T, 0, L.h[0] - rw[hi * 3], L.h[1] - rw[hi * 3 + 1], L.h[2] - rw[hi * 3 + 2]); const hx = rw[hi * 3] + rx + T[4], hy = rw[hi * 3 + 1] + ry + T[5], hz = rw[hi * 3 + 2] + rz + T[6], m = (L.l1 + L.l2) * .985; if (this.sole[q] > .001) { const d = Math.hypot(o[0] - hx, o[2] - hz), most = Math.sqrt(Math.max(.01, m * m - Math.max(.1, hy - o[1] - LL * .24) ** 2)); if (d > most) { const e = lerp(1, most / d, this.sole[q]); o[0] = hx + (o[0] - hx) * e; o[2] = hz + (o[2] - hz) * e; } }          // a step longer than the leg: the boot that stands comes nearer
      const hd2 = (o[0] - hx) ** 2 + (o[2] - hz) ** 2, v = Math.sqrt(Math.max(.01, m * m - hd2)), back = (o[0] - hx) * g.fx + (o[2] - hz) * g.fz < 0, need = this.need[q] = hy - o[1] - v; drop = Math.max(drop, Math.min(need, LL * lerp(.4, back ? .035 : SK ? SK[0] : .1, g.mw))); }
    const TR = this.trod ||= [[0, 0, 0], [0, 0, 0]]; for (let q = 0; q < 2; q++) { const B = this.balled?.[q]; TR[q][0] = ft[q][0] - (B?.[0] || 0); TR[q][1] = ft[q][2] - (B?.[1] || 0); }
    drop = Math.min(drop, LL * .4); if (this.def.moves?.tread && dt > 0 && !st.air && !this.fell && g.mw < .5) drop = Math.max(drop, (this.dropped || 0) - 1.3 * dt) /* the leg he hung on is lifted: he rises, he does not leap up */; if (SK && dt > 0 && !st.air && g.mw > .01) { const d = this.dropped || 0; drop = lerp(drop, d + (drop - d) * (1 - Math.exp(-SK[1] * dt)), g.mw); } /* `sink` [leg lengths, how fast]: he comes down onto the front leg as a man does, he does not fall onto it */ this.dropped = drop; for (let q = 0; q < 2; q++) { const e = this.leg.L && !st.air ? clamp(this.need[q] - drop, 0, LL * .3) * g.mw : 0; if (e > 1e-4) { ft[q][1] += e; this.toe[q] = Math.asin(Math.min(.85, e / (LL * .2))) / DEG; } else this.toe[q] = 0; const up = this.leg.L && !st.air && this.poised && this.calm.heel?.[q] * this.poised; if (up > .1) { ft[q][1] += Math.sin(up * DEG) * LL * .2; this.toe[q] += up; } } for (let c = 0; c < 4; c++) T0[c] = T[c];          // a long stride does not pull the hips down: the foot left behind rolls up on its toes instead
    for (let i = 0; i < n; i++) {
      const p = par[i], q = i * 4, ec = this.eul[i], sj = this.sprOf[i], kd = this.kindOf[i];
      // position first: it depends only on the parent
      if (p < 0) { wp[i * 3] = rp[i * 3] + (i === hi ? rx : 0); wp[i * 3 + 1] = rp[i * 3 + 1] + (i === hi ? ry - drop : 0); wp[i * 3 + 2] = rp[i * 3 + 2] + (i === hi ? rz : 0); } else { const ps = this.sc[p]; qRot(wp, i * 3, wq, p * 4, rp[i * 3] * ps, rp[i * 3 + 1] * ps, rp[i * 3 + 2] * ps); wp[i * 3] += wp[p * 3]; wp[i * 3 + 1] += wp[p * 3 + 1]; wp[i * 3 + 2] += wp[p * 3 + 2]; }
      if (i === hi) for (let c = 0; c < 4; c++) lq[q + c] = T0[c];
      else if (ec >= 0) eu(lq, q, ec);
      else if (kd) {
        const [k, s] = kd.split(':'), sg = s === 'L' ? 1 : -1;
        if (k === 'thigh' && this.leg[s]) { const L = this.leg[s], o = ft[s === 'L' ? 0 : 1], hy = cur[ci.hips * 3 + 1] * DEG * .5, j = s === 'L' ? 0 : 8; let px = L.pole[0] * Math.cos(hy) + L.pole[2] * Math.sin(hy), py = L.pole[1] + .05, pz = L.pole[2] * Math.cos(hy) - L.pole[0] * Math.sin(hy); if (V) { const w = cw[ci['k' + s]], m = KN + (s === 'L' ? 0 : 3); px = lerp(M[m], px, w); py = lerp(M[m + 1], py, w); pz = lerp(M[m + 2], pz, w); } const tn = IN[s === 'L' ? 1 : 2]; if (tn) { const c = Math.cos(tn), n = Math.sin(tn), x = px; px = x * c + pz * n; pz = pz * c - x * n; } this.reach(IK, j, L, wp[i * 3], wp[i * 3 + 1], wp[i * 3 + 2], o[0], o[1], o[2], px, py, pz); qInvMul(lq, q, wq, p * 4, IK, j); }
        else if (k === 'shin') qInvMul(lq, q, wq, p * 4, IK, (s === 'L' ? 0 : 8) + 4);
        else if (k === 'foot') { const o = ft[s === 'L' ? 0 : 1]; qEuler(T, 8, o[3], cur[ci.hips * 3 + 1] * .3, 0); if (V) { const m = (s === 'L' ? 13 : 14) * 4, w = 1 - cw[ci['k' + s]]; mix4(T, 8, M, m, w); } const tn = IN[s === 'L' ? 1 : 2]; if (tn) { qEuler(T, 12, 0, tn / DEG, 0); qMul(T, 16, T, 12, T, 8); for (let c = 0; c < 4; c++) T[8 + c] = T[16 + c]; } const fl = this.sole[s === 'L' ? 0 : 1]; const e = s === 'L' ? 0 : 1, F = this.faced?.[e]; if (fl > .001 || this.trod) { qRot(T, 12, T, 8, 0, 0, 1); const y0 = Math.atan2(T[12], T[14]) / DEG; qRot(T, 12, wq, hi * 4, 0, 0, 1); const hp = Math.hypot(T[12], T[14]) > .3 ? Math.atan2(T[12], T[14]) / DEG : 0, round = (x) => x - 360 * Math.round(x / 360) /* a boot goes round with the hips, no further from where they look than this, and the short way */; let y = hp + clamp(round(y0 - hp), -52, 52); if (F) { const a = round(F[0] - y), b = F[3] === null ? 0 : round(F[3] - y); let d = F[3] !== null && F[1] > .999 ? b : clamp(a + round(b - a) * F[1], Math.min(-38, b), Math.max(38, b)); if (F[4] && F[1] < .001) { if (Math.abs(a - d) > .5) F[4].to = round(y + d) /* it is dragged round, on its ball, with the next picture (`pivot`), and stays so */; d = a; } y += d * F[2]; } y = round(y); this.trod[e][2] = F ? y : y0; if (fl > .001) { qEuler(T, 16, this.heel[e], y, 0); mix4(T, 8, T, 16, fl); } } const up = this.toe[s === 'L' ? 0 : 1]; if (up) { qEuler(T, 12, up, 0, 0); qMul(T, 16, T, 12, T, 8); for (let c = 0; c < 4; c++) T[8 + c] = T[16 + c]; } if (this.def.moves?.ankle && !this.fell) this.ankle(e, p, i, dt, (1 - g.mw) * sstep(.3, .5, wp[id.hips * 3 + 1] / LL) * this.layers.reduce((m, L) => Math.max(m, sstep(0, 1, L.w) * (L.out !== null ? clamp(L.out / L.ow) : 1)), 0) /* not while he lies, and not in the stand: how he stands is posed */); qInvMul(lq, q, wq, p * 4, T, 8); }
        else if (k === 'clav' || k === 'pauld') { this.armDir(s, sg); qPart(lq, q, T, 12, k === 'clav' ? .18 : .5); }
        else {                                                        // arm, fore, hand: rotations that make each segment point where it is told
          const A = this.armR[s], gr = this.def.quad ? clamp(cur[ci.gr * 3 + (s === 'L' ? 0 : 1)]) : 0;
          if (k === 'arm') {
            this.armDir(s, sg); const ch = this.chestI; if (p === ch) for (let c = 0; c < 4; c++) lq[q + c] = T[12 + c]; else { qInvMul(T, 16, wq, p * 4, wq, ch * 4); qMul(lq, q, T, 16, T, 12); }
            if (gr > 0) { const o = ft[s === 'L' ? 2 : 3], L = A.ik, gg = { ...g, off: .5 + (this.def.gait.lag || .08) }; this.foot(s, gg, o); const k0 = ci['h' + s] * 3; o[0] += L.f[0]; o[1] += L.f[1]; o[2] += L.f[2]; const j = s === 'L' ? 16 : 24; this.reach(IK, j, L, wp[i * 3], wp[i * 3 + 1], wp[i * 3 + 2], o[0], o[1], o[2], ...L.pole); qInvMul(T, 20, wq, p * 4, IK, j); mix4(lq, q, T, 20, gr); }
          } else if (k === 'fore') { const c = ci['f' + s] * 3; qInvMul(T, 24, wq, p * 4, wq, this.chestI * 4); qRot(T, 28, T, 24, cur[c] * sg, cur[c + 1], cur[c + 2]); unit3(T, 28); qArc(lq, q, A.f[0], A.f[1], A.f[2], T[28], T[29], T[30]); if (gr > 0) { qInvMul(T, 20, wq, p * 4, IK, (s === 'L' ? 16 : 24) + 4); mix4(lq, q, T, 20, gr); } }
          else { const c = ci['h' + s] * 3; qInvMul(T, 24, wq, p * 4, wq, this.chestI * 4); qRot(T, 28, T, 24, cur[c] * sg, cur[c + 1], cur[c + 2]); unit3(T, 28); qArc(lq, q, A.h[0], A.h[1], A.h[2], T[28], T[29], T[30]); if (gr > 0) { const o = ft[s === 'L' ? 2 : 3]; qEuler(T, 8, clamp(o[3], 0, 40), 0, 0); qInvMul(T, 20, wq, p * 4, T, 8); mix4(lq, q, T, 20, gr); } }
        }
      } else if (sj < 0) { lq[q] = lq[q + 1] = lq[q + 2] = 0; lq[q + 3] = 1; }
      if (V && i !== hi && V.of[i] >= 0 && V.of[i] < 13 && V.tw[V.c[i]] < .999) {                                                    // as it was recorded, against the bone it hangs from: standing and going, then the action, then what the action writes itself
        const m = V.of[i], u = V.up[i], c = V.c[i], K = V.kw[c], W = V.sw[c], t = V.tw[c]; if (m < 5) qEuler(T, 12, PL[c * 3], PL[c * 3 + 1], PL[c * 3 + 2]); for (let k = 0; k < 4; k++) T[32 + k] = T[24 + k] = lq[q + k];
        const from = (A, o) => { if (u < 0) for (let k = 0; k < 4; k++) T[8 + k] = A[m * 4 + k]; else qInvMul(T, 8, A, u * 4, A, m * 4); if (m < 5) qMul(T, o, T, 8, T, 12); else for (let k = 0; k < 4; k++) T[o + k] = T[8 + k]; };
        if (W < .999) { from(R, 16); turn(T, 32, T, 16, 1 - K, V.mb, i); } if (W > .001) { from(V.RS, 20); turn(T, 32, T, 20, W, V.ms, i); } if (t > .001) turn(T, 32, T, 24, t, V.mt, i); for (let k = 0; k < 4; k++) lq[q + k] = T[32 + k];
      } else if (V && kd[0] === 'p') { const s = kd[6], m = s === 'L' ? 7 : 8, c = ci['a' + s]; qInvMul(T, 8, R, 8, R, m * 4); if (V.sw[c] > .001) { qInvMul(T, 16, V.RS, 8, V.RS, m * 4); turn(T, 8, T, 16, V.sw[c], V.ms, i); } qPart(T, 12, T, 8, .5); mix4(lq, q, T, 12, 1 - cw[c]); }
      if (me > .001 && i !== hi && sj < 0 && kd[0] !== 't' && kd[0] !== 's' && kd.slice(0, 4) !== 'foot') mix4(lq, q, ME.lq, q, me);
      if (sj >= 0) this.dangle(this.spr[sj], i, p, dt, st, cy, sy, sc, ft);
      if (p < 0) for (let c = 0; c < 4; c++) wq[q + c] = lq[q + c]; else qMul(wq, q, wq, p * 4, lq, q);
    }
    this.warded = this.def.moves?.ward ? this.ward() : false;
    if (this.holds) for (const h of this.holds) if (h.pull) this.draw(h, dt);
    if (this.fists) { this.wrist('R', true, dt); this.wrist('L', true, dt); }
    if (this.shy) for (const h of this.shy) { this.clearFace(h, dt); this.roundHead(h, dt); if (this.fists) { this.wrist(h.s, false); this.aside(h); if (!this.holds?.some((x) => x.pull)) this.clearBody(h, dt); } }
    if (this.shy) this.stones();
    if (this.holds) for (const h of this.holds) this.hold(h, dt);
    if (this.fists && !(this.fell > .5) && !this.def.quad) for (const s of ['L', 'R']) if (!this.fists[s] && this.armR[s]) this.ease(s, .95, .56);
    if (this.palm) this.offer(this.palm, dt);
    const F = this.fell = this.falling(), top = this.layers[this.layers.length - 1], down = top && top.hold && top.out === null && top.name?.startsWith('die') && this.leg.L !== undefined && !this.def.quad ? clamp(top.t / .35 - .4) : 0; if (F || down || this.sink) this.limp(F, dt, down); if (F) this.drag(F);
    this.wdt = dt; if (this.fists) { this.sinew('L'); this.sinew('R'); } else { if (!this.def.quad && !(this.fell > .5)) for (const s of ['L', 'R']) if (this.armR[s] && id['hand' + s] !== undefined) this.ease(s, 1, .5); this.wring('L'); this.wring('R'); } this.late = false; this.steady(dt); if (this.late && this.fists && this.shy) this.again(); if (this.late && this.holds) for (const h of this.holds) if (h.pull && (h.W ?? h.w) > .3) this.regrip(h, dt);
    const B = this.o.bones; for (let i = 0; i < n; i++) { const q = i * 4, b = B[i]; b.quaternion.set(lq[q], lq[q + 1], lq[q + 2], lq[q + 3]); if (this.sc[i] !== 1 || b.scale.x !== 1) b.scale.setScalar(this.sc[i]); }
    B[hi].position.set(wp[hi * 3], wp[hi * 3 + 1], wp[hi * 3 + 2]);
    const s = this.st; s.x = st.x; s.y = st.y || 0; s.z = st.z; s.yaw = st.yaw; s.scale = sc; const r = this.o.root; r.position.set(st.x, st.y || 0, st.z); r.rotation.y = st.yaw; r.scale.setScalar(sc);
    if (this.chestI !== undefined) { qEuler(T, 32, cur[ci.sh * 3 + 1], cur[ci.sh * 3], cur[ci.sh * 3 + 2]); qMul(T, 36, wq, this.chestI * 4, T, 32); if (this.warded) { for (let c = 0; c < 4; c++) T[32 + c] = T[36 + c]; qMul(T, 36, this.wardQ, 0, T, 32); } if (V && id.handL !== undefined) { qMul(T, 40, wq, id.foreL * 4, V.sh, 0); qMul(T, 44, wq, id.handL * 4, V.sh, 4); mix4(T, 40, T, 44, .5); if (this.def.moves?.plumb) this.plumb(40, this.def.moves.plumb); mix4(T, 36, T, 40, 1 - Math.max(cw[ci.sh], cw[ci.fL])); } this.shield.set(T[36], T[37], T[38], T[39]); }
  }

  /** A boot turns with the man over it. The knee is a hinge: the toes point where it bends, give or take M[0] degrees; the shin leans sideways over the boot by no more than M[1], and forwards by no more than M[2], then the heel comes up (`moves.ankle: [40, 26, 40]`). Where hips and knee go round or down while the sole stands (T[8..11], as it is to stand), the boot turns on its ball by as little as is needed, flat on the floor as it was.
   *  What is wanted here is done in the next picture, boot, ankle and hips together (`balls`, before the leg is reached out). What it cures: tools/tests/ankles.mjs. */
  ankle(e, k, f, dt, w) {
    const M = this.def.moves.ankle, A = (this.turned ||= [0, 1].map(() => ({ a: 0, up: 0, A: 0, U: 0, x: 0, z: 1, t: 0, p: 0 })))[e], q = this.wq, i = k * 4; T[12] = -q[i]; T[13] = -q[i + 1]; T[14] = -q[i + 2]; T[15] = q[i + 3];
    qRot(T, 16, T, 8, 0, 0, 1); qRot(T, 20, T, 8, 1, 0, 0); const [zx, zy, zz, , xx, xy, xz] = T.subarray(16, 23), go = (a, o) => { const c = Math.cos(a), n = Math.sin(a); qRot(T, 24, T, 12, zx * c + zz * n, zy, zz * c - zx * n); qRot(T, 28, T, 12, xx * c + xz * n, xy, xz * c - xx * n); o[0] = Math.atan2(T[24], T[26]) / DEG; o[1] = Math.asin(clamp(T[29], -1, 1)) / DEG; o[2] = Math.asin(clamp(T[25], -1, 1)) / DEG; if (Math.hypot(T[24], T[26]) < .3) o[0] = 0; return Math.max(0, Math.abs(o[0]) - M[0]) ** 2 + Math.max(0, Math.abs(o[1]) - M[1]) ** 2 + (o[2] < 0 ? Math.max(0, -50 - o[2]) ** 2 : .3 * Math.max(0, o[2] - M[2]) ** 2); };
    const o = this.ankled ||= [0, 0, 0]; const was = A.A / DEG, K = .02 * clamp(1 / 60 / Math.max(dt, .002), .2, 4), c0 = (d) => go(d * DEG, o) + d * d * .004 + (d - was) ** 2 * K /* it keeps to what it wanted a picture ago, or it trembles between two ways out */; let a = 0, best = c0(0); if (best > .01) { for (let d = -156; d <= 156; d += 12) { const c = c0(d); if (c < best) { best = c; a = d; } } { const c = c0(was); if (c < best) { best = c; a = was; } } for (let h = 6; h > .4; h /= 2) for (const d of [a - h, a + h]) { const c = c0(d); if (c < best) { best = c; a = d; } } } a *= DEG * w; go(a, o);
    A.A = a; A.U = clamp(o[2] - M[2], 0, 48) * w; const l = Math.hypot(zx, zz); A.p = l > .3 ? 1 : 0; if (A.p) { A.x = zx / l; A.z = zz / l; A.t = Math.atan2(-zy, l); }
    if (Math.abs(A.a) > .002) { T[12] = 0; T[13] = Math.sin(A.a / 2); T[14] = 0; T[15] = Math.cos(A.a / 2); qMul(T, 16, T, 12, T, 8); for (let j = 0; j < 4; j++) T[8 + j] = T[16 + j]; } if (A.up > .1) { qEuler(T, 12, A.up, 0, 0); qMul(T, 16, T, 8, T, 12); for (let j = 0; j < 4; j++) T[8 + j] = T[16 + j]; }
  }
  /** The ball of a boot that `ankle` turns, or whose heel it raises, stays on its spot: the ankle goes round it. */
  balls(ft, dt) {
    const B = this.balled ||= [[0, 0], [0, 0]], LB = this.legLen * .135, r = (x) => 1 - Math.exp(-x * Math.max(0, dt)); for (let q = 0; q < 2; q++) { const A = this.turned?.[q], L = this.leg['LR'[q]]; B[q][0] = B[q][1] = 0; if (!A || !L) continue; if (this.fell) A.A = A.U = 0; A.a += (A.A - A.a) * r(Math.abs(A.A) > Math.abs(A.a) ? 30 : 12); A.up += (A.U - A.up) * r(A.U > A.up ? 30 : 12); if (!A.p || Math.abs(A.a) < .002 && A.up < .1) continue;
      const o = ft[q], h = L.f[1], u = A.t + A.up * DEG, x0 = h * Math.sin(A.t) - LB * Math.cos(A.t), x1 = h * Math.sin(u) - LB * Math.cos(u), y0 = h * Math.cos(A.t) + LB * Math.sin(A.t), y1 = h * Math.cos(u) + LB * Math.sin(u), w = 1 - sstep(.05, .14, o[1] - y0), c = Math.cos(A.a), n = Math.sin(A.a); B[q][0] = ((A.x * c + A.z * n) * x1 - A.x * x0) * w; B[q][1] = ((A.z * c - A.x * n) * x1 - A.z * x0) * w; o[0] += B[q][0]; o[2] += B[q][1]; o[1] += (y1 - y0) * w; }
  }
  /** The haft is too far for the second hand: the first one bends until both reach. But a weapon flung wide is not hauled back across the chest for it, then the second hand lets go. */
  draw(h, dt = 0) {
    const { wp, wq, lq, par, id } = this, A = this.armR[h.s], o = h.s === 'L' ? 'R' : 'L', B = this.armR[o]; if (!A || !B || !(h.w > .01)) return; const a = id['arm' + h.s], f = id['fore' + h.s], sg = h.s === 'L' ? 1 : -1, O = h.o ||= new Float64Array(3), J = h.j ||= new Float64Array(16); h.at(O);
    const len = Math.hypot(A.hip[0] - A.ik.f[0], A.hip[1] - A.ik.f[1], A.hip[2] - A.ik.f[2]), dx = O[0] - wp[f * 3], dy = O[1] - wp[f * 3 + 1], dz = O[2] - wp[f * 3 + 2], L = Math.hypot(dx, dy, dz) || 1; O[0] -= dx / L * len * .8; O[1] -= dy / L * len * .8; O[2] -= dz / L * len * .8;
    const max = (A.ik.l1 + A.ik.l2) * .965, ex = O[0] - wp[a * 3], ey = O[1] - wp[a * 3 + 1], ez = O[2] - wp[a * 3 + 2], d = Math.hypot(ex, ey, ez), over = d - max; const k1 = over <= 0 ? 0 : over / d * 1.06 * h.w * (1 - clamp((over - .16) / .16)), k0 = h.k ?? k1, k = h.k = dt > 0 ? k0 + clamp((k1 - k0) / (GRIP * .3 * dt), -1, 1) * GRIP * .3 * dt : k1; if (k < 1e-4) return;
    const j = id['hand' + o], u = id['arm' + o], e = id['fore' + o], keep = [wq[j * 4], wq[j * 4 + 1], wq[j * 4 + 2], wq[j * 4 + 3]]; this.reach(J, 0, B.ik, wp[u * 3], wp[u * 3 + 1], wp[u * 3 + 2], wp[j * 3] - ex * k, wp[j * 3 + 1] - ey * k, wp[j * 3 + 2] - ez * k, -sg * .75, -.8, -.25);
    for (let c = 0; c < 4; c++) wq[u * 4 + c] = J[c]; qInvMul(lq, u * 4, wq, par[u] * 4, wq, u * 4); this.follow(u); for (let c = 0; c < 4; c++) wq[e * 4 + c] = J[4 + c]; qInvMul(lq, e * 4, wq, par[e] * 4, wq, e * 4); this.follow(e); for (let c = 0; c < 4; c++) wq[j * 4 + c] = keep[c]; qInvMul(lq, j * 4, wq, par[j] * 4, wq, j * 4); this.follow(j);
  }
  /** A second hand on something: bends the arm so that the palm meets a point (creature's frame), after everything else is posed. h: {s: 'L'|'R', at(out) fills x y z, w: 0..1, dir: which way the fingers lie, or none} */
  hold(h, dt = 0) {
    const { wp, wq, lq, rp, par, id } = this, A = this.armR[h.s]; if (!A || !(h.w > .01)) return; const a = id['arm' + h.s], f = id['fore' + h.s], b = id['hand' + h.s], p = par[a], sg = h.s === 'L' ? 1 : -1, O = h.o ||= new Float64Array(3), J = h.j ||= new Float64Array(16); h.at(O);
    const pl = [A.hip[0] - A.ik.f[0], A.hip[1] - A.ik.f[1], A.hip[2] - A.ik.f[2]], len = Math.hypot(...pl); let dx = O[0] - wp[f * 3], dy = O[1] - wp[f * 3 + 1], dz = O[2] - wp[f * 3 + 2]; const L = Math.hypot(dx, dy, dz) || 1; O[0] -= dx / L * len * .8; O[1] -= dy / L * len * .8; O[2] -= dz / L * len * .8;         // the wrist stops short of the grip
    let W = h.w; if (h.pull && h.keep) W = h.W ?? W; else if (h.pull) { const d = Math.hypot(O[0] - wp[a * 3], O[1] - wp[a * 3 + 1], O[2] - wp[a * 3 + 2]) - (A.ik.l1 + A.ik.l2) * .965; W *= 1 - clamp((d - .05) / .14); const m = GRIP * dt, w0 = h.W ?? W; W = h.W = dt > 0 ? w0 + clamp(W - w0, -m, m) : W; if (W < .01) return; }          // what cannot be reached is let go
    this.reach(J, 0, A.ik, wp[a * 3], wp[a * 3 + 1], wp[a * 3 + 2], O[0], O[1], O[2], sg * .75, -.8, -.25);
    if (h.axis && h.v) {                                                                                  // the hollow of the fist on the haft, the thumb towards its head: the hand turns first, then the wrist goes where that wants it
      const u = h.axis(), G = this.rw, r = h.r ||= [0, 1, 2].map((c) => G[id['fing' + h.s] * 3 + c] - G[b * 3 + c]), d0 = h.d0 ||= [0, 1, 2].map((c) => G[b * 3 + c] - G[f * 3 + c]), at = [0, 0, 0]; h.at(at);
      for (let k = 0; k < 3; k++) { qRot(T, 0, J, 4, ...d0); const l = Math.hypot(T[0], T[1], T[2]) || 1, d = (T[0] * u[0] + T[1] * u[1] + T[2] * u[2]) / l * .72, x = [T[0] / l - u[0] * d, T[1] / l - u[1] * d, T[2] / l - u[2] * d]; this.frameQ(T, 4, ...x, ...u); this.frameQ(T, 8, ...r, 0, 0, 1); qSetInv(T, 12, T, 8); qMul(J, 8, T, 4, T, 12); qRot(T, 0, J, 8, h.v.x, h.v.y, h.v.z); const lam = h.lam || 0; this.reach(J, 0, A.ik, wp[a * 3], wp[a * 3 + 1], wp[a * 3 + 2], at[0] - T[0], at[1] - T[1], at[2] - T[2], sg * .75 + u[0] * lam, -.8 + u[1] * lam, -.25 + u[2] * lam); }
      qRot(T, 0, J, 4, ...d0); const lie = (T[0] * u[0] + T[1] * u[1] + T[2] * u[2]) / (Math.hypot(...d0) || 1), to = clamp((h.lam || 0) * .9 + Math.sign(lie) * Math.max(0, Math.abs(lie) - .5) * 3, -2.4, 2.4), m = 12 * dt; h.lam = dt > 0 ? (h.lam || 0) + clamp(to - (h.lam || 0), -m, m) : to;          // a forearm that lies along the haft cannot close a fist on it: the elbow goes where it comes across
    }
    const mixq = (i, w, j) => { T[0] = lq[i * 4]; T[1] = lq[i * 4 + 1]; T[2] = lq[i * 4 + 2]; T[3] = lq[i * 4 + 3]; if (w < 0) qSet(T, 4, 0, 0, 0, 1); else qInvMul(T, 4, wq, w * 4, J, j); mix4(T, 0, T, 4, W); for (let c = 0; c < 4; c++) lq[i * 4 + c] = T[c]; qMul(wq, i * 4, wq, par[i] * 4, lq, i * 4); };
    const place = (i) => { const q = par[i]; qRot(wp, i * 3, wq, q * 4, rp[i * 3], rp[i * 3 + 1], rp[i * 3 + 2]); for (let c = 0; c < 3; c++) wp[i * 3 + c] += wp[q * 3 + c]; };
    mixq(a, p, 0); place(f); mixq(f, a, 4); place(b); if (h.axis && h.v) mixq(b, f, 8); else mixq(b, -1, 0); for (const k of ['fing', 'tip']) { const i = id[k + h.s]; if (i === undefined) break; place(i); qMul(wq, i * 4, wq, par[i] * 4, lq, i * 4); }
  }

  /** Nobody carries a blade across his own eyes: a haft that would pass before the face is turned out of the way in the fist. h: {s, u: which way it points in the hand's own frame, p: where it is held, len, r}. Not during a blow. */
  clearFace(h, dt) {
    const { wp, wq, lq, par, id } = this, j = id['hand' + h.s], c = id.head; if (j === undefined || c === undefined) return; const L = this.layers[this.layers.length - 1], busy = L && L.out === null && !/^(guard|hurt|idle)/.test(L.name || ''); h.k = (h.k ?? 1) + ((busy ? 0 : 1) - (h.k ?? 1)) * (1 - Math.exp(-(busy ? 26 : 9) * dt)); if (h.k < .02) return;
    const sz = this.tall / 1.8; qRot(T, 0, wq, j * 4, ...h.u); const u = [T[0], T[1], T[2]]; qRot(T, 0, wq, j * 4, ...h.p); const p = [wp[j * 3] + T[0], wp[j * 3 + 1] + T[1], wp[j * 3 + 2] + T[2]]; qRot(T, 0, wq, c * 4, 0, .09 * sz, .03 * sz); const v = [wp[c * 3] + T[0] - p[0], wp[c * 3 + 1] + T[1] - p[1], wp[c * 3 + 2] + T[2] - p[2]], d = Math.hypot(...v) || 1, t = v[0] * u[0] + v[1] * u[1] + v[2] * u[2];
    const R = (h.r + .15) * sz; if (t <= 0 || t > h.len + R || d < R * .6) return; const off = Math.sqrt(Math.max(0, d * d - t * t)), a = Math.atan2(off, t), want = Math.asin(Math.min(.9, R / d)); if (a >= want) return;
    const f = this.id.chest * 4; qRot(T, 0, wq, f, h.s === 'L' ? 1 : -1, 0, .35); const w = [u[0] + T[0] * .22, u[1] + T[1] * .22, u[2] + T[2] * .22], x = [v[1] * w[2] - v[2] * w[1], v[2] * w[0] - v[0] * w[2], v[0] * w[1] - v[1] * w[0]], l = Math.hypot(...x) || 1, q = Math.min(.8, want - a) * h.k / 2, s = Math.sin(q) / l;
    T[4] = x[0] * s; T[5] = x[1] * s; T[6] = x[2] * s; T[7] = Math.cos(q); for (let i = 0; i < 4; i++) T[8 + i] = wq[j * 4 + i]; qMul(wq, j * 4, T, 4, T, 8); qInvMul(lq, j * 4, wq, par[j] * 4, wq, j * 4); this.follow(j);
  }
  /** And during a blow or a spell: whatever is swung goes round the head, never through it. The arm carries fist and weapon aside by as much as is missing, along the way the swing leaves free; it begins before the head is reached and nothing jumps. */
  roundHead(h, dt) {
    const { wp, wq, lq, par, id } = this, j = id['hand' + h.s], c = id.head, a = id['arm' + h.s], e = id['fore' + h.s]; if (!h.u || j === undefined || c === undefined || a === undefined || this.def.quad) return; const F = h.f ||= [0, 0, 0], N = h.n ||= [0, 0, 0], was = h.was ||= new Float64Array(7), k = this.fell > .1 ? 0 : 1 - (h.k ?? 1);
    const sz = this.tall / 1.8, R = (.19 + Math.min(.05, h.r * .6)) * sz, look = () => { qRot(T, 0, wq, j * 4, ...h.u); qRot(T, 4, wq, j * 4, ...h.p); qRot(T, 8, wq, c * 4, 0, .09 * sz, .03 * sz); for (let i = 0; i < 3; i++) T[12 + i] = wp[j * 3 + i] + T[4 + i] - wp[c * 3 + i] - T[8 + i]; const s = clamp(-(T[12] * T[0] + T[13] * T[1] + T[14] * T[2]), -(h.back || 0), h.len); return [T[12] + T[0] * s, T[13] + T[1] * s, T[14] + T[2] * s, s]; };          // the point of the weapon nearest to the middle of the head, seen from there
    const v = look(), s = v[3], w = [0, 0, 0], go = was[6] && dt > 0 ? 1 / dt : 0; let sp = 0; for (let i = 0; i < 3; i++) { w[i] = (T[12 + i] + T[i] * s - was[i] - was[3 + i] * s) * go; sp += w[i] * w[i]; } for (let i = 0; i < 3; i++) { was[i] = T[12 + i]; was[3 + i] = T[i]; } was[6] = 1; sp = Math.sqrt(sp) || 1; const quick = clamp((sp - 1.2) / 2.5), on = (v[0] * w[0] + v[1] * w[1] + v[2] * w[2]) / sp;
    const A = R + .30 * sz * quick, far = clamp(Math.abs(on) * quick / A), bump = (1 - far * far) ** 2, o = [0, 1, 2].map((i) => v[i] - w[i] / sp * on * quick); let push = 0;
    if (k > .02 && bump > 0 && Math.hypot(...o) < R) { qRot(T, 16, wq, id.chest * 4, (h.s === 'L' ? 1 : -1) * .8, .35, .75); const b = [T[16], T[17], T[18]], along = quick * (b[0] * w[0] + b[1] * w[1] + b[2] * w[2]) / sp; const m = o.map((x, i) => x + (b[i] - w[i] / sp * along) * .05 * sz + N[i] * .12 * sz), l = Math.hypot(...m) || 1; for (let i = 0; i < 3; i++) N[i] = m[i] / l; push = Math.max(0, R - (o[0] * N[0] + o[1] * N[1] + o[2] * N[2])) * bump * k; } else if (Math.hypot(...F) < .01) N.fill(0);
    let moved = 0; for (let i = 0; i < 3; i++) { const to = N[i] * push; F[i] += (to - F[i]) * (1 - Math.exp(-(push > Math.hypot(...F) ? 70 : 16) * dt)); moved += F[i] * F[i]; } if (moved < 1e-6 && !(h.q > .002)) return;
    const S = a * 3, E = e * 3, H = j * 3, keep = [wq[j * 4], wq[j * 4 + 1], wq[j * 4 + 2], wq[j * 4 + 3]], sub = (x, y) => [wp[x] - wp[y], wp[x + 1] - wp[y + 1], wp[x + 2] - wp[y + 2]], up = sub(E, S), lo = sub(H, E), l1 = Math.hypot(...up), l2 = Math.hypot(...lo), d = sub(H, S).map((x, i) => x + F[i]), L = Math.hypot(...d) || 1, l = clamp(L, Math.abs(l1 - l2) + .02, (l1 + l2) * .99), q = d.map((x) => x / L), t = up[0] * q[0] + up[1] * q[1] + up[2] * q[2]; let pole = up.map((x, i) => x - q[i] * t), pl = Math.hypot(...pole); if (pl < .012) { pole = [q[1] * q[0], q[1] * q[1] - 1, q[1] * q[2]]; pl = Math.hypot(...pole) || 1; }
    const ca = clamp((l1 * l1 + l * l - l2 * l2) / (2 * l1 * l), -1, 1), sa = Math.sqrt(1 - ca * ca), E1 = q.map((x, i) => (x * ca + pole[i] / pl * sa) * l1), H1 = q.map((x, i) => x * l - E1[i]), bend = (b, from, to) => { qArc(T, 20, from[0], from[1], from[2], to[0], to[1], to[2]); for (let i = 0; i < 4; i++) T[24 + i] = wq[b * 4 + i]; qMul(wq, b * 4, T, 20, T, 24); qInvMul(lq, b * 4, wq, par[b] * 4, wq, b * 4); this.follow(b); }, one = (x) => { const m = Math.hypot(...x) || 1; return x.map((y) => y / m); };
    bend(a, one(up), one(E1)); bend(e, one(sub(H, E)), one(H1)); for (let i = 0; i < 4; i++) wq[j * 4 + i] = keep[i]; qInvMul(lq, j * 4, wq, par[j] * 4, wq, j * 4); this.follow(j);
    const z = look(), d2 = Math.hypot(z[0], z[1], z[2]), lever = z[3], want = lever > .12 * sz ? Math.min(.75, Math.max(0, R - d2) / lever) * k : 0; h.q = (h.q || 0) + (want - (h.q || 0)) * (1 - Math.exp(-(want > (h.q || 0) ? 60 : 16) * dt)); if (h.q < .002) return;          // what the arm cannot give the wrist does
    const u = [T[0], T[1], T[2]], x = [u[1] * N[2] - u[2] * N[1], u[2] * N[0] - u[0] * N[2], u[0] * N[1] - u[1] * N[0]], xl = Math.hypot(...x); if (xl < .05) return; const sn = Math.sin(h.q / 2) / xl; T[20] = x[0] * sn; T[21] = x[1] * sn; T[22] = x[2] * sn; T[23] = Math.cos(h.q / 2); for (let i = 0; i < 4; i++) T[24 + i] = wq[j * 4 + i]; qMul(wq, j * 4, T, 20, T, 24); qInvMul(lq, j * 4, wq, par[j] * 4, wq, j * 4); this.follow(j);
  }
  /** The wrist has had its say and what is held still passes too near the head: then the whole arm goes aside from the shoulder, elbow, wrist and weapon as they are. */
  aside(h) {
    const { wp, wq, lq, par, id } = this, j = id['hand' + h.s], c = id.head, a = id['arm' + h.s], k = 1 - (h.k ?? 1); if (!h.u || j === undefined || c === undefined || a === undefined || this.def.quad || this.fell > .1) return; const sz = this.tall / 1.8, R = (.152 + .02 * k + Math.min(.1, h.r)) * sz, N = h.n;
    for (let g = 0; g < 2; g++) {
      qRot(T, 0, wq, j * 4, ...h.u); qRot(T, 4, wq, j * 4, ...h.p); qRot(T, 8, wq, c * 4, 0, .09 * sz, .03 * sz); const u = [T[0], T[1], T[2]], p = [0, 1, 2].map((i) => wp[j * 3 + i] + T[4 + i]), m = [0, 1, 2].map((i) => p[i] - wp[c * 3 + i] - T[8 + i]), t = clamp(-dot(m, u), -(h.back || 0), h.len), v = m.map((x, i) => x + u[i] * t), d = Math.hypot(...v); if (d >= R) return;
      let n = N && Math.hypot(...N) > .5 ? off(N, u) : off(v, u), l = Math.hypot(...n); if (l < .05) { n = v; l = d || 1; } n = n.map((x) => x / l); const vn = dot(v, n), go = Math.sqrt(vn * vn + R * R - d * d) - vn, at = [0, 1, 2].map((i) => p[i] + u[i] * t - wp[a * 3 + i]), x = cross(at, n), xl = Math.hypot(...x); if (xl < .05) return;
      const q = Math.min(.55, go / xl) / 2, sn = Math.sin(q) / xl; T[20] = x[0] * sn; T[21] = x[1] * sn; T[22] = x[2] * sn; T[23] = Math.cos(q); for (let i = 0; i < 4; i++) T[24 + i] = wq[a * 4 + i]; qMul(wq, a * 4, T, 20, T, 24); qInvMul(lq, a * 4, wq, par[a] * 4, wq, a * 4); this.follow(a);
    }
  }
  /** Nor does a staff go through its own man: haft and butt end keep clear of trunk and thighs. The whole arm gives way from the shoulder by the few centimetres that are missing, so the wrist stays as it is; it begins a little before the body is touched. */
  clearBody(h, dt) {
    const { wp, wq, lq, par, id } = this, j = id['hand' + h.s], a = id['arm' + h.s]; if (!h.u || j === undefined || a === undefined || this.def.quad || this.chestI === undefined) return; const sz = this.tall / 1.8, G = h.g ||= [0, 0, 0], at = (i) => [wp[i * 3], wp[i * 3 + 1], wp[i * 3 + 2]], side = h.s === 'L' ? 1 : -1, w = [0, 0, 0];
    if (!(this.fell > .1)) { qRot(T, 0, wq, j * 4, ...h.u); const u = [T[0], T[1], T[2]]; qRot(T, 0, wq, j * 4, ...h.p); const p = [0, 1, 2].map((i) => wp[j * 3 + i] + T[i]), S = at(a);
      for (const [n0, n1, R, out, fore] of this.bulk ||= [['hips', 'neck', .135, 1, .5], ['thighL', 'shinL', .08, .6, .5], ['thighR', 'shinR', .08, .6, .5]]) {
        const i0 = id[n0], i1 = id[n1]; if (i0 === undefined || i1 === undefined) continue; const A = at(i0), v = sub(at(i1), A), m = sub(p, A), B = dot(u, v), C = dot(v, v) || 1, D = dot(u, m), E = dot(v, m), den = C - B * B; let l = den > 1e-5 ? (B * E - C * D) / den : 0; const near = l > 0 ? .14 : -.14; l = clamp(l, -(h.back || 0), h.len); if (Math.abs(l) < .14) l = Math.abs(near) > (near > 0 ? h.len : h.back || 0) ? 0 : near; if (!l) continue;
        const t = clamp((E + B * l) / C), e = [0, 1, 2].map((i) => m[i] + u[i] * l - v[i] * t), d = Math.hypot(...e), full = (R + .035) * sz; if (d >= full) { if (h.way) h.way[n0] = null; continue; }
        qRot(T, 0, wq, this.chestI * 4, side * out, 0, fore); const old = h.way?.[n0], n = off([0, 1, 2].map((i) => e[i] + T[i] * .03 + (old ? old[i] * .05 : 0)), u), nl = Math.hypot(...n); if (nl < 1e-3) continue; for (let i = 0; i < 3; i++) n[i] /= nl; (h.way ||= {})[n0] = n;          // it goes out on the side it came from
        const want = full * .98 - dot(e, n), x = cross([0, 1, 2].map((i) => p[i] + u[i] * l - S[i]), n), xl = Math.hypot(...x); if (want <= 0 || xl < .12) continue; const g = Math.min(.42, want / xl) * Math.min(1, (full - d) / (.035 * sz)) / xl; for (let i = 0; i < 3; i++) w[i] += x[i] * g; } }
    const k = 1 - Math.exp(-(Math.hypot(...w) > Math.hypot(...G) ? 48 : 13) * dt); for (let i = 0; i < 3; i++) G[i] += (w[i] - G[i]) * k; const g = Math.min(.45, Math.hypot(...G)); if (g < .002) return; const n = unit(G), sn = Math.sin(g / 2); T[20] = n[0] * sn; T[21] = n[1] * sn; T[22] = n[2] * sn; T[23] = Math.cos(g / 2); for (let i = 0; i < 4; i++) T[24 + i] = wq[a * 4 + i]; qMul(wq, a * 4, T, 20, T, 24); qInvMul(lq, a * 4, wq, par[a] * 4, wq, a * 4); this.follow(a);
  }
  /** The open hand under something that hovers or rests on it: palm up, fingers forward, never bent further than a wrist goes. */
  offer(h, dt = 0) {
    const { wp, wq, lq, rp, rw, par, id } = this, b = id['hand' + h.s], f = id['fing' + h.s], e = par[b]; if (f === undefined || !(h.w > .01)) return; const v = (P, i, j) => { let x = P[j * 3] - P[i * 3], y = P[j * 3 + 1] - P[i * 3 + 1], z = P[j * 3 + 2] - P[i * 3 + 2]; const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
    const r = h.r ||= v(rw, b, f), d = r[1], n0 = [r[0] * d, r[1] * d - 1, r[2] * d], u = v(wp, e, b), a = [u[0] * .75 + h.to[0], u[1] * .30 + h.to[1], u[2] * .75 + h.to[2]], l = Math.hypot(...a) || 1; for (let c = 0; c < 3; c++) a[c] /= l; h.a = a; const t = a[1], n1 = [-a[0] * t, 1 - a[1] * t, -a[2] * t];
    this.frameQ(T, 4, ...r, ...n0); qSetInv(T, 8, T, 4); this.frameQ(T, 4, ...a, ...n1); qMul(T, 12, T, 4, T, 8); mix4(wq, b * 4, T, 12, h.w); qInvMul(lq, b * 4, wq, e * 4, wq, b * 4); this.follow(b);
    if (this.fists && this.armR[h.s] && !(this.fell > .5)) { const t = this.armR[h.s].thumb ||= unit(off([0, 0, 1], this.armR[h.s].f)); (this.cuff ||= {})[h.s] ||= {}; qRot(T, 0, wq, b * 4, ...t); this.swivel(h.s, [T[0], T[1], T[2]], dt); this.ease(h.s, .8, .42); }
  }
  /** A hand is not turned at the wrist, the whole forearm turns with it. What the pose asks of the wrist alone is shared out evenly between wrist and elbow, a part of it to the shoulder; only the skin sees this, everything is where it was. */
  /** A wrist is not a ball joint. The fist is turned about what it holds until it lies in line with its forearm; what is missing then the weapon gives, lying aslant in the fist (LEAN), the wrist itself (SIDE), the forearm, which moves over (MOVE), and only
   *  the rest is taken from where the weapon points. Where the forearm would have to be wrung further than it turns (TURN), the elbow is lifted or lowered. first: straight from the pose; else after something has pushed the weapon aside. fists[s]: 'grip' a haft, 'strap' a shield, 'free' an open hand. */
  wrist(s, first, dt = 0) {
    const { wp, wq, lq, par, id } = this, A = this.armR[s], b = id['hand' + s], e = id['fore' + s], u = id['arm' + s], how = this.fists[s]; if (!A || !how || b === undefined || this.def.quad || this.fell > .5) return;
    const C = (this.cuff ||= {})[s] ||= (() => { const m = cross(A.h, A.f), l = Math.hypot(...m); return { th: Math.acos(clamp(dot(A.h, A.f), -1, 1)), m: l > .05 ? m.map((x) => x / l) : null, lean: 0 }; })(); if (!C.m) return; if (first) C.lean = 0;
    const at = (i) => [wp[i * 3], wp[i * 3 + 1], wp[i * 3 + 2]], rot = (q, v) => { qRot(T, 0, wq, q * 4, v[0], v[1], v[2]); return [T[0], T[1], T[2]]; }, by = (i, n, t) => { const h = Math.sin(t / 2); T[4] = n[0] * h; T[5] = n[1] * h; T[6] = n[2] * h; T[7] = Math.cos(t / 2); for (let c = 0; c < 4; c++) T[8 + c] = wq[i * 4 + c]; qMul(wq, i * 4, T, 4, T, 8); }, set = (i) => { qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i); }, keep = () => [wq[b * 4], wq[b * 4 + 1], wq[b * 4 + 2], wq[b * 4 + 3]], back = (k) => { for (let c = 0; c < 4; c++) wq[b * 4 + c] = k[c]; set(b); };
    const grip = how === 'grip', spin = (v, n, t) => { const c = Math.cos(t), q = Math.sin(t), d = dot(v, n) * (1 - c), x = cross(n, v); return [0, 1, 2].map((i) => v[i] * c + x[i] * q + n[i] * d); };
    if (!grip) { const L = this.layers[this.layers.length - 1], at0 = L && L.out === null ? FLEX : .38; C.fx = dt > 0 && C.fx !== undefined ? C.fx + (at0 - C.fx) * (1 - Math.exp(-(at0 > C.fx ? 18 : 7) * dt)) : at0; this.ease(s, how === 'strap' ? .14 : C.fx, how === 'strap' ? .14 : .44 * (.4 + .6 * C.fx / FLEX)); return; }          // an open hand at rest hangs; it bends far only when it does something
    if (C.lean) by(b, rot(b, C.m), C.lean);                                      // back to where the weapon points, as the pose has it: it lies straight in the fist again
    let U = rot(b, A.h);
    for (let pass = 0; pass < 2; pass++) {
      const a = unit(sub(at(b), at(e))), D = rot(b, A.f), p = off(D, U), q = off(a, U), lp = Math.hypot(...p), lq2 = Math.hypot(...q); if (lp > .02 && lq2 > .02) {
        let f = Math.atan2(dot(cross(p, q), U), dot(p, q)); const g = Math.abs(f), stay = Math.min(g * .15, .16); f = Math.sign(f) * (g - stay); by(b, U, f * sstep(0, .3, lq2)); }
      if (pass || !first) break;
      if (!this.swivel(s, U, dt)) break; U = rot(b, A.h);
    }
    const a = unit(sub(at(b), at(e))), D1 = rot(b, A.f), sk = 1 - sstep(0, .3, Math.hypot(...cross(U, a))), N = cross(U, a).map((x, i) => x - cross(D1, a)[i] * sk), nl = Math.hypot(...N); if (nl < .01) { set(b); return; } for (let c = 0; c < 3; c++) N[c] /= nl;
    let dev = C.th - Math.acos(clamp(dot(U, a), -1, 1)); const sg = Math.sign(dev) || 1, m = sg > 0 ? 0 : 1; dev = Math.abs(dev); const L0 = this.fists.lean?.[s] ? LEAN[m] : 0, W0 = SIDE[m], lean = Math.min(dev * L0 / (L0 + W0), L0), w = Math.min(dev - lean, W0); let left = dev - lean - w;
    if (left > .002) { const go = Math.min(left * .7, MOVE), k = keep(); by(e, N, sg * go); set(e); back(k); left -= go; }
    if (left > .002) by(b, N, -sg * left);                                     // what is still missing the weapon itself gives way
    if (L0) by(b, N, -sg * lean); C.lean = sg * lean; set(b); if (L0) this.fists.lean[s](C.lean); this.ease(s, .6, .54);
  }
  /** Where thumb and forearm would have to be wrung against each other further than they turn, the elbow goes round the line from shoulder to hand: out and up when the thumb must look down, in to the ribs when the palm must look up. The hand stays where it is, turned as it is. */
  swivel(s, U, dt) {
    const { wp, wq, lq, par, id } = this, b = id['hand' + s], e = id['fore' + s], u = id['arm' + s], C = this.cuff[s], at = (i) => [wp[i * 3], wp[i * 3 + 1], wp[i * 3 + 2]], a = unit(sub(at(b), at(e))), up = off(sub(at(e), at(u)), a).map((x) => -x), Th = off(U, a), l0 = Math.hypot(...up), l1 = Math.hypot(...Th); let want = 0;
    const tau = l0 > .02 && l1 > .05 ? Math.atan2(dot(cross(up, Th), a), dot(up, Th)) : 0, ab = Math.abs(tau); if (ab > 2.5 && C.way && Math.sign(tau) !== C.way) want = C.way * (Math.PI * 2 - ab - TURN); else { want = Math.sign(tau) * Math.max(0, ab - TURN); C.way = ab > 1.8 ? Math.sign(tau) : 0; } want = Math.sign(want) * Math.min(1.25, Math.abs(want)) * sstep(.05, .14, l0) * sstep(.1, .4, l1);
    if (Math.abs(want) > .001) { const c = this.chestI, S = at(u), n = unit(sub(at(b), S)), E = sub(at(e), S), out = [T[0], T[1], T[2]]; qRot(T, 0, wq, c * 4, s === 'L' ? 1 : -1, 0, 0); for (let i = 0; i < 3; i++) out[i] = T[i]; const least = .205 * this.tall / 1.8, side = (t) => { const h = Math.cos(t), q = Math.sin(t), d = dot(E, n) * (1 - h), x = cross(n, E); return dot([0, 1, 2].map((i) => S[i] + E[i] * h + x[i] * q + n[i] * d - wp[c * 3 + i]), out); }, here = Math.min(side(0), least); for (let k = 0; k < 6 && side(want) < here - .002; k++) want *= .8; }
    const m = 9 * dt; C.sw = dt > 0 && C.sw !== undefined ? C.sw + Math.max(-m, Math.min(m, want - C.sw)) : want; const t = C.sw; if (Math.abs(t) < .003) return false;
    const S = at(u), H = at(b), n = unit(sub(H, S)), keep = [0, 1, 2, 3].map((c) => wq[b * 4 + c]), h = Math.sin(t / 2); for (const i of [u, e]) { T[4] = n[0] * h; T[5] = n[1] * h; T[6] = n[2] * h; T[7] = Math.cos(t / 2); for (let c = 0; c < 4; c++) T[8 + c] = wq[i * 4 + c]; if (i === u) qMul(T, 16, T, 4, T, 8); else qMul(T, 20, T, 4, T, 8); }
    const set = (i, o) => { for (let c = 0; c < 4; c++) wq[i * 4 + c] = T[o + c]; qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i); }; set(u, 16); set(e, 20); for (let c = 0; c < 4; c++) T[24 + c] = keep[c]; set(b, 24); return true;
  }
  /** Whatever is still asked of a wrist beyond what it can do (fx: towards palm and back of the hand, sd: towards thumb and little finger) it does not do. */
  ease(s, fx, sd) {
    const { wp, wq, lq, par, id } = this, A = this.armR[s], b = id['hand' + s], e = id['fore' + s], v = (q, x) => { qRot(T, 0, wq, q * 4, x[0], x[1], x[2]); return [T[0], T[1], T[2]]; }, a = unit([wp[b * 3] - wp[e * 3], wp[b * 3 + 1] - wp[e * 3 + 1], wp[b * 3 + 2] - wp[e * 3 + 2]]), D = v(b, A.f), t = unit(off(v(b, Math.abs(dot(A.h, A.f)) > .9 ? [0, 0, 1] : A.h), D)), g = Math.acos(clamp(dot(D, a), -1, 1)); if (g < .02) return;
    let x = cross(D, a), l = Math.hypot(...x); if (l < .02) { x = t; l = 1; } x = x.map((c) => c / l); const i = dot(x, t) / fx, j = dot(x, cross(D, t)) / sd, most = 1 / Math.max(1e-3, Math.hypot(i, j)) * (1 - sstep(2.3, 3.0, g)); if (g <= most) return;
    const h = (g - most) / 2; T[4] = x[0] * Math.sin(h); T[5] = x[1] * Math.sin(h); T[6] = x[2] * Math.sin(h); T[7] = Math.cos(h); for (let c = 0; c < 4; c++) T[8 + c] = wq[b * 4 + c]; qMul(wq, b * 4, T, 4, T, 8); qInvMul(lq, b * 4, wq, par[b] * 4, wq, b * 4); this.follow(b);
  }
  /** A fist in the strap of a shield. Where the shield is and which way it looks is settled, by the forearm and by the deed; only then the hand turns about the arm until what it holds runs through it (u: which way that goes there, to the thumb, in the creature's frame), and the arm turns with it as arms do (sinew).
   *  Elbow, wrist and shield stay where they are, and what the next picture is reckoned from stays what it was. k: how much of it. */
  buckle(s, u, dt, k = 1) {
    const { wp, wq, lq, par, id, rw } = this, b = id['hand' + s], e = id['fore' + s], f = id['fing' + s]; if (b === undefined || f === undefined || k < .001) return; const a = unit([0, 1, 2].map((c) => wp[b * 3 + c] - wp[e * 3 + c])), d = dot(a, u) * .72, r = [0, 1, 2].map((c) => rw[f * 3 + c] - rw[b * 3 + c]);
    this.frameQ(T, 4, a[0] - u[0] * d, a[1] - u[1] * d, a[2] - u[2] * d, ...u); this.frameQ(T, 8, ...r, 0, 0, 1); qSetInv(T, 12, T, 8); qMul(T, 16, T, 4, T, 12); for (let c = 0; c < 4; c++) T[20 + c] = wq[b * 4 + c]; mix4(T, 20, T, 16, k); for (let c = 0; c < 4; c++) wq[b * 4 + c] = T[20 + c]; qInvMul(lq, b * 4, wq, par[b] * 4, wq, b * 4); this.follow(b); this.ease(s, .6, .54);
    const keep = [this.turned, this.held, this.before]; this.turned = this.turned2 ||= {}; this.held = this.before = null; this.sinew(s); [this.turned, this.held, this.before] = keep; for (const n of ['arm', 'fore', 'hand']) { const i = id[n + s]; this.o.bones[i].quaternion.set(lq[i * 4], lq[i * 4 + 1], lq[i * 4 + 2], lq[i * 4 + 3]); }
  }
  /** The turn of a hand is spread over the whole arm as in a body: the crook of the elbow looks where the arm bends to (a straight arm turns in the shoulder instead), the forearm turns between elbow and wrist, and the wrist itself keeps only a little of it. Only the skin sees this: elbow, hand and weapon stay where they are. */
  sinew(s) {
    const { wp, wq, lq, par, id } = this, A = this.armR[s], b = id['hand' + s], e = id['fore' + s], u = id['arm' + s]; if (!A || b === undefined || u === undefined || this.chestI === undefined) return; const M = (this.turned ||= {})[s] ||= [0, 0, 0], Z = (this.pit ||= {})[s] ||= [unit(off([0, 0, 1], A.a)), unit(off([0, 0, 1], A.f))], m = this.wdt * 46, dir1 = (i, j) => unit([wp[i * 3] - wp[j * 3], wp[i * 3 + 1] - wp[j * 3 + 1], wp[i * 3 + 2] - wp[j * 3 + 2]]);
    let snap = false; const v = (Q, o, x) => { qRot(T, 0, Q, o, x[0], x[1], x[2]); return [T[0], T[1], T[2]]; }, ang = (p, q, n) => Math.atan2(dot(cross(p, q), n), dot(p, q)), to = (x, y, w) => { let d = w - y; if (x) { while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; } return M[2] && !snap ? y + Math.max(-m, Math.min(m, d)) : w; }, arc = (x, y, o) => qArc(T, o, x[0], x[1], x[2], y[0], y[1], y[2]), roll = (n, t, o) => { const h = Math.sin(t / 2); T[o] = n[0] * h; T[o + 1] = n[1] * h; T[o + 2] = n[2] * h; T[o + 3] = Math.cos(t / 2); }, put = (i, o) => { for (let c = 0; c < 4; c++) wq[i * 4 + c] = T[o + c]; qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i); };
    const au = dir1(e, u), a = dir1(b, e), hand = [wq[b * 4], wq[b * 4 + 1], wq[b * 4 + 2], wq[b * 4 + 3]], F0 = off(a, au), bent = Math.hypot(...F0), D0 = v(wq, b * 4, A.f), Z1 = v(wq, b * 4, Z[1]); arc(D0, a, 48); const Th = unit(off(v(T, 48, Z1), a)); arc(a, au, 48); const Tu = v(T, 48, Th), ch = this.chestI * 4;
    const ca = v(wq, ch, A.a); arc(ca, au, 52); qMul(T, 56, T, 52, wq, ch); const p0 = unit(off(v(T, 56, Z[0]), au)), k = sstep(.14, .5, bent); let f = k > 0 ? ang(Tu, unit(F0), au) : 0; f *= k; const P = ang(p0, Tu, au); let rho = P + f; while (rho > Math.PI) rho -= Math.PI * 2; while (rho < -Math.PI) rho += Math.PI * 2; rho = Math.sign(rho) * Math.min(Math.abs(rho), 1.35) * (1 - sstep(2.5, 3.1, Math.abs(rho)));
    // no elbow is wrung: skin turned by more than a quarter between two bones pinches to a thread. When the forearm would have to turn that far the shoulder takes the rest, though the crook then looks a little aside
    const turn = (r) => { roll(au, r, 60); qMul(T, 36, T, 60, T, 56); arc(v(T, 36, A.f), a, 48); qMul(T, 40, T, 48, T, 36); const t = ang(unit(off(v(T, 40, Z[1]), a)), Th, a); return t - Math.sign(t) * Math.min(Math.abs(t) * .3, .45); }, over = M[2] && Math.abs(M[1]) > .6 ? Math.sign(M[1]) : 0;
    if (Math.abs(turn(rho)) > 1.2) { const at = rho, was = M[2] ? M[0] : rho, cost = (r) => { const t = turn(r); return Math.max(0, Math.abs(t) - 1.2) ** 2 * 6 + (over && t * over < 0 && Math.abs(t) > .6 ? 1.6 : 0) + (r - at) ** 2 * .35 + Math.max(0, Math.abs(r) - 1.35) * 1.2 + Math.abs(r - was) * .22; }; let best = cost(rho); for (const [n, h] of [[6, .3], [3, .08], [3, .02]]) { const c = n === 6 ? 0 : rho; for (let k = -n; k <= n; k++) { const r = c + k * h; if (Math.abs(r) > 1.8) continue; const x = cost(r); if (x < best) { best = x; rho = r; } } } }
    // the other way round: forearm and hand stay as they are, the upper arm alone rolls under its sleeve in three or four pictures; slower, the elbow would be seen going through its worst, and at once the sleeve would be seen to jump
    if (M[2] && Math.abs(rho - M[0]) > 1 && over && turn(rho) * over < -.6) { snap = true; const w = 66 * this.wdt, d = Math.max(-w, Math.min(w, rho - M[0])); rho = M[0] + d; for (const Q of [this.held, this.before]) if (Q) { roll(A.a, d, 60); qMul(T, 36, Q, u * 4, T, 60); for (let c = 0; c < 4; c++) Q[u * 4 + c] = T[36 + c]; roll(A.a, -d, 60); qMul(T, 36, T, 60, Q, e * 4); for (let c = 0; c < 4; c++) Q[e * 4 + c] = T[36 + c]; } }
    M[0] = to(0, M[0], rho);
    roll(au, M[0], 60); qMul(T, 36, T, 60, T, 56); put(u, 36); arc(v(T, 36, A.f), a, 48); qMul(T, 40, T, 48, T, 36); const pf = unit(off(v(T, 40, Z[1]), a)); const tau = ang(pf, Th, a), own = tau - Math.sign(tau) * Math.min(Math.abs(tau) * .3, .45); M[1] = to(1, M[1], own); M[2] = 1; let rest = tau - M[1]; while (rest > Math.PI) rest -= Math.PI * 2; while (rest < -Math.PI) rest += Math.PI * 2; if (Math.abs(rest) > .75) M[1] += rest - Math.sign(rest) * .75;          // however quick the hand, the wrist never waits for the forearm longer than that
    if (M[1] > Math.PI) M[1] -= Math.PI * 2; if (M[1] < -Math.PI) M[1] += Math.PI * 2;
    roll(a, M[1], 60); qMul(T, 44, T, 60, T, 40); put(e, 44); for (let c = 0; c < 4; c++) wq[b * 4 + c] = hand[c]; qInvMul(lq, b * 4, wq, par[b] * 4, wq, b * 4); this.follow(b);
  }
  /** No joint turns faster than a body can: what would be a cut between two pictures becomes a very quick movement. Cloth and hair have their own springs. */
  steady(dt) {
    if (this.lash) for (const s of ['L', 'R']) if (this.lash[s]) ((this.lashed ||= {})[s] ||= new Float64Array(8)).set(this.lash[s]);
    const { lq, n } = this, H = this.held ||= new Float64Array(n * 4), was = this.heldOn; if (this.holds) (this.before ||= new Float64Array(n * 4)).set(H); this.heldOn = true; if (!was || !(dt > 0)) { H.set(lq); return; } const most = Math.cos(Math.min(1.4, 40 * Math.min(dt, .05)) / 2);
    for (let i = 0; i < n; i++) { if (this.sprOf[i] >= 0) continue; const q = i * 4; let d = H[q] * lq[q] + H[q + 1] * lq[q + 1] + H[q + 2] * lq[q + 2] + H[q + 3] * lq[q + 3]; const sg = d < 0 ? -1 : 1; d *= sg; if (d < most) { this.late = true; const a = Math.acos(Math.min(1, d)), b = Math.acos(most), sn = Math.sin(a), k0 = Math.sin(a - b) / sn, k1 = Math.sin(b) / sn * sg; for (let c = 0; c < 4; c++) lq[q + c] = H[q + c] * k0 + lq[q + c] * k1; } for (let c = 0; c < 4; c++) H[q + c] = lq[q + c]; }
    if (!this.def.quad) { this.whip('L', dt); this.whip('R', dt); }
  }
  /** An arm that was held back is not where it was meant to be: once more round the head from where it is now. */
  again() {
    const { n, par, wp, wq, lq, rp, id, held: H } = this; for (let i = 0; i < n; i++) { const p = par[i], q = i * 4; if (p < 0) { for (let c = 0; c < 4; c++) wq[q + c] = lq[q + c]; continue; } const s = this.sc[p]; qRot(wp, i * 3, wq, p * 4, rp[i * 3] * s, rp[i * 3 + 1] * s, rp[i * 3 + 2] * s); for (let c = 0; c < 3; c++) wp[i * 3 + c] += wp[p * 3 + c]; qMul(wq, q, wq, p * 4, lq, q); }
    for (const h of this.shy) {
      const a = id['arm' + h.s], W = this.lash?.[h.s], O = this.lashed?.[h.s], a4 = a * 4; if (a === undefined || !W) continue; const was = [0, 1, 2, 3].map((c) => lq[a4 + c]); this.aside(h); const now = [0, 1, 2, 3].map((c) => lq[a4 + c]);
      const quick = () => { let m = 1; for (const [k, o] of [['fore', 0], ['hand', 4]]) { qInvMul(T, 28, wq, this.chestI * 4, wq, id[k + h.s] * 4); m = Math.min(m, Math.abs(O[o] * T[28] + O[o + 1] * T[29] + O[o + 2] * T[30] + O[o + 3] * T[31])); } return m; }, most = Math.cos(Math.min(1.5, 57 * Math.min(this.wdt, .05)) / 2);
      if (O && now.some((x, c) => Math.abs(x - was[c]) > 1e-6)) for (const t of [1, .7, .4, .2, 0]) { if (t < 1) { for (let c = 0; c < 4; c++) { T[c] = was[c]; T[4 + c] = now[c]; } mix4(T, 0, T, 4, t); for (let c = 0; c < 4; c++) lq[a4 + c] = T[c]; qMul(wq, a4, wq, par[a] * 4, lq, a4); this.follow(a); } if (quick() >= most) break; }          // but no quicker than an arm is
       for (let c = 0; c < 4; c++) H[a * 4 + c] = lq[a * 4 + c]; qInvMul(W, 0, wq, this.chestI * 4, wq, id['fore' + h.s] * 4); qInvMul(W, 4, wq, this.chestI * 4, wq, id['hand' + h.s] * 4); }
  }
  /** The first hand was held back in a quick blow (steady), so the haft is not where the second hand was laid: once more onto the haft as it is, and that arm too no quicker than an arm is.
      Each part first goes the way to where it has to be (an arc) and only then rolls with what is left of its 52 degrees: an arm that is late is late in its roll, not beside the haft. */
  regrip(h, dt) {
    const { n, par, wp, wq, lq, rp, id, held: H } = this, P = this.before, O = this.lashed?.[h.s], C = this.chestI * 4; if (!P || !O || !(dt > 0)) return; const [a, f, w] = ['arm', 'fore', 'hand'].map((k) => id[k + h.s]); if (a === undefined || f === undefined || w === undefined) return;
    for (let i = 0; i < n; i++) { const p = par[i], q = i * 4; if (p < 0) { for (let c = 0; c < 4; c++) wq[q + c] = lq[q + c]; continue; } const s = this.sc[p]; qRot(wp, i * 3, wq, p * 4, rp[i * 3] * s, rp[i * 3 + 1] * s, rp[i * 3 + 2] * s); for (let c = 0; c < 3; c++) wp[i * 3 + c] += wp[p * 3 + c]; qMul(wq, q, wq, p * 4, lq, q); }
    const lam = h.lam, keep = h.W; h.keep = true; this.hold(h, 0); h.keep = false; h.lam = lam; h.W = keep; if (this.fists) this.sinew(h.s); const most = Math.min(1.4, 66 * Math.min(dt, .05)), goal = [0, 1, 2].map((c) => wp[w * 3 + c]), el = [0, 1, 2].map((c) => wp[f * 3 + c]), want = [a, f, w].map((i) => [0, 1, 2, 3].map((c) => wq[i * 4 + c]));
    const part = (o, x, y, t) => { let d = 0; for (let c = 0; c < 4; c++) d += x[c] * y[c]; const sg = d < 0 ? -1 : 1, an = Math.acos(Math.min(1, d * sg)), k = 2 * an <= t ? 1 : t / 2 / an, sn = Math.sin(an) || 1, k0 = an < 1e-4 ? 0 : Math.sin(an * (1 - k)) / sn, k1 = an < 1e-4 ? sg : Math.sin(an * k) / sn * sg; for (let c = 0; c < 4; c++) T[o + c] = x[c] * k0 + y[c] * k1; return Math.min(2 * an, t); };          // from x towards y, no further than t
    const go = (i, k, kid, to) => { const v = kid * 3, was = [0, 1, 2, 3].map((c) => T[32 + c]), l = Math.hypot(rp[v], rp[v + 1], rp[v + 2]) || 1; let used = 0, now = was; if (to) { qRot(T, 48, T, 32, rp[v] / l, rp[v + 1] / l, rp[v + 2] / l); const y = [0, 1, 2].map((c) => to[c] - wp[i * 3 + c]), m = Math.hypot(...y) || 1; qArc(T, 52, T[48], T[49], T[50], y[0] / m, y[1] / m, y[2] / m); qMul(T, 56, T, 52, T, 32); used = part(36, was, [T[56], T[57], T[58], T[59]], most); now = [T[36], T[37], T[38], T[39]]; }
      part(36, now, want[k], most - used); for (let c = 0; c < 4; c++) wq[i * 4 + c] = T[36 + c]; qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i); };
    qMul(T, 32, wq, par[a] * 4, P, a * 4); go(a, 0, f, el); qMul(T, 32, wq, C, O, 0); go(f, 1, w, goal); qMul(T, 32, wq, C, O, 4); for (let c = 0; c < 4; c++) { T[40 + c] = want[1][c]; T[44 + c] = want[2][c]; } qInvMul(T, 48, T, 40, T, 44); qMul(T, 44, wq, f * 4, T, 48); want[2] = [0, 1, 2, 3].map((c) => T[44 + c]); go(w, 2, w, null);          // the hand keeps to its forearm, late or not
    for (const i of [a, f, w]) for (let c = 0; c < 4; c++) H[i * 4 + c] = lq[i * 4 + c]; const W = this.lash?.[h.s]; if (W) { qInvMul(W, 0, wq, C, wq, f * 4); qInvMul(W, 4, wq, C, wq, w * 4); }
  }
  /** Shoulder, elbow and wrist each within their limit still add up to a whip: the forearm and the hand as a whole, seen from the chest, are held to 52 degrees a sixtieth. */
  whip(s, dt) {
    const { lq, par, id, held: H } = this, a = id['arm' + s], f = id['fore' + s], b = id['hand' + s]; if (a === undefined || f === undefined || b === undefined || this.chestI === undefined) return; const M = this.lash ||= { L: null, R: null }, old = M[s], W = M[s] ||= new Float64Array(8), half = Math.min(1.5, 54 * Math.min(dt, .05)) / 2, most = Math.cos(half);
    qSet(T, 20, lq[a * 4], lq[a * 4 + 1], lq[a * 4 + 2], lq[a * 4 + 3]); for (let i = par[a], g = 0; i >= 0 && i !== this.chestI && g < 4; i = par[i], g++) { qMul(T, 24, lq, i * 4, T, 20); for (let c = 0; c < 4; c++) T[20 + c] = T[24 + c]; }
    for (let j = 0; j < 2; j++) {
      const q = (j ? b : f) * 4, o = j * 4; qMul(T, 24, T, 20, lq, q); let d = 0; if (old) for (let c = 0; c < 4; c++) d += W[o + c] * T[24 + c]; const sg = d < 0 ? -1 : 1; d = Math.min(1, d * sg);
      if (old && d < most) { this.late = true; const an = Math.acos(d), sn = Math.sin(an), k0 = Math.sin(an - half) / sn, k1 = Math.sin(half) / sn * sg; for (let c = 0; c < 4; c++) T[24 + c] = W[o + c] * k0 + T[24 + c] * k1; qInvMul(T, 28, T, 20, T, 24); for (let c = 0; c < 4; c++) H[q + c] = lq[q + c] = T[28 + c]; }
      for (let c = 0; c < 4; c++) W[o + c] = T[20 + c] = T[24 + c];
    }
  }
  wring(s) {
    const { lq, rp, id } = this, b = id['hand' + s], f = id['fore' + s], a = id['arm' + s]; if (b === undefined || a === undefined || this.def.quad) return; const W = this.wrung ||= { L: [0, 0], R: [0, 0] }, w = W[s], unit = (i) => { const x = rp[i * 3], y = rp[i * 3 + 1], z = rp[i * 3 + 2], l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }, D = (this.ax ||= {})[s] ||= [unit(b), unit(f)];
    const turn = (i, d, was) => { const q = i * 4; let t = 2 * Math.atan2(lq[q] * d[0] + lq[q + 1] * d[1] + lq[q + 2] * d[2], lq[q + 3]); while (t - was > Math.PI) t -= Math.PI * 2; while (t - was < -Math.PI) t += Math.PI * 2; if (Math.abs(t) > 4.4) t -= Math.sign(t) * Math.PI * 2; return t; }, rot = (d, t) => { const h = Math.sin(t / 2); T[0] = d[0] * h; T[1] = d[1] * h; T[2] = d[2] * h; T[3] = Math.cos(t / 2); }, put = (i) => { for (let c = 0; c < 4; c++) lq[i * 4 + c] = T[8 + c]; };
    const d = D[0], th = w[0] = turn(b, d, w[0]), ph = w[1] = turn(f, d, w[1]), m = (this.wdt || 0) * 14, go = (v, q) => (m ? v + Math.max(-m, Math.min(m, q - v)) : q), x = w[2] = go(w[2] || 0, (th - ph) / 2); if (Math.abs(x) < .02 && Math.abs(th) < .04) return; rot(d, x); qMul(T, 8, lq, f * 4, T, 0); put(f); rot(d, -x); qMul(T, 8, T, 0, lq, b * 4); put(b);
    const up = D[1], y = w[3] = go(w[3] || 0, Math.max(-.6, Math.min(.6, (th + ph) / 2 * .3))); rot(up, y); qMul(T, 8, lq, a * 4, T, 0); put(a); rot(up, -y); qMul(T, 8, T, 0, lq, f * 4); put(f);
  }
  /** Everything that hangs from a bone goes along with it. */
  follow(b) { const { n, par, wp, wq, lq, rp } = this, on = this.on || (this.on = new Uint8Array(n)); on.fill(0); on[b] = 1; for (let i = b + 1; i < n; i++) { const p = par[i]; if (p < 0 || !on[p]) continue; on[i] = 1; const s = this.sc[p]; qRot(wp, i * 3, wq, p * 4, rp[i * 3] * s, rp[i * 3 + 1] * s, rp[i * 3 + 2] * s); for (let c = 0; c < 3; c++) wp[i * 3 + c] += wp[p * 3 + c]; qMul(wq, i * 4, wq, p * 4, lq, i * 4); } }

  /** Is it going down for good, and how far has it got: 0 when the knees give, 1 when it is all weight. */
  falling() { const L = this.layers[this.layers.length - 1]; if (!L || !L.hold || L.out !== null || !L.name?.startsWith('die') || this.leg.L === undefined || this.def.quad) return 0; const e = L.c.ev.find((v) => v[1] === 'fall'), t = e ? e[0] : L.c.dur * .6; return clamp((L.t - t * .45) / Math.max(.3, t * .85)); }
  /** The dead have no strength: shins, arms and hands sink until something holds them, and what is lowest lies ON the floor, not over it. `pillow` in a clip: so many metres of hood and scarf lie under his skull. */
  limp(k, dt, g = 0) {
    const { wp, wq, lq, id, par } = this, sz = (this.tall || 1.8) / 1.8, laid = this.laid ||= {}, lie = (a, b, r, w) => {
      const i = id[a], j = id[b]; if (i === undefined || j === undefined || !(w > .01)) return; const x = wp[j * 3] - wp[i * 3], y = wp[j * 3 + 1] - wp[i * 3 + 1], z = wp[j * 3 + 2] - wp[i * 3 + 2], l = Math.hypot(x, y, z); if (l < 1e-3) return; const g = this.low + r * sz, L = laid[a]; let v = (g - wp[i * 3 + 1]) / l, X = x / l, Y = y / l, Z = z / l;
      if (!(v * l >= y && wp[j * 3 + 1] >= g - .004)) { v = clamp(v, -.985, .985); let hx = x, hz = z, h = Math.hypot(hx, hz); if (h < l * .35) { const p = L ? null : par[i]; hx += L ? L[0] * l : (wp[i * 3] - wp[p * 3]) * .8; hz += L ? L[2] * l : (wp[i * 3 + 2] - wp[p * 3 + 2]) * .8; h = Math.hypot(hx, hz); } if (h > 1e-3) { const m = Math.sqrt(1 - v * v) / h, c = Math.min(1, w); X = lerp(X, hx * m, c); Y = lerp(Y, v, c); Z = lerp(Z, hz * m, c); const q = Math.hypot(X, Y, Z) || 1; X /= q; Y /= q; Z /= q; } }
      if (L && w > .85) { const y1 = clamp(v, -.985, .985), h = Math.hypot(L[0], L[2]); if (h > .05) { const m = Math.sqrt(1 - y1 * y1) / h; X = L[0] * m; Y = y1; Z = L[2] * m; } }      // the dead do not stir: what has come down stays where it fell and only sinks
      if (L) { const d = clamp(L[0] * X + L[1] * Y + L[2] * Z, -1, 1), an = Math.acos(d), mx = (w > .85 ? 2.6 : lerp(16, 1.1, Math.min(1, w) ** 1.5)) * dt; if (an > mx) { let ax = X - L[0] * d, ay = Y - L[1] * d, az = Z - L[2] * d; const q = Math.hypot(ax, ay, az) || 1, s = Math.sin(mx) / q, k = Math.cos(mx); X = L[0] * k + ax * s; Y = L[1] * k + ay * s; Z = L[2] * k + az * s; } }      // what lies has come to rest: it does not change its mind from one moment to the next
      laid[a] = [X, Y, Z]; if (wp[i * 3 + 1] + Y * l < this.low + r * sz * .5) { const v2 = clamp((this.low + r * sz * .5 - wp[i * 3 + 1]) / l, -.985, .985), h = Math.hypot(X, Z) || 1, m = Math.sqrt(1 - v2 * v2) / h; X *= m; Z *= m; Y = v2; }
      qArc(T, 16, x / l, y / l, z / l, X, Y, Z); for (let q = 0; q < 4; q++) T[20 + q] = wq[i * 4 + q]; qMul(wq, i * 4, T, 16, T, 20); qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i); };
    const R = [['head', .10], ['chest', .13], ['hips', .12], ['neck', .08], ['handL', .035], ['handR', .035], ['foreL', .05], ['foreR', .05], ['shinL', .06], ['shinR', .06], ['footL', .045], ['footR', .045], ['toeL', .02], ['toeR', .02]], low = () => { let m = 9; for (const [b, r] of R) if (id[b] !== undefined) m = Math.min(m, wp[id[b] * 3 + 1] - r * sz); for (const b of ['footL', 'footR']) { const i = id[b], h = i === undefined ? 0 : this.rw[i * 3 + 1]; if (h > 0) for (const z of [-.05, .13]) { qRot(T, 24, wq, i * 4, 0, 1, 0); const f = sstep(.45, .85, T[25]); if (f <= 0) break; qRot(T, 24, wq, i * 4, 0, -h, z * sz); m = Math.min(m, wp[i * 3 + 1] + lerp(-.045 * sz, T[25], f)); } } return m; };          // a foot that stands has its sole on the floor, not its ankle; as it tips over the sole counts less and less (it stopped from one picture to the next, and he fell a hand's breadth in a twentieth of a second)
    const all = (d) => { if (d) for (let i = 0; i < this.n; i++) wp[i * 3 + 1] += d; };
    if (!(k > 0) && !g) { this.sink = 0; this.laid = this.prop = null; return; } const w = k * k * (3 - 2 * k), hip = id.hips * 3 + 1, was = this.sink || 0; all(was); this.low = 0;
    const lw = low(), want = lerp(-lw * Math.max(Math.min(1, k * 4), lw > 0 ? g : 0), .12 * sz - wp[hip], w * w), d = want * (dt > 0 ? 1 - Math.exp(-26 * dt) : 1); all(d); this.sink = was + d;           // the hips go to the floor, and the rest of him is laid down from there
    for (const s of 'LR') {                                                                                 // on his knees the toes do not stand in the floor: the foot is stretched back along the shin until it lies
      const i = id['foot' + s], n = id['shin' + s]; if (i === undefined || n === undefined) continue; const h = this.rw[i * 3 + 1], room = wp[i * 3 + 1] - .015; qRot(T, 24, wq, i * 4, 0, -h * .8, .13 * sz); if (T[25] >= -room) continue; const l = Math.hypot(T[24], T[25], T[26]), a = [T[24] / l, T[25] / l, T[26] / l]; let b = [0, 1, 2].map((c) => wp[i * 3 + c] - wp[n * 3 + c]); const m = Math.hypot(...b) || 1; b = b.map((v) => v / m); if (b[1] < -.75) continue; if (b[1] * l < -room) b[1] = -Math.max(0, room) / l;
      let u = 0, c = a; for (let q = 0; q < 8 && c[1] * l < -Math.max(0, room); q++) { u += .125; c = a.map((v, e) => v + (b[e] - v) * u); const w = Math.hypot(...c) || 1; c = c.map((v) => v / w); } qArc(T, 16, a[0], a[1], a[2], c[0], c[1], c[2]); for (let q = 0; q < 4; q++) T[20 + q] = wq[i * 4 + q]; qMul(wq, i * 4, T, 16, T, 20); qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i);
    }
    if (w > .02) {
      lie(id.spine !== undefined ? 'spine' : 'hips', 'chest', .13, w); lie('neck', 'head', .10 + (this.layers.at(-1)?.c.pillow || 0) * w, w); this.cheek(w, dt); for (const s of 'LR') { const kn = wp[id['shin' + s] * 3 + 1], P = this.prop ||= {}; if (P[s] === undefined && w > .8) P[s] = kn > .34 * sz; lie('thigh' + s, 'shin' + s, (P[s] ?? kn > .34 * sz) ? .30 : .07, w); lie('shin' + s, 'foot' + s, .06, w); lie('arm' + s, 'fore' + s, .05, w * .9); lie('fore' + s, 'hand' + s, .04, w); }
    }
  }

  /** What is thick and hangs on a chain (spring option low) lies on the floor beside the dead, each link where the one before it ends; w: how far down he is. */
  drag(w) { const { wp, wq, lq, par } = this; for (const S of this.spr) { if (!S.low) continue; const i = S.i; qRot(T, 24, wq, i * 4, S.v[0], S.v[1], S.v[2]); let x = T[24], y = T[25], z = T[26], h = Math.hypot(x, z); if (h < .05) { x = .05; h = Math.hypot(x, z); } const v = lerp(y, clamp((S.low - wp[i * 3 + 1]) / S.L, -.985, .985), w), m = Math.sqrt(1 - v * v) / h; qArc(T, 16, T[24], y, T[26], x * m, v, z * m); for (let q = 0; q < 4; q++) T[20 + q] = wq[i * 4 + q]; qMul(wq, i * 4, T, 16, T, 20); qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i); } }

  /** The head of the dead: the skull lies ON the floor (before, only the joint of the neck did and the crown went down through the earth), and who lies on his belly has turned a cheek to it. A neck turns 78 degrees and no further. */
  cheek(w, dt) {
    const { wp, wq, lq, id, par } = this, i = id.head, c = id.chest; if (i === undefined || c === undefined) return; const sz = (this.tall || 1.8) / 1.8, L = this.laid, turn = (x, y, z, a) => { const l = Math.hypot(x, y, z); if (l < 1e-6) return; const n = Math.sin(a / 2) / l; T[20] = x * n; T[21] = y * n; T[22] = z * n; T[23] = Math.cos(a / 2); qMul(T, 16, T, 20, T, 16); }; for (let q = 0; q < 4; q++) T[16 + q] = wq[i * 4 + q];
    qRot(T, 24, T, 16, 0, 1, 0); const y = T[25], lo = clamp((.095 * sz - wp[i * 3 + 1]) / (.13 * sz), -.3, .1), to = y < lo ? lo : y > .30 ? .30 : y; let h = Math.hypot(T[24], T[26]), hx = T[24], hz = T[26]; if (h < .3) { hx += wp[i * 3] - wp[c * 3]; hz += wp[i * 3 + 2] - wp[c * 3 + 2]; h = Math.hypot(hx, hz) || 1; } if (to !== y) { const m = Math.sqrt(1 - to * to) / h; qArc(T, 20, T[24], y, T[26], hx * m, to, hz * m); qMul(T, 16, T, 20, T, 16); }
    qRot(T, 24, T, 16, 0, 1, 0); const u = [T[24], T[25], T[26]]; qRot(T, 24, T, 16, 0, 0, 1); const f = [T[24], T[25], T[26]]; qRot(T, 24, wq, c * 4, 0, 0, 1); const d = T[24] * u[0] + T[25] * u[1] + T[26] * u[2], b = [T[24] - u[0] * d, T[25] - u[1] * d, T[26] - u[2] * d], side = [u[1] * f[2] - u[2] * f[1], u[2] * f[0] - u[0] * f[2], u[0] * f[1] - u[1] * f[0]], now = Math.atan2(b[0] * side[0] + b[1] * side[1] + b[2] * side[2], b[0] * f[0] + b[1] * f[1] + b[2] * f[2]);          // where the breast looks, seen from the face
    if (f[1] < .10) { const way = (s) => { let a = 0, best = f[1]; for (let k = 1; k <= 60 && best < .10; k++) { const t = k * .05 * s, v = f[1] * Math.cos(t) + side[1] * Math.sin(t), off = Math.abs(((now - t + 9.42478) % 6.28319) - 3.14159); if (off > 1.36 && off > Math.abs(now)) break; if (v > best) { best = v; a = t; } } return [a, best]; }; const p = way(1), m = way(-1), g = p[1] - m[1] + (L.side || 0) * (w > .85 ? 9 : .2); L.side = (Math.abs(g) < .02 ? Math.abs(p[0]) <= Math.abs(m[0]) : g > 0) ? 1 : -1; const a = (L.side > 0 ? p : m)[0]; if (a) turn(u[0], u[1], u[2], a); }
    const O = L.head, k = Math.min(1, w); let g = 0; for (let q = 0; q < 4; q++) g += wq[i * 4 + q] * T[16 + q]; if (g < 0) for (let q = 0; q < 4; q++) T[16 + q] *= -1; let n = 0; for (let q = 0; q < 4; q++) { T[16 + q] = lerp(wq[i * 4 + q], T[16 + q], k); n += T[16 + q] ** 2; } n = Math.sqrt(n) || 1; for (let q = 0; q < 4; q++) T[16 + q] /= n;
    if (O) { let g = 0; for (let q = 0; q < 4; q++) g += O[q] * T[16 + q]; if (g < 0) { g = -g; for (let q = 0; q < 4; q++) T[16 + q] *= -1; } const an = 2 * Math.acos(Math.min(1, g)), mx = (k > .85 ? 5 : 14) * dt; if (an > mx) { const e = mx / an; let n = 0; for (let q = 0; q < 4; q++) { T[16 + q] = lerp(O[q], T[16 + q], e); n += T[16 + q] ** 2; } n = Math.sqrt(n) || 1; for (let q = 0; q < 4; q++) T[16 + q] /= n; } }
    L.head = [T[16], T[17], T[18], T[19]]; for (let q = 0; q < 4; q++) wq[i * 4 + q] = T[16 + q]; qInvMul(lq, i * 4, wq, par[i] * 4, wq, i * 4); this.follow(i);
  }

  armDir(s, sg) { const c = this.ci['a' + s] * 3, A = this.armR[s].a, cur = this.cur; T[28] = cur[c] * sg; T[29] = cur[c + 1]; T[30] = cur[c + 2]; unit3(T, 28); qArc(T, 12, A[0], A[1], A[2], T[28], T[29], T[30]); }

  /** One spring bone: its tip is a weight with inertia that wants to hang where the pose says. */
  dangle(S, i, p, dt, st, cy, sy, sc, ft) {
    const { wq, wp, lq } = this, q = i * 4; if (this.eul[i] < 0) { lq[q] = lq[q + 1] = lq[q + 2] = 0; lq[q + 3] = 1; }
    if (S.leg) { const L = this.leg[S.leg], j = S.leg === 'L' ? 0 : 8; qMul(T, 56, this.ik, j, IDQ, 0); qPart(T, 52, T, 56, .42); qInvMul(lq, q, wq, p * 4, T, 52); }
    qMul(T, 0, wq, p * 4, lq, q); qRot(T, 4, T, 0, S.v[0], S.v[1], S.v[2]);                       // where it wants to point, in the creature's frame
    const ox = wp[i * 3], oy = wp[i * 3 + 1], oz = wp[i * 3 + 2], L = S.L, wx = (x, z) => st.x + (x * cy + z * sy) * sc, wz = (x, z) => st.z + (z * cy - x * sy) * sc, P = S.p, Q = S.q, bx = wx(ox, oz), by = (st.y || 0) + oy * sc, bz = wz(ox, oz);
    const dx = T[4] * cy + T[6] * sy, dy = T[5], dz = T[6] * cy - T[4] * sy, LS = L * sc;
    if (!S.on || (P[0] - bx) ** 2 + (P[1] - by) ** 2 + (P[2] - bz) ** 2 > (LS * 3 + .5) ** 2) { S.on = true; P[0] = Q[0] = bx + dx * LS; P[1] = Q[1] = by + dy * LS; P[2] = Q[2] = bz + dz * LS; }
    const fell = this.fell || 0, sk = S.k * (1 - .9 * fell), h = Math.min(dt, .034), dr = Math.exp(-S.d * (S.hem ? 2.6 : 1) * h), w = wob(this.t * .9 + S.i * .13) * S.wind;
    for (let c = 0; c < 3; c++) { const v = (P[c] - Q[c]) * dr, f = c === 0 ? dx * sk * LS + w * .35 : c === 1 ? dy * sk * LS - S.g * (1 + fell) * LS : dz * sk * LS + w * .2; Q[c] = P[c]; P[c] += v + f * h * 1.0 * (h * 14); }
    const fix = () => { let ex = P[0] - bx, ey = P[1] - by, ez = P[2] - bz; const l = Math.hypot(ex, ey, ez) || 1; P[0] = bx + ex / l * LS; P[1] = by + ey / l * LS; P[2] = bz + ez / l * LS; }; fix();
    let mx = ((P[0] - st.x) * cy - (P[2] - st.z) * sy) / sc, my = (P[1] - (st.y || 0)) / sc, mz = ((P[0] - st.x) * sy + (P[2] - st.z) * cy) / sc;
    if (S.wall && fell < .4) {                                       // keep cloth off the legs
      let lim = S.wall === 'front' ? -9 : 9; for (let k = 0; k < 2; k++) { const Lg = this.leg['LR'[k]], o = ft[k]; if (!Lg) continue; qRot(T, 8, this.ik, k * 8, 0, 0, 0); const t = this.id['thigh' + 'LR'[k]] * 3, s = this.id['shin' + 'LR'[k]] * 3, hy = wp[t + 1], ky = wp[s + 1] || Lg.l2, u = clamp((hy - my) / Math.max(.05, hy - ky)), v = clamp((ky - my) / Math.max(.05, ky - o[1])), z = my > ky ? lerp(wp[t + 2], wp[s + 2], u) : lerp(wp[s + 2], o[2], v); lim = S.wall === 'front' ? Math.max(lim, z) : Math.min(lim, z); }
      const z = S.wall === 'front' ? Math.max(mz, lim + S.pad) : Math.min(mz, lim - S.pad); if (z !== mz) { mz = z; P[0] = wx(mx, mz); P[2] = wz(mx, mz); fix(); mx = ((P[0] - st.x) * cy - (P[2] - st.z) * sy) / sc; my = (P[1] - (st.y || 0)) / sc; mz = ((P[0] - st.x) * sy + (P[2] - st.z) * cy) / sc; }
    }
    if (S.hem && fell < .3) {                                       // a hem hangs. In front it never stands out further than this, at the sides and behind a little more; only a raised thigh lifts what lies on it
      const ex = mx - ox, ey = my - oy, ez = mz - oz, r = Math.hypot(ex, ez), a = Math.atan2(r, -ey), f = r > 1e-5 ? ez / r : 0, H = HEM[S.j] || HEM[2]; let lim = lerp(H[1], f > 0 ? H[0] : H[2], f * f); lim = Math.max(lim, Math.min(S.lie + .10, .85));
      if (S.on1) { const t = this.id['thigh' + S.on1] * 3, k = this.id['shin' + S.on1] * 3, tz = wp[k + 2] - wp[t + 2], ty = wp[t + 1] - wp[k + 1]; if (tz * f > 0) lim = Math.max(lim, Math.min(f > 0 ? .72 : 1.0, Math.atan2(Math.abs(tz), ty) + .12) * Math.abs(f)); }
      if (a > lim) { const q = Math.sin(lim) * L / (r || 1), e = 1 - Math.exp(-30 * h) * .5; mx = lerp(mx, ox + ex * q, e); mz = lerp(mz, oz + ez * q, e); my = lerp(my, oy - Math.cos(lim) * L, e); P[0] = wx(mx, mz); P[1] = (st.y || 0) + my * sc; P[2] = wz(mx, mz); for (let c = 0; c < 3; c++) Q[c] += (P[c] - Q[c]) * .35; }
    }
    if (S.hem && this.def.round && fell < .4) {                      // asked for by a foe (round: how thick a leg is, in metres): neither knee nor shin nor heel comes out of this skirt; each piece of it is pushed outwards, past whatever of a leg is at its height and on its side
      const n = +S.nm[2] * Math.PI / 4, H = this.id.hips; qRot(T, 8, wq, H * 4, Math.sin(n), 0, Math.cos(n)); const ul = Math.hypot(T[8], T[10]) || 1, ux = T[8] / ul, uz = T[10] / ul, hx = wp[H * 3], hz = wp[H * 3 + 2]; let need = -9;
      for (let k = 0; k < 2; k++) { const c = 'LR'[k], t = this.id['thigh' + c] * 3, s = this.id['shin' + c] * 3, o = this.id['foot' + c] * 3; if (!(t >= 0 && s >= 0 && o >= 0)) continue;
        const kx = wp[s] - hx, kz = wp[s + 2] - hz, on = kx * ux + kz * uz, off = Math.abs(kx * uz - kz * ux), at = clamp((oy - wp[s + 1]) / Math.max(.05, oy - my)), b0 = (ox - hx) * ux + (oz - hz) * uz; if (on > 0 && off < .24 && at > .2 && at < 1) need = Math.max(need, b0 + (on + this.def.round * (1.15 - .4 * off / .24) - b0) / at);          // the knee stands between two joints of the cloth: the piece has to clear it where it passes it
        for (const y of [my, my + L * .5]) { const up = y > wp[s + 1], A = up ? t : s, B = up ? s : o, v = clamp((wp[A + 1] - y) / Math.max(.05, wp[A + 1] - wp[B + 1])), x = lerp(wp[A], wp[B], v) - hx, z = lerp(wp[A + 2], wp[B + 2], v) - hz, on = x * ux + z * uz, off = Math.abs(x * uz - z * ux); if (on > 0 && off < .24) need = Math.max(need, on + this.def.round * (1 - .4 * off / .24)); } }
      const own = (mx - hx) * ux + (mz - hz) * uz; if (own < need) { mx += ux * (need - own); mz += uz * (need - own); P[0] = wx(mx, mz); P[2] = wz(mx, mz); fix(); mx = ((P[0] - st.x) * cy - (P[2] - st.z) * sy) / sc; my = (P[1] - (st.y || 0)) / sc; mz = ((P[0] - st.x) * sy + (P[2] - st.z) * cy) / sc; for (let c = 0; c < 3; c++) Q[c] += (P[c] - Q[c]) * .5; }
    }
    if (fell > .10 && my > oy + .02) { my = lerp(my, oy + .02, 1 - Math.exp(-60 * sstep(.10, .45, fell) * h)); P[1] = (st.y || 0) + my * sc; Q[1] = P[1]; const r = Math.hypot(mx - ox, mz - oz) || 1, f = Math.sqrt(Math.max(.05, L * L - (my - oy) ** 2)) / r; mx = ox + (mx - ox) * f; mz = oz + (mz - oz) * f; P[0] = wx(mx, mz); P[2] = wz(mx, mz); }          // no rag stands up on the dead: it sinks to the height of its own seam
    if (fell > .3) for (let k = 0; k < 4; k++) {                      // on the dead it lies on what is beneath it: over a thigh, over a shin, the rest on the floor
      const c = 'LR'[k & 1], A = this.id[(k < 2 ? 'thigh' : 'shin') + c] * 3, B = this.id[(k < 2 ? 'shin' : 'foot') + c] * 3; if (!(A >= 0 && B >= 0)) continue; const ux = wp[B] - wp[A], uz = wp[B + 2] - wp[A + 2], u = clamp(((mx - wp[A]) * ux + (mz - wp[A + 2]) * uz) / (ux * ux + uz * uz + 1e-5)), r = (k < 2 ? .085 : .06) * this.legLen / .85, d = Math.hypot(mx - wp[A] - ux * u, mz - wp[A + 2] - uz * u); if (d < r) { const top = lerp(wp[A + 1], wp[B + 1], u) + Math.sqrt(r * r - d * d); if (my < top && my > top - r * 2.2) { my = Math.min(top, my + 1.3 * h); P[1] = (st.y || 0) + my * sc; Q[1] = P[1]; } }
    }
    if (S.hem && this.def.round && fell > .03) { const H = wp[this.id.hips * 3 + 1], K = Math.max(wp[this.id.shinL * 3 + 1] || 0, wp[this.id.shinR * 3 + 1] || 0), top = Math.max(H, K) + .05; if (my > top) { my = lerp(my, top, 1 - Math.exp(-30 * h)); P[1] = (st.y || 0) + my * sc; Q[1] = P[1]; } }          // a skirt that goes round its legs does not fly higher than hip and knee when somebody falls in it
    if (S.low && my < S.low) { my = S.low; const r = Math.hypot(mx - ox, mz - oz), f = Math.sqrt(Math.max(0, L * L - (my - oy) ** 2)); if (r > 1e-4) { mx = ox + (mx - ox) * f / r; mz = oz + (mz - oz) * f / r; } else mz = oz + f; P[0] = wx(mx, mz); P[1] = (st.y || 0) + my * sc; P[2] = wz(mx, mz); }          // something thick (a weight on a chain, low: half its thickness) lies on the floor and drags; it does not go through
    const sunk = .015 - (fell > .3 ? this.sink || 0 : 0); if (my < sunk) { my = sunk; P[1] = (st.y || 0) + my * sc; }          // the dead sink after this has been reckoned (limp): their cloth stays above the floor by as much
    T[8] = mx - ox; T[9] = my - oy; T[10] = mz - oz; unit3(T, 8); qInvRot(T, 12, wq, p * 4, T[8], T[9], T[10]); qArc(lq, q, S.v[0], S.v[1], S.v[2], T[12], T[13], T[14]);
  }

  /** World position of a bone's origin (after update). */
  at(name, v = new THREE.Vector3()) { const i = (this.id[name] ?? 0) * 3, s = this.st, c = Math.cos(s.yaw), n = Math.sin(s.yaw), x = this.wp[i] * s.scale, z = this.wp[i + 2] * s.scale; return v.set(s.x + x * c + z * n, s.y + this.wp[i + 1] * s.scale, s.z + z * c - x * n); }
}

const HEM = [[.34, .46, .54], [.44, .60, .76], [.50, .72, .88]];         // how far the three joints of a hem may stand from hanging, in radians: in front, at the side, behind
const IDQ = new Float64Array([0, 0, 0, 1]), T0 = new Float64Array(4);
function qSetInv(o, i, a, j) { o[i] = -a[j]; o[i + 1] = -a[j + 1]; o[i + 2] = -a[j + 2]; o[i + 3] = a[j + 3]; }
function qInvRot(o, i, q, j, x, y, z) { T[60] = -q[j]; T[61] = -q[j + 1]; T[62] = -q[j + 2]; T[63] = q[j + 3]; qRot(o, i, T, 60, x, y, z); }
function mix4(o, i, b, j, t) { const d = o[i] * b[j] + o[i + 1] * b[j + 1] + o[i + 2] * b[j + 2] + o[i + 3] * b[j + 3] < 0 ? -t : t; let l = 0; for (let c = 0; c < 4; c++) { o[i + c] = o[i + c] * (1 - t) + b[j + c] * d; l += o[i + c] ** 2; } l = 1 / Math.sqrt(l); for (let c = 0; c < 4; c++) o[i + c] *= l; }
