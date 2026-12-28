import OLD from './_old_wizard.js';
import { mage, goes, ground } from './mage.js'; import { BODY } from './mage_bodies.js'; import STAND from '../stand/wizard.js';
const B = BODY.wizard;
const wi = mage(STAND.armed, B);
const own = (walk, run = walk) => [1, walk, run];
export default { ...OLD, stance: ground(STAND.armed, B), poise: null,
  moves: { ward: true, ready: null, idle: ['mages/wizard'], track: { walk: .062 }, walk: { f: 'gait/walk-formal', b: 'magic/walk-back', l: 'magic/walk-left', r: 'magic/walk-right' }, keep: { hips: own(0), spine: own(.2), chest: own(.25), neck: own(.3), head: own(.4), root: own(0), kL: own(0), kR: own(0), right: 1, left: own(.95, .92) }, rest: .7 },
  clips: { ...OLD.clips,
    swing1: wi(.62, goes(.22, .11), [
      [.10, { on: 'R', over: .80, hips: [0, -22, -5], chest: [-2, -26, 4], head: [4, 0, -2], R: [26, -4, 4], hR: [.24, .94, -.26], L: [-2, -25, 24] }],
      [.22, { on: 'L', over: .66, boots: { L: [15, 27, 10] }, up: -3, hips: [4, 12, 4], chest: [8, 20, -4], head: [4, 2, 1], R: [10, 4, 43], hR: [-.04, .26, .96], L: [2, -27, 14] }],
      [.33, { on: 'L', over: .70, hips: [4, 15, 4], chest: [10, 27, -5], R: [7, -3, 44], hR: [-.10, .06, .99] }],
      [.47, { on: 'L', over: .5, hips: [1, 0, -2], chest: [6, 12, 2], R: [16, -14, 36], hR: [.02, .80, .60] }]]),
    swing2: wi(.62, goes(.23), [
      [.12, { on: 'L', over: .62, hips: [2, 14, 3], chest: [6, 30, -4], head: [5, 4, 0], R: [-4, -20, 34], hR: [-.55, .20, .81], L: [4, -28, 14] }],
      [.23, { on: 'R', over: .72, hips: [0, -14, -6], chest: [0, -14, 5], head: [4, -2, -2], R: [26, 8, 34], hR: [.10, .42, .90], L: [-6, -22, 26] }],
      [.34, { on: 'R', over: .76, hips: [0, -20, -6], chest: [-2, -26, 6], R: [36, 14, 18], hR: [.62, .62, .48] }],
      [.48, { on: 'R', over: .70, hips: [0, -13, -6], chest: [3, -6, 5], R: [24, -14, 26], hR: [.16, .97, .18] }]]),
    swing3: wi(.86, goes(.32, .14), [
      [.16, { on: 'R', over: .74, up: -1, hips: [-3, -18, -5], chest: [-8, -20, 5], head: [0, 0, -2], R: [20, 36, 16], eR: [1, -.3, -.2], hR: [.08, .97, -.24], L: [-4, -22, 26] }],
      [.24, { on: 'R', over: .6, hips: [-1, -8, -3], chest: [-6, -10, 3], R: [16, 38, 24], eR: [1, -.3, -.2], hR: [.06, .90, .10] }],
      [.32, { on: 'L', over: .70, boots: { L: [15, 32, 10] }, up: -7, hips: [8, 6, 5], chest: [18, 12, -3], head: [6, 2, 0], R: [12, -10, 43], hR: [-.02, -.10, .99], L: [6, -24, 14] }],
      [.46, { on: 'L', over: .74, up: -8, hips: [9, 8, 5], chest: [21, 15, -3], head: [8, 2, 0], R: [11, -18, 41], hR: [-.02, -.30, .95] }],
      [.64, { on: 'L', over: .52, up: -2, hips: [3, -2, 0], chest: [10, 9, 1], R: [17, -20, 33], hR: [.02, .70, .72] }]]),
    swing4: wi(.90, goes(.27, .13), [
      [.14, { on: 'R', over: .66, up: -8, hips: [8, -26, -3], chest: [16, -34, 6], head: [6, -2, 0], R: [22, -38, 14], hR: [.42, -.52, .74], L: [2, -24, 20] }],
      [.27, { on: 'L', over: .60, up: 1, hips: [-2, 4, 3], chest: [-4, 14, -3], head: [0, 2, 0], R: [14, 14, 41], hR: [.02, .50, .86], L: [2, -27, 12] }],
      [.40, { on: 'L', over: .64, up: 1, hips: [-5, 10, 4], chest: [-10, 24, -5], head: [-6, 2, 0], R: [16, 36, 24], eR: [1, -.3, 0], hR: [-.06, .97, .22] }],
      [.62, { on: 'R', over: .55, hips: [-1, -4, -2], chest: [0, 12, 2], R: [20, 4, 34], hR: [.02, .99, .10] }]]),
} };
