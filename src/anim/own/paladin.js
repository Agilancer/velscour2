// The Paladin, made from nothing on 29 December 2026 out of the Universal Animation Library and the owner's own clips (assets/motion/paladin.bin; tools/motion/ual_read.py and kine_read.py deal it). Legs, hips, back and the arm that strikes are recorded; the shield is told (paladin_base.js), for nobody was ever recorded behind one that reaches from chin to knee.
// Who he is: upright and slow. He stands behind his shield like behind a church door, tall, side on, the left boot ahead and the weight on the right one, the mace upright at his shoulder, and waits.
// How he fights: the shield is what the foe sees while he winds up; the hips go, the breast turns the mace round, and when its head has passed the shield is before him again.
// In four files: this one (how he stands and goes), paladin_blows.js, paladin_skills.js, and what both are made with, paladin_base.js.
import { poise } from './kit.js'; import { m, GUARD, RUN, LOOSE, FISTS, OPEN, SHIELD, RAN } from './paladin_base.js'; import { clips } from './paladin_blows.js'; import { skills, signs } from './paladin_skills.js';

const goes = (walk, run, side = 'run') => ({ walk: { f: m(walk), l: m('walk-left'), r: m('walk-right') }, run: { f: m(run), l: m(side + '-left'), r: m(side + '-right') } });
export default {
  soft: .30, stance: { ...GUARD, sh: SHIELD.sh, ...FISTS }, runPose: { ...RUN, hR: [.10, -.95, .30], sh: RAN.sh },
  // the weight on the right leg, which is behind, the breast carried high; now and then it goes forward onto the left one, behind the shield
  poise: poise(11, { root: [-.085, 0, -.05], hips: [-1, -2, -6], spine: [-1, 1, 4], chest: [-3, 1, 5], neck: [1, 0, 0], head: [1, 1, 0] }, { root: [-.03, 0, .01], hips: [-1, 1, -4], spine: [-1, 1, 3], chest: [-2, 2, 3], head: [1, -2, 0] }),
  gait: { walk: 1.6, stride: 1.56, runStride: 6.6, armSwing: 0, step: 1.0, leap: .86, lean: .5, runLean: 2, twist: .15, weave: .0, bob: .25, breath: 1, breathe: 1 },
  moves: {
    shrug: 24, human: {}, hips: .137, bound: { rise: .4, tall: .16, give: 2, walk: 14, stay: .3, land: .6 },
    idle: [m('idle-shield')], ...goes('walk-formal', 'run-shield'),
    keep: { arms: [1, .7, 0], fores: [1, .8, 0], hands: [1, 1, .2], left: [1, 1, .7], sh: [1, 1, .7], spine: [0, .2, 0], chest: [0, .2, 0] }, ahead: [0, .1, .1], track: { stand: .15, walk: .10, run: .06, side: .20, toes: 26 }, gaze: { by: .8, most: 52, quick: 40, nape: 11 }, lunge: [.52, .34],
  },
  clips, skills, signs,
  // run-easy: as the Barbarian's (barbarian.js), steady.py yaw=.3 tuck=24 cross=24 drive=1.15: so his arm keeps clear of the mace at his hip in every suit (stowed.mjs)
  peace: { stance: { ...LOOSE, ...OPEN }, gait: { carry: null, leap: .60 }, poise: poise(13, { root: [-.07, 0, 0], hips: [-1, 3, -3], chest: [-3, -2, 2], head: [1, 3, -1] }, { root: [.03, 0, 0], hips: [-1, 0, 1], chest: [-3, 0, 0], head: [1, -6, 1] }), moves: { idle: [m('idle')], ...goes('walk-free', 'run-easy', 'run-easy'), keep: { arms: [.5, 0, 0], fores: [.5, 0, 0], hands: [.6, 0, 0], left: [.5, 0, 0] } } },
};
