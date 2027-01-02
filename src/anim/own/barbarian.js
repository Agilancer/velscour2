// The Barbarian, made from nothing on 29 December 2026 out of the Universal Animation Library (assets/motion/barbarian.bin; tools/motion/ual_read.py deals it). His legs, hips and back are the archive's everywhere; the axes are his own.
// Who he is: the heaviest man of the twenty, and he knows it. He stands tall with his chest open and his weight on the front leg, the axes hang from straight arms because they are heavy, and nothing about him hurries until he strikes.
// How he fights: an axe in each fist, by turns. The arm that has just struck is the guard while the other one comes; the hip of the striking side goes first, then the shoulder, then the fist, and the head of the axe last of all. No blow stops dead: it runs through, and the next is thrown out of where it ends.
// In seven files: this one (how he stands and goes), barbarian_blows.js and barbarian_rest.js (what everybody can do), barbarian_rage.js, barbarian_skills.js (Earth and his signs) and barbarian_blood.js (what only he can), and what all are made with, barbarian_base.js.
import { poise, fist } from './kit.js'; import { edged } from '../edge.js'; import EDGE from './barbarian_edge.js'; import BITE from './barbarian_bite.js';
import { m, HANG, RUN, LOOSE } from './barbarian_base.js'; import { clips } from './barbarian_blows.js'; import { rest } from './barbarian_rest.js'; import { skills, signs } from './barbarian_skills.js'; import { rage } from './barbarian_rage.js'; import { blood } from './barbarian_blood.js';

// The charge cuts once in passing (.32 to .36). edges.mjs finds the turn for the cut, but afterwards winds the haft the long way round in the fist; here it goes home by the short way, edge down.
const CHARGE = { R: [[0, 0], [.15, 4], [.20, -2], [.225, -40], [.258, -97], [.275, -99], [.30, -60], [.317, -24], [.333, -13], [.36, -22], [.42, 5], [.55, 60], [.66, 68], [.76, 50], [.86, 16], [.95, 0]], L: [[0, 4], [.133, 3], [.183, 54], [.233, 82], [.275, 76], [.308, 35], [.34, 33], [.375, 26], [.46, 0], [.56, -25], [.72, -35], [.85, -12], [.95, 4]] };
export default edged({
  soft: .34, stance: { ...HANG, ...fist(76, 76) }, runPose: RUN,
  // the weight on the front leg, that hip up and the shoulder over it down; every so often he lets it go back on the other one
  poise: poise(9.5, { root: [.150, 0, .035], hips: [-2, -7, 4], spine: [-2, 4, -5], chest: [-5, 7, -4], neck: [2, -2, 1], head: [2, -3, 2] }, { root: [.05, 0, -.01], hips: [-1, -3, 2], spine: [-2, 3, -3], chest: [-4, 1, -2], head: [1, 9, -1] }),
  gait: { walk: 1.6, stride: 1.56, runStride: 6.6, armSwing: 0, step: 1.16, leap: .68, lean: 1, runLean: 3, twist: .25, weave: .02, bob: .3, breath: 1.25, breathe: 1.25 },
  moves: {
    shrug: 24, caught: false, human: {}, hips: .155, bound: { rise: .4, tall: .13, give: 2, walk: 14, stay: .3, land: .6 },
    idle: [m('idle')], walk: { f: m('walk'), l: m('walk-left'), r: m('walk-right') }, run: { f: m('run'), b: m('k-run-back'), l: m('run-left'), r: m('run-right') },
    keep: { arms: [1, .45, .25], fores: [1, .62, .62], hands: [1, 1, 1], spine: [0, 0, .25], chest: [0, 0, .35] }, edge: true, heft: { w: 36, z: .62, sag: .10, low: [72, 72], high: 104, lean: [.12, .12], side: [.26, .24] }, ahead: [0, .9, .92], track: { stand: .15, walk: .10, run: .06, side: .20, toes: 26 }, gaze: { by: .8, most: 52, quick: 22 }, lunge: [.58, .40],
  },
  clips: { ...clips, ...rest }, skills: { ...rage, ...skills, ...blood }, signs,
  // run-easy: the jog of the library (UAL, the man's mannequin; the woman's has the very same) turned his shoulders 90 degrees from side to side. tools/motion/steady.py leaves 30 of them and brings the elbows in: yaw=.3 tuck=22 cross=18 drive=1.15. Legs and timing as recorded
  peace: { stance: { ...LOOSE, ...fist(38, 38) }, gait: { carry: null }, poise: poise(12, { root: [.11, 0, .01], hips: [-2, -5, 5], chest: [-6, 5, -5], head: [2, -4, 2] }, { root: [.03, 0, -.01], hips: [-2, -1, 1], chest: [-6, 1, -1], head: [2, 9, -2] }), moves: { idle: [m('idle')], walk: { f: m('walk'), l: m('walk-left'), r: m('walk-right') }, run: { f: m('run-easy'), b: m('k-run-back'), l: m('run-easy-left'), r: m('run-easy-right') }, keep: { arms: [.7, 0, 0], fores: [.7, 0, 0], hands: [.7, 0, 0] } } },
}, { ...EDGE, 'Furious Charge': CHARGE }, BITE);
