// The rank and file of the Abandoned Barracks: who they are, how they go, what they do to you, what they sound like. In the words of data/vale.js and anim/own_foes.js.
import { T, M, B } from '../../render/fx.js';
import { clamp, sstep } from '../../core/math.js';
import { after, toes, drill, ax, whole, roll} from './lying.js';
import { clip, ramp, off, end, aim, limb } from '../../anim/ground.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), RIME = [[.62, .70, .80], [.78, .84, .92], [.46, .54, .64]], SMOKE = [[.34, .35, .38], [.26, .27, .30], [.44, .45, .48]], COLD = [.62, .82, 1.25];
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o }), G = (walk, runAt, o = {}) => ({ walk, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o });
const deed = (dur, ev, keys, o = {}) => ({ dur, ev, keys, own: true, ...o });
/** The boot he kicks with: it hangs from a drawn-up knee, and it is the sole that arrives. */
const sole = (r) => { const L = r.layers.at(-1); if (L?.name === 'atk2' && L.t < .72) toes(r, 'R', L.w * (-26 * sstep(.04, .18, L.t) * (1 - sstep(.31, .37, L.t)) + 82 * sstep(.33, .41, L.t) * (1 - sstep(.54, .69, L.t)))); };
/** The string goes with the hand that draws it, and is back before one has seen it go. The arrow is gone with it, until the hand has been between his ribs again. */
const k_ = (r) => r.rw[r.id.neck * 3 + 1] / 1.56;          // he holds it by the middle until it is laid on: then the nock is between his fingers
/** The bow goes to where the arrow is to fly: straight ahead of the hand that draws, and not out to the left of it. */
const bowArm = (r) => { const D = clip(r, /^pluck$/); if (!D) return; const w = ramp([[.54, 0], [.68, 1], [.98, 1], [1.16, 0]], D[0]) * D[1], d = r.id, k = r.sz; limb(r, [d.armL, d.foreL, d.handL], [-.21 * k, 1.34 * k, .84 * k], [.5, -.5, -.4], w); aim(r, d.handL, [0, .04, .999], [.06, .985, .12], w); roll(r, d.handL, d.foreL, [.06, .985, .12], w); };
const string = (r) => { const i = r.id.hngstr, h = r.id.handR, l = r.id.handL; if (i === undefined || h === undefined) return; const D = clip(r, /^pluck$/), w = D ? ramp([[.58, 0], [.66, 1], [.915, 1], [.94, 0]], D[0]) * D[1] : 0, b = r.o.bones[i], R = [0, 1, 2].map((c) => r.rp[i * 3 + c]), L = Math.hypot(...off(r, h)) || 1, g = ax(r, h, off(r, h).map((v) => v / L * .07 * r.sz)), X = [0, 1, 2].map((c) => r.wp[h * 3 + c] + g[c] - r.wp[l * 3 + c]), E = [0, 1, 2].map((c) => { const e = ax(r, l, [+(c === 0), +(c === 1), +(c === 2)]); return e[0] * X[0] + e[1] * X[1] + e[2] * X[2]; }); b.position.set(...R.map((v, c) => v * (1 - w) + E[c] * w)); const q = r.id.hngarrow; if (q !== undefined) { const back = (1 - (D ? ramp([[.52, 0], [.64, 1], [1.0, 1], [1.05, 0]], D[0]) * D[1] : 0)) * -.33 * k_(r); const e = off(r, h), m = -back / .33 * .045 / (Math.hypot(...e) || 1); r.o.bones[q].position.set(r.rp[q * 3] + e[0] * m, r.rp[q * 3 + 1] + .04 * back + e[1] * m, r.rp[q * 3 + 2] + back + e[2] * m); } if (q !== undefined) r.sc[q] = D && D[0] > .915 && D[1] > .5 ? Math.max(.001, ramp([[1.22, 0], [1.34, 1]], D[0])) : 1; };
/** The bones meet the skin. Where the drum is hangs on his backbone, so that is where the heads are sent: on to it at every beat, a hand before it in between, and a finger before it while he waits. */
const drumming = (r) => {
  const d = r.id, L = r.layers.at(-1), n = L && L.out === null ? L.name : '', q = L ? L.w * (L.out !== null ? clamp(L.out / (L.ow ?? L.out ?? 1)) : 1) : 0, t = L?.t ?? 0, k = r.rw[d.neck * 3 + 1] / 1.56, N = Math.hypot(.34, 1), A = [0, .34 / N, 1 / N], beat = Math.floor((t - .54) / .092);
  const up = (s) => { if (n === 'boom') return ramp([[.80, .10], [.86, 0], [.90, 0], [.97, .12]], t); if (n === 'roll') return t > 1.5 ? ramp([[1.56, .12], [1.62, 0], [1.68, 0], [1.76, .12]], t) : (beat % 2 ? 'R' : 'L') === s ? .11 * Math.abs(Math.sin(clamp((t - .54) / .092 - beat) * Math.PI)) * .3 : .11 * Math.sin(clamp((t - .54) / .092 - beat) * Math.PI); return .05 + r.moveW * .07 * (1 - Math.cos((r.ph + (s === 'L' ? .5 : 0)) * Math.PI * 2)) / 2; };
  const w = n === 'boom' ? ramp([[.74, 0], [.84, 1], [.95, 1], [1.06, 0]], t) : n === 'roll' ? ramp([[.44, 0], [.53, 1], [1.44, 1], [1.49, 0], [1.54, 0], [1.60, 1], [1.72, 1], [1.84, 0]], t) : .9 * (1 - q); if (!(w > .01)) return;
  const S = d.spine * 3, at = (v) => { const o = ax(r, d.spine, v); return o.map((x, c) => x + r.wp[S + c]); };
  for (const [s, g] of [['R', -1], ['L', 1]]) { const h = d['hand' + s], f = d['fore' + s], u = ax(r, d.spine, [-g * .84, -.12, -.40]), l = up(s) * k, T = at([g * .075 * k + A[0] * l, .015 * k + A[1] * (.158 * k + l) - .02 * k, .165 * k + A[2] * (.158 * k + l)]), W = [0, .04, .999]; for (let i = 0; i < 2; i++) { aim(r, h, W, u, w); roll(r, h, f, u, w); const e = off(r, h), m = Math.hypot(...e), p = ax(r, h, e.map((v) => v / m * .066 * k)); limb(r, [d['arm' + s], f, h], T.map((v, c) => v - u[c] * .345 * k - p[c]), [g * .8, -.5, -.4], w); } aim(r, h, W, u, w); roll(r, h, f, u, w); }
};
export const RANK = {
  foes: {
    rank_and_file: foe('Rank and File', 48, 10, .42, 2.5, 13, 'barrfile', { runs: 1 }, [strike('thrust', 1.4, 3.6, 3.4, 'barrthrust', { l: 3.9, w: .42 }), blow('atk', 2.0, 80, 1.7, { knock: 3 })]),
    quiver_deserter: foe('Quiver-Rib Deserter', 40, 9, .42, 2.7, 16, 'barrreed', { keeps: 6.2, blood: 1.2 }, [strike('pluck', 2.6, 11, 3.6, 'barrpluck', { l: 11.5, w: .34, v: 19 }), blow('atk', 1.9, 80, 1.6, { bleed: true })]),
    pike_mutineer: foe('Pike-Tendon Mutineer', 72, 11, .46, 2.3, 21, 'barrnoose', {}, [strike('skewer', 2.2, 5.2, 5.2, 'barrskewer', { l: 5.4, w: .40, haul: 1.9, hold: 1.1 }), blow('atk', 2.9, 100, 2.0, { knock: 3 }), blow('atk2', 1.7, 70, 1.6)]),
    belly_drummer: foe('Belly Drummer', 88, 10, .62, 1.9, 26, 'barrskin', { keeps: 4.2, heavy: 1, blood: 1.5 }, [strike('roll', 0, 13, 9, 'barrroll', { r: 7.5, sec: 4.2, n: 3 }), strike('boom', 0, 2.7, 5, 'barrboom', { r: 3.1 }), blow('atk', 2.0, 100, 1.8, { knock: 3 })]),
  },
  who: {
    rank_and_file: [G(1.15, 2.2, { bob: 1.5, weave: 0, twist: .5 }), go('plain/idle', 'plain/walking', 'sword/run', { rest: .10, add: { chest: [-5, 0, 0], neck: [-3, 0, 0], head: [4, 0, 0] }, keep: { right: [.96, .97, .96], left: [.9, .82, .7] } }), { atk: 'shoulder+jab@.44' }],
    quiver_deserter: [G(1.25, 2.3, { limp: .16, twitch: .7, crouch: .04, sway: 1.1, loll: 6 }), go('bow/unarmed-idle1', 'plain/walkingb', 'dead/run', { rest: .8, limp: .07, over: { walk: 'dead/walk', w: .35 }, add: { spine: [-9, 0, 0], chest: [-13, 6, 3], neck: [3, 0, 5], head: [2, 0, 9] }, keep: { left: [.92, .86, .8], right: [.8, .7, .6] } }), { atk: 'ward+rake@.48' }],
    pike_mutineer: [G(1.15, 2.1, { sway: 1.8, bob: .7, loll: 14, weave: .02 }), go('axe/unarmed-idle', 'beast/walking', 'plain/running', { rest: .5, limp: .03, over: { walk: 'plain/walking', w: .55 }, add: { chest: [2, 0, -3], neck: [6, 0, -8], head: [6, 0, -14] }, keep: { right: [.97, .97, .97], left: [.3, 0, .1] } }), { atk: 'war2+scythe@.62', atk2: '~first+boot@.5' }],
    belly_drummer: [G(1.0, 9, { bob: 2.1, sway: 2.0, twist: .3 }), go('plain/idle3', 'axe/unarmed-walk-forward', 'plain/running', { rest: .4, over: { walk: 'beast/walking', w: .3 }, add: { spine: [-5, 0, 0], chest: [-6, 0, 0], neck: [5, 0, 0], head: [2, 0, 0] }, keep: { left: [.95, .95, .9], right: [.95, .95, .9] } }), { atk: 'unsheathe+smash@.56' }],
  },
  die: {},
  is: {
    rank_and_file: { w: 0, feel: 'iron', steel: 1, grip: { at: .44, stand: 0, walk: 0, run: 1 } },
    quiver_deserter: { runAt: 2.1, w: 0, feel: 'lithe', steel: 1 },
    pike_mutineer: { runAt: 1.8, w: 1, feel: 'lax', steel: 1, grip: { at: .2, stand: 0, walk: 0, run: 0 }, hangs: [{ bones: ['hngrp1', 'hngrp2'], wall: 'back', pad: .03, stiff: 60, grav: 14, drag: 16, tip: [0, -.24, .02], wind: .3 }] },
    belly_drummer: { w: 2, feel: 'fat' },
  },
  falls: { rank_and_file: 'B4 B,F3,S2 S', quiver_deserter: 'B3 B4,F3,S S3', pike_mutineer: 'B3 B4,F2 F,S3', belly_drummer: 'B4,B3,S' },
  aim: {},
  own: {
    // at the shoulder while he stands and marches, at the hip with both hands when he charges: nothing in between, as it was drilled into him
    rank_and_file: {
      // the spear, in the room: levelled at the foe before the foot goes out, at him still while it stands in him, and home again past the shoulder; the butt from below and behind, past the ear and not before the face
      pose: (r) => drill(r, {
        thrust: [[0, 0, [-.34, 1.10, .10], [-.10, .95, .30]], [.14, 1, [-.28, 1.03, -.26], [.10, .10, .99]], [.38, 1, [-.26, 1.00, -.42], [.10, .06, .99]], [.50, 1, [-.16, 1.03, .46], [.05, .01, 1]], [.80, 1, [-.16, 1.04, .46], [.05, -.03, 1]], [.98, 1, [-.28, 1.08, .06], [-.02, .42, .90]], [1.20, 0, [-.34, 1.10, .10], [-.10, .95, .30]]],
        atk: [[0, 0, [-.34, 1.10, .10], [-.10, .95, .30]], [.20, 1, [-.34, 1.02, -.16], [.16, .74, .62]], [.36, 1, [-.34, 1.00, -.24], [.20, .62, .74]], [.41, 1, [-.26, 1.06, .18], [-.12, .98, .12]], [.48, 1, [-.29, 1.10, .58], [-.30, .36, -.88]], [.62, 1, [-.28, 1.12, .62], [-.30, .33, -.89]], [.82, 1, [-.28, 1.08, .18], [.02, .94, .20]], [1.0, 0, [-.34, 1.10, .10], [-.10, .95, .30]]],
      }),
      grasp: { L: [74, 82] }, round: .085, stance: { kL: [-.06, 0, -.03], kR: [-.06, 0, .03], aR: [.24, -.95, .18], fR: [.06, -.10, .99], hR: [.05, .985, .16], aL: [.13, -.99, .02], fL: [.04, -.98, .18] }, runPose: { aR: [.40, -.88, -.26], fR: [.10, -.12, .98], hR: [-.10, .10, .99] },
      hurts: ['stiff', { s: 1, k: 2.3, w: 2.2, a: { f: { aL: [.86, -.20, -.46], fL: [.70, .30, .64] }, b: { aL: [.80, -.10, .60] }, l: { aL: [.90, .10, .20] } } }], rise: ['heave', { s: -1, dur: 1.7 }], beat: [['chest', [0, 0, 1.5], 1], ['root', [0, .012, 0], 2]],
      clips: {
        // the butt: the point goes back over his own shoulder, and the iron-shod end comes round from below, with the hip behind it
        atk: deed(1.06, [[.37, 'whoosh'], [.48, 'hit']], [
          [.21, { root: [.02, -.06, -.07], hips: [0, -20, 0], chest: [-2, -26, 0], eyes: [0, 0, 0], aR: [.52, -.72, -.46], fR: [.12, .06, .99], hR: [.12, .90, .42], aL: [.20, -.66, .72], fL: [-.30, .06, .95], kL: [.04, 0, .10], kR: [.06, 0, -.10] }, 'o'],
          [.36, { root: [.02, -.10, -.13], hips: [2, -26, 0], chest: [0, -32, 0], aR: [.60, -.60, -.52], fR: [.16, -.06, .98], hR: [.10, .82, .56], aL: [.26, -.74, .62], fL: [-.76, .22, .61], kL: [.05, 0, .14], kR: [.07, 0, -.16] }],
          [.48, { root: [-.02, -.13, .24], hips: [6, 20, 0], chest: [12, 36, 0], eyes: [-4, 0, 4], aR: [.12, -.16, .98], fR: [-.36, .52, .78], hR: [-.10, .52, -.85], aL: [.62, -.70, .34], fL: [-.20, .10, .97], kL: [.05, 0, .42], kR: [.05, 0, -.18] }, 'i'],
          [.60, { root: [-.03, -.13, .26], hips: [6, 27, 0], chest: [12, 46, 0], eyes: [-4, 0, 7], aR: [-.10, .02, .99], fR: [-.55, .60, .58], hR: [-.20, .36, -.91], aL: [.70, -.64, .32], fL: [-.05, .10, .99], kL: [.05, 0, .42], kR: [.05, 0, -.18] }, 'o'],
          [.84, { root: [0, -.05, .05], hips: [0, 4, 0], chest: [0, 6, 0], eyes: [0, 0, 0], aR: [.28, -.90, .20], fR: [.06, .06, .99], hR: [.03, .96, .24], aL: [.18, -.94, .20], fL: [.02, -.70, .70], kL: [.03, .06, .08] }]], { home: .84, second: [[0, 0, .30], [.12, 1, .30], [.22, 1, .30], [.44, 0, .30]] }),
        // on guard: the left foot goes out, the weight sinks on to the right leg and goes on sinking; then the whole man is one length of iron; he stands like that, frozen; and the foot is stamped back beside the other
        thrust: deed(1.42, [[.40, 'whoosh'], [.50, 'hit']], [
          [.14, { root: [0, -.05, -.08], hips: [2, -16, 0], chest: [2, -20, 0], eyes: [0, 0, 0], aR: [.42, -.80, -.42], fR: [.10, -.22, .97], hR: [-.06, .05, .99], aL: [.22, -.62, .75], fL: [-.30, .10, .95], kL: [.03, .10, .14], kR: [.05, 0, -.04] }, 'o'],
          [.38, { root: [0, -.15, -.20], hips: [5, -26, 0], chest: [6, -34, 0], eyes: [-2, 0, 0], aR: [.46, -.66, -.60], fR: [.10, -.30, .95], hR: [-.05, .04, .99], aL: [.18, -.52, .84], fL: [-.34, .06, .94], kL: [.04, 0, .20], kR: [.06, 0, -.12] }, 's'],
          [.50, { root: [0, -.20, .42], hips: [10, 4, 0], chest: [15, 4, 0], eyes: [-6, 0, 0], aR: [.10, -.90, .12], fR: [-.35, .34, .87], hR: [-.02, .02, .99], aL: [-.44, -.36, .82], fL: [-.56, -.24, .79], kL: [.05, 0, .62], kR: [.05, 0, -.22] }, 'i'],
          [.80, { root: [0, -.21, .43], hips: [10, 5, 0], chest: [16, 5, 0], eyes: [-6, 0, 3], aR: [.10, -.90, .12], fR: [-.35, .34, .87], hR: [-.02, .01, .99], aL: [-.44, -.36, .82], fL: [-.56, -.24, .79], kL: [.05, 0, .62], kR: [.05, 0, -.22] }, 'l'],
          [.96, { root: [0, -.08, .10], hips: [3, 0, 0], chest: [4, 0, 0], eyes: [0, 0, 0], aR: [.34, -.86, .02], fR: [.10, .20, .97], hR: [0, .60, .80], aL: [.20, -.90, .30], fL: [-.10, -.40, .90], kL: [.02, .16, .10], kR: [.04, 0, -.05] }],
          [1.08, { root: [0, -.045, .02], hips: [0, 0, 0], chest: [-4, 0, 0], kL: [.02, 0, 0], kR: [.02, 0, 0] }, 'i']], { home: 1.14, second: [[0, 0, .52], [.12, 1, .52], [.38, 1, .52], [.50, 1, .38], [.80, 1, .38], [.98, 0, .46]], live: [['chest', [.6, 0, .8], 13, .52, .78]] }),
      },
    },
    // he goes as somebody goes who has been shot at from behind: low, never straight on, the bow before him; and what he shoots he has to take out of himself first
    quiver_deserter: {
      // the arrow: from the jaw to the hand on the bow for as long as he draws; and point first into whoever is too near for it
      pose: (r) => { r.aimFirst ||= bowArm; drill(r, {
        pluck: [[0, 0, [-.45, 1.25, .33], 'bow'], [.52, 0, [-.45, 1.25, .33], 'bow'], [.62, 1, [-.24, 1.28, .46], 'bow'], [.74, 1, [-.31, 1.27, .32], 'bow'], [.88, 1, [-.34, 1.28, .22], 'bow'], [.94, 1, [-.34, 1.28, .21], 'bow'], [1.06, 0, [-.50, 1.25, -.02], 'bow']],
        atk: [[0, 0, [-.30, 1.1, .5], [.1, .1, .99]], [.16, 1, [-.46, 1.54, .26], [.14, -.12, .98]], [.33, 1, [-.48, 1.60, .12], [.14, .02, .99]], [.43, 1, [-.10, 1.12, .96], [.10, -.60, .79]], [.54, 1, [-.04, .84, 1.00], [.10, -.78, .62]], [.74, 0, [-.34, 1.0, .40], [.1, -.3, .95]]],
      }, { pluck: [-.55, .05, -.84] }, string, { left: [0, .04, .999] }); },
      round: .075, weapon: { R: [0, .04, .999], L: [0, .04, .999] },
      stance: { aL: [.40, -.80, .44], fL: [.06, -.30, .95], hL: [.12, .90, .42], aR: [.34, -.90, .22], fR: [-.06, -.46, .88], hR: [-.20, -.30, .93] },
      hurts: ['whip', { s: -1, k: 1.75, w: 1.65, a: { f: { aL: [.90, -.34, -.16], fL: [.62, .20, .72], aR: [.34, -.66, .66], fR: [-.76, .18, .58] }, b: { aL: [.70, -.20, .66], fL: [.30, .30, .90] }, l: { aL: [.90, -.20, .30], fL: [.46, .34, .80] } } }], rise: ['claw', { s: -1, dur: 1.55 }], beat: [['chest', [0, 7, 3], 1, .06], ['head', [0, -9, 4], 1, .14], ['neck', [3, 0, 0], 2, .1]], sway: [['chest', [2.4, 3, 1.5], .42], ['head', [2, 7, 3], .31, .8]],
      clips: {
        // the hand goes in between the ribs; it does not come out easily, and his head goes back with it; then he is an archer, for as long as it takes; and what is left of him sags round the hole
        pluck: deed(1.62, [[.36, 'whoosh'], [.92, 'cast']], [
          [.18, { root: [0, -.09, -.05], hips: [6, -6, 0], chest: [18, -8, 0], eyes: [30, 0, 8], aR: [.46, -.72, .52], fR: [-.72, .30, .62], hR: [-.30, -.88, .36], aL: [.52, -.80, .30], fL: [.20, -.52, .82], hL: [.30, .74, .60], kL: [.05, 0, .10], kR: [.05, 0, -.06] }, 'o'],
          [.32, { root: [0, -.12, -.03], chest: [24, -10, -4], eyes: [34, 0, 12], aR: [.50, -.76, .42], fR: [-.76, .22, .60] }],
          [.46, { root: [0, -.02, -.12], hips: [-6, -10, 0], chest: [-16, -18, 5], eyes: [-16, 0, -12], aR: [.78, .10, .62], fR: [.10, .90, .42], hR: [-.10, .55, .83], aL: [.40, -.55, .72], fL: [.0, -.20, .98], hL: [.14, .95, .26], kL: [.06, 0, .20], kR: [.06, 0, -.12] }, 'i'],
          [.68, { root: [0, -.10, -.12], hips: [2, -34, 0], chest: [4, -40, 0], eyes: [-2, 0, 10], aL: [.20, .02, .98], fL: [.04, .02, .99], hL: [.02, .985, -.12], aR: [.72, .04, .30], fR: [-.70, .10, .70], hR: [-.26, .02, .96], kL: [.06, 0, .26], kR: [.08, 0, -.22] }],
          [.90, { root: [0, -.14, -.15], hips: [3, -40, 0], chest: [2, -50, -3], eyes: [-3, 0, 14], aL: [.18, .06, .98], fL: [.02, .04, .99], hL: [.02, .985, -.14], aR: [.80, .12, -.36], fR: [-.86, .02, .52], hR: [-.20, .03, .97] }, 's'],
          [.99, { root: [0, -.12, -.10], hips: [3, -34, 0], chest: [6, -46, 4], eyes: [-3, 0, 4], aL: [.22, -.02, .97], fL: [.06, -.08, .99], hL: [.05, .93, .34], aR: [.88, .18, -.44], fR: [.42, .30, -.10], hR: [.55, .40, .50] }, 'i'],
          [1.20, { root: [0, -.09, 0], hips: [6, -10, 0], chest: [22, -14, 0], eyes: [18, 0, -8], aL: [.36, -.62, .68], fL: [.05, -.40, .91], hL: [.10, .80, .58], aR: [.40, -.80, .30], fR: [-.50, .10, .80], hR: [-.4, -.3, .8], kL: [.05, 0, .14], kR: [.06, 0, -.10] }]], { home: 1.28, live: [['aL', [0, .012, 0], 11, .66, .92, 1.6], ['chest', [0, 0, 1.1], 9, .66, .92, 1.6]] }),
        // too near for the bow: what he has in the other hand is still an arrow. Up beside the ear, and down with all there is behind it, which is not much; it has to be pulled out again
        atk: deed(1.16, [[.34, 'whoosh'], [.44, 'hit']], [
          [.16, { root: [0, -.02, -.08], hips: [-3, -12, 0], chest: [-6, -18, 4], eyes: [-6, 0, 10], aR: [.72, .28, .22], fR: [-.14, .96, .10], hR: [-.10, .10, .99], aL: [.46, -.62, .62], fL: [.10, .10, .98], hL: [.10, .96, .20], kL: [.05, 0, .16], kR: [.06, 0, -.08] }, 'o'],
          [.32, { root: [0, .0, -.12], hips: [-5, -18, 0], chest: [-10, -26, 6], eyes: [-8, 0, 14], aR: [.70, .46, .04], fR: [-.10, .94, -.24], hR: [-.10, .30, .95], kL: [.05, .10, .24], kR: [.06, 0, -.12] }, 's'],
          [.44, { root: [0, -.15, .26], hips: [10, 12, 0], chest: [20, 20, -4], eyes: [-8, 0, -6], aR: [.10, -.16, .98], fR: [-.20, -.30, .93], hR: [-.10, -.62, .78], aL: [.66, -.66, -.20], fL: [.20, -.30, .90], hL: [.20, .92, .30], kL: [.05, 0, .46], kR: [.06, 0, -.24] }, 'i'],
          [.60, { root: [0, -.17, .27], hips: [11, 10, 0], chest: [23, 16, -5], eyes: [-6, 0, 6], aR: [.12, -.24, .96], fR: [-.20, -.36, .91], hR: [-.10, -.66, .74], kL: [.05, 0, .46], kR: [.06, 0, -.24] }, 'l'],
          [.80, { root: [0, -.07, .02], hips: [2, -8, 0], chest: [4, -14, 4], eyes: [0, 0, 12], aR: [.52, -.52, -.10], fR: [-.10, .30, .94], hR: [-.10, .0, .99], kL: [.05, 0, .14], kR: [.06, 0, -.08] }, 'o']], { home: .86, live: [['aR', [.02, 0, .02], 12, .46, .62]] }),
      },
    },
    // the pike is the longer half of his forearm: carried upright because there is no other way through a door. His neck was made longer than it was, and what is on the end of it follows late
    pike_mutineer: {
      round: .085, weapon: { R: [.873, -.477, .10] },
      // the pike is not nailed to him, it runs in him: a little back while he draws the arm, a full metre out through the wrist when the arm has come to its end, and home again with whatever is on it
      pose: (r) => {
        drill(r, {
          skewer: [[0, 0, [-.25, -.96, .1], [-.2, .5, .8]], [.20, 1, [-.28, -.90, -.34], [-.02, -.12, .99]], [.60, 1, [-.30, -.70, -.65], [.04, -.06, .99]], [.68, 1, [-.30, -.84, .44], [.08, .0, .99]], [.76, 1, [-.24, -.44, .86], [.12, .03, .99]], [1.12, 1, [-.28, -.66, .70], [.10, .03, .99]], [1.38, 1, [-.36, -.74, -.57], [.06, -.02, .99]], [1.62, 0, [-.28, -.90, -.2], [-.2, .3, .9]]],
          atk: [[0, 0, 0, [0, .97, .2]], [.30, .2, 0, [.02, .97, -.20]], [.40, 1, 0, [.05, .92, .38]], [.48, 1, 0, [.13, .50, .86]], [.54, 1, 0, [.20, -.20, .96]], [.72, 1, 0, [.20, -.34, .92]], [1.0, 0, 0, [-.1, .10, .99]]],
        }, 'grown'); whole(r, { grown: true });
        after(r, sole); const i = r.id.fingR * 3, L = r.layers[r.layers.length - 1], w = L?.name === 'skewer' ? L.w * (L.out !== null ? clamp(L.out / (L.ow ?? L.out)) : 1) : 0, K = [[0, 0], [.24, -.10], [.60, -.26], [.67, -.26], [.75, 1], [1.16, .97], [1.46, .02], [1.98, 0]]; if (!(i >= 0)) return; const A = r.pike ||= { p: [r.rp[i], r.rp[i + 1], r.rp[i + 2]], at: 0 }; let d = 0; if (w > 0) { let k = 0; while (k < K.length - 1 && L.t >= K[k + 1][0]) k++; const a = K[k], b = K[k + 1]; d = (a[1] + (b ? (b[1] - a[1]) * sstep(a[0], b[0], L.t) : 0)) * w; } if (d === A.at) return; A.at = d;
        const far = 1.02 * r.tall / 2.06, v = [-.873, -.477, .10]; for (let c = 0; c < 3; c++) r.rp[i + c] = A.p[c] + v[c] * far * d;
      },
      stance: { aR: [.30, -.93, .22], fR: [.20, .90, .39], hR: [.18, .92, .35], aL: [.22, -.96, .10], fL: [.02, -.93, .36] },
      hurts: ['load', { s: -1, k: 1.7, w: 1.7, a: { f: { aL: [.88, -.10, -.46], fL: [.74, .30, .60] }, b: { aL: [.60, .20, .77], fL: [.20, .40, .89] }, l: { aL: [.92, -.24, .30], fL: [.62, .30, .72] } } }], rise: ['heave', { s: -1, dur: 1.8 }], beat: [['neck', [2, 0, 5], 1, .16], ['head', [3, 0, 9], 1, .24], ['chest', [0, 5, 0], 1, .06]], sway: [['neck', [1, 0, 3], .23], ['head', [2, 4, 6], .23, .9], ['chest', [1.4, 0, 1.6], .19]],
      clips: {
        // the arm is hauled back until the elbow is behind his back, and it goes on being hauled; then the arm goes out, and the pike goes further out than the arm; he feels that something is on it; and with the whole length of him he falls back and brings it home
        skewer: deed(1.98, [[.60, 'whoosh'], [.72, 'hit'], [1.16, 'whoosh']], [
          [.24, { root: [0, -.07, -.10], hips: [2, 18, 0], chest: [2, 24, 0], eyes: [4, 0, 14], aR: [.52, -.72, -.46], fR: [.12, .05, .99], hR: [.10, .04, .99], aL: [.40, -.30, .86], fL: [.10, .15, .98], hL: [.0, .1, .99], kL: [.05, 0, .20], kR: [.06, 0, -.14] }, 'o'],
          [.60, { root: [0, -.17, -.24], hips: [4, 12, 0], chest: [6, 16, 0], eyes: [6, 0, 22], aR: [.66, -.42, -.62], fR: [.02, -.14, .99], hR: [.01, -.08, .99], aL: [.34, -.14, .93], fL: [.04, .10, .99], kL: [.05, 0, .30], kR: [.07, 0, -.24] }, 's'],
          [.72, { root: [0, -.20, .36], hips: [12, -16, 0], chest: [18, -26, 0], eyes: [-4, 0, -8], aR: [.52, -.20, .83], fR: [.02, -.06, .99], hR: [.01, -.05, .99], aL: [.68, -.68, .28], fL: [.42, -.42, .80], kL: [.06, 0, .58], kR: [.06, 0, -.30] }, 'i'],
          [.90, { root: [0, -.21, .40], hips: [13, -18, 0], chest: [20, -28, 2], eyes: [-6, 0, 16], aR: [.52, -.20, .83], fR: [.02, -.07, .99], hR: [.01, -.05, .99], kL: [.06, 0, .58], kR: [.06, 0, -.30] }, 'l'],
          [1.10, { root: [0, -.20, .16], hips: [-2, 2, 0], chest: [-6, 8, 0], eyes: [0, 0, 20], aR: [.34, -.40, .84], fR: [.10, .02, .99], hR: [.06, .02, .99], aL: [.24, -.20, .95], fL: [-.40, .05, .90], kL: [.06, 0, .46], kR: [.06, 0, -.24] }, 'l'],
          [1.38, { root: [0, -.24, -.30], hips: [-10, 24, 0], chest: [-18, 40, 0], eyes: [-6, 0, 26], aR: [.70, -.52, -.48], fR: [.14, .10, .98], hR: [.10, .10, .99], aL: [.40, -.50, .70], fL: [-.30, .20, .90], kL: [.06, .02, .26], kR: [.08, 0, -.42] }, 'o'],
          [1.62, { root: [0, -.08, -.10], hips: [0, 8, 0], chest: [6, 12, 0], eyes: [6, 0, -12], aR: [.36, -.86, .10], fR: [.18, .60, .78], hR: [.16, .64, .75], kL: [.05, 0, .10], kR: [.05, 0, -.10] }]], { home: 1.68, second: [[0, 0, .30], [.16, 0, .30], [.26, 1, .30], [.58, 1, .30], [.84, 0, .30], [.98, 0, .12], [1.10, 1, .12], [1.38, 1, .28], [1.56, 0, .28]], live: [['fR', [0, .016, 0], 10, .74, 1.14], ['head', [0, 0, 5], 7, .74, 1.0]] }),
        // near: he lets it fall. The whole pole, from as high as he goes, over the shoulder and down; the head arrives after everything else
        atk: deed(1.44, [[.42, 'whoosh'], [.54, 'hit']], [
          [.20, { root: [0, .0, -.06], hips: [-4, 10, 0], chest: [-8, 14, 0], eyes: [-6, 0, 10], aR: [.44, .60, .50], fR: [.12, .96, -.10], hR: [.12, .96, -.10], aL: [.40, .10, .90], fL: [-.30, .50, .80], kL: [.06, 0, .12], kR: [.06, 0, -.08] }, 'o'],
          [.42, { root: [0, .02, -.12], hips: [-8, 16, 0], chest: [-15, 20, 0], eyes: [-10, 0, 16], aR: [.34, .90, .14], fR: [.10, .84, -.52], hR: [.10, .84, -.52], aL: [.40, .34, .84], fL: [-.30, .60, .72], kL: [.06, .10, .24], kR: [.07, 0, -.14] }, 's'],
          [.49, { aR: [.18, .20, .96], fR: [.02, -.10, .99], hR: [.02, -.10, .99] }, 'i'],
          [.54, { root: [.10, -.20, .26], hips: [14, 2, 0], chest: [22, 10, 0], eyes: [-12, 0, -4], aR: [.16, .02, .98], fR: [.02, -.16, .98], hR: [.02, -.16, .98], aL: [.70, -.60, -.30], fL: [.30, -.70, .40], kL: [.07, 0, .48], kR: [.07, 0, -.26] }, 'i'],
          [.70, { root: [.10, -.23, .26], hips: [15, 4, 0], chest: [24, 12, 0], eyes: [14, 0, -14], aR: [.16, -.06, .98], fR: [.02, -.19, .98], hR: [.02, -.19, .98], kL: [.07, 0, .48], kR: [.07, 0, -.26] }, 'o'],
          [1.02, { root: [0, -.10, .04], hips: [2, 4, 0], chest: [4, 6, 0], eyes: [4, 0, 14], aR: [.40, -.62, .50], fR: [.14, .50, .85], hR: [.14, .50, .85], kL: [.05, 0, .14], kR: [.05, 0, -.08] }, 'o']], { home: 1.10 }),
        // nearer still: the one boot he has. The pike stays where it is, upright, because there is no other way to stand on one leg with it. The knee comes up to his belt with the heel under him; then the leg goes out straight and the sole is what you see of it; and he does not take it back, he falls into it, a long step nearer
        atk2: deed(1.26, [[.32, 'whoosh'], [.42, 'hit']], [
          [.16, { root: [.04, -.03, -.06], hips: [0, -8, 3], chest: [6, -10, -4], eyes: [4, 0, 12], aR: [.46, -.84, .20], fR: [.26, .90, .34], hR: [.24, .92, .30], aL: [.62, -.70, .36], fL: [.30, .10, .90], kR: [.04, .30, .02], kL: [.02, 0, .02] }, 'o'],
          [.31, { root: [.06, -.04, -.14], hips: [6, -14, 4], chest: [12, -18, -5], eyes: [0, 0, 14], aR: [.52, -.80, .10], fR: [.28, .92, .28], hR: [.26, .93, .24], aL: [.40, -.50, .77], fL: [-.20, .50, .84], kR: [.03, .56, .06], kL: [.02, 0, .0] }, 's'],
          [.42, { root: [.05, -.09, .13], hips: [-19, 10, 2], chest: [-12, 10, 0], eyes: [-14, 0, -6], aR: [.60, -.74, -.20], fR: [.30, .93, .20], hR: [.28, .94, .18], aL: [.86, -.30, -.30], fL: [.60, .10, .60], kR: [.0, .88, 1.14], kL: [.02, 0, -.04] }, 'i'],
          [.53, { root: [.05, -.09, .15], hips: [-20, 12, 2], chest: [-13, 12, 0], kR: [.0, .88, 1.16], kL: [.02, 0, -.04] }, 'l'],
          [.70, { root: [.0, -.19, .40], hips: [14, 6, -2], chest: [18, 4, 2], eyes: [-6, 0, 10], aR: [.44, -.86, .20], fR: [.22, .92, .32], hR: [.20, .93, .30], aL: [.60, -.70, -.30], fL: [.30, -.50, .60], kR: [.05, 0, .70], kL: [.05, .02, -.16] }, 'i'],
          [.92, { root: [.0, -.10, .22], hips: [4, 2, 0], chest: [6, 2, 0], eyes: [4, 0, -8], aR: [.36, -.90, .20], fR: [.20, .92, .34], hR: [.19, .93, .32], aL: [.36, -.90, .20], fL: [.10, -.70, .70], kR: [.05, 0, .42], kL: [.05, .03, .02] }, 'o']], { home: 1.0 }),
      },
    },
    // he cannot walk without beating time to it: a stick for the left foot, a stick for the right, and everything that hangs on him a little later
    belly_drummer: {
      round: .11, weapon: { R: [0, .04, .999], L: [0, .04, .999] }, pose: (r) => { end(r, () => drumming(r)); whole(r, { left: [0, .04, .999] }); },
      stance: { aR: [.52, -.84, .16], fR: [-.34, -.18, .92], hR: [-.46, -.34, .82], aL: [.52, -.84, .16], fL: [-.34, -.18, .92], hL: [-.46, -.34, .82] },
      hurts: ['heavy', { s: 1, k: 2.0, w: 1.75, a: { f: { arms: [.82, -.22, .30], fores: [.46, .34, .82] }, b: { arms: [.70, .20, .66], fores: [.20, .40, .88] }, l: { aL: [.92, -.12, .36], fL: [.56, .34, .75], aR: [.60, -.70, .30] } } }], rise: ['drag', { s: 1, dur: 2.0 }],
      beat: [['hR', [0, .55, 0], 1, 0], ['hL', [0, .55, 0], 1, .5], ['fR', [0, .30, 0], 1, .02], ['fL', [0, .30, 0], 1, .52], ['hips', [0, 0, 4], 1, 0], ['chest', [0, 0, -5], 1, .1], ['spine', [2.5, 0, 0], 2, .08], ['head', [0, 0, 4], 1, .2]], sway: [['hR', [0, .16, 0], 1.6], ['hL', [0, .16, 0], 1.6, 2.6], ['head', [2, 0, 3], .4]],
      clips: {
        // both sticks up, he fills himself; then as fast as it goes, left right left right, the chin on the breast, and the last one is both at once
        roll: deed(2.30, [[.52, 'hit'], [1.62, 'cast']], [
          [.26, { root: [0, -.05, -.05], hips: [-4, 0, 0], chest: [-12, 0, 0], eyes: [-8, 0, 0], arms: [.62, -.30, .62], fores: [-.10, .90, .42], hands: [-.10, .92, .30], kL: [.08, 0, .06], kR: [.08, 0, -.02] }, 'o'],
          [.44, { root: [0, -.08, -.08], chest: [-16, 0, 0], eyes: [-10, 0, 0], arms: [.66, -.24, .55], fores: [-.06, .95, .30], hands: [-.06, .80, -.10] }, 's'],
          ...Array.from({ length: 10 }, (_, i) => [+(.54 + i * .092).toFixed(3), { root: [0, -.10 - .008 * i, .02 + (i % 2) * .012], hips: [3, 0, i % 2 ? 2 : -2], chest: [11 + i * .6, i % 2 ? 5 : -5, i % 2 ? 3 : -3], eyes: [14, 0, i % 2 ? 5 : -5], [i % 2 ? 'aR' : 'aL']: [.56, -.78, .30], [i % 2 ? 'fR' : 'fL']: [-.44, -.10, .88], [i % 2 ? 'hR' : 'hL']: [-.42, -.50, .74], [i % 2 ? 'aL' : 'aR']: [.60, -.66, .40], [i % 2 ? 'fL' : 'fR']: [-.34, .34, .86], [i % 2 ? 'hL' : 'hR']: [-.30, .66, .62] }, 'l']),
          [1.50, { root: [0, -.06, -.10], hips: [-6, 0, 0], chest: [-14, 0, 0], eyes: [-12, 0, 0], arms: [.60, -.10, .72], fores: [.0, .96, .20], hands: [.0, .85, -.20] }, 'o'],
          [1.62, { root: [0, -.17, .06], hips: [8, 0, 0], chest: [20, 0, 0], eyes: [10, 0, 0], arms: [.50, -.80, .40], fores: [-.44, -.14, .88], hands: [-.40, -.54, .72] }, 'i'],
          [1.86, { root: [0, -.10, .0], hips: [2, 0, 0], chest: [6, 0, 0], eyes: [4, 0, 0], arms: [.60, -.66, .44], fores: [-.10, .10, .98], hands: [.0, .30, .94] }]], { home: 1.94 }),
        // he leans back as far as the drum lets him, sticks behind his ears; and lets the whole weight of it fall on them
        boom: deed(1.72, [[.74, 'whoosh'], [.86, 'hit']], [
          [.30, { root: [0, .01, -.10], hips: [-10, 0, 0], chest: [-18, 0, 0], eyes: [-6, 0, 0], arms: [.74, .30, .30], fores: [.10, .96, -.10], hands: [.05, .60, -.78], kL: [.10, 0, .12], kR: [.10, 0, -.04] }, 'o'],
          [.72, { root: [0, -.03, -.20], hips: [-15, 0, 0], chest: [-27, 0, 0], eyes: [-10, 0, 0], arms: [.74, .46, .16], fores: [.14, .92, -.34], hands: [.05, .30, -.94] }, 's'],
          [.86, { root: [0, -.20, .16], hips: [10, 0, 0], chest: [25, 0, 0], eyes: [8, 0, 0], arms: [.50, -.76, .44], fores: [-.46, -.20, .86], hands: [-.44, -.56, .70], kL: [.11, 0, .16], kR: [.11, 0, .02] }, 'i'],
          [1.02, { root: [0, -.14, .08], hips: [2, 0, 0], chest: [8, 0, 3], eyes: [2, 0, -6], arms: [.72, -.50, .48], fores: [.10, .20, .97], hands: [.20, .40, .90] }, 'o'],
          [1.24, { root: [0, -.10, .02], hips: [4, 0, 0], chest: [12, 0, -2], eyes: [8, 0, 4], arms: [.58, -.78, .26], fores: [-.24, -.10, .96] }]], { home: 1.36, live: [['spine', [2.6, 0, 1.6], 8, .87, 1.3, -.8]] }),
        // whoever stands too near gets the drum in the ribs and one thighbone after it, from the outside in
        atk: deed(1.34, [[.40, 'whoosh'], [.52, 'hit']], [
          [.22, { root: [0, -.06, -.12], hips: [-2, -18, -3], chest: [-2, -26, -5], eyes: [0, 0, -6], aR: [.88, .10, -.34], fR: [.50, .80, -.10], hR: [.60, .60, -.50], aL: [.40, -.40, .80], fL: [-.50, .20, .80], hL: [-.50, .50, .60], kL: [.09, 0, .10], kR: [.10, 0, -.08] }, 'o'],
          [.40, { root: [.02, -.10, -.18], hips: [-4, -26, -4], chest: [-5, -36, -7], eyes: [2, 0, -9], aR: [.84, .24, -.48], fR: [.64, .66, -.36], hR: [.56, .40, -.72], kL: [.09, .08, .16], kR: [.12, 0, -.12] }, 's'],
          [.52, { root: [-.02, -.15, .26], hips: [-8, 16, 3], chest: [2, 26, 5], eyes: [-2, 0, 6], aR: [.34, -.24, .90], fR: [-.40, -.06, .91], hR: [-.72, -.06, .68], aL: [.80, -.50, -.10], fL: [.30, .10, .90], hL: [.30, .50, .80], kL: [.10, 0, .40], kR: [.11, 0, -.14] }, 'i'],
          [.68, { root: [-.03, -.13, .22], hips: [-4, 24, 3], chest: [6, 38, 6], eyes: [2, 0, 8], aR: [.0, -.46, .88], fR: [-.86, -.10, .48], hR: [-.98, .0, .20], kL: [.10, 0, .40], kR: [.11, 0, -.14] }, 'o'],
          [.94, { root: [0, -.07, .04], hips: [0, 4, -3], chest: [2, 6, -3], eyes: [2, 0, 0], aR: [.52, -.80, .20], fR: [-.34, -.10, .92], hR: [-.46, -.20, .84], kL: [.08, 0, .10], kR: [.08, 0, -.04] }]], { home: 1.0, live: [['spine', [2.2, 0, 1.4], 8, .54, .9, -.8]] }),
      },
    },
  },
  beasts: {},
  deeds: ({ line, spot, dust, at, live }) => {
    const rime = (G, x, y, z, n, o = {}) => G.vfx.p.burst(x, y, z, { n, up: 1.4, v: [.6, 2.6], r: .25, s: [.03, .09], cs: RIME, life: [.5, 1.2], t: T.splinter, add: 0, lit: 1, d: 1.2, g: 7, land: 2, spin: 9, ...o });
    const gore = (G, x, y, z, n, s = 0, c = 0) => G.vfx.p.burst(x, y, z, { n, up: 1.2, v: [.8, 3.2], r: .10, s: [.05, .13], cs: [[.34, .02, .016], [.24, .014, .012], [.42, .04, .03]], life: [.4, .9], t: T.gob, add: 0, lit: 1, g: 10, land: 2, vx: s * 2, vz: c * 2 });
    /** A stick on a belly: skin, and what is under it. */
    const thud = (G, f, v, p) => G.sound('slam', f.x, f.z, v * .55, 1.9 * p);
    return {
      /** One length of iron along one straight line. What was frozen to it flies off its point. */
      barrthrust: { warn(f, S, lead, t) { f.aim = false; f.yaw = at(f, t); line(f, S.l, S.w, lead); }, go(f, S, H) { const G = f.G, s = Math.sin(f.yaw), c = Math.cos(f.yaw), l = S.l * f.scale; G.sound('whoosh', f.x, f.z, .7, 1.25); G.fx.b.add({ type: B.thread, a: [f.x + s * .7, 1.12, f.z + c * .7], b: [f.x + s * l, 1.02, f.z + c * l], w: .10, c: COLD, add: .5, life: .13 }); rime(G, f.x + s * (l - .5), 1.05, f.z + c * (l - .5), 7, { v: [1, 4] }); let hit = 0; G.line(f, f.x + s * .2, f.z + c * .2, f.x + s * l, f.z + c * l, S.w, (u) => { hit = 1; G.hurt(u, H(1.1, { knock: 2, m: { bleed: true } }), s, c); }); if (hit) G.sound('arrowhit', f.x + s * l, f.z + c * l, .8, .8); dust(G, f.x + s * .8, f.z + c * .8, 4); } },
      /** Out of his own side, and then straight at you. There is always one more in there. */
      barrpluck: { warn(f, S, lead) { f.aim = true; const G = f.G; G.after(lead * .40, () => { if (f.dead) return; const h = f.body.at('chest', G.va), s = Math.sin(f.yaw), c = Math.cos(f.yaw), x = h.x + s * .22, y = h.y, z = h.z + c * .22; gore(G, x, y, z, 11, s, c); G.sound('whoosh', f.x, f.z, .35, 1.7); G.sound('squelch', f.x, f.z, .7, 1.2); }); G.after(lead * .48, () => { if (f.dead) return; f.aim = false; line(f, S.l, S.w, lead * .52); }); }, go(f, S, H) { const G = f.G, s = Math.sin(f.yaw), c = Math.cos(f.yaw), h = f.body.at('handL', G.va), x = h.x, y = h.y, z = h.z; G.sound('bow', f.x, f.z, .8, .92); rime(G, x, y, z, 5); G.caster.shot({ c: f, k: { id: 'foe', kind: 'proj', fx: 'arrow', el: 'phys', m: {} }, H: H(1.1, { m: { bleed: true } }), x, y: Math.max(.95, Math.min(1.35, y)), z, a: f.yaw, v: S.v, r: .30, life: S.l / S.v }); let e = 0; const D = S.l / S.v; G.during(D * .55, (dt, w) => { if ((e += dt) < .018) return; e = 0; const d = w * S.v; G.fx.p.one({ x: x + s * d, y: 1.15, z: z + c * d, vx: rnd(-.4, .4), vy: rnd(-.2, .5), vz: rnd(-.4, .4), s: rnd(.03, .07), c: [.30, .02, .015], a: .95, life: .45, t: T.drop, add: 0, lit: 1, g: 7 }); }); } },
      /** The arm is out as far as an arm goes, and then the pike slides on through it. Whoever is on it comes back with it. */
      barrskewer: { warn(f, S, lead, t) { f.aim = false; f.yaw = at(f, t); line(f, S.l, S.w, lead); f.G.sound('gate', f.x, f.z, .25, 1.9); }, go(f, S, H) {
        const G = f.G, yaw = f.yaw, s = Math.sin(yaw), c = Math.cos(yaw), x0 = f.x, z0 = f.z, STAY = .44, OUT = .30; let got = null, last = 0; gore(G, x0 + s * 1.1, 1.3, z0 + c * 1.1, 8, s, c); G.sound('whoosh', x0, z0, .7, .8);
        G.line(f, x0 + s * .4, z0 + c * .4, x0 + s * S.l, z0 + c * S.l, S.w, (u) => { got ||= u; G.hurt(u, H(1.05, { m: { bleed: true } }), s, c); G.afflict(u, 'slow', 60, S.hold); gore(G, u.x, 1.1, u.z, 14, s, c); }); if (!got) return; G.sound('hit', got.x, got.z, .7, .8); G.stage.quake(.12, got.x, got.z);
        // from here on whoever was first in the way is hauled in, as far as he can be hauled and no nearer than the man's own arm
        const go = Math.min(S.haul, Math.hypot(got.x - x0, got.z - z0) - 1.15) / OUT; if (go > 0) G.after(STAY, () => { if (!live(f) || got.dead) return; dust(G, got.x, got.z, 6); G.during(OUT, (dt) => { if (!live(f) || got.dead) return; G.nav.move(got, -s * go * dt, -c * go * dt); if ((last += dt) > .04) { last = 0; G.fx.m.add({ type: M.blob, x: got.x + rnd(-.1, .1), z: got.z + rnd(-.1, .1), r: rnd(.16, .30), c: [.12, .008, .006], life: 7, add: 0 }); } }); }); } },
      /** A roll. Whoever hears it steps out: for as long as it lasts in their ears they come on half as fast again, and strike without waiting. */
      barrroll: { warn(f, S, lead) { const G = f.G; G.fx.m.add({ type: M.ring, x: f.x, z: f.z, r: S.r * .5, grow: 2, c: [.55, .72, 1.2], a: .30, life: lead + .9, fout: .3 }); }, go(f, S) {
        const G = f.G, N = 11; f.busy = Math.max(f.busy, 1.35);
        for (let i = 0; i < N; i++) G.after(i * .092, () => { if (!live(f)) return; const s = Math.sin(f.yaw), c = Math.cos(f.yaw); thud(G, f, .30 + i * .03, 1.5 + (i % 2) * .12); G.vfx.p.burst(f.x + s * .75, 1.05, f.z + c * .75, { n: 2, up: .7, v: [.4, 1.5], r: .14, s: [.03, .07], cs: i % 3 ? RIME : [[.30, .02, .016]], life: [.3, .7], t: T.splinter, add: 0, lit: 1, g: 8, land: 2, spin: 8 }); });
        G.after(1.10, () => { if (!live(f)) return; thud(G, f, 1, .8); G.stage.quake(.14, f.x, f.z); G.fx.m.add({ type: M.ring, x: f.x, z: f.z, r: .8, grow: S.r / .8, c: [.75, .95, 1.6], a: .8, life: .5 });
          for (const u of G.foes) { if (u.dead || u.asleep || u === f || u.F?.boss || (u.x - f.x) ** 2 + (u.z - f.z) ** 2 > S.r * S.r) continue; u.haste = Math.max(u.haste || 0, S.sec); if (u.cds) u.cds = u.cds.map((q) => Math.min(q, .4)); G.fx.m.add({ type: M.ring, x: u.x, z: u.z, r: .75, c: [.6, .8, 1.5], a: .7, life: .6, follow: u }); G.vfx.p.burst(u.x, 1.9 * u.scale, u.z, { n: 3, up: 1, v: [.3, 1], r: .2, s: [.04, .08], cs: RIME, life: [.4, .8], t: T.mote, add: .6, d: 1.5, g: -.6 }); } }); } },
      /** The whole of him on the skin of it, once. It goes through the boots and through the teeth, and it throws you off your feet. */
      barrboom: { warn(f, S, lead) { spot(f, f.x, f.z, S.r * f.scale, lead); f.G.voice(f, 'attack'); }, go(f, S, H) { const G = f.G, r = S.r * f.scale, x = f.x, z = f.z; thud(G, f, 1.2, .55); G.stage.quake(.34, x, z); for (const [q, t] of [[.35, .30], [.7, .42]]) G.fx.m.add({ type: M.ring, x, z, r: r * q * .4, grow: 2.55 / q, c: [.8, 1, 1.6], a: .75, life: t }); for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; rime(G, x + Math.cos(a) * r * .55, .12, z + Math.sin(a) * r * .55, 2, { up: 2.2 }); } dust(G, x, z, 14, 1.6); gore(G, x + Math.sin(f.yaw) * .8, 1.05, z + Math.cos(f.yaw) * .8, 9, Math.sin(f.yaw), Math.cos(f.yaw)); G.circle(f, x, z, r, (u) => G.hurt(u, H(1.25, { knock: 8 }), u.x - x, u.z - z)); } },
    };
  },
  voices: ({ D, R }) => ({
    // one word of command, frozen to the roof of the mouth: the jaw cannot open for it any more, so it comes through the teeth, and the teeth go on by themselves
    barrfile: (A, c, o, t, w, s) => { const n = w === 'attack' ? 1 : w === 'die' ? 1 : 2, d = w === 'die' ? D[w] * .8 : .17; for (let i = 0; i < n; i++) A.throat(o, t + i * .24, i ? .30 : d, (i ? 168 : 142) / s, (w === 'die' ? 58 : i ? 118 : 104) / s, [[330, 270, 8], [1380, 1240, 9], [2500, 2350, 10]], { v: .42, rough: .34, breath: .7, at: .012 }); const m = w === 'die' ? 11 : 6; for (let i = 0; i < m; i++) A.hiss(o, t + n * .22 + i * R(.034, .044) * (w === 'die' ? 1 + i * .14 : 1), .012, R(3100, 3900), 2300, 12, 'bandpass', .7, .001); A.hiss(o, t, .22, 5200, 2600, 1.6, 'bandpass', .22, .03); },
    // no breath of his gets as far as the mouth: it whistles out between the ribs, and the shafts in there knock against each other
    barrreed: (A, c, o, t, w, s) => { const d = D[w]; A.hiss(o, t, d * .85, w === 'attack' ? 1500 : 1150, w === 'die' ? 380 : 2300, 7, 'bandpass', .60, .10); A.tone(o, t + .04, d * .6, (w === 'die' ? 610 : 780) / s, (w === 'attack' ? 980 : 520) / s, 'sine', .10, .08); for (let i = 0, n = w === 'die' ? 9 : 5; i < n; i++) A.hiss(o, t + R(0, d * .7), .022, R(1500, 2300), 900, 16, 'bandpass', R(.6, 1.1), .001); A.throat(o, t + .10, d * .5, 176 / s, (w === 'die' ? 74 : 210) / s, [[520, 420, 7], [1300, 1500, 8], [2600, 2500, 9]], { v: .16, rough: .5, breath: 2.0, at: .06 }); },
    // a rope is still round it: nothing but a creak at first, and then a word that was begun in the spring of another year
    barrnoose: (A, c, o, t, w, s) => { const d = D[w]; for (let i = 0, n = w === 'die' ? 7 : 4; i < n; i++) A.tone(o, t + i * .055, .06, (240 + i * 22) / s, (205 + i * 24) / s, 'sawtooth', .07, .012); A.throat(o, t + .16, d * .8, (w === 'attack' ? 96 : 82) / s, (w === 'die' ? 41 : w === 'attack' ? 132 : 66) / s, [[690, 540, 11], [1080, 960, 12], [2350, 2250, 12]], { v: .36, rough: .75, breath: .9, at: .05 }); A.hiss(o, t + .2, d * .6, 1900, 900, 4, 'bandpass', .35, .09); },
    // his mouth has been sewn shut, so he hums; and under the humming something large and empty answers
    barrskin: (A, c, o, t, w, s) => { const d = D[w]; A.throat(o, t, d, (w === 'attack' ? 122 : 94) / s, (w === 'die' ? 48 : w === 'attack' ? 88 : 104) / s, [[250, 230, 5], [900, 820, 12], [2100, 2000, 14]], { v: .55, rough: .16, breath: .18, at: .09 }); for (let i = 0, n = w === 'die' ? 6 : 3; i < n; i++) A.tone(o, t + .08 + i * (w === 'die' ? .13 + i * .05 : .11), .24, (108 - i * 4) / s, 62 / s, 'sine', .55 / (1 + i * .25), .004); A.hiss(o, t + .05, d * .5, 640, 300, 3, 'bandpass', .30, .08); },
  }),
};
