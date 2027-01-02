// The Wizard, "Cartographer of Fire", made from nothing on 1 January 2027: an old man who hangs a little on his staff, his brow already at the next page. How his deeds are written: wizard_base.js.
import { poise, fist } from './kit.js'; import { m, GUARD, RUN, LOOSE } from './wizard_base.js'; import { clips } from './wizard_blows.js'; import { rest } from './wizard_rest.js'; import { fire } from './wizard_fire.js'; import { frost } from './wizard_frost.js'; import { storm } from './wizard_storm.js'; import { prism, signs } from './wizard_prism.js';
const goes = (walk, run) => ({ walk: { f: m(walk), l: m(walk + '-left'), r: m(walk + '-right') }, run: { f: m(run), l: m(run + '-left'), r: m(run + '-right') } });
export default {
  soft: .34, stance: { ...GUARD, ...fist(78, 80) }, runPose: RUN,
  poise: poise(9.5, { root: [-.09, 0, .02], hips: [0, -12, -6], spine: [3, 0, 3], chest: [6, 10, 4], neck: [2, 0, 0], head: [5, 3, -3] }, { root: [-.03, 0, .01], hips: [0, -6, -2], spine: [2, 0, 1], chest: [4, 6, 3], head: [3, -8, 0] }, [0, 2]),
  gait: { walk: 1.6, stride: 1.50, runStride: 5.6, armSwing: 0, step: 1.1, leap: .7, lean: 2, runLean: 5, twist: .2, weave: .02, bob: .3, breath: 1.2, breathe: 1.1 },
  moves: {
    late: 'roll', shrug: 24, told: true, human: {}, hips: .15, bound: { rise: .4, tall: .13, give: 2, walk: 14, stay: .3, land: .6 },
    idle: [m('idle-torch')], ...goes('walk-staff', 'run-robe'),
    keep: { arms: [1, .45, .7], fores: [1, .5, .8], hands: [1, 1, 1], spine: [0, 0, 0], chest: [0, 0, 0] }, track: { stand: .15, walk: .09, run: .06, side: .20, toes: 24 }, gaze: { by: .8, most: 50, quick: 20 }, lunge: [.60, .44], cane: { x: -.44, z: .24, lift: .10 },
  },
  clips: { ...clips, ...rest }, skills: { ...fire, ...frost, ...storm, ...prism }, signs,
  peace: { stance: { ...LOOSE, ...fist(30, 30) }, gait: { carry: null }, poise: poise(10.5, { root: [.08, 0, .01], hips: [0, 4, 4], spine: [3, 0, -2], chest: [5, 0, -3], head: [4, -3, 1] }, { root: [.01, 0, 0], hips: [0, 2, 1], spine: [2, 0, 0], chest: [4, 2, -1], head: [3, 6, 0] }), moves: { idle: [m('k-idle-relaxed')], ...goes('walk-easy', 'run-easy'), keep: { arms: [.6, 0, 0], fores: [.6, 0, 0], hands: [.6, 0, 0] }, track: { stand: .03, walk: .09, run: .06, side: .20, toes: 24 } } },
};
