// The Dragoon: one spear, two fists, and a man who does not stay on the floor. Every blow is written in the words of dragoon_pike.js and begins and ends in his own stand (../stand/dragoon.js).
import { act, fist } from './kit.js'; import { pikes } from './dragoon_pike.js'; import stand from '../stand/dragoon.js';

/** He as he was made, in metres (his height in cm): leg length, ankles, hip joints, the degrees his boots point, upper arm and forearm. */
const BODY = { tall: 185, LL: .8131, fL: [.1964, .1554, .0004], fR: [-.1964, .1554, -.0004], hL: [.1225, .9574, -.0015], hR: [-.1202, .9566, -.0015], hY: .957, way: [13.5, 14.2], up: .240, fo: .236 }, made = pikes(stand.armed, BODY);
/** The way home is the same for all: the right fist goes out past the hip first and the point rises, then the shaft lies down across him. Straight home it would go through his belly. */
const pike = (dur, ev, keys, o = {}) => { const t = keys.at(-1)[0]; return made(dur, ev, o.one ? keys : [...keys, ...(o.by !== undefined ? o.by || [] : [[t + (dur - t) * .21, { R: [3, -24, 32], hR: [-.12, .16, .98] }]]), [t + (dur - t) * .46, { hips: [1, -10, -2], chest: [4, -24, 1], R: [18, -25, 22], hR: [-.24, .42, .87] }]], o); };
const LOW = -.12, HIGH = .36, W = (t) => [t, 'whoosh'], H = (t) => [t, 'hit'];          // where his fists are on the shaft while he stands

/** The shaft runs forward through both fists: the rear one goes from a to b seconds to its end (g: metres from its middle), so that nothing of it is left behind to go through his belly, and point and reach gain what the rear loses; from c to d it comes back. The left stays `gap` before it. */
const RUN = (a, b, c, d, g = -.70, gap = .24) => ({ grasp: [[0, LOW], [a, LOW], [b, g], [c, g], [d, LOW]], slide: [[0, HIGH], [a, LOW + gap + .06], [b, g + gap], [c, g + gap], [d, HIGH]] });

const clips = {
  // the thrust: weight back over the hind leg, the shaft drawn past the ribs; the front boot goes in, hip and shoulder after it, and the shaft runs through the left fist
  swing1: pike(.84, [W(.15), H(.28)], [
    [.13, { over: .80, sit: [0, -4], up: -2, hips: [1, -30, -6], chest: [-3, -50, 4], head: [2, -4, 0], R: [17, -26, 8], hR: [-.20, .06, .98] }],
    [.28, { over: .34, sit: [0, 3], up: -7, boots: { L: [15, 44, 8] }, hips: [6, 0, 3], chest: [12, -10, -3], head: [4, 0, 0], R: [-15, -19, 27], hR: [-.04, .03, 1] }],
    [.40, { over: .32, chest: [13, -8, -3], R: [-15, -20, 28], hR: [-.04, .01, 1] }]], { ...RUN(.03, .17, .60, .82), by: [[.48, { chest: [6, -10, -2], R: [-8, -8, 36], hR: [-.10, .55, .83] }], [.57, { R: [6, -10, 36], hR: [-.20, .66, .72] }]] /* the point rises first, then the shaft goes past him */, loose: false }),
  // the wheel: once round on his own heels with the spear at the end of both arms, the point a ring at the height of a belt
  swing2: pike(1.02, [W(.34), H(.57)], [
    [.08, { R: [11, -18, 40], hR: [.06, .30, .95] }],
    [.16, { over: .74, up: -3, hips: [2, -34, -5], chest: [0, -56, 4], head: [2, -18, 0], R: [6, -14, 43], hR: [.70, .10, .71] }],
    [.40, { turn: 150, over: .5, up: -5, boots: { L: [18, 16, 10], R: [16, -14, 22] }, hips: [4, 4, 0], chest: [6, 16, -4], head: [3, 24, 0], R: [-13, -20, 27], hR: [.30, .02, .95] }],
    [.56, { turn: 335, over: .55, up: -3, hips: [3, 8, -2], chest: [4, 20, -2], head: [2, 8, 0], R: [-12, -20, 28], hR: [.10, .06, .99] }], [.72, { turn: 354, chest: [2, 16, 0], R: [-12, -20, 32], hR: [-.22, .30, .93] }]], { ...RUN(.01, .11, .62, 1.0), loose: false }),
  // the axe stroke: up on the ball of the front foot, the point far behind him; the whole man folds and the blade comes over the top
  swing3: pike(.98, [W(.27), H(.42)], [
    [.25, { over: .62, up: 3, hips: [-6, -22, -5], chest: [-15, -36, 3], head: [4, -4, 0], R: [-2, 8, 20], hR: [-.10, .86, -.50] }],
    [.35, { over: .42, boots: { L: [15, 36, 8] }, hips: [2, -8, 0], chest: [2, -16, 0], R: [-10, 14, 24], hR: [-.05, .92, .38] }],
    [.43, { over: .30, sit: [0, 3], up: -8, hips: [12, 2, 3], chest: [24, -8, -3], head: [6, 2, 0], R: [-15, -20, 25], hR: [-.02, -.30, .95] }],
    [.58, { chest: [25, -7, -3], R: [-15, -24, 24], hR: [-.02, -.38, .92] }], [.76, { up: -4, chest: [10, -10, -1], R: [-13, -18, 32], hR: [-.10, .24, .97] }]], RUN(.10, .28, .80, .97)),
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
  // struck: the blow goes through him from where it came, the boots stay, both fists keep the shaft
  hurt: made(.54, [], [[.09, { over: .80, sit: [0, -5], hips: [-6, -16, -6], chest: [-18, -30, 8], head: [10, -4, 4], R: [15, -26, 22], hR: [-.44, .76, .48] }], [.22, { over: .74, chest: [-6, -26, 5], head: [4, -4, 0] }]], { loose: false }),
  hurt2: made(.52, [], [[.10, { over: .60, up: -5, hips: [10, -10, -2], chest: [26, -20, -4], head: [14, 0, -4], R: [13, -20, 28], hR: [-.46, .74, .50] }], [.24, { chest: [12, -24, 0], head: [4, -2, 0] }]], { loose: false }),
  hurtB: made(.50, [], [[.09, { over: .44, sit: [0, 5], up: -4, hips: [8, -8, 0], chest: [6, -20, 0], head: [-14, 0, 0], R: [14, -22, 26], hR: [-.46, .72, .52] }], [.24, { chest: [8, -24, 2], head: [0, -2, 0] }]], { loose: false }),
  hurtL: made(.50, [], [[.09, { over: .84, sit: [-3, 0], hips: [0, -18, -8], chest: [2, -38, 16], head: [2, -12, 12], R: [15, -24, 24], hR: [-.40, .76, .50] }], [.24, { chest: [0, -30, 8], head: [2, -6, 4] }]], { loose: false }),
  hurtR: made(.48, [], [[.09, { over: .44, sit: [3, 0], hips: [0, -6, 4], chest: [2, -12, -14], head: [2, 6, -12], R: [14, -24, 26], hR: [-.50, .74, .44] }], [.22, { chest: [0, -20, -5], head: [2, 0, -4] }]], { loose: false }),
  // the shaft before him, and the blow slides off it
  guard: made(.42, [], [[.08, { over: .74, sit: [0, -2], up: -3, hips: [2, -12, -4], chest: [2, -18, 2], head: [6, 0, 0], R: [6, -16, 34], hR: [-.72, .66, .20] }], [.20, { R: [6, -15, 34] }]]),
  // the common signs
  cast: pike(.74, [W(.10), [.20, 'cast']], [[.09, { over: .70, hips: [0, -18, -4], chest: [-4, -30, 4], R: [20, -6, 22], hR: [-.24, .84, .48], L: [18, -18, 20], hL: [.1, .2, .9] }], [.21, { over: .50, up: -6, boots: { L: [15, 22, 10] }, hips: [3, -8, 0], chest: [13, -34, -2], L: [12, 2, 43], hL: [0, .3, .95] }], [.34, { chest: [10, -36, -2], L: [12, 1, 43] }]], { one: [[.04, .60]] }),
  push: pike(.84, [W(.15), [.26, 'cast']], [[.14, { over: .74, sit: [0, -4], hips: [-2, -10, -4], chest: [-4, -14, 2], R: [8, -12, 20], hR: [-.80, .56, .20] }], [.26, { over: .34, up: -7, boots: { L: [16, 34, 10] }, hips: [8, 0, 2], chest: [18, -4, -2], R: [4, -6, 42], hR: [-.84, .50, .20] }], [.40, { chest: [19, -4, -2] }]]),
  raise: pike(.92, [W(.18), [.36, 'cast']], [[.17, { over: .60, up: -6, hips: [6, -10, -2], chest: [14, -16, 2], head: [6, 0, 0], R: [14, -24, 24], hR: [-.36, .78, .50], L: [18, -26, 24], hL: [0, -.4, .9] }], [.36, { over: .56, up: 3, hips: [-4, -8, -2], chest: [-14, -12, 3], head: [-10, 0, 0], R: [14, 28, 18], hR: [-.12, .98, .14], L: [26, 22, 16], hL: [.4, .9, .2] }], [.52, { chest: [-15, -10, 3] }]], { one: [[.05, .74]] }),
  slam: pike(.98, [W(.20), [.34, 'cast']], [[.19, { over: .58, up: 3, hips: [-4, -10, -2], chest: [-12, -14, 3], R: [16, 8, 24], hR: [-.02, .99, .10] }], [.34, { over: .50, up: -10, boots: { L: [18, 18, 14] }, hips: [8, -4, 0], chest: [18, -8, 0], head: [2, 0, 0], R: [14, -22, 28], hR: [-.02, .99, .08] }], [.50, { up: -9, chest: [18, -8, 0] }]], { one: [[.10, .80]] }),
  roar: pike(1.20, [[.19, 'roar'], [.34, 'cast']], [[.15, { over: .66, hips: [-4, -8, -3], chest: [-16, -10, 3], head: [-10, 0, 0], R: [18, -22, 16], hR: [-.14, .95, .28], L: [22, -20, 6], hL: [.4, -.3, .8] }], [.34, { over: .46, up: -5, boots: { L: [18, 24, 14] }, hips: [6, -2, 0], chest: [16, -4, 0], head: [-18, 0, 0], jaw: [20, 0, 0], R: [24, 8, 22], hR: [-.10, .97, .20], L: [30, -10, 10], hL: [.6, -.2, .7] }], [.74, { chest: [18, 0, 0], jaw: [22, 0, 0] }]], { one: [[.05, 1.02]] }),
  // out of the way: low, the spear along the line he takes
  // ---- the quiet ones. He plants the spear, lays both fists on it and his forehead against them; nobody has seen him kneel
  pray: pike(2.2, [[.90, 'cast']], [
    [.42, { over: .56, up: -1, hips: [2, -4, -1], chest: [6, -6, 0], head: [12, 0, 0], R: [-4, -8, 31], hR: [-.04, .99, .08] }],
    [.92, { up: -3, hips: [5, -2, 0], chest: [15, -3, 0], head: [22, 0, 0], R: [-6, 0, 30], hR: [-.03, .99, .12] }],
    [1.50, { up: -2, chest: [12, -4, 1], head: [17, 0, 0], R: [-6, -2, 30], hR: [-.03, .99, .10] }]]),
  // the left hand to his mouth, the head goes back, the shaft leans in his other arm
  drink: pike(.80, [[.30, 'cast']], [
    [.24, { over: .74, hips: [-2, -8, -4], chest: [-6, -14, 4], head: [-8, -4, 0], R: [17, -26, 17], hR: [-.10, .97, .20], L: [-15, 13, 20], eL: [.9, -.5, .1], hL: [-.50, .66, .56] }],
    [.46, { chest: [-10, -12, 4], head: [-20, -2, 0], L: [-16, 17, 17], eL: [.95, -.2, .2], hL: [-.55, .80, .24] }]], { one: [[.05, .56]], by: [[.58, { chest: [0, -14, 2], R: [20, -20, 32], hR: [-.24, .84, .48] }]] }),
  // the storm: the game turns him, his boots tread round, the shaft lies level at the end of both arms and breathes up and down
  whirl: pike(.56, [], [
    [0, { over: .56, up: -4, boots: { L: [17, 12, 12], R: [16, -9, 24] }, hips: [2, -16, 4], chest: [2, -30, 8], head: [0, -10, -4], R: [-6, -16, 35], hR: [.86, .05, .51] }],
    [.28, { over: .44, up: -3, boots: { L: [16, -6, 18], R: [16, 12, 16] }, hips: [0, -6, -4], chest: [-2, -18, -5], head: [0, 2, 3], R: [-6, -10, 35], hR: [.88, .16, .45] }]], { loop: true, fade: .12 }),
  // he leans on the point as on a door that wants to come open
  channel: Object.assign(pike(1.0, [[.10, 'cast']], [
    [0, { over: .40, up: -5, boots: { L: [15, 28, 8], R: [16, -14, 28] }, hips: [5, -4, 2], chest: [10, -12, -2], head: [0, 0, 0], R: [-13, -16, 28], hR: [-.03, .10, .99] }],
    [.50, { up: -6, hips: [6, -5, 2], chest: [13, -14, -1], R: [-13, -14, 30], hR: [-.02, .13, .99] }]], { loop: true, fade: .14, grasp: [[0, -.70]], slide: [[0, -.44]] }), { stay: true }),
  // up again: hand over hand along the planted shaft
  wake: pike(2.6, [], [
    [0, { R: [4, 4, 37], hR: [-.06, .99, .06], L: [8, -34, 22] }], [.90, { R: [4, 0, 37], hR: [-.06, .99, .06], L: [4, -34, 24] }], [1.70, { R: [8, -14, 33], hR: [-.10, .98, .14], L: [10, -36, 14] }],
    [2.30, { R: [15, -28, 22], hR: [-.30, .84, .44], L: [6, -26, 26] }], [2.60, { R: [15, -29, 21], hR: [-.40, .78, .48], L: [0, -20, 32] }]], { body: ['rogue/impact-all-fours', [[0, .04], [.70, .30], [1.30, .70], [1.80, .95], [2.20, 1.03], [2.60, 1.08]], [[0, [0, 0, 0]], [2.6, [0, 0, 0]]]], one: [[0, 2.45]], out: .5, fade: .05 }),
  // shot out of the sky at last: he looks up at where he came from and goes over backwards; the spear goes its own way
  die: act('arcanesorcerer/death-stargazer', [[0, .04], [.40, .44], [.90, .88], [1.20, 1.12], [1.43, 1.34], [2.10, 2.14]], [[1.43, 'fall']], { hold: true, full: true, fade: .10, drops: .74 }),
  die2: act('paladin/death', [[0, .04], [.50, .50], [1.05, 1.10], [1.60, 1.62], [2.20, 2.24]], [[1.60, 'fall']], { hold: true, full: true, fade: .10, drops: .90 }),
  // the spear over the shoulder and down along the spine; out: one pull, and the shaft drops into the other hand
  stow: act('axe/disarm-over-shoulder', [[0, .08], [.20, .34], [.42, .66], [.60, .92], [.92, 1.44]], [], { fade: .10, out: .34, turns: .42, stows: { R: [.275, .58], L: [.275, .58] }, keys: [[.18, { aR: [.78, -.10, .62], fR: [.16, .92, .36], hR: [.10, .98, .16], chest: [2, 6, 0] }], [.38, { aR: [.78, .54, .32], fR: [-.30, .70, -.64], hR: [-.06, .99, -.12], chest: [-5, -8, 0] }], [.52, { aR: [.78, .54, .30], fR: [-.32, .66, -.68], hR: [-.06, .99, -.12], chest: [-5, -8, 0] }], [.70, { aR: [.84, -.40, .36], fR: [.10, .20, .97], hR: [.0, .10, .99] }], [.92, { aR: null, fR: null, hR: null, aL: null, fL: null, hL: null, chest: [0, 0, 0] }]] }),
  fetch: act('paladin/overback2', [[0, .86], [.18, 1.02], [.34, 1.20], [.58, 1.50]], [[.18, 'whoosh']], { fade: .10, out: .34, turns: .18, fetches: { R: [.035, .34], L: [.035, .34] }, keys: [[.10, { aR: [.82, .54, .20], fR: [-.10, .84, -.54], hR: [.10, .99, -.10], chest: [-4, -8, 0] }], [.18, { aR: [.80, .54, .26], fR: [-.24, .76, -.60], hR: [-.04, .99, -.10], chest: [-5, -8, 0] }], [.34, { aR: [.76, .0, .65], fR: [.10, .80, .59], hR: [-.10, .97, .22], aL: [.30, -.60, .74], fL: [-.40, .10, .91], chest: [3, 0, 0] }], [.58, { aR: [.46, -.85, .24], fR: [.10, -.34, .94], hR: [-.62, .70, .36], aL: null, fL: null, chest: [0, 0, 0] }]] }),
  dash: pike(.60, [W(.02)], [[.12, { over: .34, up: -12, boots: { L: [15, 38, 8], R: [13, -20, 20, 30] }, hips: [14, -10, 0], chest: [24, -18, 0], head: [-8, 0, 0], R: [-13, -20, 27], hR: [-.10, .14, .98] }], [.26, { up: -10, chest: [24, -18, 0] }]], RUN(.02, .12, .40, .58)),
};

/** What leaves the floor. The boots go at .10 or .12 and are down again when the game sets him down (skills/dragoon.js: air); between the two each leap has a figure of its own. All come down behind the point, both fists on the shaft. */
const COIL = { over: .5, up: -16, hips: [18, -8, 0], chest: [24, -14, 0], head: [-6, -4, 0], R: [-6, -26, 18], hR: [-.40, .55, .73] }, STAB = { over: .5, up: -15, boots: { L: [19, 26, 10], R: [19, -15, 26] }, hips: [20, 0, 0], chest: [32, -8, 0], head: [0, 0, 0], R: [-15, -18, 26], hR: [0, -.68, .73] };
const NEAR = (a, b, end) => RUN(.06, a, b, end), fall = (t) => [[t, STAB], [t + .13, { up: -14, chest: [33, -7, 0] }]];
const skills = {
  // straight up like a dart, once round his own length, and down
  Jump: pike(1.02, [[.10, 'jump'], W(.38)], [[.10, COIL],
    [.24, { up: 5, spin: 60, hips: [-6, 0, 0], chest: [-10, 0, 0], head: [-10, 0, 0], legs: { L: [.06, -.97, .04, 60], R: [.05, -.96, -.12, 60] }, R: [-10, 26, 14], hR: [-.10, .98, .10] }],
    [.44, { spin: 360, hips: [6, 0, 0], chest: [4, 0, 0], legs: { L: [.14, -.62, .40, 30], R: [.12, -.76, -.24, 50] }, R: [-12, 22, 20], hR: [0, -.40, .92] }], ...fall(.60)], NEAR(.22, .84, 1.0)),
  // the dive: headlong over his own belt, the spear going round with him
  'Dragon Dive': pike(1.12, [[.10, 'jump'], W(.44)], [[.10, { ...COIL, up: -18 }],
    [.26, { up: 4, flip: 20, hips: [-10, 0, 0], chest: [-18, 0, 0], legs: { L: [.10, -.90, -.20, 50], R: [.10, -.84, -.38, 50] }, R: [-10, 22, 20], hR: [-.10, .70, .70] }],
    [.44, { flip: 200, hips: [14, 0, 0], chest: [30, 0, 0], head: [20, 0, 0], legs: { L: [.16, -.46, .46, 40], R: [.16, -.42, .40, 40] }, R: [-12, 2, 30], hR: [0, .20, .98] }],
    [.62, { flip: 352, chest: [10, 0, 0], head: [0, 0, 0], legs: { L: [.16, -.66, .40, 20], R: [.16, -.76, -.10, 40] }, R: [-13, 10, 26], hR: [0, -.45, .89] }], ...fall(.70)], NEAR(.24, .92, 1.10)),
  // a stone: knees at the chin, twice over
  'Comet Dive': pike(1.20, [[.10, 'jump'], W(.50)], [[.10, { ...COIL, up: -20, chest: [30, -10, 0] }],
    [.22, { up: 4, flip: 60, hips: [20, 0, 0], chest: [40, 0, 0], head: [24, 0, 0], legs: { L: [.14, -.40, .42, 40], R: [.14, -.38, .40, 40] }, R: [-13, -20, 26], hR: [-.60, .10, .79] }],
    [.60, { flip: 700, chest: [38, 0, 0], head: [16, 0, 0], legs: { L: [.16, -.44, .42, 30], R: [.16, -.42, .38, 30] }, R: [-13, -14, 27], hR: [-.30, -.10, .95] }],
    [.70, { ...STAB, flip: 720, up: -20, hips: [26, 0, 0], chest: [40, -8, 0] }], [.92, { up: -18, chest: [41, -7, 0] }]], NEAR(.20, .92, 1.16)),
  // a drill: flat in the air behind the point, turning about the shaft
  'Storm Dive': pike(1.18, [[.12, 'jump'], W(.46)], [[.12, { ...COIL, chest: [18, -26, 0] }],
    [.28, { up: 6, hips: [0, 0, 0], chest: [-6, 0, 0], legs: { L: [.05, -.97, 0, 60], R: [.05, -.97, -.06, 60] }, R: [-12, 24, 18], hR: [0, .80, .60] }],
    [.42, { flip: 62, spin: 120, hips: [4, 0, 0], chest: [4, 0, 0], head: [-26, 0, 0], legs: { L: [.05, -.97, -.08, 70], R: [.05, -.96, -.12, 70] }, R: [-14, 24, 20], hR: [0, .97, .24] }],
    [.64, { flip: 58, spin: 660, head: [-24, 0, 0] }], [.74, { ...STAB, flip: 0, spin: 720 }], [.88, { up: -14 }]], NEAR(.14, .98, 1.16)),
  // the great one: he lies in the air, turns over backwards at the top and falls on them out of the smoke
  Dragonfall: pike(1.74, [[.12, 'jump'], W(.74)], [[.12, { ...COIL, up: -22, hips: [24, -8, 0], chest: [34, -14, 0] }],
    [.32, { up: 6, flip: -30, hips: [-10, 0, 0], chest: [-22, 0, 0], head: [-12, 0, 0], legs: { L: [.16, -.90, .10, 60], R: [.14, -.88, -.24, 60] }, R: [-10, 24, 16], hR: [-.30, .90, .20] }],
    [.60, { flip: -200, hips: [6, 0, 0], chest: [6, 0, 0], legs: { L: [.18, -.60, .44, 40], R: [.16, -.80, .10, 50] }, R: [-12, 10, 27], hR: [-.60, .20, .77] }],
    [.84, { flip: -356, hips: [-6, 0, 0], chest: [-20, 0, 0], head: [16, 0, 0], legs: { L: [.20, -.56, .46, 20], R: [.16, -.80, -.24, 50] }, R: [-12, 24, 16], hR: [0, .10, .99] }],
    [1.04, { ...STAB, flip: -360, up: -22, hips: [26, 0, 0], chest: [42, -8, 0], hR: [0, -.76, .65] }], [1.24, { up: -21, chest: [43, -7, 0] }]], NEAR(.30, 1.36, 1.68)),
  // a wheel over his left side with the shaft for its spoke
  'Sunfall Lance': pike(1.32, [[.12, 'jump'], W(.54)], [[.12, { ...COIL, hips: [12, -8, 8], chest: [16, -14, 14] }],
    [.32, { up: 5, roll: 60, hips: [0, 0, 6], chest: [-8, 0, 8], legs: { L: [.30, -.88, .06, 50], R: [.36, -.84, -.06, 50] }, R: [-10, 25, 16], hR: [-.20, .97, .14] }],
    [.62, { roll: 320, legs: { L: [.36, -.80, .10, 50], R: [.30, -.82, .06, 50] }, R: [-12, 22, 20], hR: [-.10, .50, .86] }],
    [.86, { ...STAB, roll: 360 }], [1.02, { up: -14, roll: 360 }]], NEAR(.30, 1.02, 1.26)),

  // twice round on his heels, the first ring at the belt, the second over the heads
  'Spear Vortex': pike(1.10, [W(.18), H(.34)], [
    [.15, { over: .72, up: -4, hips: [2, -34, -5], chest: [0, -58, 4], head: [2, -14, 0], R: [-4, -16, 38], hR: [.74, -.04, .66] }],
    [.40, { turn: 260, over: .5, up: -9, boots: { L: [21, 14, 14], R: [20, -12, 24] }, hips: [6, 4, 0], chest: [10, 12, -6], head: [2, 16, 0], R: [-15, -20, 29], hR: [.22, .0, .97] }],
    [.62, { turn: 540, up: -2, boots: { L: [17, 10, 12], R: [17, -10, 22] }, chest: [-4, 14, 4], R: [-12, 14, 24], hR: [.20, .16, .96] }],
    [.80, { turn: 708, up: -3, chest: [2, 20, -2], R: [-10, -6, 27], hR: [-.50, .08, .86] }]], RUN(0, .07, .80, 1.06)),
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
    [.05, { over: .76, hips: [1, -26, -5], chest: [-2, -44, 4], R: [17, -24, 10], hR: [-.20, .12, .97] }],
    [.14, { over: .46, boots: { L: [15, 32, 8] }, hips: [4, -6, 1], chest: [6, -14, -2], R: [-15, -10, 29], hR: [-.04, .06, 1] }],
    [.25, { over: .58, hips: [3, -16, -1], chest: [2, -30, 1], R: [6, -22, 24], hR: [-.18, .04, .98] }],
    [.36, { over: .28, up: -9, hips: [8, 0, 4], chest: [18, -8, -4], head: [2, 0, 0], R: [-15, -22, 27], hR: [-.03, -.12, .99] }], [.46, { chest: [19, -7, -4], R: [-15, -23, 27] }]], RUN(.02, .11, .63, .84)),
  // four short ones, high, low, high, and one that goes home
  'Lance Flurry': pike(1.0, [W(.05), H(.11), W(.26), W(.41), H(.52)], [
    [.11, { over: .50, boots: { L: [15, 28, 9] }, hips: [3, -10, 0], chest: [4, -18, 0], R: [-14, -6, 28], hR: [-.05, .12, .99] }],
    [.18, { over: .60, chest: [0, -32, 2], R: [4, -18, 26], hR: [-.18, .02, .98] }], [.26, { over: .48, chest: [10, -16, -2], R: [-15, -22, 26], hR: [-.04, -.16, .99] }],
    [.33, { over: .60, chest: [0, -32, 2], R: [4, -14, 26], hR: [-.18, .08, .98] }], [.40, { over: .46, chest: [4, -16, 0], R: [-14, -8, 28], hR: [-.05, .10, .99] }],
    [.45, { over: .66, chest: [-3, -40, 3], R: [12, -22, 20], hR: [-.20, .04, .98] }], [.52, { over: .28, up: -8, boots: { L: [15, 44, 8] }, hips: [8, 0, 3], chest: [16, -8, -3], R: [-15, -18, 28], hR: [-.03, .02, 1] }], [.64, { chest: [17, -7, -3], R: [-15, -19, 28] }]], RUN(.01, .09, .74, .96)),
  // the scythe: low from his right to his left, the hips go first
  'Sweeping Lance': pike(.92, [W(.16), H(.26)], [
    [.14, { over: .74, up: -4, hips: [2, -36, -6], chest: [2, -60, 6], head: [2, -8, 0], R: [-3, -18, 37], hR: [.76, -.16, .62] }],
    [.26, { over: .48, up: -8, boots: { L: [19, 24, 14] }, hips: [6, -2, 0], chest: [14, -8, -4], head: [2, 0, 0], R: [-13, -24, 26], hR: [.14, -.22, .96] }],
    [.38, { over: .34, hips: [6, 12, 4], chest: [14, 34, -6], head: [2, -6, 0], R: [-15, -20, 24], hR: [-.72, -.10, .68] }], [.48, { chest: [12, 38, -6], hR: [-.80, -.04, .58] }]], RUN(.05, .16, .50, .86)),
  // out of the knees and up: the point rises from the grass to over his head and he comes on to his toes under it
  'Skyward Sweep': pike(.98, [W(.18), H(.28)], [
    [.16, { over: .62, up: -13, hips: [12, -20, -4], chest: [24, -30, 4], head: [-6, -2, 0], R: [4, -24, 30], hR: [.10, -.52, .85] }],
    [.29, { over: .36, up: 3, boots: { L: [15, 32, 8], R: [14, -8, 26, 24] }, hips: [-4, -6, 2], chest: [-10, -12, -3], head: [-6, 0, 0], R: [-12, 10, 27], hR: [-.06, .72, .69] }],
    [.42, { up: 4, chest: [-14, -8, -3], head: [-10, 0, 0], R: [-8, 20, 26], hR: [-.10, .94, .32] }], [.56, { up: 0, chest: [-4, -12, -2], R: [8, -8, 42], hR: [-.10, .66, .74] }]], { ...RUN(.05, .16, .76, .96), by: [[.70, { chest: [0, -18, 0], R: [14, -14, 40], hR: [-.30, .62, .72] }]] }),
  // shoulder, hip and shaft are one ram: he runs it through whatever stands there
  'Phalanx Breaker': pike(.88, [W(.06), H(.22)], [
    [.08, { over: .70, up: -8, hips: [6, -20, -4], chest: [14, -34, 4], R: [8, -24, 8], hR: [-.12, .02, .99] }],
    [.22, { over: .18, up: -11, boots: { L: [14, 60, 6], R: [13, 2, 22, 26] }, hips: [16, -2, 3], chest: [34, -12, -3], head: [-6, 0, 0], R: [-15, -16, 29], hR: [-.03, .04, 1] }],
    [.40, { chest: [36, -10, -3], R: [-15, -17, 29] }]], RUN(.06, .20, .44, .82)),
  // the step with the spear: flat over the ground, the point first, the back leg a tail
  Spearstep: pike(.80, [W(.02), [.10, 'jump']], [
    [.08, { over: .60, up: -10, hips: [10, -16, 0], chest: [20, -26, 0], head: [-6, 0, 0], R: [2, -24, 14], hR: [-.12, 0, .99] }],
    [.20, { up: -6, hips: [16, -8, 0], chest: [36, -12, 0], head: [-10, 0, 0], legs: { L: [.10, -.62, .62, 10], R: [.08, -.66, -.68, 50] }, R: [-15, -10, 29], hR: [-.02, .02, 1] }],
    [.36, { over: .30, up: -9, boots: { L: [15, 40, 8], R: [14, -12, 22] }, hips: [10, -2, 2], chest: [20, -10, -2], head: [0, 0, 0], R: [-15, -18, 27], hR: [-.03, -.02, 1] }]], RUN(.03, .14, .57, .78)),
  // gone sideways like a leaf: one turn about himself with the spear held close, and he stands
  'Wind Step': pike(.78, [W(.04), [.10, 'jump']], [
    [.08, { over: .50, up: -8, hips: [6, -20, 0], chest: [8, -34, 4], R: [2, -20, 18], hR: [-.30, .74, .60] }],
    [.22, { up: 2, turn: 200, hips: [2, 6, 0], chest: [2, 10, 0], legs: { L: [.08, -.90, .20, 40], R: [.06, -.80, -.30, 50] }, R: [-2, -6, 32], hR: [-.24, .92, .24] }],
    [.36, { up: -7, turn: 352, over: .5, boots: { L: [17, 16, 12], R: [16, -12, 24] }, chest: [6, -12, 0], R: [-4, -18, 24], hR: [-.36, .72, .59] }]], { slide: [[0, HIGH], [.10, .20], [.38, .20], [.72, HIGH]] }),
  // he winds himself up out of the floor: one turn from low to high, the point draws the screw
  'Updraft Cyclone': pike(1.02, [W(.10), H(.32)], [
    [.12, { over: .66, up: -13, hips: [8, -28, -4], chest: [18, -46, 6], head: [0, -10, 0], R: [-2, -20, 36], hR: [.62, -.42, .66] }],
    [.32, { turn: 190, over: .5, up: -4, boots: { L: [19, 14, 14], R: [18, -12, 24] }, hips: [2, 4, 0], chest: [2, 6, -2], head: [0, 10, 0], R: [-15, -6, 31], hR: [.12, .24, .96] }],
    [.52, { turn: 350, up: 3, boots: { L: [15, 12, 10], R: [14, -9, 26, 20] }, chest: [-12, -4, 0], head: [-8, 0, 0], R: [-10, 22, 20], hR: [-.10, .95, .30] }]], RUN(0, .07, .56, .94)),
  // he fills his chest to the belt, stamps, and breathes it out over them; the spear stands beside him in the one fist
  'Dragon Breath': pike(1.74, [W(.17), [.34, 'cast']], [
    [.24, { over: .74, sit: [0, -3], up: 2, hips: [-6, -10, -4], chest: [-24, -14, 2], head: [-16, 0, 0], jaw: [2, 0, 0], R: [18, -20, 16], hR: [-.04, .98, .18], L: [26, -26, -16], hL: [.4, -.8, -.3] }],
    [.38, { over: .30, up: -8, boots: { L: [17, 36, 12] }, hips: [12, -4, 2], chest: [30, -4, -2], head: [-10, 4, 0], R: [18, -22, 18], hR: [0, .98, .16], L: [30, -14, -14], hL: [.7, -.5, -.4] }],
    [.90, { chest: [32, 14, -2], head: [-8, 12, 0] }], [1.36, { chest: [30, -10, -2], head: [-8, -12, 0] }]], { one: [[.06, 1.50]] }),
  // ---- the signs. The spear is his staff of office as well: planted, raised, laid across, let go of
  // thrown with a screw: it turns about its own length as it leaves him, the arm follows it down
  'Spiral Lance': pike(.86, [W(.12), [.24, 'throw']], [
    [.12, { over: .80, sit: [0, -4], hips: [-2, -34, -5], chest: [-8, -58, 8], head: [0, -4, 0], R: [24, -4, -14], eR: [.8, -.2, -.5], hR: [-.10, .10, .99], L: [12, -4, 38], hL: [0, 0, 1] }],
    [.24, { over: .30, up: -6, boots: { L: [15, 42, 8] }, hips: [8, 6, 3], chest: [14, 24, -6], R: [0, -2, 42], hR: [0, .02, 1], L: [22, -26, -10], hL: [.3, -.8, -.4] }],
    [.36, { chest: [22, 36, -8], R: [-16, -20, 34], hR: [-.3, -.3, .9] }]], { one: [[.05, .74]], twirl: [[0, 0], [.12, 0], [.24, 180, 'l'], [.86, 360]], gone: { R: [.24, .66] } }),
  // three from the sky: the free hand draws them down, the spear shows them where
  'Dragonfall Javelins': pike(1.02, [W(.18), [.36, 'cast']], [
    [.18, { over: .60, up: 2, hips: [-4, -10, -3], chest: [-16, -14, 4], head: [-14, 0, 0], R: [18, -22, 14], hR: [-.05, .98, .20], L: [12, 34, 22], hL: [.1, .9, .3] }],
    [.36, { over: .36, up: -7, boots: { L: [16, 32, 10] }, hips: [8, -2, 2], chest: [18, -20, -2], head: [2, 0, 0], R: [20, -22, 14], hR: [-.05, .97, .22], L: [8, -6, 42], hL: [0, -.5, .9] }],
    [.56, { chest: [20, -22, -2], L: [8, -10, 41] }]], { one: [[.06, .84]] }),
  // light as a feather: up on his toes, both arms wide, the spear lies out level like the pole of a dancer on a rope
  'Feather Fall': pike(1.10, [W(.18), [.36, 'cast']], [
    [.18, { over: .54, up: -6, hips: [6, -8, 0], chest: [12, -12, 0], head: [6, 0, 0], R: [16, -26, 18], hR: [-.30, .60, .74], L: [16, -26, 20], hL: [0, -.6, .8] }],
    [.40, { over: .52, up: 6, boots: { L: [11, 8, 10, 26], R: [11, -5, 20, 26] }, hips: [-3, -4, 0], chest: [-12, -4, 0], head: [-10, 0, 0], R: [36, 10, 14], hR: [.94, .20, .28], L: [38, 12, 10], hL: [.95, .2, .2] }],
    [.62, { chest: [-13, -3, 2], R: [37, 6, 14], L: [39, 8, 10] }]], { one: [[.06, .92]], grasp: [[0, LOW], [.10, LOW], [.28, -.66], [.70, -.66], [.96, LOW]] }),
  // the hide of the wyrm: both forearms before the breast, chin down, the shaft upright between him and them; then he opens and it is on him
  'Wyrm Scale': pike(1.14, [W(.21), [.42, 'cast']], [
    [.22, { over: .60, up: -7, hips: [6, -8, -2], chest: [16, -12, 2], head: [10, 0, 0], R: [-10, -14, 32], hR: [-.02, .99, .08] }],
    [.42, { over: .52, up: 1, boots: { L: [21, 14, 16] }, hips: [-2, -2, 0], chest: [-14, -4, 0], head: [-4, 0, 0], R: [22, -14, 22], hR: [-.10, .97, .20], L: [30, -14, 16], hL: [.6, .3, .7] }],
    [.66, { chest: [-15, -2, 0], R: [23, -15, 21], L: [31, -16, 15] }]], { one: [[.26, .96]] }),
  // paid with his own: the palm goes along the edge of the blade and is shown to them, dripping
  'Blood Pact': pike(1.12, [W(.21), [.42, 'cast']], [
    [.20, { over: .64, hips: [2, -10, -4], chest: [8, 4, 4], head: [14, 10, 0], R: [6, -22, 26], hR: [-.46, .62, .64], L: [-6, -4, 32], hL: [-.4, .5, .7] }],
    [.32, { chest: [6, -6, 2], head: [12, 14, 0], R: [10, -24, 24], L: [8, -20, 32], hL: [.2, -.3, .9] }],
    [.44, { over: .44, up: -2, boots: { L: [16, 24, 12] }, hips: [0, 2, 1], chest: [-4, -22, -2], head: [0, 0, 0], R: [18, -26, 10], hR: [-.20, .90, .38], L: [16, 8, 40], hL: [0, .9, .4] }],
    [.68, { chest: [-3, -24, -2], L: [16, 6, 41] }]], { one: [[.10, .94]] }),
  // two fingers to the lips, a look into the clouds, and the arm goes out for it to land on
  'Wyvern Familiar': pike(1.06, [W(.18), [.36, 'cast']], [
    [.18, { over: .66, hips: [-1, -8, -5], chest: [-4, -8, 5], head: [-12, 6, 0], R: [18, -26, 14], hR: [-.16, .94, .30], L: [-14, 8, 20], hL: [-.6, .7, .3] }],
    [.36, { over: .60, up: 1, hips: [-2, 4, -4], chest: [-8, 20, 6], head: [-16, 20, 0], L: [40, 8, 12], hL: [.95, .1, .3] }],
    [.62, { chest: [-7, 22, 5], head: [-10, 26, 0], L: [40, 4, 13] }]], { one: [[.05, .88]] }),
  // the bellow: a breath from the heels, then the whole man leans into it, fists apart
  'Wyrmfear Bellow': pike(1.26, [[.32, 'roar'], [.42, 'cast']], [
    [.24, { over: .70, sit: [0, -4], up: 1, hips: [-6, -8, -4], chest: [-24, -10, 3], head: [-18, 0, 0], R: [20, -18, 12], hR: [-.10, .97, .20], L: [24, -18, -4], hL: [.4, -.4, .8] }],
    [.42, { over: .34, up: -10, boots: { L: [21, 34, 16] }, hips: [12, -2, 2], chest: [30, -4, -2], head: [-20, 0, 0], jaw: [22, 0, 0], R: [30, -24, 4], hR: [.10, .97, .22], L: [32, -24, 0], hL: [.6, -.6, .5] }],
    [.86, { chest: [32, 2, -2], head: [-20, 4, 0], jaw: [24, 0, 0] }]], { one: [[.06, 1.08]] }),
  // the butt end leads and the point cracks after it like a whip
  'Flame Lash': pike(.92, [W(.17), H(.27)], [
    [.15, { over: .72, hips: [0, -30, -5], chest: [-6, -46, 8], head: [2, -6, 0], R: [16, 14, 12], hR: [.52, .72, -.46] }],
    [.27, { over: .38, up: -6, boots: { L: [16, 30, 10] }, hips: [6, 6, 2], chest: [12, 18, -8], R: [-6, -8, 40], hR: [-.30, -.06, .95], L: [24, -26, -8], hL: [.4, -.8, -.3] }],
    [.40, { over: .32, chest: [14, 36, -10], R: [-22, -18, 30], hR: [-.90, -.30, .32] }]], { one: [[.05, .74]], grasp: [[0, LOW], [.05, LOW], [.20, -.66], [.44, -.66], [.76, LOW]] }),
  // they come up out of the ground on both sides of him: the spear is stamped down, the free hand lifts them
  'Serpent Escort': pike(1.02, [W(.18), [.36, 'cast']], [
    [.18, { over: .58, up: 1, hips: [-2, -10, -3], chest: [-6, -14, 3], R: [18, -4, 20], hR: [-.04, .99, .10], L: [18, -28, 24], hL: [.1, -.4, .9] }],
    [.36, { over: .50, up: -8, boots: { L: [19, 16, 14] }, hips: [6, -4, 0], chest: [14, -8, 0], head: [4, 0, 0], R: [18, -24, 20], hR: [-.02, .99, .08], L: [24, 0, 34], hL: [.3, .8, .5] }],
    [.60, { up: -5, chest: [6, -6, 0], R: [18, -22, 20], L: [26, 14, 30], hL: [.3, .9, .3] }]], { one: [[.05, .84]] }),
  // both fists on the shaft, the point into the ground before him, and all round it the fire goes out
  'Bloodfire Nova': pike(1.04, [W(.18), [.36, 'cast']], [
    [.19, { over: .54, up: 5, boots: { L: [16, 12, 12, 16] }, hips: [-6, -4, 0], chest: [-16, -8, 0], head: [-8, 0, 0], R: [-12, 22, 24], hR: [-.10, -.30, .95] }],
    [.36, { over: .50, up: -13, boots: { L: [21, 18, 18], R: [20, -12, 26] }, hips: [16, 0, 0], chest: [32, -4, 0], head: [-8, 0, 0], R: [-15, -12, 32], hR: [-.02, -.93, .36] }],
    [.58, { chest: [33, -4, 0], R: [-15, -13, 32] }]], RUN(.08, .24, .82, 1.02)),
  // the dragon takes him over: he folds up over the shaft, and stands up twice as large
  Dragonsoul: pike(1.40, [[.46, 'roar'], [.56, 'cast']], [
    [.30, { over: .52, up: -14, boots: { L: [19, 16, 16] }, hips: [14, -4, 0], chest: [32, -6, 0], head: [18, 0, 0], R: [2, -14, 41], hR: [-.16, .96, .10] }], [.42, { R: [22, 0, 30], hR: [.10, .97, .10] }],
    [.56, { over: .50, up: 5, boots: { R: [19, -10, 26] }, hips: [-6, 0, 0], chest: [-26, 0, 0], head: [-22, 0, 0], jaw: [22, 0, 0], R: [32, 14, 6], hR: [.40, .90, .18], L: [34, 14, 4], hL: [.7, .7, .1] }],
    [.92, { chest: [-27, 3, 0], jaw: [24, 0, 0], R: [33, 12, 5], L: [35, 12, 3] }]], { one: [[.36, 1.20]] }),
  // a thousand points: he shakes the spear at the sky and all of them hang there; then the arm comes down
  'Thousandfold Impalement': pike(1.18, [W(.24), [.46, 'cast']], [
    [.24, { over: .62, up: 3, hips: [-5, -12, -3], chest: [-18, -18, 4], head: [-14, 0, 0], R: [14, 34, 18], hR: [-.10, .96, .26], L: [22, -20, 18], hL: [.2, -.5, .8] }],
    [.36, { R: [12, 36, 20], hR: [-.10, .90, .42] }],
    [.48, { over: .32, up: -8, boots: { L: [16, 38, 10] }, hips: [10, 2, 2], chest: [24, 10, -4], head: [0, 0, 0], R: [2, -8, 42], hR: [-.06, -.34, .94], L: [26, -24, -8], hL: [.4, -.8, -.3] }],
    [.70, { chest: [25, 12, -4], R: [2, -10, 41] }]], { one: [[.06, .96]] }),
  // three strokes in the air, left, right and down the middle, each one sends its own
  'Triune Spearfall': pike(1.36, [W(.26), [.50, 'cast']], [
    [.18, { over: .66, hips: [0, -14, -4], chest: [-4, -30, 6], R: [2, 4, 41], hR: [.60, .66, .46] }],
    [.32, { over: .52, chest: [0, 10, -6], R: [-12, 6, 34], hR: [-.60, .62, .50] }],
    [.42, { over: .56, up: 4, hips: [-4, -6, 0], chest: [-16, -8, 0], head: [-6, 0, 0], R: [-12, 22, 24], hR: [-.06, .97, .24] }],
    [.52, { over: .36, up: -8, boots: { L: [17, 34, 10] }, hips: [10, 0, 2], chest: [24, -8, -2], head: [0, 0, 0], R: [-15, -18, 28], hR: [-.02, -.24, .97] }], [.78, { chest: [25, -7, -2] }]], RUN(.06, .22, .84, 1.24)),
  // the standard: planted beside him for all to see, and the free arm calls them in behind it
  'Rallying Standard': pike(1.18, [W(.21), [.42, 'cast']], [
    [.22, { over: .60, up: 3, hips: [-3, -10, -3], chest: [-10, -12, 4], head: [-8, 0, 0], R: [16, 22, 22], hR: [0, 1, .06], L: [20, -24, 20], hL: [.2, -.5, .8] }],
    [.42, { over: .62, up: -2, boots: { R: [18, 4, 24] }, hips: [2, -6, -3], chest: [2, -4, 2], head: [0, 8, 0], R: [22, -10, 24], hR: [.02, 1, .04], L: [30, 26, 10], hL: [.4, .9, .1] }],
    [.70, { chest: [2, 8, 2], head: [0, 22, 0], L: [26, 30, 16], hL: [.1, .95, .3] }]], { one: [[.06, 1.0]] }),
  // a hedge of points out of the ground: raked up from right to left with the point just over the grass
  'Storm of Barbs': pike(1.02, [W(.18), [.36, 'cast']], [
    [.17, { over: .72, up: -10, hips: [8, -28, -5], chest: [20, -48, 6], head: [-2, -8, 0], R: [-4, -18, 36], hR: [.50, -.30, .81] }],
    [.36, { over: .42, up: -5, boots: { L: [18, 28, 14] }, hips: [6, 4, 1], chest: [10, 12, -4], R: [-13, -10, 32], hR: [-.10, -.10, .99] }],
    [.52, { over: .36, up: 1, hips: [-2, 10, 2], chest: [-8, 30, -8], head: [-4, -6, 0], R: [-10, 12, 32], hR: [-.60, .66, .46] }]], RUN(.04, .14, .60, .94)),
  // the wyrm lies down round him: the shaft level before the breast in both fists, pushed out against the world
  'Aegis of the Wyrm': pike(1.06, [W(.19), [.38, 'cast']], [
    [.18, { over: .66, up: -3, hips: [3, -8, -3], chest: [8, -10, 2], head: [6, 0, 0], R: [4, -10, 24], hR: [-.96, .22, .16] }],
    [.38, { over: .44, up: -8, boots: { L: [18, 26, 14] }, hips: [6, 0, 1], chest: [12, 0, -1], head: [-2, 0, 0], R: [4, 2, 42], hR: [-.98, .16, .10] }],
    [.62, { chest: [13, 0, -1], R: [4, 3, 42] }]]),
  // the king of spears: the arm goes up with it and stays up while they come down, then he sweeps the field empty
  'Sovereign Spearstorm': pike(1.42, [[.32, 'roar'], [.60, 'cast']], [
    [.28, { over: .58, up: -8, hips: [8, -10, -2], chest: [20, -14, 2], head: [6, 0, 0], R: [14, -26, 20], hR: [-.30, .60, .74], L: [18, -24, 22], hL: [0, -.5, .9] }],
    [.52, { over: .54, up: 5, boots: { L: [14, 14, 10, 14] }, hips: [-5, 0, 0], chest: [-22, 4, 2], head: [-20, 0, 0], jaw: [16, 0, 0], R: [10, 40, 12], hR: [0, .99, .12], L: [30, -20, 6], hL: [.6, -.5, .6] }],
    [.80, { chest: [-20, 0, 2], R: [10, 40, 13], jaw: [6, 0, 0] }],
    [.98, { over: .36, up: -6, boots: { L: [17, 32, 10] }, hips: [8, 6, 2], chest: [16, 24, -6], head: [2, 0, 0], jaw: [0, 0, 0], R: [-4, -6, 41], hR: [-.40, -.10, .91] }]], { one: [[.06, 1.24]] }),
};
export default { elbow: [.20, -1, -.05], grip1: LOW, grip2: HIGH, stance: { ...fist(70, 74), aR: [.46, -.85, .24], fR: [.10, -.34, .94], hR: [-.84, .50, .22] }, runPose: { aR: [.50, -.82, .28], fR: [.10, -.26, .96], hR: [-.82, .50, .28] }, gait: { breath: Math.PI * 2 / 4.6, stir: { every: [8, 14], of: ['scan', 'roll', 'shift'] }, step: 1, leap: 1, armSwing: 0, twist: .25, lean: 2, runLean: 9, bob: .8, carry: { turn: [2, 2] } },
  moves: { track: { stand: .11, walk: .11, run: .06 }, idle: ['gait/polearm-idle'], walk: { f: 'plain/walking', b: 'magic/walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, run: { f: 'plain/runningb', b: 'magic/run-back', l: 'plain/left-strafe', r: 'plain/right-strafe' }, over: null, keep: { arms: [1, .8, .8], fores: [1, .9, .9], hands: [1, .95, .95] }, gaze: { by: .7, most: 40, up: 24 } },
  calm: { idle: ['plain/idle4'], walk: { f: 'plain/walking' }, run: { f: 'paladin/jog' }, gait: { step: 1 } }, clips, skills, signs: {
  // the wings: everything drawn in to the breast, and flung open; the spear is one wing, the bare arm the other
  signature: pike(1.20, [[.12, 'whoosh'], [.20, 'cast']], [
    [.11, { over: .60, up: -6, hips: [6, -6, 0], chest: [22, -8, 0], head: [12, 0, 0], R: [0, -4, 29], hR: [-.60, .76, .25], L: [-14, -2, 27], hL: [-.7, .6, .3] }],
    [.22, { over: .46, up: 4, boots: { L: [17, 16, 14, 14], R: [16, -10, 24, 16] }, hips: [-4, 0, 0], chest: [-16, 0, 0], head: [-14, 0, 0], R: [39, 14, 4], hR: [.52, .85, .05], L: [40, 16, 2], hL: [.86, .50, -.05] }],
    [.62, { up: 3, chest: [-18, 3, 0], head: [-16, 0, 0], R: [40, 10, 6], hR: [.60, .80, .08], L: [41, 12, 4], hL: [.92, .38, 0] }]], { one: [[.02, .98]] }),
  // gone: straight up behind the point, once over in the middle of the sky, and down with all of it
  great: pike(1.40, [[.09, 'jump'], [.60, 'whoosh'], [.75, 'cast']], [
    [.08, { over: .5, up: -13, hips: [12, -4, 0], chest: [18, -6, 0], head: [-10, 0, 0], R: [8, -20, 24], hR: [-.10, .95, .30] }],
    [.19, { up: 4, hips: [-4, 0, 0], chest: [-12, 0, 0], head: [-20, 0, 0], legs: { L: [.10, -.96, .06, 60], R: [.10, -.92, -.20, 60] }, R: [-6, 30, 14], hR: [-.02, .99, .08] }],
    [.40, { flip: 200, hips: [8, 0, 0], chest: [22, 0, 0], head: [10, 0, 0], legs: { L: [.14, -.46, .40, 40], R: [.14, -.50, .26, 40] }, R: [-10, -10, 29], hR: [-.10, .20, .97] }],
    [.62, { flip: 360, hips: [4, 0, 0], chest: [-10, 0, 0], head: [8, 0, 0], legs: { L: [.16, -.66, .40, 30], R: [.14, -.76, -.24, 50] }, R: [-12, 18, 22], hR: [-.02, -.70, .71] }],
    [.75, { over: .5, up: -12, boots: { L: [19, 22, 12], R: [19, -16, 26] }, hips: [14, 0, 0], chest: [24, -4, 0], head: [-4, 0, 0], R: [-14, -14, 27], hR: [0, -.74, .67] }],
    [.96, { up: -11, chest: [23, -4, 0], R: [-14, -16, 27], hR: [0, -.75, .66] }]], RUN(.10, .28, .98, 1.32)) } };
