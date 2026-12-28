// How a hero stands, written from nothing: no recording and no older stance shows through while he stands (rig.js asks `stood`; the heroes' own words are in stand/<class>.js).
// Written the way a sculptor builds a figure, and in this order: where the boots are, which leg carries, how the pelvis lies on it, how the chest answers, where he looks, what the arms do.
// Everything is said IN THE ROOM, seen from him: degrees [forward, to his left, left side up], directions [outward, up, forward]. What a bone must do on top of the one below it is worked out here.
//   on     the leg that carries, 'L' or 'R'        over   how much of him it carries (.5 both alike, .60 to .75 a man at rest, 1 all): that puts the pelvis between the boots, nobody types it
//   boots  { L: [out, ahead, toes out], R: … }     centimetres of a man of 1.80 from the middle to the ankle, and degrees the boot points outwards; a fourth number: its heel is up by so many degrees. The knee looks where the boot looks
//   sit    [left, forward] centimetres the pelvis lies off that point            up  centimetres higher or lower (nobody crouches: the leg that carries is as good as straight without it)
//   hips, chest, head        how each faces; spine and neck go half way between their neighbours, unless they are written too
//   aL fL hL aR fR hR        where upper arm, forearm and what the hand holds point; sh, fingL, tipR … as in a stance (stay in the breast)
//   then   { every: [holds the first, goes over, holds the second, goes back] in seconds, …whatever is different in the second }: the weight moves, the boots stay
import { qEuler, qMul, qInvMul, qRot, DEG } from '../core/math.js';

const TRUNK = ['hips', 'spine', 'chest', 'neck', 'head'], ARMS = ['aL', 'fL', 'hL', 'aR', 'fR', 'hR'], WORDS = new Set(['on', 'over', 'boots', 'sit', 'up', 'then', ...TRUNK]);
/** Something begins at the pelvis and runs outwards: each part a little after the one that carries it (seconds). */
const LAG = { root: 0, hips: .05, spine: .13, chest: .22, neck: .30, head: .36, aL: .30, aR: .34, fL: .40, fR: .45, hL: .48, hR: .54 };
const Q = new Float64Array(32), mid = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k), soft = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * u * (u * (u * 6 - 15) + 10));
/** The three angles of a turn, in the order qEuler takes them: pitch, then roll, then yaw outermost. */
function angles(q) { const [x, y, z, w] = q; return [Math.atan2(2 * (w * x - y * z), 1 - 2 * (x * x + z * z)) / DEG, Math.atan2(2 * (w * y - x * z), 1 - 2 * (y * y + z * z)) / DEG, Math.asin(Math.max(-1, Math.min(1, 2 * (x * y + w * z)))) / DEG]; }

/** One pose for one skeleton: { channel: three numbers } as the rig reads them, and the two boots. */
function posed(D, rig) {
  const LL = rig.legLen, cm = rig.tall / 180, P = {}, W = {}, turn = D.hips || [0, 0, 0], breast = D.chest || [0, 0, 0], face = D.head || [0, 0, 0];
  W.hips = turn; W.chest = breast; W.head = face; W.spine = D.spine || mid(turn, breast, .5); W.neck = D.neck || mid(breast, face, .5);
  let up = null; for (const c of TRUNK) { qEuler(Q, 0, ...W[c]); if (!up) P[c] = W[c]; else { qEuler(Q, 4, ...W[up]); qInvMul(Q, 8, Q, 4, Q, 0); P[c] = angles(Q.subarray(8, 12)); } up = c; }
  qEuler(Q, 0, ...breast); Q[12] = -Q[0]; Q[13] = -Q[1]; Q[14] = -Q[2]; Q[15] = Q[3];
  for (const c of ARMS) if (D[c]) { const s = c[1] === 'L' ? 1 : -1; qRot(Q, 16, Q, 12, D[c][0] * s, D[c][1], D[c][2]); const l = Math.hypot(Q[16], Q[17], Q[18]) || 1; P[c] = [Q[16] * s / l, Q[17] / l, Q[18] / l]; }
  for (const c in D) if (!WORDS.has(c) && !P[c] && Array.isArray(D[c])) P[c] = D[c];
  const feet = ['L', 'R'].map((s, q) => { const [x, z, out = 12, heel = 0] = D.boots[s], g = q ? -1 : 1; return { x: g * x * cm, z: z * cm, a: g * out, heel }; }), c = D.on === 'L' ? feet[0] : feet[1], f = D.on === 'L' ? feet[1] : feet[0], sole = (b) => [b.x + Math.sin(b.a * DEG) * 4.5 * cm, b.z + Math.cos(b.a * DEG) * 4.5 * cm] /* a man stands over the middle of his boot, not over its heel */;
  const [ax, az] = sole(f), [bx, bz] = sole(c), k = D.over ?? .68, [sx, sz] = D.sit || [0, 0], h = ['L', 'R'].map((s) => rig.leg[s].h);
  P.root = [(ax + (bx - ax) * k + sx * cm - (h[0][0] + h[1][0]) / 2) / LL, (D.up || 0) * cm / LL, (az + (bz - az) * k + sz * cm - (h[0][2] + h[1][2]) / 2) / LL];
  return { P, feet };
}
/** Both poses of a stand for this skeleton, ready to be read sixty times a second. */
export function build(D, rig) {
  if (!D || !rig.leg.L || !rig.leg.R) return null; const { then, ...first } = D, A = posed(first, rig), B = then ? posed({ ...first, ...then, boots: { ...first.boots, ...then.boots } }, rig) : null, T = then?.every || [5.5, 1.5, 3.2, 1.7], tr = [];
  for (const n in { ...A.P, ...B?.P }) { const c = rig.ci[n]; if (c === undefined) continue; const a = A.P[n] || B.P[n]; tr.push({ c, a, b: B?.P[n] || a, lag: LAG[n] ?? .4 }); }
  return { tracks: tr, feet: A.feet, then: B?.feet, T, dur: T[0] + T[1] + T[2] + T[3], u: 0 };
}
/** How far he has gone over to the second pose at a time t, for something that starts `lag` seconds late. */
export function gone(S, t, lag) { if (!S.then) return 0; const [a, b, c, d] = S.T, x = (((t - lag) % S.dur) + S.dur) % S.dur; return x < a ? 0 : x < a + b ? soft((x - a) / b) : x < a + b + c ? 1 : 1 - soft((x - a - b - c) / d); }

/** Where the boots of a model point as it was made, in degrees outwards [left, right]: the long axis of what hangs on each foot, low down. Measured once a model. The joints of hip, knee and ankle say it badly (a knee joint two fingers off its line looks 38 degrees aside), and a kneecap turned after them looks inwards when the leg is told to look ahead. */
export function bootWay(model, B, foot) {
  if (model.way) return model.way; const g = model.geo?.attributes, J = g?.skinIndex, K = g?.skinWeight, p = g?.position, way = [13, 13]; if (!J || !K || !p) return way;
  ['L', 'R'].forEach((s, q) => {
    const at = B.findIndex((b) => b.name === 'foot' + s), toe = B.findIndex((b) => b.name === 'toe' + s), top = foot[q]?.[1] * .8, L = []; if (at < 0 || !top) return; for (let i = 0; i < p.count; i++) { if (p.getY(i) > top) continue; let w = 0; for (let c = 0; c < 4; c++) { const j = J.getComponent(i, c); if (j === at || j === toe) w += K.getComponent(i, c); } if (w > .7) L.push(p.getX(i), p.getZ(i)); }
    const n = L.length / 2; if (n < 24) return; let mx = 0, mz = 0, a = 0, b = 0, c = 0; for (let i = 0; i < n; i++) { mx += L[i * 2] / n; mz += L[i * 2 + 1] / n; } for (let i = 0; i < n; i++) { const x = L[i * 2] - mx, z = L[i * 2 + 1] - mz; a += x * x; b += x * z; c += z * z; } way[q] = Math.max(0, Math.min(28, Math.atan2(2 * b, c - a) / 2 / DEG * (q ? -1 : 1)));
  });
  return (model.way = way);
}
