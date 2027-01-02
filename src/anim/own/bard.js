// The Bard: who he is: how he stands, walks and runs, armed and at peace. What he does: bard_blows.js, bard_rest.js and a file for each of his books.
import { poise, fist } from './kit.js'; import { m, GUARD, RUN, LOOSE } from './bard_base.js';
import { clips as blows } from './bard_blows.js'; import { rest } from './bard_rest.js'; import { songs } from './bard_songs.js'; import { sonic } from './bard_sonic.js'; import { trickery } from './bard_trickery.js'; import { finale, signs } from './bard_finale.js';
const clips = { ...blows, ...rest };
const goes = (walk, run) => ({ walk: { f: m(walk), l: m('walk-stage-left'), r: m('walk-stage-right') }, run: { f: m(run), l: m('run-stage-left'), r: m('run-stage-right') } });
export default {
  soft: .34, stance: { ...GUARD, ...fist(40, 34) }, runPose: RUN,
  poise: poise(7.5, { root: [-.13, 0, .01], hips: [0, 8, 2], spine: [1, -6, -4], chest: [1, -12, -2], head: [3, 12, 7] }, { root: [-.05, 0, .01], hips: [0, -3, 2], chest: [2, -5, -2], head: [-3, 8, -4] }, [0, 2]),
  gait: { walk: 1.6, stride: 1.50, runStride: 5.6, armSwing: 0, step: 1.1, leap: .7, lean: 1, runLean: 5, twist: .2, weave: .02, bob: .3, breath: 1.2, breathe: 1.1 },
  moves: { late: 'roll', shrug: 24, told: true, human: {}, hips: .15, bound: { rise: .4, tall: .13, give: 2, walk: 14, stay: .3, land: .6 }, idle: [m('idle-talk')], ...goes('walk-stage', 'run-stage'),
    keep: { arms: [1, .45, .7], fores: [1, .5, .8], hands: [1, 1, 1], spine: [0, 0, 0], chest: [0, 0, 0] }, track: { stand: .15, walk: .09, run: .06, side: .20, toes: 24 }, square: [0, 0, 0, 0], gaze: { by: .8, most: 50, quick: 20 }, lunge: [.60, .44] },
  clips, skills: { ...songs, ...sonic, ...trickery, ...finale }, signs,
  peace: { stance: { ...LOOSE, ...fist(30, 30) }, gait: { carry: null }, poise: poise(10.5, { root: [.08, 0, .01], hips: [0, 4, 4], spine: [3, 0, -2], chest: [5, 0, -3], head: [4, -3, 1] }, { root: [.01, 0, 0], hips: [0, 2, 1], spine: [2, 0, 0], chest: [4, 2, -1], head: [3, 6, 0] }), moves: { idle: [m('k-idle-relaxed')], ...goes('walk-easy', 'run-easy'), track: { stand: .03, walk: .09, run: .06, side: .20, toes: 24 } } },
};
