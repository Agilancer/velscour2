// What a human body can do, in one place: rig.js holds every hero with `moves: { human: {} }` to it, tools/tests/human.mjs measures against it. Angles in degrees, directions seen from the breast: [outwards from the middle, up, forwards].
// The numbers are a trained fighter's under load, not a gymnast's at rest (sources and reasons: .claude/agents/human-physiologist.md).
const D = 180 / Math.PI, mix = (a, b, t) => a + (b - a) * (t < 0 ? 0 : t > 1 ? 1 : t), asin = (x) => Math.asin(x < -1 ? -1 : x > 1 ? 1 : x) * D, acos = (x) => Math.acos(x < -1 ? -1 : x > 1 ? 1 : x) * D;
const lad = (x, k) => { for (let i = 1; i < k.length; i++) if (x <= k[i][0]) return mix(k[i - 1][1], k[i][1], (x - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return k[k.length - 1][1]; };
const BEHIND = [[0, 50], [55, 45], [90, 32], [130, 20], [180, 14]], ACROSS = [[0, 12], [35, 34], [90, 48], [130, 34], [180, 14]];
export const LIFT = 168, BACK = { turn: 48, bow: 72, arch: 28, side: 34 }, NECK = { turn: 76, down: 48, up: 52, side: 42 }, ELBOW = 146, FOREARM = 100, KNEE = 152, HIP = { up: 124, back: 34, out: 52, in: 32 };
/** The upper arm points along u, the forearm along w (unit vectors). lift: 0 hangs, 90 level, 180 upright; behind the line of the shoulders; across the middle of the breast; bend of the elbow; roll of the upper arm about itself: 0 when the bent forearm of a hanging arm looks ahead, + inwards, - outwards; null when the arm is too straight or too upright to tell. */
export function arm(u, w) {
  const lift = acos(-u[1]), c = u[0] * w[0] + u[1] * w[1] + u[2] * w[2], bend = acos(c); let roll = null, lo = 0, hi = 0;
  if (bend > 25 && lift < 150) {
    // the shortest way from hanging to u carries the forearm's zero (straight ahead) and its inward side along
    const l = Math.hypot(u[0], u[2]), sn = l < 1e-4 ? 0 : 1 / l, ax = -u[2] * sn, az = u[0] * sn, an = l < 1e-4 ? 0 : acos(-u[1]) / D, C = Math.cos(an), S = Math.sin(an), rot = (x, y, z) => { const d = (ax * x + az * z) * (1 - C); return [x * C + (0 * z - az * y) * S + ax * d, y * C + (az * x - ax * z) * S, z * C + (ax * y - 0 * x) * S + az * d]; };
    const z = rot(0, 0, 1), x = rot(-1, 0, 0), n = [w[0] - u[0] * c, w[1] - u[1] * c, w[2] - u[2] * c]; roll = Math.atan2(n[0] * x[0] + n[1] * x[1] + n[2] * x[2], n[0] * z[0] + n[1] * z[1] + n[2] * z[2]) * D;
    const fr = Math.max(0, Math.min(1, Math.atan2(Math.max(0, u[2]), Math.max(.001, u[0])) * D / 90)), up = Math.min(1, lift / 90); lo = mix(-62, mix(-98, -48, fr), up); hi = mix(104, mix(82, 122, fr), up);
  }
  return { lift, behind: asin(-u[2]), across: asin(-u[0]), bend, roll, lo, hi, most: { behind: lad(lift, BEHIND), across: lad(lift, ACROSS) } };
}
/** How far that arm is out of what a shoulder can do, in degrees: [behind, across, lift, roll], each 0 when it is in order; roll with its sign. */
export function over(u, w) { const a = arm(u, w), r = a.roll; return [Math.max(0, a.behind - a.most.behind), Math.max(0, a.across - a.most.across), Math.max(0, a.lift - LIFT), r === null ? 0 : r > a.hi ? r - a.hi : r < a.lo ? r - a.lo : 0, a]; }
/** A turn q (x y z w) as a back or a neck makes it: turned about its own length (+ to his left), bent forwards (+), to his left (+). Swing and twist, so that a deep bow is no turn. */
export function spine(x, y, z, w) {
  const l = Math.hypot(y, w); let t = l < 1e-6 ? 0 : 2 * Math.atan2(y, w); if (t > Math.PI) t -= 2 * Math.PI; if (t < -Math.PI) t += 2 * Math.PI;
  const a = l < 1e-6 ? 0 : y / l, b = l < 1e-6 ? 1 : w / l, X = x * b + z * a, Z = z * b - x * a, W = w * b + y * a, ny = 1 - 2 * (X * X + Z * Z), nx = -2 * Z * W, nz = 2 * X * W, g = acos(ny), h = Math.hypot(nx, nz) || 1; return [t * D, g * nz / h, g * nx / h];          // the swing alone, q times the turn back: where it takes "up"
}
