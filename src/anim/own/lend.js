// One arm of a recording, set on a man who is in the middle of another one (or of the same one in a mirror): whole as it was recorded, collar bone, upper arm, forearm and fist, held against the breast. So a man with a weapon in each hand does with the left one what the archive's swordsman did with his only one, and nobody has to type an arm.
import { BONE, SIZE, move, sample } from '../motion.js'; import { qInvMul, qMul } from '../../core/math.js';

const M = new Float64Array(SIZE), Q = new Float64Array(12);
const line = (keys, t) => { let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1]; return a[1] + (b ? (b[1] - a[1]) * Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 0); };
/** As `f` of act(). s: 'L' or 'R', whose arm; ref: the recording ('~set/name': in a mirror); at: [[second of the deed, second of the recording] ...]; by: [[second, how much of the arm is lent, 0 to 1] ...]. */
export const lend = (s, ref, at, by = [[0, 1]]) => (m, t) => {
  const w0 = line(by, t), w = w0 * w0 * (3 - 2 * w0), o = move(ref); if (!o || w < .001) return; sample(o, line(at, t), M); const c = BONE.chest * 4;
  for (const b of ['clav', 'arm', 'fore', 'hand']) { const k = BONE[b + s] * 4; qInvMul(Q, 0, M, c, M, k); qMul(Q, 4, m, c, Q, 0); const g = m[k] * Q[4] + m[k + 1] * Q[5] + m[k + 2] * Q[6] + m[k + 3] * Q[7] < 0 ? -w : w; let l = 0; for (let i = 0; i < 4; i++) { m[k + i] = m[k + i] * (1 - w) + Q[4 + i] * g; l += m[k + i] ** 2; } l = Math.sqrt(l) || 1; for (let i = 0; i < 4; i++) m[k + i] /= l; }
};
/** Several of them, one after the other. */
export const also = (...f) => (m, t, b) => { for (const g of f) g?.(m, t, b); };
const at = (keys, t) => { let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1], u = b ? Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 0; return a[1] + (b ? (b[1] - a[1]) * u * u * (3 - 2 * u) : 0); };
const along = (m, k) => { const [x, y, z, w] = m.slice(k, k + 4); return [2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)]; }, round = (m, bones, [x, y, z], d) => { const h = d * Math.PI / 360, n = Math.sin(h) / (Math.hypot(x, y, z) || 1); Q[0] = x * n; Q[1] = y * n; Q[2] = z * n; Q[3] = Math.cos(h); for (const b of bones) { const k = BONE[b] * 4; qMul(Q, 4, Q, 0, m, k); for (let i = 0; i < 4; i++) m[k + i] = Q[4 + i]; } };
/** The recorded forearm turns palm up or palm down by [[second, degrees] ...] more than it was recorded, and what the fist holds with it; as `f` of act(). For an archive that had nothing in its hands where our man has an axe that would go through his thigh. */
export const palm = (s, keys) => (m, t) => { const d = at(keys, t); if (d) round(m, ['hand' + s], along(m, BONE['fore' + s] * 4), d); };
/** The recorded elbow folds [[second, degrees] ...] further than it was recorded, in its own plane; as `f` of act(). For a man whose arms are longer than the archive's: his hand has to reach his mouth. */
export const folds = (s, keys) => (m, t) => { const d = at(keys, t); if (!d) return; const a = along(m, BONE['arm' + s] * 4), b = along(m, BONE['fore' + s] * 4); round(m, ['fore' + s, 'hand' + s], [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], d); };
/** The whole recorded arm, from the shoulder down, turns [[second, degrees] ...] about an axis of the world (left, up, forward); as `f` of act(). Up, and more than 0: to his left. */
export const turned = (s, axis, keys) => (m, t) => { const d = at(keys, t); if (d) round(m, ['arm' + s, 'fore' + s, 'hand' + s], axis, d); };
/** The recorded elbow swings [[second, degrees] ...] about the line from shoulder to fist: the fist stays where it was recorded, only the elbow comes in or goes out; as `f` of act(). For a hand that has to reach a haft on his own back, where the archive's man had nothing to reach for. */
export const swings = (s, keys) => (m, t) => { const d = at(keys, t); if (!d) return; const a = along(m, BONE['arm' + s] * 4), b = along(m, BONE['fore' + s] * 4); round(m, ['arm' + s, 'fore' + s, 'hand' + s], [a[0] + b[0], a[1] + b[1], a[2] + b[2]], d); };
/** Head and half of the neck tip back (less than 0) or forward [[second, degrees] ...] about the line of his shoulders; as `f` of act(). For a man who drinks: the archive's looks straight ahead over his own bottle. */
export const nods = (keys) => (m, t) => { const d = at(keys, t); if (!d) return; const [x, y, z, w] = m.slice(BONE.chest * 4, BONE.chest * 4 + 4), l = [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)]; round(m, ['neck'], l, d / 2); round(m, ['head'], l, d); };
