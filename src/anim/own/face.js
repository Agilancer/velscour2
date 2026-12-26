// How the wizard, the necromancer and the vampire write their deeds: seen from the foe, not from their own bent backs.
import { O3, D, ARMS, home, clip, late } from './kit.js';
import { EASE, qEuler, qMul, qRot } from '../../core/math.js';

/** Writes a deed the way the foe sees it: every arm as [outwards, upwards, towards the foe], whatever the hips, the back and the shoulders do beneath it; and the eyes stay on the foe (eye: [down, to his left, tipped] in degrees looks elsewhere) unless the key itself says what neck and head do. S: the stance it sets out from and comes home to. */
export const facing = (S) => {
  const TRUNK = ['hips', 'spine', 'chest'], A = ARMS, LOOK = [0, 1, 2].map((i) => (i ? 0 : ['hips', 'spine', 'chest', 'neck', 'head'].reduce((s, c) => s + (S[c]?.[0] || 0), 0))), q = new Float64Array(24), cl = (v, m) => Math.max(-m, Math.min(m, v));
  return (dur, ev, keys, o = {}) => {
    const at = (c, t) => { let a, b; for (const [u, v, e = 's'] of keys) if (v[c]) { if (u <= t + 1e-6) a = [u, v[c]]; else if (!b) b = [u, v[c], e]; } if (!b && !o.hold) b = [dur, O3, 's']; if (!a) return b ? b[1] : O3; if (!b) return a[1]; const k = EASE[b[2]](Math.min(1, (t - a[0]) / (b[0] - a[0]))); return a[1].map((v, i) => v + (b[1][i] - v) * k); };
    const rows = () => keys.map(([t, V, e]) => {
      const { eye, ...v } = V, T = TRUNK.map((c) => at(c, t).map((x, i) => x + (S[c]?.[i] || 0))); T.forEach((x, i) => qEuler(q, 4 * (i + 1), ...x)); qMul(q, 16, q, 4, q, 8); qMul(q, 0, q, 16, q, 12); for (let i = 0; i < 3; i++) q[i] = -q[i];
      for (const k in v) for (const [c, sg] of { arms: [['aL', 1], ['aR', -1]], fores: [['fL', 1], ['fR', -1]], hands: [['hL', 1], ['hR', -1]] }[k] || (A.includes(k) ? [[k, k[1] === 'L' ? 1 : -1]] : [])) { const w = v[k]; if (c !== k && v[c]) continue; qRot(q, 20, q, 0, w[0] * sg, w[1], w[2]); v[c] = [D(q[20] * sg), D(q[21]), D(q[22])]; if (c !== k && sg < 0) delete v[k]; }
      if (!v.neck && !v.head && (eye || TRUNK.some((c) => v[c]))) { const n = [], h = []; for (let i = 0; i < 3; i++) { const w = (eye ? eye[i] || 0 : LOOK[i]) - T.reduce((s, x) => s + x[i], 0) - (S.neck?.[i] || 0) - (S.head?.[i] || 0); n.push(Math.round(cl(w * .42, 34))); h.push(Math.round(cl(w * .58, 46))); } v.neck = n; v.head = h; } return [t, v, e];
    });
    return late(clip(dur, ev, null, { fade: .1, out: .14, ...o }), () => (o.hold ? rows() : [...rows(), [dur, home(S)]]));
  };
};
