// What a told blow covers, as plain numbers, without a picture: so that a script can ask whether there is a dry spot left, and a test can ask it ten thousand times (tools/tests/ground.mjs).
//   { k: 'wedge', x, z, yaw, r }   84 degrees wide · { k: 'lane', x, z, yaw, w, l } from the middle, w to either side (half of it), l to either end · { k: 'round', x, z, r } · { k: 'band', x, z, hole, r }
const hyp = Math.hypot, turned = (a) => Math.atan2(Math.sin(a), Math.cos(a));
/** How wide a wedge is, to either side of its middle. */
export const HALF = 42 * Math.PI / 180;
/** Whether somebody at x, z is struck. more: so many metres of doubt round him. */
export function covers(S, x, z, more = .8) {
  const dx = x - S.x, dz = z - S.z, d = hyp(dx, dz); if (S.k === 'round') return d < S.r + more; if (S.k === 'band') return d < S.r + more && d > S.hole - more;
  if (S.k === 'lane') { const s = Math.sin(S.yaw), c = Math.cos(S.yaw); return Math.abs(dx * s + dz * c) < S.l + more && Math.abs(dx * c - dz * s) < S.w / 2 + more; }
  return d < S.r + more && (d < more * 2 || Math.abs(turned(Math.atan2(dx, dz) - S.yaw)) < HALF + Math.asin(Math.min(1, more / d)));
}
/** The nearest spot to h that `S` leaves dry, in the field F ({ x, z, half }), outside the lord himself; null: none within `far`. */
export function dry(S, h, F, P, far = 9, body = 3.4) {
  const free = (x, z) => Math.abs(x - F.x) < F.half - 1 && Math.abs(z - F.z) < F.half - 1 && hyp(x - P.x, z - P.z) > body && !S.some((s) => covers(s, x, z)); if (free(h.x, h.z)) return { x: h.x, z: h.z, d: 0 };
  for (let d = .5; d <= far; d += .5) for (let i = 0, n = Math.ceil(6 * d) + 6; i < n; i++) { const a = i / n * Math.PI * 2, x = h.x + Math.sin(a) * d, z = h.z + Math.cos(a) * d; if (free(x, z)) return { x, z, d }; } return null;
}
/** What each of her four things would cover, for a hero at h. */
export function shapeOf(k, P, h, F, off = 0) {
  const y = Math.atan2(h.x - P.x, h.z - P.z) + off, q = F.half - 2.5, in_ = (v, c) => Math.min(c + q, Math.max(c - q, v)), d = hyp(h.x - P.x, h.z - P.z);
  if (k === 'fan') return { k: 'wedge', x: P.x, z: P.z, yaw: y, r: 9.5 }; if (k === 'letter') return { k: 'lane', x: P.x + Math.sin(y) * 9, z: P.z + Math.cos(y) * 9, yaw: y, w: 2.6, l: 7 };
  if (k === 'tea') return { k: 'round', x: in_(P.x + Math.sin(y) * d, F.x), z: in_(P.z + Math.cos(y) * d, F.z), r: 3 }; return { k: 'band', x: P.x, z: P.z, hole: 4.8, r: 10.5 };
}
/** The second of two that are both meant: it never covers the ground on which one was safe from the first. If her thing cannot be laid so, it is turned aside until it can; what goes round her on all sides cannot be turned, so then it is another one. */
export function second(first, k, P, h, F, others = []) {
  const s = dry([first], h, F, P); if (!s || s.d > 6) return null; for (const n of [k, ...others]) for (const off of [0, .5, -.5, .8, -.8, 1.1, -1.1, 1.5, -1.5, 2, -2]) { const S = shapeOf(n, P, h, F, off); if (!covers(S, s.x, s.z, 1)) return { k: n, S, safe: s }; } return null;
}
