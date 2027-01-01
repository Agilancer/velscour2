// The Lancer: what his blows and his skills are made with: how he stands, his door, his lance, and the words act, wince, ends. Who he is: lancer.js.
import { D, O3, fist, late } from './kit.js'; import { deeds } from './deeds.js'; import { also } from './lend.js'; import { BONE, SIZE, memory, move, perform, TR } from '../motion.js'; import { DEG, qEuler, qInvMul, qMul, qRot } from '../../core/math.js';

export const m = (n) => (n[0] === '~' ? '~lancer/' + n.slice(1) : 'lancer/' + n);          // '~': the same in a mirror
/** An arm that holds the lance: upper arm, forearm, shaft: [outwards, up, forwards]. */
export const R = (aR, fR, hR) => ({ aR, fR, hR });
const Q = new Float64Array(28), POSE = [new Float64Array(SIZE), new Float64Array(SIZE)], unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); }, soft = (u) => u * u * (3 - 2 * u), short = (v) => unit(v).map(D), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const span = (K, t) => { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1] || a; return [a[1], b[1], b === a ? 0 : soft(Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))))]; };
const angles = (i) => { const [x, y, z, w] = Q.subarray(i, i + 4); return [Math.atan2(2 * (w * y - x * z), 1 - 2 * (y * y + z * z)), Math.atan2(2 * (w * x - y * z), 1 - 2 * (x * x + z * z)), Math.asin(Math.max(-1, Math.min(1, 2 * (x * y + w * z))))].map((v) => v / DEG); };
const yaw = (q, i) => Math.atan2(2 * (q[i] * q[i + 2] + q[i + 1] * q[i + 3]), 1 - 2 * (q[i] ** 2 + q[i + 1] ** 2)) / DEG;

// ---- The door. It is four feet and a hand high and hangs on a forearm that slopes down behind it, elbow high and fist low (straps, heroes.js): so it is the elbow that lifts it and the fist that shuts it. Nobody was ever recorded behind such a thing: where a recording has a shield on that arm the arm is the recording's (rec), elsewhere it is told by one number, how far the door looks to his left of where his breast looks.
/** [door to the left of the breast, upper arm]. */
const LIE = [[-25, [.18, -.62, .76]], [0, [.36, -.68, .64]], [30, [.55, -.70, .46]], [60, [.70, -.66, .28]], [90, [.80, -.60, .08]]];
const lie = (r) => { let i = 0; while (i < LIE.length - 2 && r > LIE[i + 1][0]) i++; const [a, x] = LIE[i], [b, y] = LIE[i + 1], u = Math.max(0, Math.min(1, (r - a) / (b - a))); return x.map((v, k) => v + (y[k] - v) * u); };
/** He carries it squarer than anybody carries a shield: LOOK degrees to his left of the foe with the breast at YAW, and when the breast turns the door goes along by HALF only: it is hung to stay where it is. */
export const YAW = -16, LOOK = 14, HALF = .38, MOST = [-20, 86], WAY = 82, SLOPE = -.50;
/** How the lance lies in the hand of a recording: not quite along the thumb. */
const LIES = [.13, .22, .967];
/** The arm in a breast that lies as chest says (a turn, at i): r: door to the left of the breast; up: how much higher the elbow is; fore: how much higher the fist; out: how far the whole of it is carried away from the breast; pitch (+: its top towards the foe), roll: of the boards against the floor. */
export const arm = (q, i, { r, up = 0, fore = 0, out = 0, pitch = 3, roll = 0 }) => {
  const y = yaw(q, i), a = lie(r), w = (r - WAY) * DEG; qEuler(Q, 0, pitch, y + r, roll); for (let k = 0; k < 4; k++) Q[4 + k] = q[i + k]; qInvMul(Q, 8, Q, 4, Q, 0);
  const h = SLOPE + fore, c = Math.sqrt(Math.max(.05, 1 - h * h)), v = y * DEG + w; for (let k = 0; k < 3; k++) Q[12 + k] = -q[i + k]; Q[15] = q[i + 3]; qRot(Q, 16, Q, 12, Math.sin(v) * c, h, Math.cos(v) * c);
  return { aL: short([a[0], a[1] + up, a[2] + out]), fL: short([Q[16], Q[17], Q[18]]), sh: angles(8).map(D) };
};
/** The same arm as it was recorded: upper arm and forearm are the recording's, only the boards are ours: they hang on the forearm as steeply as his straps have them (STRAP: the shaft of the forearm runs so many degrees down across them), their back to him. twist: the forearm turned about itself, and the door with it. */
const STRAP = 40;
const led = (p, twist = 0) => {
  const c = BONE.chest * 4, back = (x, y, z) => { for (let k = 0; k < 3; k++) Q[12 + k] = -p[c + k]; Q[15] = p[c + 3]; qRot(Q, 16, Q, 12, x, y, z); return short([Q[16], Q[17], Q[18]]); };
  qRot(Q, 16, p, BONE.armL * 4, 0, 1, 0); const aL = back(Q[16], Q[17], Q[18]); qRot(Q, 16, p, BONE.foreL * 4, 0, 1, 0); const f = [Q[16], Q[17], Q[18]], fL = back(...f);
  // o: across the forearm, as upright as it can be; the door's own upright stands STRAP degrees away from it, back along the arm
  const o = unit([-f[1] * f[0], Math.max(.04, 1 - f[1] * f[1]), -f[1] * f[2]]), tc = Math.cos(twist * DEG), ts = Math.sin(twist * DEG), fo = cross(f, o), v = o.map((x, i) => x * tc + fo[i] * ts), s = STRAP * DEG, u = unit(v.map((x, i) => x * Math.cos(s) - f[i] * Math.sin(s))), al = unit(f.map((x, i) => x * Math.cos(s) + v[i] * Math.sin(s))), n = cross(u, al), a = (90 - WAY) * DEG, z = unit(n.map((x, i) => x * Math.cos(a) + al[i] * Math.sin(a))), x = cross(u, z);
  const w = Math.sqrt(Math.max(0, 1 + x[0] + u[1] + z[2])) / 2, i = Math.sqrt(Math.max(0, 1 + x[0] - u[1] - z[2])) / 2, j = Math.sqrt(Math.max(0, 1 - x[0] + u[1] - z[2])) / 2, k = Math.sqrt(Math.max(0, 1 - x[0] - u[1] + z[2])) / 2;
  return { aL, fL, q: [Math.sign(u[2] - z[1]) * i, (Math.sign(z[0] - x[2]) || 1) * j, Math.sign(x[1] - u[0]) * k, w] };
};
const still = (y) => { const q = new Float64Array(4); qEuler(q, 0, 4, y, 0); return q; }, STAND = still(YAW);
/** As he stands, and as he runs. */
export const DOOR = arm(STAND, 0, { r: LOOK - YAW, up: -.4, out: .65, pitch: -2, roll: 2, fore: .15 });
export const RAN = arm(STAND, 0, { r: LOOK - YAW, up: -.40, out: .75, pitch: -4, roll: -7, fore: .15 });
/** Lays the door over a finished deed. keys: [[second, { look: where the door looks, degrees to his left of the foe (nothing: it goes along with the breast, HALF), r: the same against the breast, more: so many degrees added, up, fore, out, pitch, roll, rec: 1 the arm goes as it was recorded (led), 0 it is told, twist }] ...], from one to the next softly. Without keys the recorded arm leads all the way. What the last key says he keeps until he goes home, and from there arm and door sink into the stand together. */
const WORDS = ['more', 'up', 'fore', 'out', 'pitch', 'roll', 'rec', 'twist'], ZERO = { more: 0, up: -.4, fore: .15, out: .65, pitch: 0, roll: 0, rec: 0, twist: 0 };
export const TOLD = new WeakMap();
export const doored = (c, keys = [], way0 = {}) => {
  const all = Object.getOwnPropertyDescriptors(c), was = all.keys; delete all.keys; const K = keys.map(([t, k]) => [t, { ...ZERO, ...k }]); if (!K.length) K.push([0, { ...ZERO, rec: 1 }]); else if (K[0][0] > .02) K.unshift([0, ZERO]); if (!c.hold && !c.loop && K.at(-1)[0] < c.dur - .30) { const h = Math.max(K.at(-1)[0], Math.min(c.home ?? 9, c.dur - .42)); if (h > K.at(-1)[0] + .02) K.push([D(h), K.at(-1)[1]]); K.push([D(c.dur - .02), ZERO]); }
  const near = (a) => a - 360 * Math.round(a / 360), round = (d) => { d = near(d); return Math.abs(d) <= 120 ? d : Math.sign(d) * (120 - (Math.abs(d) - 120) * 2); }, free = (v, y) => Math.max(MOST[0], Math.min(MOST[1], v.look !== undefined ? near(v.look - y) : v.r !== undefined ? v.r : LOOK - YAW - round(y - YAW) * (1 - HALF))), o = Object.defineProperties({}, all);
  return late(o, () => {
    const base = ((was?.get ? was.get.call(c) : was?.value) || []).map(([t, v, ...e]) => { const { aL, fL, hL, sh, ...rest } = v; return [t, rest, ...e]; }).filter((k) => Object.keys(k[1]).length); if (!c.parts.every((p) => p.m || move(p.mo))) return base;
    const seen0 = []; TOLD.set(way0, seen0); const mem = memory(), out = [], n = Math.ceil(c.dur * 30); let last = null; for (let j = 0; j <= n; j++) {
      const t = c.dur * j / n; perform(c, Math.min(t, c.dur - 1e-4), POSE[0], POSE[1], mem); const [a, b, w] = span(K, t), y = yaw(POSE[0], BONE.chest * 4), v = { r: free(a, y) + (free(b, y) - free(a, y)) * w }; for (const k of WORDS) v[k] = a[k] + (b[k] - a[k]) * w; v.r += v.more; seen0.push([t, { ...v }]); if (way0.L) { const [m, u, f, x, q] = way(way0.L, t, 5); v.r += m; v.up += u; v.fore += f; v.out += x; v.pitch += q; }
      const p = arm(POSE[0], BONE.chest * 4, v); if (v.rec > .001) { const e = [Q[0], Q[1], Q[2], Q[3]], g = led(POSE[0], v.twist), mix = (x, y2) => short(x.map((q, k) => q + (y2[k] - q) * v.rec)); p.aL = mix(p.aL, g.aL); p.fL = mix(p.fL, g.fL); const sg = e.reduce((s, x, k) => s + x * g.q[k], 0) < 0 ? -1 : 1; let l = 0; for (let k = 0; k < 4; k++) { Q[k] = e[k] + (g.q[k] * sg - e[k]) * v.rec; l += Q[k] ** 2; Q[4 + k] = POSE[0][BONE.chest * 4 + k]; } l = Math.sqrt(l) || 1; for (let k = 0; k < 4; k++) Q[k] /= l; qInvMul(Q, 8, Q, 4, Q, 0); p.sh = angles(8).map(D); } if (last) p.sh = p.sh.map((x, k) => D(x - 360 * Math.round((x - last[k]) / 360))); last = p.sh; out.push([D(t), p, 'l']); }
    return [...base, ...out].sort((x, y) => x[0] - y[0]);
  });
};

// ---- The lance. Two metres before the fist and a forearm behind it, thumb towards the point. The clips were struck with a sword that lies as it likes; a shaft runs through a closed fist, and seen from the elbow it leaves it at FIST[0] to FIST[1] degrees, no less and no more. So an arm that is stretched out level cannot hold a lance level, and one that is cocked over the shoulder points it at the clouds. The law of this weapon: when the point looks at the foe the forearm hangs below the shaft, and the clip's arm gives way by just as much as that takes (shaft): where the hand is going, how far and when stays the clip's.
export const FIST = [46, 97], HANG = .78, HIGH = -.66;
const turn = (p, b, ax, a) => { const l = Math.hypot(...ax) || 1, s = Math.sin(a / 2) / l; Q[20] = ax[0] * s; Q[21] = ax[1] * s; Q[22] = ax[2] * s; Q[23] = Math.cos(a / 2); for (const n of b) { const k = BONE[n] * 4; qMul(Q, 24, Q, 20, p, k); for (let i = 0; i < 4; i++) p[k + i] = Q[24 + i]; } }, along = (p, b, z) => { qRot(Q, 0, p, BONE[b] * 4, 0, z ? 0 : 1, z ? 1 : 0); return [Q[0], Q[1], Q[2]]; }, between = (a, b) => Math.acos(Math.max(-1, Math.min(1, dot(a, b))));
/** Three axes -> a turn. */
const spun = (x, y, z) => { const m = [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]], T = m[0] + m[4] + m[8]; if (T > 0) { const s = Math.sqrt(T + 1) * 2; return [(m[7] - m[5]) / s, (m[2] - m[6]) / s, (m[3] - m[1]) / s, s / 4]; } if (m[0] > m[4] && m[0] > m[8]) { const s = Math.sqrt(1 + m[0] - m[4] - m[8]) * 2; return [s / 4, (m[1] + m[3]) / s, (m[2] + m[6]) / s, (m[7] - m[5]) / s]; } if (m[4] > m[8]) { const s = Math.sqrt(1 + m[4] - m[0] - m[8]) * 2; return [(m[1] + m[3]) / s, s / 4, (m[5] + m[7]) / s, (m[2] - m[6]) / s]; } const s = Math.sqrt(1 + m[8] - m[0] - m[4]) * 2; return [(m[2] + m[6]) / s, (m[5] + m[7]) / s, s / 4, (m[3] - m[1]) / s]; };
const IN = (() => { const z = unit(LIES), y = unit([-z[0] * z[1], 1 - z[1] * z[1], -z[2] * z[1]]), [a, b, c, w] = spun(cross(y, z), y, z); return Float64Array.of(-a, -b, -c, w); })();
/** A limb whose length runs along y and whose thumb looks along z, as near to z as y allows; w of the way there from where it is. inn: it is the hand, and z is the lance in it. */
const frame = (p, b, y, z, w, inn) => {
  const k = BONE[b] * 4, x = unit(cross(y, z)), t = inn ? z : cross(x, y); let q = inn ? spun(x, cross(z, x), z) : spun(x, y, t); if (inn) { qMul(Q, 24, Float64Array.from(q), 0, IN, 0); q = [Q[24], Q[25], Q[26], Q[27]]; }
  const g = q.reduce((s, v, i) => s + v * p[k + i], 0) < 0 ? -1 : 1; let l = 0; for (let i = 0; i < 4; i++) { p[k + i] += (q[i] * g - p[k + i]) * w; l += p[k + i] ** 2; } l = Math.sqrt(l) || 1; for (let i = 0; i < 4; i++) p[k + i] /= l;
};
/** The law itself, on bare directions: upper arm u, forearm f, shaft d -> upper arm, forearm. hang under 0: a stroke from over the shoulder, where the forearm stands UNDER the fist as it was recorded; only what a closed fist allows is kept. */
export const law = (u, f, d, hang = HANG, high = HIGH) => {
  const v = unit([u[0], Math.min(u[1], high), u[2]]), c = Math.max(-.08, dot(f, d)), low = unit([0, -1, .45].map((x, i, o) => x - d[i] * dot(o, d))), q = f.map((x, i) => x - d[i] * dot(f, d)), miss = hang < 0 ? 0 : Math.max(0, Math.max(hang, c * 1.03) - dot(q, low)), g = unit(q.map((x, i) => x + low[i] * miss + d[i] * c));
  const ang = between(g, d) / DEG, ok = Math.max(FIST[0], Math.min(FIST[1], ang)), n = unit(cross(g, d)), cs = Math.cos((ang - ok) * DEG), sn = Math.sin((ang - ok) * DEG), nxg = cross(n, g); return [v, g.map((x, i) => x * cs + nxg[i] * sn)];
};
/** What the search for a free way has found (lancer_free.js, written by a tool): a row of numbers `step` seconds apart, from one to the next softly. */
export const way = (W, t, n) => { const x = Math.max(0, Math.min(W.w.length / n - 1.001, t / W.step)), i = Math.floor(x), u = x - i, at = (k, j) => W.w[Math.max(0, Math.min(W.w.length / n - 1, k)) * n + j] || 0; return Array.from({ length: n }, (_, j) => { const a = at(i - 1, j), b = at(i, j), c = at(i + 1, j), d = at(i + 2, j); return b + .5 * u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a))); }); };
/** The right arm swung out to his side (a) and forwards (b), the point of the lance moved outwards (x) and up (y): only where shaft or butt would lie in his own leg or belly. */
const freed = (F) => (p, t) => { if (!F.R) return; const [a, b] = way(F.R, t, 4), w = ['armR', 'foreR', 'handR']; if (a) turn(p, w, [0, 0, 1], -a * DEG); if (b) turn(p, w, [1, 0, 0], -b * DEG); };
/** As `f` of act(): keys [[second, where the point looks by the floor: [outwards, up, forwards], or { to: that, hang: how far the forearm hangs below the shaft at least, high: how high the elbow may be lifted, free: 1 = nothing is held, the hand is the clip's }] ...], softly from one to the next. */
export const shaft = (keys, F = {}) => { const K = keys.map(([t, k]) => [t, { hang: HANG, high: HIGH, free: 0, ...(Array.isArray(k) ? { to: k } : k || { to: [.02, .14, 1], free: 1 }) }]); return (p, t) => {
  const [a, b, w] = span(K, t), mix = (n) => a[n] + (b[n] - a[n]) * w, A = unit(a.to), B = unit(b.to), d3 = unit(A.map((v, i) => v + (B[i] - v) * w)), off = F.R ? way(F.R, t, 4) : O3, d = unit([-d3[0] - off[2], d3[1] + (off[3] || 0), d3[2]]), own = 1 - mix('free'); if (own < .001) return;
  const u = along(p, 'armR'), f = along(p, 'foreR'), [v, h] = law(u, f, d, mix('hang'), mix('high')), e = between(u, v); if (e > .004) turn(p, ['armR'], cross(u, v), e * own);
  frame(p, 'foreR', h, d, own); frame(p, 'handR', unit(h.map((x, i) => x - d[i] * dot(h, d))), d, own, true);
}; };

/** The right arm where no clip and no law can bring it: the lance over his head, beside his ear, its butt on the floor. keys: [[second, how much of it: 0 to 1, upper arm, forearm, where the point looks: all three by the floor, [outwards, up, forwards]] ...]. As `carry` of act(), after the law. */
export const carried = (keys, s = 'R') => (p, t) => { let i = 0; while (i < keys.length - 1 && t >= keys[i + 1][0]) i++; const a = keys[i], b = keys[i + 1] || a, w = b === a ? 0 : soft(Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])))), own = a[1] + (b[1] - a[1]) * w; if (own < .001) return; const A = a[2] ? a : b, B = b[2] ? b : a, [u, h, d] = [2, 3, 4].map((k) => { const x = unit(A[k]), y = unit(B[k]), v = unit(x.map((q, j) => q + (y[j] - q) * w)); return [s === 'R' ? -v[0] : v[0], v[1], v[2]]; }), n = along(p, 'arm' + s), e = between(n, u); if (e > .004) turn(p, ['arm' + s, 'fore' + s, 'hand' + s], cross(n, u), e * own); frame(p, 'fore' + s, h, d, own); frame(p, 'hand' + s, unit(h.map((x, k) => x - d[k] * dot(h, d))), d, own, true); };

// ---- How he stands: tall and square behind the door, the left boot ahead, the lance couched level at his right hip and its point at the foe's throat.
/** Told by the floor -> told from a breast that is turned by y degrees. */
const seen = (p, y) => Object.fromEntries(Object.entries(p).map(([k, [x, u, z]]) => { const s = k[1] === 'L' ? 1 : -1, c = Math.cos(y * DEG), i = Math.sin(y * DEG), X = x * s; return [k, [D((X * c - z * i) * s), u, D(X * i + z * c)]]; }));
export const COUCH = R([.28, -.92, -.28], [.32, -.76, .57], [.02, .16, .99]);
export const GUARD = { ...seen(COUCH, YAW), aL: DOOR.aL, fL: DOOR.fL };
export const RUN = { ...seen(R([.24, -.86, -.44], [.26, -.78, .57], [-.05, .22, .97]), YAW), aL: RAN.aL, fL: RAN.fL };
export const LOOSE = { ...R([.30, -.95, -.04], [.14, -.93, .34], [.04, -.90, .44]), aL: [.30, -.95, -.02], fL: [.14, -.93, .34], hL: [.04, -.90, .44] };
export const FISTS = fist(70, 76), OPEN = fist(34, 34);
export const T = { on: 'L', over: .60, boots: { L: [13, 22, 8], R: [15, -20, 36] }, hips: [0, -10, 2], chest: [4, YAW, 0], head: [2, 0, 0], ...COUCH, aL: DOOR.aL, fL: DOOR.fL };
const made = deeds(T, { cm: 1.218e-2, h: [-.003, -.012], z: [-.004, .004], J: { hips: [0, 1.259, -.012], L: { h: [.177, 1.141, -.012], f: [.324, .199, -.004] }, R: { h: [-.183, 1.141, -.012], f: [-.324, .194, .004] } } });
export const cut = made.cut, reels = made.reels, u = made.u;
export const named = (at) => at.map(([t, v, to, ...r]) => (to ? [t, v, m(to), ...r] : [t, v]));
/** The fencers of the archive turn their backs to the foe before they strike and again behind the blow; a man with a door before him cannot. What the breast is turned beyond SQUARE degrees is taken back by FIVE sixths, the hips by half as much; `wide`: how far this one deed may turn. */
const SQUARE = 46, squared = (m) => (p) => { const y = yaw(p, BONE.chest * 4), e = Math.abs(y) - m; if (e <= 0) return; const d = -Math.sign(y) * e * (5 / 6) * Math.min(1, (180 - Math.abs(y)) / 25) * DEG; turn(p, ['hips'], [0, 1, 0], d * .5); turn(p, ['spine'], [0, 1, 0], d * .75); turn(p, ['chest', 'neck', 'head', 'clavL', 'clavR', 'armL', 'armR', 'foreL', 'foreR', 'handL', 'handR'], [0, 1, 0], d); };
/** Boots no further apart than a man with a door stands: NEAR[0] side by side as he looks, NEAR[1] in all, in leg lengths; `near`: the same for one deed that has a real step in it. */
const NEAR = [.60, .80], stood = (NEAR) => (p) => { const l = TR - 6, r = l + 3, h = yaw(p, BONE.hips * 4) * DEG, dx = p[l] - p[r], dz = p[l + 2] - p[r + 2], c = Math.cos(h), s = Math.sin(h); let x = dx * c - dz * s, z = dx * s + dz * c; x = Math.max(-NEAR[0], Math.min(NEAR[0], x)); const w = Math.hypot(x, z), k = w > NEAR[1] ? NEAR[1] / w : 1; x *= k; z *= k; const ex = (dx - (x * c + z * s)) / 2, ez = (dz - (z * c - x * s)) / 2; p[l] -= ex; p[r] += ex; p[l + 2] -= ez; p[r + 2] += ez; };
/** Where the point looks when nobody says anything. */
export const AHEAD = [.02, .14, 1];
/** How a deed is written. act(recording, [[second of the deed, second of the recording, another recording from here on, where the last one had got to, how long they melt] ...], events, more): the whole man as he was recorded, striking arm and all. more.door: keys of doored(); without them the door stays before him (door: [] is the recorded arm). more.lance: keys of shaft(), without them the point looks at the foe. */
export const act = (n, at, ev, { door, lance, f, wide = SQUARE, near = NEAR, carry, ...o } = {}) => { const free = {}; return Object.assign(doored(cut(m(n), named(at), ev, { depth: .42, tail: .28, ...o, f: also(squared(wide), stood(near), f, freed(free), shaft(lance || [[0, AHEAD]], free), carry && carried(carry)) }), door || [[0, {}]], free), { free }); };
/** A thrust, for `lance`: at a the arm is drawn back and the point a little over the foe, at b it is in him, at c the push is over. */
export const drive = (a, b, c, to = [-.10, .0, 1], from = [.06, .20, 1], more) => [[0, AHEAD], [a, { to: from, ...more }], [b, { to, ...more }], [c, { to, ...more }], [c + .24, AHEAD]];
/** While he thrusts the door stays where it was, a little further out, for his breast comes after it. a: from when, b: until when. */
export const GATE = (a, b, look = 24, more) => [[0, {}], [a, { look, out: .55, up: -.35, pitch: 2, ...more }], [b, { look, out: .55, up: -.35, pitch: 2, ...more }], [b + .26, {}]];
/** Keys for `up` from a to b, one every `step` seconds: he gives under what comes out of his lance and leans into it again, for a man who holds something does not stand like a post. in, back: [the trunk, the hips]. */
export const strain = (a, b, step, into, back) => { const n = Math.max(1, Math.round((b - a) / step)); return Array.from({ length: n + 1 }, (_, i) => [a + (b - a) * i / n, ...(i % 2 ? back : into)]); };
export const UPRIGHT = [.10, 1, .10], LEVEL = AHEAD;
/** How he dies: a recording on a clock of its own, `ground` the second his back is down, `face`: how far his head has fallen to one side by then, in degrees. */
export const ends = (n, at, ground, { face = 0, fade = .08, f, ...o } = {}) => ({ ...reels(m(n), named(at), [[ground, 'fall']], { deep: true, depth: 1, bow: 90, ...o, f: also(f, (p, t) => { const u = Math.max(0, Math.min(1, (t - ground + .05) / .3)); if (u) turn(p, ['head'], along(p, 'head'), face * u * u * (3 - 2 * u) * DEG); }) }), fade, home: undefined, most: undefined, hold: true, full: true, keep: undefined });
/** From here on the arm is the recording's again. */
export const REC = { aR: null, fR: null, hR: null };
