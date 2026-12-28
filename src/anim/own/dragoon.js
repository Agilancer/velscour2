import { act, hit, cast, late, poise, warded } from './kit.js'; import WARD from './dragoon_ward.js';
import { aloft, on, plain, stand } from './line.js'; import { qEuler, qMul, qRot } from '../../core/math.js';

// ---- The dragoon: a bird of prey with a spear. Side on, weight on the back leg, chin high, the spear swept back past the right shoulder like a wing and the little shield held out before him; no blow without a hop, and every one ends with a spring back.
// Told by the floor (see line.js): [outwards, up, forwards] for arms and spear, [pitch, yaw, roll] for hips, back and eyes ([pitch, yaw] of the face against the way he goes).
const S = { hips: [0, -30, 0], spine: [2, 6, 2], chest: [-8, 10, 0], look: [-12, 3, 0], root: [0, -.10, -.06], kL: [.0, 0, .25], kR: [.05, 0, -.24],
  aR: [.64, -.76, -.04], fR: [.56, .28, .78], hR: [.46, .87, -.26], aL: [.56, -.66, .50], fL: [-.62, .10, .78] };
// The disc is strapped to the forearm, so it lies where the forearm lies: beside it, never across it, its painted side to whoever looks at him, from before and from above. No deed says how it hangs, only where the arm is
// (and, if it must, where the disc would like to look: face). It used to be told by hand, and in most deeds its wood was turned to the world and the arm stood before it or went through it.
const U = (v) => { const l = Math.hypot(...v) || 1; return v.map((q) => q / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], about = (n, v, w) => { const c = Math.cos(w), s = Math.sin(w), x = cross(n, v), d = dot(n, v) * (1 - c); return v.map((q, i) => q * c + x[i] * s + n[i] * d); }, off = (v, n) => { const d = dot(v, n); return v.map((q, i) => q - n[i] * d); };
const FACE = [.30, .46, .84], TURNS = 4, deg = 180 / Math.PI;                // TURNS: how fast it may turn about the arm, radians a second; on the way home half as much again
/** how the disc hangs on a forearm f when it looks to n: [yaw, pitch, roll]; it stands off at the elbow by k; was: how it hung a moment ago, so that it goes on over the top instead of spinning there (it is round, and turns by itself until its straps lie across the arm) */
const hung = (n, f, k = .28, was = [0, 0]) => { const v = U(n.map((q, i) => q + f[i] * k)), y = Math.atan2(v[0], v[2]) * deg, p = -Math.asin(v[1]) * deg, by = (a, b) => a - 360 * Math.round((a - b) / 360), [c, d] = [[by(y, was[0]), by(p, was[1])], [by(y + 180, was[0]), by(180 - p, was[1])]], far = (q) => Math.hypot((q[0] - was[0]) * Math.max(.2, Math.cos(p / deg)), q[1] - was[1]); return far(c) <= far(d) ? [...c, 0] : [...d, 0]; };
const disc = (f, to = FACE, k) => { f = U(f); return hung(U(off(to, f)), f, k); };
/** The chin is carried nine degrees higher than the poses were first written: from fifty degrees above his face was hair. Whoever looks up already looks no higher. */
const high = ([p, ...l]) => [p - 9 * Math.max(0, Math.min(1, (p + 26) / 14)), ...l];
/** The keys of a deed with the disc hung on them. From behind him to before him the left arm goes round by the outside: told straight across it went through his own elbow. The disc goes with the arm and turns on it no faster than a hand can.
 *  air: told by aloft(), which carries the arms along with the rib cage between two keys; then all this is reckoned there too (own). */
const Q = new Float64Array(24), ribs = (P, back, v) => { qEuler(Q, 0, ...P.hips); qEuler(Q, 4, 0, P.spin[0], 0); qMul(Q, 8, Q, 0, Q, 4); qEuler(Q, 0, ...P.spine); qMul(Q, 4, Q, 8, Q, 0); qEuler(Q, 0, ...P.chest); qMul(Q, 8, Q, 4, Q, 0); if (back) for (let i = 8; i < 11; i++) Q[i] = -Q[i]; qRot(Q, 12, Q, 8, ...v); return [Q[12], Q[13], Q[14]]; };
const worn = (keys, dur, hold, air, ev) => {
  const from = (ev.filter((e) => /^(hit|cast|throw)/.test(e[1])).at(-1)?.[0] ?? 9) + .06;
  const P = { hips: S.hips, spine: S.spine, chest: S.chest, spin: [0] }, into = (v) => (air ? ribs(P, 1, v) : v), out = []; let f = U(into(S.fL)), n = U(off(into(HOME), f)), wish = FACE, at = 0, was = S.sh, told = 0;
  const go = (t, g) => { const x = cross(f, g), s = Math.hypot(...x); if (s > 1e-6) n = about(x.map((q) => q / s), n, Math.atan2(s, dot(f, g))); f = g; const w = off(wish, f), l = Math.hypot(...w), a = Math.atan2(dot(cross(n, w), f), dot(n, w)), m = TURNS * (t > from + .1 ? 1.5 : 1) * (t - at) * Math.min(1, l * 1.6); n = U(off(about(f, n, Math.max(-m, Math.min(m, a))), f)); at = t; }, hang = () => (was = hung(n, f, .28, was));
  const way = (t, g) => { const cut = (t0, p, t1, q, i) => { const c = dot(p, q); if (i > 2 || c > .77 || t1 - t0 < .03) return; const k = Math.max(0, .5 - c) * .5, m = U([p[0] + q[0] + k * .9, p[1] + q[1] - k * .2, p[2] + q[2] + k * .5]), tm = (t0 + t1) / 2; cut(t0, p, tm, m, i + 1); go(tm, m); out.push([tm, { ...(air ? { own: 1 } : {}), fL: m, sh: hang() }]); cut(tm, m, t1, q, i + 1); }; cut(at, f, t, g, 0); };
  // still: said out loud here, for the disc of a key is told by the ribs even if the key is not
  const said = {}; if (air) keys = keys.flatMap(([t, { still, ...v }, ...e]) => { const more = []; if (still) for (const own of [0, 1]) { const g = {}; for (const c in said) if (said[c][1] === own && !v[c] && !(/^[kl][LR]$/.test(c) && (v['k' + c[1]] || v['l' + c[1]]))) g[c] = said[c][0]; if (Object.keys(g).length) more.push([t, own ? { own, rests: 1, ...g } : { rests: 1, ...g }, ...e]); } for (const c in v) if (c !== 'own' && c !== 'face') { if (/^[kl][LR]$/.test(c)) delete said[(c[0] === 'k' ? 'l' : 'k') + c[1]]; said[c] = [v[c], v.own ? 1 : 0]; } return [[t, v, ...e], ...more]; });
  for (const [t, { face, rests, ...v }, ...e] of keys) {
    if (rests) { if (v.fL) { at = t; out.push([t, { own: 1, sh: was }, ...e]); } out.push([t, v, ...e]); continue; }
    if (v.look) v.look = high(v.look); for (const c in P) if (v[c]) P[c] = v[c]; const mine = air && !v.own;
    if (v.fL) { const g = U(mine ? into(v.fL) : v.fL); wish = mine ? into(face || FACE) : face || FACE; if (told) way(t, g); go(t, g); if (mine) out.push([t, { own: 1, sh: hang() }]); else v.sh = hang(); told = 1; } else if (told && v.still) at = t; out.push([t, v, ...e]);
  }
  if (told && !hold && at < dur - .05) { for (const c in P) P[c] = S[c] || [0]; wish = into(HOME); way(dur, U(into(S.fL))); }
  // and the spear goes home as fast at the beginning of its way as in the middle: told from key to key it hung, and then snatched
  for (const c of ['aR', 'fR', 'hR']) { let a = null; const on = (t, v, own) => { const b = U(v); if (a && a[2] === own && a[0] >= from) { const w = Math.acos(Math.max(-1, Math.min(1, dot(a[1], b)))), m = Math.min(5, Math.ceil(w / .6)); if (w < 3) for (let i = 1; i < m; i++) { const u = i / m; out.push([a[0] + (t - a[0]) * u, { ...(own ? { own: 1 } : {}), [c]: b.map((q, k) => (a[1][k] * Math.sin((1 - u) * w) + q * Math.sin(u * w)) / Math.sin(w)) }]); } } a = [t, b, own]; }; for (const [t, v] of keys) if (v[c]) on(t, v[c], v.own ? 1 : 0); else if (v.still && a) a[0] = t; if (a && !hold && a[0] < dur - .05) on(dur, S[c], 0); }
  return out.sort((a, b) => a[0] - b[0]);
};
const HOME = [.35, .10, .93]; S.sh = disc(S.fL, HOME, .35);
const P0 = plain(S, {}, true), L = (d, ev, keys, o) => P0(d, ev, worn(keys, d, o?.hold, false, ev), o), lay = (at, { face, ...P }) => on(at, { ...P, sh: disc(P.fL, face) });
const J = { hips: [0, 1.303, 0], L: { h: [.151, 1.177, 0], f: [.242, .191, -.032] }, R: { h: [-.148, 1.176, 0], f: [-.242, .191, .032] } }, A0 = aloft(S, J, {}, true), A = (d, ev, keys, o) => A0(d, ev, worn(keys, d, o?.hold, true, ev), o);         // this skeleton, for what leaves the floor

export default warded({
  // the hind leg bent like a spring, the wing on that side lower
  soft: .36,          // no deed gives the body back to the stand faster than this
  straps: { way: 20, at: [-.035, .008], deep: .095, arm: [.18, .055] },          // the little disc is buckled across his forearm (buckle.js): the arm lies behind it, not in it
  poise: poise(7.2, { root: [-.14, -.03, -.05], hips: [0, -3, -9], spine: [0, 1, 4], chest: [-3, 3, 7], neck: [0, -2, 0], head: [-1, 0, -7], kL: [-.03, 0, .15], kR: [.04, 0, -.17] }, { root: [-.08, .005, .01], hips: [0, -2, -5], chest: [0, 3, 4], head: [0, -10, 0] }),
  stance: stand(S, true),
  runPose: { aR: [.46, -.80, -.36], fR: [.40, -.06, .90], hR: [.28, .50, .84], aL: [.50, -.70, .50], fL: [-.69, .30, .66], neck: [-14, 0, 0], head: [-20, 0, 0] },
  gait: { carry: { L: [10, 12], R: [6, 5], turn: [10, 2], late: .08, nod: [1, 1] }, armSwing: .12, twist: .5, bob: 2.0, lean: 0, runLean: 20 }, moves: { ward: true, gaze: { by: .7, most: 40, up: 16, low: 16, nape: 24, flinch: -4 }, idle: ['plain/idle'], walk: { f: 'plain/walkingb', b: 'plain/walkingb', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, run: { f: 'plain/runningb', b: 'plain/runningb', l: 'plain/left-strafe', r: 'plain/right-strafe' }, keep: { hips: [.88, 0, 0], spine: [.8, .5, .5], chest: [.8, .5, .55], neck: [.8, .6, .5], head: [.7, .7, .6], root: [.9, 0, 0], kL: [.5, 0, 0], kR: [.35, 0, 0], left: 1, right: 1, sh: 1 }, rest: 1.1 },
  clips: {
    // his own spring, when nobody asks for more: off both feet, wings open, the spear trailing, down on one deep knee
    leap: A(.96, [[.14, 'jump'], [.64, 'hit']], [
      [.10, { root: [0, -.50, -.04], kL: [0, 0, .20], kR: [.05, 0, -.20], hips: [30, -20, 0], spine: [22, 4, 0], chest: [6, 6, 0], look: [-6, 0, 0], aR: [.70, -.50, -.50], fR: [.60, .10, -.60], hR: [.50, .30, -.80], aL: [.66, -.60, -.46], fL: [.60, -.30, -.40] }],
      [.24, { root: [0, .06, .04], lL: [.02, -.94, -.20], lR: [.02, -.90, -.36], hips: [16, -20, 0], spine: [-4, 4, 0], chest: [-14, 6, 0], look: [-20, 0, 0], aR: [.90, .20, -.36], fR: [.84, .40, -.30], hR: [.70, .60, -.40], aL: [.92, .20, -.30], fL: [.86, .40, -.10] }],
      [.42, { still: 1, lL: [.06, -.56, .50, 20], lR: [.04, -.80, -.30, 30], hips: [24, -20, 0] }],
      [.60, { lL: [.06, -.80, .40, 0], lR: [.10, -.84, -.12, 10], hips: [20, -16, 0], spine: [16, 4, 0], chest: [4, 4, 0], look: [10, 0, 0] }],
      [.68, { root: [0, -.56, .10], kL: [.02, 0, .46], kR: [.10, 0, -.32, 34], hips: [26, -14, 0], spine: [26, 6, 0], chest: [8, 6, 0], look: [-4, 0, 0], aR: [.80, .10, -.50], fR: [.70, .30, -.50], hR: [.56, .40, -.70], aL: [.80, -.40, .10], fL: [.60, -.30, .50] }], [.78, { still: 1, root: [0, -.50, .08] }]]),
    // flat over the floor like a swallow, spear and shield folded back along his sides
    dash: L(.36, [[.02, 'whoosh']], [
      [.04, { aR: [.80, -.20, -.10], fR: [.66, .20, .30], hR: [.60, .60, .40] }],
      [.10, { root: [0, -.26, .16], hips: [20, -22, 0], spine: [24, 4, 0], chest: [14, 6, 0], look: [-8, 2, 0], aR: [.70, -.40, -.56], fR: [.36, -.20, .90], hR: [.12, .0, .99], aL: [.80, -.30, -.36], fL: [.66, -.10, .20], kL: [0, .16, .50], kR: [.05, .10, -.56] }],
      [.26, { still: 1, root: [0, -.22, .20], hips: [24, -20, 0], hR: [.08, .04, .99] }]], { fade: .05 }),
    // the beak: a hop off the back foot, the point whips over the shoulder and pecks, and he is gone again
    swing1: L(.70, hit(.23, .1), [
      [.10, { root: [0, -.20, -.16], hips: [2, -52, 0], spine: [6, -4, 0], chest: [-2, -14, 0], look: [2, 4, 0], aR: [.66, .20, -.72], fR: [.30, .86, -.10], hR: [.24, .62, -.74], aL: [.36, -.40, .84], fL: [-.71, .10, .69] }],
      [.17, { root: [0, -.02, .16], kL: [0, .16, .56], kR: [.04, .05, -.24], hips: [6, -20, 0], aR: [.76, .36, .30], fR: [.40, .64, .66], hR: [.10, .40, .91] }],
      [.23, { root: [0, -.24, .40], kL: [0, 0, .76], kR: [.04, 0, -.40], hips: [12, 10, 0], spine: [12, 10, 0], chest: [8, 18, 0], look: [4, 0, 0], aR: [.12, -.06, .99], fR: [0, -.10, .99], hR: [0, -.20, .98], aL: [.90, -.20, -.36], fL: [.82, .36, -.40], face: [.20, .40, -.90] }],
      [.31, { root: [0, -.27, .44], kL: [0, 0, .76], hips: [14, 14, 0], chest: [10, 24, 0], hR: [0, -.26, .96], aL: [.90, -.10, -.40], fL: [.82, .40, -.36], face: [.20, .40, -.90] }], [.40, { aL: [.84, -.40, .0], fL: [.66, .26, .66], face: [.70, .10, .70] }],
      [.50, { root: [0, -.04, .12], kL: [0, .14, .46], kR: [.05, 0, -.26], hips: [2, -20, 0], spine: [2, 4, 0], chest: [-6, 6, 0], aR: [.60, -.56, .30], fR: [.40, .50, .76], hR: [.40, .76, .50], aL: [.60, -.70, .20], fL: [-.47, .16, .87] }]]),
    // the wing: the right foot comes through and the whole spear goes round at the height of the throat, out behind the left shoulder
    swing2: L(.74, hit(.29, .14), [
      [.12, { root: [-.02, -.20, -.10], hips: [4, -62, 0], spine: [4, -14, 0], chest: [-2, -26, 0], look: [0, 6, 0], aR: [.80, -.14, -.58], fR: [.60, .10, -.80], hR: [.42, .16, -.90], aL: [.20, -.56, .80], fL: [-.60, .20, .78] }],
      [.21, { root: [0, -.06, .12], kR: [.12, .14, .16], hips: [4, -10, 4], aR: [.96, -.04, .20], fR: [.90, .0, .40], hR: [.94, .06, .34] }],
      [.29, { root: [0, -.12, .28], kR: [.10, 0, .50], kL: [.04, 0, .10], hips: [6, 34, 6], spine: [4, 14, 0], chest: [2, 20, 0], look: [2, -4, 0], aR: [.42, -.04, .90], fR: [.12, .02, .99], hR: [.10, -.04, .99], aL: [.90, -.20, -.30], fL: [.80, .30, -.50] }],
      [.38, { root: [.02, -.16, .30], kR: [.10, 0, .50], hips: [8, 52, 6], chest: [2, 34, 0], look: [2, -8, 0], aR: [-.30, -.06, .95], fR: [-.84, .10, .50], hR: [-.92, .14, .30], aL: [.86, -.36, -.40] }],
      [.50, { root: [0, -.06, .14], kR: [.10, .10, .14], hips: [2, 10, 0], chest: [-4, 16, 0], aR: [.30, -.46, .84], fR: [-.20, .46, .86], hR: [-.30, .92, .26], aL: [.70, -.60, .10], fL: [-.38, .10, .92] }],
      [.61, { root: [0, -.08, 0], kR: [.05, 0, -.20], hips: [0, -20, 0], aR: [.62, -.60, .20], fR: [.44, .40, .76], hR: [.34, .93, -.10] }]]),
    // the stoop: up with the knees under him, then down on the point with everything he weighs
    swing3: L(1.12, hit(.42, .17), [
      [.11, { root: [0, -.40, -.06], kL: [0, 0, .25], kR: [.05, 0, -.24], hips: [14, -34, 0], spine: [16, 0, 0], chest: [8, 0, 0], look: [-12, 2, 0], aR: [.60, -.56, -.60], fR: [.40, -.30, -.60], hR: [.36, .40, -.84], aL: [.60, -.70, -.30], fL: [.40, -.50, .50] }],
      [.27, { root: [0, .40, .16], kL: [.02, .50, .30], kR: [.06, .34, -.10], hips: [-8, -26, 0], spine: [-6, 0, 0], chest: [-14, -6, 0], look: [14, 2, 0], aR: [.46, .80, .10], fR: [.10, .92, .10], hR: [.06, -.20, .98], aL: [.60, .40, .60], fL: [.10, .60, .80] }],
      [.36, { root: [0, .22, .34], kL: [.02, .22, .62], kR: [.06, .22, -.16], hips: [6, -10, 0], aR: [.34, .80, .46], fR: [.04, .66, .74], hR: [.02, -.76, .64] }],
      [.42, { root: [0, -.50, .40], kL: [.02, 0, .72], kR: [.06, .02, -.40], hips: [14, 0, 0], spine: [16, 4, 0], chest: [10, 8, 0], look: [-8, 0, 0], aR: [.36, .10, .92], fR: [.0, -.06, .99], hR: [.0, -.90, .43], aL: [.60, .70, -.38], fL: [.46, .84, -.26], face: [.50, .10, -.86] }],
      [.55, { root: [0, -.55, .42], kL: [.02, 0, .72], kR: [.06, .02, -.40], hips: [16, 4, 0], chest: [12, 12, 0], look: [-14, 0, 0], hR: [.02, -.91, .41], aL: [.62, .66, -.40], fL: [.48, .82, -.26], face: [.50, .10, -.86] }], [.67, { aR: [.80, -.16, .58], fR: [.50, .16, .85], hR: [.12, -.40, .91] }], [.76, { hR: [.26, .30, .92] }], [.70, { aL: [.80, .0, .30], fL: [.40, .50, .76], face: [.80, .0, .60] }],
      [.84, { root: [0, -.02, .14], kL: [.0, .18, .40], kR: [.05, .02, -.26], hips: [0, -20, 0], spine: [2, 4, 0], chest: [-8, 6, 0], look: [-2, 2, 0], aR: [.66, -.50, .30], fR: [.50, .50, .70], hR: [.50, .84, .16], aL: [.60, -.66, .30], fL: [-.46, .20, .86] }]], { full: true, steps: [[.11, .40, 'L', .34], [.12, .42, 'R', .30, 34], [.66, .84, 'L', .10, 0, 'home'], [.84, 1.02, 'R', .07, 0, 'home']] }),
    // the heron: it stands, it looks, and then the whole neck goes out at once, level, with the leg behind it. His first blow pecks from above; this one goes straight in, on the longest stride he has, the shoulder behind the shaft and the disc laid on his breast
    swing4: L(.74, hit(.25, .12), [
      [.12, { hips: [0, -58, 0], spine: [2, -8, 0], chest: [-6, -16, 0], look: [-2, 4, 0], aR: [.70, -.50, -.62], fR: [.34, -.10, .93], hR: [.10, .02, .99], aL: [.46, -.40, .80], fL: [-.62, .20, .76] }],
      [.25, { hips: [8, 20, 0], spine: [6, 12, 0], chest: [0, 28, 0], look: [-4, 0, 0], aR: [.10, .06, .99], fR: [.0, .04, .99], hR: [.0, .0, 1], aL: [.50, -.60, .62], fL: [-.90, .24, .36], face: [.10, .30, .95] }],
      [.35, { still: 1, hips: [10, 26, 0], chest: [2, 32, 0], hR: [.0, -.02, .99] }],
      [.56, { hips: [2, -18, 0], spine: [2, 4, 0], chest: [-6, 8, 0], look: [-2, 2, 0], aR: [.62, -.56, .24], fR: [.44, .40, .80], hR: [.40, .74, .50], aL: [.62, -.64, .26], fL: [-.46, .10, .88] }]], { legs: ['dragoon/attack-heron', [[0, .13], [.12, .27], [.25, .42], [.35, .53], [.52, .72], [.74, .98]]] }),
    // the talon: he turns his flank to them, the disc goes out behind him like a wing, the spear stands up beside him where it was, and the hind boot comes through, sole first, at the height of a breast. They watch the point, that is why it lands
    swing5: late(act('dragoon/attack-talon', [[0, .05], [.12, .10], [.21, .19], [.29, .40], [.37, .47], [.54, .66], [.76, .92], [1.04, 1.25]], hit(.30, .12), { fade: .08, out: .34, home: .72 }), () => [
      [.14, lay([0, 58, 0], { aR: [.60, -.60, .30], fR: [.20, .10, .97], hR: [.30, .90, .20], aL: [.60, -.56, .40], fL: [.10, .10, .98] })],
      [.30, lay([0, 83, -18], { aR: [.84, -.40, .0], fR: [.50, .50, .70], hR: [.56, .76, -.32], aL: [.80, .10, -.50], fL: [.70, .60, -.30] })],
      [.40, lay([0, 85, -19], { aR: [.84, -.40, .0], fR: [.50, .50, .70], hR: [.56, .76, -.32], aL: [.80, .16, -.54], fL: [.70, .60, -.36] })],
      [.66, lay([0, 60, -1], { aR: [.84, -.40, .0], fR: [.50, .50, .70], hR: [.56, .76, -.32], aL: [.70, -.50, .10], fL: [.40, .10, .80] })],
      [.90, lay([7, 4, 4], { aR: S.aR, fR: S.fR, hR: S.hR, aL: S.aL, fL: [-.40, .10, .86] })]]),
    // the crane: on one leg, both wings open
    cast: L(.70, cast(.26, .12), [
      [.12, { root: [0, -.30, -.02], hips: [10, -34, 0], spine: [12, 4, 0], chest: [6, 0, 0], look: [12, 4, 0], aR: [.20, -.84, .50], fR: [-.40, -.10, .90], hR: [.30, .40, .86], aL: [.10, -.80, .56], fL: [-.80, .10, .60] }],
      [.26, { root: [0, .05, -.10], kL: [.02, .42, .16], kR: [.05, 0, -.18], hips: [-6, -24, 0], spine: [-6, 6, 0], chest: [-14, 8, 0], look: [-10, 2, 0], aR: [.88, .40, -.10], fR: [.72, .66, .10], hR: [.48, .87, .06], aL: [.86, .34, .30], fL: [.80, .50, .34] }],
      [.42, { root: [0, .06, -.08], kL: [.02, .40, .20], look: [-12, -4, 0], aR: [.90, .30, -.16], fR: [.76, .62, .0], hR: [.56, .82, -.04], aL: [.88, .24, .32] }],
      [.55, { root: [0, -.12, -.02], kL: [.0, .0, .28], hips: [2, -28, 0], aR: [.66, -.60, -.10], aL: [.60, -.60, .40] }]]),
    // a skip, and the spear goes out of the hand; it comes back to it from above
    throw: L(.74, cast(.25, .1, 'throw'), [
      [.13, { root: [0, -.12, -.18], kL: [0, .16, .40], hips: [-4, -66, 0], spine: [-4, -10, 0], chest: [-10, -24, 0], look: [-4, 6, 0], aR: [.70, .48, -.60], fR: [.50, .84, -.10], hR: [.04, .14, .99], aL: [.30, .10, .95], fL: [-.55, .20, .81] }],
      [.25, { root: [0, -.16, .32], kL: [0, 0, .70], kR: [.05, .02, -.36], hips: [12, 10, 0], spine: [12, 10, 0], chest: [6, 22, 0], look: [2, 0, 0], aR: [.30, .60, .74], fR: [.06, .40, .91], hR: [.0, -.02, 1], aL: [.76, -.50, -.40], fL: [.60, .0, -.60] }],
      [.36, { root: [0, -.24, .38], kL: [0, 0, .70], kR: [.06, .10, -.30], hips: [22, 24, 0], chest: [14, 34, 0], aR: [-.20, -.56, .80], fR: [-.50, -.56, .60], hR: [-.30, .30, .90], aL: [.80, .10, -.50] }],
      [.52, { root: [0, -.04, .14], kL: [0, 0, .50], kR: [.05, .0, -.10], hips: [0, -14, 0], spine: [0, 6, 0], chest: [-10, 4, 0], look: [-14, -8, 0], aR: [.66, .56, .30], fR: [.40, .90, .10], hR: [.44, .88, -.14], aL: [.60, -.60, .30], fL: [-.46, .20, .86] }]], { gone: { R: [.25, .50] } }),
    // the knees give, and he is a stride further off and a hand lower: the disc stays out where it is met, the spear lies back like a folded wing
    guard: L(.52, [], [
      [.06, { root: [0, -.30, -.04], hips: [6, -36, 0], spine: [6, 4, 0], chest: [-4, 6, 0], look: [-16, 2, 0], aR: [.74, -.56, -.36], fR: [.60, .10, .20], hR: [.70, .60, -.36], aL: [.36, -.20, .92], fL: [-.36, .30, .88] }],
      [.15, { root: [0, -.20, -.32], kL: [.0, .16, .16], kR: [.05, .12, -.44], hips: [8, -38, 0], spine: [8, 4, 0], chest: [-4, 4, 0], aR: [.78, -.46, -.42], fR: [.70, .10, -.20], hR: [.84, .40, -.36], aL: [.30, .0, .95], fL: [-.30, .24, .92] }],
      [.26, { root: [0, -.52, -.42], kL: [.0, .0, .22], kR: [.06, 0, -.70], hips: [12, -36, 0], spine: [8, 4, 0], chest: [-6, 6, 0], look: [-18, 2, 0], hR: [.86, .34, -.38] }],
      [.36, { root: [0, -.44, -.32], kL: [.0, 0, .20], kR: [.05, .0, -.60], aR: [.74, -.60, -.30], fR: [.64, .14, .20], hR: [.76, .56, -.34], aL: [.40, -.24, .88], fL: [-.44, .22, .87] }]], { out: .18, full: true }),
    // from above: he goes down on the hind leg behind the raised knee, the disc before knee and breast, the spear flat out on the other side to keep him up
    guard2: L(.46, [], [
      [.07, { root: [0, -.30, -.16], kL: [.0, .20, .26], hips: [2, -44, 0], spine: [6, 0, 0], chest: [-4, 2, 0], look: [-18, 6, 0], aR: [.90, -.40, .10], fR: [.90, -.10, .30], hR: [.86, .24, .30], aL: [.46, -.50, .74], fL: [-.70, .20, .68] }],
      [.18, { still: 1, root: [0, -.42, -.24], kL: [.0, .36, .34], hips: [2, -48, -4], look: [-20, 6, 4], aR: [.92, -.30, .10], fR: [.92, -.10, .36], hR: [.88, -.10, .46] }],
      [.30, { still: 1, root: [0, -.36, -.20], kL: [.0, .30, .30], hR: [.90, .06, .40] }]], { out: .18, full: true }),
    // he goes with the blow: folds round it, one foot flies back, and there he hangs over it for a breath before the hind leg pushes him up again
    hurt: L(.74, [], [
      [.07, { root: [0, -.10, -.36], kR: [.05, .10, -.62], hips: [-14, -26, 0], spine: [28, 6, 0], chest: [36, 8, 0], look: [10, 2, 6], aR: [.86, -.16, .40], fR: [.74, .20, .60], hR: [.80, .56, .20], aL: [.80, -.20, .56], fL: [.30, .10, .94] }],
      [.24, { still: 1, root: [0, -.24, -.42], kR: [.05, 0, -.78], hips: [-6, -30, 0], look: [16, 6, 4], hR: [.84, .50, .10] }],
      [.42, { root: [0, -.30, -.34], kR: [.05, 0, -.76], hips: [2, -36, 0], spine: [10, 6, 0], chest: [4, 8, 0], look: [-16, 4, 4], aR: [.72, -.56, .0], fR: [.60, .24, .74], hR: [.64, .74, -.06], aL: [.64, -.60, .44], fL: [-.40, .06, .92] }],
      [.58, { root: [0, -.14, -.16], kR: [.05, .06, -.44], hips: [4, -32, 0], look: [-4, 2, 0] }]]),
    // spun off the shoulder: the spear flies out and brings him round again
    hurt2: L(.68, [], [
      [.07, { root: [.05, -.12, -.12], hips: [2, -58, -6], spine: [4, -14, -8], chest: [-4, -20, -8], look: [0, -18, -16], aR: [.94, .10, -.30], fR: [.90, .30, .10], hR: [.66, .74, -.14], aL: [.40, -.60, .70], fL: [-.61, .00, .79] }],
      [.21, { still: 1, root: [.07, -.15, -.15] }], [.38, { root: [.04, -.24, -.12], kR: [.12, 0, -.38], hips: [6, -44, 0], spine: [8, 0, 0], chest: [-2, 4, 0], look: [10, 10, 4], aR: [.80, -.40, -.36], fR: [.70, .10, .50], hR: [.74, .60, -.30] }],
      [.52, { root: [.01, -.10, -.06], kR: [.07, .05, -.28], hips: [0, -30, 0], look: [-4, 4, 0] }]]),
    // low, into the leg he stands before: the knee gives, he catches himself on the shaft as on a railing, hangs there, and is hauled up by it
    hurt3: L(.76, [], [
      [.08, { root: [.03, -.36, .02], kL: [.02, 0, .26], kR: [.08, 0, -.26], hips: [18, -20, 10], spine: [14, 6, 8], chest: [2, 4, 6], look: [4, 14, 10], aR: [.46, -.56, .70], fR: [.10, .0, .99], hR: [.10, .99, .0], aL: [.86, -.40, .10], fL: [.80, -.10, .50] }],
      [.25, { still: 1, root: [.04, -.48, .03], hips: [22, -16, 12], look: [-6, 10, 6], aR: [.46, -.40, .78], fR: [.10, .10, .98], aL: [.90, -.20, .0] }],
      [.44, { root: [.0, -.22, -.04], kL: [.0, .04, .26], kR: [.06, 0, -.26], hips: [8, -28, 0], spine: [6, 6, 0], chest: [-2, 8, 0], look: [-4, 4, 0], aR: [.60, -.50, .60], fR: [.40, .30, .86], hR: [.30, .94, .0], aL: [.66, -.60, .36], fL: [-.36, .06, .93] }],
      [.60, { root: [0, -.12, -.06], hips: [2, -30, 0], aR: [.64, -.72, .10], fR: [.52, .28, .80], hR: [.48, .86, -.10] }]]),
    // lifted out of his boots: up on his toes, breast hollow and both wings thrown open, one step back that catches him, and they shut again
    hurt4: L(.76, [], [
      [.08, { hips: [-4, -22, 0], spine: [10, 6, 0], chest: [20, 8, 0], look: [-6, 0, 4], aR: [.88, .10, .40], fR: [.80, .40, .40], hR: [.80, .60, .10], aL: [.90, .0, .40], fL: [.80, .20, .56] }],
      [.24, { still: 1, hips: [-12, -18, 0], spine: [-4, 6, 0], chest: [-4, 8, 0], look: [-14, 6, 8], aR: [.94, .30, -.10], fR: [.86, .50, .0], hR: [.86, .46, -.20], aL: [.94, .24, .0], fL: [.90, .36, .20] }],
      [.44, { hips: [6, -32, 0], spine: [8, 6, 0], chest: [2, 8, 0], look: [4, 2, 0], aR: [.76, -.50, .10], fR: [.62, .20, .74], hR: [.66, .72, .0], aL: [.70, -.56, .36], fL: [.10, .06, .98] }],
      [.60, { hips: [2, -30, 0], spine: [2, 6, 0], chest: [-6, 10, 0], look: [-4, 3, 0], aR: [.66, -.74, .0], hR: [.56, .80, -.14] }]], { legs: ['dragoon/impact-wings', [[0, .02], [.08, .14], [.24, .36], [.44, .75], [.76, 1.10]]], soles: [[.48, .76, 'R', 8]] }),
    // from behind: the breast goes forward, both arms are flung back like wings, a step catches him
    hurtB: L(.68, [], [
      [.07, { root: [0, -.04, .16], kL: [0, .12, .40], hips: [16, -26, 0], spine: [-8, 6, 0], chest: [-18, 8, 0], look: [-30, 4, 0], aR: [.70, -.36, -.62], fR: [.60, -.10, -.80], hR: [.56, .30, -.78], aL: [.86, -.30, -.40], fL: [.94, .10, -.10] }],
      [.21, { still: 1, root: [0, -.08, .21], chest: [-24, 8, 0] }], [.38, { root: [0, -.24, .26], kL: [0, 0, .62], hips: [18, -26, 0], spine: [12, 6, 0], chest: [4, 8, 0], look: [22, 4, 0], aR: [.72, -.60, .0], fR: [.56, .10, .60], hR: [.56, .70, -.44], aL: [.70, -.50, .30], fL: [-.25, .10, .91] }],
      [.52, { root: [0, -.10, .08], kL: [0, .07, .40], hips: [2, -30, 0], look: [-4, 4, 0] }]]),
    // from the left: he bends over it and hops aside
    hurtL: L(.68, [], [
      [.06, { root: [-.14, -.02, -.02], kR: [.16, .10, -.24], hips: [2, -34, 10], spine: [6, -2, 18], chest: [2, -18, 16], look: [6, -20, 24], aR: [.92, -.36, .10], fR: [.80, .40, .40], hR: [.80, .60, .0], aL: [.30, -.90, .30], fL: [-.47, -.10, .88] }],
      [.21, { still: 1, root: [-.19, -.06, -.04], kR: [.24, 0, -.24] }], [.38, { root: [-.14, -.20, -.04], kR: [.26, 0, -.24], hips: [4, -30, -4], spine: [4, 8, -4], chest: [-4, 10, -4], look: [0, 16, -8], aR: [.70, -.66, .0], hR: [.62, .76, -.20], aL: [.66, -.50, .56] }],
      [.52, { root: [-.05, -.08, -.05], kR: [.14, .06, -.24], look: [-3, 6, 0] }]]),
    // from the right, where the spear is: elbow and shaft are driven into the ribs
    hurtR: L(.68, [], [
      [.06, { root: [.14, -.06, -.02], kL: [.12, .10, .24], hips: [2, -20, -10], spine: [6, 20, -18], chest: [2, 36, -14], look: [6, 26, -26], aR: [.20, -.94, .20], fR: [-.10, .30, .95], hR: [.10, .98, .20], aL: [.90, -.20, .30], fL: [.70, .10, .70] }],
      [.21, { still: 1, root: [.19, -.10, -.04], kL: [.18, 0, .25] }], [.38, { root: [.12, -.24, -.04], kL: [.18, 0, .25], hips: [4, -36, 4], spine: [4, 2, 4], chest: [-4, 6, 4], look: [2, -8, 6], aR: [.78, -.60, .10], fR: [.60, .30, .70], hR: [.66, .72, -.10], aL: [.60, -.66, .46] }],
      [.52, { root: [.04, -.10, -.05], kL: [.08, .06, .25], look: [-3, 0, 0] }]]),
    // the spear is his crutch: he hangs on it, climbs down along it on to his knees, then it goes one way and he the other
    die: late(act('~dead/dying', [[0, .10], [.36, .57], [.70, .84], [1.04, 1.10], [1.46, 1.90], [1.71, 2.25], [2.26, 3.2]], [[1.84, 'fall']], { hold: true, full: true, fade: .10 }), () => [
      [.12, lay([12, -5, -1], { aR: [.62, -.70, .30], fR: [.30, .30, .90], hR: [.24, .96, .10], aL: [.36, -.90, .24], fL: [-.80, .10, .56] })],
      [.35, lay([-23, -40, 5], { aR: [.74, -.62, .30], fR: [.40, -.10, .91], hR: [.05, .99, .02], aL: [.40, -.90, .10], fL: [-.84, .10, .50] })],
      [.72, lay([-23, -44, 12], { aR: [.76, -.30, .58], fR: [.36, .24, .90], hR: [.0, .99, .12], aL: [.50, -.84, .10], fL: [-.60, -.20, .76] })],
      [.92, lay([1, -38, -2], { aR: [.60, .0, .80], fR: [.20, .40, .90], hR: [.22, .96, .16], aL: [.58, -.80, .10], fL: [-.30, -.50, .72] })],
      [1.04, lay([9, -15, -22], { aR: [.60, .04, .80], fR: [.30, .30, .90], hR: [.50, .78, .38], aL: [.60, -.78, .10], fL: [-.10, -.70, .70] })],
      [1.26, lay([-13, 29, -24], { aR: [.60, -.10, .78], fR: [.10, -.10, .98], hR: [.05, .70, .70], aL: [.66, -.72, .16], fL: [.10, -.86, .50] })],
      [1.47, lay([-36, -7, -34], { aR: [.62, -.24, .74], fR: [.20, -.24, .95], hR: [.10, .40, .90], aL: [.72, -.60, .32], fL: [.20, -.76, .60] })],
      [1.72, lay([69, -18, -56], { aR: [.52, -.20, .82], fR: [.30, -.06, .95], hR: [.30, .02, .95], aL: [.86, -.20, .44], fL: [.60, -.10, .80] })],
      [2.21, lay([82, -43, -19], { aR: [.56, -.16, .80], fR: [.36, -.04, .93], hR: [.36, .02, .93], aL: [.92, -.14, .34], fL: [.46, -.05, .88] })]]),
    // shot out of the air: it takes him under the wing, turns him right round on one heel, and he comes down along his whole length with his face the way he came; spear and disc have gone their own ways by then
    die2: late(act('dragoon/death-shot-down', [[0, .06], [.10, .23], [.28, .45], [.46, .67], [.66, .92], [.86, 1.16], [.98, 1.32], [1.10, 1.45], [1.50, 1.85]], [[.98, 'fall']], { hold: true, full: true, fade: .08, drops: .40 }), () => [
      [.10, lay([-7, -7, 4], { aR: [.80, -.20, .56], fR: [.66, .30, .68], hR: [.60, .76, .20], aL: [.80, -.30, .50], fL: [.20, .10, .97] })],
      [.28, lay([-11, 56, -12], { aR: [.90, .36, .10], fR: [.80, .56, .20], hR: [.76, .60, .20], aL: [.90, .20, -.30], fL: [.84, .40, .20] })],
      [.46, lay([15, 112, -29], { aR: [.86, .40, .20], fR: [.76, .40, .50], hR: [.70, .60, .30], aL: [.86, .30, .30], fL: [.60, .20, .76] })],
      [.66, lay([54, 153, -23], { aR: [.70, .10, .70], fR: [.60, .0, .80], hR: [.60, .10, .80], aL: [.80, .10, .60], fL: [.50, -.10, .86] })],
      [.98, lay([96, 165, 8], { aR: [.76, .0, .64], fR: [.60, .0, .80], hR: [.60, .0, .80], aL: [.84, .02, .54], fL: [.40, .0, .92] })],
      [1.50, lay([99, 174, 14], { aR: [.80, .0, .60], fR: [.64, .0, .76], hR: [.60, .0, .80], aL: [.88, .0, .46], fL: [.44, .0, .90] })]]),
    // on the hop: one gulp with the head thrown back, one foot off the floor
    drink: L(.86, [[.30, 'cast']], [
      [.18, { root: [0, -.12, -.08], hips: [0, -30, 0], chest: [-8, 14, 0], look: [-4, 8, 0], aL: [.62, -.30, .72], fL: [-.66, .74, -.06] }],
      [.32, { root: [0, -.02, -.12], kL: [0, .18, .18], hips: [-8, -26, 0], spine: [-6, 6, 0], chest: [-18, 12, 0], look: [-42, 8, 4], aL: [.66, .10, .74], fL: [-.66, .74, -.10], aR: [.72, -.66, -.20], hR: [.62, .70, -.36] }],
      [.52, { root: [0, -.03, -.12], kL: [0, .20, .20], chest: [-20, 12, 0], look: [-46, 8, 4], aL: [.66, .16, .74] }],
      [.66, { root: [0, -.16, -.04], kL: [0, 0, .25], hips: [4, -30, 0], chest: [0, 8, 0], look: [16, 2, 0], aL: [.70, -.60, .30], fL: [-.28, .00, .96] }]]),
    // the cry: coiled over his knees, then neck and breast go up and the arms stay behind like folded wings
    roar: L(1.20, [[.14, 'whoosh'], [.34, 'roar'], [.38, 'cast']], [
      [.20, { root: [0, -.42, -.04], hips: [20, -20, 0], spine: [22, 4, 0], chest: [16, 4, 0], look: [36, 2, 0], aR: [.60, -.50, -.60], fR: [.50, -.10, -.80], hR: [.50, .36, -.78], aL: [.60, -.50, -.60], fL: [.50, -.10, -.80] }],
      [.38, { root: [0, -.02, .16], kL: [0, 0, .46], hips: [4, -14, 0], spine: [-10, 4, 0], chest: [-22, 4, 0], look: [-28, 0, 0], aR: [.72, -.10, -.68], fR: [.70, .30, -.64], hR: [.64, .54, -.54], aL: [.74, -.10, -.66], fL: [.70, .30, -.64] }],
      [.56, { root: [0, -.05, .20], kL: [0, 0, .46], look: [-22, 14, 0], chest: [-20, 10, 0], aR: [.78, .10, -.62], aL: [.78, .10, -.62], hR: [.70, .56, -.44] }],
      [.76, { root: [0, -.04, .18], kL: [0, 0, .46], look: [-24, -12, 0], chest: [-20, -4, 0], aR: [.76, .0, -.64], aL: [.76, .0, -.64] }]]),
    // he strikes the sky: on his toes, the spear straight up at arm's length
    raise: L(.92, [[.12, 'whoosh'], [.38, 'cast']], [
      [.18, { root: [0, -.36, -.04], hips: [10, -44, 0], spine: [12, -4, 0], chest: [4, -10, 0], look: [-10, 4, 0], aR: [.60, -.70, -.40], fR: [.40, -.50, .30], hR: [.40, .60, -.70], aL: [.40, -.80, .40], fL: [-.70, -.20, .68] }],
      [.38, { root: [0, .10, .02], kL: [0, .02, .12], kR: [.03, .02, -.08], hips: [-6, -10, 0], spine: [-6, 6, 0], chest: [-12, 10, 0], look: [-34, 0, 0], aR: [.22, .96, .10], fR: [.02, .99, .04], hR: [.04, .99, .10], aL: [.76, -.60, -.10], fL: [.70, -.30, .20] }],
      [.60, { root: [0, .08, .01], kL: [0, .02, .12], kR: [.03, .02, -.08], look: [-30, -6, 0], hR: [.10, .99, .02], aL: [.80, -.50, -.14] }]]),
    // both feet off the floor and the butt of the spear driven into it with both knees behind it
    slam: L(.94, [[.10, 'whoosh'], [.40, 'hit']], [
      [.12, { root: [0, -.34, -.02], hips: [10, -30, 0], spine: [12, 4, 0], chest: [6, 4, 0], aR: [.60, -.60, .10], fR: [.20, .0, .98], hR: [.20, .96, .20], aL: [.60, -.70, .10], fL: [-.46, -.20, .86] }],
      [.28, { root: [0, .32, .10], kL: [.02, .36, .22], kR: [.06, .30, -.06], hips: [-6, -16, 0], spine: [-6, 4, 0], chest: [-12, 6, 0], look: [10, 0, 0], aR: [.40, .60, .66], fR: [.0, .80, .60], hR: [.08, .99, .06], aL: [.60, .30, .74], fL: [-.40, .60, .70] }],
      [.40, { root: [0, -.56, .16], kL: [.10, 0, .40], kR: [.16, .06, -.10], hips: [16, -10, 0], spine: [20, 4, 0], chest: [12, 6, 0], look: [10, 0, 0], aR: [.40, -.60, .70], fR: [.06, -.08, .99], hR: [.10, .99, -.08], aL: [.76, -.30, .40], fL: [.50, .20, .84] }, 'i'],
      [.54, { still: 1, root: [0, -.52, .16], look: [-4, 0, 0], hR: [.16, .98, -.10] }],
      [.72, { root: [0, -.08, .02], kL: [0, .06, .28], hips: [0, -28, 0] }]], { full: true }),
    // a flick from the wrist with a skip to the side: the point draws a little ring before their eyes
    push: L(.66, cast(.24, .12), [
      [.12, { root: [-.06, -.16, -.08], hips: [2, -48, 0], spine: [2, -4, 0], chest: [-6, -10, 0], aR: [.80, -.10, -.50], fR: [.60, .70, .0], hR: [.50, .80, -.20] }],
      [.24, { root: [-.04, -.10, .14], kL: [0, 0, .44], hips: [4, -6, 0], spine: [4, 8, 0], chest: [-2, 16, 0], look: [0, -2, 0], aR: [.60, -.14, .80], fR: [.20, .30, .94], hR: [.10, .30, .95], aL: [.80, -.50, -.20], fL: [.60, .30, .20] }],
      [.31, { hR: [-.24, .10, .97], root: [-.02, -.12, .16], kL: [0, 0, .44] }], [.38, { hR: [.04, -.16, .98], fR: [.10, .10, .99] }], [.45, { hR: [.34, .20, .92], aR: [.70, -.30, .64], fR: [.40, .10, .91] }], [.55, { aR: [.74, -.56, .20], fR: [.60, .16, .78], hR: [.62, .50, .60] }]]),
    // one knee, the spear laid back against the shoulder, the brow on the fist
    pray: L(2.2, [[.9, 'cast']], [
      [.45, { root: [0, -.62, -.02], kL: [0, 0, .34], kR: [.04, .08, -.36], hips: [6, -14, 0], spine: [18, 4, 0], chest: [8, 6, 0], look: [30, 4, 0], aR: [.50, -.80, .30], fR: [.10, .20, .97], hR: [.30, .95, -.08], aL: [.30, -.60, .74], fL: [-.80, .50, .30] }],
      [.95, { still: 1, root: [0, -.63, -.02], spine: [21, 4, 0], look: [40, 4, 0], hR: [.33, .94, -.10] }],
      [1.60, { still: 1, root: [0, -.61, -.02], spine: [17, 4, 0], look: [34, 0, 0], hR: [.28, .96, -.06] }]]),
    // he sleeps like a bird: sat on his heels, the head under the wing; one eye, then up with a hop
    wake: L(2.3, [], [
      [.01, { root: [0, -.66, -.06], kL: [.04, 0, .20], kR: [.06, 0, -.10], hips: [16, -20, 0], spine: [30, 6, 0], chest: [16, 10, 0], look: [50, 40, 10], aR: [.40, -.66, .60], fR: [-.10, .30, .95], hR: [.34, .92, -.20], aL: [.40, -.80, .44], fL: [-.70, .20, .70] }],
      [.36, { still: 1, look: [44, 38, 10] }], [.58, { still: 1, spine: [28, 6, 0], chest: [10, 10, 0], look: [-14, 24, 4] }], [.92, { still: 1, root: [0, -.65, -.05], hips: [14, -26, 0], spine: [16, 2, 0], chest: [2, -4, 0], look: [-18, -30, 0], aL: [.56, -.70, .44], fL: [-.56, .16, .80] }],
      [1.22, { root: [0, -.60, .12], kL: [.04, 0, .20], kR: [.06, 0, -.10], hips: [18, -24, 0], spine: [10, 4, 0], chest: [-6, 6, 0], look: [-22, 0, 0], aR: [.46, -.50, .74], fR: [-.10, .36, .93], hR: [.20, .97, -.10], aL: [.50, -.74, .40], fL: [-.60, .10, .78] }],
      [1.48, { root: [0, -.36, .12], kL: [.02, 0, .22], kR: [.06, 0, -.16], hips: [14, -26, 0], spine: [8, 4, 0], chest: [-6, 8, 0], aR: [.50, -.72, .46], fR: [.10, .20, .97], hR: [.24, .96, -.12] }],
      [1.76, { root: [0, -.10, .02], kL: [0, 0, .25], kR: [.05, .05, -.22], hips: [2, -28, 0], spine: [0, 6, 0], chest: [-12, 8, 0], look: [-10, 2, 0], aR: [.66, -.70, .06], fR: [.50, .28, .80], hR: [.42, .88, -.20], aL: [.60, -.64, .44], fL: [-.56, .10, .82] }]], { fade: .05, out: .3 }),
    // the wing-beat: the game turns him; spear out on one side, shield on the other, one sinks when the other rises, and the knees change every half turn
    whirl: Object.assign(L(.74, [], [
      [.01, { root: [.03, -.14, .02], kL: [.10, 0, .16], kR: [.10, .20, -.16], hips: [6, 0, 6], spine: [6, 6, 4], chest: [4, 10, 4], look: [6, 30, 0], aR: [.96, .20, -.10], fR: [.94, .30, -.10], hR: [.94, .30, .10], aL: [.92, -.36, -.10], fL: [.90, -.30, -.20] }],
      [.19, { root: [0, -.32, .0], kL: [.12, .10, .10], kR: [.12, .06, -.10], hips: [12, 0, 0], look: [10, 34, 0], aR: [.98, -.06, -.10], fR: [.98, .0, -.10], hR: [.99, .0, .10] }],
      [.37, { root: [-.03, -.14, -.02], kL: [.10, .22, -.12], kR: [.10, 0, .14], hips: [6, 0, -6], spine: [6, 6, -4], chest: [4, 10, -4], look: [4, 30, 0], aR: [.92, -.34, -.10], fR: [.92, -.30, -.16], hR: [.96, -.20, .10], aL: [.95, .24, -.10], fL: [.90, .40, -.10] }],
      [.56, { root: [0, -.32, .0], kL: [.12, .06, -.10], kR: [.12, .10, .10], hips: [12, 0, 0], look: [10, 34, 0], aR: [.98, -.06, -.10], fR: [.98, .0, -.10], hR: [.99, .0, .10] }],
      [.74, { root: [.03, -.14, .02], kL: [.10, 0, .16], kR: [.10, .20, -.16], hips: [6, 0, 6], spine: [6, 6, 4], chest: [4, 10, 4], look: [6, 30, 0], aR: [.96, .20, -.10], fR: [.94, .30, -.10], hR: [.94, .30, .10], aL: [.92, -.36, -.10], fL: [.90, -.30, -.20] }]], { loop: true, hold: true, slide: true, fade: .12, lead: 0 }), { hold: false }),
    // the point is held into it like a beak into the wind: every beat throws him back a hand's breadth on to the hind leg, and he leans in again
    channel: Object.assign(L(.82, [[.10, 'cast']], [
      [.01, { root: [0, -.24, .16], kL: [0, 0, .50], kR: [.05, 0, -.40], hips: [12, -30, 0], spine: [14, 6, 0], chest: [4, 8, 0], look: [-4, 4, 0], aR: [.60, -.40, .10], fR: [.10, -.10, .99], hR: [.02, .02, .99], aL: [.84, .20, -.40], fL: [.76, .60, -.20] }],
      [.20, { root: [0, -.30, .02], hips: [4, -40, 0], spine: [8, 4, 0], chest: [-6, 4, 0], aR: [.70, -.30, -.40], fR: [.30, .0, .95], hR: [.06, .10, .99], aL: [.88, .0, -.40], fL: [.80, .40, -.30] }],
      [.41, { root: [0, -.26, .18], hips: [14, -24, 0], spine: [16, 8, 0], chest: [6, 12, 0], look: [-4, -4, 0], aR: [.60, -.40, .20], fR: [.10, -.14, .99], hR: [-.04, -.02, .99], aL: [.84, .30, -.40], fL: [.76, .70, -.20] }],
      [.61, { root: [0, -.32, .0], hips: [4, -42, 0], spine: [8, 4, 0], chest: [-6, 4, 0], look: [-4, 6, 0], aR: [.70, -.30, -.40], fR: [.30, .06, .95], hR: [.08, .08, .99], aL: [.88, .0, -.40], fL: [.80, .40, -.30] }],
      [.82, { root: [0, -.24, .16], hips: [12, -30, 0], spine: [14, 6, 0], chest: [4, 8, 0], look: [-4, 4, 0], aR: [.60, -.40, .10], fR: [.10, -.10, .99], hR: [.02, .02, .99], aL: [.84, .20, -.40], fL: [.76, .60, -.20] }]], { loop: true, hold: true, fade: .10, lead: 0 }), { hold: false }),
  },  // most of his skills are written where they are made (src/skills/dragoon.js); these are the ones in which only the man himself is to be seen
  skills: {
    // the point goes ahead, and he is already where it is
    'Spearstep': L(.76, [[.04, 'whoosh'], [.18, 'jump']], [
      [.10, { root: [0, -.32, -.08], hips: [12, -40, 0], spine: [14, 2, 0], chest: [4, -4, 0], look: [-4, 4, 0], aR: [.70, -.40, .10], fR: [.40, .30, .86], hR: [.40, .70, .30], aL: [.60, -.60, -.20], fL: [.40, -.20, .60] }],
      [.20, { root: [0, .10, .34], kL: [.0, .26, .66], kR: [.05, .24, -.50], hips: [18, -8, 0], spine: [16, 8, 0], chest: [2, 14, 0], look: [-14, 0, 0], aR: [.20, .10, .97], fR: [.0, .10, .99], hR: [.0, .04, 1], aL: [.80, -.30, -.50], fL: [.70, .0, -.60] }],
      [.34, { still: 1, root: [0, .04, .30], kL: [.0, .10, .60], kR: [.05, .30, -.40], hR: [.04, .10, .99] }], [.46, { root: [0, -.32, .10], kL: [.0, 0, .42], kR: [.05, 0, -.20], hips: [8, -26, 0], spine: [8, 6, 0], chest: [-4, 8, 0], look: [0, 2, 0], aR: [.56, -.50, .50], fR: [.40, .30, .86], hR: [.40, .86, .30], aL: [.60, -.66, .20], fL: [-.47, .16, .87] }]], { full: true }),
    // low, from the left heel round to the right: the way back of the wing; his weight goes the other way
    'Sweeping Lance': L(.78, hit(.27, .13), [
      [.14, { root: [.04, -.30, -.06], hips: [8, 24, 0], spine: [12, 14, 0], chest: [4, 26, 0], look: [8, -10, 0], aR: [-.40, -.50, .77], fR: [-.90, -.10, .40], hR: [-.96, .06, -.26], aL: [.90, -.10, .30], fL: [.80, .30, .50] }],
      [.21, { root: [.0, -.36, .14], hips: [12, -4, 0], aR: [.0, -.50, .87], fR: [-.40, -.16, .90], hR: [-.50, -.10, .86], kL: [.04, .05, .44] }],
      [.27, { root: [-.04, -.42, .22], kL: [.04, 0, .56], hips: [14, -34, 0], spine: [18, 0, 0], chest: [8, -6, 0], look: [8, 4, 0], aR: [.40, -.46, .79], fR: [.30, -.16, .94], hR: [.30, -.16, .94], aL: [.50, -.60, .62], fL: [-.68, .20, .71] }],
      [.37, { root: [-.08, -.38, .16], kL: [.04, 0, .56], hips: [10, -66, 0], chest: [2, -26, 0], look: [4, 8, 0], aR: [.92, -.30, -.24], fR: [.94, .06, -.30], hR: [.80, .16, -.58] }], [.52, { root: [0, -.12, .0], kL: [.0, .08, .36], hips: [0, -40, 0], aR: [.76, -.56, -.30], fR: [.66, .30, .40], hR: [.60, .66, -.46] }]]),
    // ladled up from behind his heel, and then the shaft goes round flat above his head like the wind's own wheel, and he hangs from it by one arm with his heels off the floor
    'Updraft Cyclone': A(1.28, [[.18, 'whoosh'], [.32, 'cast']], [
      [.14, { root: [0, -.44, -.04], kL: [0, 0, .26], kR: [.05, 0, -.26], hips: [14, -66, 0], spine: [18, -8, 0], chest: [8, -22, 0], look: [10, 10, 0], aR: [.70, -.66, -.30], fR: [.50, -.50, -.60], hR: [.50, -.06, -.86], aL: [.30, -.60, .70], fL: [-.70, .10, .68] }],
      [.25, { root: [0, -.16, .06], hips: [4, -20, 0], spine: [4, 4, 0], chest: [-4, 6, 0], look: [-16, 0, 0], aR: [.50, .10, .86], fR: [.30, .40, .86], hR: [.30, .30, .90] }],
      [.34, { root: [0, .08, .06], kL: [0, 0, .16, 45], kR: [.04, .06, -.10, 50], hips: [-6, 6, -4], spine: [-6, 6, -4], chest: [-16, 8, -4], look: [-30, 0, 0], aR: [.30, .94, .10], fR: [.10, .98, .10], hR: [-.86, .20, .46], aL: [.60, -.76, -.20], fL: [.40, -.90, .0] }],
      [.44, { still: 1, hR: [-.62, .16, -.76] }], [.54, { still: 1, root: [.02, .10, .04], hR: [.66, .12, -.74], hips: [-6, 16, -4] }], [.67, { still: 1, root: [.0, .08, .04], hR: [.96, .10, .0], hips: [-6, 6, 2], look: [-22, 0, 0] }], [.82, { still: 1, hR: [.93, .28, .10], hips: [-6, -4, 4] }],
      [.96, { root: [0, -.04, .0], kL: [0, 0, .24], kR: [.05, 0, -.20], hR: [.76, .62, -.10], aR: [.80, .0, .40], fR: [.44, .60, .66], hips: [-2, -20, 0], look: [-8, 2, 0] }], [1.12, { root: [0, -.16, -.04], hips: [2, -30, 0], spine: [4, 6, 0], chest: [-6, 10, 0], aR: [.66, -.60, -.10], fR: [.56, .40, .70], hR: [.54, .82, .0] }]]),
    // the shaft goes round him once, from hand to shoulder to hand, and stands
    'Lance Barrier': L(.84, hit(.32, .1), [
      [.10, { root: [0, -.18, -.08], hips: [4, -54, 0], chest: [-2, -14, 0], aR: [.80, .10, -.40], fR: [.70, .40, -.30], hR: [.40, .10, -.90] }], [.19, { root: [0, -.06, .04], hips: [2, -20, 0], chest: [-4, 6, 0], aR: [.80, .40, .40], fR: [.50, .60, .60], hR: [.96, .20, .20] }], [.26, { root: [0, -.02, .08], kL: [0, .10, .34], aR: [.40, .60, .69], fR: [.0, .60, .80], hR: [.10, .20, .97], hips: [2, 6, 0], chest: [-4, 18, 0] }],
      [.33, { root: [0, -.24, .06], kL: [0, 0, .40], hips: [6, 14, 0], chest: [0, 20, 0], aR: [.30, -.20, .93], fR: [-.30, .30, .90], hR: [-.90, .40, .20] }], [.46, { still: 1, root: [0, -.20, .04], hR: [-.80, .60, .10] }], [.62, { root: [0, -.10, -.02], hips: [0, -20, 0], chest: [-6, 8, 0], aR: [.50, -.50, .70], fR: [.20, .40, .90], hR: [.06, .99, .06], kL: [0, .04, .30] }]]),
    // something with wings goes over him from behind: he leans back under it, follows it across the sky with the point, and where the point comes down, there it lets go
    'Dragonfall Javelins': A(1.15, [[.18, 'whoosh'], [.36, 'cast']], [
      [.15, { root: [.02, -.22, -.08], kL: [0, 0, .26], kR: [.06, 0, -.24], hips: [-2, -56, 0], spine: [2, -6, 0], chest: [-6, -14, 0], look: [-10, -40, 0], aR: [.80, -.20, -.50], fR: [.80, .10, -.50], hR: [.60, .20, -.76], aL: [.60, .20, .60], fL: [-.20, .80, .50] }],
      [.36, { root: [.0, .06, -.10], kL: [.04, 0, .06, 30], kR: [.06, 0, -.04, 30], hips: [-14, -10, 0], spine: [-12, 4, 0], chest: [-24, 6, 0], look: [-60, 0, 0], aR: [.50, .86, -.10], fR: [.30, .94, -.10], hR: [.24, .96, -.10], aL: [.90, -.30, -.20], fL: [.86, .10, -.30] }],
      [.52, { root: [.0, -.10, .02], kL: [.04, 0, .10], kR: [.06, 0, -.06], hips: [2, -4, 0], spine: [2, 6, 0], chest: [-12, 10, 0], look: [-34, 0, 0], aR: [.86, .40, .20], fR: [.84, .50, .10], hR: [.86, .48, .10], aL: [.92, .20, -.10], fL: [.86, .46, .0] }],
      [.64, { still: 1, root: [.0, -.40, .02], hips: [12, -10, 0], spine: [10, 6, 0], chest: [-2, 6, 0], look: [-16, 0, 0], aR: [.86, -.40, .10], fR: [.94, -.20, .10], hR: [.97, -.16, .10], aL: [.84, -.44, .10], fL: [.86, -.36, .30] }], [.76, { still: 1, root: [.0, -.36, .0], hips: [8, -14, 0], look: [-24, 0, 0], hR: [.96, -.08, .06] }], [.87, { aR: [.84, -.44, .0], fR: [.86, .10, .40], hR: [.80, .50, .0] }],
      [.96, { root: [0, -.12, -.06], kL: [0, 0, .25], kR: [.05, 0, -.24], hips: [0, -28, 0], spine: [2, 6, 0], chest: [-8, 10, 0], look: [-3, 3, 0], aR: [.76, -.50, .10], fR: [.60, .30, .70], hR: [.60, .60, .20], aL: [.60, -.66, .36], fL: [-.47, .10, .87] }]]),
    // the scales stand up: he beats the shaft against the rim of his disc, once, twice, and shakes himself after it, left shoulder, right shoulder, till they lie again
    'Wyrm Scale': A(1.15, [[.16, 'whoosh'], [.42, 'cast']], [
      [.12, { root: [0, -.10, -.08], hips: [-2, -34, 0], spine: [0, 6, 0], chest: [-12, 6, 0], look: [-6, 0, 0], aR: [.90, -.30, .10], fR: [.86, .10, .46], hR: [.60, .76, .20], aL: [.80, -.40, .40], fL: [.50, .20, .84] }],
      [.22, { still: 1, root: [0, -.24, .02], hips: [6, -24, 0], chest: [4, 14, 0], aR: [.50, -.50, .70], fR: [-.36, .10, .92], hR: [.10, .97, .20], aL: [.56, -.56, .60], fL: [-.71, .10, .69] }],
      [.32, { still: 1, root: [0, -.08, -.08], hips: [-4, -40, 0], chest: [-16, 0, 0], look: [-10, 0, 0], aR: [.92, -.20, .0], fR: [.90, .16, .36], hR: [.70, .70, .10], aL: [.86, -.34, .30], fL: [.60, .20, .76] }],
      [.42, { still: 1, root: [0, -.36, .10], kL: [0, 0, .42], hips: [12, -14, 0], spine: [12, 6, 0], chest: [6, 18, 0], look: [-4, 0, 0], aR: [.50, -.50, .70], fR: [-.40, .10, .91], hR: [.06, .98, .20], aL: [.56, -.56, .60], fL: [-.71, .10, .69] }],
      [.54, { still: 1, root: [.04, -.52, .10], kL: [.10, 0, .40], kR: [.16, 0, -.26, 20], hips: [16, -6, 6], spine: [14, 4, 0], chest: [6, 14, 8], look: [-10, 6, -6], aR: [.40, -.56, .72], fR: [-.74, .14, .66], hR: [-.50, .84, .20], aL: [.60, -.40, .70], fL: [-.68, .24, .69] }],
      [.66, { still: 1, root: [-.05, -.56, .08], hips: [18, -30, -7], chest: [8, -6, -9], look: [-12, -8, 7] }],
      [.78, { still: 1, root: [.03, -.50, .08], hips: [14, -12, 5], chest: [2, 10, 6], look: [-10, 4, -4] }], [.96, { still: 1, root: [0, -.12, -.04], hips: [0, -30, 0], chest: [-8, 8, 0], look: [-3, 3, 0] }]]),
    // an old custom: he draws the shaft across his own forearm, slowly, from the root to the blade, and lifts his face while it runs
    'Blood Pact': L(1.25, [[.24, 'whoosh'], [.42, 'cast']], [
      [.16, { root: [0, -.22, -.02], hips: [6, -20, 0], spine: [10, 6, 0], chest: [8, 14, 0], look: [22, 14, 0], aL: [.56, -.60, .56], fL: [-.65, -.10, .74], aR: [.60, -.50, .62], fR: [-.40, -.04, .91], hR: [-.70, .50, .50] }],
      [.40, { still: 1, root: [0, -.12, -.06], hips: [2, -46, 0], spine: [4, 0, 0], chest: [-4, -10, 0], look: [10, 8, 0], aR: [.92, -.30, -.10], fR: [.80, -.06, .60], hR: [.0, .66, .74] }],
      [.54, { root: [0, -.03, -.08], hips: [-6, -30, 0], spine: [-6, 6, 0], chest: [-18, 8, 0], look: [-30, 6, 0], aL: [.62, .16, .76], fL: [.20, .97, .10], aR: [.80, -.50, -.30], fR: [.70, .10, -.40], hR: [.66, .56, -.50] }],
      [.70, { still: 1, root: [0, -.07, -.07], chest: [-15, 8, 0], look: [-26, 14, 0], aL: [.62, .02, .78], fL: [.16, .97, .16] }], [.88, { still: 1, root: [0, -.16, -.05], hips: [-2, -30, 0], chest: [-9, 8, 0], look: [-14, 20, 0], aL: [.60, -.24, .76], fL: [.06, .90, .42] }], [1.06, { root: [0, -.16, -.05], hips: [0, -30, 0], chest: [-6, 10, 0], look: [-8, 8, 0], aL: [.58, -.50, .64], fL: [-.20, .50, .84], fR: [.60, .20, .60], hR: [.56, .76, -.10] }]]),
    // the falconer: the left arm is held out for it to land on
    'Wyvern Familiar': L(1.05, cast(.36, .18), [
      [.16, { root: [0, -.26, .0], hips: [8, -34, 0], spine: [10, 4, 0], look: [4, 20, 0], aL: [.40, -.80, .44], fL: [-.61, .10, .79] }], [.36, { root: [0, -.02, -.04], hips: [-4, -34, 0], spine: [-2, 8, 0], chest: [-10, 12, 0], look: [-28, 40, 0], aL: [.94, .30, .16], fL: [.93, .34, .10] }],
      [.48, { still: 1, root: [.08, -.36, -.02], kR: [.08, 0, -.24], hips: [4, -28, -8], chest: [-4, 16, -10], aL: [.94, -.26, .20], fL: [.95, -.10, .26], look: [2, 56, 0] }], [.61, { still: 1, root: [.02, .0, -.03], kR: [.05, 0, -.20], hips: [-6, -32, 2], chest: [-16, 14, 0], aL: [.84, .52, .10], fL: [.78, .62, .06], look: [-34, 50, 0] }], [.80, { still: 1, root: [.02, -.16, -.03], hips: [0, -32, 0], chest: [-9, 10, 0], aL: [.94, .04, .26], fL: [.86, .30, .40], look: [-22, 34, 0] }]]),
    // he calls them up out of the stones: the point draws two bends before his feet, he lifts it, and then it sinks round in a half circle to the side, and his eyes go with what crawls there
    'Serpent Escort': L(1.25, cast(.38, .22), [
      [.12, { root: [0, -.24, .0], hips: [8, -50, 0], spine: [12, -4, 0], look: [20, -14, 0], aR: [.80, -.50, .20], fR: [.60, -.50, .60], hR: [.70, -.50, .50], kL: [0, 0, .36] }], [.21, { still: 1, root: [0, -.30, .08], hips: [12, -20, 0], aR: [.40, -.40, .82], fR: [.10, -.40, .91], hR: [-.36, -.46, .80], look: [20, 10, 0] }], [.29, { still: 1, root: [0, -.32, .12], hips: [12, -30, 0], fR: [.20, -.36, .91], hR: [.40, -.44, .80], look: [18, -8, 0] }],
      [.38, { still: 1, root: [0, -.34, .18], hips: [14, -6, 0], aR: [.26, -.30, .92], fR: [.0, -.30, .95], hR: [-.10, -.40, .91], look: [12, 0, 0], kL: [0, 0, .50] }],
      [.52, { root: [0, -.06, .02], kL: [0, 0, .30], hips: [-2, -20, 0], spine: [2, 6, 0], chest: [-10, 10, 0], look: [-10, 6, 0], aR: [.66, -.10, .74], fR: [.40, .60, .69], hR: [.16, .96, .20], aL: [.70, -.56, .30], fL: [-.17, .10, .97] }],
      [.64, { still: 1, root: [0, -.16, .02], hips: [4, -40, 0], chest: [-4, 0, 0], look: [4, -26, 0], aR: [.90, -.20, .36], fR: [.86, .20, .46], hR: [.86, .46, .20] }], [.78, { still: 1, root: [-.05, -.34, .04], kL: [.02, 0, .36], hips: [12, -52, 0], spine: [14, 0, 0], chest: [6, -6, 0], look: [20, -40, 0], aR: [.86, -.40, .30], fR: [.80, -.30, .50], hR: [.80, -.36, .46] }],
      [.92, { still: 1, root: [-.03, -.36, .10], hips: [12, -30, 0], chest: [4, 8, 0], look: [18, -10, 0], aR: [.60, -.50, .60], fR: [.40, -.30, .86], hR: [.30, -.30, .90] }], [1.08, { root: [0, -.14, -.02], kL: [0, 0, .25], hips: [2, -30, 0], look: [-2, 2, 0], aR: [.64, -.70, .10], fR: [.56, .10, .82], hR: [.60, .60, .50] }]]),
    // the hot breath out of the breast: he folds over it like over a coal, and it throws him open, arms down and out behind him, chin up; twice more it shakes him before he can shut his arms again
    'Bloodfire Nova': A(1.05, cast(.36, .16), [
      [.20, { root: [0, -.44, .0], hips: [16, -20, 0], spine: [26, 4, 0], chest: [18, 4, 0], look: [30, 0, 0], aR: [.30, -.80, .52], fR: [-.70, .0, .68], hR: [-.60, .60, .50], aL: [.30, -.70, .64], fL: [-.80, .0, .60] }],
      [.36, { root: [0, -.02, .10], kL: [.04, 0, .36], kR: [.08, 0, -.26], hips: [-4, -10, 0], spine: [-8, 4, 0], chest: [-26, 4, 0], look: [-28, 0, 0], aR: [.84, .10, -.54], fR: [.80, .24, -.56], hR: [.80, .40, -.44], aL: [.84, .10, -.54], fL: [.80, .24, -.56] }],
      [.47, { still: 1, root: [0, -.16, .08], kR: [.08, 0, -.30, 24], hips: [2, -10, 0], chest: [-28, 4, 0], look: [-32, 6, 0], aR: [.88, .0, -.46], aL: [.88, .0, -.46] }], [.58, { still: 1, root: [0, -.40, .06], kR: [.08, 0, -.34, 46], hips: [6, -14, 0], chest: [-20, 2, 0], look: [-24, -4, 0], fR: [.84, .0, -.50], fL: [.84, .0, -.50], hR: [.86, .24, -.44] }], [.70, { still: 1, root: [0, -.58, .04], kR: [.08, 0, -.36, 60], hips: [10, -20, 0], spine: [6, 4, 0], chest: [-8, 6, 0], look: [-14, 0, 0], aR: [.80, -.50, -.30], fR: [.90, -.20, -.36], aL: [.80, -.50, -.30], fL: [.90, -.20, -.36] }],
      [.86, { root: [0, -.12, -.04], hips: [0, -28, 0], aR: [.70, -.66, -.10], fR: [.60, .10, .70], hR: [.60, .70, .10], aL: [.60, -.70, .20], fL: [-.38, .10, .92] }]]),
    // it gets into him from above, and does not quite fit: it bends him, lifts him off the floor by the breast, shakes him into shape, and what comes down on all fours is not the man
    'Dragonsoul': A(1.80, [[.24, 'whoosh'], [.46, 'roar'], [.56, 'cast']], [
      [.12, { root: [0, -.06, -.04], hips: [-6, -14, 0], spine: [-6, 4, 0], chest: [-14, 4, 0], look: [-40, 0, 0], aR: [.70, -.60, .10], fR: [.60, -.40, .60], hR: [.80, .30, .30], aL: [.60, -.70, .20], fL: [-.12, -.40, .89] }],
      [.28, { root: [0, -.62, .04], kL: [.08, 0, .24], kR: [.12, 0, -.14, 40], hips: [36, -10, 0], spine: [38, 2, 0], chest: [24, 2, 0], look: [70, 0, 0], aR: [.60, -.80, .0], fR: [.10, -.60, .78], hR: [.90, -.10, .20], aL: [.50, -.80, .20], fL: [-.60, -.20, .76] }],
      [.54, { root: [0, .34, .06], lL: [.08, -.88, -.30, 46], lR: [.10, -.78, -.46, 46], hips: [-14, 0, 0], spine: [-18, 0, 0], chest: [-26, 0, 0], look: [-44, 0, 0], aR: [.90, -.10, -.50], fR: [.80, -.50, -.30], hR: [.90, -.30, -.10], aL: [.90, -.10, -.50], fL: [.80, -.50, -.30] }],
      [.68, { still: 1, root: [.04, .38, .06], hips: [-10, 16, 8], chest: [-22, 10, 6], look: [-30, 20, 0], lL: [.10, -.74, -.46, 46], lR: [.14, -.86, -.24, 40] }], [.82, { still: 1, root: [-.04, .36, .06], hips: [-10, -18, -8], chest: [-22, -10, -6], look: [-30, -20, 0], lL: [.12, -.86, -.10, 26], lR: [.14, -.80, -.30, 34] }], [.88, { root: [0, -.06, .08], hips: [16, -6, 0], lL: [.12, -.90, .24, 6], lR: [.16, -.84, -.10, 14] }],
      [.94, { root: [0, -.58, .10], kL: [.14, 0, .34], kR: [.18, 0, -.26, 34], hips: [40, 0, 0], spine: [16, 0, 0], chest: [2, 0, 0], look: [-10, 0, 0], aR: [.80, .10, -.50], fR: [.80, .30, -.50], hR: [.80, .30, -.50], aL: [.60, -.76, .30], fL: [.30, -.90, .34], face: [.90, .20, .30] }],
      [1.12, { root: [0, .0, .02], kL: [.10, 0, .30], kR: [.14, 0, -.24], hips: [-6, -8, 0], spine: [-8, 0, 0], chest: [-24, 0, 0], look: [-26, 0, 0], aR: [.92, -.06, -.36], fR: [.92, .20, -.20], hR: [.84, .50, -.20], aL: [.92, -.06, -.36], fL: [.90, .20, .0] }], [1.27, { still: 1, root: [.03, -.10, .02], hips: [0, 6, 3], chest: [-14, 8, 0], look: [-16, 18, 0] }], [1.42, { still: 1, root: [-.02, -.02, .0], hips: [-6, -16, -3], chest: [-24, -6, 0], look: [-24, -14, 0] }],
      [1.58, { root: [0, -.18, -.04], kL: [.02, 0, .28], kR: [.06, 0, -.24], hips: [4, -28, 0], spine: [8, 6, 0], chest: [-2, 8, 0], look: [0, 0, 0], aR: [.70, -.60, -.20], fR: [.60, .20, .60], hR: [.54, .74, -.36], aL: [.60, -.66, .30], fL: [-.55, .00, .81] }]]),
    // the colours are planted: up with it in both fists, a stamp, and the butt stands in the floor; then he stands beside it with his breast out and the left arm sweeps them all in
    'Rallying Standard': A(1.35, [[.16, 'whoosh'], [.42, 'cast']], [
      [.22, { root: [.04, .06, .0], kL: [.0, .30, .30], kR: [.06, 0, -.10, 30], hips: [-6, -30, 0], spine: [-6, 0, 0], chest: [-14, 0, 0], look: [-20, 0, 0], aR: [.60, .60, .50], fR: [.40, .80, .40], hR: [.04, .99, .04], aL: [.10, .30, .94], fL: [-.80, .30, .50] }],
      [.40, { root: [.06, -.16, .04], kL: [.04, 0, .24], kR: [.12, 0, -.12], hips: [2, -50, 0], spine: [6, -4, 0], chest: [0, -10, 0], look: [6, 10, 0], aR: [.70, -.36, .60], fR: [.40, -.10, .90], hR: [.0, .99, .04], aL: [.10, -.30, .94], fL: [-.80, .0, .50] }],
      [.54, { still: 1, root: [.06, -.10, .04], look: [-4, 10, 0] }],
      [.74, { root: [.04, -.02, .0], kL: [.0, 0, .24], kR: [.10, 0, -.12], hips: [-4, 6, 0], spine: [-4, 8, 0], chest: [-16, 16, 0], look: [-14, 20, 0], aR: [.86, -.20, .20], fR: [.80, .10, .50], hR: [.06, .99, .0], aL: [.94, .14, .0], fL: [.94, .26, .20] }],
      [.96, { still: 1, root: [.04, -.06, .02], chest: [-12, 2, 0], hips: [-2, -20, 0], look: [-12, -16, 0], aL: [.50, .10, .86], fL: [-.59, .20, .74] }], [1.14, { root: [.02, -.10, -.04], kR: [.05, 0, -.22], hips: [0, -28, 0], chest: [-8, 8, 0], look: [-4, 0, 0], aR: [.70, -.60, .0], fR: [.60, .24, .60], hR: [.40, .90, -.20], aL: [.56, -.64, .46], fL: [-.58, .14, .79] }]]),
    // the shaft is shaken like a wet dog shakes himself, and the barbs fly off it
    'Storm of Barbs': L(.95, cast(.36, .18), [
      [.15, { root: [0, -.30, -.04], hips: [8, -64, 0], spine: [12, -10, 0], chest: [2, -20, 0], look: [4, 10, 0], aR: [.60, -.70, -.40], fR: [.10, -.10, -.99], hR: [.30, .30, -.90], aL: [.30, -.50, .80], fL: [-.70, .20, .68] }], [.26, { root: [0, -.12, .10], hips: [4, -14, 0], chest: [-4, 10, 0], aR: [.90, .10, .30], fR: [.70, .30, .64], hR: [.90, .36, .20], aL: [.80, -.40, .30], fL: [.60, .10, .70] }],
      [.36, { root: [0, -.20, .18], kL: [0, 0, .46], hips: [6, 20, 0], spine: [6, 14, 0], chest: [0, 26, 0], look: [0, -4, 0], aR: [.30, .10, .95], fR: [-.50, .40, .77], hR: [-.70, .60, .40], aL: [.90, -.20, -.36], fL: [.80, .10, -.50] }], [.45, { still: 1, hR: [-.30, .90, .30], fR: [-.20, .50, .84] }], [.53, { still: 1, hR: [-.70, .66, .26], root: [0, -.24, .16] }]]),
    // the butt goes down, he goes down behind it, and the old one lies round him three times: his eyes go with it, and at every turn it presses him smaller
    'Aegis of the Wyrm': A(1.50, [[.10, 'whoosh'], [.38, 'cast']], [
      [.08, { aR: [.80, -.16, .34], fR: [.56, .50, .66], hR: [.56, .82, .04] }], [.17, { root: [0, .02, -.08], kL: [0, 0, .30], kR: [.05, 0, -.24, 30], hips: [-4, -40, 0], spine: [-4, 2, 0], chest: [-14, 0, 0], look: [-8, 6, 0], aR: [.50, .50, .70], fR: [.10, .70, .70], hR: [.10, .99, .06], aL: [.66, .0, .74], fL: [-.16, .20, .95] }],
      [.38, { root: [0, -.60, .04], kL: [.04, 0, .40], kR: [.10, 0, -.34, 60], hips: [14, -14, 0], spine: [12, 4, 0], chest: [0, 4, 0], look: [-10, 34, 0], aR: [.44, -.34, .82], fR: [-.10, .10, .97], hR: [.10, .99, .06], aL: [.46, -.70, .56], fL: [-.62, .06, .78] }],
      [.62, { still: 1, root: [.02, -.62, .04], hips: [12, -22, 0], look: [-10, -26, 0], chest: [-2, -4, 0], aL: [.44, -.62, .66], fL: [-.58, .06, .81] }], [.72, { still: 1, root: [.0, -.70, -.12], hips: [4, -26, -4], spine: [20, 2, 0], chest: [10, -2, 0], look: [-6, -6, 6], aL: [.60, -.76, .22], fL: [-.70, .16, .68], hR: [.20, .97, -.06] }],
      [.88, { still: 1, root: [0, -.60, .12], kL: [.04, 0, .40], hips: [18, -8, 0], look: [-12, 0, 0], chest: [-2, 6, 0], spine: [12, 4, 0], aL: [.36, -.46, .82], fL: [-.46, .10, .87], hR: [.10, .99, .06] }], [1.06, { still: 1, root: [0, -.62, .08], hips: [16, -14, 0], look: [-10, 14, 0], aL: [.42, -.54, .74], fL: [-.52, .10, .84] }],
      [1.26, { root: [0, -.18, -.04], kL: [0, 0, .26], kR: [.05, 0, -.24], hips: [2, -28, 0], spine: [4, 6, 0], chest: [-8, 8, 0], look: [-6, 0, 0], aR: [.60, -.56, .40], fR: [.40, .30, .86], hR: [.36, .92, -.10], aL: [.56, -.66, .40], fL: [-.60, .16, .78] }]]),
    // the word is given: he takes the whole sky on the point of his spear, swings it once over them, and throws it down with himself behind it, so low that his knee ploughs the floor
    'Sovereign Spearstorm': A(1.95, [[.26, 'roar'], [.50, 'whoosh'], [.60, 'cast']], [
      [.14, { root: [.04, -.46, -.12], kL: [.0, 0, .30], kR: [.10, 0, -.36], hips: [16, -76, 0], spine: [18, -10, 0], chest: [6, -20, 0], look: [0, 20, 0], aR: [.70, -.50, -.50], fR: [.66, -.40, -.60], hR: [.70, -.24, -.64], aL: [.30, -.40, .86], fL: [-.63, .10, .76] }],
      [.34, { root: [0, .10, .0], kL: [0, 0, .20, 40], kR: [.04, 0, -.10, 40], hips: [-10, -20, 0], spine: [-10, 4, 0], chest: [-22, 6, 0], look: [-44, 0, 0], aR: [.40, .90, -.10], fR: [.20, .97, -.10], hR: [.40, .90, -.10], aL: [.80, -.56, -.10], fL: [.56, -.70, .20] }],
      [.46, { still: 1, root: [.0, .12, .06], hips: [-14, 6, 0], chest: [-26, 12, 0], hR: [-.50, .84, -.20], kR: [.06, .30, .10] }],
      [.60, { root: [0, -.20, .40], kL: [0, 0, .40, 30], kR: [.08, .10, .76], hips: [12, 34, 0], spine: [8, 10, 0], chest: [-4, 24, 0], look: [-14, 0, 0], aR: [.10, .30, .94], fR: [.0, .20, .98], hR: [.0, .10, .99], aL: [.80, .20, -.56], fL: [.70, .40, -.60] }],
      [.72, { root: [0, -.70, .62], kL: [.04, 0, -.10, 60], kR: [.10, 0, .96], hips: [10, 44, 0], spine: [6, 10, 0], chest: [-12, 26, 0], look: [-24, -4, 0], aR: [-.10, -.40, .90], fR: [-.10, -.30, .95], hR: [-.06, -.16, .98], aL: [.76, .60, -.30], fL: [.66, .74, -.20] }],
      [.90, { still: 1, root: [0, -.74, .68], hips: [12, 40, 0], look: [-26, -10, 0] }],
      [1.00, { own: 0, aR: [.60, .30, .74], fR: [.52, .36, .78], hR: [.46, .36, .81] }],
      [1.10, { root: [0, -.30, .60], kL: [.04, 0, .06, 50], kR: [.10, 0, .96], hips: [10, -10, 0], spine: [4, 0, 0], chest: [-10, -14, 0], look: [-18, 0, 0], aR: [.96, .10, .20], fR: [.96, .16, .10], hR: [.95, .20, -.10], aL: [.60, -.10, .76], fL: [-.38, .10, .92] }],
      [1.34, { root: [0, -.14, .24], kL: [.0, .0, .02], kR: [.08, .14, .40], hips: [-4, -14, 0], spine: [-4, 4, 0], chest: [-14, 4, 0], look: [-20, 0, 0], aR: [.86, .40, -.10], fR: [.80, .60, -.10], hR: [.80, .60, -.20], aL: [.66, -.50, .40], fL: [-.17, .00, .97] }], [1.60, { root: [0, -.14, -.04], kL: [0, 0, .25], kR: [.05, 0, -.24], hips: [0, -30, 0], spine: [2, 6, 0], aR: [.70, -.60, -.10], fR: [.60, .40, .60], hR: [.56, .76, -.30] }]]),
    // up like a flea with the knees at his ears, down like a claw: he squats on his own upright spear and rides it into the ground
    'Jump': A(1.10, [[.12, 'jump'], [.62, 'hit']], [
      [.10, { root: [0, -.56, .02], kL: [.06, 0, .16], kR: [.10, 0, .10], hips: [38, -8, 0], spine: [26, 4, 0], chest: [12, 4, 0], look: [-20, 0, 0], aR: [.50, -.80, -.20], fR: [.40, -.40, .70], hR: [.50, .60, .60], aL: [.60, -.70, -.40], fL: [.50, -.60, -.10] }],
      [.20, { root: [0, .06, .04], lL: [.06, -.95, -.10], lR: [.06, -.95, -.10], hips: [10, -4, 0], spine: [-6, 2, 0], chest: [-12, 2, 0], look: [-34, 0, 0], aR: [.66, .70, .26], fR: [.40, .88, .24], hR: [.40, .86, .30], aL: [.86, .10, .30], fL: [.70, .60, .20] }],
      [.34, { lL: [.30, -.04, .50, 30], lR: [.30, -.04, .50, 30], hips: [34, 0, 0], spine: [36, 0, 0], chest: [20, 0, 0], look: [14, 0, 0], aR: [.56, .44, .70], fR: [.16, .56, .81], hR: [.0, -.10, .99], aL: [.90, .20, .20], fL: [.70, .66, .10] }],
      [.48, { lL: [.30, -.16, .50, 10], lR: [.30, -.16, .50, 10], hips: [26, 0, 0], spine: [30, 0, 0], chest: [16, 0, 0], look: [36, 0, 0], aR: [.30, .40, .86], fR: [-.24, .40, .88], hR: [.0, -.99, .08], aL: [.94, .20, .10], fL: [.76, .60, .0] }],
      [.60, { lL: [.26, -.36, .40, 0], lR: [.26, -.36, .40, 0], hips: [16, 0, 0], hR: [.0, -.99, .04] }],
      [.67, { root: [0, -.60, .02], kL: [.10, 0, .26], kR: [.12, 0, .24], hips: [30, 0, 0], spine: [34, 0, 0], chest: [18, 0, 0], look: [4, 0, 0], aR: [.30, .10, .94], fR: [-.20, .34, .90], hR: [.02, -.99, .06], aL: [.94, -.10, -.20], fL: [.80, .40, -.20] }],
      [.80, { still: 1, root: [0, -.50, .02], look: [-10, 0, 0], hips: [22, -6, 0] }], [.94, { root: [0, -.12, -.04], kL: [0, 0, .25], kR: [.05, 0, -.20], hips: [4, -28, 0], aR: [.60, -.30, .60], fR: [.50, .60, .60], hR: [.60, .20, .70], aL: [.70, -.50, .20] }]]),
    // he lets go of the sky: spread like a skin on a wall, belly to the ground; then the wings shut and the point pulls him down in one long slope
    'Dragon Dive': A(1.24, [[.12, 'jump'], [.72, 'hit']], [
      [.10, { root: [0, -.38, -.20], kL: [0, 0, .30], kR: [.05, 0, -.34], hips: [10, -40, 0], spine: [16, 0, 0], chest: [4, 0, 0], look: [-12, 6, 0], aR: [.56, -.40, -.72], fR: [.50, -.20, -.84], hR: [.40, .20, -.90], aL: [.84, -.50, -.10], fL: [.76, -.40, .40] }],
      [.24, { root: [0, .06, .10], lL: [.04, -.90, .10], lR: [.04, -.90, -.36], hips: [36, -14, 0], spine: [0, 2, 0], chest: [-14, 2, 0], look: [-20, 0, 0], own: 1, aR: [.98, .16, -.10], fR: [.94, .30, -.10], hR: [.96, .28, -.10], aL: [.96, .14, -.22], fL: [.86, .36, .34] }],
      [.40, { still: 1, lL: [.36, -.88, -.16], lR: [.36, -.88, -.16], hips: [84, 0, 0], spine: [-8, 0, 0], chest: [-16, 0, 0], look: [30, 0, 0] }],
      [.52, { lL: [.06, -.92, -.20], lR: [.06, -.92, -.20], hips: [104, 0, 10], spine: [0, 0, 0], chest: [-6, 0, 0], look: [60, 0, 0], own: 1, aR: [.24, .94, .20], fR: [.0, .98, .16], hR: [.0, .99, .10], aL: [.60, -.80, -.10], fL: [.30, -.86, .40] }],
      [.64, { lL: [.06, -.80, .40, 0], lR: [.10, -.92, -.10, 20], hips: [70, 0, 4], spine: [6, 0, 0], look: [30, 0, 0], own: 1, aR: [.24, .94, .20], fR: [.0, .98, .16], hR: [.0, .99, .10], aL: [.60, -.80, -.10], fL: [.30, -.86, .40] }],
      [.75, { root: [0, -.62, .26], kL: [.02, 0, .66], kR: [.10, 0, -.44, 44], hips: [34, 4, 0], spine: [26, 6, 0], chest: [8, 14, 0], look: [-14, 0, 0], aR: [.20, -.20, .96], fR: [.0, -.12, .99], hR: [.0, .04, .99], aL: [.90, .10, -.40], fL: [.86, .30, -.40] }],
      [.90, { still: 1, root: [0, -.54, .26], hips: [26, -4, 0], aR: [.90, .10, -.40], fR: [.86, .30, -.40], hR: [.80, .50, -.30] }], [1.06, { root: [0, -.18, .02], kL: [0, 0, .28], kR: [.05, 0, -.30], hips: [6, -26, 0], aR: [.70, -.50, -.20], fR: [.60, .30, .50], aL: [.70, -.40, .20] }]]),
    // a stone from between the stars with a man inside: rolled up small he turns over twice, and it breaks open on a knee and a fist
    'Comet Dive': A(1.44, [[.12, 'jump'], [.78, 'hit']], [
      [.10, { root: [0, -.50, .10], kL: [0, 0, .30], kR: [.05, 0, -.14], hips: [34, -30, 0], spine: [20, 4, 0], chest: [6, 4, 0], look: [-4, 0, 0], aR: [.40, -.60, .60], fR: [-.50, -.10, .86], hR: [-.70, .50, .40], aL: [.50, -.80, .20], fL: [-.50, -.40, .70] }],
      [.22, { root: [0, .06, .06], lL: [.04, -.94, -.10], lR: [.04, -.80, .40, 20], hips: [50, -10, 0], spine: [20, 0, 0], chest: [10, 0, 0], look: [20, 0, 0], own: 1, aR: [.50, -.50, .70], fR: [-.60, .10, .80], hR: [-.90, .30, .20], aL: [.80, -.44, .40], fL: [.16, -.30, .94], face: [.94, .24, .20] }],
      [.32, { still: 1, lL: [.08, -.92, .16, 16], lR: [.10, -.20, .44, 30], hips: [140, 0, 0], spine: [34, 0, 0], chest: [16, 0, 0] }],
      [.46, { still: 1, lL: [.08, -.86, .36, 0], hips: [264, 0, 0] }],
      [.58, { hips: [352, 0, 0], lL: [.08, -.74, .52, 0], lR: [.12, -.80, -.20, 20], spine: [14, 0, 0], chest: [2, 0, 0], look: [34, 0, 0], own: 0, aR: [.56, .60, .56], fR: [.30, .50, .80], hR: [.12, -.96, .24], aL: [.80, .10, .56], fL: [.70, .0, .70] }],
      [.74, { still: 1, hips: [374, 0, 0], lL: [.10, -.70, .40, 0], lR: [.14, -.74, -.16, 20], spine: [18, 0, 0], chest: [4, 0, 0], aR: [.56, .70, .40], fR: [.36, .56, .74], hR: [.16, -.97, .10] }],
      [.82, { root: [0, -.66, .12], kL: [.02, 0, .40], kR: [.10, 0, -.36, 60], hips: [394, -6, 0], spine: [30, 6, 0], chest: [12, 4, 0], look: [10, 0, 0], aR: [.92, .06, -.36], fR: [.94, .04, -.30], hR: [.92, .06, -.36], aL: [.90, -.40, -.10], fL: [.86, -.50, .0] }],
      [.90, { still: 1, aR: [.86, -.26, -.44], fR: [.90, -.20, -.40], hR: [.88, -.10, -.46] }], [1.00, { still: 1, root: [0, -.60, .10], look: [-16, 0, 0], spine: [26, 6, 0] }], [1.22, { root: [0, -.16, .0], kL: [0, 0, .28], kR: [.05, 0, -.24], hips: [366, -26, 0], spine: [6, 6, 0], aR: [.70, -.50, .0], fR: [.76, .26, .30], hR: [.80, .54, -.26], aL: [.60, -.60, .40], fL: [-.47, .00, .87] }]]),
    // the only road from a cloud to a rod: straight up and turning like a drill, over at the top, head first down the bolt
    'Storm Dive': A(1.28, [[.14, 'jump'], [.76, 'hit']], [
      [.11, { root: [0, -.46, -.02], kL: [.0, 0, .16], kR: [.02, 0, -.06], hips: [8, -50, 0], spine: [10, -14, 0], chest: [4, -20, 0], look: [-30, 0, 0], aR: [.66, -.74, .10], fR: [.50, -.50, .70], hR: [.16, .98, .0], aL: [.30, -.90, .30], fL: [-.59, -.20, .74], spin: [0] }],
      [.24, { root: [0, .08, .02], lL: [.0, -.97, .0, 56], lR: [.0, -.97, .0, 56], hips: [0, -10, 0], spine: [0, 0, 0], chest: [-4, 0, 0], look: [-40, 0, 0], own: 1, aR: [.14, .98, .06], fR: [.0, .99, .04], hR: [.0, .99, .02], aL: [.20, -.97, .0], fL: [.10, -.98, .06], spin: [90] }],
      [.40, { still: 1, hips: [30, 0, 0], spin: [360] }],
      [.53, { still: 1, hips: [172, 0, 0], spin: [360], look: [186, 0, 0] }],
      [.61, { still: 1, hips: [198, 0, 0], look: [200, 0, 0], lL: [.02, -.95, .10, 40], lR: [.06, -.92, -.10, 16] }],
      [.70, { hips: [296, 2, 0], spine: [20, 2, 0], chest: [6, 4, 0], look: [310, 0, 0], own: 1, lL: [.06, -.92, .30, 10], lR: [.10, -.76, .46, 0], aR: [.50, .50, .70], fR: [.20, .10, .97], hR: [.10, -.30, .94], aL: [.90, -.10, .10], fL: [.80, .10, .50] }],
      [.78, { root: [0, -.50, -.10], kL: [.10, 0, .34], kR: [.14, 0, -.10, 20], hips: [382, 6, 0], spine: [26, 4, 0], chest: [10, 8, 0], look: [10, 0, 0], own: 0, aR: [.30, -.30, .90], fR: [.0, -.20, .97], hR: [.02, -.80, .60], aL: [.86, .30, -.40], fL: [.80, .50, -.30] }],
      [.92, { still: 1, root: [0, -.56, -.10], look: [-10, 0, 0] }], [1.08, { root: [0, -.14, -.05], kL: [0, 0, .25], kR: [.05, 0, -.24], hips: [364, -26, 0], spine: [2, 6, 0], aR: [.60, -.50, .40], fR: [.50, .40, .75], hR: [.50, .70, .30], aL: [.70, -.50, .20], fL: [-.37, .10, .90] }]]),
    // he has killed it up there and now he rides it down: astride, both fists on the shaft in its neck, thrown this way and that, and when it is still he tears the spear out
    'Dragonfall': A(1.98, [[.16, 'jump'], [1.08, 'hit']], [
      [.12, { root: [0, -.46, .20], kL: [.02, 0, .52], kR: [.05, 0, -.30], hips: [24, -40, 0], spine: [16, -10, 0], chest: [6, -20, 0], look: [-22, 10, 0], aR: [.80, -.20, -.56], fR: [.70, .30, -.64], hR: [.60, .60, -.50], aL: [.30, -.30, .90], fL: [-.55, .10, .82] }],
      [.28, { root: [0, .10, .20], lL: [.04, -.95, -.20], lR: [.06, -.30, .66, 20], hips: [-10, 14, 0], spine: [-10, 6, 0], chest: [-18, 10, 0], look: [-40, 0, 0], aR: [.44, .88, .10], fR: [.20, .96, .10], hR: [.40, .70, .50], aL: [.80, .30, .20], fL: [.64, .70, .30] }],
      [.50, { lL: [.20, -.40, -.62, 60], lR: [.20, -.40, -.62, 60], hips: [-14, 0, 0], spine: [-22, 0, 0], chest: [-26, 0, 0], look: [-10, 0, 0], own: 1, aR: [.50, .86, .0], fR: [.10, .97, -.20], hR: [.96, .24, -.10], aL: [.50, .86, .0], fL: [-.06, .97, -.20] }],
      [.66, { still: 1, hips: [-8, 0, 0], lL: [.26, -.44, -.58, 60], lR: [.26, -.44, -.58, 60], hR: [.90, .20, .30] }],
      [.80, { lL: [.66, -.40, .30, 0], lR: [.66, -.40, .30, 0], hips: [24, 0, 0], spine: [24, 0, 0], chest: [14, 0, 0], look: [36, 0, 0], aR: [.40, .20, .90], fR: [-.24, .20, .94], hR: [.0, -.94, .30], aL: [.86, -.30, .30], fL: [.70, -.20, .60] }],
      [1.00, { still: 1, lL: [.66, -.46, .24, 0], lR: [.66, -.46, .24, 0], hips: [16, 0, 0] }],
      [1.12, { root: [0, -.62, .04], kL: [.40, 0, .24], kR: [.40, 0, .14], hips: [34, 0, 0], spine: [34, 0, 0], chest: [18, 0, 0], look: [16, 0, 0], aR: [.40, -.40, .82], fR: [-.24, -.20, .95], hR: [.0, -.88, .46], aL: [.86, -.40, .20], fL: [.70, -.40, .56] }],
      [1.26, { still: 1, root: [.08, -.54, .04], hips: [26, 12, 8], hR: [.24, -.86, .44], look: [-10, 0, 0] }], [1.40, { still: 1, root: [-.08, -.58, .04], hips: [32, -12, -8], hR: [-.20, -.86, .46], look: [-6, 0, 0] }], [1.54, { own: 0, aR: [.86, -.10, .50], fR: [.66, .20, .72], hR: [.56, -.20, .80] }],
      [1.68, { root: [0, .0, -.06], kL: [.10, 0, .24], kR: [.12, 0, -.20], hips: [-8, -20, 0], spine: [-8, 6, 0], chest: [-16, 10, 0], look: [-20, 0, 0], aR: [.92, .10, .26], fR: [.84, .44, .30], hR: [.74, .62, .26], aL: [.80, -.50, .10], fL: [.70, -.40, .50] }],
      [1.92, { root: S.root, kL: S.kL, kR: S.kR, hips: S.hips, spine: S.spine, chest: S.chest, look: S.look, aR: S.aR, fR: S.fR, hR: S.hR, aL: S.aL, fL: S.fL, sh: S.sh }]]),
    // he puts the lance through the sun and goes over with it like one of its own spokes: a wheel, arms and legs wide, and the wheel comes down on them
    'Sunfall Lance': A(1.38, [[.14, 'jump'], [.88, 'hit']], [
      [.11, { root: [.06, -.44, .0], kL: [.10, 0, .20], kR: [.14, 0, -.10], hips: [6, -10, 14], spine: [8, 0, 10], chest: [2, 0, 8], look: [-10, 0, 0], aR: [.60, -.80, .0], fR: [.70, -.60, .30], hR: [.96, -.10, .20], aL: [.80, .30, .30], fL: [.60, .76, .20] }],
      [.24, { root: [0, .08, .0], lL: [.20, -.94, .0], lR: [.50, -.78, .0], hips: [0, 0, -20], spine: [-4, 0, -6], chest: [-8, 0, -6], look: [0, 0, -10], own: 1, aR: [.80, .60, .10], fR: [.76, .64, .10], hR: [.76, .64, .06], aL: [.80, .60, .10], fL: [.76, .64, .10] }],
      [.36, { still: 1, lL: [.56, -.80, .0], lR: [.56, -.80, .0], hips: [0, 0, -100] }], [.50, { still: 1, hips: [0, 0, -230] }],
      [.66, { still: 1, hips: [0, 0, -350], look: [20, 0, 0] }],
      [.76, { lL: [.12, -.50, .56, 10], lR: [.12, -.80, -.20, 20], hips: [-6, -10, -360], spine: [-14, 0, 0], chest: [-18, 0, 0], look: [10, 0, 0], aR: [.44, .88, -.10], fR: [.10, .90, -.40], hR: [.10, .60, -.80], aL: [.50, .84, .0], fL: [.0, .94, -.20] }],
      [.90, { root: [0, -.58, .24], kL: [.10, 0, .56], kR: [.12, 0, -.34, 40], hips: [40, 0, -360], spine: [34, 0, 0], chest: [18, 0, 0], look: [-4, 0, 0], aR: [.30, -.36, .88], fR: [-.10, -.40, .90], hR: [.0, -.26, .96], aL: [.40, -.30, .86], fL: [-.58, -.36, .72] }],
      [1.02, { still: 1, root: [0, -.54, .24], look: [-14, 0, 0], hips: [36, 0, -360] }], [1.18, { root: [0, -.16, .02], kL: [0, 0, .30], kR: [.05, 0, -.24], hips: [4, -26, -360], spine: [2, 6, 0], aR: [.86, -.10, .40], fR: [.70, .30, .62], hR: [.66, .56, .40], aL: [.70, -.50, .20] }]]),
    // two thrusts in one line: the first is a peck on the hop, the second goes through the hole of the first with the other foot forward and the whole man behind it
    'Twin Thrust': A(.80, [[.06, 'whoosh'], [.14, 'hit'], [.26, 'whoosh']], [
      [.07, { root: [0, -.14, -.14], kL: [0, .06, .30], hips: [0, -50, 0], spine: [2, -2, 0], chest: [-4, -8, 0], look: [0, 4, 0], aR: [.60, -.30, -.74], fR: [.30, -.06, .95], hR: [.04, .06, .99], aL: [.40, -.30, .86], fL: [-.47, .00, .88] }],
      [.14, { root: [0, -.14, .16], kL: [0, 0, .54], hips: [4, -18, 0], spine: [8, 8, 0], chest: [2, 12, 0], aR: [.30, -.20, .93], fR: [.04, .06, .99], hR: [.02, .06, .99], aL: [.70, -.40, .20], fL: [.60, .0, .70] }],
      [.215, { root: [0, -.20, .12], kL: [0, 0, .50], kR: [.10, .16, .16], hips: [4, -44, 0], spine: [6, -4, 0], chest: [-2, -10, 0], aR: [.70, -.16, -.70], fR: [.36, .02, .93], hR: [.04, .06, .99], aL: [.50, -.20, .84], fL: [-.38, .10, .92] }],
      [.305, { root: [0, -.20, .52], kL: [0, 0, .10, 40], kR: [.06, 0, .96], hips: [10, 34, 0], spine: [6, 8, 0], chest: [-2, 14, 0], look: [-4, -6, 0], aR: [.08, .20, .97], fR: [.0, .14, .99], hR: [-.02, .06, .99], aL: [.50, -.62, .60], fL: [-.88, .24, .40], face: [.10, .30, .95] }],
      [.44, { still: 1, root: [0, -.24, .58], hips: [12, 40, 0], chest: [0, 18, 0], hR: [-.03, .04, .99], aL: [.50, -.58, .64] }],
      [.62, { root: [0, -.12, .06], kL: [0, 0, .20], kR: [.10, .14, .10], hips: [0, -8, 0], spine: [2, 6, 0], chest: [-6, 8, 0], look: [-3, 3, 0], aR: [.60, -.50, .40], fR: [.44, .40, .80], hR: [.40, .50, .76], aL: [.60, -.60, .30], fL: [-.38, .10, .92] }]]),
    // the shaft is laid along his arm and wound up in his back like a spring; when it goes, his fist opens and the whole man has turned once behind it
    'Spiral Lance': A(.96, [[.12, 'whoosh'], [.24, 'throw']], [
      [.05, { root: [0, -.20, -.12], hips: [2, -52, 0], aR: [.90, -.10, -.30], fR: [.86, .20, .10], hR: [.80, .46, .36], spin: [0] }],
      [.11, { root: [.0, -.30, -.18], kL: [0, .10, .34], kR: [.06, 0, -.30], hips: [4, -84, 0], spine: [6, -14, 0], chest: [0, -24, 0], look: [0, 10, 0], aR: [.50, .10, -.86], fR: [-.30, .30, .90], hR: [.0, .06, .99], aL: [.30, .10, .95], fL: [-.47, .06, .88], spin: [0] }],
      [.24, { root: [0, -.12, .26], kL: [0, 0, .66], kR: [.06, .06, -.20, 40], hips: [8, 20, 0], spine: [8, 10, 0], chest: [4, 24, 0], look: [-4, 0, 0], aR: [.06, .16, .98], fR: [.0, .10, .99], hR: [.0, .04, .99], aL: [.86, -.10, -.50], fL: [.76, .20, -.60], spin: [0] }],
      [.36, { root: [0, .10, .26], lL: [.0, -.90, .10], lR: [.10, -.60, .30, 40], hips: [4, 180, 0], spine: [2, 10, 0], chest: [-4, 10, 0], look: [0, 210, 0], own: 1, aR: [.40, .10, .90], fR: [-.60, .10, .80], aL: [.40, .0, .90], fL: [-.50, .10, .86] }],
      [.50, { root: [0, -.34, .18], kL: [.02, 0, .46], kR: [.08, 0, -.30], hips: [12, 340, 0], spine: [14, 4, 0], chest: [2, 6, 0], look: [-6, 362, 0], aR: [.80, .10, -.20], fR: [.60, .50, .50], hR: [.60, .70, -.10], aL: [.70, -.30, .50], fL: [-.55, .10, .81] }],
      [.68, { root: [0, -.16, .02], kL: [0, 0, .30], kR: [.05, 0, -.26], hips: [4, 332, 0], look: [-4, 366, 0], aR: [.70, -.50, .0], fR: [.60, .40, .60], hR: [.56, .76, -.30] }]], { gone: { R: [.25, .52] } }),
    // deep on both legs and not a step: only the arm goes, six times, every time somewhere else; the last with the shoulder and the hind heel
    'Lance Flurry': A(.98, [[.05, 'whoosh'], [.11, 'hit'], [.26, 'whoosh'], [.41, 'whoosh']], [
      [.05, { root: [0, -.40, .0], kL: [.02, 0, .40], kR: [.08, 0, -.34], hips: [12, -34, 0], spine: [16, 2, 0], chest: [6, 0, 0], look: [-14, 2, 0], aR: [.70, -.36, -.50], fR: [.30, .10, .94], hR: [.10, .06, .99], aL: [.60, -.50, .60], fL: [-.55, -.10, .82] }],
      [.11, { root: [0, -.40, .08], hips: [12, -20, 0], chest: [6, 10, 0], aR: [.40, -.20, .90], fR: [.30, .06, .95], hR: [.28, .06, .95] }], [.15, { hips: [12, -26, 0], aR: [.66, -.40, .20], fR: [.0, .04, .99], hR: [-.10, .0, .99] }],
      [.193, { hips: [12, -18, 0], chest: [6, 14, 0], aR: [.20, -.10, .97], fR: [-.20, .10, .97], hR: [-.18, .10, .97] }], [.234, { hips: [12, -26, 0], aR: [.66, -.30, .20], fR: [.10, .24, .96], hR: [.0, .15, .98] }],
      [.275, { hips: [8, -18, 0], chest: [0, 12, 0], aR: [.30, .14, .94], fR: [.08, .26, .95], hR: [.08, .24, .96] }], [.317, { hips: [12, -26, 0], aR: [.66, -.30, .20], fR: [.0, .20, .97], hR: [-.06, .20, .97] }],
      [.358, { hips: [10, -16, 0], chest: [2, 16, 0], aR: [.16, .06, .98], fR: [-.10, .18, .97], hR: [-.10, .16, .98] }], [.40, { hips: [14, -28, 0], chest: [8, 6, 0], aR: [.66, -.44, .10], fR: [.30, -.04, .94], hR: [.10, .0, .99] }],
      [.44, { root: [0, -.42, .10], hips: [14, -18, 0], chest: [8, 10, 0], aR: [.36, -.14, .92], fR: [.20, .10, .97], hR: [.18, .10, .98] }], [.48, { root: [0, -.40, .04], hips: [10, -44, 0], chest: [2, -8, 0], aR: [.70, -.10, -.60], fR: [.30, .10, .94], hR: [.04, .04, .99], aL: [.40, -.20, .88], fL: [-.47, .00, .88] }],
      [.54, { root: [0, -.44, .46], kL: [.02, 0, .84], kR: [.08, 0, -.34, 40], hips: [2, 14, 0], spine: [2, 10, 0], chest: [-12, 20, 0], look: [-30, 0, 0], aR: [.20, .56, .80], fR: [.02, .60, .80], hR: [.0, .60, .80], aL: [.80, -.56, -.20], fL: [.66, -.66, .30] }],
      [.64, { still: 1, root: [0, -.46, .50], chest: [-14, 24, 0], hR: [-.02, .64, .77] }], [.80, { root: [0, -.16, .06], kL: [0, .08, .40], kR: [.05, 0, -.24], hips: [2, -24, 0], spine: [2, 6, 0], chest: [-6, 8, 0], look: [-3, 3, 0], aR: [.60, -.60, .20], fR: [.46, .40, .76], hR: [.46, .70, .30], aL: [.60, -.66, .30], fL: [-.47, .10, .87] }]]),
    // it does not miss: he sinks on the hind heel till the fist with the spear is behind his knee, looks once along the left arm, and then everything he has goes after it, to the floor
    'Gungnir': A(1.50, [[.24, 'whoosh'], [.36, 'throw']], [
      [.07, { root: [0, -.20, -.18], hips: [-2, -50, 0], aR: [.90, -.16, -.30], fR: [.90, .10, -.20], hR: [.80, .50, .20] }],
      [.14, { root: [0, -.30, -.34], kL: [0, .06, .40], kR: [.08, 0, -.40], hips: [-6, -78, 0], spine: [-6, -10, 0], chest: [-10, -20, 0], look: [-14, 10, 0], aR: [.50, -.30, -.84], fR: [.44, -.16, -.90], hR: [.0, .34, .94], aL: [.20, .50, .84], fL: [.0, .56, .83] }],
      [.25, { still: 1, root: [0, -.42, -.42], hips: [-10, -84, 0], chest: [-16, -24, 0], hR: [.02, .40, .92], aL: [.20, .60, .77] }],
      [.33, { root: [0, -.02, .22], kL: [0, .0, .66], kR: [.06, .10, -.20, 50], hips: [6, -6, 0], spine: [-2, 8, 0], chest: [-4, 12, 0], look: [-4, 0, 0], aR: [.40, .76, .30], fR: [.10, .60, .78], hR: [.0, .10, .99], aL: [.76, .0, .40], fL: [.70, -.40, .20] }],
      [.38, { root: [0, -.12, .42], kL: [0, 0, .76], lR: [.06, -.74, -.56, 30], hips: [30, 26, 0], spine: [16, 10, 0], chest: [8, 24, 0], look: [-14, 0, 0], aR: [-.10, .10, .98], fR: [-.10, -.10, .99], hR: [.0, -.10, .99], aL: [.80, .10, -.60], fL: [.70, .30, -.64] }],
      [.54, { root: [0, -.40, .60], kL: [0, 0, .80], lR: [.10, -.36, -.80, 24], hips: [56, 40, 0], spine: [26, 12, 0], chest: [14, 24, 0], look: [-20, 0, 0], aR: [-.30, -.80, .50], fR: [-.40, -.84, .30], hR: [-.30, -.50, .80], aL: [.60, .70, -.40], fL: [.50, .80, -.30] }],
      [.72, { still: 1, root: [0, -.44, .62], hips: [60, 34, 0], look: [-34, 0, 0], lR: [.10, -.28, -.86, 24] }],
      [.90, { root: [0, -.32, .34], kL: [0, 0, .72], kR: [.06, .08, -.12, 14], hips: [16, 0, 0], spine: [10, 6, 0], chest: [-4, 10, 0], look: [-20, 0, 0], aR: [.70, .40, .40], fR: [.60, .76, .20], hR: [.50, .86, .10], aL: [.76, -.40, .20], fL: [.60, .0, .70] }],
      [1.02, { root: [0, -.20, .12], kL: [0, .10, .52], kR: [.05, 0, -.20] }],
      [1.16, { root: [0, -.12, -.02], kL: [0, 0, .28], kR: [.05, 0, -.24], hips: [-2, -28, 0], spine: [-2, 6, 0], chest: [-10, 10, 0], look: [-14, 0, 0], aR: [.72, .10, .10], fR: [.60, .76, .20], hR: [.60, .80, -.10], aL: [.60, -.66, .30], fL: [-.47, .10, .87] }]], { gone: { R: [.37, .90] }, home: 1.22, loose: true }),
    // the wind takes him under the arms like a leaf: round on one toe, light, and set down a stride further on
    'Wind Step': A(.80, [[.02, 'whoosh'], [.06, 'jump']], [
      [.06, { root: [0, .02, .06], kL: [0, .0, .30, 30], lR: [.10, -.62, -.40, 60], hips: [-6, -70, 0], spine: [-4, -6, 0], chest: [-10, -10, 0], look: [-6, -20, 0], aR: [.60, -.60, .40], fR: [.20, .30, .90], hR: [.40, .86, .20], aL: [.70, -.20, .60], fL: [-.25, .20, .91] }],
      [.18, { root: [0, .14, .10], lL: [.0, -.95, -.10, 70], lR: [.30, -.40, .40, 60], hips: [6, -196, 6], spine: [0, -4, 0], chest: [-8, -4, 0], look: [-4, -186, 0], own: 1, aR: [.60, -.50, .56], fR: [.10, .30, .94], hR: [.40, .90, .20], aL: [.60, -.40, .60], fL: [-.54, .20, .80] }],
      [.31, { root: [0, .10, .08], lL: [.0, -.95, .06, 60], lR: [.10, -.70, -.44, 60], hips: [4, -330, 0], spine: [-4, 4, 0], chest: [-14, 8, 0], look: [-8, -346, 0], own: 0, aR: [.94, .10, .20], fR: [.90, .30, .20], hR: [.90, .40, .10], aL: [.92, .10, .20], fL: [.90, .20, .30] }],
      [.44, { root: [0, -.30, .0], kL: [0, 0, .36], kR: [.05, 0, -.24, 20], hips: [10, -384, 0], spine: [12, 6, 0], chest: [0, 8, 0], look: [-6, -357, 0], aR: [.86, -.30, .10], fR: [.76, .10, .50], hR: [.76, .56, .10], aL: [.76, -.40, .30], fL: [-.17, .10, .97] }]], { fade: .04 }),
    // he weighs what a feather weighs: a breath, and he is off the floor, and it takes him a long time to come down again, first to one side, then to the other
    'Feather Fall': A(1.40, [[.18, 'whoosh'], [.36, 'cast']], [
      [.16, { root: [0, -.20, .0], kL: [0, 0, .20], hips: [4, -20, 0], spine: [10, 4, 0], chest: [4, 6, 0], look: [16, 0, 0], aR: [.50, -.86, .20], fR: [.40, -.40, .80], hR: [.90, .20, .36], aL: [.50, -.86, .20], fL: [-.12, -.40, .89] }],
      [.36, { root: [0, .22, .0], lL: [.02, -.95, -.10, 50], lR: [.08, -.60, .30, 46], hips: [-6, -10, 6], spine: [-6, 4, 4], chest: [-14, 4, 4], look: [-20, 0, 0], aR: [.90, .10, .20], fR: [.90, -.30, .30], hR: [.96, .10, .20], aL: [.90, .10, .20], fL: [.88, -.36, .30] }],
      [.58, { root: [-.10, .30, .0], lL: [.04, -.90, -.24, 46], lR: [.06, -.80, -.10, 50], hips: [2, 6, -10], spine: [0, 4, -6], chest: [-8, 4, -6], look: [6, 0, 6], aR: [.92, -.30, .10], fR: [.96, -.10, .20], hR: [.98, -.14, .16], aL: [.92, .30, .10], fL: [.94, .20, .20] }],
      [.82, { root: [.10, .16, .0], lL: [.06, -.76, .26, 30], lR: [.06, -.90, -.20, 46], hips: [2, -16, 10], spine: [0, 4, 6], chest: [-8, 4, 6], look: [10, 0, -6], aR: [.92, .30, .10], fR: [.94, .14, .20], hR: [.97, .20, .16], aL: [.92, -.30, .10], fL: [.96, -.10, .20] }],
      [1.04, { root: [.02, .02, -.04], kL: [0, .0, .20, 24], lR: [.08, -.84, -.26, 30], hips: [0, -26, 0], spine: [0, 6, 0], chest: [-8, 8, 0], look: [2, 0, 0], aR: [.80, -.50, .10], fR: [.80, .10, .50], hR: [.80, .50, .10], aL: [.74, -.50, .30], fL: [-.17, .00, .97] }],
      [1.20, { root: [0, -.14, -.06], kL: [0, 0, .25], kR: [.05, 0, -.24], hips: [2, -30, 0], spine: [4, 6, 0] }]]),
    // on the heel, sat almost on the floor, the haft goes once round under them; then he stands up with it, and the air comes away with the point
    'Skyward Sweep': A(1.32, [[.10, 'whoosh'], [.28, 'cast']], [
      [.05, { root: [0, -.12, -.06], hips: [2, -44, 0], aR: [.94, -.30, .0], fR: [.94, .10, .0], hR: [.90, .30, -.10] }],
      [.11, { root: [0, -.44, -.04], kL: [.04, 0, .24], kR: [.10, 0, -.10], hips: [16, -60, 0], spine: [18, -10, 0], chest: [6, -16, 0], look: [6, 20, 0], aR: [.90, -.44, .10], fR: [.94, -.34, .10], hR: [.90, -.20, -.20], aL: [.50, -.60, .60], fL: [-.54, -.20, .80] }],
      [.22, { root: [0, -.62, .0], kL: [.02, .02, .14, 40], lR: [.62, -.52, .30, 0], hips: [20, 80, 0], spine: [20, 0, 0], chest: [8, 0, 0], look: [0, 110, 0], own: 1, aR: [.86, -.30, .40], fR: [.90, -.30, .30], hR: [.94, -.30, .10], aL: [.80, .30, -.40], fL: [.70, .60, -.30] }],
      [.43, { root: [0, -.58, .0], kL: [.02, .02, .14, 40], lR: [.62, -.50, .30, 0], hips: [18, 264, 0], spine: [20, 0, 0], look: [-4, 300, 0], own: 1, aR: [.86, -.30, .40], fR: [.90, -.30, .30], hR: [.94, -.30, .10], aL: [.80, .30, -.40], fL: [.70, .60, -.30] }],
      [.58, { own: 0, aR: [.66, .0, .74], fR: [.60, .36, .70], hR: [.76, .56, .34] }],
      [.73, { root: [0, .06, .08], kL: [0, 0, .20, 40], kR: [.04, .0, -.06, 40], hips: [-6, 350, 0], spine: [-8, 8, 0], chest: [-16, 14, 0], look: [-36, 356, 0], own: 0, aR: [.24, .60, .80], fR: [.0, .84, .54], hR: [-.10, .90, .40], aL: [.70, -.66, -.20], fL: [.66, -.60, -.10] }],
      [.90, { still: 1, root: [0, .02, .06], hips: [-8, 344, 0], aR: [.40, .80, .40], fR: [.20, .96, .20], hR: [.30, .94, -.10] }], [1.10, { root: [0, -.16, -.02], kL: [0, 0, .26], kR: [.05, 0, -.22], hips: [2, 332, 0], spine: [2, 6, 0], chest: [-6, 10, 0], look: [-4, 362, 0], aR: [.66, -.50, .10], fR: [.56, .40, .70], hR: [.54, .80, -.10], aL: [.60, -.66, .30], fL: [-.47, .10, .87] }]]),
    // what he drew in with his head back leaves the mouth, low and wide: the arms fold back like wings, the neck goes from side to side, and every gust pushes him on to his heels
    'Dragon Breath': L(1.95, [[.06, 'whoosh'], [.18, 'cast']], [
      [.13, { root: [0, -.02, -.20], kL: [0, 0, .20], hips: [-14, -20, 0], spine: [-12, 4, 0], chest: [-24, 6, 0], look: [-36, 0, 0], aR: [.80, -.30, -.50], fR: [.70, .10, -.70], hR: [.60, .50, -.60], aL: [.88, -.30, .10], fL: [.86, .06, .40] }],
      [.24, { root: [0, -.40, .24], kL: [.02, 0, .60], kR: [.08, 0, -.36], hips: [20, -34, 0], spine: [14, -4, 0], chest: [-6, -6, 0], look: [-16, -26, 0], aR: [.66, -.10, -.76], fR: [.60, .36, -.70], hR: [.50, .66, -.56], aL: [.86, -.16, -.40], fL: [.88, .20, -.30] }],
      [.44, { root: [0, -.32, .10], hips: [10, -30, 0], spine: [8, -2, 0], chest: [-12, -4, 0], look: [-20, -14, 0], aR: [.72, .0, -.70], aL: [.72, .0, -.70], fL: [.60, .30, -.74] }], [.64, { root: [0, -.42, .26], hips: [20, -22, 0], spine: [14, 0, 0], chest: [-6, 0, 0], look: [-16, -4, 0], aR: [.66, -.16, -.74], aL: [.66, -.16, -.74] }],
      [.84, { root: [0, -.32, .10], hips: [10, -14, 0], spine: [8, 4, 0], chest: [-12, 4, 0], look: [-20, 8, 0], aR: [.72, .04, -.70], aL: [.72, .04, -.70] }], [1.04, { root: [0, -.44, .28], hips: [20, -4, 0], spine: [14, 8, 0], chest: [-6, 8, 0], look: [-16, 22, 0], aR: [.64, -.10, -.76], aL: [.64, -.10, -.76] }],
      [1.22, { root: [0, -.34, .14], hips: [12, 0, 0], spine: [10, 8, 0], chest: [-10, 8, 0], look: [-18, 28, 0], aR: [.72, .0, -.70], aL: [.72, .0, -.70] }], [1.38, { root: [0, -.48, .26], hips: [24, -8, 0], spine: [18, 6, 0], chest: [4, 6, 0], look: [-6, 8, 0], aR: [.70, -.40, -.60], fR: [.60, -.20, -.76], aL: [.70, -.40, -.60], fL: [.60, -.20, -.76] }],
      [1.60, { root: [0, -.18, .0], kL: [0, 0, .30], kR: [.05, 0, -.26], hips: [4, -26, 0], spine: [8, 6, 0], chest: [-2, 8, 0], look: [10, 0, 0], aR: [.70, -.60, -.20], fR: [.60, .30, .60], hR: [.54, .76, -.36], aL: [.66, -.60, .20], fL: [-.37, .00, .91] }]], { strain: 9 }),
    // the horn with the beast's mouth: spear stood up at arm's length, the left fist at the lips; breast full, then all of it goes out, and he swings the horn over them from one end of the line to the other
    'Wyrmfear Bellow': L(1.75, [[.18, 'whoosh'], [.4, 'cast']], [
      [.18, { root: [0, -.10, -.14], kL: [0, 0, .20], hips: [-8, -16, 0], spine: [-8, 4, 0], chest: [-20, 4, 0], look: [-24, 0, 0], aR: [.90, -.30, .30], fR: [.86, .10, .50], hR: [.10, .99, .06], aL: [.70, -.56, .40], fL: [-.27, .20, .93] }],
      [.34, { still: 1, root: [0, .0, -.18], chest: [-26, 2, 0], look: [-34, 0, 0], aL: [.80, -.40, .20], fL: [.66, .20, .60] }],
      [.44, { root: [0, -.24, .16], kL: [.02, 0, .52], kR: [.06, 0, -.30], hips: [12, -8, 0], spine: [12, 6, 0], chest: [-4, 6, 0], look: [-24, 20, 0], aR: [.96, -.10, .10], fR: [.94, .20, .20], hR: [.14, .98, -.10], aL: [.84, -.52, .0], fL: [.84, -.30, .30] }],
      [.66, { still: 1, root: [0, -.46, .34], hips: [16, 6, 0], look: [-20, 12, 0], chest: [-2, 4, 0], aL: [.84, -.40, -.30], fL: [.90, -.20, .0] }], [.86, { still: 1, root: [0, -.12, .02], hips: [4, -14, 0], spine: [6, 6, 0], chest: [-12, 0, 0], look: [-26, -8, 0], aL: [.84, -.50, .10], fL: [.76, -.10, .50] }],
      [1.12, { still: 1, root: [0, -.46, .36], hips: [18, -30, 0], spine: [10, 0, 0], look: [-20, -22, 0], chest: [-2, -4, 0], aL: [.84, -.40, -.30], fL: [.90, -.20, .0] }], [1.36, { root: [0, -.14, .02], kL: [0, 0, .32], kR: [.05, 0, -.24], hips: [4, -30, 0], spine: [6, 6, 0], chest: [-4, 6, 0], look: [6, 0, 0], aR: [.76, -.50, .10], fR: [.70, .10, .60], hR: [.50, .84, -.10], aL: [.60, -.56, .40], fL: [-.70, .10, .68] }]]),
    // he turns his back on them, and what comes round behind his hip is a tail: low on one bent knee, the other leg out with it
    'Flame Lash': A(.92, [[.12, 'whoosh'], [.24, 'hit']], [
      [.10, { root: [.02, -.26, -.04], kL: [.02, 0, .20], kR: [.06, 0, -.16], hips: [10, 50, 0], spine: [10, 14, 0], chest: [2, 24, 0], look: [4, -20, 0], aR: [.20, -.60, .76], fR: [-.50, -.10, .86], hR: [-.60, .70, .30], aL: [.60, -.60, -.50], fL: [.40, -.40, -.76] }],
      [.24, { root: [.0, -.24, .06], kL: [.02, .0, .16, 20], lR: [.30, -.60, -.70, 50], hips: [40, -170, 0], spine: [6, -8, 0], chest: [-14, -14, 0], look: [-4, -70, 0], own: 1, aR: [.60, -.30, .74], fR: [-.40, .20, .88], hR: [-.10, .96, .24], aL: [.60, -.40, .60], fL: [-.68, .10, .71] }],
      [.36, { root: [.0, -.30, .10], kL: [.02, .0, .16, 20], lR: [.50, -.60, -.50, 40], hips: [30, -290, 0], spine: [8, 0, 0], chest: [-6, 0, 0], look: [0, -330, 0], own: 1, aR: [.80, -.20, .50], fR: [.50, .30, .80], hR: [.60, .70, .30], aL: [.70, -.30, .50], fL: [-.54, .10, .80] }],
      [.50, { root: [0, -.38, .04], kL: [.02, 0, .30], kR: [.10, 0, -.40, 20], hips: [14, -400, 0], spine: [14, 2, 0], chest: [2, 4, 0], look: [-6, -356, 0], own: 0, aR: [.80, -.40, -.30], fR: [.76, .20, -.20], hR: [.70, .56, -.40], aL: [.60, -.50, .60], fL: [-.55, .00, .82] }], [.70, { root: [0, -.14, -.04], kL: [0, 0, .25], kR: [.05, 0, -.24], hips: [2, -392, 0], spine: [4, 6, 0] }]]),
    // they lie under the floor. He goes down on a knee, drives the hand in up to the wrist, finds the first shaft and drags the whole regiment up with him
    'Thousandfold Impalement': A(1.35, [[.16, 'whoosh'], [.34, 'cast']], [
      [.14, { root: [0, -.10, -.02], hips: [-4, -20, 0], spine: [-4, 4, 0], chest: [-10, 0, 0], look: [20, 0, 0], aR: [.80, -.40, -.20], fR: [.76, .10, .30], hR: [.80, .50, -.30], aL: [.60, .30, .70], fL: [-.10, .10, .98] }],
      [.34, { root: [0, -.72, .10], kL: [.06, 0, .46], kR: [.10, 0, -.30, 60], hips: [44, -10, 0], spine: [30, 4, 6], chest: [14, -8, 6], look: [30, 0, 0], aR: [.86, .30, -.40], fR: [.86, .40, -.30], hR: [.86, .46, -.20], aL: [.10, -.94, .34], fL: [.0, -.98, .16] }],
      [.50, { still: 1, root: [0, -.68, .06], hips: [40, -14, 0], look: [10, 0, 0], aL: [.16, -.96, .20] }],
      [.68, { root: [0, -.34, -.04], kL: [.06, 0, .46], kR: [.10, 0, -.30, 20], hips: [10, -30, 0], spine: [10, 0, -4], chest: [-6, -10, -4], look: [4, 6, 0], aR: [.80, -.20, -.40], fR: [.80, .10, -.40], aL: [.60, -.56, .56], fL: [-.14, .00, .99] }],
      [.80, { root: [0, .02, -.08], kL: [.02, 0, .30], kR: [.08, .0, -.24, 20], hips: [-10, -40, 0], spine: [-10, 0, -6], chest: [-18, -6, -4], look: [-18, 10, 0], aR: [.80, -.44, -.30], hR: [.80, .30, -.50], aL: [.94, -.10, .24], fL: [.90, .24, .30] }],
      [.98, { still: 1, root: [0, -.08, -.04], chest: [-12, -4, 0], look: [-8, 4, 0], aL: [.92, -.20, .30] }], [1.16, { root: [0, -.16, -.06], kL: [0, 0, .25], kR: [.05, 0, -.24], hips: [2, -30, 0], spine: [4, 6, 0], chest: [-6, 8, 0], look: [0, 3, 0], aR: [.66, -.70, -.20], fR: [.60, .30, .60], hR: [.56, .74, -.36], aL: [.56, -.60, .50], fL: [-.55, .10, .81] }]]),
    // three steeples hang on one rope: he takes the shaft in both fists above his head like a beam, hangs his weight on it, and hauls the sky down on to his knees
    'Triune Spearfall': A(1.45, [[.22, 'whoosh'], [.4, 'cast']], [
      [.16, { root: [0, -.30, .02], kL: [.06, 0, .22], kR: [.10, 0, -.10], hips: [14, -6, 0], spine: [16, 2, 0], chest: [8, 2, 0], look: [-6, 0, 0], aR: [.60, -.70, .40], fR: [.10, -.10, .99], hR: [-.90, .0, .40], aL: [.50, -.70, .50], fL: [-.60, -.06, .79] }],
      [.40, { root: [0, .08, .04], kL: [.06, 0, .20, 40], kR: [.10, 0, -.06, 40], hips: [-4, 0, 0], spine: [-6, 0, 0], chest: [-12, 0, 0], look: [-44, 0, 0], aR: [.50, .84, .24], fR: [.14, .96, .24], hR: [-.99, .02, .10], aL: [.50, .84, .24], fL: [.10, .97, .20] }],
      [.60, { still: 1, root: [0, -.02, -.10], hips: [-10, 0, 4], look: [-40, 0, 0], hR: [-.98, .14, .10] }], [.78, { still: 1, root: [0, -.10, -.16], hips: [-14, 0, -4], look: [-36, 0, 0], hR: [-.98, -.12, .10] }],
      [.94, { root: [0, -.62, .06], kL: [.20, 0, .34], kR: [.24, 0, -.06], hips: [30, 0, 0], spine: [28, 0, 0], chest: [16, 0, 0], look: [-2, 0, 0], aR: [.50, -.80, .34], fR: [.10, -.70, .70], hR: [-.99, -.02, .06], aL: [.50, -.80, .34], fL: [.0, -.70, .70] }],
      [1.08, { still: 1, root: [0, -.56, .06], look: [-14, 0, 0] }], [1.26, { root: [0, -.14, -.02], kL: [0, 0, .28], kR: [.05, 0, -.24], hips: [2, -26, 0], spine: [4, 6, 0], chest: [-6, 8, 0], look: [-4, 0, 0], aR: [.64, -.60, .30], fR: [.40, .30, .86], hR: [.10, .80, .56], aL: [.56, -.66, .40], fL: [-.55, .10, .81] }]]),
    // the point of the wedge: shoulder down behind the shield, spear level over its rim, and a run of short hard steps right through them
    'Phalanx Breaker': A(.92, [[.04, 'whoosh'], [.1, 'jump']], [
      [.08, { root: [0, -.40, .04], kL: [0, 0, .40], kR: [.04, 0, -.34, 40], hips: [24, -40, 0], spine: [16, -2, 0], chest: [4, -6, 0], look: [-10, 6, 0], aR: [.80, .30, -.30], fR: [.40, .30, .86], hR: [.10, .02, .99], aL: [.30, -.24, .92], fL: [-.70, .16, .70] }],
      [.17, { still: 1, root: [0, -.30, .16], kL: [.0, 0, -.24, 50], kR: [.02, .22, .40] }], [.25, { still: 1, root: [0, -.34, .16], kL: [.0, .22, .40], kR: [.02, 0, -.30, 50], hips: [26, -34, 0] }],
      [.33, { still: 1, root: [0, -.30, .16], kL: [.0, 0, -.24, 50], kR: [.02, .22, .40], hips: [24, -42, 0] }], [.41, { still: 1, root: [0, -.34, .20], kL: [.0, .16, .56], kR: [.02, 0, -.30, 50], hips: [28, -40, 0] }],
      [.49, { root: [.0, -.46, .44], kL: [.0, 0, .80], kR: [.06, 0, -.30, 50], hips: [22, -14, 0], spine: [14, 4, 0], chest: [2, 6, 0], look: [-14, 0, 0], aR: [.66, .40, .62], fR: [.10, .10, .99], hR: [.04, -.10, .99], aL: [.40, -.30, .86], fL: [-.50, .06, .86] }],
      [.60, { still: 1, root: [.0, -.44, .48], aL: [.36, -.24, .90], fL: [-.40, .06, .91] }], [.76, { root: [0, -.16, .06], kL: [0, .0, .36], kR: [.05, 0, -.24], hips: [4, -26, 0], spine: [4, 6, 0], chest: [-6, 8, 0], look: [-3, 0, 0], aR: [.60, -.56, .30], fR: [.40, .20, .86], hR: [.40, .70, .50], aL: [.60, -.60, .30], fL: [-.47, .10, .87] }]], { fade: .05 }),
    // the spear stood on its point and stirred like a pot with a storm in it: he walks his weight round it, and hands it over to the wind
    'Spear Vortex': A(1.36, [[.10, 'whoosh'], [.28, 'cast']], [
      [.12, { root: [.06, -.20, -.02], kL: [.10, 0, .24], kR: [.12, 0, -.10], hips: [10, -20, 0], spine: [16, 4, 0], chest: [4, 6, 0], look: [16, 0, 0], aR: [.60, .10, .80], fR: [.10, -.10, .99], hR: [.30, -.90, .20], aL: [.94, -.10, .30], fL: [.76, .14, .62] }],
      [.26, { still: 1, root: [.0, -.32, .16], hips: [18, 0, 0], hR: [-.10, -.90, .44], aR: [.50, -.10, .86] }], [.38, { still: 1, root: [-.10, -.26, .06], hips: [12, 16, 4], hR: [-.50, -.86, .10], aR: [.30, .10, .94], look: [16, 10, 0] }],
      [.50, { still: 1, root: [.0, -.18, -.08], hips: [2, 0, 0], hR: [-.06, -.98, -.10], aR: [.50, .20, .80], look: [10, 0, 0] }], [.62, { still: 1, root: [.10, -.26, .06], hips: [12, -20, -4], hR: [.40, -.90, .16], aR: [.70, .0, .70], look: [14, -6, 0] }],
      [.74, { still: 1, root: [.0, -.34, .18], hips: [20, 0, 0], hR: [-.10, -.86, .50], aR: [.50, -.16, .84] }],
      [1.00, { root: [-.02, -.10, .10], kL: [.0, 0, .40], kR: [.08, 0, -.20], hips: [2, 14, 0], spine: [2, 8, 0], chest: [-8, 14, 0], look: [-8, 6, 0], aR: [.66, -.10, .74], fR: [.40, .10, .90], hR: [.10, .10, .99], aL: [.76, -.40, .30], fL: [.60, .20, .70] }], [1.18, { root: [0, -.14, -.04], kL: [0, 0, .25], kR: [.05, 0, -.24], hips: [0, -26, 0], aR: [.66, -.60, .20], fR: [.50, .34, .78], hR: [.44, .80, .40] }]]),
  },
  signs: {
    // Heaven's Rain. A hawk over its prey: up on his toes with both wings shut above his head, and then down on one knee under them, back bowed, spear and disc flung open and high behind him, so that
    // what hangs on his back flies off over his bent neck. He lifts his eyes after it, and while it falls he beats: once so hard that it takes him off the floor, once more for the last of them
    signature: A(1.58, [[.18, 'whoosh'], [.42, 'cast'], [.54, 'whoosh'], [1.02, 'whoosh']], [
      [.19, { root: [0, .06, -.20], kL: [.0, .22, .20, 40], kR: [.03, 0, -.22, 12], hips: [-14, -30, 0], spine: [-8, 4, 0], chest: [-14, 8, 0], look: [-40, 0, 0], aR: [.44, .88, .0], fR: [.10, .98, .10], hR: [.04, .96, -.26], aL: [.50, .84, .20], fL: [.10, .96, .26] }],
      [.38, { root: [0, -.62, .10], kL: [.06, 0, .54], kR: [.08, 0, -.52, 50], hips: [40, -12, 0], spine: [22, 4, 0], chest: [2, 6, 0], look: [6, 0, 0], aR: [.84, .42, -.34], fR: [.76, .58, -.30], hR: [.62, .74, -.26], aL: [.84, .42, -.34], fL: [.76, .58, -.30] }],
      [.48, { still: 1, root: [0, -.58, .12], spine: [16, 4, 0], chest: [-8, 6, 0], look: [-26, 0, 0], aR: [.72, .62, -.30], fR: [.60, .76, -.24], hR: [.42, .90, -.14], aL: [.72, .62, -.30], fL: [.60, .76, -.24] }],
      [.64, { root: [0, .20, .20], lL: [.04, -.76, .34, 40], lR: [.06, -.90, -.36, 60], hips: [18, -20, 0], spine: [-6, 4, 0], chest: [-20, 6, 0], look: [-8, 0, 0], aR: [.72, -.56, -.42], fR: [.74, -.44, -.52], hR: [.70, -.16, -.70], aL: [.72, -.56, -.42], fL: [.74, -.44, -.52] }],
      [.80, { root: [0, -.32, .12], kL: [.0, 0, .36], kR: [.05, 0, -.32], hips: [16, -24, 0], spine: [12, 4, 0], chest: [0, 8, 0], aR: [.86, -.10, -.30], fR: [.84, .30, -.20], hR: [.70, .70, -.20], aL: [.86, -.10, -.10], fL: [.80, .40, .10] }],
      [.98, { root: [0, -.02, .0], kR: [.05, 0, -.26, 20], hips: [-4, -28, 0], spine: [-2, 4, 0], chest: [-12, 8, 0], look: [-12, 0, 0], aR: [.70, .64, -.20], fR: [.54, .82, -.10], hR: [.44, .88, -.14], aL: [.88, .38, -.20], fL: [.70, .70, -.06] }],
      [1.16, { root: [0, -.40, .16], kL: [.0, 0, .46], hips: [24, -20, 0], spine: [16, 4, 0], chest: [6, 8, 0], look: [4, 0, 0], aR: [.66, -.56, .40], fR: [.44, -.40, .80], hR: [.36, -.10, .92], aL: [.80, -.44, .20], fL: [.60, -.10, .80] }]], { out: .3 }),
    // Skyfall Dive. He does not land, he strikes: head first, the whole man one line above his spear, and there he stands for a breath, upside down on his own fist, soles to the sky; the legs come apart,
    // the elbow gives, the weight tips back with the knees drawn up, and he swings down behind the shaft on to his heels. The point does not stir from its hole till he tears it out of the stones
    great: A(1.90, [[.05, 'jump'], [.58, 'whoosh'], [.74, 'cast'], [1.34, 'whoosh']], [
      [.06, { root: [0, -.40, -.04], kL: [.0, 0, .16], kR: [.02, 0, -.08], hips: [22, -14, 0], spine: [18, 0, 0], chest: [4, 0, 0], look: [-34, 0, 0], aR: [.60, -.60, -.50], fR: [.50, -.40, -.60], hR: [.40, .60, -.60], aL: [.66, -.74, .06], fL: [.20, -.70, .56], spin: [0] }],
      [.17, { root: [0, .10, .02], lL: [.0, -.97, .0, 70], lR: [.02, -.94, -.12, 70], hips: [-4, -4, 0], spine: [-4, 0, 0], chest: [-10, 0, 0], look: [-46, 0, 0], own: 1, aR: [.12, .98, .06], fR: [.0, .99, .04], hR: [.0, .99, .02], aL: [.40, -.90, -.10], fL: [.30, -.94, .06] }],
      [.34, { root: [0, .40, .10], lL: [.10, -.24, .50, 40], lR: [.10, -.24, .46, 40], hips: [84, 0, 0], spine: [34, 0, 0], chest: [14, 0, 0], look: [90, 0, 0], own: 1, aR: [.60, .30, .74], fR: [.10, .60, .78], hR: [.30, .90, .20], aL: [.60, .10, .76], fL: [-.42, .30, .80] }],
      [.42, { still: 1, hips: [118, 0, 0], look: [110, 0, 0] }],
      [.56, { root: [0, .90, .20], lL: [.06, -.90, -.16, 60], lR: [.06, -.70, -.50, 60], hips: [158, 0, 8], spine: [-4, 0, 0], chest: [-12, 0, 0], look: [112, 0, 0], own: 1, aR: [.10, .98, .10], fR: [.0, .99, .06], hR: [.0, .99, .02], aL: [.94, .24, -.10], fL: [.80, .50, .34] }],
      [.75, { still: 1, own: 1, root: [0, 1.18, .50], hips: [184, 0, 0], spine: [0, 0, 0], chest: [-6, 0, 0], lL: [.03, -.97, .0, 70], lR: [.03, -.97, .0, 70], aR: [.30, .94, .10], fR: [-.02, .99, .0], hR: [-.16, .98, .05], aL: [.96, .10, -.10], fL: [.84, .40, .36] }, 'i'], [.768, { root: [-.017, 1.171, .511] }],
      [.80, { still: 1, hips: [178, 0, 0], spine: [2, 0, 0], chest: [-4, 0, 0], lL: [.05, -.94, .10, 64], lR: [.07, -.92, -.14, 60], look: [128, 0, 0], own: 0, aR: [.52, -.80, .30], fR: [-.10, -.98, .10], hR: [-.16, -.98, .02], aL: [.96, -.06, .06], fL: [.84, -.40, -.34] }], [.804, { root: [.031, 1.129, .465] }], [.84, { root: [.051, 1.097, .325] }], [.876, { root: [.026, 1.045, .151] }],
      [.89, { lL: [.12, -.60, .56, 30], lR: [.12, -.70, .20, 40], hips: [152, 0, 0], spine: [12, 0, 0], chest: [2, 0, 0], look: [110, 0, 0], own: 0, aR: [.56, -.60, .56], fR: [-.14, -.92, .34], hR: [-.16, -.98, .06], aL: [.94, -.20, .14], fL: [.86, -.46, -.14] }], [.912, { root: [.051, .959, -.137] }], [.948, { root: [.104, .869, -.305] }],
      [.98, { lL: [.14, -.42, .60, 20], lR: [.12, -.46, .44, 30], hips: [112, 0, 0], spine: [18, 0, 0], chest: [4, 0, 0], look: [66, 0, 0], own: 0, aR: [.62, -.60, .40], fR: [-.20, -.56, .78], hR: [-.16, -.97, .12], aL: [.94, -.04, .20], fL: [.88, .24, .30] }], [.984, { root: [.107, .703, -.473] }], [1.02, { root: [.083, .388, -.757] }], [1.056, { root: [.115, .142, -.723] }],
      [1.07, { lL: [.12, -.70, .44, 10], lR: [.12, -.84, -.10, 30], hips: [62, 2, 0], spine: [16, 2, 0], chest: [4, 4, 0], look: [24, 0, 0], own: 0, aR: [.62, -.60, .20], fR: [-.20, -.04, .96], hR: [-.16, -.96, .20], aL: [.92, .06, .0], fL: [.86, .44, .10] }], [1.092, { root: [.105, -.041, -.698] }], [1.11, { own: 0, aR: [.519, -.842, .147], fR: [-.024, .39, .92] }], [1.135, { own: 0, aR: [.534, -.747, .396], fR: [-.178, .653, .736] }],
      [1.16, { root: [0, -.48, -.70], kL: [.10, 0, -.34], kR: [.16, 0, -.92, 45], hips: [30, 4, 0], spine: [16, 4, 0], chest: [4, 6, 0], look: [-2, 0, 0], own: 0, aR: [.531, -.627, .57], fR: [-.198, .71, .676], hR: [-.16, -.95, .26], aL: [.90, .10, -.20], fL: [.84, .50, -.10] }], [1.185, { own: 0, aR: [.535, -.552, .639], fR: [-.192, .739, .645] }], [1.21, { own: 0, aR: [.552, -.519, .652], fR: [-.187, .77, .61] }], [1.235, { own: 0, aR: [.564, -.492, .664], fR: [-.191, .795, .576] }], [1.26, { own: 0, aR: [.576, -.479, .662], fR: [-.192, .814, .548] }], [1.285, { own: 0, aR: [.585, -.531, .613], fR: [-.212, .829, .517] }],
      [1.30, { still: 1, root: [0, -.57, -.68], hips: [32, 4, 0], look: [-18, 0, 0], own: 0, hR: [-.16, -.94, .30], aL: [.80, -.20, .30], fL: [.50, .0, .86] }], [1.31, { own: 0, aR: [.526, -.803, .281], fR: [-.339, .783, .521] }],
      [1.42, { root: [0, -.10, -.42], kL: [.05, .12, -.10], kR: [.10, 0, -.96, 30], hips: [-8, -34, 0], spine: [-6, 4, 0], chest: [-14, 4, 0], look: [-8, 0, 0], aR: [.80, .42, .36], fR: [.62, .70, .28], hR: [.60, -.20, .74], aL: [.60, -.60, .40], fL: [-.38, .00, .92] }],
      [1.54, { root: [0, -.20, -.14], kL: [.0, 0, .25], kR: [.08, .06, -.60, 20], hips: [4, -30, 0], aR: [.80, .10, .16], fR: [.62, .76, .10], hR: [.60, .70, .30] }], [1.68, { root: [0, -.14, -.06], kR: [.05, 0, -.24], hips: [0, -30, 0], aR: [.66, -.50, .0], fR: [.56, .60, .50], hR: [.56, .80, -.10] }]], { out: .3 }),
  },
}, WARD);
