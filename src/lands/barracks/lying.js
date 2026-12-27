// What is done to a body of the garrison after the rig has put it together: a boot turned up under somebody who kicks or lies on his back, and whatever grows on the dead or hangs from them laid down beside them.
import { qMul, qInvMul, qRot, qArc, clamp, DEG } from '../../core/math.js';
const Q = new Float64Array(16);
/** Bone b goes by the turn in Q, and all that hangs from it with it. */
const turnBy = (r, b) => { const { wq, lq, par } = r, q = b * 4; for (let c = 0; c < 4; c++) Q[4 + c] = wq[q + c]; qMul(wq, q, Q, 0, Q, 4); if (par[b] < 0) for (let c = 0; c < 4; c++) lq[q + c] = wq[q + c]; else qInvMul(lq, q, wq, par[b] * 4, wq, q); r.follow(b); };
/** Which way the direction v of bone b looks in the world. */
export const ax = (r, b, v) => { qRot(Q, 8, r.wq, b * 4, ...v); return [Q[8], Q[9], Q[10]]; };
export const spin = (r, b, v, deg) => { if (Math.abs(deg) < .02) return; const s = Math.sin(deg * DEG / 2); Q[0] = v[0] * s; Q[1] = v[1] * s; Q[2] = v[2] * s; Q[3] = Math.cos(deg * DEG / 2); turnBy(r, b); };
/** Bone b is turned until its direction e looks along v; w: how much of the way. */
export const point = (r, b, e, v, w = 1) => { const a = ax(r, b, e), n = Math.hypot(...a) || 1, l = Math.hypot(...v) || 1, d = a.map((x, c) => x / n * (1 - w) + v[c] / l * w), m = Math.hypot(...d) || 1; qArc(Q, 0, ...a.map((x) => x / n), ...d.map((x) => x / m)); turnBy(r, b); };
/** The toes of the boot s go up by so many degrees. */
export const toes = (r, s, deg) => { const b = r.id['foot' + s]; if (b !== undefined) spin(r, b, ax(r, b, [1, 0, 0]), -deg); };
/** fn(r) once the limbs are where they were sent, before the dead are laid down. */
export const after = (r, fn) => { if (r.fields) return; r.fields = true; (r.holds ||= []).push({ s: 'R', get w() { fn(r); return 0; } }); };
/** fn(r, k) once the dead lie: k, how far they have come down. */
export const laid = (r, fn) => { if (r.laying) return; r.laying = true; const limp = r.limp; r.limp = function (k, dt, g) { limp.call(this, k, dt, g); if (k > 0 || g > 0) fn(this, Math.max(k, g || 0), dt || .016); }; };
/** What grows on bone b along e lies down with him: no steeper than `steep` (1: upright), its end no lower than the ground and no higher than `high` over it. */
export const press = (r, b, e, steep, high, w) => { if (b === undefined || !(w > .01)) return; const v = ax(r, b, e), l = Math.hypot(...v), y0 = r.wp[b * 3 + 1], lo = Math.max(-l * .97, .02 - y0), y = clamp(v[1], lo, Math.max(lo, Math.min(l * steep, high - y0))); let x = v[0], z = v[2], d = Math.hypot(x, z); if (d < .05) { const c = ax(r, r.id.chest, [0, 1, 0]); x = -c[0]; z = -c[2]; d = Math.hypot(x, z) || 1; } if (Math.abs(y - v[1]) < .003) return; const m = Math.sqrt(Math.max(0, l * l - y * y)) / d; point(r, b, e, [x * m, y, z * m], w); };
