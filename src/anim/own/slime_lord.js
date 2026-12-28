import { act, fist, late, poise, rec } from './kit.js';
import { acts, limbs } from './poses.js';
import { made, ramp, line } from './made.js';
import { BONE, KN, P } from '../motion.js';
import { qEuler, qMul } from '../../core/math.js';

// a heavy drop that remembers being a man: everything sags to the right, the mace hangs near the floor, the jar is carried like a child. He starts late, cannot stop, and what is loose in him arrives after the rest and swings back twice
const SL = { hips: [0, -8, 0], chest: [2, -6, 0], head: [2, 6, 0], kL: [-.02, 0, .03], kR: [.01, 0, -.08], aR: [.70, -.68, .22], fR: [.62, -.64, .46], hR: [.46, -.62, .64], aL: [.78, -.62, .08], fL: [.72, .06, .69], hL: [0, .3, .95], ...fist(12, 74) };
const SAG = { hips: [0, 0, -3], spine: [9, 0, 4], chest: [7, 0, 3], neck: [4, 0, 0], head: [-12, 0, -5], root: [0, -.05, 0] };      // this lies on top of all he does
const sl = acts({ ...SL, ...Object.fromEntries(Object.entries(SAG).map(([k, v]) => [k, v.map((x, i) => x + (SL[k]?.[i] || 0))])) }, limbs([0, 1.448, -.029], [[.041, 1.486, -.031], [.203, 1.486, -.031], [.284, 1.262, -.044], [.41, 1.063, -.004], [.445, .981, .016]], [[-.042, 1.498, -.031], [-.211, 1.498, -.032], [-.313, 1.275, -.044], [-.431, 1.067, -.005], [-.462, .981, .016]]));
/** The jar in the left hand: where the hand is, in metres from between the shoulders. */
const jar = (x, y, z) => ({ to: [x, y, z], pole: [.9, -.5, -.3], h: [0, .3, .95] });
const NEST = jar(.54, -.25, .17), AWAY = jar(.54, -.22, -.08), LOW = [[-.64, -.75, .14], [-.56, -.72, .40], [-.40, -.60, .69]], DRAG = [[-.62, -.74, -.26], [-.52, -.76, -.38], [-.36, -.74, -.56]];      // the jar on the crook of the arm, beside him and not before him: from above there is floor to be seen between his belly and the glass; held out of harm's way; the mace hanging; the mace dragged behind
// the head of the mace set on the floor beside him and all of him hung on the haft: where the fist must be for that, blow by blow of the Sludge Beam
const PROP = [[-.35, .19, .31], [-.30, .03, .14], [-.35, -.20, -.15], [-.46, -.46, .01]], POST = { pole: [-.8, .3, -.4], h: [-.22, -.96, .16] }, STICK = [[-.45, -.56, .23], [-.50, -.51, .16], [-.43, -.56, .37], [-.61, -.47, .00], [-.46, -.47, .37], [-.43, -.36, -.09], [-.43, -.50, .38], [-.59, -.30, -.01], [-.51, -.52, .69], [-.51, -.33, .00]];
// what he does with his whole body at once. The game throws him five metres up and lets him go again in eight tenths of a second; here is what he does with them, and how he comes off the floor
// As long as he flies, lies and kneels a boot hangs on its shin the way a boot does: the toes in the plane of the knee, pointed. at: the hips; then the ankle, the way the knee points, which leg, how the hips are turned, and how far the toes are pointed (56: like a diver; -18: dug in under him, as somebody does it who wants to get up)
const hang = (at, [x, y, z], w, q, turn, point) => { const a = turn[0] / 57.3, H = [at[0] + (q ? -.1 : .1), at[1] - .08 * Math.cos(a), at[2] - .08 * Math.sin(a)], d = [x - H[0], y - H[1], z - H[2]], len = Math.min(.995, Math.hypot(...d)), D = d.map((v) => v / Math.hypot(...d)), dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2], unit = (v) => { const l = Math.hypot(...v); return v.map((c) => c / l); }, cross = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], k = dot(w, D), n = unit(w.map((v, i) => v - k * D[i])), bow = Math.sqrt(.25 - len * len / 4), knee = H.map((v, i) => v + D[i] * len / 2 + n[i] * bow), s = unit([x - knee[0], y - knee[1], z - knee[2]]), m = dot(n, s), f = unit(n.map((v, i) => v - m * s[i])), X = cross(f, s), Z = f.map((v, i) => v * Math.cos(point / 57.3) + s[i] * Math.sin(point / 57.3)), Y = cross(Z, X); const T = X[0] + Y[1] + Z[2]; let r; if (T > 0) { const e = Math.sqrt(T + 1) * 2; r = [(Y[2] - Z[1]) / e, (Z[0] - X[2]) / e, (X[1] - Y[0]) / e, e / 4]; } else if (X[0] > Y[1] && X[0] > Z[2]) { const e = Math.sqrt(1 + X[0] - Y[1] - Z[2]) * 2; r = [e / 4, (Y[0] + X[1]) / e, (Z[0] + X[2]) / e, (Y[2] - Z[1]) / e]; } else if (Y[1] > Z[2]) { const e = Math.sqrt(1 + Y[1] - X[0] - Z[2]) * 2; r = [(Y[0] + X[1]) / e, e / 4, (Z[1] + Y[2]) / e, (Z[0] - X[2]) / e]; } else { const e = Math.sqrt(1 + Z[2] - X[0] - Y[1]) * 2; r = [(Z[0] + X[2]) / e, (Z[1] + Y[2]) / e, e / 4, (X[1] - Y[0]) / e]; } return r; };
const FLOP = made('beast/breathing-idle', 1.0, () => 0, (() => {
  const pitch = line([[0, 4], [.06, -16], [.13, -8], [.25, 46], [.38, 82], [.58, 97], [.74, 88], [.80, 90], [.90, 95], [1.12, 90]]), roll = line([[0, 0], [.30, 0], [.44, 13], [.60, -13], [.76, 0], [1.12, 0]]), high = line([[0, 1.0], [.03, .86], [.09, 1.12], [.25, .95], [.42, .62], [.74, .34], [.80, .26], [.835, .14], [.925, .42], [1.0, .19], [1.12, .18]]), ahead = line([[0, 0], [.30, 0], [.80, .26], [1.12, .30]]);
  // a foot from the hips: down, tucked in under the belly, flung out behind, swimming, slapped on the floor after the rest of him
  const out = line([[0, .30], [.08, .20], [.25, .30], [.40, .52], [.80, .50], [1.12, .46]]), down = line([[0, -.92], [.07, -1.04], [.25, -.52], [.40, -.86], [.70, -.90], [.78, -.74], [.81, -.74], [.90, -.88], [1.12, -.90]]), L = line([[0, .04], [.08, -.16], [.25, .52], [.40, -.20], [.50, .10], [.60, -.16], [.70, .10], [.775, -.60], [.81, -.60], [.865, .12], [.925, .36], [.97, .29], [1.005, .17], [1.12, .12]]), R = line([[0, -.04], [.08, -.10], [.25, .46], [.40, -.36], [.50, -.40], [.60, .06], [.70, .10], [.775, -.58], [.81, -.58], [.88, .10], [.95, -.14], [1.02, .14], [1.12, .12]]);
  return (o, t, b) => { b.go(o, 0, high(t) - o[61], ahead(t) - o[62]); b.turn(o, [pitch(t), 0, roll(t)]); const tip = 20 + 45 * ramp(t, .02, .10); b.foot(o, 'L', [out(t), down(t), L(t)], [.45, -.1, 1], 1, tip); b.foot(o, 'R', [-out(t), down(t), R(t)], [-.45, -.1, 1], 1, tip); const free = ramp(t, .10, .20); if (free > 0) for (let q = 0; q < 2; q++) { const i = P + 3 + q * 3, k = KN + q * 3, f = (q ? BONE.footR : BONE.footL) * 4, r = hang([o[P], o[P + 1], o[P + 2]], [o[i], o[i + 1], o[i + 2]], [o[k], o[k + 1], o[k + 2]], q, [pitch(t)], 56 - 74 * (q ? ramp(t, .93, 1.02) : ramp(t, .83, .93))), g = r[0] * o[f] + r[1] * o[f + 1] + r[2] * o[f + 2] + r[3] * o[f + 3] < 0 ? -1 : 1; let m = 0; for (let c = 0; c < 4; c++) { o[f + c] += (g * r[c] - o[f + c]) * free; m += o[f + c] ** 2; } for (let c = 0; c < 4; c++) o[f + c] /= Math.sqrt(m); } };
})());
// Getting up is work. The breast comes off the floor first, pushed up by the fist with the mace in it; the knees are gathered in under him and he goes back over them, rump first, the fist still down; he kneels, the left boot goes ahead, and only then the whole of him goes up. In leg lengths and degrees; a foot is [left, up, ahead, which way the toes point, how far they hang] and the way its knee points
const RISE = Object.assign(made('beast/breathing-idle', .72, () => 0, (() => {
  const Q = new Float64Array(12), flow = (L) => (t) => { let i = 0; while (i < L.length - 2 && t > L[i + 1][0]) i++; const m = (j) => { if (j <= 0 || j >= L.length - 1) return 0; const a = L[j][1] - L[j - 1][1], b = L[j + 1][1] - L[j][1]; return a * b <= 0 ? 0 : (a + b) / (L[j + 1][0] - L[j - 1][0]); }, [a, x] = L[i], [b, y] = L[i + 1], h = b - a, u = Math.max(0, Math.min(1, (t - a) / h)), v = 1 - u; return x * v * v * (1 + 2 * u) + m(i) * h * u * v * v + y * u * u * (3 - 2 * u) - m(i + 1) * h * u * u * v; }, T = (...k) => { const f = k[0][1].map((_, c) => flow(k.map(([t, v]) => [t, v[c]]))); return (t) => f.map((g) => g(t)); };
  const HIPS = T([0, [0, .20, .287]], [.06, [0, .21, .27]], [.12, [0, .27, .20]], [.19, [-.01, .39, .08]], [.27, [-.01, .47, -.06]], [.34, [0, .52, -.18]], [.42, [0, .54, -.14]], [.50, [.03, .64, -.06]], [.60, [.01, .96, -.01]], [.70, [0, 1.10, -.01]]);
  const TURN = T([0, [92.5, 0, 0]], [.06, [92, 0, 0]], [.12, [92, 0, 2]], [.19, [91, -3, 3]], [.27, [82, -4, 3]], [.34, [52, 0, 0]], [.42, [20, 0, -4]], [.50, [14, -4, -5]], [.60, [5, -8, 0]], [.70, [0, -8, 0]]);
  const L = T([0, [.475, .14, -.61, 0, 157]], [.07, [.475, .09, -.61, 0, 157]], [.20, [.30, .10, -.60, 0, 150]], [.33, [.28, .10, -.60, 0, 150]], [.40, [.22, .28, -.22, 10, 60]], [.47, [.15, .10, .09, 10, 0]], [.70, [.13, .10, .07, 8, 0]]), KL = T([0, [.7, -.7, .3]], [.08, [.6, -.7, .4]], [.20, [.35, -.5, .9]], [.33, [.2, -.2, 1]], [.47, [.25, .3, 1]], [.70, [.25, .3, 1]]);
  const R = T([0, [-.475, .13, -.61, 0, 157]], [.07, [-.475, .09, -.61, 0, 157]], [.20, [-.32, .09, -.60, 0, 150]], [.48, [-.30, .09, -.58, 0, 140]], [.55, [-.24, .24, -.34, -6, 50]], [.62, [-.17, .10, -.08, -10, 0]], [.70, [-.17, .10, -.08, -10, 0]]), KR = T([0, [-.7, -.7, .3]], [.08, [-.6, -.7, .4]], [.20, [-.35, -.5, .9]], [.48, [-.2, -.3, 1]], [.62, [-.25, .3, 1]], [.70, [-.25, .3, 1]]);
  const foot = (o, q, [x, y, z, yaw, tip], w, free, at, turn, dug) => { const i = P + 3 + q * 3, k = KN + q * 3, f = (q ? BONE.footR : BONE.footL) * 4, l = Math.hypot(...w); o[i] = x; o[i + 1] = y; o[i + 2] = z; for (let c = 0; c < 3; c++) o[k + c] = w[c] / l; qEuler(Q, 0, 0, yaw, 0); qEuler(Q, 4, tip, 0, 0); qMul(Q, 8, Q, 0, Q, 4); if (free > 0) { const r = hang(at, [x, y, z], w, q, turn, dug), g = r[0] * Q[8] + r[1] * Q[9] + r[2] * Q[10] + r[3] * Q[11] < 0 ? -1 : 1; let m = 0; for (let c = 0; c < 4; c++) { Q[8 + c] += (g * r[c] - Q[8 + c]) * free; m += Q[8 + c] ** 2; } for (let c = 0; c < 4; c++) Q[8 + c] /= Math.sqrt(m); } for (let c = 0; c < 4; c++) o[f + c] = Q[8 + c]; };
  return (o, t, b) => { const h = HIPS(t); b.go(o, h[0] - o[P], h[1] - o[P + 1], h[2] - o[P + 2]); const w = TURN(t); const dug = -34 + 16 * ramp(t, .20, .34); b.turn(o, w); foot(o, 0, L(t), KL(t), 1 - ramp(t, .36, .46), h, w, dug); foot(o, 1, R(t), KR(t), 1 - ramp(t, .51, .61), h, w, dug); };
})()), { t0: 1.0, t1: 1.70, mix: .05 });
// Five of his moves are free recordings (Mesh2Motion, CC0) on his own bones, brought there with Rokoko in Blender: assets/motion/slimelord.bin. Mace and jar were not in them: both hands are written here.
// Where the hands and the eyes are to be is said the way all his other deeds say it, against the floor; `chest` is how the breast stands at that moment in the recording, and with `own` the trunk is his own as well. Rows with a null in them give a channel back to the recording.
const hands = (rows) => rows.map(([t, p, e]) => { if (!p.chest) return [t, p, e]; const k = sl(9, [], [[t, p, e]], { hold: true }).keys[0][1], ways = [p.own && ['hips', 'spine', 'chest'], p.look && ['neck', 'head'], p.L && ['aL', 'fL', 'hL'], p.R && ['aR', 'fR', 'hR'], p.root && ['root'], p.kL && ['kL'], p.kR && ['kR']].filter(Boolean).flat(); return [t, Object.fromEntries(ways.map((n) => [n, k[n]])), e]; });
const U = (mo, at, ev, { keys, ...o } = {}) => late(act('slimelord/' + mo, at, ev, { out: .30, fade: .08, ...o }), () => hands(keys()));
export default {
  // he sags on one leg, belly first
  poise: poise(9.8, { root: [-.16, -.03, .04], hips: [-8, 5, -3], spine: [-4, -3, 4], chest: [7, -7, 8], neck: [-4, 0, -4], head: [-10, 5, -10], kL: [.01, .004, .01], kR: [0, -.004, 0], aR: [.72, -.64, .28], fR: [.60, -.58, .55], hR: [.42, -.46, .78] }, { root: [-.10, 0, 0], hips: [-5, 3, 1], chest: [5, -5, 4], head: [0, -10, 5] }),
  stance: SL, runPose: { aR: [.64, -.72, -.26], fR: [.44, -.84, -.30], hR: [.30, -.80, -.52], aL: [.86, -.50, .10], fL: [.78, .10, .62] },
  // the widest stand of the twenty, and no wider than a man can stand; his boots were made for somebody lighter
  gait: { step: .95, carry: { L: [8, 8], R: [13, 11], turn: [9, 4] }, armSwing: .14, sway: 2, bob: 1.5, twist: 1.1, lean: 8, runLean: 14 }, moves: { track: { stand: .09, walk: .095, run: .06, toes: 34 }, gaze: { by: .7, most: 40, up: 28, low: 14, nape: 24, flinch: -4 }, give: [.05, 5], idle: ['dead/idle'], walk: { f: 'axe/walk-forward', b: 'axe/walk-back', l: 'axe/walk-left', r: 'axe/walk-right' }, run: { f: 'magic/run-forward', b: 'axe/run-back', l: 'plain/left-strafe', r: 'plain/right-strafe' }, keep: { right: [.9, .8, .85], left: [.9, .9, .8] }, add: SAG, rest: .7, limp: .03 },
  clips: {
    // a wet sack on a rope: the belly goes first, the shoulder is pulled after it, the mace last of all, flat across at the height of his ribs; and then it pulls him round further than he meant to go, until it hangs down on the wrong side of him and the jar is out behind his back
    swing1: sl(.92, [[.23, 'whoosh'], [.37, 'hit']], [
      [.14, { hips: [4, -28, -4], chest: [16, -46, 8], look: [2, 0, 0], root: [-.07, -.14, -.07], kL: [.05, 0, .10], kR: [.07, 0, -.12], R: DRAG, L: NEST }],
      [.25, { hips: [2, 6, -4], chest: [12, -40, 6], root: [-.02, -.15, .06], kL: [.05, .03, .36], R: [[-.90, -.24, -.30], [-.84, -.14, -.50], [-.70, -.06, -.70]], L: AWAY }, 'l'],
      [.31, { hips: [4, 18, -2], chest: [14, -4, -4], root: [.02, -.17, .11], kL: [.05, 0, .40], R: [[-.86, -.20, .44], [-.84, -.10, .50], [-.98, -.04, .20]] }, 'l'],
      [.37, { hips: [6, 26, 0], chest: [16, 34, -8], look: [2, 0, 0], root: [.06, -.19, .14], R: [[-.24, -.20, .95], [-.04, -.10, .99], [.14, -.06, .98]], L: jar(.50, -.16, -.20) }, 'l'],
      [.44, { hips: [6, 34, 3], chest: [15, 60, -10], look: [4, -10, 6], root: [.10, -.20, .15], kR: [.07, .03, -.10], R: [[.36, -.34, .87], [.76, -.24, .60], [.96, -.20, .20]], L: jar(.46, -.20, -.34) }, 'l'],
      [.55, { hips: [5, 38, 4], chest: [16, 70, -8], look: [4, -16, 10], root: [.13, -.23, .13], R: [[.40, -.56, .72], [.80, -.54, .26], [.86, -.50, -.10]], L: jar(.44, -.16, -.40) }, 'o'],
      [.70, { hips: [2, 8, -4], chest: [16, 12, 8], look: [4, 0, -8], root: [-.03, -.17, .04], kL: [.03, 0, .24], kR: [.05, 0, -.10], R: [[-.24, -.86, .44], [.0, -.80, .60], [.24, -.60, .76]], L: NEST }],
      [.82, { hips: [1, -10, 0], chest: [14, -10, -2], look: [2, 0, 2], root: [.01, -.10, .01], R: LOW }]]),
    // a bucket out of a deep well: it goes back behind him, hangs there, and comes up under them, and he goes up on his toes after it and sags
    swing2: sl(.90, [[.21, 'whoosh'], [.34, 'hit']], [
      [.17, { hips: [10, -18, -3], chest: [34, -34, 4], look: [-4, 0, 0], root: [-.04, -.24, -.06], kL: [.06, 0, .14], kR: [.07, 0, -.14], R: [[-.46, -.66, -.60], [-.32, -.62, -.72], [-.24, -.66, -.72]], L: AWAY }],
      [.27, { hips: [10, -4, 0], chest: [32, -18, 0], root: [0, -.28, .08], kL: [.06, .02, .38], R: [[-.30, -.94, .14], [-.20, -.94, .26], [-.10, -.80, .60]] }, 'l'],
      [.34, { hips: [0, 8, 0], chest: [6, 10, -2], look: [-4, 0, 0], root: [0, -.10, .15], kL: [.06, 0, .42], R: [[-.44, -.10, .89], [-.40, .30, .86], [-.36, .70, .62]], L: jar(.50, -.30, .02) }, 'l'],
      [.41, { hips: [-6, 10, 3], chest: [-10, 16, -8], look: [-10, 0, 2], root: [.03, .01, .17], kR: [.05, .06, -.06], R: [[-.64, .50, .58], [-.60, .74, .30], [-.60, .80, -.06]], L: jar(.46, -.38, -.06) }, 'l'],
      [.50, { hips: [-6, 8, 4], chest: [-15, 14, -10], look: [-12, 0, 6], root: [.05, .02, .13], R: [[-.74, .62, .26], [-.64, .76, -.04], [-.74, .60, -.30]], L: jar(.44, -.42, -.04) }, 'o'],
      [.66, { hips: [6, -6, -4], chest: [26, -6, 8], look: [8, 0, -6], root: [-.05, -.22, .03], kL: [.04, 0, .24], kR: [.05, 0, -.10], R: [[-.74, -.60, .30], [-.60, -.40, .69], [-.50, .10, .86]], L: NEST }],
      [.79, { hips: [2, -8, 0], chest: [12, -8, -2], look: [0, 0, 2], root: [.01, -.08, .01], R: LOW }]]),
    // over the top: the mace pulls him back until his belly points at the sky, and then all of him falls after it, belly last
    swing3: sl(.98, [[.26, 'whoosh'], [.42, 'hit']], [
      [.13, { hips: [8, -14, -4], chest: [28, -20, 6], look: [10, 0, 0], root: [-.03, -.24, -.05], kL: [.08, 0, .12], kR: [.10, 0, -.12], R: DRAG, L: NEST }],
      [.22, { hips: [-2, -14, -2], chest: [0, -22, 4], look: [-4, 0, 0], root: [-.02, -.06, -.04], R: [[-.90, .10, .20], [-.70, .66, .10], [-.60, .76, -.20]] }, 'l'],
      [.30, { hips: [-9, -10, 0], chest: [-26, -18, 2], look: [-14, 0, 0], root: [-.01, .05, -.08], kL: [.07, .08, .16], R: [[-.56, .82, .06], [-.34, .84, -.42], [-.20, .10, -.97]], L: jar(.44, -.12, .20) }, 'l'],
      [.365, { hips: [4, -4, 0], chest: [6, -4, 0], look: [-4, 0, 0], root: [0, -.10, .10], kL: [.08, .06, .44], R: [[-.40, .74, .54], [-.24, .88, .40], [-.10, .90, .40]] }, 'l'],
      [.42, { hips: [16, 2, 0], chest: [44, 8, 0], look: [6, 0, 0], root: [0, -.36, .22], kL: [.08, 0, .52], kR: [.09, 0, -.16], R: [[-.24, -.30, .92], [-.12, -.40, .91], [0, -.56, .83]], L: jar(.46, -.10, -.30) }, 'l'],
      [.49, { hips: [21, 2, 0], chest: [46, 10, 0], look: [4, 0, 0], root: [0, -.49, .24], L: jar(.42, .02, -.38), R: [[-.24, -.50, .83], [-.12, -.62, .77], [0, -.70, .70]] }, 'o'],
      [.60, { hips: [10, 0, 3], chest: [36, 6, -5], look: [2, 0, 6], root: [.03, -.30, .20], R: [[-.30, -.40, .86], [-.20, -.50, .84], [-.04, -.40, .91]] }, 's'],
      [.74, { hips: [8, -2, -4], chest: [30, 0, 6], look: [2, 0, -5], root: [-.04, -.28, .12], kL: [.05, 0, .30], kR: [.06, 0, -.10], R: [[-.44, -.80, .40], [-.24, -.80, .55], [-.14, -.60, .79]], L: NEST }]], { full: true }),
    // what is carried in a tub goes over the one rim and comes back over the other: this one is the back of the hand. His own water turns him in until the mace lies along his other side under the jar, and turns him out again; it comes round flat from left to right with the elbow first, and hauls the arm out straight on the far side, and him after it onto that leg
    swing4: U('attack-slosh', [[0, .73], [.15, .60], [.25, .44], [.34, .30], [.46, .20], [.66, .10], [.90, .04]], [[.23, 'whoosh'], [.34, 'hit']], { steps: [[.10, .28, 'R', .10], [.62, .82, 'R', .08, 0, 'home']], keys: () => [
      [.14, { own: 1, hips: [4, 26, 4], chest: [20, 58, 6], look: [-2, -22, 0], root: [.09, -.17, -.04], kR: [.04, 0, -.10], R: [[.20, -.44, .87], [.72, -.44, .54], [.88, -.40, .10]], L: jar(.52, -.02, .10) }],
      [.215, { own: 1, hips: [4, 14, 3], chest: [22, 56, 4], look: [-2, -26, 0], root: [.05, -.21, .02], R: [[.10, -.36, .93], [.70, -.36, .62], [.92, -.30, .24]], L: jar(.50, .04, .12) }],
      [.28, { own: 1, hips: [4, -6, 0], chest: [18, 20, 0], look: [-2, -10, 0], root: [-.03, -.22, .08], kR: [.14, 0, .16], R: [[-.30, -.10, .95], [.20, -.14, .97], [.80, -.10, .60]] }, 'l'],
      [.34, { own: 1, hips: [3, -16, -3], chest: [14, -14, -4], look: [-4, 0, 0], root: [-.09, -.22, .10], R: [[-.80, .06, .60], [-.70, .04, .71], [-.44, .04, .90]], L: jar(.46, -.18, .26) }, 'l'],
      [.41, { own: 1, hips: [3, -22, -5], chest: [12, -34, -8], look: [-4, 10, 0], root: [-.13, -.21, .08], R: [[-.90, .06, .43], [-.84, .06, .54], [-.80, .10, .60]], L: jar(.46, -.24, .28) }, 'l'],
      [.52, { own: 1, hips: [4, -32, -8], chest: [14, -62, -14], look: [-2, 16, -4], root: [-.18, -.26, .05], R: [[-.90, -.06, .43], [-.86, 0, .50], [-.86, -.02, .50]], L: jar(.44, -.26, .30) }, 'o'],
      [.68, { own: 1, hips: [2, -14, 2], chest: [16, -18, 6], look: [-2, 2, -6], root: [.03, -.17, .02], R: [[-.74, -.64, .16], [-.66, -.64, .39], [-.56, -.52, .65]], L: NEST }],
      [.80, { own: 1, hips: [1, -10, 0], chest: [13, -12, -2], look: [0, 0, 2], root: [0, -.09, 0], kR: [.01, 0, -.06], R: LOW }]] }),
    // the right boot goes up as high as the belly lets it, both arms after it, and then the whole of him is let fall on that one spot, mace first; he lands on it like a sack of wet sand, and it throws him up again a hand's breadth, and what is loose in him comes last
    swing5: U('attack-drop', [[0, .04], [.17, .24], [.27, .32], [.37, .47], [.44, .68], [.54, .80], [.72, .95], [1.04, .96]], [[.34, 'whoosh'], [.44, 'hit']], { out: .34, keys: () => [
      [.17, { own: 1, hips: [-14, -8, -4], chest: [-8, -14, 4], look: [-12, 0, 0], R: [[-.70, .66, .26], [-.40, .91, .10], [-.24, .84, -.48]], L: jar(.52, -.02, .16) }],
      [.29, { own: 1, hips: [-16, -6, -2], chest: [-10, -10, 2], look: [-12, 0, 0], R: [[-.60, .74, .30], [-.26, .96, .06], [-.10, .74, -.66]], L: jar(.52, .04, .16) }],
      [.37, { own: 1, hips: [2, -4, 0], chest: [22, -4, 0], look: [-6, 0, 0], R: [[-.50, .40, .77], [-.24, .70, .67], [-.06, .99, .10]] }, 'l'],
      [.44, { own: 1, hips: [16, -2, 0], chest: [50, 0, 0], look: [0, 0, 0], R: { to: [-.18, -.46, .48], pole: [-.9, 0, -.2], h: [.04, -.50, .86] }, L: jar(.50, .10, .10) }, 'l'],
      [.53, { own: 1, hips: [17, -2, 0], chest: [52, 0, 3], look: [-6, 0, 3], R: { to: [-.18, -.46, .48], pole: [-.9, 0, -.2], h: [.04, -.54, .84] }, L: jar(.44, .30, .06) }, 'o'],
      [.62, { own: 1, hips: [16, -2, 0], chest: [48, 0, -2], look: [-8, 0, -4], L: jar(.46, .24, .12) }],
      [.70, { own: 1, hips: [4, -4, -3], chest: [22, -4, -6], look: [-8, 0, -6], R: { to: [-.28, -.26, .46], pole: [-.9, -.1, -.2], h: [-.10, -.10, .99] }, L: jar(.44, -.20, .20) }], rec(.01, 'root', 'kL', 'kR'), rec(.70, 'root', 'kL', 'kR'),
      [.86, { own: 1, hips: [4, -6, 2], chest: [26, -8, 5], look: [0, 0, 5], root: [-.02, -.18, .02], kL: [.02, 0, .04], kR: [.04, 0, -.06], R: [[-.62, -.68, .38], [-.44, -.70, .56], [-.36, -.50, .79]], L: NEST }]] }),
    // the legs go out from under a man who is mostly water: he sits down on nothing with the jar hugged in his lap and the mace flung out for a balance, trembles there, and is up again before he has noticed, the head last
    hurt4: U('impact-sit', [[0, .20], [.08, .36], [.20, .72], [.31, 1.12], [.40, 1.26], [.70, 1.30]], [], { out: .34, keys: () => [
      [.06, { own: 1, hips: [-4, -10, 0], chest: [10, -14, 4], look: [-16, 0, 0], root: [-.02, -.08, -.10], R: [[-.86, -.40, .30], [-.76, -.30, .58], [-.70, .10, .70]], L: jar(.30, -.24, .32) }, 'o'],
      [.16, { hips: null, spine: null, chest: null, root: null }], [.17, { chest: [60, 2, 5], look: [22, 0, 6], R: [[-.88, -.30, .36], [-.80, -.10, .59], [-.76, .24, .60]], L: jar(.20, -.30, .34) }],
      [.32, { chest: [48, 4, 11], look: [-10, 0, -4], R: [[-.86, -.20, .46], [-.76, .06, .64], [-.76, .36, .54]], L: jar(.16, -.28, .36) }], [.42, { chest: [44, 5, 10], look: [4, 0, 8], R: [[-.86, -.40, .30], [-.76, -.30, .57], [-.76, 0, .65]] }], [.43, { hips: null, spine: null, chest: null, root: null }],
      [.60, { own: 1, hips: [2, -8, 0], chest: [22, -8, 4], look: [6, 0, -6], root: [-.02, -.14, -.02], R: LOW, L: NEST }]] }),
    // the wrong way up: it takes his feet away, all the water in him runs to the head, and he comes down on his shoulders with his boots in the air; they stand there and do not know yet; then they lap over, slowly, like something put down on the edge of a table. The jar has gone up out of his arm and lies beside him, whole
    die2: U('death-upside-down', [[0, 0], [.10, .10], [.40, .32], [.52, .42], [.62, .47], [.78, .58], [1.0, .84], [1.30, 1.30], [1.65, 1.60], [1.95, 1.90], [2.4, 1.95]], [[1.70, 'fall']], { hold: true, full: true, drops: .16, keys: () => [
      [.10, { root: [0, -.10, -.10], kL: [.02, 0, .10], kR: [.02, 0, .12] }], [.18, { root: [0, -.25, -.19], kL: [.04, .02, .30], kR: [.04, .02, .34] }, 'l'], [.26, { root: [0, -.44, -.26], kL: [.05, .03, .46], kR: [.05, .03, .50] }, 'l'], [.34, { root: [0, -.65, -.31], kL: [.07, .05, .56], kR: [.06, .05, .60] }, 'l'], [.42, { root: [0, -.86, -.34], kL: [.10, .08, .60], kR: [.08, .08, .62] }, 'l'], [.49, { root: [0, -1.05, -.33] }, 'l'], [.62, { kL: null, kR: null }], [.55, { root: [0, -1.07, -.31] }], [.63, { root: [0, -.98, -.28] }], [.70, { root: [0, -.92, -.25] }], [.78, { root: [0, -.85, -.22] }], [.90, { root: null }],
      [.09, { chest: [-42, -2, 5], look: [-10, 0, 0], R: [[-.70, .66, .26], [-.60, .76, .24], [-.50, .80, .30]], L: { to: [.40, .34, .28], pole: [.9, -.2, 0], h: [0, .3, .95] } }],
      [.24, { chest: [-58, -2, 5], R: [[-.80, .50, .10], [-.76, .60, .10], [-.70, .60, .30]], L: { to: [.50, .30, .10], pole: [.9, 0, 0], h: [0, .3, .95] } }], rec(.66, 'L', 'hL', 'R')] }),
    // the lid is off: the jar is thrust at them with a straight arm and stopped dead, and what was in it does not stop
    cast: sl(.80, [[.16, 'whoosh'], [.30, 'cast']], [
      [.15, { hips: [0, 14, -2], chest: [4, 42, -4], look: [2, 0, 0], root: [0, -.12, -.09], kL: [.05, 0, .10], L: jar(.38, -.26, -.10), R: LOW }],
      [.235, { hips: [6, 2, 0], chest: [16, 10, 0], root: [0, -.19, .06], kL: [.05, .04, .36], L: jar(.26, -.24, .34) }, 'l'],
      [.30, { hips: [9, -14, 0], chest: [24, -26, 4], look: [0, 0, 0], root: [0, -.25, .16], kL: [.05, 0, .42], kR: [.06, 0, -.12], L: jar(.10, -.16, .60), R: [[-.76, -.50, -.40], [-.66, -.60, -.44], [-.50, -.60, -.60]] }, 'l'],
      [.38, { hips: [6, -16, 0], chest: [14, -32, 4], look: [4, 0, 0], root: [0, -.22, .10], L: jar(.14, -.18, .48) }, 'o'],
      [.52, { hips: [6, -8, -3], chest: [18, -14, 6], look: [2, 0, -6], root: [-.03, -.20, .08], L: jar(.18, -.24, .50), R: DRAG }],
      [.66, { hips: [2, -8, 0], chest: [12, -6, -3], look: [0, 0, 4], root: [.02, -.12, .03], kL: [.03, 0, .20], L: NEST, R: LOW }]], { full: true }),
    // a gob of himself off the end of the mace: over the shoulder, a whip of the wrist, and it is the stopping that throws it
    throw: sl(.84, [[.17, 'whoosh'], [.29, 'throw']], [
      [.15, { hips: [-3, -26, -2], chest: [-8, -50, 4], look: [-2, 0, 0], root: [-.05, -.08, -.12], kL: [.04, .05, .10], R: [[-.82, .06, -.56], [-.62, .76, -.20], [-.56, .36, -.74]], L: NEST }],
      [.23, { hips: [4, -4, 0], chest: [8, -12, 0], root: [0, -.14, .06], kL: [.05, .02, .38], R: [[-.76, .30, .58], [-.52, .80, .30], [-.40, .80, -.44]], L: AWAY }, 'l'],
      [.29, { hips: [8, 10, 0], chest: [20, 26, -4], look: [0, 0, 0], root: [.01, -.22, .16], kL: [.05, 0, .42], kR: [.05, 0, -.12], R: [[-.40, -.04, .92], [-.26, .20, .94], [-.20, .64, .74]] }, 'l'],
      [.35, { hips: [6, 10, 0], chest: [16, 26, -4], root: [.01, -.22, .13], R: [[-.44, -.30, .85], [-.30, .10, .95], [-.10, -.10, .99]] }, 'l'],
      [.50, { hips: [6, 0, -3], chest: [22, 6, 6], look: [4, 0, -6], root: [-.04, -.20, .08], R: [[-.50, -.70, .50], [-.30, -.60, .74], [-.10, -.70, .70]], L: NEST }],
      [.68, { hips: [2, -8, 0], chest: [12, -8, -2], look: [0, 0, 2], root: [.01, -.10, .02], kL: [.03, 0, .18], R: LOW }]]),
    // he does not guard himself. He guards the jar: it goes back behind his shoulder, the shoulder goes in front of it, and the haft of the mace is laid slantwise across his breast with the head standing before that shoulder; he gives half a step
    guard: sl(.50, [], [
      [.09, { hips: [4, 14, 0], chest: [14, 30, 0], look: [6, 0, 0], root: [.02, -.16, -.10], kL: [.06, .06, -.06], kR: [.09, 0, .04], R: { to: [-.22, -.14, .44], pole: [-.9, -.4, 0], h: [.82, .54, .24] }, L: jar(.48, -.36, -.12) }, 'o'],
      [.19, { hips: [8, 22, 0], chest: [26, 40, 4], look: [16, -4, 4], root: [.03, -.32, -.22], kL: [.06, 0, -.28], kR: [.10, 0, .06], R: { to: [-.20, -.15, .36], pole: [-.9, -.3, 0], h: [.84, .52, .16] }, L: jar(.44, -.42, -.20) }, 'o'],
      [.33, { hips: [3, 4, -2], chest: [16, 12, -4], look: [4, 0, -4], root: [-.02, -.18, -.10], kL: [.04, .05, -.04], kR: [.06, 0, -.06], R: { to: [-.30, -.24, .42], pole: [-.9, -.3, 0], h: [.30, .50, .80] }, L: jar(.40, -.32, .12) }]]),
    // the blow goes in and nothing happens; then the head snaps back, much too late, and the arm folds round the jar before he knows what for, and the mace is flung out at the other end of him so that he does not go over
    hurt: sl(.56, [], [
      [.05, { hips: [-6, -14, 3], chest: [-16, -22, 6], look: [14, -4, 0], root: [-.04, -.05, -.14], kR: [.07, .03, -.24], R: [[-.80, -.56, .20], [-.60, -.60, .52], [-.50, -.50, .70]], L: jar(.44, -.24, .30) }, 'o'],
      [.13, { hips: [2, -10, 4], chest: [10, -8, 6], look: [-34, -10, 14], root: [-.14, -.24, -.20], kR: [.12, 0, -.32], R: [[-.86, .10, .36], [-.70, .40, .60], [-.70, .60, .40]], L: jar(.46, -.26, .32) }, 'o'],
      [.25, { hips: [10, -4, -3], chest: [36, 4, -8], look: [0, 8, -14], root: [-.04, -.40, -.14], R: [[-.78, -.60, .20], [-.60, -.66, .45], [-.62, -.40, .67]], L: jar(.42, -.34, .30) }, 's'],
      [.41, { hips: [1, -10, 0], chest: [14, -12, 5], look: [-6, -4, 8], root: [-.02, -.12, -.04], kR: [.05, 0, -.14], R: LOW, L: NEST }]]),
    // it goes into the belly up to the elbow, and the belly keeps it a moment, and gives it back
    hurt2: sl(.58, [], [
      [.07, { hips: [18, -8, 0], chest: [42, -4, 0], look: [6, 0, 0], root: [0, -.12, -.24], kL: [.06, 0, .06], kR: [.06, .04, -.26], R: [[-.56, -.20, .80], [-.40, -.20, .89], [-.30, -.20, .93]], L: jar(.46, -.34, -.06) }, 'o'],
      [.16, { hips: [22, -8, 0], chest: [50, -4, 0], look: [2, 0, 0], root: [0, -.38, -.32], kL: [.09, 0, .04], kR: [.10, 0, -.38], R: [[-.46, -.16, .87], [-.30, -.20, .93], [-.16, -.30, .94]], L: jar(.40, -.38, -.26) }, 'o'],
      [.28, { hips: [-6, -8, 0], chest: [-4, -6, 0], look: [-10, 0, 0], root: [0, -.10, -.08], R: [[-.76, -.56, -.30], [-.60, -.70, .40], [-.50, -.70, .50]], L: jar(.36, -.26, .28) }, 's'],
      [.42, { hips: [5, -8, 0], chest: [22, -8, 0], look: [6, 0, 0], root: [0, -.16, -.03], kL: [.03, 0, .10], kR: [.05, 0, -.14], R: LOW, L: NEST }]]),
    // from the right and high: he is a bell that has been hit. The mouth of it swings, the foot stays, and it swings back
    hurt3: sl(.60, [], [
      [.07, { hips: [2, 0, 9], chest: [8, 6, 28], look: [2, 0, 6], root: [.10, -.06, 0], kL: [.10, 0, .10], R: [[-.40, -.90, .10], [-.10, -.80, .60], [.06, -.76, .64]], L: jar(.46, -.18, .20) }, 'o'],
      [.16, { hips: [4, 4, 11], chest: [14, 14, 20], look: [2, 8, 36], root: [.22, -.26, -.02], kL: [.26, 0, .10], R: [[-.30, -.92, .20], [.10, -.86, .50], [.30, -.80, .52]], L: jar(.54, .12, .04) }, 'o'],
      [.30, { hips: [2, -8, -7], chest: [16, -10, -14], look: [2, -4, -16], root: [-.06, -.14, -.01], kL: [.10, 0, .10], R: [[-.70, -.70, .10], [-.60, -.74, .30], [-.60, -.70, .40]], L: NEST }, 's'],
      [.44, { hips: [1, -8, 0], chest: [13, -7, 8], look: [0, 0, 7], root: [.02, -.10, 0], kL: [.04, 0, .10], R: LOW }]]),
    // from behind: the back caves in, the front goes on without him; the jar comes first, he saves that, and the feet run after
    hurtB: sl(.54, [], [
      [.06, { hips: [-10, -8, 0], chest: [-14, -8, 0], look: [-34, 0, 0], root: [0, -.08, .16], kL: [.03, .04, .30], R: [[-.80, -.30, -.52], [-.60, -.50, -.62], [-.46, -.50, -.74]], L: jar(.44, -.14, .38) }, 'o'],
      [.16, { hips: [16, -6, 0], chest: [44, -6, 0], look: [10, 0, 0], root: [0, -.30, .32], kL: [.05, 0, .60], kR: [.05, .05, -.04], R: [[-.70, -.70, -.10], [-.50, -.80, .30], [-.30, -.80, .50]], L: jar(.46, -.16, .42) }, 'o'],
      [.34, { hips: [2, -8, -3], chest: [10, -8, 6], look: [-6, 0, -8], root: [-.03, -.12, .16], kL: [.03, 0, .36], kR: [.05, 0, -.02], R: LOW, L: NEST }]]),
    // from his left, where the jar is: it goes up out of the way at the end of a long arm, and so the ribs are bare and take the whole of it; he folds over there, and brings it down again last of all
    hurtL: sl(.54, [], [
      [.06, { hips: [0, -20, -10], chest: [10, -34, -24], look: [2, -10, -10], root: [-.12, -.07, -.03], kR: [.12, .03, -.10], R: [[-.94, -.10, .20], [-.84, -.40, .30], [-.76, -.56, .30]], L: jar(.56, .02, .10) }, 'o'],
      [.15, { hips: [4, -32, -12], chest: [24, -56, -16], look: [2, -26, -26], root: [-.26, -.32, -.05], kR: [.32, 0, -.12], R: [[-.90, .30, .20], [-.80, .56, .20], [-.76, .64, -.10]], L: jar(.52, .16, .04) }, 'o'],
      [.32, { hips: [2, -14, 4], chest: [14, -16, 12], look: [2, 0, 12], root: [-.06, -.14, -.02], kR: [.14, 0, -.10], R: LOW, L: jar(.56, -.12, .14) }]]),
    // from his right: the shoulder is knocked back behind him and takes him with it, and the head of the mace scrapes a hand's breadth over the floor
    hurtR: sl(.54, [], [
      [.05, { hips: [2, -22, 8], chest: [4, -52, 16], look: [0, -10, 4], root: [.09, -.08, -.02], kR: [.10, .04, -.16], R: [[-.70, -.50, -.50], [-.56, -.66, -.50], [-.44, -.76, -.46]], L: jar(.38, -.16, .28) }, 'o'],
      [.15, { hips: [8, -34, 12], chest: [24, -74, 18], look: [4, -10, 22], root: [.24, -.34, -.06], kL: [.32, 0, .16], kR: [.04, 0, -.26], R: [[-.66, -.74, -.10], [-.68, -.70, .20], [-.84, -.40, .36]], L: jar(.50, .06, .20) }, 'o'],
      [.31, { hips: [2, -4, -5], chest: [18, 6, -10], look: [4, 6, -12], root: [.05, -.16, .01], kL: [.14, 0, .12], kR: [.05, 0, -.12], R: DRAG, L: NEST }],
      [.43, { hips: [1, -8, 1], chest: [13, -8, 3], look: [0, 0, 4], root: [0, -.10, 0], kL: [.04, 0, .10], R: LOW }]]),
    // the belly is the ram: both arms go back out of its way, and he walks into them with it
    push: sl(.76, [[.15, 'whoosh'], [.26, 'cast']], [
      [.14, { hips: [10, -8, 0], chest: [30, -8, 0], look: [2, 0, 0], root: [0, -.18, -.14], kL: [.06, .05, .12], R: DRAG, L: AWAY }],
      [.26, { hips: [-16, -6, 0], chest: [-26, -6, 0], look: [-4, 0, 0], root: [0, -.16, .30], kL: [.08, 0, .52], kR: [.08, .05, -.12], R: [[-.70, -.40, -.60], [-.60, -.60, -.54], [-.50, -.66, -.56]], L: jar(.50, -.24, -.10) }, 's'],
      [.36, { hips: [-8, -8, 0], chest: [-6, -8, 4], look: [4, 0, 0], root: [0, -.20, .20], L: jar(.44, -.26, .10) }, 'o'],
      [.52, { hips: [6, -8, -3], chest: [24, -8, 6], look: [0, 0, -6], root: [-.02, -.20, .12], kL: [.04, 0, .32], kR: [.05, 0, -.12], R: LOW, L: NEST }]]),
    // he holds the jar up to the light and gives it one good shake, to see whether it is awake
    raise: sl(.92, [[.18, 'whoosh'], [.36, 'cast']], [
      [.17, { hips: [8, -4, -2], chest: [28, 4, 0], look: [10, 6, 0], root: [0, -.24, .02], kL: [.06, 0, .14], kR: [.07, 0, -.12], L: jar(.28, -.46, .30), R: LOW }],
      [.28, { hips: [-2, -6, 0], chest: [0, 4, -4], look: [-10, 10, 0], root: [.01, -.04, .02], L: { to: [.44, .16, .28], pole: [.9, -.4, 0], h: [0, .3, .95] } }, 'l'],
      [.36, { hips: [-6, -6, 3], chest: [-12, 4, -10], look: [-26, 14, 0], root: [.04, .03, .02], kR: [.04, .04, -.08], L: { to: [.40, .48, .20], pole: [.9, -.2, 0], h: [0, .3, .95] }, R: [[-.70, -.70, .10], [-.60, -.70, .40], [-.50, -.70, .50]] }, 'l'],
      [.46, { chest: [-10, 6, -4], look: [-24, 14, 0], L: { to: [.44, .38, .22], pole: [.9, -.2, 0], h: [0, .3, .95] } }, 's'],
      [.56, { chest: [-12, 2, -12], look: [-26, 14, 0], L: { to: [.38, .47, .20], pole: [.9, -.2, 0], h: [0, .3, .95] } }, 's'],
      [.74, { hips: [2, -8, -2], chest: [12, -4, 4], look: [-2, 6, 0], root: [-.02, -.12, .01], kR: [.04, 0, -.10], L: jar(.38, -.14, .32), R: LOW }]]),
    // he lets himself go: up, no bones for a moment, and down in a heap with the mace under both of them
    slam: sl(.94, [[.20, 'whoosh'], [.34, 'cast']], [
      [.19, { hips: [-5, -8, 0], chest: [-14, -12, 0], look: [-6, 0, 0], root: [0, .07, -.02], kL: [.07, .08, .10], kR: [.08, .06, -.10], R: { to: [-.36, .40, .16], pole: [-.9, .1, -.2], h: [-.30, .90, -.20] }, L: jar(.44, .06, .20) }],
      [.27, { hips: [6, -8, 0], chest: [16, -8, 0], look: [-2, 0, 0], root: [0, -.20, .04], kL: [.10, 0, .16], kR: [.12, 0, -.14], R: { to: [-.32, .14, .46], pole: [-.9, .1, -.2], h: [-.10, .66, .74] } }, 'l'],
      [.34, { hips: [16, -8, 0], chest: [46, -4, 0], look: [10, 0, 0], root: [0, -.54, .06], kL: [.16, 0, .18], kR: [.18, 0, -.14], R: { to: [-.20, -.46, .44], pole: [-.9, 0, -.2], h: [0, -.44, .90] }, L: jar(.46, -.16, .24) }, 'l'],
      [.44, { hips: [10, -8, 3], chest: [34, -6, -6], look: [2, 0, 6], root: [.03, -.42, .05], R: { to: [-.24, -.40, .44], pole: [-.9, 0, -.2], h: [0, -.36, .93] } }, 's'],
      [.55, { hips: [13, -8, -3], chest: [42, -4, 5], look: [6, 0, -5], root: [-.02, -.50, .05], R: { to: [-.20, -.46, .44], pole: [-.9, 0, -.2], h: [0, -.42, .90] }, L: jar(.42, -.24, .24) }, 's'],
      [.76, { hips: [4, -8, -1], chest: [18, -6, 0], look: [0, 0, 0], root: [0, -.20, .02], kL: [.05, 0, .12], kR: [.07, 0, -.11], R: LOW, L: NEST }]]),
    // it begins as a gulp, goes down, and comes up again as a noise; the mouth is only where it gets out, and it shakes him from the knees
    roar: sl(1.14, [[.19, 'roar'], [.34, 'cast']], [
      [.17, { hips: [10, -8, 0], chest: [38, -6, 0], look: [30, 0, 0], root: [0, -.28, -.04], kL: [.10, 0, .12], kR: [.12, 0, -.12], R: [[-.60, -.76, .20], [-.20, -.90, .36], [-.10, -.80, .60]], L: jar(.36, -.36, .26) }],
      [.34, { hips: [-8, -6, 0], chest: [-20, -2, 0], look: [-22, 0, 0], root: [0, -.04, .08], R: [[-.86, -.36, -.30], [-.80, -.50, .20], [-.76, -.60, .20]], L: jar(.52, -.16, .06), jaw: [26, 0, 0] }, 's'],
      [.44, { chest: [-16, 3, 5], look: [-18, 4, -5], root: [.02, -.08, .08], jaw: [20, 0, 0] }, 's'], [.53, { chest: [-20, -4, -5], look: [-22, -4, 5], root: [-.02, -.05, .08], jaw: [28, 0, 0] }, 's'], [.62, { chest: [-15, 3, 4], look: [-18, 3, -4], root: [.02, -.10, .07], jaw: [20, 0, 0] }, 's'], [.71, { chest: [-14, -3, -4], look: [-16, -3, 4], root: [-.01, -.08, .06], jaw: [24, 0, 0] }, 's'],
      [.92, { hips: [5, -8, -2], chest: [24, -6, 3], look: [6, 0, 0], root: [0, -.18, .02], kL: [.05, 0, .11], kR: [.07, 0, -.11], R: LOW, L: NEST, jaw: [2, 0, 0] }]]),
    // the flask goes in, glass and all: he throws it back, holds the lid on with his chin, and it goes down him in one lump
    drink: sl(.86, [[.30, 'cast']], [
      [.13, { hips: [4, -12, -2], chest: [16, -20, 0], look: [16, -10, 0], root: [-.03, -.12, 0], R: { to: [-.24, -.18, .30], pole: [-.9, -.3, 0], h: [.3, .8, .4] }, L: NEST }],
      [.27, { hips: [-5, -8, 0], chest: [-12, -14, 0], look: [-34, -4, 0], root: [0, -.03, -.04], R: { to: [-.06, .22, .28], pole: [-.9, .2, 0], h: [.4, .8, .3] }, jaw: [24, 0, 0] }, 's'],
      [.38, { chest: [-14, -10, 0], look: [-38, 0, 0], R: { to: [-.05, .27, .24], pole: [-.9, .3, 0], h: [.5, .7, .3] }, jaw: [28, 0, 0] }],
      [.50, { hips: [4, -8, 0], chest: [20, -6, 0], look: [34, 0, 0], root: [0, -.12, 0], R: { to: [-.34, -.04, .30], pole: [-.9, 0, 0], h: [0, .5, .8] }, jaw: [0, 0, 0] }, 's'],
      [.62, { hips: [-6, -8, 0], chest: [-2, -8, 4], look: [4, 0, -6], root: [0, -.05, .04], R: LOW }, 's'],
      [.73, { hips: [4, -8, -1], chest: [18, -8, -2], look: [2, 0, 4], root: [0, -.13, .01] }, 's']], { gone: { R: [.08, .56] } }),
    // he does not know how it is done; he has seen it done. The jar is set down before him, he folds up behind it, and waits to see what happens
    pray: sl(2.20, [[.90, 'cast']], [
      [.36, { hips: [14, -8, 0], chest: [40, -4, 0], look: [20, 4, 0], root: [0, -.46, -.04], kL: [.14, 0, .16], kR: [.16, .06, -.20], L: jar(.22, -.46, .42), R: { to: [-.30, -.46, .26], pole: [-.9, 0, -.2], h: [-.30, -.20, .93] } }],
      [.80, { hips: [22, -6, 0], chest: [62, 0, 0], look: [36, 0, 0], root: [0, -.60, -.10], kR: [.18, .10, -.26], L: jar(.12, -.50, .42), R: { to: [-.26, -.50, .34], pole: [-.9, 0, -.2], h: [.30, -.10, .95] } }],
      [1.10, { chest: [66, 2, 3], look: [40, 6, 8], root: [0, -.62, -.10] }],
      [1.36, { chest: [56, -2, -3], look: [6, -4, -10], root: [0, -.58, -.09] }],
      [1.62, { chest: [60, 0, 0], look: [30, 0, 0], root: [0, -.60, -.09] }],
      [1.90, { hips: [8, -8, -1], chest: [28, -6, 0], look: [4, 0, 0], root: [0, -.30, -.03], kL: [.06, 0, .12], kR: [.08, .03, -.14], L: NEST, R: LOW }]]),
    // a heap in a coat, and out of it comes a head and looks whether anybody has seen. Then it fills up from the bottom: the belly, sinking back once, the shoulders, the weight goes over the front boot, and he is up; the head has to be shaken into place
    wake: sl(2.60, [], [
      [0, { hips: [26, -6, 0], chest: [74, 0, 6], look: [84, 0, 10], root: [0, -.64, -.04], kL: [.18, 0, .18], kR: [.20, .08, -.18], L: jar(.34, -.40, .24), R: { to: [-.36, -.44, .12], pole: [-.9, 0, -.3], h: [-.40, -.30, .86] } }],
      [.22, { look: [80, 0, 10], root: [0, -.65, -.04] }], [.50, { chest: [66, 0, 4], look: [4, 14, 12], root: [0, -.62, -.04] }], [.74, { chest: [66, -6, 0], look: [6, -24, -8], root: [0, -.61, -.03] }],
      [.94, { hips: [8, -6, 0], chest: [48, 4, -10], look: [-4, 0, 6], root: [.03, -.46, .04], kR: [.18, .04, -.16], L: jar(.46, -.20, .20) }, 's'],
      [1.12, { hips: [14, -6, 2], chest: [54, 2, -4], look: [4, 0, -6], root: [.01, -.52, .01] }, 's'],
      [1.36, { hips: [10, -8, -1], chest: [40, -4, 3], look: [-4, 0, 4], root: [.04, -.36, .16], kL: [.08, 0, .20], kR: [.10, 0, -.14], L: NEST, R: LOW }, 's'],
      [1.70, { hips: [-3, -8, 0], chest: [4, -8, 0], look: [-20, 0, -4], root: [0, -.03, .02], kL: [.04, 0, .10] }, 's'],
      [1.88, { chest: [10, -4, 4], look: [0, 16, 8], root: [0, -.07, .01] }, 's'], [2.02, { chest: [11, -10, -3], look: [0, -14, -8] }, 's'], [2.18, { chest: [13, -8, 2], look: [0, 6, 3], root: [0, -.08, 0] }, 's']], { full: true, out: .6 }),
    // he pours himself along the floor: chest on his knees, both arms left behind
    dash: sl(.38, [[.02, 'whoosh']], [
      [.06, { hips: [22, -4, 0], chest: [58, -4, 0], look: [-2, 0, 0], root: [0, -.36, .10], kL: [.07, 0, .30], kR: [.08, .04, -.24], R: [[-.60, -.40, -.70], [-.50, -.40, -.76], [-.40, -.40, -.82]], L: jar(.44, -.16, -.10) }, 'o'],
      [.24, { hips: [18, -6, 3], chest: [50, -6, -5], root: [.01, -.31, .13], R: [[-.60, -.56, -.56], [-.44, -.64, -.62], [-.30, -.64, -.70]], L: jar(.42, -.22, .04) }]], { fade: .04 }),
    // a drop, let go: gathered on the floor, drawn long on the way up, round at the top with everything tucked in, and flat where he lands
    leap: sl(.98, [[.10, 'jump'], [.58, 'hit']], [
      [.09, { hips: [18, -8, 0], chest: [52, -6, 0], look: [-2, 0, 0], root: [0, -.46, -.04], kL: [.10, 0, .12], kR: [.12, 0, -.10], R: DRAG, L: AWAY }],
      [.20, { hips: [-4, -8, 0], chest: [-6, -6, 0], look: [-6, 0, 0], root: [0, .14, .06], kL: [.05, .10, .02], kR: [.06, .06, -.20], R: [[-.60, .70, .40], [-.40, .90, .10], [-.30, .94, -.10]], L: jar(.48, .06, .16) }, 's'],
      [.38, { hips: [18, -8, 0], chest: [48, -4, 0], look: [18, 0, 0], root: [0, .10, .02], kL: [.12, .56, .20], kR: [.14, .52, .06], R: [[-.70, -.10, .70], [-.30, -.40, .86], [-.10, .20, .97]], L: jar(.36, -.36, .30) }, 's'],
      [.54, { hips: [6, -8, 0], chest: [20, -4, 0], look: [12, 0, 0], root: [0, -.02, .02], kL: [.16, .18, .20], kR: [.18, .16, -.08], R: [[-.80, .30, .50], [-.60, .66, .44], [-.50, .84, .20]], L: jar(.48, .02, .22) }, 's'],
      [.63, { hips: [18, -8, 0], chest: [50, -4, 0], look: [4, 0, 0], root: [0, -.60, .02], kL: [.22, 0, .20], kR: [.24, 0, -.12], R: [[-.60, -.40, .70], [-.40, -.60, .70], [-.40, -.50, .77]], L: jar(.48, -.14, .26) }, 'l'],
      [.73, { hips: [6, -8, 3], chest: [26, -6, -5], look: [0, 0, 6], root: [.02, -.34, .02], kL: [.16, 0, .16], kR: [.18, 0, -.11] }, 's'],
      [.84, { hips: [8, -8, -2], chest: [30, -6, 4], look: [2, 0, -4], root: [-.01, -.36, .02], kL: [.08, 0, .13], kR: [.10, 0, -.10], R: LOW, L: NEST }, 's']], { full: true }),
    // the mace has him by the arm and he has the jar by the ear: they fly round him on opposite sides, now the one low and the other high, and he wades after them from knee to knee
    whirl: { ...sl(.74, [], [
      [.01, { hips: [6, -10, 6], chest: [14, -20, 12], look: [6, -20, 0], root: [.05, -.26, 0], kL: [.16, 0, .10], kR: [.12, .16, -.10], R: [[-.94, -.10, .10], [-.96, .10, 0], [-.96, .20, -.10]], L: jar(.54, -.36, .06) }],
      [.185, { hips: [12, -6, -5], chest: [30, -14, -10], look: [14, -24, 0], root: [-.04, -.40, 0], kL: [.12, .16, .10], kR: [.18, 0, -.10], R: [[-.86, -.46, .06], [-.88, -.46, -.10], [-.90, -.36, -.20]], L: jar(.56, -.14, .08) }, 's'],
      [.37, { hips: [2, -10, 7], chest: [8, -20, 14], look: [2, -18, 0], root: [.05, -.20, 0], kL: [.16, 0, -.08], kR: [.12, .20, .10], R: [[-.92, .10, .14], [-.94, .24, 0], [-.94, .30, -.10]], L: jar(.52, -.42, .04) }, 's'],
      [.555, { hips: [13, -6, -6], chest: [32, -14, -12], look: [16, -24, 0], root: [-.04, -.42, 0], kL: [.12, .18, -.10], kR: [.18, 0, .10], R: [[-.82, -.54, .06], [-.84, -.54, -.10], [-.88, -.44, -.20]], L: jar(.56, -.10, .10) }, 's'],
      [.74, { hips: [6, -10, 6], chest: [14, -20, 12], look: [6, -20, 0], root: [.05, -.26, 0], kL: [.16, 0, .10], kR: [.12, .16, -.10], R: [[-.94, -.10, .10], [-.96, .10, 0], [-.96, .20, -.10]], L: jar(.54, -.36, .06) }, 's']], { loop: true, stay: true, slide: true, fade: .12 }) },
    // it wrings him: he holds the jar low against his belly with both arms, and what is in it comes up in gulps, and at every gulp the whole of him swells and sinks
    channel: { ...sl(1, [[.10, 'cast']], [
      [.01, { hips: [4, -8, 2], chest: [22, -8, 3], look: [2, 0, 0], root: [0, -.26, .02], kL: [.10, 0, .20], kR: [.12, 0, -.16], R: { to: [-.10, -.32, .44], pole: [-.9, -.2, -.2], h: [.30, -.60, .74] }, L: jar(.18, -.26, .46) }],
      [.24, { hips: [-5, -4, -3], chest: [-2, -2, -5], look: [-8, 0, 0], root: [.02, -.10, -.08], R: { to: [-.14, -.20, .42], pole: [-.9, -.1, -.2], h: [.20, -.50, .84] }, L: jar(.18, -.12, .46) }, 's'],
      [.50, { hips: [6, -12, 2], chest: [28, -16, 4], look: [6, 0, 0], root: [-.03, -.32, .04], R: { to: [-.10, -.36, .42], pole: [-.9, -.2, -.2], h: [.30, -.60, .74] }, L: jar(.18, -.32, .44) }, 's'],
      [.76, { hips: [-4, -10, -2], chest: [2, -12, -4], look: [-8, 0, 0], root: [-.03, -.13, -.06], R: { to: [-.16, -.20, .42], pole: [-.9, -.1, -.2], h: [.20, -.50, .84] }, L: jar(.20, -.10, .46) }, 's'],
      [1, { hips: [4, -8, 2], chest: [22, -8, 3], look: [2, 0, 0], root: [0, -.26, .02], R: { to: [-.10, -.32, .44], pole: [-.9, -.2, -.2], h: [.30, -.60, .74] }, L: jar(.18, -.26, .46) }, 's']], { loop: true, stay: true, fade: .14 }) },
    // the knees go, the head goes after them; the jar and the mace fall out of his hands and he lies down round himself, and rolls on to his back with his face to the sky
    die: act('great/death2', [[0, .05], [.42, .55], [.84, 1.05], [1.12, 1.45], [1.38, 1.74], [2.0, 2.55]], [[1.18, 'fall']], { hold: true, full: true, fade: .12, late: { neck: 1.12, head: 1.20 }, keys: [[.22, { aL: [.80, -.58, .10], fL: [.44, -.50, .74], aR: [.70, -.70, -.10], fR: [.50, -.80, .30], hR: [.40, -.80, .40] }], [.55, { aL: [.76, -.64, .06], fL: [.56, -.74, .36], aR: [.62, -.78, .06], fR: [.40, -.90, .16], hR: [.40, -.60, .70] }], [.80, { aL: [.66, -.74, .20], fL: [.44, -.80, .40], aR: [.56, -.82, .14], fR: [.30, -.90, .30], hR: [.30, -.50, .80] }], [1.20, { neck: [-4, 0, 0], head: [4, -2, 0] }], [1.25, { aL: [.44, -.40, .80], fL: [-.10, -.30, .94], aR: [.10, -.50, .86], fR: [-.30, -.60, .74] }], [1.62, { neck: [-4, -7, 0], head: [2, -12, 4] }, 's']] }),
  },
  skills: {
    // down on one knee beside the place, the arm with the jar as long as it will go, the head of the mace set on the ground and the haft in his fist like a stick, so that he does not go in after it; and he jogs it until it slops over
    'Slime Pool': sl(1.04, [[.20, 'whoosh'], [.40, 'cast']], [
      [.18, { hips: [2, -14, 3], chest: [6, -18, 8], look: [16, 0, 0], root: [.02, -.12, -.03], kL: [.06, 0, .18], L: jar(.44, -.04, .30), R: [[-.80, -.56, .20], [-.66, -.60, .44], [-.40, -.86, .30]] }],
      [.40, { hips: [18, -8, -6], chest: [50, -8, -12], look: [14, 8, 0], root: [.10, -.58, .06], kL: [.12, 0, .36], kR: [.10, .10, -.34], L: { to: [.40, -.40, .46], pole: [.9, .3, -.1], h: [0, .3, .95] }, R: { to: [-.48, -.24, .20], pole: [-.8, .3, -.4], h: [-.16, -.98, .10] } }, 's'],
      [.49, { chest: [44, -6, -8], root: [.09, -.53, .05], L: { to: [.42, -.30, .46], pole: [.9, .3, -.1], h: [0, .3, .95] }, R: { to: [-.48, -.29, .20], pole: [-.8, .3, -.4], h: [-.16, -.98, .10] } }, 's'], [.57, { chest: [54, -10, -14], root: [.11, -.60, .07], L: { to: [.40, -.44, .46], pole: [.9, .3, -.1], h: [0, .3, .95] }, R: { to: [-.48, -.22, .20], pole: [-.8, .3, -.4], h: [-.16, -.98, .10] } }, 's'], [.65, { chest: [42, -4, -8], root: [.08, -.50, .04], L: { to: [.42, -.30, .44], pole: [.9, .3, -.1], h: [0, .3, .95] }, R: { to: [-.48, -.31, .20], pole: [-.8, .3, -.4], h: [-.16, -.98, .10] } }, 's'],
      [.86, { hips: [2, -8, -2], chest: [16, -8, 3], look: [6, 6, 0], root: [-.02, -.14, .02], kL: [.03, 0, .16], kR: [.05, 0, -.12], L: NEST, R: LOW }, 's']]),
    // he puts the mace flat on the floor behind him and shoves with it as with a broom, two long shoves with the whole of his weight, and the floor goes off in front of it
    'Ooze Wave': sl(1.04, [[.19, 'whoosh'], [.38, 'cast']], [
      [.17, { hips: [10, -30, -3], chest: [34, -58, 6], look: [4, 0, 0], root: [-.05, -.36, -.14], kL: [.08, 0, .10], kR: [.10, 0, -.26], R: [[-.56, -.70, -.44], [-.46, -.80, -.38], [-.60, -.60, -.50]], L: NEST }],
      [.29, { hips: [18, -6, 0], chest: [50, -20, 0], look: [-4, 0, 0], root: [0, -.50, .06], kL: [.10, 0, .44], R: [[-.60, -.76, .24], [-.50, -.80, .30], [-.66, -.60, .44]], L: jar(.46, -.30, .02) }, 'l'],
      [.38, { hips: [24, 14, 0], chest: [64, 26, -6], look: [-2, 0, 0], root: [.02, -.54, .24], kL: [.10, 0, .60], kR: [.10, .08, -.36], R: [[-.30, -.40, .86], [-.20, -.50, .84], [-.10, -.44, .90]], L: jar(.48, -.20, -.10) }, 'l'],
      [.50, { hips: [20, 6, 0], chest: [52, 12, -4], root: [.01, -.50, .16], R: [[-.40, -.64, .66], [-.30, -.70, .66], [-.24, -.50, .83]] }, 's'],
      [.62, { hips: [25, 18, 2], chest: [66, 34, -8], look: [-8, -4, 0], root: [.03, -.51, .24], kL: [.10, 0, .64], R: [[-.24, -.34, .91], [-.10, -.44, .90], [0, -.40, .92]], L: jar(.50, -.12, -.16) }, 's'],
      [.84, { hips: [8, -6, -2], chest: [26, -6, 3], look: [0, 0, 0], root: [0, -.26, .10], kL: [.05, 0, .28], kR: [.06, 0, -.14], R: [[-.60, -.76, .24], [-.50, -.74, .44], [-.44, -.60, .66]], L: NEST }, 's']], { full: true }),
    // he hangs a piece of himself up there, stretching for it, and stands underneath with his hand out to feel whether it has started
    'Acid Rain': sl(1.22, [[.23, 'whoosh'], [.44, 'cast']], [
      [.22, { hips: [10, -6, 0], chest: [34, 2, 0], look: [18, 0, 0], root: [0, -.32, 0], kL: [.05, 0, .14], R: [[-.50, -.84, .20], [-.10, -.90, .40], [0, -.60, .80]], L: NEST }],
      [.34, { hips: [0, -4, 0], chest: [2, 8, 0], look: [-14, 0, 0], root: [0, -.04, .02], R: [[-.80, .10, .58], [-.60, .50, .60], [-.60, .60, .50]], L: AWAY }, 'l'],
      [.44, { hips: [-8, 0, 0], chest: [-18, 14, 8], look: [-34, 0, 0], root: [-.03, .07, .03], kL: [.04, .05, .14], kR: [.05, .06, -.08], R: [[-.36, .92, .16], [-.14, .98, .10], [-.10, .97, .20]] }, 'l'],
      [.62, { hips: [-2, -8, -3], chest: [-2, -4, 4], look: [-36, 6, 0], root: [-.04, -.06, 0], kL: [.03, 0, .12], kR: [.05, 0, -.10], R: [[-.74, .44, .50], [-.60, .70, .40], [-.66, .60, .44]] }, 's'],
      [.86, { hips: [2, -10, -3], chest: [8, -12, 6], look: [-30, -8, 6], root: [-.05, -.12, -.01], R: [[-.70, -.30, .64], [-.50, .10, .86], [-.50, -.10, .86]], L: jar(.34, -.20, .40) }],
      [1.02, { chest: [12, -8, 0], look: [4, 0, -4], root: [0, -.10, 0], R: LOW, L: NEST }, 's']]),
    // block by block: he sets one down with both arms, and gives it a pat, and another, so that they stand in a row
    'Gelatinous Wall': sl(1.14, [[.21, 'whoosh'], [.42, 'cast']], [
      [.20, { hips: [-3, 14, 0], chest: [-6, 30, 0], look: [0, -10, 0], root: [.05, -.02, -.02], kL: [.10, 0, .12], kR: [.08, .03, -.10], L: { to: [.46, .10, .34], pole: [.9, -.3, 0], h: [0, .3, .95] }, R: { to: [-.18, .06, .50], pole: [-.9, -.3, 0], h: [.2, .9, .2] } }],
      [.32, { hips: [12, 14, 0], chest: [34, 24, 0], look: [14, 0, 0], root: [.06, -.34, .04], L: { to: [.40, -.28, .42], pole: [.9, -.1, 0], h: [0, .3, .95] }, R: { to: [-.10, -.26, .56], pole: [-.9, -.1, 0], h: [.2, .3, .9] } }, 'l'],
      [.42, { hips: [15, 2, 0], chest: [42, 0, 0], look: [12, 0, 0], root: [0, -.46, .05], L: { to: [.40, -.40, .40], pole: [.9, -.1, 0], h: [0, .3, .95] }, R: { to: [-.32, -.40, .46], pole: [-.9, -.1, 0], h: [0, .1, .99] } }, 'l'],
      [.54, { hips: [10, -12, 0], chest: [28, -22, 0], look: [10, 0, 0], root: [-.05, -.32, .03], R: { to: [-.38, -.14, .46], pole: [-.9, -.1, 0], h: [-.1, .4, .9] }, L: jar(.36, -.30, .32) }, 's'],
      [.64, { hips: [14, -16, 0], chest: [38, -30, 0], look: [12, 0, 0], root: [-.07, -.42, .04], R: { to: [-.42, -.42, .42], pole: [-.9, -.1, 0], h: [-.1, .1, .99] } }, 'l'],
      [.80, { hips: [2, -10, -3], chest: [14, -12, 4], look: [0, 10, 0], root: [-.04, -.14, -.02], kL: [.04, 0, .11], kR: [.06, 0, -.11], R: LOW, L: NEST }, 's']]),
    // it comes from a long way down. The jar hugged to the belly, a swallow the wrong way round, and out with it, at them; he has set the head of the mace on the floor out to his right and hangs on the haft as on a post, or it would throw him over. It comes in heaves: each time he hauls the jar in to his belly, winds up from the hip and throws it out again with the whole trunk behind it, to the left, to the right, always lower, and the last of them shoves him back a step
    'Sludge Beam': sl(2.40, [[.14, 'whoosh'], [.30, 'cast']], [
      [.14, { hips: [8, -26, 0], chest: [30, -38, 0], look: [14, 0, 0], root: [-.02, -.30, -.12], kL: [.07, 0, .18], kR: [.10, 0, -.22], R: { to: STICK[0], ...POST }, L: jar(.36, -.36, .22) }],
      [.30, { hips: [2, -2, 0], chest: [6, 0, 0], look: [-2, 0, 0], root: [0, -.30, .12], kL: [.11, 0, .44], kR: [.12, .04, -.32], R: { to: STICK[1], ...POST }, L: jar(.32, -.12, .54), jaw: [30, 0, 0] }, 's'],
      ...[[.50, -1, -.34, 14, .9, 0], [.70, 1, -.34, 18, 1, 0], [.92, -1, -.36, -16, 1, 0], [1.12, 1, -.42, -20, 1.1, 0], [1.34, -1, -.38, 18, 1.1, 0], [1.54, 1, -.46, 22, 1.2, 0], [1.76, -1, -.38, -14, 1.2, 1], [1.98, 1, -.47, -10, 1.3, 1]].map(([t, out, y, w, k, b], i) => [t, { hips: [out > 0 ? 9 * k : -7 * k, w * .5, w * .12], chest: [out > 0 ? 24 * k : -17 * k, w, -w * .3], look: [out > 0 ? 6 : -8, w * .4, w * .2], root: [w * .004, y, (out > 0 ? .16 : -.10) - b * .20], kL: [.11, b && out < 0 ? .06 : 0, b ? .22 : .44], kR: [.13, 0, b ? -.46 : -.32], jaw: [out > 0 ? 30 : 12, 0, 0], R: { to: STICK[i + 2], ...POST }, L: jar((out > 0 ? .32 : .42) + w * .004, out > 0 ? -.12 : -.32, out > 0 ? .54 : .28) }, 's']),
      [2.18, { hips: [8, -8, -2], chest: [32, -10, 3], look: [34, 0, 0], root: [0, -.30, -.10], kL: [.06, 0, .10], kR: [.08, 0, -.28], jaw: [4, 0, 0], R: LOW, L: jar(.40, -.34, .28) }, 's']], { strain: 99 }),
    // one great round with the jar, at the whole length of the arm: from the left hip along the floor before him, over to the right, up over his head and down again on the left, and the heavy trunk goes after it and the weight from one foot to the other; what is in it comes over the edge and stays up in the air. The mace swings the other way round, as it must
    'Viscous Orbs': sl(1.04, [[.11, 'whoosh'], [.34, 'cast']], [
      [.10, { hips: [2, 14, 6], chest: [14, 34, 14], look: [16, 26, 8], root: [.08, -.20, -.03], kL: [.16, 0, .08], kR: [.16, 0, -.08], L: jar(.52, -.38, .02), R: { to: [-.20, -.42, .34], pole: [-.9, -.2, -.3], h: [-.10, -.90, .40] } }],
      [.19, { hips: [8, 0, 0], chest: [32, 2, 0], look: [16, 0, 0], root: [.0, -.32, .02], L: jar(.22, -.40, .52), R: [[-.70, -.70, .10], [-.66, -.74, .0], [-.60, -.70, -.30]] }, 's'],
      [.27, { hips: [2, -22, -6], chest: [14, -46, -14], look: [2, -20, -6], root: [-.09, -.22, .02], L: jar(-.16, -.16, .56), R: [[-.80, -.50, -.34], [-.74, -.50, -.44], [-.66, -.36, -.66]] }, 's'],
      [.345, { hips: [-5, -8, 0], chest: [-12, -14, 0], look: [-14, 0, 0], root: [-.02, .03, .0], L: jar(.12, .36, .34), R: [[-.86, -.44, -.24], [-.80, -.54, -.24], [-.76, -.50, -.40]] }, 's'],
      [.45, { hips: [-2, 14, 6], chest: [-4, 30, 14], look: [-8, 24, 8], root: [.09, -.08, -.02], L: jar(.54, .12, .10), R: [[-.70, -.66, .28], [-.60, -.66, .44], [-.44, -.60, .66]] }, 's'],
      [.58, { hips: [2, 18, 5], chest: [12, 38, 10], look: [12, 26, 6], root: [.08, -.20, -.03], L: jar(.52, -.34, -.04), R: { to: [-.18, -.40, .36], pole: [-.9, -.2, -.3], h: [-.06, -.86, .50] } }, 's'],
      [.76, { hips: [4, -14, -2], chest: [18, -18, -4], look: [8, 0, 0], root: [-.03, -.18, .01], kL: [.08, 0, .08], kR: [.09, 0, -.08], L: jar(.26, -.32, .36), R: LOW }, 's']]),
    // he puts his ear to the floor; he knows that rattle. Up on one knee, the mace upside down in his fist, and he stabs the crust with it; and gets himself out of the way, sideways, his back to it, the jar in his lap
    'Acid Geyser': sl(1.02, [[.16, 'whoosh'], [.32, 'cast']], [
      [.13, { hips: [20, -14, 0], chest: [60, -26, 0], look: [36, -34, 24], root: [0, -.60, .04], kL: [.10, 0, .24], kR: [.10, .06, -.26], R: { to: [-.46, -.30, .20], pole: [-.9, .3, -.3], h: [-.10, -.90, .40] }, L: jar(.40, -.36, .10) }],
      [.23, { hips: [2, -20, 0], chest: [8, -30, 0], look: [12, 0, 0], root: [0, -.30, .02], R: { to: [-.36, .16, .30], pole: [-.9, .4, -.2], h: [0, -.98, .10] }, L: AWAY }, 's'],
      [.32, { hips: [20, 0, 0], chest: [54, 6, 0], look: [22, 0, 0], root: [.01, -.54, .12], kL: [.10, 0, .36], R: { to: [-.20, -.34, .50], pole: [-.9, .4, -.2], h: [.04, -.98, .10] } }, 'l'],
      [.38, { root: [.01, -.57, .12], chest: [57, 6, 0] }, 'l'],
      [.54, { hips: [6, 54, -6], chest: [22, 88, -12], look: [-4, 40, 0], root: [.16, -.40, -.16], kL: [.24, 0, .04], kR: [.04, 0, .06], R: [[-.60, -.70, -.40], [-.50, -.80, -.30], [-.50, -.76, -.40]], L: { to: [.44, -.26, -.04], pole: [.9, -.3, -.6], h: [0, .3, .95] } }, 's'],
      [.66, { hips: [8, 56, -6], chest: [28, 92, -14], look: [-10, 26, 0], root: [.17, -.44, -.17] }, 's'],
      [.84, { hips: [2, 6, -2], chest: [16, 8, 3], look: [-4, 0, -4], root: [.03, -.16, -.04], kL: [.06, 0, .10], kR: [.05, 0, -.12], R: LOW, L: NEST }, 's']], { full: true }),
    // a whole harbour, out of one jar: he fetches it from behind his right hip and pours it round him at the height of his knees, from wall to wall, one long pull from the right boot to the left, the mace flung out behind to hold him; and when it is out it goes on pulling, and he wades two steps after it
    'Primordial Flood': sl(1.62, [[.20, 'whoosh'], [.40, 'cast']], [
      [.18, { hips: [8, -46, 6], chest: [28, -84, 10], look: [14, -40, 0], root: [-.18, -.34, -.10], kL: [.10, 0, .06], kR: [.26, 0, -.12], L: { to: [-.18, -.38, .34], pole: [.6, -.5, .6], h: [0, .3, .95] }, R: [[-.60, -.60, -.50], [-.70, -.50, -.50], [-.70, -.30, -.60]] }],
      [.30, { hips: [14, -44, 6], chest: [44, -80, 12], look: [26, -30, 0], root: [-.24, -.56, -.06], kL: [.20, 0, .10], kR: [.32, 0, -.10], L: { to: [-.10, -.46, .40], pole: [.6, -.4, .6], h: [0, .3, .95] } }, 's'],
      [.42, { hips: [18, -20, 2], chest: [54, -30, 4], look: [24, 0, 0], root: [-.10, -.62, .06], kL: [.30, 0, .16], L: { to: [.12, -.44, .56], pole: [.9, -.1, .2], h: [0, .3, .95] }, R: [[-.80, -.30, -.50], [-.86, -.20, -.44], [-.86, 0, -.50]] }, 'l'],
      [.55, { hips: [18, 14, -4], chest: [52, 34, -8], look: [18, 30, 0], root: [.10, -.60, .08], kL: [.36, 0, .16], L: { to: [.38, -.40, .52], pole: [.9, 0, 0], h: [0, .3, .95] }, R: [[-.90, 0, -.40], [-.90, .14, -.40], [-.86, .30, -.40]] }, 'l'],
      [.72, { hips: [14, 46, -8], chest: [40, 88, -16], look: [10, 60, 0], root: [.26, -.52, .02], kR: [.30, .04, -.06], L: { to: [.52, -.34, .34], pole: [.9, .1, -.2], h: [0, .3, .95] }, R: [[-.92, .10, -.36], [-.90, .26, -.34], [-.84, .44, -.30]] }, 'l'],
      [.90, { hips: [6, 52, -4], chest: [20, 96, -8], look: [0, 40, 0], root: [.30, -.34, .04], kL: [.40, 0, .22], kR: [.16, .10, .10], L: { to: [.54, -.24, .32], pole: [.9, .1, -.2], h: [0, .3, .95] }, R: [[-.86, -.30, -.40], [-.84, -.40, -.36], [-.80, -.40, -.44]] }, 's'],
      [1.08, { hips: [10, 26, 4], chest: [34, 46, 8], look: [10, 10, 0], root: [.16, -.42, .10], kL: [.30, 0, .20], kR: [.06, 0, .10], L: jar(.44, -.34, .30) }, 's'],
      [1.26, { hips: [0, 0, -4], chest: [6, 0, -8], look: [-6, 0, 0], root: [.04, -.12, .06], kL: [.12, 0, .20], kR: [.06, 0, -.06], R: DRAG, L: AWAY }, 's'],
      [1.44, { hips: [2, -8, 0], chest: [16, -8, 3], look: [2, 0, 3], root: [0, -.14, .02], kL: [.05, 0, .12], kR: [.06, 0, -.10], R: LOW, L: NEST }, 's']], { full: true }),
    // a bubble, a gulp, and there is one more of him: his fist goes round his own belly to help it up, he goes down on the right knee, and the jar with him till it all but stands on the floor, and it is spat out there like a cherry stone
    'Spawn Slimeling': sl(1.02, [[.21, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [-5, -8, 0], chest: [-14, -8, 0], look: [-6, 0, 0], root: [0, -.02, -.05], R: { to: [-.16, -.34, .30], pole: [-.9, -.1, -.3], h: [-.50, -.80, .34] }, L: NEST, jaw: [4, 0, 0] }],
      [.29, { hips: [-9, -8, 0], chest: [-24, -8, 3], look: [16, 0, 0], root: [0, .02, -.07], R: { to: [-.14, -.20, .28], pole: [-.9, .1, -.3], h: [-.50, -.80, .34] }, jaw: [0, 0, 0] }, 's'],
      [.36, { hips: [6, -8, 0], chest: [18, -6, 0], look: [10, 0, 0], root: [0, -.16, .08], jaw: [20, 0, 0] }, 'l'],
      [.42, { hips: [16, -8, 0], chest: [48, -2, 0], look: [20, 0, 0], root: [0, -.50, .12], kL: [.05, 0, .32], kR: [.05, .07, -.36], L: jar(.30, -.52, .34), R: [[-.84, -.40, -.30], [-.76, -.50, -.40], [-.70, -.30, -.64]], jaw: [30, 0, 0] }, 'l'],
      [.62, { hips: [14, -8, -2], chest: [44, 4, 5], look: [24, 6, 12], root: [-.02, -.54, .10], jaw: [6, 0, 0], L: jar(.32, -.54, .30), R: [[-.80, -.50, -.34], [-.70, -.60, -.40], [-.60, -.44, -.66]] }, 's'],
      [.84, { hips: [3, -8, 0], chest: [18, -8, -2], look: [10, 0, -4], root: [0, -.18, .03], kL: [.03, 0, .16], kR: [.04, .04, -.18], jaw: [0, 0, 0], L: NEST, R: LOW }]]),
    // the threads take hold, the middle goes narrow: down on his heels, both fists together in front of his belly, and he tears himself in two along the floor, and looks from the one to the other
    'Mitosis': sl(1.26, [[.21, 'whoosh'], [.42, 'cast']], [
      [.20, { hips: [12, -8, 0], chest: [40, -8, 0], look: [40, 0, 0], root: [0, -.40, 0], kL: [.02, 0, .08], kR: [.03, 0, -.06], R: { to: [-.04, -.34, .36], pole: [-.9, .2, -.2], h: [.50, -.70, .50] }, L: { to: [.12, -.36, .34], pole: [.9, .2, -.2], h: [0, .3, .95] } }],
      [.33, { hips: [14, -4, 3], chest: [46, -4, 6], look: [44, 0, 0], root: [0, -.48, 0], kL: [.16, 0, .08], kR: [.18, 0, -.06], R: { to: [-.12, -.42, .38], pole: [-.9, .3, -.2], h: [-.10, -.80, .56] }, L: { to: [.20, -.42, .36], pole: [.9, .3, -.2], h: [0, .3, .95] } }, 's'],
      [.42, { hips: [14, -8, -2], chest: [44, -8, -4], look: [18, 0, 0], root: [0, -.56, 0], kL: [.34, 0, .06], kR: [.36, 0, -.06], R: [[-.80, -.56, .10], [-.84, -.50, .10], [-.90, -.40, .10]], L: jar(.54, -.36, .12) }, 'l'],
      [.60, { hips: [10, 6, -8], chest: [32, 20, -16], look: [16, 44, 0], root: [.12, -.48, 0], R: [[-.86, -.40, .10], [-.90, -.36, .16], [-.90, -.30, .30]] }, 's'],
      [.82, { hips: [10, -20, 8], chest: [32, -34, 16], look: [18, -44, 0], root: [-.13, -.48, 0], L: jar(.52, -.28, .16), R: [[-.80, -.60, .10], [-.80, -.60, .14], [-.80, -.50, .30]] }],
      [1.04, { hips: [2, -8, 0], chest: [14, -8, 0], look: [0, 0, 0], root: [0, -.14, 0], kL: [.06, 0, .10], kR: [.08, 0, -.10], L: NEST, R: LOW }, 's']], { full: true }),
    // he rocks it, left, right; then he sits down on his heel with the jar on his knee and draws something out of the lid between two fingers, slowly, a long thread, higher and higher, and his face goes up after it
    'Sap Mender': sl(1.24, [[.21, 'whoosh'], [.42, 'cast']], [
      [.13, { hips: [2, 4, 4], chest: [16, 10, 8], look: [32, 0, 10], root: [.06, -.12, 0], kL: [.08, 0, .08], kR: [.09, 0, -.08], L: jar(.10, -.26, .34), R: { to: [-.06, -.34, .30], pole: [-.9, -.3, 0], h: [-.10, -.90, .40] } }],
      [.27, { hips: [4, -14, -4], chest: [22, -20, -8], look: [36, 10, -8], root: [-.05, -.30, 0], kL: [.10, 0, .26], kR: [.08, .06, -.18], L: jar(.20, -.36, .36), R: { to: [.06, -.10, .38], pole: [-.9, .3, 0], h: [-.50, .80, .20] } }, 's'],
      [.42, { hips: [0, -14, 0], chest: [6, -16, 0], look: [18, 10, 0], root: [-.02, -.50, -.04], kL: [.12, 0, .34], kR: [.10, .10, -.28], L: jar(.24, -.32, .36), R: { to: [-.04, .10, .46], pole: [-.9, .1, 0], h: [-.60, .76, .20] } }, 's'],
      [.66, { hips: [-3, -12, 3], chest: [-6, -10, 6], look: [-16, 4, 0], root: [-.02, -.47, -.05], R: { to: [-.16, .32, .44], pole: [-.9, 0, 0], h: [-.66, .74, .10] } }, 's'],
      [.86, { hips: [-3, -12, -2], chest: [-8, -14, -4], look: [-28, -4, 0], root: [-.03, -.45, -.05], R: { to: [-.26, .38, .38], pole: [-.9, 0, 0], h: [-.80, .60, .10] } }, 's'],
      [1.06, { hips: [2, -8, 0], chest: [14, -8, -2], look: [2, 0, -3], root: [0, -.18, 0], kL: [.05, 0, .12], kR: [.06, 0, -.12], L: NEST, R: LOW }, 's']], { full: true }),
    // three hiccups, and the jar before his breast jumps with every one as if somebody shook it. Each one jumps out of a different side of him, and after the third he puts the back of his hand to his mouth
    'Volatile Brood': sl(1.18, [[.21, 'whoosh'], [.42, 'cast']], [
      [.12, { hips: [3, -8, 0], chest: [18, -8, 0], look: [10, 0, 0], root: [0, -.14, 0], L: jar(.14, -.40, .36), R: LOW }],
      [.20, { hips: [-5, 4, 4], chest: [-6, 14, -12], look: [-8, 6, 0], root: [.05, .02, .02], L: jar(.12, -.10, .46), jaw: [16, 0, 0] }, 's'],
      [.30, { hips: [4, -8, 0], chest: [18, -4, 0], look: [10, 0, 0], root: [0, -.15, 0], L: jar(.14, -.42, .36), jaw: [0, 0, 0] }, 's'],
      [.38, { hips: [-5, -20, -4], chest: [-6, -34, 12], look: [-8, -6, 0], root: [-.05, .03, .02], R: [[-.88, -.40, .24], [-.80, -.40, .44], [-.70, -.40, .60]], L: jar(.06, -.08, .46), jaw: [18, 0, 0] }, 's'],
      [.48, { hips: [5, -8, 0], chest: [22, -8, 0], look: [14, 0, 0], root: [0, -.18, 0], L: jar(.16, -.44, .36), jaw: [0, 0, 0] }, 's'],
      [.57, { hips: [-9, -8, 0], chest: [-16, -8, 0], look: [-16, 0, 0], root: [0, .06, .05], R: [[-.84, -.30, -.40], [-.76, -.50, -.40], [-.70, -.50, -.50]], L: jar(.22, -.02, .46), jaw: [28, 0, 0] }, 's'],
      [.78, { hips: [2, -8, -2], chest: [18, 0, 3], look: [16, 8, 0], root: [-.02, -.14, 0], R: { to: [-.08, .02, .36], pole: [-.9, -.2, .2], h: [-.70, -.50, .40] }, L: NEST, jaw: [2, 0, 0] }],
      [.89, { chest: [16, -3, 1], look: [8, 4, 0], R: [[-.70, -.62, .36], [-.44, -.34, .83], [-.72, -.48, .50]] }], [1.02, { chest: [14, -6, 0], look: [4, 0, 0], root: [0, -.10, 0], R: LOW }]]),
    // he takes it out to his left side, fills himself, lifts the jar to his mouth, upright, with the mace gone back behind him for a counterweight, and breathes on it as one breathes on a window: once, long, from one rim to the other, and it is white
    'Frost Sage': sl(1.26, [[.21, 'whoosh'], [.42, 'cast']], [
      [.19, { hips: [-4, -8, 0], chest: [-12, -4, -3], look: [-10, 10, 0], root: [-.02, .02, -.07], kL: [.05, 0, .14], kR: [.05, 0, -.14], L: jar(.38, -.30, .28), R: LOW }],
      [.32, { hips: [-7, -4, 0], chest: [-20, 6, -5], look: [-18, 20, -4], root: [-.02, .05, -.10], L: jar(.38, -.28, .34), R: [[-.80, -.56, -.10], [-.70, -.70, .10], [-.60, -.70, .40]] }, 's'],
      [.43, { hips: [2, 0, 0], chest: [8, 6, 3], look: [8, 6, 2], root: [.01, -.10, .05], kL: [.06, 0, .26], kR: [.06, 0, -.16], L: { to: [.20, .03, .42], pole: [.9, -.3, 0], h: [0, .3, .95] }, R: DRAG, jaw: [16, 0, 0] }, 's'],
      [.62, { hips: [2, 8, 2], chest: [10, 20, 5], look: [6, 24, 6], root: [.03, -.12, .06], L: { to: [.34, .02, .38], pole: [.9, -.3, 0], h: [0, .3, .95] }, jaw: [20, 0, 0] }, 's'],
      [.82, { hips: [2, -8, 0], chest: [10, -14, 2], look: [6, -12, -4], root: [-.02, -.10, .06], L: { to: [.12, .02, .42], pole: [.9, -.3, 0], h: [0, .3, .95] }, jaw: [14, 0, 0] }, 's'],
      [1.00, { hips: [-2, -10, -2], chest: [0, -12, 4], look: [-6, 0, 6], root: [-.02, -.04, 0], kL: [.03, 0, .12], kR: [.05, 0, -.12], L: jar(.36, -.24, .40), R: LOW, jaw: [0, 0, 0] }, 's'],
      [1.13, { hips: [1, -8, 0], chest: [12, -8, 0], look: [0, 0, 0], root: [0, -.10, 0], L: NEST }, 's']]),
    // he has learned to use a fork: he stabs, looks at it, and puts it in whole
    'Cannibalize': sl(1.16, [[.20, 'whoosh'], [.40, 'cast']], [
      [.13, { hips: [-1, -14, -2], chest: [2, -22, 4], look: [26, 0, 6], root: [-.03, -.06, -.03], R: { to: [-.38, .06, .34], pole: [-.9, .3, -.2], h: [.10, -.90, .40] }, L: NEST }],
      [.23, { hips: [16, -10, 0], chest: [46, -10, 0], look: [22, 0, 0], root: [0, -.44, .06], kL: [.07, 0, .24], kR: [.09, 0, -.16], R: { to: [-.20, -.42, .48], pole: [-.9, .2, -.2], h: [.05, -.90, .40] } }, 's'],
      [.32, { hips: [2, -8, 0], chest: [10, -6, 0], look: [0, 0, 0], root: [0, -.16, 0], R: { to: [-.30, .00, .42], pole: [-.9, -.2, 0], h: [.20, .80, .50] }, jaw: [10, 0, 0] }, 'l'],
      [.41, { hips: [-5, -8, 0], chest: [-12, -4, 0], look: [-24, 0, 0], root: [0, -.02, -.02], R: { to: [-.20, .28, .30], pole: [-.9, .3, 0], h: [.50, .80, .10] }, jaw: [32, 0, 0] }, 'l'],
      [.52, { hips: [4, -8, 0], chest: [22, -6, 0], look: [24, 0, 0], root: [0, -.18, 0], R: { to: [-.38, -.10, .34], pole: [-.9, -.2, 0], h: [-.10, .30, .94] }, jaw: [0, 0, 0] }, 's'],
      [.62, { chest: [14, -4, 3], look: [10, 0, 6], root: [0, -.12, 0], jaw: [10, 0, 0] }, 's'], [.72, { chest: [18, -8, -3], look: [14, 0, -4], root: [0, -.15, 0], jaw: [0, 0, 0] }, 's'],
      [.92, { hips: [-3, -8, 0], chest: [2, -8, 0], look: [-2, 0, 0], root: [0, -.06, .02], kL: [.03, 0, .12], kR: [.04, 0, -.10], R: LOW }]]),
    // he takes hold of something under the floor, and it is heavy: one pull, one more; then he turns his back on it, takes it over the shoulder like a hawser, and walks away with it until it comes
    'Ooze Titan': sl(1.50, [[.21, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [22, -8, 0], chest: [64, -6, 0], look: [24, 0, 0], root: [0, -.54, .02], kL: [.16, 0, .20], kR: [.18, 0, -.10], R: { to: [-.12, -.56, .34], pole: [-.9, 0, -.2], h: [.30, -.50, .80] }, L: { to: [.18, -.50, .34], pole: [.9, 0, -.2], h: [0, .3, .95] } }],
      [.32, { hips: [10, -12, -2], chest: [30, -14, -4], look: [8, 0, 0], root: [0, -.40, -.14], R: { to: [-.16, -.36, .40], pole: [-.9, .2, -.2], h: [.10, -.60, .80] }, L: { to: [.20, -.36, .36], pole: [.9, 0, -.2], h: [0, .3, .95] } }, 's'],
      [.42, { hips: [16, -10, 2], chest: [48, -8, 4], look: [14, 0, 0], root: [0, -.50, -.06], R: { to: [-.12, -.48, .42], pole: [-.9, 0, -.2], h: [.20, -.60, .76] } }, 's'],
      [.58, { hips: [6, 70, 0], chest: [20, 108, 0], look: [4, 70, 0], root: [.08, -.30, -.06], kL: [.24, .04, -.06], kR: [.04, 0, .10], R: { to: [.10, -.02, .26], pole: [.2, -.4, .9], h: [-.86, .30, .40] }, L: { to: [.36, -.24, -.20], pole: [.7, -.3, -.7], h: [0, .3, .95] } }, 's'],
      [.76, { hips: [22, 84, 0], chest: [60, 104, 6], look: [20, 90, 0], root: [.20, -.44, -.08], kL: [.46, 0, -.08], kR: [-.10, .04, .12], R: { to: [.20, -.10, .26], pole: [.3, -.4, .9], h: [-.86, .36, .30] }, L: { to: [.40, -.34, -.16], pole: [.7, -.3, -.7], h: [0, .3, .95] } }, 's'],
      [.92, { hips: [26, 84, 0], chest: [70, 100, -6], look: [26, 90, 0], root: [.28, -.52, -.08], kL: [.46, 0, -.08], kR: [-.10, .04, .12] }, 's'],
      [1.06, { hips: [4, 60, 8], chest: [6, 80, 10], look: [-4, 40, 0], root: [.26, -.14, -.04], kL: [.46, 0, 0], kR: [-.06, .10, .10], R: [[-.40, -.50, .76], [-.50, -.40, .76], [-.60, .10, .80]], L: jar(.46, -.24, .10) }, 's'],
      [1.26, { hips: [2, 6, -3], chest: [18, 6, 5], look: [-14, 0, 0], root: [.04, -.18, -.02], kL: [.10, 0, .10], kR: [.05, 0, -.10], R: LOW, L: NEST }, 's']], { full: true }),
    // down on both knees, the mace planted beside him like a post to hold on to, the jar lifted to his ear; they are all talking at once in there, and what they agree on goes through him in nods
    'Slime Hivemind': sl(1.40, [[.21, 'whoosh'], [.42, 'cast']], [
      [.19, { hips: [6, -10, 0], chest: [24, -12, 4], look: [16, 0, 0], root: [0, -.46, 0], kL: [.12, .02, .02], kR: [.14, .04, -.22], R: { to: [-.46, -.10, .28], pole: [-.9, -.2, -.3], h: [-.05, .98, .14] }, L: jar(.34, -.24, .34) }],
      [.42, { hips: [2, -10, 3], chest: [10, -16, 10], look: [18, -24, -22], root: [.02, -.62, -.02], kL: [.13, .10, -.24], kR: [.15, 0, .30], R: { to: [-.48, .02, .26], pole: [-.9, -.2, -.3], h: [-.05, .98, .14] }, L: { to: [.40, .10, .20], pole: [.9, -.5, 0], h: [0, .3, .95] } }, 's'],
      ...[[.56, 1], [.68, -1], [.79, 1.2], [.90, -1], [1.01, 1]].map(([t, r]) => [t, { hips: [2 + r * 3, -10, 3 + r * 2], chest: [12 + r * 9, -16 + r * 4, 10 + r * 4], look: [20 + r * 16, -24, -22 - r * 4], root: [.02 + r * .02, -.63 - r * .03, -.02], L: { to: [.40, .08 - r * .02, .20 + r * .03], pole: [.9, -.5, 0], h: [0, .3, .95] }, jaw: [r > 0 ? 8 : 0, 0, 0] }, 's']),
      [1.18, { hips: [4, -8, 0], chest: [22, -8, 0], look: [-4, 0, 0], root: [0, -.32, 0], kL: [.06, 0, .16], kR: [.08, .02, -.16], R: { to: [-.44, -.14, .28], pole: [-.9, -.2, -.3], h: [-.20, .60, .70] }, L: NEST, jaw: [0, 0, 0] }, 's']], { full: true }),
    // she is announced. He goes backwards before her, bent lower at every step, the mace sweeping the floor clean from the one side to the other, down on one knee; and then he has to lift his face, up, and up, and up, until he is sitting on his heels
    'Mother Ooze': sl(1.66, [[.21, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [-2, 26, -2], chest: [2, 54, -4], look: [0, 20, 0], root: [.02, -.10, -.14], kL: [.06, .06, -.04], R: [[-.10, -.40, .90], [.40, -.30, .86], [.70, -.10, .70]], L: jar(.40, -.26, .04) }],
      [.30, { hips: [14, 0, 0], chest: [44, 4, 0], look: [14, 0, 0], root: [0, -.34, -.18], kL: [.08, 0, -.06], kR: [.10, 0, -.34], R: [[-.40, -.50, .76], [-.24, -.60, .76], [-.10, -.56, .82]] }, 'l'],
      [.42, { hips: [22, -26, 0], chest: [62, -56, 4], look: [16, 0, 0], root: [-.05, -.50, -.26], kL: [.10, 0, .10], kR: [.14, .04, -.54], R: [[-.86, -.50, .10], [-.90, -.42, .06], [-.92, -.36, -.10]], L: { to: [.26, -.30, .34], pole: [.9, -.2, -.3], h: [0, .3, .95] } }, 'l'],
      [.58, { hips: [24, -30, 0], chest: [72, -62, 6], look: [30, 0, 0], root: [-.06, -.60, -.28], kR: [.14, .10, -.58], R: [[-.86, -.40, -.30], [-.84, -.36, -.40], [-.80, -.30, -.50]] }, 's'],
      [.80, { hips: [12, -16, 0], chest: [36, -24, 3], look: [-10, 0, 0], root: [-.02, -.62, -.30], R: [[-.80, -.50, -.30], [-.80, -.50, -.30], [-.80, -.40, -.44]], L: { to: [.34, -.24, .36], pole: [.9, -.2, -.3], h: [0, .3, .95] } }, 's'],
      [1.02, { hips: [-6, -10, 0], chest: [-14, -8, -4], look: [-34, 0, 0], root: [0, -.58, -.36], R: [[-.76, -.64, -.10], [-.70, -.70, 0], [-.70, -.66, .20]], L: jar(.44, -.20, .28), jaw: [14, 0, 0] }, 's'],
      [1.20, { hips: [-9, -8, 2], chest: [-24, -4, 4], look: [-46, 0, 4], root: [.01, -.56, -.40], jaw: [18, 0, 0] }, 's'],
      [1.42, { hips: [4, -8, -2], chest: [20, -8, -3], look: [-10, 0, 0], root: [0, -.24, -.14], kL: [.05, 0, .10], kR: [.07, 0, -.26], R: LOW, L: NEST, jaw: [0, 0, 0] }, 's']], { full: true }),
    // a very large drop, let go from the height of a door: belly first, both arms left behind up there in the air, and it lands sitting down
    'Body Slam': sl(.78, [[.09, 'whoosh'], [.25, 'hit']], [
      [.09, { hips: [-10, -8, 0], chest: [-26, -8, 0], look: [6, 0, 0], root: [0, .10, .02], kL: [.10, .14, .06], kR: [.10, .10, -.20], R: [[-.70, -.50, -.50], [-.70, -.40, -.60], [-.60, -.20, -.78]], L: jar(.46, -.24, -.20) }],
      [.17, { hips: [-18, -8, 0], chest: [-34, -8, 0], look: [16, 0, 0], root: [0, .04, .24], kL: [.16, .16, .40], kR: [.14, .12, .10], R: [[-.76, -.26, -.60], [-.76, -.10, -.64], [-.60, .10, -.80]], L: jar(.50, -.18, -.24) }, 'l'],
      [.25, { hips: [-18, -8, 0], chest: [-6, -8, 0], look: [10, 0, 0], root: [0, -.54, .30], kL: [.30, 0, .60], kR: [.32, 0, .12], R: [[-.84, -.30, -.40], [-.90, -.20, -.30], [-.90, 0, -.30]], L: jar(.54, -.20, -.10) }, 'l'],
      [.34, { hips: [-8, -8, 3], chest: [28, -8, -5], look: [4, 0, 6], root: [.02, -.62, .26], R: [[-.80, -.50, .30], [-.70, -.66, .30], [-.60, -.60, .50]], L: jar(.50, -.32, .20) }, 's'],
      [.46, { hips: [2, -8, -3], chest: [30, -8, 5], look: [2, 0, -5], root: [-.02, -.44, .20], kL: [.20, 0, .46], kR: [.20, 0, .02] }, 's'],
      [.62, { hips: [4, -8, 0], chest: [22, -8, 0], look: [2, 0, 0], root: [0, -.22, .08], kL: [.05, 0, .22], kR: [.06, 0, -.08], R: LOW, L: NEST }, 's']], { full: true }),
    // the floor gives like a drumskin, and gives him back: long going up, a ball at the top, and a very wide landing
    'Bounce': sl(1.12, [[.10, 'jump'], [.45, 'whoosh'], [.62, 'hit']], [
      [.09, { hips: [14, -8, 0], chest: [42, -8, 0], look: [-4, 0, 0], root: [0, -.54, 0], kL: [.18, 0, .10], kR: [.20, 0, -.08], R: [[-.80, -.56, .10], [-.60, -.70, .30], [-.50, -.60, .60]], L: jar(.46, -.30, .16) }],
      [.20, { hips: [-3, -8, 0], chest: [-6, -8, 0], look: [-10, 0, 0], root: [0, .12, .02], kL: [.02, .04, .02], kR: [.03, .02, -.06], R: [[-.50, -.84, -.10], [-.30, -.94, .10], [-.20, -.90, .30]], L: jar(.42, -.36, .08) }, 's'],
      [.38, { hips: [30, -8, 0], chest: [66, -6, 0], look: [30, 0, 0], root: [0, .16, 0], kL: [.10, .66, .18], kR: [.12, .62, .08], R: { to: [-.10, -.40, .40], pole: [-.9, 0, 0], h: [.70, .10, .60] }, L: { to: [.18, -.36, .42], pole: [.9, 0, 0], h: [0, .3, .95] } }, 's'],
      [.54, { hips: [2, -8, 0], chest: [4, -6, 0], look: [14, 0, 0], root: [0, .02, .02], kL: [.22, .22, .16], kR: [.24, .20, -.06], R: [[-.94, .20, .20], [-.88, .40, .10], [-.80, .50, 0]], L: jar(.54, .10, .10) }, 's'],
      [.62, { hips: [14, -8, 0], chest: [44, -6, 0], look: [4, 0, 0], root: [0, -.62, .02], kL: [.28, 0, .16], kR: [.30, 0, -.08], R: [[-.90, -.30, .20], [-.84, -.40, .30], [-.76, -.40, .50]], L: jar(.54, -.16, .16) }, 'l'],
      [.73, { hips: [2, -8, 0], chest: [14, -8, 3], look: [-4, 0, -4], root: [0, -.24, .01], kL: [.24, 0, .14], kR: [.26, 0, -.08], R: [[-.90, -.10, .30], [-.80, .10, .60], [-.70, .30, .60]] }, 's'],
      [.84, { hips: [8, -8, 0], chest: [32, -8, -3], look: [4, 0, 4], root: [0, -.38, .01] }, 's'],
      [.98, { hips: [3, -8, 0], chest: [16, -8, 1], look: [0, 0, 0], root: [0, -.16, 0], kL: [.05, 0, .10], kR: [.07, 0, -.10], R: LOW, L: NEST }, 's']], { full: true }),
    // the third arm needs a shoulder: he throws his own right one after it, the mace held short, and hauls it all in again
    'Tendril Lash': sl(.76, [[.08, 'whoosh'], [.24, 'hit']], [
      [.10, { hips: [2, -34, -3], chest: [8, -60, 6], look: [0, 0, 0], root: [-.06, -.12, -.10], kL: [.04, .03, .14], R: [[-.66, -.10, -.74], [-.70, .10, -.70], [-.60, .50, -.60]], L: NEST }],
      [.17, { hips: [4, 0, 0], chest: [14, -14, 0], root: [0, -.20, .10], kL: [.05, .02, .44], R: [[-.92, 0, .40], [-.86, .04, .50], [-.90, .10, .30]], L: AWAY }, 'l'],
      [.24, { hips: [8, 22, 0], chest: [22, 40, -6], look: [2, 0, 0], root: [.03, -.28, .18], kL: [.05, 0, .50], kR: [.06, .04, -.12], R: [[-.24, -.06, .97], [-.06, -.02, .99], [.16, .06, .98]] }, 'l'],
      [.31, { hips: [7, 26, 0], chest: [18, 56, -6], root: [.05, -.26, .18], R: [[.10, -.10, .98], [.40, -.10, .90], [.70, 0, .70]] }, 'l'],
      [.46, { hips: [-2, -8, -3], chest: [4, -14, 6], look: [4, 0, -6], root: [-.03, -.16, -.02], kL: [.04, 0, .24], kR: [.06, 0, -.12], R: { to: [-.30, -.28, .24], pole: [-.9, 0, -.5], h: [.30, -.20, .93] }, L: jar(.36, -.26, .24) }, 's'],
      [.60, { hips: [1, -8, 0], chest: [14, -8, -2], look: [0, 0, 3], root: [0, -.10, 0], R: LOW, L: NEST }, 's']]),
    // other men's armour comes up through him: he shuts both arms round the jar and presses until it runs in; then the jar goes up on to the left shoulder like a sack of meal, and it runs down him, chest, shoulder, shoulder; and he knocks on it
    'Slime Armor': sl(1.12, [[.21, 'whoosh'], [.42, 'cast']], [
      [.16, { hips: [6, -8, 0], chest: [30, -8, 0], look: [30, 0, 0], root: [0, -.24, -.02], kL: [.08, 0, .11], kR: [.10, 0, -.11], R: { to: [.02, -.34, .34], pole: [-.9, -.3, .1], h: [.50, -.80, .34] }, L: jar(.10, -.34, .32) }],
      [.30, { hips: [10, -8, 0], chest: [42, -8, 0], look: [34, 0, 0], root: [0, -.36, -.04], R: { to: [.08, -.26, .30], pole: [-.9, -.2, .2], h: [.60, -.74, .30] }, L: jar(.06, -.30, .28) }],
      [.42, { hips: [-4, 6, -5], chest: [-12, 20, -12], look: [-4, 10, -8], root: [.05, .03, .02], L: jar(.34, .10, .04), R: [[-.60, -.79, .10], [-.50, -.84, .20], [-.40, -.80, .44]] }, 's'],
      [.56, { hips: [0, -12, 0], chest: [6, -16, 0], look: [16, 0, 0], root: [0, -.11, 0], R: { to: [-.44, -.14, .34], pole: [-.9, -.2, 0], h: [-.50, .60, .62] }, L: jar(.36, .04, .06) }, 's'],
      [.66, { hips: [1, -4, 0], chest: [12, 2, 0], look: [20, 0, 0], R: { to: [-.14, -.18, .28], pole: [-.9, -.2, 0], h: [.76, -.10, .64] } }, 'l'],
      [.76, { chest: [6, -10, 0], look: [10, 0, 0], root: [0, -.08, 0], R: { to: [-.38, -.18, .34], pole: [-.9, -.2, 0], h: [-.30, .30, .90] }, L: jar(.36, -.10, .14) }, 's'],
      [.92, { hips: [0, -8, -1], chest: [10, -8, 1], look: [0, 0, 0], root: [0, -.10, 0], kL: [.04, 0, .10], kR: [.05, 0, -.10], R: LOW, L: NEST }]]),
    // mouth open, coat open, arms wide and low, he walks over them, and shut. He swallows three times
    'Engulf': sl(.94, [[.09, 'whoosh'], [.30, 'hit']], [
      [.12, { hips: [-5, -8, 0], chest: [-18, -8, 0], look: [-8, 0, 0], root: [0, .03, -.08], kL: [.10, .05, .18], kR: [.10, 0, -.14], R: [[-.90, -.24, -.30], [-.90, -.10, -.36], [-.90, .10, -.30]], L: jar(.56, -.18, -.06), jaw: [24, 0, 0] }],
      [.21, { hips: [4, -8, 0], chest: [10, -6, 0], look: [-4, 0, 0], root: [0, -.14, .16], kL: [.10, 0, .46], R: [[-.86, -.16, .48], [-.76, -.06, .64], [-.60, .10, .78]], L: jar(.54, -.10, .30), jaw: [32, 0, 0] }, 'l'],
      [.30, { hips: [14, -8, 0], chest: [44, -4, 0], look: [14, 0, 0], root: [0, -.36, .24], kL: [.09, 0, .54], kR: [.09, 0, -.12], R: { to: [-.12, -.32, .56], pole: [-.9, .1, 0], h: [.80, -.10, .56] }, L: { to: [.20, -.28, .54], pole: [.9, .1, 0], h: [0, .3, .95] } }, 'l'],
      [.40, { hips: [10, -8, 0], chest: [38, -6, 0], look: [18, 0, 0], root: [0, -.34, .14], R: { to: [-.04, -.30, .40], pole: [-.9, -.2, 0], h: [.90, 0, .40] }, L: { to: [.18, -.28, .38], pole: [.9, -.2, 0], h: [0, .3, .95] }, jaw: [0, 0, 0] }, 's'],
      ...[[.49, 1], [.57, -1], [.65, 1], [.73, -1]].map(([t, r]) => [t, { hips: [r > 0 ? -2 : 6, -8, 0], chest: [r > 0 ? 10 : 24, -8, r * 3], look: [r > 0 ? -8 : 12, 0, -r * 4], root: [0, r > 0 ? -.10 : -.20, .06] }, 's']),
      [.82, { hips: [2, -8, 0], chest: [14, -8, 0], look: [2, 0, 0], root: [0, -.12, .02], kL: [.03, 0, .16], kR: [.05, 0, -.10], R: LOW, L: NEST }, 's']]),
    // chin on the jar, arms round it, and over: once round over the neck and the back like a barrel down cellar steps, and out of it on to his feet, head up first and the rest of him square behind it
    'Rolling Blob': act('plain/falling-to-roll', [[0, .15], [.09, .26], [.24, .62], [.38, .95], [.54, 1.16], [.84, 1.56]], [[.08, 'whoosh'], [.24, 'hit']], { full: true, loose: true, fade: .06, home: .60, late: { hips: .52, spine: .50, chest: .48, neck: .42, head: .40 }, keys: [
      [.08, { aL: [.34, -.60, .72], fL: [-.40, -.10, .90], aR: [.40, -.60, .70], fR: [-.60, -.20, .76], hR: [-.60, -.66, .44] }],
      [.38, { aL: [.34, -.60, .72], fL: [-.40, -.10, .90], aR: [.40, -.60, .70], fR: [-.60, -.20, .76], hR: [-.60, -.66, .44] }, 'l'],
      [.46, { hips: [14, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: [-10, 0, 0], head: [-14, 0, 0] }],
      [.56, { aL: [.50, -.70, .40], fL: [-.10, 0, .99], aR: [.70, -.66, .10], fR: [.60, -.74, .30], hR: [.56, -.50, .66] }, 's'],
      [.74, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], neck: [-4, 0, 0], head: [-6, 0, 0] }, 's']] }),
    // he winds himself round it, small, smaller, shaking; and every point he has ever swallowed goes out through his front at once: the chest bursts forward and up, the arms are blown away behind his back, and he is stood on his toes by it
    'Spike Mutation': sl(1.00, [[.18, 'whoosh'], [.36, 'cast']], [
      [.17, { hips: [14, -8, 0], chest: [54, -10, 0], look: [50, 0, 0], root: [0, -.46, -.04], kL: [.02, 0, .04], kR: [.03, 0, -.06], R: { to: [-.12, -.34, .26], pole: [-.9, -.3, -.2], h: [-.60, -.76, -.16] }, L: { to: [.14, -.34, .28], pole: [.8, -.4, .3], h: [0, .3, .95] } }],
      ...[[.22, 3], [.27, -3]].map(([t, r]) => [t, { chest: [60, -10 + r, r * 1.5], look: [54, 0, 0], root: [r * .006, -.53, -.04] }, 's']),
      [.31, { R: [[-.76, -.62, .06], [-.76, -.62, -.16], [-.70, -.56, -.44]], L: jar(.40, -.34, .04) }, 'l'],
      [.36, { hips: [-14, -8, 0], chest: [-40, -8, 0], look: [-34, 0, 0], root: [0, .08, .12], kL: [.05, .06, .06], kR: [.06, .08, -.22], R: [[-.50, -.40, -.76], [-.50, -.30, -.80], [-.40, 0, -.90]], L: jar(.42, -.18, -.26), jaw: [30, 0, 0] }, 'l'],
      [.45, { hips: [-10, -6, 2], chest: [-32, -4, 4], look: [-28, 0, 0], root: [.01, .02, .09], R: [[-.56, -.50, -.66], [-.56, -.40, -.72], [-.50, -.10, -.86]] }, 's'], [.53, { hips: [-11, -10, -2], chest: [-36, -12, -4], root: [-.01, .05, .10] }, 's'],
      [.70, { hips: [6, -8, 0], chest: [30, -8, 3], look: [22, 0, -3], root: [0, -.28, .04], kL: [.06, 0, .16], kR: [.08, 0, -.12], jaw: [0, 0, 0], R: [[-.66, -.70, .10], [-.50, -.80, .30], [-.44, -.76, .46]], L: jar(.42, -.30, .20) }, 's'],
      [.84, { hips: [2, -8, 0], chest: [16, -8, -2], look: [4, 0, 0], root: [0, -.13, 0], kL: [.04, 0, .10], kR: [.05, 0, -.10], R: LOW, L: NEST }, 's']]),
    // nobody has ever filled the whole of him before. Down in the knees like a wrestler, elbows out; and he fills, in three heaves, belly, chest, neck, and every heave plants one boot wider; then he sets his fists on his hips, looks down how far away his feet are, and stamps
    'Colossal Form': sl(1.60, [[.21, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [14, -8, 0], chest: [46, -8, 0], look: [20, 0, 0], root: [0, -.54, 0], kL: [.18, 0, .06], kR: [.20, 0, -.06], R: { to: [-.42, -.46, .30], pole: [-.9, .4, -.2], h: [-.10, -.90, .30] }, L: { to: [.44, -.42, .28], pole: [.9, .4, -.2], h: [0, .3, .95] } }],
      [.42, { hips: [-6, -8, 0], chest: [2, -8, 0], look: [2, 0, 0], root: [0, -.40, .06], kL: [.30, 0, .08], kR: [.22, 0, -.06], R: { to: [-.46, -.36, .16], pole: [-.9, .4, -.3], h: [-.20, -.90, .30] }, L: { to: [.48, -.32, .14], pole: [.9, .4, -.3], h: [0, .3, .95] }, jaw: [12, 0, 0] }, 's'],
      [.52, { hips: [2, -8, 3], chest: [20, -8, 5], look: [8, 0, 0], root: [.03, -.48, .02] }, 's'],
      [.66, { hips: [-10, -8, -2], chest: [-14, -8, -4], look: [-4, 0, 0], root: [-.02, -.24, .07], kR: [.34, 0, -.06], R: [[-.94, -.24, .10], [-.56, -.80, .20], [-.60, -.66, .44]], L: jar(.58, -.26, .14), jaw: [18, 0, 0] }, 's'],
      [.75, { hips: [-2, -8, -3], chest: [6, -8, -5], look: [4, 0, 0], root: [-.03, -.32, .03] }, 's'],
      [.90, { hips: [-10, -8, 0], chest: [-26, -8, 0], look: [-14, 0, 0], root: [0, -.06, .06], R: [[-.98, .06, -.10], [-.70, -.70, .10], [-.76, -.56, .30]], L: jar(.62, -.16, .06), jaw: [26, 0, 0] }, 's'],
      [1.06, { hips: [-8, -8, -8], chest: [-16, -8, -14], look: [30, 0, 0], root: [-.12, -.08, .04], kL: [.32, .26, .16], jaw: [4, 0, 0] }, 's'],
      [1.17, { hips: [2, -8, 2], chest: [14, -8, 4], look: [16, 0, 0], root: [.03, -.30, .04], kL: [.30, 0, .14] }, 'l'],
      [1.38, { hips: [0, -8, 0], chest: [10, -8, 0], look: [2, 0, 0], root: [0, -.12, .01], kL: [.08, 0, .10], kR: [.10, 0, -.10], R: LOW, L: NEST }, 's']], { full: true }),
    // he goes down on both knees and folds himself up over the jar until nothing is left of him; it comes up through him from the hips, belly, chest, throat, still on his knees, his arms trailing on the floor; it lifts him, one boot, the other, up on his toes; the mace comes round over everything as a sceptre and the jar is held out before them like the orb; he lets them look, from the right to the left, for as long as he likes; and then the mace goes down on the floor, once
    'Slime God': sl(2.10, [[.21, 'whoosh'], [.42, 'cast']], [
      [.18, { hips: [16, -8, 0], chest: [58, -8, 0], look: [50, 0, 0], root: [0, -.60, -.04], kL: [.10, .10, -.22], kR: [.12, .10, -.26], R: { to: [-.02, -.40, .30], pole: [-.8, -.2, .2], h: [.80, -.40, .40] }, L: { to: [.16, -.40, .30], pole: [.8, -.2, .2], h: [0, .3, .95] } }],
      [.29, { hips: [20, -8, 0], chest: [72, -8, 3], look: [64, 0, 0], root: [0, -.68, -.06] }, 's'],
      [.42, { hips: [-20, -8, 0], chest: [-16, -8, 0], look: [20, 0, 0], root: [0, -.52, .10], R: [[-.60, -.70, -.40], [-.60, -.70, -.40], [-.60, -.60, -.50]], L: jar(.46, -.40, -.10), jaw: [8, 0, 0] }, 'l'],
      [.56, { hips: [-22, -8, 2], chest: [-44, -8, 4], look: [-40, 0, 0], root: [0, -.50, .12], R: [[-.70, -.50, -.50], [-.70, -.50, -.50], [-.70, -.40, -.60]], L: jar(.50, -.34, -.14), jaw: [30, 0, 0] }, 's'],
      [.72, { hips: [-4, -20, -3], chest: [-4, -28, -4], look: [-6, 0, 0], root: [0, -.38, .06], kL: [.12, 0, .30], kR: [.12, .06, -.24], R: [[-.80, -.50, -.30], [-.84, -.40, -.36], [-.84, -.20, -.50]], L: jar(.46, -.36, .10), jaw: [4, 0, 0] }, 's'],
      [.88, { hips: [-8, -12, 0], chest: [-22, -20, 0], look: [-22, 0, 0], root: [0, .07, .06], kL: [.14, .02, .14], kR: [.14, .03, -.10], R: [[-.86, .36, -.36], [-.70, .70, -.14], [-.40, .90, .10]], L: { to: [.36, -.20, .38], pole: [.9, -.2, 0], h: [0, .3, .95] }, jaw: [20, 0, 0] }, 's'],
      [1.04, { hips: [-5, -8, 0], chest: [-14, -8, 0], look: [-8, 0, 0], root: [0, .03, .03], kL: [.14, 0, .16], kR: [.15, 0, -.10], R: { to: [-.58, .02, .28], pole: [-.8, -.6, 0], h: [-.10, .99, .06] }, L: { to: [.26, -.04, .58], pole: [.9, -.4, 0], h: [0, .3, .95] }, jaw: [0, 0, 0] }, 's'],
      [1.24, { hips: [-5, -26, -2], chest: [-14, -42, -3], look: [2, -48, 0], root: [-.05, .01, .02] }, 's'],
      [1.50, { hips: [-5, 12, 2], chest: [-14, 26, 3], look: [2, 40, 0], root: [.05, .02, .03] }, 's'],
      [1.60, { hips: [-5, 0, 0], chest: [-16, 4, 0], look: [-4, 0, 0], root: [0, .05, .03], R: { to: [-.52, .12, .32], pole: [-.8, -.5, 0], h: [-.10, .98, .12] } }, 's'],
      [1.71, { hips: [6, -8, 0], chest: [22, -8, 0], look: [4, 0, 0], root: [0, -.28, .05], R: { to: [-.46, -.30, .36], pole: [-.8, .2, -.2], h: [-.16, -.90, .36] }, L: jar(.36, -.26, .34) }, 'l'],
      [1.88, { hips: [1, -8, 0], chest: [12, -8, 0], look: [2, 0, 0], root: [0, -.11, 0], kL: [.05, 0, .12], kR: [.06, 0, -.10], R: LOW, L: NEST }, 's']], { full: true }),
    // it puts out an arm before he has decided to: he is dragged after his own right hand, lets go of it, and is surprised
    'Primal Glob': sl(.72, [[.06, 'whoosh'], [.22, 'cast']], [
      [.09, { hips: [4, -20, 0], chest: [22, -36, 0], look: [10, -14, 0], root: [-.03, -.18, -.05], kL: [.04, .02, .16], R: { to: [-.32, -.34, .10], pole: [-.9, 0, -.4], h: [-.10, -.20, .97] }, L: NEST }],
      [.155, { hips: [8, 0, 0], chest: [26, -4, 0], root: [0, -.24, .08], kL: [.04, .02, .42], R: { to: [-.24, -.20, .44], pole: [-.9, -.1, -.2], h: [0, .06, .99] }, L: AWAY }, 'l'],
      [.22, { hips: [12, 20, 0], chest: [32, 36, 0], look: [0, 0, 0], root: [.02, -.28, .22], kL: [.04, 0, .52], kR: [.05, .05, -.08], R: [[-.12, .02, .99], [-.04, .10, .99], [0, .14, .99]] }, 'l'],
      [.30, { hips: [-4, 6, 0], chest: [-8, 14, 0], look: [-4, 0, 0], root: [0, -.10, .06], R: [[-.66, -.10, .74], [-.56, .36, .74], [-.60, .50, .62]] }, 'l'],
      [.44, { hips: [0, -8, -2], chest: [6, -10, 4], look: [18, -18, 6], root: [-.02, -.10, 0], kL: [.03, 0, .22], kR: [.05, 0, -.10], R: { to: [-.42, -.22, .32], pole: [-.9, -.2, 0], h: [-.50, .06, .86] }, L: jar(.36, -.28, .22) }, 's'],
      [.58, { chest: [12, -8, 0], look: [4, -4, 0], root: [0, -.10, 0], R: LOW, L: NEST }]]),
    // he draws the line himself: the mace is laid over his left shoulder and drawn down across all of him to the right hip, slantwise, as one cuts a loaf; and one of him steps out to the left, and one of him steps out to the right, and he has a look at both
    'Cell Split': sl(1.20, [[.21, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [-3, 12, 3], chest: [-6, 30, 6], look: [-4, -10, 0], root: [.05, -.04, -.03], kL: [.03, 0, .06], kR: [.02, 0, -.04], R: { to: [.10, .02, .36], pole: [-.7, .2, .5], h: [.62, .74, -.24] }, L: jar(.52, -.34, -.04) }],
      [.31, { hips: [8, -12, -3], chest: [26, -24, -6], look: [22, 6, 0], root: [-.05, -.26, .02], R: { to: [-.42, -.36, .40], pole: [-.9, 0, 0], h: [-.56, -.56, .60] } }, 'l'],
      [.42, { hips: [2, 14, -14], chest: [8, 26, -28], look: [4, 10, -10], root: [.26, -.26, .02], kL: [.44, 0, .10], kR: [.00, 0, -.06], R: [[-.80, -.50, .30], [-.80, -.56, .20], [-.76, -.60, .20]], L: jar(.44, -.26, .20) }, 's'],
      [.54, { hips: [2, 12, -11], chest: [10, 22, -22], look: [6, 6, -8], root: [.24, -.30, .02] }, 's'],
      [.70, { hips: [2, -26, 14], chest: [8, -46, 28], look: [4, -20, 10], root: [-.26, -.26, .02], kL: [.02, 0, .08], kR: [.44, 0, -.08], R: [[-.60, -.76, .20], [-.40, -.84, .36], [-.40, -.80, .44]], L: jar(.48, -.14, .20) }, 's'],
      [.82, { hips: [2, -24, 11], chest: [10, -42, 22], look: [6, -14, 8], root: [-.24, -.30, .02] }, 's'],
      [1.02, { hips: [1, -8, 0], chest: [12, -8, -2], look: [0, 0, 0], root: [0, -.12, 0], kL: [.04, 0, .10], kR: [.05, 0, -.10], R: LOW, L: NEST }, 's']], { full: true }),
    // the mace is the ladle: down into it, twice round with the whole back, a taste
    'Primordial Soup': sl(1.36, [[.20, 'whoosh'], [.40, 'cast']], [
      [.19, { hips: [4, -14, 0], chest: [22, -20, 0], look: [20, 0, 0], root: [-.02, -.20, 0], kL: [.10, 0, .16], kR: [.11, 0, -.12], R: { to: [-.26, -.04, .46], pole: [-.9, .1, -.1], h: [.05, -.97, .20] }, L: AWAY }],
      ...[[.40, 0], [.51, 1], [.62, 2], [.73, 3], [.84, 4], [.95, 5]].map(([t, i]) => { const a = i * 1.26, s = Math.sin(a), c = Math.cos(a); return [t, { hips: [9 + c * 3, -10 + s * 10, s * 3], chest: [36 + c * 9, -10 + s * 16, s * 6], look: [18, -s * 8, 0], root: [s * .05, -.32 - c * .04, .04 + c * .04], R: { to: [-.12 + s * .16, -.30, .48 + c * .12], pole: [-.9, .1, -.1], h: [-s * .30, -.92, .10 - c * .24] } }, i ? 'l' : 's']; }),
      [1.09, { hips: [0, -8, 0], chest: [6, -10, 0], look: [10, 0, 0], root: [0, -.10, 0], R: { to: [-.28, .06, .38], pole: [-.9, 0, 0], h: [.36, .80, .44] }, jaw: [10, 0, 0] }, 's'],
      [1.22, { hips: [2, -8, 0], chest: [14, -8, 2], look: [-4, 0, 4], root: [0, -.12, 0], kL: [.04, 0, .11], kR: [.05, 0, -.10], R: LOW, L: NEST, jaw: [0, 0, 0] }, 's']]),
    // some of him never stayed on the floor: a bump from the knees, the jar goes up over his head, and it is out of it and up; and he hangs there under it and swims as it swims: the arms lift, slow and soft, and fall, the knees after them, and the face stays up
    'Prismatic Jelly': sl(1.50, [[.21, 'whoosh'], [.42, 'cast']], [
      [.24, { hips: [10, -4, 0], chest: [32, 2, 0], look: [30, 4, 0], root: [0, -.46, .02], kL: [.12, 0, .12], kR: [.14, 0, -.12], L: jar(.26, -.44, .34), R: [[-.50, -.84, -.20], [-.40, -.90, 0], [-.40, -.86, .30]] }],
      [.41, { hips: [-6, -4, 0], chest: [-18, 2, 0], look: [-24, 4, 0], root: [0, .07, .04], L: jar(.44, .30, .22), R: [[-.70, -.70, .10], [-.60, -.76, .20], [-.50, -.80, .30]] }, 's'],
      [.60, { hips: [-3, -8, 5], chest: [-6, -8, 9], look: [-42, 8, 0], root: [-.06, -.22, .02], L: jar(.50, .20, .14), R: [[-.80, -.56, .10], [-.80, -.56, .20], [-.70, -.60, .40]] }, 's'],
      [.80, { hips: [-5, -6, -4], chest: [-14, -4, -8], look: [-44, 0, 0], root: [.06, -.02, .02], L: jar(.42, .36, .12), R: [[-.96, -.10, .10], [-.90, -.36, .20], [-.80, -.56, .20]] }, 's'],
      [.98, { hips: [-3, -8, 4], chest: [-6, -10, 8], look: [-42, -8, 0], root: [-.05, -.24, .02], L: jar(.52, .16, .16), R: [[-.76, -.62, .10], [-.76, -.60, .20], [-.66, -.66, .40]] }, 's'],
      [1.14, { hips: [-3, -8, -2], chest: [-6, -6, -5], look: [-34, 0, 0], root: [.03, -.06, .01], L: jar(.34, .02, .24), R: [[-.86, -.36, .10], [-.80, -.54, .20], [-.70, -.66, .30]] }, 's'],
      [1.32, { hips: [1, -8, 0], chest: [12, -8, 0], look: [-4, 0, 0], root: [0, -.11, 0], kL: [.04, 0, .10], kR: [.05, 0, -.10], L: NEST, R: LOW }, 's']], { full: true }),
    // the mace is the linstock: he touches it off at arm's length with his shoulder up to his ear, and it kicks him off his feet all the same
    'Gloop Cannon': sl(1.02, [[.11, 'whoosh'], [.27, 'cast']], [
      [.12, { hips: [0, -26, -2], chest: [6, -40, 6], look: [4, 0, 0], root: [-.05, -.12, -.08], kL: [.06, 0, .08], kR: [.07, 0, -.14], R: [[-.60, .60, .50], [-.30, .90, .20], [-.10, .97, .10]], L: { to: [.38, .06, .06], pole: [.9, 0, 0], h: [0, .3, .95] } }],
      [.20, { hips: [4, -10, 0], chest: [14, -12, 0], root: [-.02, -.18, 0], R: [[-.50, .20, .84], [-.26, .30, .92], [-.10, .40, .90]] }, 'l'],
      [.27, { hips: [8, 6, 0], chest: [26, 14, -8], look: [6, 14, -14], root: [0, -.28, .06], kL: [.06, 0, .30], R: [[-.40, -.40, .82], [-.24, -.46, .85], [-.10, -.60, .80]] }, 'l'],
      [.36, { hips: [-8, -18, 0], chest: [-24, -30, 0], look: [4, 0, 0], root: [0, -.14, -.28], kL: [.08, .22, .24], kR: [.09, 0, -.42], R: [[-.76, .30, .56], [-.60, .70, .40], [-.50, .84, .10]], L: jar(.52, -.04, .10) }, 'l'],
      [.52, { hips: [6, -12, 3], chest: [26, -14, -6], look: [-2, 0, 6], root: [.02, -.32, -.30], kL: [.10, 0, .02], kR: [.11, 0, -.46], R: [[-.86, -.30, .40], [-.74, -.40, .54], [-.60, -.40, .70]], L: jar(.44, -.28, .14) }, 's'],
      [.68, { hips: [2, -8, -2], chest: [16, -8, 5], look: [0, 0, -5], root: [-.02, -.18, -.22], kR: [.09, 0, -.36] }, 's'],
      [.84, { hips: [1, -8, 0], chest: [12, -8, 0], look: [0, 0, 0], root: [0, -.11, -.08], kL: [.04, 0, .08], kR: [.06, 0, -.18], R: LOW, L: NEST }]]),
    // he draws it first: the head of the mace scrapes a half circle over the floor, from behind the left boot round to the right; then he heaves the bar up in front of him as one heaves a gate off its hinges, the jar well out at his left side, and sets the bar and the shoulder behind it against the wall, again and again
    'Jelly Rampart': sl(1.34, [[.21, 'whoosh'], [.42, 'cast']], [
      [.14, { hips: [14, 18, 0], chest: [46, 40, 0], look: [20, 0, 0], root: [.06, -.42, 0], kL: [.14, 0, .12], kR: [.12, 0, -.12], R: [[.10, -.60, .80], [.40, -.70, .60], [.60, -.56, .56]], L: jar(.50, -.30, -.02) }],
      [.29, { hips: [18, -14, 0], chest: [54, -28, 0], look: [16, 0, 0], root: [-.06, -.50, .02], kL: [.16, 0, .16], kR: [.18, 0, -.12], R: [[-.60, -.60, .52], [-.70, -.60, .40], [-.76, -.50, .40]] }, 'l'],
      [.35, { hips: [20, -10, 0], chest: [56, -10, 0], look: [14, 0, 0], root: [0, -.56, .06], R: { to: [-.32, -.46, .50], pole: [-.9, .2, -.2], h: [.90, -.10, .42] }, L: jar(.52, -.40, .10) }, 'l'],
      [.47, { hips: [-3, -8, 0], chest: [-8, -6, 0], look: [-4, 0, 0], root: [0, -.10, -.04], R: { to: [-.34, -.10, .50], pole: [-.9, .1, 0], h: [.90, .22, .38] }, L: jar(.54, -.32, .14) }, 's'],
      ...[[.62, 1], [.74, -1], [.86, 1], [.96, -1]].map(([t, r]) => [t, { hips: [r > 0 ? 14 : 8, -18, 0], chest: [r > 0 ? 32 : 20, -26, r * 3], look: [0, 0, r * 4], root: [r * .02, r > 0 ? -.40 : -.28, r > 0 ? .18 : .06], kL: [.10, 0, .40], kR: [.12, .04, -.36], R: { to: [-.34, -.16, r > 0 ? .52 : .42], pole: [-.9, .1, 0], h: [.86, .36, .38] }, L: jar(.54, -.36, r > 0 ? .18 : .10) }, 's']),
      [1.14, { hips: [2, -8, 0], chest: [14, -8, 0], look: [0, 0, 0], root: [0, -.14, 0], kL: [.05, 0, .12], kR: [.06, 0, -.12], R: LOW, L: NEST }, 's']], { full: true }),
    // it rains what lived here first: he rings for it, up on his toes at the rope, and hangs his whole weight on it
    'Primeval Downpour': sl(1.24, [[.23, 'whoosh'], [.44, 'hit']], [
      [.22, { hips: [-3, -8, 0], chest: [-10, -14, 6], look: [-32, 0, 0], root: [-.02, .08, .02], kL: [.02, .05, .06], kR: [.03, .06, -.04], R: { to: [-.26, .54, .20], pole: [-.9, 0, .2], h: [-.16, .97, .06] }, L: NEST }],
      [.33, { hips: [4, -6, 0], chest: [16, -4, 0], look: [-14, 0, 0], root: [0, -.20, .02], kL: [.06, 0, .12], kR: [.07, 0, -.10], R: { to: [-.38, .16, .34], pole: [-.9, 0, 0], h: [-.30, .93, .16] }, L: jar(.38, -.24, .24) }, 'l'],
      [.44, { hips: [14, -8, 0], chest: [44, -6, 0], look: [0, 0, 0], root: [0, -.50, .02], kL: [.10, 0, .14], kR: [.11, .04, -.12], R: { to: [-.38, -.30, .34], pole: [-.9, 0, 0], h: [-.40, .78, .44] }, L: AWAY }, 'l'],
      [.62, { hips: [2, -8, 0], chest: [10, -10, 4], look: [-30, 0, 0], root: [-.01, -.14, 0], R: { to: [-.42, .18, .28], pole: [-.9, 0, 0], h: [-.40, .90, .16] }, L: jar(.40, -.26, .20) }, 's'],
      [.80, { hips: [6, -8, 0], chest: [22, -8, -3], look: [-32, 8, 0], root: [.01, -.24, 0], R: { to: [-.44, -.12, .30], pole: [-.9, 0, 0], h: [-.50, .56, .66] } }, 's'],
      [1.04, { hips: [1, -8, 0], chest: [12, -8, 0], look: [-8, 0, 0], root: [0, -.10, 0], kL: [.04, 0, .10], kR: [.05, 0, -.10], R: LOW, L: NEST }, 's']]),
    // he leans back, and all of him opens, both arms wide, much wider than one thought; and it shuts: mace and jar are slammed together before his breast with whatever stood between them, the whole trunk goes down over it, and he keeps it in there and chews, twice, bent double; then the head goes back and it slides down
    'Devour Whole': sl(1.12, [[.18, 'whoosh'], [.36, 'cast']], [
      [.17, { hips: [-5, -10, 0], chest: [-14, -14, 0], look: [-16, 0, 0], root: [0, -.10, -.10], kL: [.06, 0, .10], kR: [.07, 0, -.14], R: [[-.90, .10, .30], [-.80, .50, .20], [-.60, .78, 0]], L: jar(.58, .06, .14), jaw: [14, 0, 0] }],
      [.29, { hips: [-9, -8, 0], chest: [-28, -8, 0], look: [-30, 0, 0], root: [0, .04, -.10], kL: [.06, .02, .26], R: [[-.94, .30, -.10], [-.84, .54, -.10], [-.62, .76, -.20]], L: jar(.58, .20, .06), jaw: [36, 0, 0] }, 's'],
      [.38, { hips: [14, -8, 0], chest: [44, -8, 0], look: [8, 0, 0], root: [0, -.38, .20], kL: [.07, 0, .46], kR: [.08, 0, -.12], R: { to: [-.18, -.16, .46], pole: [-.9, .1, 0], h: [.80, .20, .56] }, L: { to: [.26, -.22, .44], pole: [.9, .1, 0], h: [0, .3, .95] }, jaw: [0, 0, 0] }, 'l'],
      [.52, { hips: [18, -6, 0], chest: [58, -2, 4], look: [14, 0, 5], root: [.02, -.50, .16], R: { to: [-.14, -.20, .42], pole: [-.9, .1, 0], h: [.84, .10, .52] }, L: { to: [.24, -.26, .40], pole: [.9, .1, 0], h: [0, .3, .95] }, jaw: [12, 0, 0] }, 's'],
      [.60, { hips: [16, -10, 0], chest: [50, -14, -4], look: [8, 0, -6], root: [-.02, -.44, .16], jaw: [0, 0, 0] }, 's'], [.69, { hips: [18, -6, 0], chest: [58, 0, 4], look: [12, 0, 5], root: [.01, -.51, .15], jaw: [10, 0, 0] }, 's'],
      [.84, { hips: [-5, -8, 0], chest: [-8, -8, 0], look: [-26, 0, 0], root: [0, -.08, .06], kL: [.05, 0, .26], kR: [.06, 0, -.10], jaw: [0, 0, 0], L: NEST, R: [[-.76, -.62, .20], [-.66, -.60, .46], [-.50, -.50, .70]] }, 's'],
      [.97, { hips: [1, -8, 0], chest: [12, -8, 0], look: [2, 0, 0], root: [0, -.12, .01], kL: [.03, 0, .14], R: LOW }, 's']]),
    // the first one is still hungry, and it is in the jar. He tears it up off the floor and gets it as far away from himself as his arm goes, straight up; and up there it begins to pull. It bends him after it to the left, to the right, further, further down, his legs giving a hand's breadth at a time, until it has him on his knees and goes into the floor with both his arms; and lets go of him, and he is thrown back
    'Primordial Singularity': sl(1.90, [[.21, 'whoosh'], [.42, 'hit']], [
      [.19, { hips: [18, -8, 0], chest: [58, 0, 0], look: [40, 0, 0], root: [0, -.56, 0], kL: [.12, 0, .14], kR: [.14, 0, -.12], L: { to: [.12, -.42, .34], pole: [.9, -.2, 0], h: [0, .3, .95] }, R: { to: [-.14, -.44, .34], pole: [-.9, -.2, 0], h: [.50, -.60, .56] } }],
      [.31, { hips: [2, -8, 0], chest: [6, 0, 0], look: [-4, 0, 0], root: [0, -.14, .02], L: { to: [.38, .10, .40], pole: [.9, -.2, 0], h: [0, .3, .95] }, R: [[-.60, -.76, .20], [-.50, -.80, .30], [-.50, -.76, .40]] }, 'l'],
      [.42, { hips: [-6, -8, 0], chest: [-18, 4, -8], look: [-38, 0, 0], root: [.02, .08, .02], kL: [.14, .05, .14], kR: [.15, .05, -.10], L: { to: [.32, .56, .18], pole: [.9, 0, 0], h: [0, .3, .95] }, R: [[-.70, -.66, -.30], [-.70, -.64, -.30], [-.66, -.60, -.44]] }, 'l'],
      [.58, { hips: [-4, 0, -10], chest: [-10, 14, -30], look: [-24, 0, -16], root: [-.06, -.08, .02], L: { to: [.50, .46, .20], pole: [.9, 0, 0], h: [0, .3, .95] }, R: [[-.86, -.40, -.30], [-.90, -.30, -.30], [-.86, -.10, -.50]] }, 's'],
      [.76, { hips: [2, -16, 8], chest: [4, -26, 24], look: [-20, 0, 12], root: [.09, -.24, .02], L: { to: [.36, .50, .22], pole: [.9, 0, .2], h: [0, .3, .95] }, R: [[-.66, -.70, .20], [-.60, -.74, .30], [-.60, -.66, .44]] }, 's'],
      [.92, { hips: [6, 6, -8], chest: [18, 20, -28], look: [-6, 10, -14], root: [-.05, -.40, .04], L: { to: [.52, .22, .30], pole: [.9, 0, 0], h: [0, .3, .95] }, R: [[-.86, -.40, -.10], [-.88, -.36, .14], [-.80, -.20, .54]] }, 's'],
      [1.06, { hips: [14, -4, 0], chest: [46, 0, 0], look: [20, 0, 0], root: [0, -.56, .06], kL: [.14, .02, .10], kR: [.16, .10, -.26], L: { to: [.30, -.20, .52], pole: [.9, .2, 0], h: [0, .3, .95] }, R: { to: [-.20, -.20, .50], pole: [-.9, .2, 0], h: [.40, -.50, .76] } }, 'l'],
      [1.18, { hips: [22, -4, 0], chest: [74, 0, 0], look: [44, 0, 0], root: [0, -.70, .06], L: { to: [.18, -.44, .42], pole: [.9, .3, 0], h: [0, .3, .95] }, R: { to: [-.10, -.46, .40], pole: [-.9, .3, 0], h: [.40, -.60, .70] } }, 'l'],
      [1.34, { chest: [78, 0, 4], root: [0, -.73, .06] }, 's'],
      [1.48, { hips: [-8, -14, 0], chest: [-20, -20, 0], look: [-10, 0, 0], root: [-.02, -.30, -.26], kL: [.16, 0, .16], kR: [.16, 0, -.40], L: jar(.50, -.22, .20), R: [[-.86, -.30, -.40], [-.80, -.40, -.46], [-.70, -.40, -.60]] }, 's'],
      [1.68, { hips: [3, -8, 0], chest: [18, -8, 0], look: [4, 0, 0], root: [0, -.18, -.06], kL: [.06, 0, .10], kR: [.08, 0, -.18], L: NEST, R: LOW }, 's']], { full: true }),
  },
  signs: {
    // Royal Belly Flop. He goes up like a cork, all of him drawn long; rolls himself up round the jar; and at the top he lets go of everything and lies down on the air, arms and legs out, swimming a little. The belly comes down first, the arms and the boots slap after it, the crown last; it throws him up again a hand's breadth, as jelly does, and he looks whether the jar is whole. Then the breast comes up on the fist with the mace in it, the rump goes back over the knees, and he is on one knee, and up
    signature: act('beast/breathing-idle', [[0, 0], [1.7, 1]], [[.02, 'whoosh'], [.44, 'whoosh'], [.80, 'hit']], { parts: [FLOP, RISE], dur: 1.70, full: true, loose: true, fade: .06, out: .22, keys: [
      [.05, { spine: [-10, 0, 0], chest: [-14, 0, 0], neck: [-6, 0, 0], head: [-12, 0, 0], aR: [.34, -.92, -.20], fR: [.30, -.95, 0], hR: [.24, -.94, .22], aL: [.44, -.84, .30], fL: [.10, -.30, .95], hL: [0, .3, .95] }],
      [.25, { spine: [18, 0, 0], chest: [22, 0, 0], neck: [12, 0, 0], head: [18, 0, 0], aR: [.60, -.34, .72], fR: [-.10, -.10, .99], hR: [.50, .70, .50], aL: [.46, -.66, .60], fL: [-.50, .10, .86] }, 's'],
      [.40, { spine: [-12, 0, 0], chest: [-16, 0, 0], neck: [-10, 0, 0], head: [-26, 0, 0], aR: [.90, .36, -.26], fR: [.86, .46, -.22], hR: [.84, .54, -.06], aL: [.74, .64, -.20], fL: [.50, .86, 0], hL: [0, .8, .6] }, 's'],
      [.51, { spine: [-10, 6, 0], chest: [-12, 12, 0], aR: [.92, -.10, -.38], fR: [.94, 0, -.34], hR: [.96, .14, -.20], aL: [.56, .82, -.06], fL: [.34, .94, .04] }, 's'],
      [.64, { spine: [-14, -6, 0], chest: [-16, -12, 0], head: [-20, 0, 0], aR: [.66, .70, -.26], fR: [.60, .78, -.18], hR: [.60, .80, -.04], aL: [.90, .36, -.26], fL: [.70, .70, -.06] }, 's'],
      [.79, { spine: [-14, 0, 0], chest: [-18, 0, 0], neck: [-14, 0, 0], head: [-26, 0, 0], aR: [.80, .36, -.48], fR: [.78, .42, -.46], hR: [.80, .50, -.32], aL: [.70, .60, -.38], fL: [.54, .82, -.18] }, 's'],
      [.87, { spine: [0, 0, 0], chest: [0, 0, 0], aR: [.88, .46, .02], fR: [.84, .52, .06], hR: [.78, .62, 0], aL: [.76, .64, .10], fL: [.60, .80, .06] }, 'i'],
      [.90, { neck: [4, 0, 0], head: [8, 0, 0] }, 'l'],
      [.945, { spine: [-8, 0, 0], chest: [-12, 0, 0], neck: [-6, 0, 0], head: [-14, 0, 0], aR: [.88, .40, -.20], fR: [.86, .46, -.16], aL: [.76, .62, -.20], fL: [.58, .80, -.10] }, 'o'],
      [.99, { aR: [.80, -.38, -.46], fR: [.21, .57, .79], hR: [.43, .85, -.29], aL: [.58, -.46, -.62], fL: [.44, .56, .70], hL: [.32, .88, -.35] }, 's'],
      [1.03, { spine: [0, 0, 0], chest: [-4, 0, 0], neck: [-6, 10, 0], head: [-14, 26, 0], aR: [.79, -.43, -.45], fR: [.23, .63, .74], hR: [.44, .83, -.35], aL: [.60, -.50, -.60], fL: [.42, .60, .66], hL: [.32, .88, -.36] }, 's'],
      [1.10, { spine: [-8, 0, 0], chest: [-14, 0, 0], neck: [-10, 0, 0], head: [-24, 0, 0], aR: [.97, -.11, -.23], fR: [.02, .38, .92], hR: [.42, .90, -.09], aL: [.84, -.20, -.50], fL: [.18, .48, .86], hL: [.33, .94, -.09] }, 's'],
      [1.16, { aR: [.98, .15, -.08], fR: [-.05, .53, .85], hR: [.37, .91, -.18], aL: [.99, .01, .04], fL: [.10, .52, .85], hL: [.38, .92, -.09] }, 'l'],
      [1.22, { spine: [-6, 4, 0], chest: [-12, 6, 0], neck: [-14, 0, 0], head: [-28, 0, 0], aR: [.86, .49, .15], fR: [.05, .64, .76], hR: [.32, .92, -.24], aL: [.90, .30, .30], fL: [.10, .60, .80], hL: [.20, .70, .68] }, 'l'],
      [1.29, { spine: [2, 4, 0], chest: [0, 6, 0], neck: [-14, 0, 0], head: [-30, 0, 0], aR: [.52, .65, .56], fR: [.35, .66, .66], hR: [.37, .90, -.10], aL: [.70, -.10, .70], fL: [-.20, .30, .93], hL: [0, .5, .86] }, 'l'],
      [1.38, { spine: [6, 0, 2], chest: [8, 0, 0], neck: [-8, 0, 0], head: [-20, 8, -4], aR: [.62, -.10, .78], fR: [.44, .10, .89], hR: [.20, .62, .76], aL: [.46, -.80, .38], fL: [-.16, .10, .98], hL: [0, .3, .95] }, 's'],
      [1.50, { spine: [10, 0, 4], chest: [10, -4, 3], neck: [-6, 6, 0], head: [-14, 14, -5], aR: [.74, -.50, .44], fR: [.70, -.40, .59], hR: [.56, -.10, .82] }, 's'],
      [1.68, { spine: [9, 0, 4], chest: [9, -6, 3], neck: [2, 0, 0], head: [-12, 6, -5], aR: [.74, -.66, .06], fR: [.72, -.63, .29], hR: [.66, -.64, .40], aL: [.36, -.88, .28] }, 's']] }),
    // Royal Deluge. The jar that hangs up there is as big as a chapel. He goes down for it, throws the head of the mace over its rim and hangs himself on the haft with all he weighs, boots kicking a foot above the floor; it gives; and he comes down with it, on his backside, legs out before him, the mace into the floor between them. That rocks him back until his boots stand in the air, and forward again; the head of the mace goes on the stones beside him, the right boot in under him, and he climbs up the haft on to his feet
    great: sl(1.80, [[.18, 'whoosh'], [.60, 'whoosh'], [.75, 'cast']], [
      [.16, { hips: [14, -22, -4], chest: [40, -40, 8], look: [-20, 0, 0], root: [-.06, -.52, -.06], kL: [.08, 0, .14], kR: [.10, 0, -.16], R: [[-.60, -.74, -.30], [-.56, -.66, -.50], [-.50, -.40, -.76]], L: AWAY }],
      [.28, { hips: [-6, 0, 0], chest: [-14, 4, 6], look: [-44, 0, 0], root: [0, .10, .04], kL: [.02, .06, .04], kR: [.03, .08, -.06], R: { to: [-.24, .58, .16], pole: [-.9, .1, .1], h: [-.04, .90, .40] }, L: jar(.52, -.14, .04) }, 'l'],
      [.40, { hips: [-10, 6, 6], chest: [-16, 8, 12], look: [-40, 0, 0], root: [.05, .34, .06], kL: [.10, .52, .24], kR: [.06, .30, -.30], R: { to: [-.24, .62, .10], pole: [-.9, .1, .1], h: [.04, .94, .34] }, L: jar(.54, -.06, .02) }, 's'],
      [.52, { hips: [2, -8, -6], chest: [-6, -8, 8], look: [-38, 0, 0], root: [-.04, .37, .04], kL: [.06, .34, -.24], kR: [.12, .56, .22], R: { to: [-.25, .60, .14], pole: [-.9, .1, .1], h: [.04, .90, .44] } }, 's'],
      [.62, { hips: [16, 0, 0], chest: [26, 0, 4], look: [-14, 0, 0], root: [0, .20, 0], kL: [.10, .52, .40], kR: [.12, .50, .34], R: { to: [-.26, .40, .42], pole: [-.9, .1, 0], h: [.06, .60, .80] } }, 's'],
      [.75, { hips: [-4, 0, 0], chest: [30, 6, -4], look: [0, 0, 0], root: [0, -.92, -.24], kL: [.20, .02, .58], kR: [.22, .02, .50], R: { to: [-.10, -.28, .56], pole: [-.9, -.1, 0], h: [.10, -.34, .93] }, L: jar(.52, .06, .14) }, 'i'],
      [.80, { hips: [-2, 0, 0], chest: [38, 6, -4], look: [-8, 0, 0], root: [0, -.98, -.26], L: jar(.50, -.24, .20) }, 'o'],
      [.98, { hips: [-34, -4, 3], chest: [-22, -10, 6], look: [-14, 0, 0], root: [0, -1.01, -.34], kL: [.18, .62, .66], kR: [.22, .50, .58], R: [[-.80, -.50, .34], [-.76, -.40, .50], [-.60, -.50, .60]], L: jar(.54, -.12, .10) }, 's'], [1.09, { hips: [-8, -6, 0], chest: [16, -10, 2], look: [-10, 0, 0], root: [0, -.97, -.26], kL: [.18, .10, .56], kR: [.19, .01, .24], R: { to: PROP[0], ...POST } }, 's'],
      [1.20, { hips: [16, -10, -4], chest: [50, -14, -6], look: [-4, 0, 0], root: [-.06, -.80, -.12], kL: [.14, 0, .38], kR: [.16, 0, .04], R: { to: PROP[1], ...POST }, L: jar(.50, -.22, .22) }, 's'],
      [1.36, { hips: [20, -10, -3], chest: [52, -14, -4], look: [-10, 4, 2], root: [-.04, -.56, .02], kL: [.10, 0, .26], kR: [.12, 0, -.08], R: { to: PROP[2], ...POST } }, 's'], [1.48, { hips: [10, -8, -2], chest: [30, -10, -2], look: [-12, 4, 2], root: [-.02, -.30, .04], R: { to: PROP[3], ...POST } }, 's'],
      [1.60, { hips: [0, -8, -2], chest: [8, -8, -6], look: [-18, 10, -6], root: [.02, -.08, .02], kL: [.03, 0, .12], kR: [.05, 0, -.11], R: LOW, L: NEST }, 's']], { full: true }),
  },
};
