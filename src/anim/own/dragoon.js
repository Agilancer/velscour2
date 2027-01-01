import { poise } from './kit.js';
import { clips } from './dragoon_blows.js'; import { lance } from './dragoon_lance.js'; import { sky } from './dragoon_sky.js'; import { wyrm } from './dragoon_wyrm.js'; import { storm, signs } from './dragoon_storm.js'; import { m, GUARD, RUN, LOOSE, FISTS, OPEN } from './dragoon_base.js';
const goes = (walk, run) => ({ walk: { f: m(walk), l: m('walk-left'), r: m('walk-right') }, run: { f: m(run), l: m(run + '-left'), r: m(run + '-right') } });

export default {
  soft: .32, stance: { ...GUARD, ...FISTS }, runPose: RUN,
  // the weight on the hind leg, which is bent like a spring; now and then he rocks forward on the other one, and the point comes up
  poise: poise(7.5, { root: [-.10, 0, -.03], hips: [0, 0, -3], spine: [-2, -1, 2], chest: [-7, -3, 2], neck: [2, 0, 0], head: [2, 2, 0] }, { root: [-.02, 0, .03], hips: [0, 3, -1], spine: [-1, 1, 1], chest: [-5, 1, 1], head: [1, -4, 0] }),
  gait: { walk: 1.6, stride: 1.56, runStride: 6.6, armSwing: 0, step: 1.16, leap: .74, lean: .5, runLean: 3, twist: .2, weave: .02, bob: .3, breath: 1.1, breathe: 1.1 },
  moves: {
    late: 'roll', shrug: 24, told: true, human: {}, hips: .15, bound: { rise: .4, tall: .13, give: 2, walk: 14, stay: .3, land: .6 },
    idle: [m('idle-gun')], ...goes('walk', 'run-spear'),
    keep: { arms: [1, 1, 1], fores: [1, 1, 1], hands: [1, 1, 1], spine: [0, .2, .3], chest: [0, .2, .3] }, ahead: [0, .3, .3], track: { stand: .15, walk: .10, run: .06, side: .20, toes: 26 }, gaze: { by: .8, most: 52, quick: 26 }, lunge: [.60, .44],
  },
  clips, skills: { ...lance, ...sky, ...wyrm, ...storm }, signs,
  peace: { stance: { ...LOOSE, ...OPEN }, gait: { carry: null }, poise: poise(9, { root: [-.08, 0, .01], hips: [0, 4, -4], chest: [-5, 4, 4], head: [2, -6, -1] }, { root: [.02, 0, -.01], hips: [0, 1, 0], chest: [-6, 2, 1], head: [2, 8, 1] }), moves: { idle: [m('idle')], ...goes('walk', 'run-easy'), keep: { arms: [.6, 0, 0], fores: [.6, 0, 0], hands: [.6, 0, 0] } } },
};
