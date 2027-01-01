// The Dragon Knight, made from nothing on 30 December 2026 out of the Universal Animation Library (the woman's clips) and the owner's own swings (assets/motion/dragonknight.bin). Legs, hips, back and the arm that strikes are recorded.
// Who she is: tall and fierce over the rim of a dragon's hide. The horns come first, then the scales, the sword trails behind her like a tail.
// How she fights: the tail lashes. Every blow comes from behind her, round or over the shield, and goes out behind her again.
// In files: this one (how she stands and goes), dragon_knight_blows.js, her four books, and what all are made with, dragon_knight_base.js.
import { poise } from './kit.js'; import { edged } from '../edge.js'; import EDGE from './dragon_knight_edge.js'; import { m, GUARD, RUN, LOOSE, FISTS, OPEN, SHIELD, RAN } from './dragon_knight_base.js'; import { clips } from './dragon_knight_blows.js'; import { skills, signs } from './dragon_knight_skills.js';

const goes = (walk, run) => ({ walk: { f: m(walk), l: m(walk + '-left'), r: m(walk + '-right') }, run: { f: m(run), l: m(run + '-left'), r: m(run + '-right') } });
export default edged({
  soft: .32, stance: { ...GUARD, sh: SHIELD.sh, ...FISTS }, runPose: { ...RUN, sh: RAN.sh },
  // the weight on the front leg; now and then she draws back from it, as a beast does before it springs, and the horns come down
  poise: poise(9.5, { root: [.16, 0, .06], hips: [0, 0, 3], spine: [1, 0, -2], chest: [0, -4, -2], neck: [4, 0, 0], head: [5, 0, 1] }, { root: [.02, 0, -.04], hips: [-1, -3, 0], spine: [1, -1, 0], chest: [2, -5, 0], neck: [6, 0, 0], head: [6, 3, -1] }),
  gait: { walk: 1.6, stride: 1.56, runStride: 6.6, armSwing: 0, step: 1.14, leap: .86, lean: 1, runLean: 4, twist: .15, weave: .0, bob: .25, breath: 1, breathe: 1 },
  moves: { laid: 40, lap: .125,
    edge: true, late: 'roll', shrug: 24, human: {}, hips: .137, bound: { rise: .4, tall: .16, give: 2, walk: 14, stay: .3, land: .6 },
    idle: [m('k-idle-with-a-sword')], ...goes('walk-tail', 'run-tail'),
    keep: { arms: [1, 1, .6], fores: [1, 1, .6], hands: [1, 1, .6], left: [1, 1, .8], sh: [1, 1, .8], spine: [0, .2, 0], chest: [0, .2, 0] }, ahead: [0, .1, .1], track: { stand: .07, walk: .09, run: .05, side: .20, toes: 26 }, gaze: { by: .8, most: 52, quick: 34, nape: 11 }, lunge: [.54, .38],
  },
  clips, skills, signs,
  peace: { stance: { ...LOOSE, ...OPEN }, gait: { carry: null, leap: .60 }, poise: poise(12, { root: [.07, 0, 0], hips: [-1, -3, 4], chest: [-3, 3, -3], head: [1, -3, 1] }, { root: [-.03, 0, 0], hips: [-1, 0, -1], chest: [-3, 0, 0], head: [1, 7, -1] }), moves: { idle: [m('k-idle-arms-folded')], ...goes('walk-easy', 'run-easy'), keep: { arms: [0, 0, 0], fores: [0, 0, 0], hands: [0, 0, 0], left: [0, 0, 0] } } },
}, EDGE);
