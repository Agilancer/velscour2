// What is done to a body of the garrison after the rig has put it together: a boot turned up under somebody who kicks or lies on his back, and whatever grows on the dead or hangs from them laid down beside them.
import { qMul, qInvMul, qRot, qArc, clamp, DEG } from '../../core/math.js';
import { end, limb, aim, lay, off, ramp, clip } from '../../anim/ground.js';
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
/** What he holds goes where it is told, in the room and not from a chest that turns under it: a long shaft told from the chest swept 75 degrees past the foe at the very hit. ways: { clip: [[second, how much, [fist: to his left, up, ahead, metres of a man of 1.8 m], [way of the point, or 'bow': to where the other hand holds it]], ...] }. The elbow looks along look; 'grown': it runs in his forearm, and that is what is turned. A fist of 0: the arm stays where the clip has it, only the hand turns. The second hand goes with the shaft (`second` in the clip). also(r): what is done after that, in the same breath. */
export const drill = (r, ways, look = [-.75, -.55, -.35], also) => end(r, () => { steer(r, ways, look); also?.(r); });
const steer = (r, ways, look) => {
  const grown = look === 'grown', pole = grown ? [-.75, -.55, -.35] : look;
  const D = clip(r, new RegExp('^(' + Object.keys(ways).join('|') + ')$')), W = r.steel || r.def.weapon?.R && { u: r.def.weapon.R, at: [0, 0, 0] }, h = r.id.handR; if (!D || !W || h === undefined) return; const K = ways[D[2].name], bow = r.id.handL * 3, line = K.some((k) => k[3] === 'bow') && unit([0, 1, 2].map((c) => r.wp[bow + c] - ramp(K.map((k) => [k[0], k[2][c]]), D[0]) * r.sz)), at = (i, c) => ramp(K.map((k) => [k[0], (k[i] === 'bow' ? line : k[i])[c]]), D[0]), w = ramp(K.map((k) => [k[0], k[1]]), D[0]) * D[1]; if (!(w > .004)) return;
  const way = [0, 1, 2].map((c) => at(3, c)), fist = [0, 1, 2].map((c) => (K[0][2] ? at(2, c) : 0) * r.sz), two = r.two, l = r.id.handL; const hold = two && two.w > .02 && l !== undefined;
  if (grown) { aim(r, r.id.foreR, off(r, h), way, w); aim(r, h, W.u, way, w); }
  else if (K[0][2]) for (let n = 0; n < 2; n++) { aim(r, h, W.u, way, w); const o = ax(r, h, W.at); limb(r, [r.id.armR, r.id.foreR, h], fist.map((v, c) => v - o[c]), pole, w); } if (!grown) aim(r, h, W.u, way, w);
  if (!hold) return; const u = ax(r, h, W.u), o = ax(r, h, W.at), t = (two.along ?? r.def.grip.at) * r.sz, P = [0, 1, 2].map((c) => r.wp[h * 3 + c] + o[c] + u[c] * t), k = two.w * w;
  // the fist is closed round it: the shaft runs along the knuckles (thumb towards the point), a little before the palm, and the hand lies in line with its forearm
  const R = r.left ||= (() => { const at3 = (b) => [r.rw[b * 3], r.rw[b * 3 + 1], r.rw[b * 3 + 2]], f = at3(r.id.foreL), g = at3(l), d = unit(g.map((v, c) => v - f[c])), y = unit([0, 1, 0].map((v, c) => v - d[1] * d[c])), q = [y[1] * d[2] - y[2] * d[1], y[2] * d[0] - y[0] * d[2], y[0] * d[1] - y[1] * d[0]], z = q[2] < 0 ? q.map((v) => -v) : q; return { d, z, grip: d.map((v, c) => (v * .088 - y[c] * .030) * r.sz) }; })();
  for (let n = 0; n < 3; n++) { const f = r.id.foreL * 3, along = unit([0, 1, 2].map((c) => r.wp[l * 3 + c] - r.wp[f + c])); lay(r, l, R.z, R.d, u, along, k); const g = ax(r, l, R.grip); limb(r, [r.id.armL, r.id.foreL, l], P.map((v, c) => v - g[c]), [-pole[0], pole[1], pole[2]], k); }
  const f = r.id.foreL * 3; lay(r, l, R.z, R.d, u, unit([0, 1, 2].map((c) => r.wp[l * 3 + c] - r.wp[f + c])), k);
};
const unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
