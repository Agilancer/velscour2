// The rig of one man: Homunculus, who keeps the skeleton he came with (fifty-three bones, every finger) and plays whole clips on it (assets/smith/clips.bin, made by tools/borrow/smithclips.mjs).
// The ordinary rig is written in twelve channels and bends an arm to a direction; his clips were bent until hammer, tongs, file and rag met what they are for within millimetres, and that must arrive as it was made.
// It answers to everything a body asks of a rig (game/body.js): update, play, stop, playing, kick, at, falling, clips, layers, events.
import { qInvMul, qMul, qRot, clamp } from '../core/math.js';
import { arm } from './human.js';
import { CLIPS } from '../data/smithy.js';

const HOME = new URL('../../assets/smith/clips.bin', import.meta.url), T = new Float64Array(16), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
let BOOK = null, wait = null;
/** The book of clips: 'VSM1', the length of what follows as text, the text, then turns and places as whole numbers. */
export function open(buf) { const d = new DataView(buf), n = d.getUint32(4, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))), q = d.getUint32(8 + n, true); H.q = new Int16Array(buf.slice(12 + n, 12 + n + q * 2)); H.p = new Int16Array(buf.slice(12 + n + q * 2)); return (BOOK = H); }
export const ready = () => (wait ||= fetch(HOME).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status)))).then(open).catch((e) => { console.warn('motion smith', e.message); wait = null; }));

/** Moments of a clip that somebody waits for. */
const EV = { [CLIPS.blow]: [[CLIPS.blowAt, 'hit']], [CLIPS.grind]: [[.2, 'grind'], [1.2, 'grind']], [CLIPS.file]: [[.1, 'file'], [.8, 'lift']], [CLIPS.pump]: [[.12, 'pull'], [.8, 'blown']], [CLIPS.quench]: [[CLIPS.quenchAt, 'quench']] };
/** Hands on tools: nobody turns his head or his shoulders away from these. */
const LEGS = new Set([CLIPS.hold, CLIPS.carry]);          // stands of their own
export const BUSY = new Set([CLIPS.blow, CLIPS.take, CLIPS.tongs, CLIPS.pump, CLIPS.draw, CLIPS.set, CLIPS.quench, CLIPS.fileTake, CLIPS.bladeTake, CLIPS.ragTake, CLIPS.file, CLIPS.grind, CLIPS.polish]);
const STAND = ['idle_ual'], WALK = 'walk';

export class SmithRig {
  constructor(inst, def, model) {
    this.o = inst; this.def = def; this.model = model; this.tall = model.height; const B = model.bones, n = this.n = B.length; this.par = B.map((b) => b.parent); this.id = Object.fromEntries(B.map((b, i) => [b.name, i])); this.rp = new Float64Array(n * 3); this.rw = new Float64Array(n * 3);
    B.forEach((b, i) => { for (let k = 0; k < 3; k++) { this.rp[i * 3 + k] = b.pos[k]; this.rw[i * 3 + k] = b.pos[k] + (b.parent < 0 ? 0 : this.rw[b.parent * 3 + k]); } });
    this.lq = new Float64Array(n * 4); this.wq = new Float64Array(n * 4); this.wp = new Float64Array(n * 3); this.sc = new Float64Array(n).fill(1); this.a = new Float64Array(n * 4); this.hp = [0, 0, 0]; this.ap = [0, 0, 0]; for (let i = 0; i < n; i++) this.lq[i * 4 + 3] = this.wq[i * 4 + 3] = 1;
    this.of = B.map((b) => BOOK.bones.indexOf(b.name)); const under = (i, nm) => { for (; i >= 0; i = this.par[i]) if (B[i].name === nm) return true; return false; }, mask = (...L) => Float64Array.from(B.map((b, i) => (L.some((nm) => under(i, nm)) ? 1 : 0)));
    this.masks = { carry: mask('clavL', 'handR'), fist: mask('handR'), top: mask('spine') }; this.clips = {}; for (const k in BOOK.clips) this.clips[k] = { ...BOOK.clips[k], ev: EV[k] || [] };
    this.layers = []; this.events = []; this.k = [0, 0, 0, 0, 0, 0]; this.spr = []; this.moveW = this.run = this.look = this.lookP = 0; this.st = { x: 0, y: 0, z: 0, yaw: 0, scale: 1 }; this.ph = Math.random(); this.it = Math.random() * 9; this.t = 0; this.over = { name: CLIPS.carry, mask: null, w: 0, on: null, t: 0 }; this.stand = STAND[0]; this.kq = [0, 0];
  }
  /** Turns and place of a clip at a time, into q and p. */
  read(c, t, q, p) {
    const f = clamp(t / c.dur) * (c.n - 1), i = Math.min(c.n - 2, Math.floor(f)), u = f - i, Q = BOOK.q, P = BOOK.p; for (let b = 0; b < this.n; b++) { const o = c.tracks[this.of[b]], k = b * 4; if (o < 0) { const a = (-1 - o) * 4; for (let j = 0; j < 4; j++) q[k + j] = Q[a + j] / 32767; continue; } const a = (o + i) * 4; let l = 0; for (let j = 0; j < 4; j++) { const v = Q[a + j] + (Q[a + 4 + j] - Q[a + j]) * u; q[k + j] = v; l += v * v; } l = 1 / Math.sqrt(l || 1); for (let j = 0; j < 4; j++) q[k + j] *= l; }
    const h = (c.hips + i) * 3; for (let j = 0; j < 3; j++) p[j] = (P[h + j] + (P[h + 3 + j] - P[h + j]) * u) / 8192;
  }
  /** What is there, handed over to `a` by w (each bone by its share in the mask). */
  lay(w, mask) { const q = this.lq, a = this.a; for (let b = 0; b < this.n; b++) { const m = mask ? mask[b] * w : w; if (m <= 0) continue; const k = b * 4, s = q[k] * a[k] + q[k + 1] * a[k + 1] + q[k + 2] * a[k + 2] + q[k + 3] * a[k + 3] < 0 ? -m : m; let l = 0; for (let j = 0; j < 4; j++) { const v = q[k + j] * (1 - m) + a[k + j] * s; q[k + j] = v; l += v * v; } l = 1 / Math.sqrt(l || 1); for (let j = 0; j < 4; j++) q[k + j] *= l; } if (!mask) for (let j = 0; j < 3; j++) this.hp[j] += (this.ap[j] - this.hp[j]) * w; }
  /** A clip over his standing and walking. speed below nothing: from its end to its beginning. hold: it stays at its last picture until something else comes. */
  play(name, { fade = .25, speed = 1, at, hold = false } = {}) { const c = this.clips[name]; if (!c) return null; for (const l of this.layers) l.out ??= fade; const l = { name, c, t: at ?? (speed < 0 ? c.dur : 0), speed, fade, w: 0, hold }; this.layers.push(l); return l; }
  stop(fade = .3) { for (const l of this.layers) { l.out = fade; l.end = l.w / fade; } }
  playing(name) { return this.layers.some((l) => l.out === undefined && (!name || l.name === name)); }
  /** What his arms do while the rest of him walks or stands: 'carry' the tongs held out, 'fist' the right hand shut, or nothing. */
  bear(what) { this.over.on = what ? this.masks[what] : null; if (what) this.over.mask = this.over.on; }
  kick(dx, dz, f = 1) { this.kq[0] = clamp(dz * .1 * f, -.2, .2); this.kq[1] = clamp(dx * .1 * f, -.2, .2); }
  falling() { return 0; }
  reset() { this.layers.length = 0; this.over.w = 0; this.over.on = null; this.look = this.lookP = 0; }
  at(b, out) { const i = this.id[b] ?? this.id.chest; return out.set(this.wp[i * 3], this.wp[i * 3 + 1], this.wp[i * 3 + 2]); }
  /** Where the thing in a hand is, in the world: its own axes, its grip. */
  grip(side, q, p) { const g = BOOK.grip[side], h = this.id['hand' + side], s = this.st.scale; T[0] = g.q[0]; T[1] = g.q[1]; T[2] = g.q[2]; T[3] = g.q[3]; qMul(T, 4, this.wq, h * 4, T, 0); q.set(T[4], T[5], T[6], T[7]); qRot(T, 0, this.wq, h * 4, g.t[0] * s, g.t[1] * s, g.t[2] * s); p.set(this.wp[h * 3] + T[0], this.wp[h * 3 + 1] + T[1], this.wp[h * 3 + 2] + T[2]); }
  /** A shoulder blade hangs no lower than 8 degrees under where it rests and rises no higher than 40, and above the level it goes up with the arm: her clips, on his shoulders, let it drop by up to 30 (tools/tests/bounds.mjs). The arm keeps its direction. Not while his hands are at a tool, or the tool would leave its place. */
  blade(s, w) {
    const { wp, wq, lq, par, rp, id } = this, c = id['clav' + s], a = id['arm' + s], f = id['fore' + s], h = id.chest; if (c === undefined || par[a] !== c) return; const at = (i, j) => { const x = [0, 1, 2].map((n) => wp[j * 3 + n] - wp[i * 3 + n]), l = Math.hypot(...x) || 1; return x.map((v) => v / l); };
    qRot(T, 0, wq, h * 4, 0, 1, 0); const y = [T[0], T[1], T[2]], up = (v) => Math.asin(clamp(v[0] * y[0] + v[1] * y[1] + v[2] * y[2], -1, 1)) * 57.296, d = at(c, a), l = Math.hypot(rp[a * 3], rp[a * 3 + 1], rp[a * 3 + 2]) || 1, is = up(d) - Math.asin(rp[a * 3 + 1] / l) * 57.296, high = up(at(a, f)), least = high < 0 ? -8 * clamp(-high / 40) : high * .25, by = (is < least ? least - is : is > 40 ? 40 - is : 0) * w / 57.296; this.back(s, w); if (Math.abs(by) < .003) return;
    const n = [d[1] * y[2] - d[2] * y[1], d[2] * y[0] - d[0] * y[2], d[0] * y[1] - d[1] * y[0]], m = Math.sin(by / 2) / (Math.hypot(...n) || 1); T[0] = n[0] * m; T[1] = n[1] * m; T[2] = n[2] * m; T[3] = Math.cos(by / 2); for (let i = 0; i < 4; i++) { T[4 + i] = wq[c * 4 + i]; T[12 + i] = wq[a * 4 + i]; } qMul(wq, c * 4, T, 0, T, 4); qInvMul(lq, c * 4, wq, h * 4, wq, c * 4); qInvMul(lq, a * 4, wq, c * 4, T, 12);
    this.after(c);
  }
  /** Nor does his upper arm go further behind him than a shoulder lets it (human.js). */
  back(s, w) {
    const { wp, wq, lq, par, id } = this, a = id['arm' + s], f = id['fore' + s], h = id['hand' + s], g = s === 'L' ? 1 : -1, C = id.chest * 4, way = (i, j) => { const x = [0, 1, 2].map((n) => wp[j * 3 + n] - wp[i * 3 + n]), l = Math.hypot(...x) || 1, out = []; for (let k = 0; k < 3; k++) { qRot(T, 0, wq, C, k === 0 ? g : 0, k === 1 ? 1 : 0, k === 2 ? 1 : 0); out.push((x[0] * T[0] + x[1] * T[1] + x[2] * T[2]) / l); } return out; };
    const u = way(a, f), o = arm(u, way(f, h)), x = Math.max(0, o.behind - o.most.behind + 1) * w; if (x < .2) return; const z = Math.sin(Math.min(80, o.behind) / 57.296), to = Math.sin(Math.max(0, Math.min(80, o.behind) - x) / 57.296), l = Math.hypot(u[0], u[1]) || 1, k = Math.sqrt(1 - to * to) / l, v = [u[0] * k, u[1] * k, -to], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], m = Math.hypot(...n); if (m < 1e-4 || z <= to) return;
    const t = Math.asin(clamp(m)) / 2, q = Math.sin(t) / m; qRot(T, 4, wq, C, n[0] * q, n[1] * q * g, n[2] * q * g); /* seen from the breast with x to his own side: an axis turns over in that mirror */ T[7] = Math.cos(t); for (let i = 0; i < 4; i++) T[8 + i] = wq[a * 4 + i]; qMul(wq, a * 4, T, 4, T, 8); qInvMul(lq, a * 4, wq, par[a] * 4, wq, a * 4); this.after(a);
  }
  /** Everything that hangs from bone c, put where it belongs now. */
  after(c) { const { wp, wq, lq, par, rp } = this, k = this.st.scale || 1, on = new Set([c]); for (let i = c + 1; i < this.n; i++) { const p = par[i]; if (!on.has(p)) continue; on.add(i); qMul(wq, i * 4, wq, p * 4, lq, i * 4); qRot(T, 0, wq, p * 4, rp[i * 3] * k, rp[i * 3 + 1] * k, rp[i * 3 + 2] * k); for (let q = 0; q < 3; q++) wp[i * 3 + q] = wp[p * 3 + q] + T[q]; } }
  update(dt, st) {
    const { n, lq, wq, wp, par, rp } = this, s = st.scale || 1, sp = Math.hypot(st.vx || 0, st.vz || 0), C = this.clips; this.st = st; this.t += dt;
    // ---- standing, walking: the steps go as fast as the ground does
    const w = C[WALK], to = clamp(sp / .5); this.moveW += (to - this.moveW) * (1 - Math.exp(-9 * dt)); if (this.moveW < .003 && !to) this.moveW = 0; const I = C[this.stand]; this.it = (this.it + dt) % I.dur; this.read(I, this.it, lq, this.hp);
    if (this.moveW > 0) { this.ph = (this.ph + Math.max(sp, .25) * dt / (w.v * s * w.dur)) % 1; this.read(w, this.ph * w.dur, this.a, this.ap); this.lay(this.moveW); }
    // ---- what is laid over it
    const O = this.over; O.w = clamp(O.w + (O.on ? dt : -dt) / .22); if (O.w > 0) { const c = C[O.name]; O.t = (O.t + dt) % c.dur; this.read(c, O.t, this.a, this.ap); this.lay(O.w * O.w * (3 - 2 * O.w), O.mask); }
    let busy = 0; for (const l of this.layers) {
      const a = l.t; l.t += dt * l.speed; l.w = clamp(l.w + dt / Math.max(l.fade, .01)); if (l.out !== undefined) { l.out -= dt; l.end ??= l.w / Math.max(l.out + dt, .01); }
      if (l.out === undefined || l.out > 0) for (const [t, e] of l.c.ev) if (l.speed > 0 && ((a < t && l.t >= t) || (l.c.loop && l.t - l.c.dur >= t))) this.events.push(e);
      if (l.c.loop) l.t = ((l.t % l.c.dur) + l.c.dur) % l.c.dur; else if (l.out === undefined && !l.hold && (l.speed > 0 ? l.t >= l.c.dur - l.fade * .5 : l.t <= l.fade * .5)) { l.out = l.fade; l.end = l.w / Math.max(l.fade, .01); /* without this he was not a number for one picture, and gone */ }
    }
    const top = this.layers.length - 1; this.layers = this.layers.filter((l, i) => l.out === undefined || l.out > 0 || (i < top && this.layers[top].out === undefined && this.layers[top].w < 1));      // what is being covered stays under until it is
    this.layers.forEach((l, i) => { this.read(l.c, clamp(l.t, 0, l.c.dur), this.a, this.ap); const over = this.layers[i + 1], k = l.out !== undefined && (!over || this.layers[this.layers.length - 1].out !== undefined || SMALL[over.name]) /* under something that does not cover him whole he fades like everything else */ ? clamp(l.out * l.end) : l.w, e = k * k * (3 - 2 * k) * (SMALL[l.name] ?? 1); this.lay(e, BUSY.has(l.name) || LEGS.has(l.name) ? null : this.masks.top); /* at work the legs are the work's; when he talks he stands: the recorded man's boots walked under him and slid (round 33) */ busy = BUSY.has(l.name) ? Math.max(busy, e) : busy * (1 - e); });
    // ---- whom he looks at: neck and head share it, never while his hands are at work, never round the corner
    const L = st.look === null || st.look === undefined ? 0 : wrap(st.look - st.yaw), far = Math.abs(L) > 1.9 ? 0 : clamp(L, -1, 1) * (1 - busy); this.look += (far - this.look) * (1 - Math.exp(-5 * dt)); this.kq[0] *= Math.exp(-7 * dt); this.kq[1] *= Math.exp(-7 * dt);
    const hy = Math.sin(st.yaw / 2), hc = Math.cos(st.yaw / 2), hips = this.id.hips, nk = this.id.neck, hd = this.id.head, sin = Math.sin(this.look * .25), cos = Math.cos(this.look * .25);
    for (let i = 0; i < n; i++) {
      const p = par[i], q = i * 4; if (p < 0) { T[0] = 0; T[1] = hy; T[2] = 0; T[3] = hc; qMul(wq, q, T, 0, lq, q); qRot(T, 4, T, 0, this.hp[0] * s, this.hp[1] * s, this.hp[2] * s); wp[i * 3] = st.x + T[4]; wp[i * 3 + 1] = (st.y || 0) + T[5]; wp[i * 3 + 2] = st.z + T[6]; } else { qMul(wq, q, wq, p * 4, lq, q); qRot(T, 4, wq, p * 4, rp[i * 3] * s, rp[i * 3 + 1] * s, rp[i * 3 + 2] * s); for (let c = 0; c < 3; c++) wp[i * 3 + c] = wp[p * 3 + c] + T[4 + c]; }
      if ((i === nk || i === hd) && Math.abs(this.look) > .002) { T[0] = 0; T[1] = sin; T[2] = 0; T[3] = cos; T[4] = wq[q]; T[5] = wq[q + 1]; T[6] = wq[q + 2]; T[7] = wq[q + 3]; qMul(wq, q, T, 0, T, 4); qInvMul(lq, q, wq, p * 4, wq, q); }
    }
    if (busy < 1) { this.blade('L', 1 - busy); this.blade('R', 1 - busy); }
    // ---- on to the bones
    const R = this.o.root, B = this.o.bones; R.position.set(st.x, st.y || 0, st.z); R.rotation.set(st.pitch || 0, st.yaw, st.roll || 0, 'YXZ'); R.scale.setScalar(s); for (let i = 0; i < n; i++) { const q = i * 4; B[i].quaternion.set(lq[q], lq[q + 1], lq[q + 2], lq[q + 3]); } B[hips].position.set(this.hp[0], this.hp[1], this.hp[2]);
  }
}
/** What game/body.js is given instead of a creature's definition. */
/** What he does only so much of: at full strength his grief was one bald crown and two fingertips over it (round 34). */
const SMALL = { face: .66 };
export const SMITH = { kind: SmithRig, ready, clips: {} };
