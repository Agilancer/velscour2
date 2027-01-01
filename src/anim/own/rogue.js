// The Rogue, made from nothing on 30 December 2026.
import { poise, fist } from './kit.js'; import { m, GUARD, RUN, LOOSE } from './rogue_base.js'; import { clips } from './rogue_blows.js'; import { rest } from './rogue_rest.js'; import { assassin } from './rogue_assassin.js'; import { shadow } from './rogue_shadow.js'; import { knives } from './rogue_knives.js'; import { blood, signs } from './rogue_blood.js'; import { edged } from '../edge.js'; import EDGE from './rogue_edge.js';
const goes = (walk, run) => ({ walk: { f: m(walk), l: m('walk-soft-left'), r: m('walk-soft-right') }, run: { f: m(run), l: m(run + '-left'), r: m(run + '-right') } });
export default edged({
  soft: .30, stance: { ...GUARD, ...fist(82, 82) }, runPose: RUN,
  poise: poise(6.5, { root: [.12, .03, .05], hips: [0, 10, 6], spine: [0, 6, -5], chest: [-4, -2, -5], neck: [1, -4, 1], head: [2, -6, 3] }, { root: [-.02, .03, -.02], hips: [0, 14, -2], spine: [0, 6, 1], chest: [-4, 6, 2], head: [1, 3, -2] }, [0, 2]),
  gait: { walk: 1.6, stride: 1.50, runStride: 5.4, armSwing: 0, step: 1.1, leap: .8, lean: 1, runLean: 4, twist: .2, weave: .02, bob: .3, breath: 1.2, breathe: 1.1 },
  moves: { apron: true,
    opens: true, edge: 'laid', late: 'roll', shrug: 24, human: {}, turned: { L: 180 }, hips: .15, bound: { rise: .4, tall: .13, give: 2, walk: 14, stay: .3, land: .6 },
    idle: [m('idle-ready')], ...goes('walk-soft', 'run-quick'),
    keep: { arms: [1, .5, .45], fores: [1, 1, .65], hands: [1, 1, 1], spine: [0, 0, 0], chest: [0, 0, 0] }, track: { stand: .14, walk: .07, run: .05, side: .20, toes: 24 }, gaze: { by: .8, most: 52, quick: 28 }, lunge: [.60, .44],
  },
  clips: { ...clips, ...rest }, skills: { ...assassin, ...shadow, ...knives, ...blood }, signs,
  peace: { stance: { ...LOOSE, ...fist(30, 30) }, gait: { carry: null }, poise: poise(8.5, { root: [.09, 0, .02], hips: [0, 4, 5], chest: [-4, 0, -5], head: [0, 0, 2] }, { root: [.0, 0, -.0], hips: [0, 2, 1], chest: [-4, 2, -1], head: [0, 4, -1] }), moves: { idle: [m('idle-loose')], ...goes('walk-easy', 'run-easy'), keep: { arms: [.6, 0, 0], fores: [.6, 0, 0], hands: [.6, 0, 0] } } },
}, EDGE);
