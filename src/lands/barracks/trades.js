// The trades of the Abandoned Barracks: two bullies welded back to back into one breastplate, and the surgeon who keeps the garrison up to strength. In the words of data/vale.js and anim/own_foes.js.
import { T, M, B } from '../../render/fx.js';
import { qMul, sstep, clamp } from '../../core/math.js';
import { drill, ax, spin } from './lying.js';
import { limb, lay, ramp } from '../../anim/ground.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), GRIT = [[.20, .21, .24], [.30, .32, .36], [.12, .12, .14]], WARN = [2.7, .3, .12], IRON = [.30, .31, .34], THREAD = [.62, .58, .50], BLOOD = [.20, .012, .010];
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o }), G = (walk, runAt, o = {}) => ({ walk, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o });
const deed = (dur, ev, keys, o = {}) => ({ dur, ev, keys, own: true, ...o }), with_ = (n, o) => (W) => ({ ...W[n], ...o });
/** Two men in one breastplate do not bend. What a recorded back does beyond so many degrees, spine and chest give back; the hips do the rest. */
const BENT = [['spine', 7], ['chest', 11]];
function board(r) {
  const { lq, wq, par, id } = r; for (const [n, m] of BENT) { const j = id[n]; if (j === undefined) continue; const w = lq[j * 4 + 3], c = Math.min(1, Math.abs(w)), g = 2 * Math.acos(c) * 180 / Math.PI; if (g <= m) continue; const to = (m + m * .4 * (1 - Math.exp(-(g - m) / (m * 1.2)))) * Math.PI / 360, k = Math.sin(to) / Math.sqrt(1 - c * c) * Math.sign(w || 1); for (let q = 0; q < 3; q++) lq[j * 4 + q] *= k; lq[j * 4 + 3] = Math.cos(to); qMul(wq, j * 4, wq, par[j] * 4, lq, j * 4); r.follow(j); }
}
/** Struck: neither of the two can bend, so both of them go: the whole of it is thrown the way the blow went, and four boots look for the floor under it. at: [aside, down, ahead]; tip: how the hips lean; far: which foot catches it, and where. */
const O = [0, 0, 0], times = (v, k) => v.map((x) => x * k), reels = (at, tip, foot, far, arm, bare) => ({ dur: .66, ev: [], own: true, out: .16, fade: .05, soon: { aL: .24, aR: .24, fL: .24, fR: .24, hL: .24, hR: .24, kL: .34, kR: .34 },
  more: { root: [[0, O], [.11, at, 'o'], [.22, times(at, .90)], [.44, times(at, .34)], [.58, times(at, -.10)], [.66, O]], hips: [[0, O], [.12, tip, 'o'], [.24, times(tip, .80)], [.44, times(tip, .20)], [.57, times(tip, -.14)], [.66, O]], head: [[0, O], [.06, times(bare, -.8), 'o'], [.17, bare], [.38, times(bare, .3)], [.66, O]], chest: [[0, O], [.12, times(tip, .35), 'o'], [.40, times(tip, .10)], [.66, O]] },
  keys: [[.10, { [foot]: [far[0], .14, far[2] * .5], ...arm }, 'o'], [.20, { [foot]: far }]] });
/** He behind answers whatever happens to the one in front, a moment later and further. */
const both = (W, k) => ({ ...W, more: { ...W.more, bhead: [[0, [0, 0, 0]], [.07, [16 * k, 0, 0], 'o'], [.20, [-26 * k, 14, 12]], [.40, [-10 * k, 5, 4]], [.56, [0, 0, 0]]], barmL: [[0, [0, 0, 0]], [.13, [-34 * k, -20, -22], 'o'], [.34, [-14 * k, -8, -8]], [.56, [0, 0, 0]]], barmR: [[0, [0, 0, 0]], [.16, [-24 * k, 24, 20], 'o'], [.38, [-8 * k, 8, 6]], [.56, [0, 0, 0]]] } });
/** The blind man has legs of his own. When the plate swings round he goes with it on them, a step at a time and never with both off the ground: he hung in it like a sack. */
const tread = (r) => {
  const L = r.layers.at(-1), on = L && /^(turn|atk|rise)$/.test(L.name) ? L.w * (L.out !== null ? clamp(L.out / (L.ow ?? L.out ?? 1)) : 1) : 0, d = r.id, F = r.blind ||= {}, dt = Math.min(r.wdt || .016, .05); if (!(on > .01)) { F.L = F.R = null; return; }
  for (const [s, g, o] of [['L', 1, 'R'], ['R', -1, 'L']]) {
    const t = d['bthigh' + s], n = d['bshin' + s], f = d['bfoot' + s]; if (f === undefined) return; const A = t * 3, back = ax(r, d.hips, [0, 0, -1]), side = ax(r, d.hips, [-1, 0, 0]), m = (v) => Math.hypot(v[0], v[2]) || 1, B = [back[0] / m(back), back[2] / m(back)], R = [side[0] / m(side), side[2] / m(side)], y = (.085 - (L.name === 'rise' ? .8 * clamp((.74 - r.wp[d.hips * 3 + 1] / r.sz) * 4) : 0)) * r.sz, home = [r.wp[A] + B[0] * .10 * r.sz + R[0] * g * .05, r.wp[A + 2] + B[1] * .10 * r.sz + R[1] * g * .05], P = F[s] ||= { x: home[0], z: home[1], u: 1, a: home, b: home }, far = Math.hypot(home[0] - P.x, home[1] - P.z);
    if (P.u >= 1 && far > .22 * r.sz && (F[o]?.u ?? 1) >= .85) { P.u = 0; P.a = [P.x, P.z]; } if (P.u < 1) { P.u = Math.min(1, P.u + dt / .17); const e = P.u * P.u * (3 - 2 * P.u); P.x = P.a[0] + (home[0] - P.a[0]) * e; P.z = P.a[1] + (home[1] - P.a[1]) * e; }
    const w = on, lift = P.u < 1 ? Math.sin(P.u * Math.PI) * .10 * r.sz : 0; limb(r, [t, n, f], [P.x, y + lift, P.z], [B[0], 0, B[1]], w); lay(r, f, [0, 0, -1], [0, 1, 0], [B[0], 0, B[1]], [0, 1, 0], w);
  }
};
/** The saw stands on its teeth while it cuts, the bow above it: PLUMB is the way from the blade to the bow, seen from the hand. */
const PLUMB = [0, 0, 1], upright = (r) => { const L = r.layers.at(-1); if (L?.name !== 'amputate') return; const w = ramp([[.56, 0], [.68, 1], [1.14, 1], [1.30, 0]], L.t) * (L.out !== null ? 0 : 1); if (w > .01) { const h = r.id.handR, u = ax(r, h, r.steel.u), n = ax(r, h, PLUMB), d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], f = (v) => { const e = d(v, u) / d(u, u); return v.map((q, c) => q - u[c] * e); }, a = f(n), b = f([0, 1, 0]), x = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; spin(r, h, u, Math.atan2(d(x, u) / Math.hypot(...u), d(a, b)) / .017453 * w); } };
export const TRADES = {
  foes: {
    welded_bullies: foe('Welded Bullies', 210, 22, .82, 1.9, 46, 'barrpair', { heavy: 1.5, blood: 1.7 }, [strike('turn', 0, 3.1, 6.5, 'barrturn', { r: 3.1, far: 3.7, gap: .78 }), blow('atk', 3.0, 120, 2.2, { knock: 5 })]),
    field_surgeon: foe('Garrison Sawbones', 74, 12, .42, 2.7, 26, 'barrsaw', { runs: 1, keeps: 4.0, blood: 1.2 }, [strike('fetch', 0, 14, 7.5, 'barrsew', { r: 7.5, k: .11, nerve: .22 }), strike('amputate', 1.0, 3.8, 4.4, 'barramputate', { l: 4.7, w: .52 }), blow('atk', 2.0, 60, 1.8, { bleed: .3 })]),
  },
  who: {
    welded_bullies: [G(.95, 9, { bob: 1.6, sway: 1.9, weave: .02 }), go('beast/breathing-idle', 'beast/walking', 'beast/run', { rest: .7, over: { walk: 'plain/walkingb', w: .4 }, keep: { hips: .35, spine: .3, chest: .3, right: [.92, .86, .86], left: [.5, .5, .5] }, add: { hips: [3, 0, 0], neck: [-2, 0, 0], head: [-2, 0, 0] } }), { atk: 'hew' }],
    field_surgeon: [G(1.0, 3.2, { bob: .7, weave: 0, twist: .3 }), go('magic/idle3', 'plain/walkingb', 'plain/running', { rest: .35, add: { spine: [2, 0, 0], chest: [5, 0, 0], neck: [16, 0, 0], head: [-18, 0, 0] }, keep: { hips: .6, spine: .6, chest: .6, right: [.92, .90, .82], left: [.92, .90, .80] } }), { atk: 'nock+jab@.42' }],
  },
  die: {},
  is: { welded_bullies: { w: 2, feel: 'heavy', steel: 1, flat: .66, hangs: [{ bones: ['bch1', 'bch2', 'bch3'], stiff: .5, grav: 15, drag: 1.3, wind: .1, tip: [0, -.22, 0] }, ...['L', 'R'].map((q) => ({ bones: ['bthigh' + q, 'bshin' + q], stiff: 9, grav: 7, drag: 3.4, wind: .1, tip: [0, -.5, .04] }))] }, field_surgeon: { w: 0, feel: 'calm', steel: 1, flat: .30 } },
  falls: { welded_bullies: 'B B4,F2 F,S2', field_surgeon: 'B4,F5 F3,S' },
  aim: {},
  own: {
    // He behind is blind. He listens: the head goes from one side to the other, never in time with the walk; the free hand feels for what is there.
    welded_bullies: {
      extra: ['bneck', 'bhead', 'barmL', 'bforeL', 'bhandL', 'barmR', 'bforeR', 'bhandR'], stance: { aR: [.52, -.84, .12], fR: [.16, -.72, .68], hR: [.34, -.62, .70], aL: [.62, -.76, .16], fL: [.10, -.70, .70] }, rise: ['heave', { s: -1, dur: 2.1 }], weapon: { R: [0, .04, .999] },
      pose: (r) => { if (!r.board) { r.board = true; (r.holds ||= []).unshift({ s: 'R', get w() { board(r); return 0; } }); } drill(r, {
        // down on the foe and on down to the floor, where it lies until he has dragged it up again; and across, level at the breast when it counts
        atk: [[.50, 0, [-.30, 1.86, -.06], [0, .50, -.86]], [.58, 1, [-.28, 1.88, .22], [.0, .96, -.20]], [.64, 1, [-.20, 1.52, .62], [.02, .55, .83]], [.68, 1, [-.12, 1.16, .76], [.03, -.10, .99]], [.79, 1, [-.12, .60, .74], [.05, -.55, .83]], [1.05, 1, [-.12, .60, .72], [.05, -.55, .83]], [1.30, 0, [-.36, .90, .40], [-.10, -.30, .94]]],
        turn: [[.46, 0, [-.66, 1.36, -.30], [-.50, .70, -.50]], [.54, 1, [-.70, 1.34, -.10], [-.80, .50, -.30]], [.61, 1, [-.62, 1.22, .42], [-.80, .16, .58]], [.66, 1, [-.28, 1.14, .76], [-.10, .0, .99]], [.76, 1, [.08, 1.04, .70], [.84, -.06, .54]], [.94, 0, [-.10, .90, .60], [.60, -.40, .70]]],
      }, undefined, tread, { slow: .62, second: true }); },
      beat: [['hips', [0, 0, 6], 1, .1], ['chest', [3, 0, 3], 1, .1], ['bhead', [0, 0, 9], 1, .3], ['bneck', [5, 0, 0], 2, .15], ['barmL', [9, 0, 5], 1, .1], ['barmR', [-9, 0, 4], 1, .15], ['bforeL', [8, 0, 0], 1, .25]],
      sway: [['bhead', [5, 34, 8], .19], ['bneck', [4, 12, 3], .19, .5], ['barmL', [12, 10, 6], .31, 1.2], ['bforeL', [10, 16, 0], .43], ['barmR', [5, 6, 4], .24, 2], ['bforeR', [7, 6, 0], .24, 2.6]],
      clips: {
        // One: the mallet goes back over the right shoulder and everything sinks after it. Two: across, at the height of a hip. About turn, four stamps. Three: he who has not seen anything lets the ball go all the way round.
        turn: deed(2.62, [[.50, 'whoosh'], [.66, 'hit'], [1.30, 'whoosh'], [1.44, 'whoosh']], [
          [.20, { root: [.03, -.08, -.08], hips: [2, -16, 0], spine: [0, -8, 0], chest: [-2, -22, -4], eyes: [0, 0, -6], aR: [.86, -.10, -.42], fR: [.55, .62, -.30], hR: [.30, .90, -.20], aL: [.55, -.45, .68], fL: [-.20, .10, .95], barmR: [0, 14, -8], barmL: [-10, -20, 0], bhead: [-10, 30, 0], kL: [.10, 0, .16], kR: [.12, 0, -.06] }, 'o'],
          [.50, { root: [.05, -.17, -.15], hips: [5, -26, 0], spine: [2, -12, 0], chest: [0, -36, -6], eyes: [2, 0, -9], aR: [.82, .12, -.58], fR: [.62, .58, -.44], hR: [.20, .84, -.44], aL: [.40, -.40, .82], fL: [-.30, .12, .92], barmR: [4, 24, -12], barmL: [-16, -30, 0], bhead: [-14, 44, 6], kL: [.12, 0, .22], kR: [.16, 0, -.12] }, 's'],
          [.66, { root: [-.04, -.18, .20], hips: [8, 18, 0], spine: [4, 10, 0], chest: [12, 30, 6], eyes: [-2, 0, 6], aR: [.10, -.30, .95], fR: [-.10, -.16, .98], hR: [-.22, -.12, .96], aL: [.80, -.50, -.20], fL: [.30, -.50, .70], barmR: [0, -16, 6], barmL: [10, 30, 0], bhead: [4, -30, -8], kL: [.12, 0, .30], kR: [.16, 0, -.16] }, 'i'],
          [.80, { root: [-.05, -.15, .16], hips: [6, 26, 0], spine: [3, 14, 0], chest: [8, 44, 8], eyes: [2, 0, 10], aR: [-.42, -.40, .80], fR: [-.80, -.20, .50], hR: [-.88, -.10, .30], barmR: [10, 20, 0], bhead: [-6, 0, 0], kL: [.11, .18, .10], kR: [.14, 0, -.06] }, 'o'],
          // about turn: the one at the back is brought round to where you are; his arm comes up on the way
          [.98, { root: [0, -.10, .02], hips: [2, 0, 6], spine: [0, 0, 0], chest: [2, 6, 6], eyes: [0, 0, 0], aR: [.40, -.80, .30], fR: [-.20, -.60, .70], barmR: [-18, 40, 34], bforeR: [-10, 26, 16], barmL: [-10, -24, -12], bhead: [-14, 24, 6], bneck: [-8, 0, 0], kL: [.10, 0, .04], kR: [.14, .20, .02] }],
          [1.20, { root: [0, -.12, .05], hips: [-2, -10, -6], spine: [-2, -8, 0], chest: [-6, -14, -8], aR: [.50, -.80, .10], fR: [0, -.60, .80], barmR: [-26, 66, 62], bforeR: [-20, 30, 26], barmL: [-20, -40, -20], bforeL: [-20, 0, 0], bhead: [-20, 34, 10], bneck: [-10, 8, 0], kL: [.10, .16, -.02], kR: [.12, 0, .04] }, 's'],
          [1.36, { root: [0, -.17, .08], hips: [-4, -16, -4], spine: [-4, -10, 0], chest: [-9, -26, -10], barmR: [-22, 84, 66], bforeR: [-14, 40, 20], barmL: [-10, -46, -10], bhead: [-22, 40, 12], bneck: [-12, 10, 0], kL: [.12, 0, .02], kR: [.14, 0, -.10] }],
          [1.62, { root: [0, -.20, -.16], hips: [-10, 18, 2], spine: [-6, 10, 0], chest: [-14, 34, 4], barmR: [-6, -30, 46], bforeR: [0, -30, 6], barmL: [10, 34, 10], bhead: [10, -20, -10], bneck: [6, -6, 0], kL: [.14, 0, .06], kR: [.16, 0, -.16] }, 'i'],
          [1.80, { root: [0, -.16, -.12], hips: [-8, 26, 4], spine: [-4, 14, 0], chest: [-8, 46, 8], barmR: [4, -86, 22], bforeR: [6, -46, -6], barmL: [16, 40, 0], bhead: [6, -44, -12], bneck: [4, -10, 0], kL: [.13, 0, .06], kR: [.15, .10, -.10] }, 'o'],
          [2.04, { root: [0, -.08, -.02], hips: [0, 6, -4], chest: [2, 10, 0], aR: [.44, -.86, .10], fR: [.10, -.60, .80], barmR: [2, -20, 6], bforeR: [0, -10, 0], barmL: [4, 0, 0], bhead: [-4, 10, 0], kL: [.10, .16, .02], kR: [.12, 0, 0] }],
          [2.20, { root: [0, -.10, 0], hips: [2, 0, 3], chest: [5, 0, 2], barmR: [0, 0, 0], barmL: [0, 0, 0], bforeR: [0, 0, 0], bforeL: [0, 0, 0], bhead: [0, 0, 0], bneck: [0, 0, 0], kL: [.09, 0, .02], kR: [.11, 0, -.02] }, 'i']], { home: 2.24, live: [['bhead', [3, 0, 4], 11, .7, 1.4]] }),
        // straight down, as one drives a tent peg; it lifts the one behind off his feet, and he says so
        atk: deed(1.56, [[.52, 'whoosh'], [.68, 'hit']], [
          [.26, { root: [0, -.02, -.05], hips: [-5, -8, 0], spine: [-3, 0, 0], chest: [-6, -10, 0], eyes: [-4, 0, 0], aR: [.55, .52, .30], fR: [-.05, .92, -.20], hR: [.05, .70, -.70], aL: [.50, .20, .80], fL: [-.55, .60, .45], barmL: [-24, -26, -10], barmR: [-10, 24, 18], bhead: [14, 10, 0], kL: [.10, 0, .16], kR: [.12, 0, -.08] }, 'o'],
          [.52, { root: [.02, .03, -.10], hips: [-12, -14, 0], spine: [-5, 0, 0], chest: [-9, -14, 0], eyes: [2, 0, 0], aR: [.42, .84, .10], fR: [-.05, .82, -.52], hR: [.05, .35, -.93], aL: [.42, .40, .80], fL: [-.60, .68, .20], barmL: [-38, -34, -20], barmR: [-18, 34, 30], bhead: [22, 14, 4], bneck: [8, 0, 0], kL: [.12, .14, .22], kR: [.14, 0, -.12] }, 's'],
          [.68, { root: [0, -.24, .20], hips: [24, 8, 0], spine: [7, 0, 0], chest: [11, 10, 0], eyes: [6, 0, 0], aR: [.22, -.20, .94], fR: [-.06, -.46, .88], hR: [0, -.50, .86], aL: [.70, -.60, -.10], fL: [.10, -.60, .70], barmL: [26, 30, 6], barmR: [20, -30, 4], bhead: [-30, -8, 8], bneck: [-12, 0, 0], kL: [.13, 0, .38], kR: [.15, 0, -.18] }, 'i'],
          [.92, { root: [0, -.27, .20], hips: [26, 6, 0], chest: [11, 6, 0], eyes: [2, 0, 0], aR: [.26, -.34, .88], fR: [-.06, -.52, .84], hR: [0, -.40, .90], barmL: [34, 14, 0], barmR: [28, -10, 0], bhead: [-18, 10, -6], kL: [.13, 0, .38], kR: [.15, 0, -.18] }, 'o'],
          [1.18, { root: [0, -.12, .06], hips: [8, 0, 3], chest: [6, 0, 0], barmL: [4, 0, 0], barmR: [2, 0, 0], bhead: [4, -6, 0], bneck: [0, 0, 0], kL: [.10, 0, .10], kR: [.12, 0, -.06] }, 'i']], { home: 1.18 }),
        hurt2: null, hurt: both(reels([.05, -.07, -.34], [-19, 7, 0], 'kR', [.16, 0, -.46], { aL: [.86, .10, -.30], fL: [.62, .50, .60] }, [-26, -8, 8]), 1.2), hurtB: both(reels([-.03, -.13, .34], [20, -6, 0], 'kL', [.14, 0, .52], { aL: [.60, -.10, .79], fL: [.20, .30, .93] }, [22, 6, 0]), -1.2),
        hurtL: both(reels([-.34, -.08, 0], [0, -8, 18], 'kR', [.46, 0, .02], { aL: [.92, .28, .20], fL: [.70, .60, .30] }, [-6, -12, 26]), 1), hurtR: both(reels([.32, -.12, .05], [5, 14, -17], 'kL', [.44, 0, .08], { aL: [.96, -.20, .10], fL: [.80, -.20, .55] }, [8, 16, -24]), 1),
      },
    },
    // A stork: the knee comes up to the belt and is held there while the head thinks about it, and then the foot is put down as if the floor were wet. The saw hangs; the needle does not, it is kept clean.
    field_surgeon: {
      round: .075, hurts: ['whip', { s: 1, k: 2.5, w: 1.2, a: { f: { aL: [.86, -.05, .50], fL: [.30, .62, .72] }, b: { aL: [.70, .10, .70], fL: [.30, .40, .86] }, l: { aL: [.95, .10, .20], fL: [.72, .48, .50], aR: [.92, -.34, .20], fR: [.72, -.10, .68], kR: [.34, .05, .04] }, r: { aL: [.80, -.50, .30], fL: [.10, -.30, .95] } } }], rise: ['claw', { s: -1, dur: 1.7 }], eyes: -26, weapon: { R: [.864, -.495, .10] },
      stance: { aR: [.40, -.90, .02], fR: [.14, -.66, .74], hR: [.24, -.52, .82], aL: [.36, -.86, .34], fL: [-.34, .50, .80], hL: [-.45, .55, .70] }, gaitOf: { carry: { R: [5, 4], L: [3, 3], turn: [5, 4], late: .1 } },
      beat: [['neck', [9, 0, 0], 2, .30, .5], ['head', [-8, 0, 0], 2, .34, .5], ['chest', [0, 0, 3], 1, .1], ['hips', [0, 0, -3], 1, .02]], sway: [['head', [3, 9, 7], .21], ['neck', [4, 5, 0], .21, .7], ['aL', [.03, .05, .02], .5]],
      // the saw goes in teeth down and straight ahead, and comes out the same way
      pose: (r) => { drill(r, { amputate: [[0, 0, 0, [-.1, -.4, .9]], [.56, 1, 0, [-.02, -.20, .98]], [.72, 1, 0, [.0, -.14, .99]], [1.02, 1, 0, [.0, -.12, .99]], [1.16, 1, 0, [.0, -.10, .99]], [1.34, 0, 0, [.1, -.14, .98]]] }, undefined, upright); const wrap = (v) => v - Math.floor(v), k = r.moveW * (1 - .5 * r.run), up = (p) => sstep(.50, .64, p) * (1 - sstep(.82, .97, p)); for (const [q, c] of [[0, 'kL'], [.5, 'kR']]) { const p = wrap(r.ph + .02 + q), i = r.ci[c] * 3, u = up(p) * k; r.plus[i + 1] += u * .38; r.plus[i + 2] += u * .16 + k * .22 * sstep(.52, .62, p) * (1 - sstep(.64, .78, p)); } },
      clips: {
        // on the way to a patient: the needle is held up into the light, the saw is put behind the back where nobody has to see it
        fetch: deed(1.30, [[.34, 'cast']], [
          [.18, { chest: [6, 8, 0], eyes: [-6, -10, 0], aL: [.44, -.10, .78], fL: [-.30, .90, .34], hL: [-.2, .9, .4], aR: [.62, -.72, -.36], fR: [.10, -.88, .40], hR: [.44, -.84, -.10] }, 'o'],
          [.55, { chest: [14, 4, 0], eyes: [6, 0, 6], aL: [.40, -.30, .84], fL: [-.34, .78, .52], hL: [-.3, .8, .5], aR: [.62, -.76, -.30], hR: [.50, -.80, -.20] }],
          [1.10, { chest: [18, 0, 0], eyes: [14, 0, -4], aL: [.34, -.50, .78], fL: [-.30, .40, .86] }]], { home: 1.12 }),
        // down on one knee. In; and out with the thread as far as the arm goes; and in. The head stays where the needle is
        sew: deed(2.60, [[.30, 'step']], [
          [.34, { root: [0, -.56, .10], hips: [18, -6, 0], spine: [8, 0, 0], chest: [20, -4, 0], eyes: [12, 0, 8], aL: [.10, -.52, .84], fL: [-.34, -.10, .93], hL: [-.3, -.2, .9], aR: [.70, -.68, -.22], fR: [.34, -.90, -.04], hR: [.52, -.22, -.82], kL: [.10, 0, .46], kR: [.10, .09, -.46] }, 'o'],
          [.60, { root: [0, -.60, .16], chest: [27, -6, 0], eyes: [16, -4, 10], aL: [.06, -.46, .88], fL: [-.30, -.20, .93] }, 'i'],
          [.80, { root: [0, -.57, .11], chest: [16, 10, -4], eyes: [8, 6, -6], aL: [.66, .22, .68], fL: [.40, .66, .62], hL: [.3, .8, .4] }, 'o'],
          [1.02, { root: [0, -.61, .17], chest: [28, -6, 0], eyes: [18, -4, 12], aL: [.06, -.48, .87], fL: [-.32, -.22, .92], hL: [-.3, -.3, .9] }, 'i'],
          [1.22, { root: [0, -.57, .12], chest: [15, 12, -5], eyes: [6, 8, -8], aL: [.70, .30, .62], fL: [.46, .70, .52], hL: [.3, .8, .4] }, 'o'],
          [1.44, { root: [0, -.61, .17], chest: [28, -7, 0], eyes: [18, -4, 14], aL: [.06, -.48, .87], fL: [-.32, -.22, .92], hL: [-.3, -.3, .9] }, 'i'],
          [1.64, { root: [0, -.57, .12], chest: [14, 13, -5], eyes: [4, 8, -8], aL: [.72, .36, .58], fL: [.50, .74, .44], hL: [.3, .8, .4] }, 'o'],
          [1.86, { root: [0, -.62, .18], chest: [30, -6, 0], eyes: [20, -4, 6], aL: [.06, -.46, .88], fL: [-.30, -.20, .93], hL: [-.3, -.3, .9] }, 'i'],
          // bitten off
          [2.06, { root: [0, -.56, .14], chest: [26, 0, 6], eyes: [22, 10, 16], aL: [.26, -.10, .95], fL: [-.70, .62, .30], hL: [-.6, .7, .2] }, 'o'],
          [2.22, { root: [0, -.40, .06], hips: [10, 0, 0], chest: [8, 0, -6], eyes: [-8, -14, -12], aL: [.42, -.40, .80], fL: [-.10, .60, .78], kR: [.10, .04, -.30] }],
          [2.42, { root: [0, -.12, .02], hips: [4, 0, 0], chest: [12, 0, 0], eyes: [0, 0, 0], kL: [.08, 0, .16], kR: [.08, 0, -.10] }]], { home: 2.40, full: true }),
        // The elbow goes back along the ribs, the left hand takes the measure of what is to come off, everything sinks; one step as long as he is. There, and back: a saw cuts twice
        amputate: deed(1.92, [[.70, 'whoosh'], [.82, 'hit'], [1.08, 'whoosh']], [
          [.26, { root: [0, -.08, -.10], hips: [4, -18, 0], spine: [4, -6, 0], chest: [8, -20, 0], eyes: [6, 0, -10], aR: [.60, -.50, -.60], fR: [.16, -.40, .90], hR: [0, -.18, .98], aL: [.20, -.20, .95], fL: [.02, .08, .99], hL: [0, .5, .8], kL: [.08, 0, .14], kR: [.10, 0, -.26] }, 'o'],
          [.68, { root: [.02, -.24, -.24], hips: [10, -30, 0], spine: [6, -10, 0], chest: [14, -34, 0], eyes: [10, 0, -16], aR: [.56, -.34, -.76], fR: [.20, -.30, .93], hR: [0, -.12, .99], aL: [.10, -.14, .98], fL: [0, .04, 1], hL: [0, .5, .8], kL: [.08, .10, .20], kR: [.12, 0, -.40] }],
          [.82, { root: [-.02, -.26, .42], hips: [17, 14, 0], spine: [5, 6, 0], chest: [9, 20, 0], eyes: [-6, 0, 6], aR: [.06, -.26, .96], fR: [-.02, -.10, .99], hR: [0, .02, 1], aL: [.74, -.30, -.50], fL: [.60, -.30, -.70], hL: [.5, .2, -.7], kL: [.08, 0, .62], kR: [.10, .04, -.28] }, 'i'],
          [.94, { root: [-.02, -.30, .46], hips: [19, 12, 0], chest: [11, 28, 0], aR: [.04, -.28, .95], fR: [-.02, -.12, .99], kL: [.08, 0, .62], kR: [.10, .05, -.28] }, 'o'],
          [1.14, { root: [.01, -.29, .28], hips: [18, -16, 0], spine: [6, -6, 0], chest: [10, -26, -4], eyes: [4, 0, -8], aR: [.60, -.44, -.62], fR: [.14, -.34, .93], hR: [0, -.20, .98], aL: [.40, -.40, .80], fL: [-.10, .30, .95], kL: [.08, 0, .58], kR: [.10, .04, -.26] }, 'i'],
          [1.36, { root: [.01, -.24, .22], hips: [14, -14, 0], chest: [14, -18, 4], eyes: [16, 0, 14], aR: [.54, -.56, -.40], fR: [.10, -.30, .94] }, 'o'],
          [1.64, { root: [0, -.08, .06], hips: [4, 0, 0], chest: [10, 0, 0], eyes: [0, 0, 0], kL: [.08, .16, .30], kR: [.08, 0, -.10] }]], { home: 1.62 }),
        // a peck: the neck first and the needle under it
        atk: deed(1.02, [[.34, 'whoosh'], [.44, 'hit']], [
          [.20, { root: [0, .01, -.10], hips: [-6, 8, 0], chest: [-8, 14, 0], neck: [-16, 0, 0], eyes: [-10, 0, 8], aL: [.56, -.16, -.30], fL: [-.30, .80, .50], hL: [-.2, .7, .7], kL: [.06, .12, .14], kR: [.08, 0, -.12] }, 'o'],
          [.33, { root: [0, -.03, -.13], hips: [-8, 12, 0], chest: [-9, 20, 0], neck: [-20, 0, 0], eyes: [-12, 0, 10], aL: [.56, -.06, -.46] }],
          [.44, { root: [0, -.16, .26], hips: [16, -10, 0], chest: [22, -18, 0], neck: [22, 0, 0], eyes: [4, 0, -4], aL: [.06, -.18, .97], fL: [-.04, -.24, .96], hL: [0, -.3, .95], aR: [.70, -.58, -.34], kL: [.06, 0, .46], kR: [.08, .02, -.26] }, 'i'],
          [.56, { root: [0, -.18, .28], hips: [17, -12, 0], chest: [24, -22, 0], neck: [18, 0, 0] }, 'o'],
          [.78, { root: [0, -.05, .06], hips: [2, 0, 0], chest: [10, 0, 0], neck: [6, 0, 0], eyes: [0, 0, 0], kL: [.06, .06, .16], kR: [.07, 0, -.06] }]], { home: .74 }),
      },
    },
  },
  beasts: {},
  deeds: ({ line, dust, at, live }) => {
    const grit = (G, x, z, n, o = {}) => G.vfx.p.burst(x, .12, z, { n, up: 2.2, v: [1, 4], r: .35, s: [.05, .13], cs: GRIT, life: [.5, 1.1], t: T.splinter, add: 0, lit: 1, g: 12, land: 3, spin: 9, ...o });
    const spill = (G, u, s, c, w) => G.vfx.p.burst(u.x, 1.05, u.z, { n: 15, dir: [s * w, .5, c * w], cone: .5, v: [2, 6], r: .15, s: [.05, .13], c: BLOOD, life: [.5, 1], t: T.drop, add: 0, lit: 1, g: 11, land: 1 });
    return {
      /** First he who sees, across his front. About turn. Then he who does not see, all the way round, with what they put on his leg. */
      barrturn: {
        warn(f, S, lead, t) { const G = f.G; f.aim = false; f.yaw = at(f, t); G.warn({ type: M.cone, x: f.x, z: f.z, yaw: f.yaw, r: S.r * f.scale, c: WARN, a: .8, life: lead, fout: .05 }); },
        go(f, S, H, t) {
          const G = f.G, y0 = f.yaw, r = S.r * f.scale, R = S.far * f.scale, gap = S.gap; f.aim = false; f.busy = Math.max(f.busy, gap + 1.05); G.sound('whoosh', f.x, f.z, .9, .8); G.vfx.slash(f.x, f.z, y0, r, 'phys', 1, 1); grit(G, f.x + Math.sin(y0) * 1.6, f.z + Math.cos(y0) * 1.6, 9);
          G.arc(f, f.x, f.z, y0, r, 150, (u) => G.hurt(u, H(1, { knock: 7 }), u.x - f.x, u.z - f.z));
          G.warn({ type: M.warn, x: f.x, z: f.z, r: R, c: WARN, a: .8, life: gap, fout: .05 });
          // four stamps bring the other one round; then on, the same way, until they stand as they stood
          const spin = (from, to, a, d) => G.during(d, (dt, w) => { if (live(f)) { const u = Math.min(1, w / d), e = u * u * (3 - 2 * u); f.yaw = from + (to - from) * e; } }); G.after(.10, () => spin(y0, y0 + Math.PI, 0, gap - .22));
          for (let i = 0; i < 4; i++) G.after(.14 + i * .16, () => { if (!live(f)) return; const s = i % 2 ? 1 : -1; dust(G, f.x + Math.cos(f.yaw) * .35 * s, f.z - Math.sin(f.yaw) * .35 * s, 5); G.sound('step', f.x, f.z, 1, .7); G.stage.quake(.10, f.x, f.z); });
          G.after(gap, () => {
            if (!live(f)) return; G.sound('whoosh', f.x, f.z, 1, .62); G.voice(f, 'attack'); const A0 = f.yaw + Math.PI + 1.35, D = .36, ball = (a) => [f.x + Math.sin(a) * R * .92, 1.0, f.z + Math.cos(a) * R * .92]; let a0 = A0;
            G.vfx.m.add({ type: M.spin, x: f.x, z: f.z, y: .9, r: R, yaw: A0, c: [.62, .64, .70], a: .9, life: D + .10, fout: .4 });
            G.during(D, (dt, w) => { const a = A0 - Math.min(1, w / D) * 6.6, h = f.body.at('chest', G.va), x = h.x, z = h.z; for (let q = a0; q > a; q -= .13) { const p = ball(q); G.fx.p.one({ x: p[0], y: p[1], z: p[2], s: .30, s1: .16, c: IRON, a: .95, life: .15, t: T.orb, add: 0, lit: 1 }); } G.fx.b.add({ type: B.chain, a: [x, 1.4 * f.scale, z], b: ball(a), w: .11, c: [.085, .088, .105], k: 1.5, add: 0, life: .07 }); a0 = a; });
            G.stage.quake(.35, f.x, f.z); G.after(.08, () => live(f) && G.circle(f, f.x, f.z, R, (u) => { G.hurt(u, H(1.2, { knock: 9 }), u.x - f.x, u.z - f.z); G.sound('slam', u.x, u.z, .7, 1.3); }));
            for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; dust(G, f.x + Math.sin(a) * R * .9, f.z + Math.cos(a) * R * .9, 2); } G.after(.34, () => { if (live(f)) spin(y0 + Math.PI, y0 + TAU, 0, .52); });
          });
        },
      },
      /** Down a lane as long as he is: the saw goes in, and comes out again, and what it leaves runs. */
      barramputate: {
        warn(f, S, lead, t) { f.aim = false; f.yaw = at(f, t); line(f, S.l * f.scale, S.w, lead); },
        go(f, S, H) {
          const G = f.G, y = f.yaw, s = Math.sin(y), c = Math.cos(y), l = S.l * f.scale, x0 = f.x, z0 = f.z, cut = (k, knock, slow) => { let n = 0; G.line(f, x0 + s * .3, z0 + c * .3, x0 + s * l, z0 + c * l, S.w + .1, (u) => { n = 1; G.hurt(u, H(k, { knock, m: { bleed: true } }), s, c); if (slow) G.afflict(u, 'slow', 50, 2.8); spill(G, u, s, c, slow ? 1 : -1); }); return n; };
          const teeth = (from, to) => { G.fx.b.add({ type: B.thread, a: [x0 + s * from, 1.02, z0 + c * from], b: [x0 + s * to, .94, z0 + c * to], w: .13, c: [.62, .66, .74], add: .35, life: .15 }); for (let i = 0; i < 9; i++) { const q = from + (to - from) * i / 8; G.fx.p.one({ x: x0 + s * q, y: .95, z: z0 + c * q, vx: rnd(-.6, .6), vy: rnd(.4, 1.6), vz: rnd(-.6, .6), s: .05, c: BLOOD, a: .95, life: .5, t: T.drop, add: 0, lit: 1, g: 9, land: 1 }); } };
          G.sound('whoosh', x0, z0, .7, 1.1); G.during(.15, (dt) => { if (live(f)) G.nav.move(f, s * 1.7 / .15 * dt, c * 1.7 / .15 * dt); }); teeth(1.2, l); if (cut(1.1, 1, true)) G.sound('brk_bone', x0 + s * l, z0 + c * l, .5, .8); dust(G, x0 + s * 1.9, z0 + c * 1.9, 5);
          G.after(.27, () => { if (!live(f)) return; teeth(l * .95, 1.6); G.sound('whoosh', f.x, f.z, .5, 1.5); if (cut(.6, 0, false)) G.sound('brk_flesh', f.x + s * 1.6, f.z + c * 1.6, .6, .9); G.during(.2, (dt) => { if (live(f)) G.nav.move(f, -s * .5 / .2 * dt, -c * .5 / .2 * dt); }); });
        },
      },
      /** He looks for whoever has most missing, goes there on those legs, kneels down and sews: four stitches, unless somebody hurts him badly enough, or knocks one of them over, or throws them apart. A patient who is in the middle of a blow finishes it first; then he keeps still. */
      barrsew: {
        warn(f, S) {
          const G = f.G, R = f.body.rig, i = f.F.do.indexOf(f.act), p = G.foes.filter((u) => u !== f && !u.dead && !u.asleep && !u.F.boss && !u.sewn && u.hp < u.hpMax * .75 && u.dist(f) < S.r).sort((a, b) => a.hp / a.hpMax - b.hp / b.hpMax)[0];
          if (!p) { R.stop(.02); f.busy = 0; f.act = null; f.struck = true; if (i >= 0) f.cds[i] = rnd(1.1, 1.7); return; }
          p.sewn = f; f.aim = false; f.busy = 6; const hp0 = f.hp; const A = f.act; let st = 0, t0 = 0, n = 0, m = null; const end = (d) => { st = 9; p.sewn = null; f.busy = Math.min(f.busy, d); if (m) m.life = Math.min(m.life, .01); };
          G.during(6, (dt, w) => {
            if (st === 9) return; if (f.act !== A) return end(9); if (!live(f) || p.dead || f.hp < hp0 - f.hpMax * S.nerve || (st === 1 && p.dist(f) > p.r + f.r + 1.9)) { if (st === 1 && !p.dead) { const h = f.body.at('handL', G.va); G.vfx.p.burst(h.x, h.y, h.z, { n: 6, v: [1, 3], r: .1, s: [.03, .06], c: THREAD, life: .6, t: T.splinter, add: 0, lit: 1, g: 7, land: 3 }); G.sound('brk_cloth', f.x, f.z, .6, 1.3); } if (!f.dead) R.stop(.2); return end(.3); }
            const dx = p.x - f.x, dz = p.z - f.z, d = Math.hypot(dx, dz) || 1, y = Math.atan2(dx, dz); f.yaw += Math.atan2(Math.sin(y - f.yaw), Math.cos(y - f.yaw)) * Math.min(1, dt * 11);
            if (st === 0) { if (d > p.r + f.r + .42 && w < 1.7) { const v = 4.4; f.vx = dx / d * v; f.vz = dz / d * v; G.nav.move(f, f.vx * dt, f.vz * dt); return; } if (d > p.r + f.r + 1.6) { R.stop(.2); return end(.2); } f.vx = f.vz = 0; if (p.busy > .12 && w < 3.2) return; st = 1; t0 = w; R.play('sew', { fade: .12 }); f.busy = 2.5; m = G.fx.m.add({ type: M.ring, x: p.x, z: p.z, r: p.r + .55, c: [.36, .85, .30], a: .7, life: 2.3 }); return; }
            const q = w - t0; p.busy = Math.max(p.busy, .10); p.vx = p.vz = 0; if (m) { m.x = p.x; m.z = p.z; }
            if (n < 4 && q > .60 + n * .42) { n++; G.mend(p, p.hpMax * S.k); const h = f.body.at('handL', G.va), a = [h.x, h.y, h.z]; G.fx.b.add({ type: B.thread, a, b: [p.x - dx / d * p.r * .5, 1.15, p.z - dz / d * p.r * .5], w: .05, c: THREAD, k: 1, add: .1, life: .34 }); G.vfx.p.burst(p.x - dx / d * p.r * .6, 1.15, p.z - dz / d * p.r * .6, { n: 5, v: [.5, 1.6], r: .1, s: [.03, .07], c: BLOOD, life: .5, t: T.drop, add: 0, lit: 1, g: 9, land: 1 }); G.sound('brk_cloth', p.x, p.z, .28, 1.9); if (n === 4) G.vfx.heal(p); }
            if (q > 2.45) end(.1);
          });
        },
        go() {},
      },
    };
  },
  voices: ({ D, R }) => ({
    // two throats on one breath: the one that sees grunts, the one that does not shouts orders
    barrpair: (A, c, o, t, w, s) => { const d = D[w]; A.throat(o, t, d * .8, 74 / s, (w === 'die' ? 34 : w === 'attack' ? 96 : 60) / s, [[290, 380, 5], [760, 640, 6], [1900, 1700, 7]], { v: .56, rough: .55, breath: .5, at: .05 }); if (w !== 'wake' || Math.random() < .5) A.throat(o, t + (w === 'attack' ? .10 : .22), d * .6, 168 / s, (w === 'die' ? 70 : w === 'attack' ? 236 : 150) / s, [[640, 820, 6], [1250, 1100, 6], [2700, 2500, 7]], { v: .36, rough: .42, breath: .6, at: .02 }); A.tone(o, t + .04, .18, 410 / s, 380 / s, 'triangle', .10, .003); },
    // he counts under his breath, through the nose; and between the numbers the saw, to and fro, on something that is not wood
    barrsaw: (A, c, o, t, w, s) => { const d = D[w], n = w === 'die' ? 3 : w === 'attack' ? 2 : 3; for (let i = 0; i < n; i++) A.throat(o, t + i * d / (n + .5), d / (n + 1), (228 - i * 16) / s, (w === 'die' ? 96 : w === 'attack' ? 286 : 190) / s, [[300, 280, 9], [1020, 1180, 12], [2250, 2400, 12]], { v: .26, rough: .22, breath: .8, at: .04 }); for (let i = 0, m = w === 'attack' ? 4 : 5; i < m; i++) A.hiss(o, t + .06 + i * .13, .11, i % 2 ? 2100 : 1250, i % 2 ? 1150 : 2300, 5, 'bandpass', w === 'die' ? .3 / (1 + i) : .42, .03); },
  }),
};
