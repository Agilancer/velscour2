import { qEuler, qMul, qRot, EASE } from '../../core/math.js';
import { O3, D, home, clip, late } from './kit.js';

/** How the deeds of monk and ninja are written. An arm, a hand and what it holds point the way the eye sees it: [away from him on that side, up, ahead], whatever his trunk does below them, and they go from one place to the next round the shoulder, never through it. The strike climbs: feet and hips are there `lag` seconds before the hand, the trunk between them. A foot that changes its place is lifted for it. The eyes stay on the foe unless a pose says where the head goes. */
const PART = { root: 1, kL: 1, kR: 1, hips: 1, spine: .8, chest: .6, neck: .4, head: .3, aL: .35, aR: .35, fL: .15, fR: .15 }, TR = ['hips', 'spine', 'chest'], LIMB = /^[afh][LR]$/, w = new Float64Array(16), cap = (x, m) => Math.max(-m, Math.min(m, x)), unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };
/** From one direction to another on the shortest way round; if they are nearly opposite, by the outside and the front. */
const wide = (a, b) => { a = unit(a); b = unit(b); return Math.acos(cap(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], 1)); }, round = (a, b, k) => {
  a = unit(a); b = unit(b); const th = wide(a, b); if (th < .01) return b;
  if (th > 2.4) { const m = unit([a[0] + b[0] + .5, a[1] + b[1], a[2] + b[2] + .3]), t = wide(a, m), u = wide(m, b), h = t / (t + u); if (t < 2.4 && u < 2.4) return k < h ? round(a, m, k / h) : round(m, b, (k - h) / (1 - h)); }
  const s = Math.sin(th), p = Math.sin((1 - k) * th) / s, q = Math.sin(k * th) / s; return a.map((x, i) => x * p + b[i] * q);
};
/** o.parts: trunk and legs are a recording's (act) and only what is written goes over it; arms are then told from the chest. */
export const deed = (S, lag0) => (dur, ev, keys, o = {}) => late(clip(dur, ev, null, { fade: .09, out: .14, ...o }), () => {
  const H = home(S), at = {}, lanes = {}, put = (c, t, v, e) => (lanes[c] ||= []).push([D(cap(t, dur)), v, e]), T = keys[0][0], out = T > .04 && !o.loop; let was = 0;
  for (const [t, v0, e] of keys) {
    const v = { ...v0 }, lag = Math.min(o.lag ?? lag0, (t - was) * .45); for (const c of TR) at[c] = v[c] || at[c] || O3;
    if (!o.parts && !v.head && TR.some((c) => v[c])) { const [p, y, r] = [0, 1, 2].map((k) => TR.reduce((n, c) => n + at[c][k], 0)); v.neck = [D(-p * .25), D(cap(-y * .32, 34)), D(-r * .25)]; v.head = [D(cap(-p * .5, 34)), D(cap(-y * .55, 58)), D(-r * .5)]; }
    TR.forEach((c, i) => { qEuler(w, 4, ...at[c].map((x, k) => x + (S[c]?.[k] || 0))); if (i) qMul(w, 8, w, 0, w, 4); for (let k = 0; k < 4; k++) w[k] = w[(i ? 8 : 4) + k]; }); for (let k = 0; k < 3; k++) w[k] *= -1;      // from the eye's space into the chest's
    for (const c in v) {
      let x = v[c]; if (!o.parts && LIMB.test(c)) { const g = c[1] === 'L' ? 1 : -1; qRot(w, 12, w, 0, x[0] * g, x[1], x[2]); x = [D(w[12] * g), D(w[13]), D(w[14])]; }
      if (!lanes[c] && out) put(c, was, H[c], 'l'); put(c, Math.max(.01, t - lag * (PART[c] || 0)), x, e || (t === T && out ? 'l' : 's'));                                                                                        // until it is told something a part stands as it stands
    }
    was = t;
  }
  for (const c in lanes) {
    const L = lanes[c]; if (!o.hold) put(c, dur - Math.min(o.lag ?? lag0, (dur - was) * .45) * (PART[c] || 0), H[c], 's');
    for (let i = L.length - 1; i > 0; i--) {
      const [t0, a] = L[i - 1], [t1, b, e] = L[i], n = LIMB.test(c) ? Math.min(Math.ceil(wide(a, b) / .5), Math.floor((t1 - t0) / .014)) : 1, d = Math.hypot(b[0] - a[0], b[2] - a[2]);
      if (n > 1) { L[i][2] = 'l'; L.splice(i, 0, ...Array.from({ length: n - 1 }, (_, j) => [D(t0 + (t1 - t0) * (j + 1) / n), round(a, b, EASE[e]((j + 1) / n)).map(D), 'l'])); }
      if ((c === 'kL' || c === 'kR') && !o.slide && d > .09 && a[1] < .03 && b[1] < .03 && t1 - t0 > .03) { L[i][2] = 'l'; L.splice(i, 0, [D((t0 + t1) / 2), [D((a[0] + b[0]) / 2), D(.03 + d * .16), D((a[2] + b[2]) / 2)], 'l']); }
    }
  }
  return Object.entries(lanes).flatMap(([c, L]) => L.map(([t, v, e]) => [t, { [c]: v }, e])).sort((a, b) => a[0] - b[0]);
});
