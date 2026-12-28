// The Dragoon: one spear, two fists, and a man who does not stay on the floor. Every blow is written in the words of dragoon_pike.js and begins and ends in his own stand (../stand/dragoon.js).
import { fist } from './kit.js'; import { pikes } from './dragoon_pike.js'; import stand from '../stand/dragoon.js';

/** He as he was made, in metres (his height in cm): leg length, ankles, hip joints, the degrees his boots point, upper arm and forearm. */
const BODY = { tall: 185, LL: .8131, fL: [.1964, .1554, .0004], fR: [-.1964, .1554, -.0004], hL: [.1225, .9574, -.0015], hR: [-.1202, .9566, -.0015], hY: .957, way: [13.5, 14.2], up: .240, fo: .236 }, made = pikes(stand.armed, BODY);
/** The way home is the same for all: the right fist goes out past the hip first and the point rises, then the shaft lies down across him. Straight home it would go through his belly. */
const pike = (dur, ev, keys, o = {}) => { const t = keys.at(-1)[0]; return made(dur, ev, o.one ? keys : [...keys, [t + (dur - t) * .42, { hips: [1, -10, -2], chest: [4, -24, 1], R: [15, -27, 17], hR: [-.24, .42, .87] }]], o); };
const LOW = -.12, HIGH = .36, W = (t) => [t, 'whoosh'], H = (t) => [t, 'hit'];          // where his fists are on the shaft while he stands

/** The shaft runs forward through both fists: the rear one goes from a to b seconds to its end (g: metres from its middle), so that nothing of it is left behind to go through his belly, and point and reach gain what the rear loses; from c to d it comes back. The left stays `gap` before it. */
const RUN = (a, b, c, d, g = -.60, gap = .22) => ({ grasp: [[0, LOW], [a, LOW], [b, g], [c, g], [d, LOW]], slide: [[0, HIGH], [a, LOW + gap + .06], [b, g + gap], [c, g + gap], [d, HIGH]] });

const clips = {
  // the thrust: weight back over the hind leg, the shaft drawn past the ribs; the front boot goes in, hip and shoulder after it, and the shaft runs through the left fist
  swing1: pike(.70, [W(.15), H(.28)], [
    [.13, { over: .80, sit: [0, -4], up: -2, hips: [1, -30, -6], chest: [-3, -50, 4], head: [2, -4, 0], R: [15, -27, 3], hR: [-.16, .06, .98] }],
    [.28, { over: .34, sit: [0, 3], up: -7, boots: { L: [15, 44, 8] }, hips: [6, 0, 3], chest: [12, -10, -3], head: [4, 0, 0], R: [-15, -19, 27], hR: [-.04, .03, 1] }],
    [.40, { over: .32, chest: [13, -8, -3], R: [-15, -20, 28], hR: [-.04, .01, 1] }]], RUN(.13, .28, .44, .66)),
  // the wheel: once round on his own heels with the spear at the end of both arms, the point a ring at the height of a belt
  swing2: pike(.92, [W(.22), H(.40)], [
    [.16, { over: .74, up: -3, hips: [2, -34, -5], chest: [0, -62, 4], head: [2, -18, 0], R: [-6, -18, 22], hR: [.74, .06, .66] }],
    [.40, { turn: 150, over: .5, up: -5, boots: { L: [18, 16, 10], R: [16, -14, 22] }, hips: [4, 4, 0], chest: [6, 16, -4], head: [3, 24, 0], R: [-13, -20, 27], hR: [.30, .02, .95] }],
    [.62, { turn: 345, over: .55, up: -3, hips: [3, 8, -2], chest: [4, 26, -2], head: [2, 8, 0], R: [-8, -20, 28], hR: [-.60, .06, .80] }]], RUN(.08, .24, .62, .86)),
  // the axe stroke: up on the ball of the front foot, the point far behind him; the whole man folds and the blade comes over the top
  swing3: pike(.98, [W(.27), H(.42)], [
    [.25, { over: .62, up: 3, hips: [-6, -22, -5], chest: [-15, -36, 3], head: [4, -4, 0], R: [-2, 8, 20], hR: [-.10, .86, -.50] }],
    [.35, { over: .42, boots: { L: [15, 36, 8] }, hips: [2, -8, 0], chest: [2, -16, 0], R: [-10, 14, 24], hR: [-.05, .92, .38] }],
    [.43, { over: .30, sit: [0, 3], up: -8, hips: [12, 2, 3], chest: [24, -8, -3], head: [6, 2, 0], R: [-15, -20, 25], hR: [-.02, -.30, .95] }],
    [.58, { chest: [26, -7, -3], R: [-15, -24, 24], hR: [-.02, -.38, .92] }]], RUN(.10, .28, .62, .92)),
  // the cast: the left arm aims, the spear lies back beside his ear; boot, hip, shoulder, and the arm last
  throw: pike(.72, [W(.18), [.30, 'cast']], [
    [.17, { over: .84, sit: [0, -5], hips: [-3, -40, -6], chest: [-12, -62, 7], head: [0, -4, 0], R: [22, 12, -20], eR: [.8, .1, -.6], hR: [-.06, .22, .97], L: [10, 2, 40], hL: [0, .1, 1] }],
    [.30, { over: .28, up: -4, boots: { L: [15, 46, 8] }, hips: [8, 8, 4], chest: [16, 24, -5], head: [3, 2, 0], R: [4, 10, 41], hR: [-.02, .04, 1], L: [20, -26, -8], hL: [.2, -.8, -.4] }],
    [.42, { chest: [20, 34, -5], R: [-10, -14, 38], hR: [-.12, -.20, .97] }]], { one: [[.08, .62]], gone: { R: [.30, .56] } }),
  // the leap: both knees under him, the spear over his head like something he hangs from; at the top he turns it over and comes down behind the point
  leap: pike(.96, [[.12, 'jump'], W(.40), H(.60)], [
    [.10, { over: .5, up: -15, hips: [16, -8, 0], chest: [20, -14, 0], head: [-4, -4, 0], R: [12, -26, 10], hR: [-.40, .60, .69] }],
    [.24, { over: .5, up: 4, hips: [-4, -6, 0], chest: [-10, -10, 0], head: [-6, 0, 0], legs: { L: [.14, -.84, .30, 40], R: [.10, -.90, -.32, 50] }, R: [-4, 25, 18], hR: [-.30, .90, .30] }],
    [.42, { hips: [4, -4, 0], chest: [-14, -8, 0], head: [10, 0, 0], legs: { L: [.16, -.52, .52, 30], R: [.16, -.60, -.10, 50] }, R: [-12, 24, 18], hR: [-.05, -.45, .89] }],
    [.60, { over: .5, up: -14, boots: { L: [18, 26, 10], R: [18, -14, 24] }, hips: [18, 0, 0], chest: [30, -8, 0], head: [2, 0, 0], R: [-15, -16, 26], hR: [0, -.66, .75] }],
    [.72, { up: -13, chest: [30, -7, 0], R: [-15, -18, 26], hR: [0, -.68, .73] }]], RUN(.10, .26, .74, .92)),
  // out of the way: low, the spear along the line he takes
  dash: pike(.52, [W(.02)], [[.12, { over: .34, up: -12, boots: { L: [15, 38, 8], R: [13, -20, 20, 30] }, hips: [14, -10, 0], chest: [28, -18, 0], head: [-8, 0, 0], R: [-10, -20, 24], hR: [-.10, .14, .98] }], [.26, { up: -10, chest: [24, -18, 0] }]], RUN(.02, .12, .28, .48)),
};

/** What leaves the floor. The boots go at .10 or .12 and are down again when the game sets him down (skills/dragoon.js: air); between the two each leap has a figure of its own. All come down behind the point, both fists on the shaft. */
const COIL = { over: .5, up: -16, hips: [18, -8, 0], chest: [24, -14, 0], head: [-6, -4, 0], R: [-6, -26, 18], hR: [-.40, .55, .73] }, STAB = { over: .5, up: -15, boots: { L: [19, 26, 10], R: [19, -15, 26] }, hips: [20, 0, 0], chest: [32, -8, 0], head: [0, 0, 0], R: [-15, -18, 26], hR: [0, -.68, .73] };
const NEAR = (a, b, end) => RUN(.06, a, b, end), fall = (t) => [[t, STAB], [t + .13, { up: -14, chest: [33, -7, 0] }]];
const skills = {
  // straight up like a dart, once round his own length, and down
  Jump: pike(1.02, [[.10, 'jump'], W(.38)], [[.10, COIL],
    [.24, { up: 5, spin: 60, hips: [-6, 0, 0], chest: [-10, 0, 0], head: [-10, 0, 0], legs: { L: [.06, -.97, .04, 60], R: [.05, -.96, -.12, 60] }, R: [-10, 26, 14], hR: [-.10, .98, .10] }],
    [.44, { spin: 360, hips: [6, 0, 0], chest: [4, 0, 0], legs: { L: [.14, -.62, .40, 30], R: [.12, -.76, -.24, 50] }, R: [-12, 22, 20], hR: [0, -.40, .92] }], ...fall(.60)], NEAR(.22, .74, .98)),
  // the dive: headlong over his own belt, the spear going round with him
  'Dragon Dive': pike(1.12, [[.10, 'jump'], W(.44)], [[.10, { ...COIL, up: -18 }],
    [.26, { up: 4, flip: 20, hips: [-10, 0, 0], chest: [-18, 0, 0], legs: { L: [.10, -.90, -.20, 50], R: [.10, -.84, -.38, 50] }, R: [-10, 22, 20], hR: [-.10, .70, .70] }],
    [.44, { flip: 200, hips: [14, 0, 0], chest: [30, 0, 0], head: [20, 0, 0], legs: { L: [.16, -.46, .46, 40], R: [.16, -.42, .40, 40] }, R: [-12, 2, 30], hR: [0, .20, .98] }],
    [.62, { flip: 352, chest: [10, 0, 0], head: [0, 0, 0], legs: { L: [.16, -.66, .40, 20], R: [.16, -.76, -.10, 40] }, R: [-13, 10, 26], hR: [0, -.45, .89] }], ...fall(.70)], NEAR(.24, .84, 1.08)),
  // a stone: knees at the chin, twice over
  'Comet Dive': pike(1.20, [[.10, 'jump'], W(.50)], [[.10, { ...COIL, up: -20, chest: [30, -10, 0] }],
    [.22, { up: 4, flip: 60, hips: [20, 0, 0], chest: [40, 0, 0], head: [24, 0, 0], legs: { L: [.14, -.40, .42, 40], R: [.14, -.38, .40, 40] }, R: [-13, -20, 26], hR: [-.60, .10, .79] }],
    [.60, { flip: 700, chest: [38, 0, 0], head: [16, 0, 0], legs: { L: [.16, -.44, .42, 30], R: [.16, -.42, .38, 30] }, R: [-13, -14, 27], hR: [-.30, -.10, .95] }],
    [.70, { ...STAB, flip: 720, up: -20, hips: [26, 0, 0], chest: [40, -8, 0] }], [.92, { up: -18, chest: [41, -7, 0] }]], NEAR(.20, .92, 1.16)),
  // a drill: flat in the air behind the point, turning about the shaft
  'Storm Dive': pike(1.18, [[.12, 'jump'], W(.46)], [[.12, { ...COIL, chest: [18, -26, 0] }],
    [.28, { up: 6, hips: [0, 0, 0], chest: [-6, 0, 0], legs: { L: [.05, -.97, 0, 60], R: [.05, -.97, -.06, 60] }, R: [-12, 24, 18], hR: [0, .80, .60] }],
    [.42, { flip: 62, spin: 120, hips: [4, 0, 0], chest: [4, 0, 0], head: [-26, 0, 0], legs: { L: [.05, -.97, -.08, 70], R: [.05, -.96, -.12, 70] }, R: [-14, 24, 20], hR: [0, .97, .24] }],
    [.64, { flip: 58, spin: 660, head: [-24, 0, 0] }], [.74, { ...STAB, flip: 0, spin: 720 }], [.88, { up: -14 }]], NEAR(.26, .90, 1.14)),
  // the great one: he lies in the air, turns over backwards at the top and falls on them out of the smoke
  Dragonfall: pike(1.56, [[.12, 'jump'], W(.74)], [[.12, { ...COIL, up: -22, hips: [24, -8, 0], chest: [34, -14, 0] }],
    [.32, { up: 6, flip: -30, hips: [-10, 0, 0], chest: [-22, 0, 0], head: [-12, 0, 0], legs: { L: [.16, -.90, .10, 60], R: [.14, -.88, -.24, 60] }, R: [-10, 24, 16], hR: [-.30, .90, .20] }],
    [.60, { flip: -200, hips: [6, 0, 0], chest: [6, 0, 0], legs: { L: [.18, -.60, .44, 40], R: [.16, -.80, .10, 50] }, R: [-12, 10, 27], hR: [-.60, .20, .77] }],
    [.84, { flip: -356, hips: [-6, 0, 0], chest: [-20, 0, 0], head: [16, 0, 0], legs: { L: [.20, -.56, .46, 20], R: [.16, -.80, -.24, 50] }, R: [-12, 24, 16], hR: [0, .10, .99] }],
    [1.04, { ...STAB, flip: -360, up: -22, hips: [26, 0, 0], chest: [42, -8, 0], hR: [0, -.76, .65] }], [1.24, { up: -21, chest: [43, -7, 0] }]], NEAR(.30, 1.24, 1.50)),
  // a wheel over his left side with the shaft for its spoke
  'Sunfall Lance': pike(1.32, [[.12, 'jump'], W(.54)], [[.12, { ...COIL, hips: [12, -8, 8], chest: [16, -14, 14] }],
    [.32, { up: 5, roll: 60, hips: [0, 0, 6], chest: [-8, 0, 8], legs: { L: [.30, -.88, .06, 50], R: [.36, -.84, -.06, 50] }, R: [-10, 25, 16], hR: [-.20, .97, .14] }],
    [.62, { roll: 320, legs: { L: [.36, -.80, .10, 50], R: [.30, -.82, .06, 50] }, R: [-12, 22, 20], hR: [-.10, .50, .86] }],
    [.86, { ...STAB, roll: 360 }], [1.02, { up: -14, roll: 360 }]], NEAR(.30, 1.02, 1.26)),

  // twice round on his heels, the first ring at the belt, the second over the heads
  'Spear Vortex': pike(1.10, [W(.18), H(.34)], [
    [.15, { over: .72, up: -4, hips: [2, -34, -5], chest: [0, -58, 4], head: [2, -14, 0], R: [-6, -20, 22], hR: [.74, -.06, .66] }],
    [.40, { turn: 260, over: .5, up: -9, boots: { L: [21, 14, 14], R: [20, -12, 24] }, hips: [6, 4, 0], chest: [10, 12, -6], head: [2, 16, 0], R: [-13, -22, 26], hR: [.26, -.10, .96] }],
    [.62, { turn: 540, up: -2, boots: { L: [17, 10, 12], R: [17, -10, 22] }, chest: [-4, 14, 4], R: [-12, 14, 24], hR: [.20, .16, .96] }],
    [.80, { turn: 708, up: -3, chest: [2, 20, -2], R: [-10, -6, 27], hR: [-.50, .08, .86] }]], RUN(.05, .18, .80, 1.06)),
  // the wheel before him: one fist, the arm straight at them, and the shaft goes round in it like a mill
  'Lance Barrier': pike(1.06, [W(.18), H(.30)], [
    [.18, { over: .60, up: -3, boots: { L: [16, 24, 12] }, hips: [2, 6, 2], chest: [2, 14, -2], head: [2, -8, 0], R: [-6, -8, 38], hR: [-.70, .70, .14], L: [24, -30, -10], hL: [.3, -.9, -.2] }],
    [.80, { chest: [4, 16, -2], R: [-6, -6, 39], hR: [-.70, .70, .14] }]], { one: [[.08, .90]], twirl: [[0, 0], [.16, 0], [.80, 1080, 'l'], [.92, 1080]] }),
  // the great cast: the whole man a bow, two steps of run in one, and he is left standing on the front leg with the back one in the air behind him
  Gungnir: pike(1.10, [W(.26), [.42, 'throw']], [
    [.14, { over: .78, sit: [0, -4], hips: [-2, -36, -6], chest: [-8, -56, 7], head: [0, -6, 0], R: [20, 6, -10], eR: [.8, 0, -.6], hR: [-.06, .30, .95], L: [10, 6, 40], hL: [0, .2, 1] }],
    [.30, { over: .84, sit: [0, -7], up: -3, hips: [-8, -48, -8], chest: [-24, -74, 10], head: [4, 0, 0], R: [24, 18, -26], eR: [.8, .3, -.5], hR: [-.06, .34, .94], L: [8, 14, 40], hL: [0, .4, .9] }],
    [.42, { over: .16, up: -3, boots: { L: [14, 58, 6] }, hips: [12, 12, 4], chest: [22, 30, -6], head: [2, 2, 0], R: [2, 16, 40], hR: [-.02, .06, 1], L: [22, -28, -14], hL: [.2, -.8, -.5] }],
    [.58, { over: .08, up: -6, boots: { R: [13, 6, 24, 30] }, hips: [18, 26, 3], chest: [34, 46, -6], R: [-14, -22, 34], hR: [-.20, -.40, .9] }]], { one: [[.06, .94]], gone: { R: [.42, .90] } }),

  // two in one breath: the first from the back leg, high; the second lower, as the shaft comes back only half way
  'Twin Thrust': pike(.86, [W(.06), H(.14), W(.26), H(.36)], [
    [.05, { over: .76, hips: [1, -26, -5], chest: [-2, -44, 4], R: [10, -22, 8], hR: [-.14, .14, .98] }],
    [.14, { over: .46, boots: { L: [15, 32, 8] }, hips: [4, -6, 1], chest: [6, -14, -2], R: [-15, -10, 29], hR: [-.04, .06, 1] }],
    [.25, { over: .58, hips: [3, -16, -1], chest: [2, -30, 1], R: [2, -24, 12], hR: [-.12, .04, .99] }],
    [.36, { over: .28, up: -9, hips: [8, 0, 4], chest: [18, -8, -4], head: [2, 0, 0], R: [-15, -22, 27], hR: [-.03, -.12, .99] }], [.46, { chest: [19, -7, -4], R: [-15, -23, 27] }]], RUN(.05, .15, .50, .80)),
  // four short ones, high, low, high, and one that goes home
  'Lance Flurry': pike(1.0, [W(.05), H(.11), W(.26), W(.41), H(.52)], [
    [.11, { over: .50, boots: { L: [15, 28, 9] }, hips: [3, -10, 0], chest: [4, -18, 0], R: [-14, -6, 28], hR: [-.05, .12, .99] }],
    [.18, { over: .60, chest: [0, -32, 2], R: [0, -20, 15], hR: [-.12, .02, .99] }], [.26, { over: .48, chest: [10, -16, -2], R: [-15, -22, 26], hR: [-.04, -.16, .99] }],
    [.33, { over: .60, chest: [0, -32, 2], R: [0, -16, 15], hR: [-.12, .08, .99] }], [.40, { over: .46, chest: [4, -16, 0], R: [-14, -8, 28], hR: [-.05, .10, .99] }],
    [.45, { over: .66, chest: [-3, -40, 3], R: [6, -24, 8], hR: [-.14, .04, .99] }], [.52, { over: .28, up: -8, boots: { L: [15, 44, 8] }, hips: [8, 0, 3], chest: [16, -8, -3], R: [-15, -18, 28], hR: [-.03, .02, 1] }], [.64, { chest: [17, -7, -3], R: [-15, -19, 28] }]], RUN(.03, .12, .68, .94)),
  // the scythe: low from his right to his left, the hips go first
  'Sweeping Lance': pike(.92, [W(.16), H(.26)], [
    [.14, { over: .74, up: -4, hips: [2, -36, -6], chest: [2, -60, 6], head: [2, -8, 0], R: [-3, -22, 20], hR: [.76, -.16, .62] }],
    [.26, { over: .48, up: -8, boots: { L: [19, 24, 14] }, hips: [6, -2, 0], chest: [14, -8, -4], head: [2, 0, 0], R: [-13, -24, 26], hR: [.14, -.22, .96] }],
    [.38, { over: .34, hips: [6, 12, 4], chest: [14, 34, -6], head: [2, -6, 0], R: [-15, -20, 24], hR: [-.72, -.10, .68] }], [.48, { chest: [12, 38, -6], hR: [-.80, -.04, .58] }]], RUN(.05, .16, .50, .86)),
  // out of the knees and up: the point rises from the grass to over his head and he comes on to his toes under it
  'Skyward Sweep': pike(.98, [W(.18), H(.28)], [
    [.16, { over: .62, up: -13, hips: [12, -20, -4], chest: [24, -30, 4], head: [-6, -2, 0], R: [-6, -26, 20], hR: [.10, -.58, .80] }],
    [.29, { over: .36, up: 3, boots: { L: [15, 32, 8], R: [14, -8, 26, 24] }, hips: [-4, -6, 2], chest: [-10, -12, -3], head: [-6, 0, 0], R: [-12, 10, 27], hR: [-.06, .72, .69] }],
    [.42, { up: 4, chest: [-16, -8, -3], head: [-10, 0, 0], R: [-10, 22, 20], hR: [-.10, .97, .22] }]], RUN(.05, .16, .46, .90)),
  // shoulder, hip and shaft are one ram: he runs it through whatever stands there
  'Phalanx Breaker': pike(.88, [W(.06), H(.22)], [
    [.08, { over: .70, up: -8, hips: [6, -20, -4], chest: [14, -34, 4], R: [8, -24, 8], hR: [-.12, .02, .99] }],
    [.22, { over: .18, up: -11, boots: { L: [14, 60, 6], R: [13, 2, 22, 26] }, hips: [16, -2, 3], chest: [34, -12, -3], head: [-6, 0, 0], R: [-15, -16, 29], hR: [-.03, .04, 1] }],
    [.40, { chest: [36, -10, -3], R: [-15, -17, 29] }]], RUN(.06, .20, .44, .82)),
  // the step with the spear: flat over the ground, the point first, the back leg a tail
  Spearstep: pike(.80, [W(.02), [.10, 'jump']], [
    [.08, { over: .60, up: -10, hips: [10, -16, 0], chest: [20, -26, 0], head: [-6, 0, 0], R: [2, -24, 14], hR: [-.12, 0, .99] }],
    [.20, { up: -6, hips: [16, -8, 0], chest: [36, -12, 0], head: [-10, 0, 0], legs: { L: [.10, -.62, .62, 10], R: [.08, -.66, -.68, 50] }, R: [-15, -10, 29], hR: [-.02, .02, 1] }],
    [.36, { over: .30, up: -9, boots: { L: [15, 40, 8], R: [14, -12, 22] }, hips: [10, -2, 2], chest: [20, -10, -2], head: [0, 0, 0], R: [-15, -18, 27], hR: [-.03, -.02, 1] }]], RUN(.05, .18, .44, .74)),
  // gone sideways like a leaf: one turn about himself with the spear held close, and he stands
  'Wind Step': pike(.78, [W(.04), [.10, 'jump']], [
    [.08, { over: .50, up: -8, hips: [6, -20, 0], chest: [8, -34, 4], R: [2, -20, 18], hR: [-.30, .74, .60] }],
    [.22, { up: 2, turn: 200, hips: [2, 6, 0], chest: [2, 10, 0], legs: { L: [.08, -.90, .20, 40], R: [.06, -.80, -.30, 50] }, R: [-8, -8, 24], hR: [-.24, .90, .36] }],
    [.36, { up: -7, turn: 352, over: .5, boots: { L: [17, 16, 12], R: [16, -12, 24] }, chest: [6, -12, 0], R: [-4, -18, 24], hR: [-.36, .72, .59] }]], { slide: [[0, HIGH], [.10, .20], [.38, .20], [.72, HIGH]] }),
  // he winds himself up out of the floor: one turn from low to high, the point draws the screw
  'Updraft Cyclone': pike(1.02, [W(.10), H(.32)], [
    [.12, { over: .66, up: -13, hips: [8, -28, -4], chest: [18, -46, 6], head: [0, -10, 0], R: [-4, -26, 20], hR: [.60, -.50, .62] }],
    [.32, { turn: 190, over: .5, up: -4, boots: { L: [19, 14, 14], R: [18, -12, 24] }, hips: [2, 4, 0], chest: [2, 6, -2], head: [0, 10, 0], R: [-13, -6, 28], hR: [.16, .20, .97] }],
    [.52, { turn: 350, up: 3, boots: { L: [15, 12, 10], R: [14, -9, 26, 20] }, chest: [-12, -4, 0], head: [-8, 0, 0], R: [-10, 22, 20], hR: [-.10, .95, .30] }]], RUN(.04, .14, .56, .94)),
  // he fills his chest to the belt, stamps, and breathes it out over them; the spear stands beside him in the one fist
  'Dragon Breath': pike(1.74, [W(.17), [.34, 'cast']], [
    [.24, { over: .74, sit: [0, -3], up: 2, hips: [-6, -10, -4], chest: [-24, -14, 2], head: [-16, 0, 0], jaw: [2, 0, 0], R: [18, -20, 16], hR: [-.04, .98, .18], L: [26, -26, -16], hL: [.4, -.8, -.3] }],
    [.38, { over: .30, up: -8, boots: { L: [17, 36, 12] }, hips: [12, -4, 2], chest: [30, -4, -2], head: [-10, 4, 0], R: [18, -22, 18], hR: [0, .98, .16], L: [30, -14, -14], hL: [.7, -.5, -.4] }],
    [.90, { chest: [32, 14, -2], head: [-8, 12, 0] }], [1.36, { chest: [30, -10, -2], head: [-8, -12, 0] }]], { one: [[.06, 1.50]] }),
};
export default { grip1: LOW, grip2: HIGH, stance: { ...fist(70, 74) }, clips, skills, signs: {} };
