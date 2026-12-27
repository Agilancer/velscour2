// The rank and file of the Abandoned Barracks: who they are, how they go, what they do to you, what they sound like. In the words of data/vale.js and anim/own_foes.js.
import { T, M, B } from '../../render/fx.js';
const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), RIME = [[.62, .70, .80], [.78, .84, .92], [.46, .54, .64]], SMOKE = [[.34, .35, .38], [.26, .27, .30], [.44, .45, .48]], COLD = [.62, .82, 1.25];
const blow = (clip, r, arc, cd, o = {}) => ({ clip, range: [0, r - .3], cd, hit: { arc, r, ...o } }), strike = (clip, a, b, cd, kind, S = {}, o = {}) => ({ clip, range: [a, b], cd, strike: [kind, S], ...o });
const foe = (name, hp, dmg, r, speed, xp, voice, o, list) => ({ name, hp, dmg, r, speed, xp, blood: 1, voice, ...o, do: list });
const go = (idle, walk, run, o = {}) => ({ idle, walk: { f: walk }, run: { f: run }, ...o }), G = (walk, runAt, o = {}) => ({ walk, runAt, stride: 1.5, runStride: 2.6, armSwing: .3, lean: 6, runLean: 14, lift: .12, runLift: .28, weave: .04, ...o });
const deed = (dur, ev, keys, o = {}) => ({ dur, ev, keys, own: true, ...o });
export const RANK = {
  foes: {
    rank_and_file: foe('Rank and File', 48, 10, .42, 2.5, 13, 'barrfile', { runs: 1 }, [strike('thrust', 1.4, 3.6, 3.4, 'barrthrust', { l: 3.9, w: .42 }), blow('atk', 2.0, 80, 1.7, { knock: 3 })]),
  },
  who: {
    rank_and_file: [G(1.15, 2.2, { bob: 1.5, weave: 0, twist: .5 }), go('sword/idle3', 'plain/walking', 'sword/run', { rest: .16, add: { chest: [-5, 0, 0], neck: [-3, 0, 0], head: [4, 0, 0] }, keep: { right: [.96, .97, .96], left: [.9, .82, .7] } }), { atk: 'shoulder+jab@.5' }],
  },
  die: {},
  is: { rank_and_file: { w: 0, feel: 'iron', steel: 1, grip: { at: .44, stand: 0, walk: 0, run: 1 } } },
  falls: { rank_and_file: 'B4 B,F F3,S2 S' },
  aim: {},
  own: {
    // at the shoulder while he stands and marches, at the hip with both hands when he charges: nothing in between, as it was drilled into him
    rank_and_file: {
      stance: { aR: [.24, -.95, .18], fR: [.06, -.10, .99], hR: [.05, .985, .16], aL: [.13, -.99, .02], fL: [.04, -.98, .18] }, runPose: { aR: [.40, -.88, -.26], fR: [.10, -.12, .98], hR: [-.10, .10, .99] },
      hurts: ['stiff', { s: 1, k: 1.15, w: .8 }], rise: ['plank', { s: 1, dur: 1.45 }], beat: [['chest', [0, 0, 1.5], 1], ['root', [0, .012, 0], 2]],
      clips: {
        // on guard: the left foot goes out, the weight sinks on to the right leg and goes on sinking; then the whole man is one length of iron; he stands like that, frozen; and the foot is stamped back beside the other
        thrust: deed(1.42, [[.40, 'whoosh'], [.50, 'hit']], [
          [.14, { root: [0, -.05, -.08], hips: [2, -16, 0], chest: [2, -20, 0], eyes: [0, 0, 0], aR: [.42, -.80, -.42], fR: [.10, -.22, .97], hR: [-.06, .05, .99], aL: [.22, -.62, .75], fL: [-.30, .10, .95], kL: [.03, .10, .14], kR: [.05, 0, -.04] }, 'o'],
          [.38, { root: [0, -.15, -.20], hips: [5, -26, 0], chest: [6, -34, 0], eyes: [-2, 0, 0], aR: [.46, -.66, -.60], fR: [.10, -.30, .95], hR: [-.05, .04, .99], aL: [.18, -.52, .84], fL: [-.34, .06, .94], kL: [.04, 0, .20], kR: [.06, 0, -.12] }, 's'],
          [.50, { root: [0, -.20, .34], hips: [10, 14, 0], chest: [15, 24, 0], eyes: [-6, 0, 0], aR: [.10, -.34, .94], fR: [-.06, .04, .99], hR: [-.02, .02, .99], aL: [.10, -.24, .96], fL: [-.20, .10, .97], kL: [.05, 0, .62], kR: [.05, 0, -.22] }, 'i'],
          [.74, { root: [0, -.21, .35], hips: [10, 15, 0], chest: [16, 25, 0], eyes: [-6, 0, 3], aR: [.10, -.34, .94], fR: [-.06, .03, .99], hR: [-.02, .01, .99], kL: [.05, 0, .62], kR: [.05, 0, -.22] }, 'l'],
          [.96, { root: [0, -.08, .10], hips: [3, 0, 0], chest: [4, 0, 0], eyes: [0, 0, 0], aR: [.34, -.86, .02], fR: [.10, .20, .97], hR: [0, .60, .80], aL: [.20, -.90, .30], fL: [-.10, -.40, .90], kL: [.02, .16, .10], kR: [.04, 0, -.05] }],
          [1.08, { root: [0, -.045, .02], hips: [0, 0, 0], chest: [-4, 0, 0], kL: [.02, 0, 0], kR: [.02, 0, 0] }, 'i']], { home: 1.14, free: false, live: [['aR', [0, 0, .02], 13, .52, .74]] }),
      },
    },
  },
  beasts: {},
  deeds: ({ line, dust, at }) => {
    const rime = (G, x, y, z, n, o = {}) => G.vfx.p.burst(x, y, z, { n, up: 1.4, v: [.6, 2.6], r: .25, s: [.03, .09], cs: RIME, life: [.5, 1.2], t: T.splinter, add: 0, lit: 1, d: 1.2, g: 7, land: 2, spin: 9, ...o });
    return {
      /** One length of iron along one straight line. What was frozen to it flies off its point. */
      barrthrust: { warn(f, S, lead, t) { f.aim = false; f.yaw = at(f, t); line(f, S.l, S.w, lead); }, go(f, S, H) { const G = f.G, s = Math.sin(f.yaw), c = Math.cos(f.yaw), l = S.l * f.scale; G.sound('whoosh', f.x, f.z, .7, 1.25); G.fx.b.add({ type: B.thread, a: [f.x + s * .7, 1.12, f.z + c * .7], b: [f.x + s * l, 1.02, f.z + c * l], w: .10, c: COLD, add: .5, life: .13 }); rime(G, f.x + s * (l - .5), 1.05, f.z + c * (l - .5), 7, { v: [1, 4] }); let hit = 0; G.line(f, f.x + s * .2, f.z + c * .2, f.x + s * l, f.z + c * l, S.w, (u) => { hit = 1; G.hurt(u, H(1.1, { knock: 2, m: { bleed: true } }), s, c); }); if (hit) G.sound('stab', f.x + s * l, f.z + c * l, .6); dust(G, f.x + s * .8, f.z + c * .8, 4); } },
    };
  },
  voices: ({ D, R }) => ({}),
};
