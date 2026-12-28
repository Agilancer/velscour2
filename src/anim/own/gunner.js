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
    [.06, { hips: [0, -17, -7], chest: [-1, -6, 5], over: .72, R: [[.26, -.94, -.24], [.10, .30, .95], [.06, .44, .90]] }],
    [.135, { hips: [1, 2, -4], chest: [3, 30, 1], head: [3, 3, -6], over: .54, R: AT, L: [[.26, -.96, -.14], [.12, -.72, .68], [.10, -.40, .91]] }, 'x'],
    [.19, { hips: [-1, -8, -6], chest: [-5, 17, 5], head: [1, 2, -2], over: .70, R: [[.18, -.10, .98], [.02, .50, .86], [.02, .82, .57]] }],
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
    [.15, { boots: { L: [6, 66, 72] }, over: .97, hips: [-16, -8, -6], chest: [-9, -4, 3], head: [4, 0, -2], R: [[.36, -.74, .10], [.12, .10, .99], [.06, .22, .97]], L: [[.44, -.80, .02], [.20, .0, .98], [.10, .16, .98]] }, 'h'],
    [.215, { boots: { L: [6, 68, 66] }, over: .95, hips: [-15, -6, -6], chest: [-6, 0, 2], R: [[.30, -.36, .88], [.02, .02, 1], [0, .01, 1]], L: [[.44, -.42, .79], [.10, .0, .99], [.02, .01, 1]] }, 'x'],
    [.28, { boots: { L: [10, 52, 30] }, over: .92, hips: [-10, -8, -6], chest: [-13, 0, 4], R: [[.40, -.14, .90], [.18, .60, .78], [.12, .90, .42]], L: [[.50, -.26, .82], [.26, .54, .80], [.18, .86, .48]] }],
    [.37, { boots: { L: [15, 36, 0] }, over: .56, up: -3, hips: [3, -8, -3], chest: [5, 4, 2], head: [3, 0, -2], R: [[.28, -.78, .56], [.10, .16, .98], [.06, .34, .94]], L: [[.32, -.82, .48], [.14, -.06, .99], [.08, .10, .99]] }],
    [.47, { boots: { L: [16, 34, 0] }, over: .60, up: 0 }],
    [.55, { boots: { L: [17, 22, 6] }, over: .70 }]], { full: true }),
};
export default { ...WAS, poise: undefined, stance: BASE, clips: { ...WAS.clips, ...clips }, moves: { ...WAS.moves, ward: false }, soft: .22 };
