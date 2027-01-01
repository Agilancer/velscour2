import { poise } from './kit.js'; import { m, GUARD, RUN, LOOSE, FISTS, OPEN, DOOR, RAN } from './lancer_base.js'; import { clips } from './lancer_blows.js'; import { skills, signs } from './lancer_skills.js';
import FREE from './lancer_free.js';
// what tools found: how door and lance keep clear of him, deed by deed
const hang = (n, c) => { if (c?.free && FREE[n]) Object.assign(c.free, FREE[n]); }; for (const [n, c] of Object.entries(clips)) hang(n, c); for (const [n, c] of Object.entries(signs)) hang('sign ' + n, c); for (const [n, c] of Object.entries(skills)) [c].flat().forEach((x, i) => hang(n + (i ? ' ' + 'abcdefgh'[i] : ''), x));
const goes = (walk, run) => ({ walk: { f: m(walk), l: m(walk + '-left'), r: m(walk + '-right') }, run: { f: m(run), l: m(run + '-left'), r: m(run + '-right') } });
export default {
  soft: .30, stance: { ...GUARD, sh: DOOR.sh, ...FISTS }, runPose: { ...RUN, sh: RAN.sh },
  poise: poise(12.5, { root: [.26, 0, .12], hips: [0, 6, 6], spine: [0, -3, -5], chest: [-6, -9, -3], neck: [1, 0, 0], head: [1, 1, 2] }, { root: [.05, 0, .01], hips: [0, 3, 2], spine: [0, -2, -2], chest: [-5, -7, -2], head: [1, -5, 0] }),
  gait: { walk: 1.6, stride: 1.56, runStride: 6.6, armSwing: 0, step: 1.04, leap: .79, lean: .5, runLean: 3, twist: .1, weave: 0, bob: .25, breath: 1, breathe: 1 },
  moves: {
    late: 'roll', shrug: 24, human: {}, hips: .15, bound: { rise: .35, tall: .13, give: 2, walk: 14, stay: .3, land: .6 },
    idle: [m('idle-torch')], ...goes('walk-wall', 'run-wall'),
    keep: { arms: [1, 1, 1], fores: [1, 1, 1], hands: [1, 1, 1], left: [1, 1, 1], sh: [1, 1, 1], spine: [0, .3, .5], chest: [0, .3, .5] }, ahead: [0, .1, .1], track: { stand: .15, walk: .10, run: .06, side: .20, toes: 26 }, gaze: { by: .8, most: 52, quick: 40, nape: 11 }, lunge: [.52, .34], laid: 40,
  },
  clips, skills, signs,
  peace: { stance: { ...LOOSE, ...OPEN }, gait: { carry: null, leap: .66 }, moves: { track: { stand: .09, walk: .10, run: .06, side: .20, toes: 26 }, idle: [m('k-relax')], ...goes('walk-easy', 'run-easy'), keep: { arms: [.5, 0, 0], fores: [.5, 0, 0], hands: [.6, 0, 0], left: [.5, 0, 0] } } },
};
