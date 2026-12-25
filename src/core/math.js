// Small maths used everywhere: seeded random, value noise, easing, and flat-array quaternions for the animation rig.
export const TAU = Math.PI * 2, DEG = Math.PI / 180;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const sstep = (a, b, x) => smooth((x - a) / (b - a));
export const damp = (a, b, k, dt) => b + (a - b) * Math.exp(-k * dt);
export const wrap = (a) => { a = (a + Math.PI) % TAU; return a < 0 ? a + Math.PI : a - Math.PI; };
export const dampAngle = (a, b, k, dt) => a + wrap(b - a) * (1 - Math.exp(-k * dt));
export const hypot2 = (x, z) => Math.sqrt(x * x + z * z);

/** Seeded random numbers. r() in [0,1); r.range(a,b); r.int(a,b) inclusive; r.pick(list); r.chance(p); r.sign(). */
export function rng(seed) {
  let s = (seed >>> 0) || 1;
  const r = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  r.range = (a, b) => a + (b - a) * r(); r.int = (a, b) => a + Math.floor(r() * (b - a + 1)); r.pick = (l) => l[Math.floor(r() * l.length)]; r.chance = (p) => r() < p; r.sign = () => (r() < .5 ? -1 : 1);
  r.shuffle = (l) => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  r.weighted = (l, w) => { let t = 0; for (const x of l) t += w(x); t *= r(); for (const x of l) { t -= w(x); if (t <= 0) return x; } return l[l.length - 1]; };
  return r;
}
export const R = rng((Math.random() * 1e9) | 0);          // for looks only: nothing that must repeat uses it

const h1 = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
/** Smooth 1D noise in [-1, 1]: twitches, sway, flicker. */
export const wob = (x) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(h1(i), h1(i + 1), u) * 2 - 1; };
export const hash2 = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export const noise2 = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(x - i), v = smooth(y - j); return lerp(lerp(hash2(i, j), hash2(i + 1, j), u), lerp(hash2(i, j + 1), hash2(i + 1, j + 1), u), v) * 2 - 1; };

/** Easing into a key: s smooth, i accelerate, o settle, l straight, b overshoot, e hard snap. */
export const EASE = {
  s: smooth, l: (t) => t, i: (t) => t * t * t, o: (t) => 1 - (1 - t) ** 3, e: (t) => 1 - (1 - t) ** 5, h: () => 0,
  b: (t) => { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; },
};

// ---- quaternions in flat arrays: (o)ut array at index (i), inputs likewise
export function qSet(o, i, x, y, z, w) { o[i] = x; o[i + 1] = y; o[i + 2] = z; o[i + 3] = w; }
export function qMul(o, i, a, j, b, k) {
  const ax = a[j], ay = a[j + 1], az = a[j + 2], aw = a[j + 3], bx = b[k], by = b[k + 1], bz = b[k + 2], bw = b[k + 3];
  o[i] = ax * bw + aw * bx + ay * bz - az * by; o[i + 1] = ay * bw + aw * by + az * bx - ax * bz; o[i + 2] = az * bw + aw * bz + ax * by - ay * bx; o[i + 3] = aw * bw - ax * bx - ay * by - az * bz;
}
/** o = inverse(a) * b */
export function qInvMul(o, i, a, j, b, k) {
  const ax = -a[j], ay = -a[j + 1], az = -a[j + 2], aw = a[j + 3], bx = b[k], by = b[k + 1], bz = b[k + 2], bw = b[k + 3];
  o[i] = ax * bw + aw * bx + ay * bz - az * by; o[i + 1] = ay * bw + aw * by + az * bx - ax * bz; o[i + 2] = az * bw + aw * bz + ax * by - ay * bx; o[i + 3] = aw * bw - ax * bx - ay * by - az * bz;
}
/** Euler degrees: pitch x, then roll z, then yaw y (yaw outermost). */
export function qEuler(o, i, x, y, z) {
  const a = x * DEG * .5, b = y * DEG * .5, c = z * DEG * .5, sx = Math.sin(a), cx = Math.cos(a), sy = Math.sin(b), cy = Math.cos(b), sz = Math.sin(c), cz = Math.cos(c);
  // qy * qz * qx
  const x1 = cz * sx, y1 = sz * sx, z1 = sz * cx, w1 = cz * cx;
  o[i] = cy * x1 + sy * z1; o[i + 1] = cy * y1 + sy * w1; o[i + 2] = cy * z1 - sy * x1; o[i + 3] = cy * w1 - sy * y1;
}
/** Shortest rotation taking unit vector a to unit vector b. */
export function qArc(o, i, ax, ay, az, bx, by, bz) {
  let w = 1 + ax * bx + ay * by + az * bz, x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx;
  if (w < 1e-4) { if (Math.abs(ax) > Math.abs(az)) { x = -ay; y = ax; z = 0; } else { x = 0; y = -az; z = ay; } w = 0; }
  const l = 1 / Math.sqrt(x * x + y * y + z * z + w * w); o[i] = x * l; o[i + 1] = y * l; o[i + 2] = z * l; o[i + 3] = w * l;
}
/** Partial rotation: slerp from identity. */
export function qPart(o, i, a, j, t) {
  const s = a[j + 3] < 0 ? -1 : 1, x = a[j] * s * t, y = a[j + 1] * s * t, z = a[j + 2] * s * t, w = 1 - t + a[j + 3] * s * t, l = 1 / Math.sqrt(x * x + y * y + z * z + w * w); o[i] = x * l; o[i + 1] = y * l; o[i + 2] = z * l; o[i + 3] = w * l;
}
export function qRot(o, i, q, j, x, y, z) {
  const qx = q[j], qy = q[j + 1], qz = q[j + 2], qw = q[j + 3], tx = 2 * (qy * z - qz * y), ty = 2 * (qz * x - qx * z), tz = 2 * (qx * y - qy * x);
  o[i] = x + qw * tx + qy * tz - qz * ty; o[i + 1] = y + qw * ty + qz * tx - qx * tz; o[i + 2] = z + qw * tz + qx * ty - qy * tx;
}
/** Rotation from an orthonormal frame given as columns (x, y, z axes). */
export function qBasis(o, i, xx, xy, xz, yx, yy, yz, zx, zy, zz) {
  const t = xx + yy + zz; let s, x, y, z, w;
  if (t > 0) { s = .5 / Math.sqrt(t + 1); w = .25 / s; x = (yz - zy) * s; y = (zx - xz) * s; z = (xy - yx) * s; } else if (xx > yy && xx > zz) { s = 2 * Math.sqrt(1 + xx - yy - zz); w = (yz - zy) / s; x = .25 * s; y = (yx + xy) / s; z = (zx + xz) / s; } else if (yy > zz) { s = 2 * Math.sqrt(1 + yy - xx - zz); w = (zx - xz) / s; x = (yx + xy) / s; y = .25 * s; z = (zy + yz) / s; } else { s = 2 * Math.sqrt(1 + zz - xx - yy); w = (xy - yx) / s; x = (zx + xz) / s; y = (zy + yz) / s; z = .25 * s; }
  o[i] = x; o[i + 1] = y; o[i + 2] = z; o[i + 3] = w;
}
