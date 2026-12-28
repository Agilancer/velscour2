// Nobody folds up. Hundreds of deeds were written for a back bent double and boots a metre apart; these make them upright BEFORE the arms are reckoned from the back, so that weapon and hand stay where they were told to be. (bearing.js straightens what is typed afterwards, and then every arm rises by as much as the back does; what comes from here tells it that nothing is left to do.)
import { act } from './kit.js'; import { acts } from './poses.js'; import { qEuler, qMul, qRot } from '../../core/math.js';

const foot = (v) => [v[0] * .45, v[1], v[2] * .80];
/** Tells bearing.js to leave a clip alone. */
export const done = (c) => { const d = Object.getOwnPropertyDescriptor(c, 'keys'); if (!d) return c; return Object.defineProperty(c, 'keys', d.get ? { enumerable: true, configurable: false, get: d.get } : { enumerable: true, configurable: false, value: d.value }); };
/** Poses as acts(), plain() and aloft() take them (all told by the floor), straightened. S: his stance; by: what is left of the bow of [hips, spine, chest], sink: of the way down. A pose with `low: 1` keeps its numbers. */
export const rise = (S, by = [.60, .50, .68], sink = .72) => (keys) => keys.map(([t, { low, ...p }, ...e]) => { const o = { ...p }, from = (k, f) => { if (o[k]) o[k] = o[k].map((v, i) => { const b = S[k]?.[i] || 0; return i > 2 ? v : b + f(v - b, i); }); }; if (low) return [t, o, ...e]; ['hips', 'spine', 'chest'].forEach((k, i) => { if (o[k]) o[k] = [o[k][0] * by[i], ...o[k].slice(1)]; }); from('root', (v, i) => (i === 1 && v < 0 ? v * sink : i === 2 ? v * .85 : v)); for (const k of ['kL', 'kR']) from(k, (v, i) => v * [.45, 1, .80][i]); return [t, o, ...e]; });
/** A recorded flinch without the recorded stoop: the back is so much straighter in it (degrees), the arms are his own. */
export const flinch = (mo, a, b, r, k) => done(Object.assign(act(mo, [[0, a], [(b - a) / r, b]], [], { out: .2, fade: .09, depth: .15 }), { keys: [[0, k], [.16, k], [(b - a) / r, { ...k, ...Object.fromEntries(['hips', 'spine', 'chest'].map((c) => [c, k[c].map((v) => v * .45)])) }]] }));

const Q = new Float64Array(24), TRUNK = ['hips', 'spine', 'chest'], ARMS = ['aL', 'fL', 'hL', 'aR', 'fR', 'hR', 'arms', 'fores', 'hands'], r3 = (v) => v.map((x) => Math.round(x * 1e3) / 1e3);
const track = (K, c) => { const T = K.filter((k) => k[1][c]).map((k) => [k[0], k[1][c]]).sort((a, b) => a[0] - b[0]); return (t) => { if (!T.length) return [0, 0, 0]; if (t <= T[0][0]) return T[0][1]; let i = 0; while (i < T.length - 1 && t >= T[i + 1][0]) i++; const a = T[i], b = T[i + 1]; if (!b) return a[1]; const u = (t - a[0]) / (b[0] - a[0]); return a[1].map((v, j) => v + (b[1][j] - v) * u); }; };
/** A deed whose keys are channels already (clip(), deed()), stood upright: hips, spine and chest keep `by` of their bow, the hips come up, the boots under them; arms and weapons are turned back by as much as the back came up, so they point where they pointed, and he looks where he looked.
 *  low: [[from, to]...] the moments that are meant to be deep: they keep their numbers. face: how far his face is lifted besides, in degrees. lay: what the rig itself takes off the back of hips, spine, chest since (`moves.up`), in degrees. */
export const unfold = (c, { by = [.60, .40, .75], sink = .72, low = [], depth = .3, face = 0, lay = [0, 0, 0], ...more } = {}) => {
  const d = Object.getOwnPropertyDescriptor(c, 'keys'), had = d.get ? () => d.get.call(c) : () => d.value; let K; const deep = (t) => low.some(([a, b]) => t >= a - .001 && t <= b + .001);
  const make = () => {
    const was = had(), N = was.map(([t, p, ...e]) => { const o = { ...p }; if (!deep(t)) { TRUNK.forEach((k, i) => { if (o[k]) o[k] = [o[k][0] * by[i], ...o[k].slice(1)]; }); if (o.root) o.root = [o.root[0], o.root[1] < 0 ? o.root[1] * sink : o.root[1], o.root[2] * .85]; for (const k of ['kL', 'kR']) if (o[k]) o[k] = foot(o[k]); } return [t, o, ...e]; }), A = TRUNK.map((k) => track(was, k)), B = TRUNK.map((k, i) => { const f = track(N, k); return (t) => { const v = f(t); return [v[0] + lay[i], v[1], v[2]]; }; });
    const lie = (T, t, i) => { qEuler(Q, 16, ...T[0](t)); qEuler(Q, 20, ...T[1](t)); qMul(Q, 12, Q, 16, Q, 20); qEuler(Q, 20, ...T[2](t)); qMul(Q, i, Q, 12, Q, 20); };
    for (const [t, o] of N) { lie(A, t, 0); lie(B, t, 4); for (let k = 0; k < 3; k++) Q[4 + k] = -Q[4 + k]; qMul(Q, 8, Q, 4, Q, 0); const up = A.reduce((s, T, i) => s + T(t)[0] - B[i](t)[0], 0) - face;
      for (const k of ARMS) if (o[k]) { const g = k.endsWith('R') ? -1 : 1, V = new Float64Array(3); qRot(V, 0, Q, 8, o[k][0] * g, o[k][1], o[k][2]); o[k] = r3([V[0] * g, V[1], V[2]]); }
      if (o.neck) o.neck = [o.neck[0] + up * .4, ...o.neck.slice(1)]; if (o.head) o.head = [o.head[0] + up * .6, ...o.head.slice(1)]; }
    return N; };
  const { keys: _, ...rest } = Object.getOwnPropertyDescriptors(c), n = Object.defineProperties({}, rest); if (n.depth === undefined) n.depth = depth; Object.assign(n, more); return Object.defineProperty(n, 'keys', { enumerable: true, configurable: false, get: () => (K ||= make()) });
};
/** The same for a whole file: every deed made by hand (no recording under it) that is not named in `but`. of: options deed by deed, '*' for all others. */
export const upright = (W, of = {}, but = []) => {
  const one = (c, n) => (c && typeof c === 'object' && Object.getOwnPropertyDescriptor(c, 'keys')?.configurable && !('parts' in c) && !c.deep && !but.includes(n) && !/^(die|wake)/.test(n) ? unfold(c, { ...of['*'], ...of[n] }) : c);
  for (const k in W.clips) W.clips[k] = one(W.clips[k], k); for (const k in W.skills) W.skills[k] = Array.isArray(W.skills[k]) ? W.skills[k].map((c) => one(c, k)) : one(W.skills[k], k); for (const k in W.signs) W.signs[k] = one(W.signs[k], k); return W;
};
/** A hand to write deeds with: acts() (poses.js: hips, chest, look, root, kL, kR, L, R told by the floor), straightened. S: his stance as the rig gets it, M: his limbs(). `low: true`: the whole deed keeps its numbers. */
export const told = (S, M, by) => { const w = acts(S, M), up = rise(S, by); return (dur, ev, keys, { low, ...o } = {}) => done(w(dur, ev, low ? keys : up(keys), { depth: .3, ...o })); };
