// The Paladin: what his blows and his skills are made with: how he stands, his shield, and the words act, told, wince, ends. Who he is: paladin.js.
import { D, O3, fist, late } from './kit.js'; import { deeds } from './deeds.js'; import { BONE, SIZE, memory, move, perform } from '../motion.js'; import { DEG, qEuler, qInvMul, qRot } from '../../core/math.js';

export const m = (n) => (n[0] === '~' ? '~paladin/' + n.slice(1) : 'paladin/' + n);          // '~': the same in a mirror
/** The arm that strikes: upper arm, forearm, haft: [outwards, up, forwards]. */
export const R = (aR, fR, hR) => ({ aR, fR, hR });

// ---- The shield. It is no hand that is waved about: it hangs on a forearm that lies level behind the boards, and all it can do is what that arm can do. So it is told by one number: how far the boards look to his left of where his breast looks. From that follows the whole arm (LIE): straight ahead of him and across, the forearm
// lies over his belly and the elbow is in front; far out to his left, the elbow stands out and the forearm points ahead. Between the two there is nothing a shoulder could not do. Nobody was ever recorded with a shield from chin to knee, so the left arm is told in every deed.
/** [boards to the left of the breast, upper arm]. */
const LIE = [[-25, [.10, -.80, .59]], [0, [.26, -.84, .48]], [30, [.42, -.85, .32]], [60, [.56, -.80, .20]], [90, [.66, -.75, .08]]];
const lie = (r) => { let i = 0; while (i < LIE.length - 2 && r > LIE[i + 1][0]) i++; const [a, x] = LIE[i], [b, y] = LIE[i + 1], u = Math.max(0, Math.min(1, (r - a) / (b - a))); return x.map((v, k) => v + (y[k] - v) * u); };
const Q = new Float64Array(20), POSE = [new Float64Array(SIZE), new Float64Array(SIZE)], unit = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => D(x / l)); };
const angles = (i) => { const [x, y, z, w] = Q.subarray(i, i + 4); return [Math.atan2(2 * (w * y - x * z), 1 - 2 * (y * y + z * z)), Math.atan2(2 * (w * x - y * z), 1 - 2 * (x * x + z * z)), Math.asin(Math.max(-1, Math.min(1, 2 * (x * y + w * z))))].map((v) => v / DEG); };
const yaw = (q, i) => Math.atan2(2 * (q[i] * q[i + 2] + q[i + 1] * q[i + 3]), 1 - 2 * (q[i] ** 2 + q[i + 1] ** 2)) / DEG;
/** How he likes to carry it: with the breast where it is when he stands (YAW) the boards look LOOK degrees to his left of the foe; when the breast turns they go with it half of the way, so that in the wind-up they are what the foe sees, and after the cut they come round with him. Whoever turns right round finds them before him again (round). */
const YAW = -24, LOOK = 20, HALF = .5, MOST = [-14, 84], WAY = 82;
/** The arm in a breast that lies as chest says (a turn, at i): r: boards to the left of the breast; out: how far the whole shield is carried forwards, away from the breast; up: how much higher the elbow is; fore: how much the fist is above the elbow (it brings the boards nearer); pitch, roll: of the boards against the floor. */
const arm = (q, i, { r, up = 0, fore = 0, out = 0, pitch = 3, roll = 0 }) => {
  const y = yaw(q, i), a = lie(r), w = (r - WAY) * DEG; qEuler(Q, 0, pitch, y + r, roll); for (let k = 0; k < 4; k++) Q[4 + k] = q[i + k]; qInvMul(Q, 8, Q, 4, Q, 0);
  // the forearm lies behind the boards, whatever the back does: told by the floor, seen from the breast; the upper arm hangs from the breast
  const h = -.14 + fore, c = Math.sqrt(1 - h * h), v = (y * DEG) + w; for (let k = 0; k < 3; k++) Q[12 + k] = -q[i + k]; Q[15] = q[i + 3]; qRot(Q, 16, Q, 12, Math.sin(v) * c, h, Math.cos(v) * c);
  return { aL: unit([a[0], a[1] + up, a[2] + out]), fL: unit([Q[16], Q[17], Q[18]]), sh: angles(8).map(D) };
};
const STAND = new Float64Array(4); qEuler(STAND, 0, 5, YAW, 1);
/** As he stands. */
export const SHIELD = arm(STAND, 0, { r: LOOK - YAW });
/** Lays the shield over a finished deed. keys: [[second, { look: where the boards look, degrees to his left of the foe (nothing: they go with the breast, HALF), r: the same against the breast, more: so many degrees added, up, fore, out, pitch, roll }]...], from one to the next softly; at the ends he carries it as ever. */
const WORDS = ['more', 'up', 'fore', 'out', 'pitch', 'roll'], ZERO = { more: 0, up: 0, fore: 0, out: 0, pitch: 3, roll: 0 };
export const shielded = (c, keys = []) => {
  const all = Object.getOwnPropertyDescriptors(c), was = all.keys; delete all.keys; const K = keys.map(([t, k]) => [t, { ...ZERO, ...k }]); if (!K.length || K[0][0] > .02) K.unshift([0, ZERO]); if (!c.hold && !c.loop && K.at(-1)[0] < c.dur - .08) K.push([D(c.dur - .06), ZERO]);
  const round = (d) => { d -= 360 * Math.round(d / 360); return Math.abs(d) <= 120 ? d : Math.sign(d) * (120 - (Math.abs(d) - 120) * 2); }, near = (a) => a - 360 * Math.round(a / 360), free = (v, y) => Math.max(MOST[0], Math.min(MOST[1], v.look !== undefined ? near(v.look - y) : v.r !== undefined ? v.r : LOOK - YAW - round(y - YAW) * HALF)), o = Object.defineProperties({}, all);
  return late(o, () => {
    const base = ((was?.get ? was.get.call(c) : was?.value) || []).map(([t, v, ...e]) => { const { aL, fL, hL, sh, ...rest } = v; return [t, rest, ...e]; }).filter((k) => Object.keys(k[1]).length); if (!c.parts.every((p) => p.m || move(p.mo))) return base;
    const mem = memory(), out = [], n = Math.ceil(c.dur * 30); let last = null; for (let j = 0; j <= n; j++) {
      const t = c.dur * j / n; perform(c, Math.min(t, c.dur - 1e-4), POSE[0], POSE[1], mem); let i = 0; while (i < K.length - 1 && K[i + 1][0] <= t) i++; const [t0, a] = K[i], [t1, b] = K[i + 1] || [t0, a], u = t1 > t0 ? Math.max(0, Math.min(1, (t - t0) / (t1 - t0))) : 0, w = u * u * (3 - 2 * u), y = yaw(POSE[0], BONE.chest * 4), v = { r: free(a, y) + (free(b, y) - free(a, y)) * w }; for (const k of WORDS) v[k] = a[k] + (b[k] - a[k]) * w; v.r += v.more;
      const p = arm(POSE[0], BONE.chest * 4, v); if (last) p.sh = p.sh.map((x, k) => D(x - 360 * Math.round((x - last[k]) / 360))); last = p.sh; out.push([D(t), p, 'l']); }
    return [...base, ...out].sort((x, y) => x[0] - y[0]);
  });
};

// ---- How he stands: tall, side on, the left boot ahead, the mace upright at his right shoulder.
/** Told by the floor -> told from a breast that is turned by y degrees: what lies under walk and run is measured from the breast. */
const seen = (p, y) => Object.fromEntries(Object.entries(p).map(([k, [x, u, z]]) => { const s = k[1] === 'L' ? 1 : -1, c = Math.cos(y * DEG), i = Math.sin(y * DEG), X = x * s; return [k, [D((X * c - z * i) * s), u, D(X * i + z * c)]]; }));
/** The other way round: an arm told from the breast, for keys that are told by the floor: y is where the breast looks at that moment, degrees to his left. */
export const from = (y, p) => seen(p, -y);
/** What he carries is a mace: all its weight is in the head. Nobody holds that out before him for long: the elbow hangs by the ribs, the fist is square on the haft, and the haft stands up, so that the head rests over the shoulder and falls from there of itself. By the floor. */
export const MACE = R([.36, -.92, -.16], [.16, .22, .96], [.20, .87, -.45]);
export const GUARD = { ...seen(MACE, YAW), aL: SHIELD.aL, fL: SHIELD.fL };
/** Running: the haft leans back on the shoulder; at peace both hands hang free. */
export const RUN = { ...seen(R([.38, -.86, -.34], [.16, .06, .98], [.18, .84, -.51]), -15), aL: SHIELD.aL, fL: SHIELD.fL };
export const LOOSE = { ...R([.26, -.96, -.06], [.12, -.94, .32], [.04, -.90, .44]), aL: [.26, -.96, -.04], fL: [.12, -.94, .32], hL: [.04, -.90, .44] };
export const FISTS = fist(70, 74), OPEN = fist(30, 30);
export const T = { on: 'R', over: .60, boots: { L: [13, 22, 6], R: [15, -20, 40] }, hips: [0, -12, -3], chest: [3, YAW, 2], head: [2, 0, 0], ...MACE, aL: SHIELD.aL, fL: SHIELD.fL };
const made = deeds(T, { cm: 1.259e-2, h: [0, -.035], z: [-.006, .006], J: { hips: [0, 1.314, -.035], L: { h: [.167, 1.190, -.035], f: [.278, .202, -.006] }, R: { h: [-.167, 1.190, -.035], f: [-.278, .202, .006] } } });
export const cut = made.cut, reels = made.reels, u = made.u;
export const named = (at) => at.map(([t, v, to, ...r]) => (to ? [t, v, m(to), ...r] : [t, v]));
/** How a deed is written. act(recording, [[second of the deed, second of the recording, another recording from here on, where the last one had got to, how long they melt] ...], events, more) keeps the whole man as he was recorded, striking arm and all: every blow that is a blow. more.shield: keys of shielded(). */
export const act = (n, at, ev, { shield, ...o } = {}) => shielded(cut(m(n), named(at), ev, { depth: .42, tail: .28, ...o }), shield);
/** told(seconds, recording, [[...]], events, [[second, { where arm and haft point, seen from the floor }] ...], more): the recording carries him, the arm does what no archive has. */
export const told = (dur, n, at, ev, keys, { shield, ...o } = {}) => shielded(u(dur, m(n), named(at), ev, keys, { depth: .42, ...o }), shield);
const ARMS = ['aR', 'fR', 'hR', 'aL', 'fL', 'hL', 'sh'];
/** Struck: where the recording is at first, at the worst of it and at the end; how much further he is thrown (trunk in degrees, hips in leg lengths). Fast into it, slow out. The arms stay as he carries them. */
export const wince = (n, [a, b, c], by, hips, o) => ({ ...reels(m(n), [[0, a], [.07, b], [.17, b + (c - b) * .15], [.48, c]], [], { up: [[0, O3], [.07, by, hips], [.17, by.map((v) => v * .85), hips], [.48, O3]] }), keep: ARMS, fade: .035, home: .19, most: 1, ...o });
/** How he dies: a recording on a clock of its own, `ground` the second his back is down, `face`: how far his head has fallen to one side by then, in degrees. */
export const ends = (n, at, ground, { face = 0, ...o }) => ({ ...reels(m(n), named(at), [[ground, 'fall']], { deep: true, depth: 1, bow: 90, f: (p, t) => { const u = Math.max(0, Math.min(1, (t - ground + .05) / .3)), a = face * u * u * (3 - 2 * u) * Math.PI / 360, k = 4 * 4, [x, y, z, w] = p.slice(k, k + 4), c = Math.cos(a), i = Math.sin(a); p[k] = c * x - i * y; p[k + 1] = c * y + i * x; p[k + 2] = c * z + i * w; p[k + 3] = c * w - i * z; }, ...o }), fade: .08, home: undefined, most: undefined, hold: true, full: true, keep: undefined });
/** An arm with a mace in it: upper arm, forearm, and the side of the forearm on which the haft stands (up: thumb up; back: cocked over the shoulder; in, out), th degrees away from it. */
export const G = (a, f, to, th = 68) => { const l = Math.hypot(...f), F = f.map((x) => x / l), d = to.reduce((s, x, i) => s + x * F[i], 0), n = to.map((x, i) => x - F[i] * d), k = Math.hypot(...n), c = Math.cos(th * Math.PI / 180), z = Math.sin(th * Math.PI / 180); return R(a, f, F.map((x, i) => D(x * c + n[i] / k * z))); };
export const UP = [0, 1, 0], BK = [0, .25, -1];
/** From here on the arm is the recording's again. */
export const REC = { aR: null, fR: null, hR: null };
