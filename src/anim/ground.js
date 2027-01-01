// The very last word: what has to lie on the floor is laid there after everything else, the rig's own easing of wrists and its slowing of quick limbs included. What was set earlier (the rig's `holds`) was bent up again by those two:
// a palm that should lie flat stood upright on its wrist (the critics, round 55: Miller's Hand, Root Crawler). In the creature's own frame: metres, looking along +z, the floor at 0.
import { qMul, qEuler, qInvMul, qRot, qArc, sstep } from '../core/math.js';
const Q = new Float64Array(28), unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
/** fn(r, dt) is called once a picture, after everything that turns a bone and before the bones are shown. */
export const end = (r, fn) => { if (r.ends) return; r.ends = true; const was = r.loosed; r.loosed = function (dt) { was.call(r, dt); fn(r, dt); }; };
/** Where a bone is now. */
export const at = (r, n) => { const i = r.id[n] * 3; return [r.wp[i], r.wp[i + 1], r.wp[i + 2]]; };
const put = (r, b, o, w) => { const q = b * 4; let d = 0, l = 0; for (let c = 0; c < 4; c++) d += r.wq[q + c] * Q[o + c]; const s = d < 0 ? -w : w; for (let c = 0; c < 4; c++) { const v = r.wq[q + c] * (1 - w) + Q[o + c] * s; r.wq[q + c] = v; l += v * v; } l = Math.sqrt(l) || 1; for (let c = 0; c < 4; c++) r.wq[q + c] /= l; qInvMul(r.lq, q, r.wq, r.par[b] * 4, r.wq, q); r.follow(b); };
/** Bone b turned until e, a way seen from that bone as it was modelled, looks along v. w: how much of it. */
export const aim = (r, b, e, v, w = 1) => { if (b === undefined || !(w > .004)) return; qRot(Q, 20, r.wq, b * 4, ...unit(e)); qArc(Q, 0, Q[20], Q[21], Q[22], ...unit(v)); qMul(Q, 4, Q, 0, r.wq, b * 4); put(r, b, 4, w); };
/** Bone b with e along v and its side n up, as near as the two allow. */
export const lay = (r, b, e, n, v, up, w = 1) => { if (b === undefined || !(w > .004)) return; r.frameQ(Q, 0, ...e, ...n); r.frameQ(Q, 4, ...v, ...up); Q[8] = -Q[0]; Q[9] = -Q[1]; Q[10] = -Q[2]; Q[11] = Q[3]; qMul(Q, 12, Q, 4, Q, 8); put(r, b, 12, w); };
/** Bone b as the world says, in degrees, whatever it hangs on: for feet. */
export const level = (r, b, x, y, z, w = 1) => { if (b === undefined || !(w > .004)) return; qEuler(Q, 12, x, y, z); put(r, b, 12, w); };
/** The bone it hangs on sees it there, as modelled. */
export const off = (r, b) => [r.rp[b * 3], r.rp[b * 3 + 1], r.rp[b * 3 + 2]];
/** An arm or a leg of two lengths (bones a, b, its end c) until c is at p; pole: which way elbow or knee look; ref: which way they looked as modelled (a knee ahead, an elbow back), and then the roll of both bones comes from there too: taken from the pose it turned over by half a circle whenever the pose did. What is out of reach is reached for. */
export const limb = (r, [a, b, c], p, pole, w = 1, ref) => {
  if (!(w > .004)) return; const A = [0, 1, 2].map((k) => r.wp[a * 3 + k]), ea = off(r, b), eb = off(r, c), l1 = Math.hypot(...ea), l2 = Math.hypot(...eb), d = p.map((v, k) => v - A[k]), L = Math.hypot(...d) || 1e-4, D = Math.min(L, (l1 + l2) * .995), u = d.map((v) => v / L), x = Math.max(-l1, Math.min(l1, (l1 * l1 - l2 * l2 + D * D) / (2 * D))), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), t = pole[0] * u[0] + pole[1] * u[1] + pole[2] * u[2], n = unit(pole.map((v, k) => v - u[k] * t));
  const E = u.map((v, k) => v * x + n[k] * h), F = u.map((v, k) => v * D - E[k]); if (ref) { lay(r, a, ea, ref, E, n, w); lay(r, b, eb, ref, F, n, w); } else { aim(r, a, ea, E, w); aim(r, b, eb, F, w); }
};
/** Between keys [[second, value]...], evenly in and out. */
export const ramp = (K, t) => { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1]; return b ? a[1] + (b[1] - a[1]) * sstep(a[0], b[0], t) : a[1]; };
/** The clip that leads, if its name is n: [its second, how much of the body it has]. */
export const clip = (r, n) => { for (let i = r.layers.length - 1; i >= 0; i--) { const L = r.layers[i]; if (n.test(L.name || '')) { const w = L.w * (L.out !== null ? Math.max(0, Math.min(1, L.out / (L.ow ?? L.out ?? 1))) : 1); return w > .004 ? [L.t, w, L] : null; } } return null; };
