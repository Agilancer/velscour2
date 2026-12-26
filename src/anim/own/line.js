import { EASE, clamp, qEuler, qInvMul, qMul, qPart, qRot } from '../../core/math.js';
import { D, act, clip, late } from './kit.js';

// ---- How the lancer, the dragoon and the totem master are written: as one sees them from outside. Arms, weapon, shield and eyes are told by the FLOOR he stands on ([outwards, up, forwards]
// of the way he faces; shield [yaw, pitch, roll] and eyes [pitch, yaw, roll] in degrees), not by a back that bends and turns; here that becomes the channels of rig.js, which all hang from the chest.
const Z = new Float64Array(64), TRUNK = ['hips', 'spine', 'chest'], ARM = ['aL', 'fL', 'hL', 'aR', 'fR', 'hR'], O3 = [0, 0, 0], deg = 180 / Math.PI;
/** Every blow starts in the floor: hips and feet are so much ahead of what is written, then the back, the shoulder, the elbow; the weapon comes last. Seconds. */
const LEAD = { root: .035, hips: .035, kL: .03, kR: .03, spine: .026, look: .03, chest: .016, aL: .012, aR: .012, fL: .006, fR: .006 };
const angles = (i) => { const [x, y, z, w] = Z.subarray(i, i + 4); return [Math.atan2(2 * (x * w - y * z), 1 - 2 * (x * x + z * z)) * deg, Math.atan2(2 * (y * w - x * z), 1 - 2 * (y * y + z * z)) * deg, Math.asin(clamp(2 * (x * y + z * w), -1, 1)) * deg]; };
const near = (v, was) => { if (!was) return v; const c = [v, [v[0] + 180, v[1] + 180, 180 - v[2]]].map((q) => q.map((a, i) => a - 360 * Math.round((a - was[i]) / 360))), far = (q) => Math.hypot(...q.map((a, i) => a - was[i])); return far(c[0]) <= far(c[1]) ? c[0] : c[1]; };
/** Through the keys without stopping at each: a pose on the way is passed, only where it turns round does it rest. A key with an ease of its own is come to by that. */
const flow = (T, t) => {
  let j = 0; while (j < T.length - 1 && t >= T[j + 1][0]) j++; const a = T[j], b = T[j + 1]; if (!b || t <= a[0]) return a[1]; const h = b[0] - a[0], u = (t - a[0]) / h; if (b[2]) { const e = EASE[b[2]](u); return a[1].map((v, i) => v + (b[1][i] - v) * e); }
  const slope = (k, i) => { const p = T[k - 1], q = T[k], r = T[k + 1]; if (!p || !r || q[2] || r[2]) return 0; const d0 = (q[1][i] - p[1][i]) / (q[0] - p[0]), d1 = (r[1][i] - q[1][i]) / (r[0] - q[0]); return d0 * d1 <= 0 ? 0 : 2 * d0 * d1 / (d0 + d1); };
  const u2 = u * u, u3 = u2 * u; return a[1].map((v, i) => v * (2 * u3 - 3 * u2 + 1) + b[1][i] * (3 * u2 - 2 * u3) + slope(j, i) * h * (u3 - 2 * u2 + u) + slope(j + 1, i) * h * (u3 - u2));
};
/** One moment told by the floor -> channels. was: the moment before, so that angles go the short way. */
const hang = (P, plus, was) => {
  qEuler(Z, 4, ...P.hips); qEuler(Z, 8, ...P.spine); qMul(Z, 12, Z, 4, Z, 8); qEuler(Z, 4, ...P.chest); qMul(Z, 0, Z, 12, Z, 4); const o = {}, less = (c, v) => v.map((a, i) => a - (plus[c]?.[i] || 0)); for (const c of TRUNK) o[c] = less(c, P[c]);
  for (const c of ARM) if (P[c]) { const g = c[1] === 'L' ? 1 : -1, l = Math.hypot(...P[c]) || 1; for (let k = 0; k < 3; k++) Z[4 + k] = -Z[k]; Z[7] = Z[3]; qRot(Z, 8, Z, 4, P[c][0] * g / l, P[c][1] / l, P[c][2] / l); o[c] = [Z[8] * g, Z[9], Z[10]]; }
  if (P.sh) { qEuler(Z, 4, P.sh[1], P.sh[0], P.sh[2]); qInvMul(Z, 8, Z, 0, Z, 4); const a = near(angles(8), was?.sh && [was.sh[1], was.sh[0], was.sh[2]]); o.sh = [a[1], a[0], a[2]]; }
  if (P.look) { qEuler(Z, 4, ...P.look); qInvMul(Z, 8, Z, 0, Z, 4); const a = 2 * Math.acos(Math.min(1, Math.abs(Z[11]))) * deg; qPart(Z, 12, Z, 8, a > 78 ? 78 / a : 1); qPart(Z, 16, Z, 12, .4); qInvMul(Z, 20, Z, 16, Z, 12); o.neck = less('neck', angles(16)); o.head = less('head', angles(20)); }
  return o;
};
/** The stance, told by the floor -> what heroes.js wants. body: hips, back, neck and feet stand as S says too (moves.keep lays them over the recording he breathes in); otherwise only arms and shield do, and S names what the recording has. */
export const stand = (S, body) => { const o = hang(S, {}); return Object.fromEntries([...['hips', 'spine', 'chest', 'neck', 'head', 'root', 'kL', 'kR'].map((c) => [c, body ? o[c] || S[c] || O3 : O3]), ...[...ARM, 'sh'].filter((c) => o[c]).map((c) => [c, o[c].map(D)])]); };
/** For a recorded body (a death): arms and weapon told by the floor, at: how the rib cage lies in that moment [pitch, yaw, roll]. */
export const on = (at, P) => { const o = hang({ hips: at, spine: O3, chest: O3, ...P }, {}); for (const c of TRUNK) delete o[c]; return o; };
/** S: how he stands, plus: what `moves.add` lays on top of it, body: as in stand(). Gives (dur, ev, keys, o) => clip, which sets out from wherever he is and is home by dur (not with o.hold). A channel left out of a key goes straight on to the next key that
 *  has it (still: 1 in a key: what it does not name rests as it was); root, kL, kR that are never named stay where they are. o.legs: [recording, [[second of the clip, second of the recording]...]]: feet and height of the hips are that recording's, all above them is written. o.lead: how much of LEAD, 1 if not said.
 *  The poses are worked out when somebody plays the clip for the first time, not when the game loads. */
export const plain = (S, plus = {}, body) => { if (body) plus = { ...S, ...hang(S, {}) }; const feet = (P) => { if (body) for (const c of ['root', 'kL', 'kR']) if (P[c]) P[c] = P[c].map((v, i) => v - (S[c]?.[i] || 0)); return P; }; return (dur, ev, keys, { legs, lead = 1, ...o } = {}) => {
  const more = { out: .14, fade: clamp(keys[0][0] * .95, .05, .16), ...o }; return late(legs ? { ...act(legs[0], legs[1], ev), dur, ...more } : clip(dur, ev, null, more), () => {
  const T = {}; for (const [t, { still, ...v }, e] of keys) { if (still) for (const c in T) v[c] ||= T[c][T[c].length - 1][1]; for (const c in v) (T[c] ||= []).push([t, v[c], e]); } const all = [...TRUNK, ...ARM.filter((c) => S[c]), 'look', ...(S.sh ? ['sh'] : [])];
  for (const c of all) T[c] ||= [[keys[0][0], S[c]]]; if (!o.hold) for (const c in T) if (T[c][T[c].length - 1][0] < dur - .001) T[c].push([dur, S[c] || O3]);
  const n = Math.ceil(dur * 30), K = [], tr = {}; let was; for (let i = 0; i <= n; i++) { const t = i / n * dur, P = {}; for (const c in T) P[c] = flow(T[c], t + (LEAD[c] || 0) * lead); was = { ...feet(P), ...hang(P, plus, was) }; for (const c in was) if (c !== 'look') (tr[c] ||= []).push([t, was[c]]); }
  for (const c in tr) { const L = tr[c], fine = /^[afh][LR]$/.test(c) ? .012 : /^(root|k[LR])$/.test(c) ? .003 : .5; let a = 0; const keep = [0]; for (let b = 2; b < L.length; b++) for (let m = a + 1; m < b; m++) { const u = (m - a) / (b - a); if (L[m][1].some((v, i) => Math.abs(v - (L[a][1][i] + (L[b][1][i] - L[a][1][i]) * u)) > fine)) { keep.push(a = b - 1); break; } } keep.push(L.length - 1); for (const i of keep) (K[i] ||= [D(L[i][0]), {}, 'l'])[1][c] = L[i][1].map(D); }          // only the moments that matter are kept
  return K.filter(Boolean); });
}; };
