// The Slime Lord, "The Runaway Experiment", made from nothing on 1 January 2027 out of the owner's clips (assets/motion/slimelord.bin). Legs, hips, trunk, the striking arm and the timing are the recordings'; where mace and palm point is told (slime_lord_base.js).
// Who he is: it escaped its jar, put on a dead man's coat, and found that it liked having hands. He sags on his right leg, belly first, the mace hangs out to the side, the jar is carried like a child.
// How he moves: nothing leads, everything arrives late and slops over, once and a half, and then it is still (slop). He never crouches and never trembles.
import { poise, fist } from './kit.js'; import { m, GUARD, RUN, LOOSE } from './slime_lord_base.js'; import { clips } from './slime_lord_blows.js'; import { rest } from './slime_lord_rest.js'; import { ooze } from './slime_lord_ooze.js'; import { spawn } from './slime_lord_spawn.js'; import { mutation } from './slime_lord_mutation.js'; import { primordial, signs } from './slime_lord_primordial.js';
const goes = (walk, run) => ({ walk: { f: m(walk), l: m(walk + '-left'), r: m(walk + '-right') }, run: { f: m(run), l: m(run + '-left'), r: m(run + '-right') } });
export default {
  soft: .45, stance: { ...GUARD, ...fist(26, 74) }, runPose: RUN,
  // he sags on the right leg, belly first, the shoulders after it; now and then all of it rolls over to the other side and back
  poise: poise(9, { root: [-.15, 0, -.03], hips: [-8, 4, -7], spine: [-4, -2, -1], chest: [2, -4, -5], neck: [1, 0, 2], head: [3, 4, 9] }, { root: [-.03, 0, .01], hips: [-8, 1, -2], spine: [-4, 0, 3], chest: [2, 0, 4], head: [2, -6, -5] }),
  gait: { walk: 1.6, stride: 1.56, runStride: 6.6, armSwing: 0, step: 1.08, leap: .74, lean: .5, runLean: 2, twist: .2, weave: .05, bob: .4, breath: .7, breathe: 1.2 },
  moves: {
    late: 'roll', lock: true, heft: { w: 40, z: .55, sag: .12, low: [48, 56], high: 104, lean: [.12, .12], side: [.34, .24] }, shrug: 24, human: {}, hips: .15, bound: { rise: .4, tall: .13, give: 2, walk: 14, stay: .3, land: .6 },
    idle: [m('idle-sag')], ...goes('walk-slop', 'run-slop'),
    keep: { arms: [1, .8, .6], fores: [1, .85, .7], hands: [1, 1, 1], left: [1, 1, .9], spine: [0, .1, .2], chest: [0, .1, .2] }, track: { stand: .13, walk: .10, run: .06, side: .20, toes: 28 }, gaze: { by: .8, most: 52, quick: 14 }, lunge: [.56, .42],
  },
  clips: { ...clips, ...rest }, skills: { ...ooze, ...spawn, ...mutation, ...primordial }, signs,
  peace: { stance: { ...LOOSE, ...fist(34, 34) }, gait: { carry: null }, poise: poise(10, { root: [-.13, 0, -.02], hips: [-5, 4, -6], chest: [3, -3, 1], head: [1, 4, 5] }, { root: [.06, 0, 0], hips: [-5, -2, 4], chest: [3, 2, 0], head: [2, -6, -4] }), moves: { idle: [m('idle')], ...goes('walk-easy', 'run-easy'), keep: { arms: [.6, 0, 0], fores: [.6, 0, 0], hands: [.6, 0, 0] } } },
};
