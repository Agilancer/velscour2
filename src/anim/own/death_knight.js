import { poise } from './kit.js'; import { edged } from '../edge.js'; import EDGE from './death_knight_edge.js';
import { clips } from './death_knight_blows.js'; import { frost } from './death_knight_frost.js'; import { unholy } from './death_knight_unholy.js'; import { blood } from './death_knight_blood.js'; import { rune, signs } from './death_knight_rune.js'; import { m, GUARD, RUN, LOOSE, FISTS, OPEN } from './death_knight_base.js';
const goes = (walk, run) => ({ walk: { f: m(walk), l: m(walk + '-left'), r: m(walk + '-right') }, run: { f: m(run), l: m(run + '-left'), r: m(run + '-right') } });

export default edged({
  soft: .36, stance: { ...GUARD, ...FISTS }, runPose: RUN,
  // the weight on the front leg, that hip out to the left under the iron on his right; now and then it goes back, and the blade sinks on the shoulder
  poise: poise(13.5, { root: [.22, 0, .05], hips: [-1, -3, 6], spine: [-1, 1, -4], chest: [-2, 2, -4], neck: [2, 0, 1], head: [3, 0, 2] }, { root: [.12, 0, .0], hips: [0, 1, 2], spine: [-1, -1, -1], chest: [-1, -2, -2], head: [1, 6, 0] }),
  gait: { walk: 1.6, stride: 1.56, runStride: 6.6, armSwing: 0, step: 1.12, leap: .74, lean: 1, runLean: 3, twist: .2, weave: .01, bob: .3, breath: .6, breathe: .6 },
  moves: {
    edge: 'laid', shrug: 24, late: 'roll', told: true, human: {}, hips: .15, bound: { rise: .35, tall: .12, give: 2, walk: 14, stay: .35, land: .65 },
    idle: [m('k-shield-idle')], ...goes('walk-iron', 'run-iron'),
    keep: { arms: [1, 1, 1], fores: [1, 1, 1], hands: [1, 1, 1], spine: [0, .2, .3], chest: [0, .2, .3] }, ahead: [0, .3, .3], track: { stand: .11, walk: .10, run: .06, side: .20, toes: 26 }, gaze: { by: .8, most: 52, quick: 18 }, lunge: [.60, .44], laid: 40,
  },
  clips, skills: { ...frost, ...unholy, ...blood, ...rune }, signs,
  peace: { stance: { ...LOOSE, ...OPEN }, gait: { carry: null }, poise: poise(15, { root: [.12, 0, .02], hips: [-1, -4, 5], chest: [-2, 3, -4], head: [3, -2, 1] }, { root: [.02, 0, 0], hips: [-1, 0, 1], chest: [-3, -1, 0], head: [1, 5, -1] }), moves: { idle: [m('idle')], ...goes('walk-cold', 'run-easy'), keep: { arms: [.6, 0, 0], fores: [.6, 0, 0], hands: [.6, 0, 0] } } },
}, EDGE);
