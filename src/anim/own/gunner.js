import { act, fist } from './kit.js'; import { staged, stanceOf } from './staged.js'; import STAND from '../stand/gunner.js'; import WAS from './gunner_was.js';

// gunner: a man at a bar who happens to hold two guns. He never hurries before a shot and never stands still after one: the arm is laid on the target, the shoulder takes the kick, the hips give it to the back heel, and the other hand minds its own business.
const A = STAND.armed, HAND = fist(70, 70), BASE = stanceOf(A, HAND);
/** The barrel of the model looks six degrees higher than the hand that holds it: whatever a hand is told to point at, the muzzle points at. */
const sight = (h) => { const [x, y, z] = h, f = Math.hypot(x, z), a = 6 * f * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), k = f > .05 ? 1 / f : 0; return [x * c + x * y * k * s, y * c - f * s, z * c + z * y * k * s]; };
const gu = staged({ tall: 1.84, leg: .81858, hip: .0175, foot: [-.0002, .0002], wide: .17, base: BASE, aim: sight,
  L: { c: [.0435, .0434, .0004], s: [.1655, 0, -.0241], a: [.3772, -.9258, -.0272], l: [.2344, .2399], g: .087 }, R: { c: [-.0385, .0515, -.003], s: [-.1624, 0, -.0221], a: [-.4017, -.9158, -.0052], l: [.2502, .2435], g: .087 } }, A);
const HIP = [[.22, -.93, -.30], [.08, -.14, .99], [.02, .02, 1]];          // the gun at the belt, elbow behind the ribs, muzzle level
const AT = [[.12, -.24, .96], [-.03, .05, 1], [0, .01, 1]];                  // an arm laid on the target: shoulder low, elbow not quite straight, wrist, barrel and eye in one line
const UP = [[.24, -.94, .16], [.10, .72, .68], [.06, .95, .30]];           // muzzle at the ceiling, out of everybody's way
const DOWN = [A.aL, A.fL, A.hL], REST = [A.aR, A.fR, A.hR];

const clips = {
  // the duellist's snap: the shoulder comes round behind the muzzle, one word, and the kick runs back up the arm into the hip he stands on
  swing1: gu(.48, [[.14, 'cast']], [
    [.06, { hips: [0, -17, -7], chest: [-1, -6, 5], over: .74, R: [[.26, -.94, -.24], [.10, .30, .95], [.06, .44, .90]] }],
    [.135, { hips: [2, 14, -2], chest: [4, 44, -1], head: [3, 4, -6], over: .42, R: AT, L: [[.26, -.96, -.14], [.12, -.72, .68], [.10, -.40, .91]] }, 'x'],
    [.19, { hips: [-1, -4, -6], chest: [-6, 24, 5], head: [1, 2, -2], over: .72, R: [[.18, -.10, .98], [.02, .50, .86], [.02, .82, .57]] }],
    [.29, { chest: [-1, 12, 4], R: [[.22, -.66, .72], [.06, .20, .98], [.04, .34, .94]], L: DOWN }]], { full: true }),
  // the left one, side on: a step into it, the breast turned right away behind the arm, the hot gun cooling beside his ear
  swing2: gu(.50, [[.15, 'cast']], [
    [.07, { hips: [0, -4, -4], chest: [0, 18, 3], over: .60, L: [[.24, -.93, -.30], [.06, -.10, .99], [0, .12, .99]], R: [[.24, -.94, .02], [.12, .56, .82], [.08, .80, .60]] }],
    [.145, { boots: { L: [15, 27] }, hips: [1, -26, -4], chest: [2, -48, 0], head: [2, -2, 5], over: .46, L: [[.02, -.16, .99], [-.02, .02, 1], [0, .01, 1]], R: UP }, 'x'],
    [.20, { hips: [-1, -20, -6], chest: [-5, -36, 4], head: [0, 0, 2], over: .62, L: [[.08, .02, 1], [.03, .52, .85], [.02, .84, .54]] }],
    [.31, { chest: [-1, -22, 5], L: [[.20, -.52, .83], [.06, .08, .99], [.04, .20, .98]], R: [[.22, -.95, -.08], [.14, .40, .91], [.10, .78, .62]] }]], { full: true }),
  // both, from the belt, with the left boot planted for it: they go off together and he is thrown open like a door, half a step back
  swing3: gu(.68, [[.08, 'whoosh'], [.18, 'cast']], [
    [.09, { hips: [2, -10, -5], chest: [7, -4, 3], over: .74, up: -1, R: [[.26, -.80, -.54], [.08, -.06, 1], [.02, .12, .99]], L: [[.26, -.80, -.54], [.08, -.06, 1], [.02, .12, .99]] }],
    [.175, { boots: { L: [17, 32] }, hips: [4, -6, -1], chest: [8, 2, 0], head: [2, 0, 0], over: .36, up: -3, R: [[.16, -.62, .77], [-.03, -.02, 1], [-.02, 0, 1]], L: [[.16, -.62, .77], [-.03, -.02, 1], [-.02, 0, 1]] }, 'x'],
    [.22, { hips: [0, -8, -3], chest: [-6, 0, 2], over: .52, R: [[.34, -.40, .85], [.18, .46, .87], [.12, .78, .61]], L: [[.34, -.40, .85], [.18, .40, .90], [.12, .70, .70]] }],
    [.30, { hips: [-4, -13, -7], chest: [-14, 2, 5], head: [4, 0, -2], over: .78, up: 1, R: [[.62, -.62, .48], [.46, .62, .63], [.30, .94, .16]], L: [[.60, -.68, .42], [.52, .42, .74], [.36, .86, .36]] }],
    [.47, { boots: { L: [18, 16] }, hips: [0, -14, -8], chest: [-3, 6, 6], head: [2, 1, -3], over: .70, R: [[.28, -.92, .06], [.20, .36, .91], [.16, .78, .60]], L: [[.30, -.92, .10], [.18, -.40, .90], [.14, -.10, .98]] }]], { full: true }),
  // he does not lift it: elbow nailed to the ribs, all his weight dropped back on the right hip, and it goes off from there while the left one waits beside his ear, and he looks down his nose at where it went
  swing4: gu(.50, [[.06, 'whoosh'], [.16, 'cast']], [
    [.07, { hips: [1, -4, -2], chest: [3, 10, 0], over: .52, R: [[.24, -.96, .10], [.10, .10, .99], [.06, .20, .98]], L: [[.30, -.88, .38], [.04, .40, .92], [.02, .66, .75]] }],
    [.155, { hips: [-3, -22, -10], chest: [-7, -12, 9], head: [-1, 2, -7], over: .84, R: [[.16, -.93, -.34], [.02, -.04, 1], [0, .01, 1]], L: [[.36, -.90, .26], [.12, .84, .53], [.10, .98, .10]] }, 'x'],
    [.21, { hips: [-3, -28, -9], chest: [-9, -24, 8], over: .88, R: [[.22, -.82, -.53], [.08, .20, .98], [.05, .50, .86]] }],
    [.33, { hips: [0, -18, -8], chest: [-3, -2, 6], head: [1, 1, -4], over: .74, R: [[.21, -.95, -.22], [.14, .20, .97], [.10, .56, .82]], L: [[.28, -.94, .20], [.10, .10, .99], [.08, .26, .96]] }]], { full: true }),
  // room, please: the left boot goes flat into the first of them, and over it, while it is still in, both barrels speak; then the boot comes down where they stood
  swing5: gu(.62, [[.08, 'whoosh'], [.22, 'cast']], [
    [.07, { boots: { L: [12, 18, 28] }, over: .90, hips: [-4, -12, -4], chest: [2, -6, 2], R: [[.26, -.84, -.48], [.10, .10, .99], [.04, .30, .95]], L: [[.30, -.84, -.44], [.14, .06, .99], [.06, .26, .96]] }],
    [.15, { boots: { L: [4, 80, 74] }, over: .97, hips: [-16, -8, -6], chest: [-9, -4, 3], head: [4, 0, -2], R: [[.36, -.74, .10], [.12, .10, .99], [.06, .22, .97]], L: [[.44, -.80, .02], [.20, .0, .98], [.10, .16, .98]] }, 'h'],
    [.215, { boots: { L: [4, 84, 70] }, over: .95, hips: [-15, -6, -6], chest: [-6, 0, 2], R: [[.30, -.36, .88], [.02, .02, 1], [0, .01, 1]], L: [[.44, -.42, .79], [.10, .0, .99], [.02, .01, 1]] }, 'x'],
    [.28, { boots: { L: [10, 52, 30] }, over: .92, hips: [-10, -8, -6], chest: [-13, 0, 4], R: [[.40, -.14, .90], [.18, .60, .78], [.12, .90, .42]], L: [[.50, -.26, .82], [.26, .54, .80], [.18, .86, .48]] }],
    [.37, { boots: { L: [15, 36, 0] }, over: .56, up: -3, hips: [3, -8, -3], chest: [5, 4, 2], head: [3, 0, -2], R: [[.28, -.78, .56], [.10, .16, .98], [.06, .34, .94]], L: [[.32, -.82, .48], [.14, -.06, .99], [.08, .10, .99]] }],
    [.47, { boots: { L: [16, 34, 0] }, over: .60, up: 0 }],
    [.55, { boots: { L: [17, 22, 6] }, over: .70 }]], { full: true }),
  // for order, over the wrist: the left forearm is the wall and the right gun is laid across it, cheek down, and it goes off from there
  cast: gu(.60, [[.08, 'whoosh'], [.22, 'cast']], [
    [.10, { hips: [1, 10, -4], chest: [2, 24, 3], over: .60, R: { to: [.18, -.16, .22], pole: [.9, -.3, -.4], h: [.05, .42, .90] }, L: { to: [.06, -.20, .30], pole: [.8, -.6, .1], h: [-.80, .46, .30] } }],
    [.21, { boots: { L: [17, 20] }, hips: [2, 18, -2], chest: [4, 40, -1], head: [6, 6, -11], over: .46, R: { to: [-.02, .04, .52], pole: [.9, -.6, 0], h: [-.02, .01, 1] }, L: { to: [-.02, -.09, .36], pole: [.8, -.8, .1], h: [-.96, .22, .12] } }, 'x'],
    [.27, { hips: [0, 8, -5], chest: [-4, 28, 4], head: [2, 4, -4], over: .68, R: { to: [.06, .10, .42], pole: [.9, -.5, -.1], h: [0, .78, .62] }, L: { to: [.02, -.12, .32], pole: [.8, -.8, .1], h: [-.90, .40, .20] } }],
    [.40, { hips: [0, -4, -7], chest: [-1, 14, 5], over: .68, R: [[.22, -.86, .36], [.08, .24, .97], [.06, .52, .85]], L: [[.26, -.90, .30], [-.10, -.40, .90], [-.20, -.24, .95]] }]]),
  // the left gun goes under the arm and the hand comes up out of the pouch with something round in it: low, past the hip, off the front boot, and the right muzzle keeps them honest over it
  throw: gu(.62, [[.10, 'whoosh'], [.20, 'throw']], [
    [.09, { hips: [2, 6, -3], chest: [6, 26, 4], over: .78, L: [[.36, -.80, -.48], [.20, -.92, -.36], [.10, -.96, -.20]], R: [[.22, -.60, .76], [.02, .10, .99], [0, .06, 1]], gripL: 60 }],
    [.15, { boots: { L: [17, 30] }, hips: [6, -12, -1], chest: [10, -6, 0], over: .50, up: -2, L: [[.24, -.96, .10], [.12, -.98, .12], [.06, -.94, .30]] }],
    [.20, { hips: [3, -26, -2], chest: [2, -34, 2], head: [0, 0, 0], over: .38, L: [[.16, -.34, .93], [.06, -.06, 1], [0, .30, .95]], gripL: 8 }, 'x'],
    [.29, { hips: [0, -28, -4], chest: [-4, -44, 5], over: .44, up: 0, L: [[.08, .24, .97], [-.02, .54, .84], [-.10, .60, .80]] }],
    [.44, { hips: [0, -18, -7], chest: [0, -10, 6], over: .60, L: [[.30, -.92, .12], [.02, -.70, .72], [.0, -.60, .80]], R: [[.22, -.86, .30], [.10, .24, .96], [.08, .40, .91]], gripL: 60 }]], { gone: { L: [.09, .45] } }),
  // both muzzles shoved out flat with his whole chest behind them and the right boot after it: back, all of you
  push: gu(.68, [[.13, 'whoosh'], [.26, 'cast']], [
    [.13, { hips: [-2, -20, -7], chest: [-7, -26, 4], over: .84, R: [[.30, -.70, -.64], [.10, .30, .95], [.06, .50, .86]], L: [[.30, -.70, -.64], [.10, .24, .96], [.06, .44, .90]] }],
    [.255, { boots: { R: [11, 34] }, on: 'R', over: .64, up: -4, hips: [8, 14, -2], chest: [12, 6, 0], head: [2, 0, 0], R: [[.14, -.10, .98], [-.04, .02, 1], [-.03, .04, 1]], L: [[.16, -.12, .98], [-.04, .0, 1], [-.03, .03, 1]] }, 'x'],
    [.36, { hips: [6, 12, -3], chest: [8, 4, 1], over: .60, R: [[.18, -.24, .95], [.04, .16, .98], [.03, .24, .97]], L: [[.20, -.26, .94], [.06, .10, .99], [.04, .18, .98]] }],
    [.50, { hips: [1, -4, -6], chest: [0, 6, 5], over: .52, up: 0, R: [[.22, -.84, .40], [.10, .22, .97], [.08, .44, .90]], L: [[.26, -.92, .22], [.10, -.30, .95], [.10, -.16, .98]] }]]),
  // one for the ceiling, for silence: the arm goes straight up out of the hip he stands on, the ear is pulled away from it, and the empty hand of the left arm says nothing
  raise: gu(.86, [[.18, 'whoosh'], [.36, 'cast']], [
    [.17, { hips: [2, -10, -4], chest: [5, 0, 2], head: [6, 0, 0], over: .58, up: -1, R: [[.26, -.90, .30], [.04, -.30, .95], [.02, -.10, .99]] }],
    [.35, { hips: [-3, -16, -11], chest: [-7, 6, -7], head: [-2, 4, 8], over: .84, R: [[.22, .95, .20], [.06, .99, .10], [.02, 1, .02]], L: [[.30, -.95, -.10], [.16, -.90, .40], [.14, -.70, .70]] }, 'x'],
    [.42, { hips: [-1, -14, -9], chest: [-4, 8, -3], head: [0, 0, 4], over: .80, R: [[.36, .78, .08], [.20, .97, -.10], [.20, .92, -.34]] }],
    [.62, { hips: [0, -14, -8], chest: [-3, 8, 2], head: [1, -6, -2], R: [[.36, -.10, .92], [.14, .92, .36], [.10, .98, .16]] }]]),
  // the boot heel, once, so that the boards jump, and both muzzles follow it down and stay on whatever lies there
  slam: gu(.84, [[.18, 'whoosh'], [.34, 'cast']], [
    [.19, { boots: { L: [16, 30, 40] }, over: .93, hips: [-7, -14, -3], chest: [-9, 0, 3], head: [2, 0, 0], R: [[.40, -.40, .82], [.16, .86, .48], [.10, .97, .20]], L: [[.42, -.42, .80], [.18, .84, .50], [.12, .96, .22]] }],
    [.335, { boots: { L: [18, 34, 0] }, over: .34, up: -6, hips: [10, -8, 0], chest: [20, 0, 0], head: [16, 0, 0], R: [[.20, -.84, .50], [-.04, -.76, .65], [-.04, -.80, .60]], L: [[.22, -.84, .50], [-.04, -.78, .62], [-.04, -.82, .56]] }, 'x'],
    [.44, { over: .38, up: -4, hips: [8, -9, -2], chest: [15, 1, 1], head: [12, 0, 0], R: [[.24, -.84, .48], [.02, -.40, .92], [.0, -.44, .90]], L: [[.26, -.86, .44], [.02, -.44, .90], [.0, -.48, .87]] }],
    [.62, { boots: { L: [18, 32, 0] }, over: .56, up: 0, hips: [1, -13, -7], chest: [2, 5, 4], head: [3, 0, -2], R: [[.22, -.93, .10], [.12, .06, .99], [.10, .40, .92]] }],
    [.74, { boots: { L: [18, 22, 5] }, over: .66 }]], { full: true }),
  // he does not roar. He opens the coat with both barrels, as one opens a door, and asks them what they are waiting for
  roar: gu(1.05, [[.19, 'roar'], [.34, 'cast']], [
    [.16, { hips: [3, -10, -5], chest: [8, 2, 3], head: [10, 0, 0], over: .60, R: [[.16, -.86, .46], [-.40, -.10, .91], [-.50, .10, .86]], L: [[.16, -.88, .44], [-.44, -.20, .88], [-.54, -.04, .84]] }],
    [.34, { hips: [-6, -14, -9], chest: [-13, 6, 6], head: [-10, 2, -5], over: .80, R: [[.76, -.62, .16], [.80, -.30, .52], [.74, -.44, .50]], L: [[.76, -.62, .16], [.82, -.36, .44], [.76, -.50, .42]], jaw: 15 }, 'x'],
    [.52, { hips: [-5, -12, -8], chest: [-11, 10, 5], head: [-8, 8, -8], R: [[.72, -.66, .20], [.76, -.10, .64], [.72, -.10, .68]], L: [[.72, -.68, .14], [.78, -.24, .58], [.74, -.30, .60]], jaw: 19 }],
    [.70, { hips: [-4, -16, -8], chest: [-9, 0, 6], head: [-6, -8, 4], R: [[.62, -.74, .26], [.60, .10, .80], [.54, .26, .80]], L: [[.64, -.76, .10], [.66, -.36, .66], [.60, -.36, .72]], jaw: 8 }],
    [.86, { hips: [-1, -14, -8], chest: [-4, 5, 6], head: [0, 2, -2], R: [[.34, -.92, .06], [.26, .20, .95], [.22, .56, .80]], L: [[.36, -.93, .06], [.26, -.70, .66], [.22, -.56, .80]], jaw: 0 }]]),
  // he takes it on the lock: both barrels crossed before the face, the back boot dug in, and he looks out between them
  guard: gu(.36, [], [
    [.09, { hips: [2, -10, -5], chest: [6, -8, 2], head: [8, 0, 0], over: .74, up: -2, R: { to: [.02, -.02, .32], pole: [.9, -.8, 0], h: [-.52, .84, .14] }, L: { to: [.02, -.08, .28], pole: [.9, -.8, 0], h: [-.52, .84, .14] } }, 'x'],
    [.15, { hips: [-3, -14, -7], chest: [-5, -12, 4], head: [3, 0, -3], over: .84, up: -1, R: { to: [.05, .0, .27], pole: [.9, -.7, -.1], h: [-.46, .88, .08] }, L: { to: [.05, -.06, .24], pole: [.9, -.7, -.1], h: [-.46, .88, .08] } }],
    [.25, { hips: [0, -14, -8], chest: [-2, 2, 5], over: .74, R: [[.22, -.94, .16], [.04, .46, .89], [-.04, .80, .60]], L: [[.24, -.92, .24], [-.06, -.20, .97], [-.10, .20, .97]] }]], { fade: .06, out: .16 }),
  // the left gun under the belt, the flask out of the coat, thumb, tilt, and he looks at them over the top of it all the while
  drink: gu(.82, [[.30, 'cast']], [
    [.12, { hips: [0, -12, -8], chest: [3, 0, 5], head: [12, 10, 0], L: { to: [.08, -.24, .19], pole: [.9, -.5, -.1], h: [-.60, .10, .70] } }],
    [.28, { hips: [-3, -14, -9], chest: [-8, 4, 6], head: [-12, 2, -4], over: .76, L: { to: [.03, .12, .20], pole: [.9, -.5, .1], h: [-.30, .86, .40] } }],
    [.44, { chest: [-11, 5, 6], head: [-24, 0, -5], L: { to: [.03, .15, .16], pole: [.95, -.3, .1], h: [-.30, .60, -.70] } }],
    [.54, { chest: [-9, 5, 6], head: [-20, 0, -5], keep: 'L' }],
    [.68, { chest: [0, 7, 6], head: [3, 2, -3], L: [[.30, -.92, .24], [-.10, -.50, .86], [-.10, -.40, .90]] }]], { gone: { L: [.09, .68] } }),
  // one knee, because somebody has to: the right gun stands on its butt upon the thigh, two fingers to the brow, and then a word to the floor
  pray: gu(2.20, [[.90, 'cast']], [
    [.36, { boots: { R: [13, -34], L: [16, 22] }, on: 'L', over: .55, up: -28, hips: [4, -10, -2], chest: [10, 4, 2], head: [16, 0, 0], R: [[.24, -.94, .24], [-.10, -.30, .95], [-.06, .60, .80]], L: [[.26, -.92, .30], [-.20, -.30, .93], [-.20, -.10, .97]] }],
    [.62, { up: -45, over: .50, hips: [3, -12, -2], chest: [12, 6, 2], head: [30, 4, 0], R: [[.22, -.94, .24], [-.10, -.10, .99], [-.02, .90, .42]] }],
    [.90, { up: -46, chest: [16, 8, 2], head: [40, 6, -2], L: { to: [-.02, .22, .24], pole: [.8, -.8, .2], h: [-.40, .86, -.20] }, gripL: 30, keep: 'R' }, 'h'],
    [1.22, { up: -46, chest: [18, 8, 2], head: [42, 6, -2], keep: 'L R' }],
    [1.52, { up: -45, hips: [7, -12, -2], chest: [24, -6, -1], head: [34, -4, 0], L: [[.22, -.80, .56], [.02, -.90, .44], [0, -.96, .26]], gripL: 8, keep: 'R' }],
    [1.86, { boots: { R: [12, -9] }, on: 'R', over: .60, up: -12, hips: [2, -12, -6], chest: [6, 2, 4], head: [8, 0, 0], L: [[.24, -.96, .10], [.10, -.88, .46], [.10, -.66, .74]], R: REST, gripL: 60 }]], { gone: { L: [.20, 1.80] } }),
  // he sleeps sitting on one heel with his hat hand under his chin and both guns out. One of them is awake first: it comes up and looks round, and then he does
  wake: gu(2.60, [], [
    [0, { boots: { R: [13, -34], L: [17, 20] }, on: 'R', over: .60, up: -52, hips: [8, -14, -3], chest: [26, -6, 5], head: [46, -4, -8], R: [[.24, -.90, .34], [-.10, -.60, .80], [-.06, -.50, .86]], L: [[.30, -.72, .62], [-.10, -.10, .99], [-.20, -.36, .90]] }],
    [.62, { up: -52, chest: [23, -6, 5], head: [42, -4, -8], keep: 'L R' }, 'h'],
    [.92, { chest: [20, -14, 4], head: [30, -16, -4], R: [[.26, -.60, .76], [.24, .14, .96], [.40, .06, .91]] }],
    [1.35, { up: -49, chest: [12, 12, 2], head: [2, 26, 0], R: [[.20, -.44, .88], [-.34, .10, .93], [-.52, .04, .85]] }],
    [1.66, { up: -38, over: .56, chest: [8, 4, 2], head: [0, -8, 0], R: [[.22, -.62, .76], [.06, .14, .98], [.08, .10, .99]], L: [[.28, -.86, .42], [.04, -.20, .98], [.04, -.20, .97]] }],
    [2.05, { boots: { R: [12, -8] }, over: .62, up: -8, hips: [2, -12, -5], chest: [3, 4, 4], head: [2, 4, -2], R: [[.20, -.94, .10], [.12, .16, .98], [.10, .60, .80]], L: DOWN }]], { full: true, out: .5 }),
  // down on the seat of his coat in the middle of a stride and out again under them on his left heel, both muzzles first
  dash: gu(.60, [[.02, 'whoosh']], [
    [.10, { boots: { L: [12, 40, 8], R: [12, -14, 4] }, over: .56, up: -22, hips: [-10, -10, 2], chest: [-8, 4, 3], head: [4, 0, 0], R: [[.26, -.60, .76], [.06, .06, 1], [.02, .08, 1]], L: [[.30, -.64, .70], [.08, .02, 1], [.04, .04, 1]] }],
    [.20, { boots: { L: [10, 62, 6], R: [16, 6, 7] }, over: .82, up: -56, hips: [-34, -14, 5], chest: [-24, 6, 4], head: [6, 2, -4], R: [[.30, -.34, .89], [.04, .10, .99], [.02, .04, 1]], L: [[.42, -.40, .82], [.10, .06, .99], [.03, .04, 1]] }],
    [.33, { boots: { L: [10, 64, 6], R: [16, 6, 7] }, up: -56, hips: [-30, -14, 5], chest: [-20, 4, 4], keep: 'L R head' }],
    [.45, { boots: { L: [12, 38, 0], R: [14, -20, 6] }, over: .44, up: -22, hips: [6, -10, -2], chest: [10, 4, 3], head: [3, 0, -2], R: [[.24, -.80, .52], [.10, .20, .97], [.08, .36, .93]], L: [[.28, -.86, .40], [.12, -.20, .97], [.10, -.10, .99]] }]], { fade: .05, out: .24, loose: true, full: true }),
  // off both boots with the coat for a parachute, knees up, both guns out for wings; he comes down flat-footed over a bent front knee with the muzzles already on somebody
  leap: gu(.98, [[.10, 'jump'], [.58, 'hit']], [
    [.09, { over: .56, up: -20, hips: [16, -8, -2], chest: [22, 0, 1], head: [2, 0, 0], R: [[.40, -.60, -.70], [.34, -.70, -.62], [.30, -.80, -.50]], L: [[.40, -.60, -.70], [.34, -.70, -.62], [.30, -.80, -.50]] }],
    [.20, { boots: { L: [13, 26, 20], R: [12, -16, 8] }, up: 6, hips: [-5, -12, -4], chest: [-7, 0, 3], head: [4, 0, 0], R: [[.62, .20, .76], [.50, .60, .62], [.40, .80, .44]], L: [[.66, .10, .74], [.56, .50, .66], [.44, .74, .50]] }],
    [.38, { boots: { L: [15, 20, 46], R: [14, 2, 36] }, up: 6, hips: [4, -12, -3], chest: [10, 2, 3], head: [16, 0, 0], R: [[.90, .10, .42], [.84, .10, .54], [.70, -.30, .64]], L: [[.92, .06, .40], [.86, .06, .50], [.72, -.34, .60]] }],
    [.53, { boots: { L: [16, 28, 4], R: [14, -14, 4] }, up: 0, hips: [2, -12, -3], chest: [4, 2, 3], head: [16, 0, 0], R: [[.72, .0, .70], [.52, .20, .83], [.30, .10, .95]], L: [[.74, -.04, .67], [.54, .14, .83], [.32, .06, .95]] }],
    [.60, { boots: { L: [16, 30, 0], R: [14, -14, 0] }, over: .42, up: -34, hips: [16, -12, -2], chest: [20, 2, 1], head: [10, 0, 0], R: [[.34, -.74, .58], [.06, -.20, .98], [0, -.16, .99]], L: [[.36, -.76, .54], [.06, -.24, .97], [0, -.18, .98]] }, 'x'],
    [.68, { up: -38, hips: [15, -12, -2], chest: [19, 2, 1] }],
    [.82, { boots: { L: [18, 22, 3], R: [13, -10, 0] }, over: .58, up: -14, hips: [4, -13, -6], chest: [5, 5, 4], head: [4, 0, -2], R: [[.22, -.94, .16], [.12, .14, .98], [.10, .46, .88]], L: [[.26, -.94, .20], [.10, -.60, .80], [.10, -.50, .86]] }]], { full: true, loose: true }),
  // the hose: they speak by turns, four in a second, the shoulder behind each thrown back as the other goes out
  channel: gu(1, [[.10, 'cast']], [0, .25, .5, .75, 1].flatMap((t, i) => {
    const r = i % 2 ? -1 : 1, on = [[.12, -.20, .97], [-.03, .02, 1], [0, .02, 1]], off = [[.22, -.70, .68], [.04, .40, .92], [.02, .66, .75]], base = { boots: { L: [17, 26], R: [13, -14] }, over: .5 + r * .04, up: -3 };
    return [[t, { ...base, hips: [3, -6 + r * 10, -r * 2], chest: [6, 2 + r * 24, 0], head: [3, 0, 0], [r > 0 ? 'R' : 'L']: on, [r > 0 ? 'L' : 'R']: [[.20, -.88, .30], [.06, .06, .99], [.02, .14, .99]] }], ...(i < 4 ? [[t + .06, { hips: [0, -6 + r * 4, -r * 3], chest: [-1, 2 + r * 10, 2], [r > 0 ? 'R' : 'L']: off }]] : [])];
  }), { loop: true, fade: .14 }),
  // once round on the heel, one gun high and one low, and half way they change places like a pair of scales
  whirl: gu(.74, [], [0, .25, .5, .75, 1].map((u) => { const h = Math.cos(u * Math.PI * 4) * .34; return [u * .74, { turn: u * 360, boots: { L: [14, 12, u % .5 ? 6 : 0], R: [14, -8, u % .5 ? 0 : 0] }, over: .5, up: -2, hips: [2, 8, h * 10], chest: [2, 22, -h * 16], head: [4, 40, 0], R: [[.84, h - .16, .30], [.93, h, .20], [.96, h, -.06]], L: [[.84, -h - .16, .10], [.93, -h, -.10], [.94, -h, -.24]] }, u === 0 || u === 1 ? '' : undefined]; }), { loop: true, slide: true, fade: .12 }),
  // struck. The head goes first, then the ribs, and the boot behind catches it; the guns stay in his hands, and his eyes come back before his shoulders do
  hurt: gu(.36, [], [
    [.05, { hips: [-3, -10, -5], chest: [-15, -4, 6], head: [-20, 4, -4], over: .84, R: [[.40, -.88, .02], [.30, .10, .94], [.24, .56, .78]], L: [[.42, -.88, .14], [.34, -.60, .72], [.28, -.40, .86]] }],
    [.12, { hips: [-7, -8, -4], chest: [-17, -10, 8], head: [-14, 0, -8], over: .92, keep: 'L R' }],
    [.23, { hips: [1, -12, -7], chest: [4, 2, 5], head: [7, 0, -3], over: .70 }]], { fade: .04, out: .16 }),
  hurt2: gu(.42, [], [
    [.05, { hips: [-2, 0, -7], chest: [-11, 24, 9], head: [-12, 32, 8], over: .84, R: [[.44, -.80, -.20], [.40, .10, .90], [.36, .50, .78]], L: [[.40, -.90, .06], [.30, -.80, .50], [.26, -.60, .75]] }],
    [.13, { boots: { R: [15, -22] }, hips: [-4, 8, -5], chest: [-13, 34, 7], head: [-6, 24, 4], over: .80, keep: 'L R' }],
    [.27, { hips: [2, -8, -6], chest: [5, 8, 4], head: [5, 0, -2], over: .66 }]], { fade: .04, out: .16 }),
  hurtB: gu(.47, [], [
    [.05, { hips: [6, -12, -6], chest: [2, 8, 4], head: [-16, 4, 0], over: .54, R: [[.46, -.80, -.40], [.36, -.20, .91], [.30, .20, .93]], L: [[.46, -.80, -.40], [.36, -.60, .70], [.30, -.50, .80]] }],
    [.15, { boots: { L: [18, 32] }, hips: [12, -10, -4], chest: [18, 4, 2], head: [6, 0, 0], over: .40, up: -4, keep: 'R L' }],
    [.31, { hips: [0, -13, -7], chest: [-4, 8, 5], head: [0, 6, -3], over: .56, up: 1 }]], { fade: .04, out: .18 }),
  hurtL: gu(.47, [], [
    [.05, { hips: [0, -8, -2], chest: [-2, -14, -13], head: [2, -10, -18], over: .88, L: [[.20, -.96, .20], [-.10, -.60, .80], [-.10, -.50, .86]], R: [[.56, -.82, .06], [.46, .10, .88], [.40, .60, .70]] }],
    [.14, { boots: { R: [22, -8] }, hips: [1, -6, 2], chest: [2, -18, -16], head: [4, -4, -10], over: .80, keep: 'L R' }],
    [.31, { hips: [0, -14, -8], chest: [-1, 6, 7], head: [3, 0, 2], over: .70 }]], { fade: .04, out: .18 }),
  hurtR: gu(.43, [], [
    [.05, { hips: [0, -20, -10], chest: [-3, 26, 17], head: [2, 16, 18], over: .50, R: [[.10, -.98, .16], [-.10, .20, .97], [-.10, .56, .82]], L: [[.60, -.80, .0], [.56, -.60, .56], [.50, -.50, .70]] }],
    [.14, { boots: { L: [27, 13] }, hips: [2, -16, -4], chest: [2, 24, 19], head: [4, 6, 9], over: .36, keep: 'L R' }],
    [.29, { hips: [0, -14, -7], chest: [-1, 4, 3], head: [3, -2, -4], over: .60 }]], { fade: .04, out: .18 }),
};
export default { ...WAS, poise: undefined, stance: BASE, clips: { ...WAS.clips, ...clips }, moves: { ...WAS.moves, ward: false }, soft: .22 };
