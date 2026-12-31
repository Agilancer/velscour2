import { qEuler, qMul, qRot } from '../../core/math.js';
import { move, sample, N, P, TR, KN, SIZE, FPS, BONE } from '../motion.js';

// Recordings worked over. Nobody was ever recorded turning a whole round on one heel with his leg out, or going over backwards with his knees at his chin; but a body can be taken
// where somebody was, turned as a whole (then nothing in it breaks) and its feet put where they belong, and what comes out is kept as if it had been recorded so (motion.js).
const Q = new Float64Array(12), V = new Float64Array(3), SP = [P, P + 3, P + 6], W = 62;

/** What a maker may do with a pose. All of it in leg lengths and degrees; left is +x, up +y, ahead +z. */
export const hands = {
  /** The whole body turned [pitch, yaw, roll] round a point (its hips, unless told otherwise). */
  turn(o, a, at = [o[P], o[P + 1], o[P + 2]]) {
    qEuler(Q, 0, ...a); for (let k = 0; k < N; k++) { qMul(Q, 4, Q, 0, o, k * 4); for (let c = 0; c < 4; c++) o[k * 4 + c] = Q[4 + c]; }
    for (const i of SP) { qRot(V, 0, Q, 0, o[i] - at[0], o[i + 1] - at[1], o[i + 2] - at[2]); for (let c = 0; c < 3; c++) o[i + c] = at[c] + V[c]; } for (const i of [KN, KN + 3]) { qRot(V, 0, Q, 0, o[i], o[i + 1], o[i + 2]); for (let c = 0; c < 3; c++) o[i + c] = V[c]; }
  },
  /** The whole body moved. */
  go(o, x, y, z) { for (const i of SP) { o[i] += x; o[i + 1] += y; o[i + 2] += z; } },
  /** A foot put where the hips see it ([left, up, ahead] of their middle), by w; knee: which way it points, tip: how far the toes hang. */
  foot(o, s, v, knee = [0, .5, 1], w = 1, tip = 25) {
    const q = s === 'L' ? 0 : 1, i = P + 3 + q * 3, k = KN + q * 3, f = (q ? BONE.footR : BONE.footL) * 4; if (w <= 0) return;
    qRot(V, 0, o, 0, ...v); for (let c = 0; c < 3; c++) o[i + c] += (o[P + c] + V[c] - o[i + c]) * w; qRot(V, 0, o, 0, ...knee); for (let c = 0; c < 3; c++) o[k + c] += (V[c] - o[k + c]) * w;
    qEuler(Q, 0, tip, 0, 0); qMul(Q, 4, o, 0, Q, 0); const g = Q[4] * o[f] + Q[5] * o[f + 1] + Q[6] * o[f + 2] + Q[7] * o[f + 3] < 0 ? -w : w; let l = 0; for (let c = 0; c < 4; c++) { o[f + c] = o[f + c] * (1 - w) + Q[4 + c] * g; l += o[f + c] ** 2; } l = Math.sqrt(l) || 1; for (let c = 0; c < 4; c++) o[f + c] /= l;
  },
};
/** From 0 at a to 1 at b, softly. */
export const ramp = (t, a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
/** Straight lines through [[t, value]...]. */
export const line = (L) => (t) => { let i = 0; while (i < L.length - 2 && t > L[i + 1][0]) i++; const [a, x] = L[i], [b, y] = L[i + 1]; return x + (y - x) * Math.max(0, Math.min(1, (t - a) / (b - a))); };

/** Which time round a part is being made (n), and which part (run). Whoever works a pose over and wants to know the pictures after it as well says `again`: then all of them are made once more, with n one higher. */
export const pass = { run: 0, n: 1, again: false }; let runs = 0;
/** One part of a clip, as act() has them: the recording mo where when(t) says, worked over by f(o, t, hands). It is made the first time it is played and every recording is there. fps: how often it is looked at. */
export function made(mo, dur, when, f, fps = 60) {
  let m = null; const make = () => {
    const src = move(mo); if (!src) return null; const n = Math.round(dur * fps) + 1, o = new Float64Array(SIZE), d = new Int16Array(n * W);
    const was = { ...pass }, run = ++runs; for (let go = 1; go < 9; go++) { pass.run = run; pass.n = go; pass.again = false;
    for (let j = 0; j < n; j++) { const t = j / fps, e = j * W; sample(src, when(t), o); f(o, t, hands); for (let k = 0; k < N; k++) { const g = (o[k * 4 + 3] < 0 ? -1 : 1) * 32767; for (let c = 0; c < 3; c++) d[e + k * 3 + c] = Math.round(o[k * 4 + c] * g); } o[TR] = o[TR + 1] = 0; for (let k = 0; k < 11; k++) d[e + 45 + k] = Math.round(o[P + k] * 4096); for (let k = 0; k < 6; k++) d[e + 56 + k] = Math.round(o[KN + k] * 16384); }
      if (!pass.again) break; } Object.assign(pass, was);
    return { name: mo + '+', dur: (n - 1) / FPS, k: n, f: Uint16Array.from({ length: n }, (_, j) => j), d, mir: false };
  };
  return { mo, from: 0, rate: fps / FPS, t0: 0, t1: dur, get m() { return (m ||= make()); }, set m(v) { /* it is made, not found */ } };
}
