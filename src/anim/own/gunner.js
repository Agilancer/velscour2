// The Gunner, made from nothing on 1 January 2027 out of the owner's clips (assets/motion/gunner.bin). Legs, hips, trunk and timing are the recordings'; where they had one pistol in two hands, or a fist, or nothing, each arm of his has a pistol of its own, and where its barrel points is told.
// Who he is: a man at a bar. The weight on the hind leg, that hip out, the head aslant, guns low. Nothing about him hurries, and he never crouches: he shoots from the shoulders, standing up.
// How he fights: level at the shot, the recoil lifts the barrel afterwards, and the arm comes back out of it into the next. One pistol speaks, the other one waits at the sky or at the floor, never at him.
import { poise, fist } from './kit.js'; import { m, GUARD, RUN, LOOSE } from './gunner_base.js'; import { clips } from './gunner_blows.js'; import { rest } from './gunner_rest.js'; import { firearms } from './gunner_firearms.js'; import { explosives } from './gunner_explosives.js'; import { engineering } from './gunner_engineering.js'; import { ordnance, signs } from './gunner_ordnance.js';
const goes = (walk, run) => ({ walk: { f: m(walk), l: m(walk + '-left'), r: m(walk + '-right') }, run: { f: m(run), l: m(run + '-left'), r: m(run + '-right') } });
export default {
  soft: .30, stance: { ...GUARD, ...fist(70, 70) }, runPose: RUN,
  // the weight on the hind leg, that hip out and the shoulder over it down; now and then he rolls it over to the other one
  poise: poise(10.5, { root: [-.13, 0, -.03], hips: [0, 2, -7], spine: [-1, -4, 6], chest: [-3, -8, 8], neck: [1, 0, 0], head: [2, 4, -3] }, { root: [-.05, 0, .02], hips: [0, 3, -5], spine: [-1, -2, 4], chest: [-3, -6, 6], head: [1, -6, 0] }),
  gait: { walk: 1.6, stride: 1.56, runStride: 6.6, armSwing: 0, step: 1.12, leap: .76, lean: .5, runLean: 3, twist: .2, weave: .02, bob: .3, breath: .9, breathe: .9 },
  moves: {
    // a pistol is no haft: its stock is raked, and so the barrel may lie in line with the forearm (lean) instead of being pushed up out of the aim; no weight that drags (w)
    late: 'roll', lock: true, heft: { w: 90, z: .9, sag: 0, low: [0, 0], high: 180, lean: [.95, .30], side: [.46, .36] }, shrug: 24, human: {}, hips: .15, bound: { rise: .4, tall: .13, give: 2, walk: 14, stay: .3, land: .6 },
    idle: [m('k-idle-relaxed')], ...goes('walk-gun', 'run-gun'),
    keep: { arms: [1, .55, .5], fores: [1, .75, .65], hands: [1, 1, 1], spine: [0, .1, .2], chest: [0, .1, .2] }, track: { stand: .11, walk: .09, run: .06, side: .20, toes: 26 }, gaze: { by: .8, most: 52, quick: 24 }, lunge: [.60, .44],
  },
  clips: { ...clips, ...rest }, skills: { ...firearms, ...explosives, ...engineering, ...ordnance }, signs,
  peace: { stance: { ...LOOSE, ...fist(34, 34) }, gait: { carry: null }, poise: poise(11, { root: [-.10, 0, -.01], hips: [0, 3, -5], chest: [-4, -2, 5], head: [1, 3, -3] }, { root: [.01, 0, 0], hips: [0, 0, 0], chest: [-4, 1, 0], head: [1, -7, 1] }), moves: { idle: [m('idle')], ...goes('walk-easy', 'run-easy'), keep: { arms: [.6, 0, 0], fores: [.6, 0, 0], hands: [.6, 0, 0] } } },
};
