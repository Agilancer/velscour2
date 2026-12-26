import { fall, O3, deed } from './kit.js';

// bard: he plays to the back row: hip out, head up and on one side, never still between two beats; the whole man is the instrument, the lute only makes it loud.
// The lute hangs on his breast and the left hand never leaves its neck; so what the lute does, the back and the hips do. The right hand lives at the strings (STR), strikes them from above (UP) through to below (DN), lies flat on the belly of the lute (LAP), or is given to the house.
const STR = { aR: [.32, -.87, .38], fR: [-.43, -.01, .90], hR: [-.81, .53, .26] }, UP = { aR: [.51, -.72, .47], fR: [-.50, .22, .84], hR: [-.81, .53, .26] }, DN = { aR: [.17, -.85, .50], fR: [-.41, -.45, .79], hR: [-.81, .53, .26] }, LAP = { aR: [.50, -.79, .36], fR: [-.17, -.27, .95], hR: [-.60, .72, .34] };
const BA = { ...STR, aL: [.50, -.70, .50], fL: [.20, .50, .80], hL: [0, .8, .6] }, ba = deed(BA);
export default {
  stance: { ...BA, hips: [-2, 10, 7], spine: [-4, -4, -6], chest: [-4, -8, -3], neck: [-2, -4, 4], head: [2, -8, 8], kL: [.01, 0, -.04], kR: [.07, 0, .14], root: [.06, -.01, 0] },
  gait: { step: 1.02, carry: { L: [3, 3], R: [2, 3], turn: [15, 0] }, walk: 2.1, lean: -2, runLean: 8, bob: 1.9, twist: 1.5, weave: .07, sway: 2.2, breath: 2.6, breathe: .8 },
  moves: { idle: ['plain/idle3'], walk: { f: 'plain/walking', b: 'axe/unarmed-walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, keep: { hips: [.8, 0, 0], spine: [.9, .4, .3], chest: [1, .7, .5], neck: [.9, .6, .4], head: [.8, .6, .4], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: 1, right: 1 }, add: {}, rest: 1.3 },
  clips: {
    // the chord: the foot comes up, the arm goes over, and both come down on the beat; the neck of the lute jumps, and he nods to the beat after
    swing1: ba(.54, [[.08, 'whoosh'], [.18, 'cast']], [
      [.09, { hips: [-4, -8, 0], spine: [-6, -6, 0], chest: [-8, -14, -6], neck: [-2, 0, 0], head: [-6, 8, 0], root: [-.02, .02, -.05], kL: O3, kR: [0, .20, .04], aR: [.78, .30, .55], fR: [.10, .84, .54], hR: [-.60, .70, -.30], fingR: [0, 0, -14] }],
      [.13, { chest: [0, 0, 0], root: [-.01, -.04, .04], kR: [0, .16, .12], aR: [.70, -.20, .68], fR: [-.16, .54, .83], hR: [-.76, .62, 0] }, 'l'],
      [.16, { aR: [.52, -.62, .59], fR: [-.40, .16, .90], hR: [-.81, .53, .26] }, 'l'],
      [.19, { hips: [6, 10, 0], spine: [10, 8, 4], chest: [14, 16, 12], neck: [2, 0, 0], head: [16, -8, 8], root: [0, -.17, .10], kR: [0, 0, .14], aR: [.20, -.88, .43], fR: [-.36, -.54, .76], fingR: [0, 0, 20] }, 'l'],
      [.28, { hips: [-4, -2, 0], spine: [-4, 0, 6], chest: [-6, -4, 22], neck: O3, head: [-12, 8, 14], root: [-.03, -.04, .10], aR: [.80, -.52, .30], fR: [.60, -.50, .62], hR: [-.30, .60, .74], fingR: [0, 0, -20] }, 'o'],
      [.40, { hips: [3, 4, 0], spine: [3, 0, 2], chest: [6, 4, 8], head: [10, 0, 4], root: [0, -.12, .06], kR: [0, 0, .08], ...UP, fingR: O3 }]]),
    // the windmill: a whole circle of the arm, over his head and behind him, and up through the strings from below; the sound lifts him off his heels
    swing2: ba(.62, [[.10, 'whoosh'], [.24, 'cast']], [
      [.085, { hips: [4, 6, -4], spine: [4, 4, 0], chest: [6, 10, -4], neck: O3, head: [2, -8, 0], root: [-.04, -.12, -.02], kL: O3, kR: O3, aR: [.50, .04, .86], fR: [.24, .20, .95], hR: [-.50, .86, 0], fingR: [0, 0, -14] }],
      [.13, { chest: [-4, 0, -6], aR: [.60, .74, .30], fR: [.46, .86, .22], hR: [-.50, .20, -.84] }, 'l'],
      [.17, { spine: [-4, -4, 0], chest: [-8, -12, -8], root: [-.04, -.12, 0], aR: [.86, .30, -.42], fR: [.78, .30, -.54], hR: [-.30, -.60, -.74] }, 'l'],
      [.20, { hips: [4, -4, 0], chest: [2, -10, 0], aR: [.74, -.62, -.26], fR: [.62, -.78, .06], hR: [-.60, -.10, .79] }, 'l'],
      [.22, { aR: [.50, -.80, .20], fR: [.20, -.70, .68], hR: [-.60, .30, .74] }, 'l'],
      [.242, { chest: [6, -2, 4], root: [-.03, -.15, .02], ...DN, fingR: [0, 0, 20] }, 'l'],
      [.275, { hips: [-8, 4, 0], spine: [-10, 0, 4], chest: [-14, 4, 10], head: [-12, 0, 6], root: [-.02, .04, .10], kL: [0, 0, .06], ...UP }, 'l'],
      [.36, { hips: [-10, 6, 0], chest: [-16, 8, 14], head: [-16, -4, 10], root: [-.02, .08, .09], kL: [0, .08, .10], aR: [.84, .20, .50], fR: [.50, .80, .34], hR: [-.60, .60, -.50], fingR: [0, 0, -16] }, 'o'],
      [.49, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 4], head: [6, 0, 0], root: [0, -.10, .04], kL: [0, 0, .04], ...UP, fingR: O3 }]]),
    // down on both knees in front of everybody, bent back till his hair touches his heels
    swing3: ba(.88, [[.12, 'whoosh'], [.27, 'cast']], [
      [.11, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [8, -6, 0], neck: O3, head: [4, 0, 0], root: [-.03, -.12, .02], kL: [.02, 0, .04], kR: [-.02, .02, -.06], aR: [.76, .44, .47], fR: [.10, .88, .46], hR: [-.60, .60, -.50], fingR: [0, 0, -14] }],
      [.19, { hips: [-2, 0, -4], spine: [0, 2, 2], chest: [0, 0, 2], root: [-.05, -.26, .10], kL: [.04, .06, -.08], kR: [.02, .08, -.26], aR: [.70, -.06, .71], fR: [-.14, .60, .79], hR: [-.76, .62, -.10] }, 'l'],
      [.235, { root: [-.06, -.44, .14], aR: [.52, -.64, .57], fR: [-.40, .18, .90], hR: [-.81, .53, .26] }, 'l'],
      [.28, { hips: [-14, 0, -7], spine: [-14, 4, 6], chest: [-16, 8, 6], neck: [-8, 0, 0], head: [-12, 4, 0], root: [-.06, -.58, .16], kL: [.06, .06, -.26], kR: [.06, .06, -.42], ...DN, fingR: [0, 0, 20] }, 'l'],
      [.42, { hips: [-18, 0, -7], spine: [-20, 4, 6], chest: [-22, 12, 14], neck: [-10, 0, 0], head: [-18, 0, 8], root: [-.06, -.61, .22], aR: [.90, .10, .42], fR: [.74, .60, .30], hR: [-.50, .60, -.60], fingR: [0, 0, -10] }, 'o'],
      [.52, { chest: [-18, 10, 10], root: [-.06, -.59, .22], fR: [.60, .74, .30] }],
      [.68, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [8, 4, 2], neck: O3, head: [4, 0, 0], root: [-.03, -.26, .06], kL: [.02, .02, -.02], kR: [0, .04, -.20], ...UP, fingR: O3 }],
      [.79, { hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], root: [0, .02, .02], kL: O3, kR: [0, .01, -.04], ...STR }]]),
    // the high note: pinched off the string with his nose almost on it, and given away with the open hand, out over all their heads
    cast: ba(.66, [[.10, 'whoosh'], [.24, 'cast']], [
      [.11, { hips: [2, 8, 0], spine: [8, 6, 0], chest: [10, 14, 0], neck: [4, 0, 0], head: [14, 6, -8], root: [-.02, -.12, -.05], kL: O3, kR: O3, aR: [.28, -.86, .42], fR: [-.56, .10, .82], hR: [-.60, .76, .26], fingR: [0, 0, 24] }],
      [.17, { hips: [-1, 0, 0], chest: [0, 2, 0], root: [-.01, -.05, .04], kL: [0, .05, .12], aR: [.44, -.30, .84], fR: [-.14, .56, .82], hR: [-.60, .76, -.26] }, 'l'],
      [.21, { head: [-4, 6, 0], aR: [.54, .04, .84], fR: [.24, .54, .81] }, 'l'],
      [.25, { hips: [-4, -8, 0], spine: [-6, -4, 0], chest: [-10, -12, 0], neck: [-4, 0, 0], head: [-12, 10, 6], root: [0, .01, .14], kL: [0, 0, .20], kR: [0, .03, 0], aR: [.60, .26, .76], fR: [.50, .36, .79], hR: [-.10, .86, -.50], fingR: [0, 0, -28], tipR: [0, 0, -10] }, 'l'],
      [.42, { chest: [-14, -26, 0], head: [-14, 22, 6], root: [-.01, .03, .13], aR: [.90, .30, .32], fR: [.88, .42, .22], hR: [.10, .80, -.60] }, 'o'],
      [.54, { hips: [2, -2, 0], spine: [2, 0, 0], chest: [2, -4, 2], neck: O3, head: [4, 6, 4], root: [0, -.08, .06], kL: [0, 0, .10], kR: O3, aR: [.70, -.50, .51], fR: [-.10, .30, .95], hR: [-.70, .66, .10], fingR: O3, tipR: O3 }]]),
    // a coin skimmed back at the crowd: backhand, from under the neck of the lute, low, with a dancer's step across
    throw: ba(.52, [[.08, 'whoosh'], [.20, 'throw']], [
      [.10, { hips: [2, 14, 0], spine: [4, 8, 0], chest: [8, 22, 0], neck: O3, head: [2, -26, 0], root: [.02, -.10, -.02], kL: O3, kR: [0, .05, .04], aR: [.04, -.52, .85], fR: [-.86, .30, .40], hR: [-.30, .90, -.30], fingR: [0, 0, 20] }],
      [.15, { hips: [0, 4, 0], chest: [2, 6, 0], root: [.01, -.10, .06], kR: [.02, .06, .18], aR: [.30, -.26, .92], fR: [-.40, .30, .86], hR: [-.20, .97, -.10] }, 'l'],
      [.205, { hips: [0, -12, 0], spine: [-2, -8, 0], chest: [-4, -18, 0], head: [0, 28, 0], root: [-.02, -.14, .14], kR: [.02, 0, .26], aR: [.54, -.34, .77], fR: [.40, -.14, .90], hR: [.10, .97, .10], fingR: [0, 0, -20] }, 'l'],
      [.31, { hips: [2, -18, 0], spine: [4, -8, 0], chest: [6, -30, -8], head: [-4, 32, 6], root: [-.03, -.18, .14], aR: [.84, -.40, .36], fR: [.86, -.34, .38], hR: [.20, .92, .34] }, 'o'],
      [.41, { hips: [2, -4, 0], spine: O3, chest: [2, -10, 0], head: [2, 12, 0], root: [-.01, -.09, .05], kR: [0, .03, .12], aR: [.70, -.40, .60], fR: [.10, .30, .95], hR: [-.50, .80, .10], fingR: O3 }]]),
    // the lute itself is put between them and him, held out in both hands by neck and belly, and all the rest of him leans away from it
    guard: ba(.46, [], [
      [.10, { hips: [-8, 20, 0], spine: [2, 10, 0], chest: [6, 24, 8], neck: [-4, -10, -6], head: [-6, -34, -12], root: [-.02, -.18, -.20], kL: [0, 0, -.12], kR: [.02, 0, -.18], ...LAP, aL: [.44, -.30, .85], fL: [.10, .50, .86] }, 'o'],
      [.20, { chest: [10, 26, 10], root: [-.02, -.22, -.22], head: [-4, -38, -16] }], [.31, { chest: [4, 22, 6], root: [-.02, -.16, -.19], head: [-6, -30, -8] }]]),
    // a wrong note: folded in the middle, one step back, and the hand flies off the strings
    hurt: ba(.50, [], [
      [.07, { hips: [10, -4, 0], spine: [16, -4, 0], chest: [24, -10, 6], neck: [6, 0, 0], head: [10, 8, 10], root: [0, -.04, -.18], kL: O3, kR: [0, .14, -.16], aR: [.86, -.16, .48], fR: [.80, .40, .44], hR: [-.10, .80, -.60], fingR: [0, 0, -24] }, 'o'],
      [.12, { head: [20, 10, 14] }],
      [.24, { hips: [6, 0, 0], spine: [14, 0, 0], chest: [22, 0, 2], head: [14, 0, 6], root: [0, -.18, -.20], kR: [0, 0, -.30], aR: [.60, -.74, .30], fR: [-.70, -.20, .69], hR: [-.80, .50, .34], fingR: O3 }],
      [.37, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], neck: O3, head: [-4, 0, 0], root: [0, -.02, -.10], kR: [0, .04, -.14], ...STR }]]),
    // a string has gone, right across his fingers: the head jerks away from it, and he shakes the hand, twice
    hurt2: ba(.54, [], [
      [.07, { hips: [-4, -6, 0], spine: [-8, -6, 0], chest: [-12, -14, -10], neck: [-4, 0, 0], head: [-14, 20, -14], root: [-.04, .02, -.12], kL: [0, .05, -.02], kR: [0, 0, -.08], aR: [.70, -.20, .68], fR: [.40, .70, .59], hR: [-.60, .60, -.50], fingR: [0, 0, -24] }, 'o'],
      [.14, { head: [-6, 26, -18], fR: [.70, .10, .71], hR: [-.60, .60, .50] }], [.20, { chest: [-4, -10, -6], fR: [.40, .60, .69], hR: [-.60, .60, -.50] }], [.26, { chest: [-2, -12, -6], fR: [.66, .04, .75], hR: [-.60, .60, .50] }],
      [.38, { hips: O3, spine: [2, 0, 0], chest: [6, -2, 0], neck: O3, head: [14, 4, 0], root: [0, -.10, -.06], kL: O3, ...UP, fingR: O3 }]]),
    // from behind: two quick steps he had not meant to take, the arm thrown round the lute like a drunk round a friend
    hurtB: ba(.48, [], [
      [.06, { hips: [-2, 0, 0], spine: [-12, 0, 0], chest: [-18, -4, 4], neck: [-6, 0, 0], head: [-18, 0, 6], root: [0, .02, .10], kL: [0, .08, .10], kR: O3, aR: [.80, -.40, .44], fR: [.30, .10, .95], hR: [-.60, .76, 0] }, 'o'],
      [.14, { hips: [6, 6, 0], spine: [6, 4, 0], chest: [10, 8, 0], neck: O3, head: [6, -6, 0], root: [.01, -.08, .22], kL: [0, 0, .30], kR: [0, .10, .06], ...LAP }],
      [.24, { hips: [6, -6, 0], spine: [10, -4, 0], chest: [16, -8, 0], head: [16, 10, 4], root: [-.01, -.12, .24], kL: [0, .02, .18], kR: [0, 0, .34] }],
      [.36, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [-2, 0, 0], root: [0, -.02, .12], kL: [0, .02, .08], kR: [0, .05, .14], ...STR }]]),
    // from the left the neck of the lute is struck, and it turns him round itself on one toe
    hurtL: ba(.47, [], [
      [.07, { hips: [0, -20, 6], spine: [2, -12, 6], chest: [4, -26, 10], neck: [0, 0, 4], head: [0, 34, 14], root: [-.08, .04, -.04], kL: [-.08, .16, .08], kR: [.04, 0, 0], aR: [.90, .10, .42], fR: [.80, .50, .32], hR: [-.10, .80, -.60], fingR: [0, 0, -20] }, 'o'],
      [.13, { hips: [0, -28, 4], chest: [4, -30, 12], head: [4, 44, 18] }],
      [.26, { hips: [2, -10, 0], spine: [2, -4, 0], chest: [6, -8, 0], neck: O3, head: [4, 12, 4], root: [-.09, -.14, -.04], kL: [-.10, 0, .02], kR: [.08, 0, 0], aR: [.60, -.70, .40], fR: [-.20, .10, .97], hR: [-.80, .60, .10], fingR: O3 }]]),
    // from the right he bends like a reed over his hip, one knee up, and hops to keep the rest of him under it
    hurtR: ba(.45, [], [
      [.07, { hips: [0, 6, -10], spine: [0, 4, -12], chest: [4, 8, -18], neck: [0, 0, -4], head: [2, -8, -12], root: [.10, .02, -.02], kL: [.04, 0, 0], kR: [-.02, .20, .06], aR: [.20, -.80, .56], fR: [-.70, -.30, .64], hR: [-.80, .56, .20] }, 'o'],
      [.13, { head: [4, -10, -20], chest: [6, 8, -20] }],
      [.25, { hips: [2, 0, 0], spine: [4, 0, 2], chest: [6, 0, 4], neck: O3, head: [4, 0, 4], root: [.11, -.13, -.02], kL: [.10, 0, 0], kR: [-.08, 0, .02], ...UP }]]),
    // the last bow is backwards: both arms flung out to the gallery, a step he does not have, and the floor
    die: fall('magic/react-death-backward', .15, 3.5, 1.95, { keys: [[.12, { aR: [.80, .10, .60], fR: [.70, .50, .50], hR: [.20, .60, -.77] }], [.42, { aR: [.20, -.40, .90], fR: [-.70, .70, .20], hR: [0, .3, -.95], head: [-10, 0, 0] }], [.85, { aR: [.60, .50, .60], fR: [.30, .90, .30], hR: [.2, .2, -.96] }], [1.35, { aR: [.95, .20, .20], fR: [.95, .20, .20], hR: [.3, .9, .1] }]] }),
    // as one drinks in a tavern: belly out, elbow out, all of it; the sleeve across the mouth, and the foot down
    drink: ba(.80, [[.32, 'cast']], [
      [.14, { hips: [-4, 0, 0], spine: [-6, 0, 0], chest: [-6, 6, 0], neck: [-4, 0, 0], head: [-6, -8, 0], root: [0, -.04, .04], kL: O3, kR: O3, aR: [.72, -.04, .69], fR: [-.60, .72, .34], hR: [-.40, .80, -.44], fingR: [0, 0, 20] }],
      [.30, { hips: [-8, 0, 0], spine: [-12, 0, 0], chest: [-12, 8, -4], neck: [-12, 0, 0], head: [-20, -8, -6], root: [0, -.06, .08], aR: [.74, .20, .64], fR: [-.64, .74, .20], hR: [-.20, .60, -.78] }],
      [.42, { chest: [-14, 8, -4], head: [-24, -8, -6] }],
      [.52, { hips: O3, spine: O3, chest: [2, 4, 0], neck: O3, head: [4, -10, 0], root: [-.02, .02, .02], kR: [0, .14, .02], aR: [.56, -.10, .82], fR: [-.84, .46, .30], hR: [-.30, .80, -.50] }],
      [.61, { chest: [4, -8, 4], head: [4, 14, 4], root: [0, -.12, .02], kR: [0, 0, .06], aR: [.86, -.10, .50], fR: [.20, .50, .84], hR: [-.60, .76, .20] }, 'o'],
      [.70, { chest: [-2, -4, 0], head: [-4, 6, 4], root: [0, -.01, 0], kR: [0, .01, .02], ...UP, fingR: O3 }]]),
    // the long note: he fetches the breath from the floor, sings it to the last row with the arm flung after it, and shakes it out of himself
    roar: ba(1.04, [[.18, 'roar'], [.32, 'cast']], [
      [.15, { hips: [6, 0, 0], spine: [10, 0, 0], chest: [14, 10, 0], neck: [4, 0, 0], head: [16, -8, 0], root: [-.02, -.20, -.04], kL: O3, kR: O3, ...DN }],
      [.24, { hips: [0, 0, 0], chest: [2, 0, 0], root: [-.01, -.06, .04], kL: [0, .06, .10], aR: [.60, -.40, .69], fR: [-.10, .40, .91], hR: [-.60, .76, -.20], fingR: [0, 0, -16] }],
      [.33, { hips: [-6, -6, 0], spine: [-10, -4, 0], chest: [-14, -14, 4], neck: [-8, 0, 0], head: [-18, 10, 6], root: [0, -.04, .14], kL: [.02, 0, .22], kR: [0, .02, 0], aR: [.90, .20, .40], fR: [.86, .40, .30], hR: [.10, .80, -.60], fingR: [0, 0, -26] }],
      [.43, { chest: [-18, -16, 6], head: [-24, 12, 8], root: [0, .02, .14], aR: [.90, .34, .30], fR: [.80, .56, .20] }], [.51, { chest: [-14, -16, 4], head: [-18, 12, 4], root: [0, -.04, .14] }], [.59, { chest: [-20, -18, 6], head: [-26, 14, 8], root: [0, .03, .14], aR: [.88, .44, .20], fR: [.74, .66, .10] }], [.67, { chest: [-15, -18, 4], head: [-18, 14, 4], root: [0, -.03, .14] }],
      [.80, { hips: [4, 2, 0], spine: [8, 0, 0], chest: [12, 4, 6], neck: O3, head: [14, 0, 4], root: [0, -.16, .08], kL: [0, 0, .10], kR: O3, aR: [.24, -.86, .45], fR: [-.40, -.30, .87], hR: [-.81, .53, .26], fingR: [0, 0, 16] }],
      [.92, { hips: O3, spine: O3, chest: [-2, 0, 2], head: [-4, 0, 4], root: [0, .01, .02], kL: [0, .01, .03], ...UP, fingR: O3 }]]),
    // up, up, all of you: the arm pumps it twice, and the second time he goes up with it
    raise: ba(.82, [[.20, 'whoosh'], [.36, 'cast']], [
      [.11, { hips: [2, 4, 0], spine: [4, 2, 0], chest: [6, 8, 0], neck: O3, head: [2, -6, 0], root: [-.02, -.12, 0], kL: O3, kR: O3, aR: [.70, -.60, .40], fR: [.40, .70, .59], hR: [-.70, .30, -.65], fingR: [0, 0, 10] }],
      [.20, { spine: [-2, 0, 0], chest: [-6, -4, -4], head: [-6, 4, 0], root: [-.01, -.02, .02], aR: [.60, .60, .53], fR: [.24, .94, .24], fingR: [0, 0, -24] }],
      [.28, { hips: [4, 0, 0], chest: [6, 4, 2], head: [4, -4, 4], root: [-.01, -.18, .02], kR: [0, 0, .04], aR: [.76, -.40, .51], fR: [.40, .80, .45], fingR: [0, 0, 10] }],
      [.37, { hips: [-6, -6, 4], spine: [-8, -4, 0], chest: [-12, -10, -4], neck: [-4, 0, 0], head: [-16, 6, 6], root: [0, .10, .06], kL: [0, .02, 0], kR: [0, .30, .14], aR: [.40, .90, .20], fR: [.16, .98, .10], hR: [-.60, .10, -.79], fingR: [0, 0, -28] }],
      [.52, { chest: [-14, -14, -6], head: [-18, 10, 8], root: [0, .07, .06], kR: [0, .24, .16], aR: [.50, .86, .14] }],
      [.64, { hips: [6, 2, 0], spine: [6, 0, 0], chest: [8, 4, 6], neck: O3, head: [8, 0, 4], root: [0, -.16, .06], kL: O3, kR: [0, 0, .12], aR: [.60, -.60, .53], fR: [-.30, .40, .87], hR: [-.76, .62, .10], fingR: O3 }],
      [.73, { hips: O3, spine: O3, chest: [-2, 0, 0], head: [-2, 0, 0], root: [0, 0, .02], kR: [0, .02, .04], ...STR }]]),
    // the bass: one knee up to his chin, and the boot, the lute and the hand go into the boards together
    slam: ba(.84, [[.18, 'whoosh'], [.34, 'cast']], [
      [.17, { hips: [-8, 6, 0], spine: [-10, 4, 0], chest: [-12, 6, 12], neck: O3, head: [-8, -8, 6], root: [.03, .06, -.06], kL: O3, kR: [0, .42, .22], aR: [.84, .40, .36], fR: [.30, .92, .24], hR: [-.60, .50, -.60], fingR: [0, 0, -20] }],
      [.25, { hips: [2, 4, 0], chest: [4, 0, 4], root: [.02, -.08, .06], kR: [0, .26, .28], aR: [.74, -.10, .66], fR: [-.10, .60, .79], hR: [-.76, .62, -.10] }, 'l'],
      [.30, { aR: [.54, -.60, .59], fR: [-.40, .18, .90], hR: [-.81, .53, .26], kR: [0, .10, .28] }, 'l'],
      [.345, { hips: [16, 0, 0], spine: [18, 0, 0], chest: [24, 6, -14], neck: [2, 0, 0], head: [6, -4, -6], root: [0, -.32, .14], kL: [.02, 0, -.08], kR: [.03, 0, .26], ...DN, fingR: [0, 0, 20] }, 'l'],
      [.48, { chest: [28, 10, -18], head: [10, -8, -10], root: [0, -.36, .14], aR: [.70, -.60, .39], fR: [.50, -.76, .42], hR: [-.60, .40, .69], fingR: [0, 0, -20] }, 'o'],
      [.62, { hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 10], neck: O3, head: [-8, 0, 6], root: [0, .01, .06], kL: O3, kR: [0, .05, .10], ...UP, fingR: O3 }],
      [.72, { hips: [2, 0, 0], chest: [4, 0, 2], head: [4, 0, 0], root: [0, -.06, .02], kR: [0, 0, .04], ...STR }]]),
    // the neck of the lute is levelled at them, and the hip gives it the push
    push: ba(.64, [[.14, 'whoosh'], [.25, 'cast']], [
      [.12, { hips: [2, 12, 0], spine: [2, 6, 0], chest: [4, 10, 0], neck: O3, head: [2, -14, 0], root: [-.02, -.12, -.08], kL: [0, .04, .02], kR: O3, ...UP }],
      [.19, { hips: [0, -14, 0], spine: [0, -10, 0], chest: [2, -14, -6], head: [0, 26, 0], root: [0, -.12, .06], kL: [0, .04, .20], aR: [.60, -.60, .53] }, 'l'],
      [.255, { hips: [-10, -34, 0], spine: [-6, -18, -4], chest: [0, -26, -18], neck: [0, 10, 0], head: [-6, 48, 10], root: [0, -.16, .18], kL: [.04, 0, .28], kR: [.02, .02, -.04], ...DN, fingR: [0, 0, 20] }, 'l'],
      [.36, { hips: [-12, -36, 0], chest: [-4, -28, -22], root: [0, -.12, .22], aR: [.76, -.62, -.20], fR: [.60, -.70, .39], hR: [-.60, .30, .74], fingR: [0, 0, -20] }, 'o'],
      [.46, { hips: [-2, -20, 0], spine: [0, -8, 0], chest: [4, -14, -6], head: [4, 26, 4], root: [0, -.16, .12], kL: [.02, 0, .18], ...UP, fingR: O3 }]]),
    // for once he plays to nobody: down on one heel, the brow against the neck of the lute, three soft notes
    pray: ba(2.3, [[.9, 'cast']], [
      [.42, { hips: [8, 6, 0], spine: [12, 0, 4], chest: [14, 6, 6], neck: [6, 6, 0], head: [16, 14, -10], root: [0, -.52, -.08], kL: [.03, 0, .22], kR: [.03, .06, -.30], ...UP }],
      [.56, { ...DN, chest: [16, 6, 8] }], [.74, { ...UP, chest: [13, 5, 4], root: [0, -.51, -.08] }], [.92, { ...DN, chest: [17, 8, 8], head: [20, 16, -12] }], [1.14, { ...UP, chest: [13, 2, 2], head: [14, 10, -4] }], [1.36, { ...DN, chest: [18, 6, 8], head: [22, 14, -12], root: [0, -.53, -.08] }],
      [1.60, { chest: [10, 0, 2], head: [0, 0, 0], root: [0, -.50, -.06], aR: [.60, -.60, .53], fR: [-.10, .30, .95], hR: [-.70, .70, .10], fingR: [0, 0, -14] }],
      [2.02, { hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], neck: O3, head: [-6, 0, 4], root: [0, -.03, 0], kL: [0, 0, .04], kR: [0, .02, -.06], ...STR, fingR: O3 }]]),
    // rolled up round the lute like a cat round a bottle; the stretch, the yawn behind the hand, and then he remembers that he is being looked at
    wake: { ...ba(2.7, [], [
      [0, { hips: [18, 0, 0], spine: [20, 0, 0], chest: [24, 0, 4], neck: [10, 6, 0], head: [24, 16, -10], root: [0, -.56, -.04], kL: [.04, 0, .16], kR: [.05, .06, -.30], ...LAP }],
      [.60, { chest: [20, 0, 2], head: [10, 20, -4], root: [0, -.55, -.04] }],
      [1.05, { hips: [-4, 0, 0], spine: [-10, 0, 4], chest: [-16, -8, 6], neck: [-8, 0, 0], head: [-18, 4, 6], root: [0, -.10, .02], kL: [0, 0, .06], kR: [.01, .02, -.10], aR: [.80, .56, .20], fR: [.50, .86, .10], hR: [-.60, .20, -.77], fingR: [0, 0, -26] }],
      [1.35, { chest: [-18, 4, 10], head: [-22, -4, 8], root: [0, .07, .02], kL: O3, kR: O3, aR: [.60, .78, .16], fR: [.30, .94, .14] }],
      [1.62, { hips: O3, spine: [2, 0, 0], chest: [4, 6, 0], neck: O3, head: [8, -6, -6], root: [0, -.06, 0], aR: [.60, -.10, .79], fR: [-.62, .70, .34], hR: [-.40, .80, -.44], fingR: [0, 0, -10] }],
      [1.90, { chest: [-2, -6, 0], head: [-4, 14, 0], root: [0, -.02, 0], kR: [0, .12, .06], aR: [.78, .30, .55], fR: [.20, .86, .47], hR: [-.60, .70, -.30] }], [1.99, { aR: [.62, -.40, .67], fR: [-.24, .40, .88], hR: [-.81, .53, .26] }, 'l'],
      [2.06, { hips: [4, 6, 0], spine: [6, 0, 0], chest: [10, 8, 10], head: [12, -4, 4], root: [0, -.12, .04], kR: [0, 0, .08], ...DN, fingR: O3 }, 'l'],
      [2.24, { hips: [-4, 0, 0], spine: [-6, 0, 2], chest: [-8, -4, 14], head: [-12, 6, 8], root: [0, 0, .04], aR: [.86, .06, .50], fR: [.80, .46, .38], hR: [-.10, .80, -.60], fingR: [0, 0, -20] }, 'o'], [2.46, { hips: O3, spine: O3, chest: [0, 0, 4], head: [-2, 0, 4], root: [0, -.03, .02], kR: [0, 0, .03], ...UP, fingR: O3 }]]), out: .5, full: true, fade: .1 },
  },
  // ---- what he does with his skills: every one of them is a number, and he is in it
  skills: {
    // rocked like a child: the weight goes from foot to foot, the strings are only stroked, and at the end the open hand is held out to his friends
    'Hymn of Mending': ba(1.24, [[.21, 'whoosh'], [.42, 'cast']], [
      [.16, { hips: [2, 4, 4], spine: [4, 0, 4], chest: [6, 6, 6], neck: O3, head: [12, -4, 10], root: [.07, -.08, 0], kL: O3, kR: [0, .02, 0], ...UP }], [.42, { hips: [2, -4, -4], spine: [2, 0, -4], chest: [2, -6, -4], head: [8, 4, -8], root: [-.08, -.05, 0], kL: [0, .02, 0], kR: O3, ...DN }],
      [.64, { hips: [0, 4, 4], spine: [0, 0, 4], chest: [0, 4, 6], head: [4, -4, 8], root: [.07, -.07, .02], kL: O3, kR: [0, .02, 0], ...UP }],
      [.84, { hips: [-2, -4, 0], spine: [-4, 0, 0], chest: [-6, -10, 0], head: [-4, 8, 4], root: [0, -.02, .06], kL: [0, 0, .08], kR: O3, aR: [.60, -.16, .78], fR: [.46, .06, .89], hR: [-.10, .92, -.38], fingR: [0, 0, -26] }], [1.02, { chest: [-6, -18, 0], aR: [.80, -.10, .59], fR: [.70, .10, .70] }],
      [1.14, { hips: O3, spine: O3, chest: [0, 0, 0], head: O3, root: [0, -.04, .02], kL: [0, 0, .02], ...UP, fingR: O3 }]]),
    // the tenor's third act: the fist upon the heart, the chest behind it; the chin; and the arm goes up with a sword in it that is not there
    'Ballad of Valor': ba(1.20, [[.21, 'whoosh'], [.42, 'cast']], [
      [.16, { hips: [-2, 10, 0], spine: [2, 4, 0], chest: [6, 10, 0], neck: O3, head: [12, -10, 0], root: [0, -.08, -.02], kL: [0, 0, .06], kR: O3, aR: [.50, -.60, .62], fR: [-.86, .44, .26], hR: [-.30, .90, .30], fingR: [0, 0, 24] }], [.24, { chest: [2, 8, 0], root: [0, -.04, 0], aR: [.60, -.46, .65] }], [.31, { chest: [7, 10, 0], head: [10, -10, 0], root: [0, -.08, 0], aR: [.50, -.60, .62] }, 'o'],
      [.43, { hips: [-6, -4, 0], spine: [-8, 0, 0], chest: [-12, -8, 0], neck: [-4, 0, 0], head: [-10, 8, 0], root: [0, .05, .14], kL: [0, 0, .24], kR: [0, .04, 0], aR: [.44, .88, .20], fR: [.14, .98, .10], hR: [-.50, .20, -.84], fingR: [0, 0, 24] }],
      [.80, { chest: [-14, -12, 0], head: [-14, 12, 4], root: [0, .02, .16], aR: [.54, .82, .18], fR: [.20, .97, .10] }],
      [1.02, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 4], neck: O3, head: [4, 0, 4], root: [0, -.10, .06], kL: [0, 0, .10], kR: O3, ...UP, fingR: O3 }]]),
    // the shoes have started: heel, toe, heel, toe, as fast as the hand goes over the strings, and he looks down at them and cannot help it
    'Song of Swiftness': ba(1.18, [[.21, 'whoosh'], [.42, 'cast']], [
      [.10, { hips: [2, 6, 0], spine: [2, 0, 0], chest: [4, 4, 0], neck: O3, head: [16, 6, 0], root: [.03, -.07, 0], kL: O3, kR: [0, .13, .10], ...UP }], [.18, { hips: [2, -6, 0], chest: [2, -4, 0], root: [-.03, -.05, 0], kL: [0, .13, .10], kR: O3, ...DN }], [.26, { hips: [2, 6, 0], chest: [4, 4, 0], root: [.03, -.07, 0], kL: O3, kR: [.04, .15, -.06], ...UP }], [.34, { hips: [2, -6, 0], chest: [2, -4, 0], root: [-.03, -.05, 0], kL: [.04, .15, -.06], kR: O3, ...DN }],
      [.43, { hips: [-4, 10, 0], spine: [-4, 0, 0], chest: [-6, 8, 8], head: [-6, -10, 6], root: [.04, .06, .04], kL: [0, .03, 0], kR: [.02, .26, .22], ...UP }], [.53, { hips: [0, -8, 0], chest: [2, -6, 0], head: [8, 6, 0], root: [-.03, -.08, .02], kL: [0, .14, .12], kR: O3, ...DN }], [.62, { hips: [0, 8, 0], chest: [0, 6, 4], root: [.03, -.05, .02], kL: O3, kR: [0, .16, .14], ...UP }], [.71, { hips: [0, -8, 0], chest: [2, -6, 0], root: [-.03, -.07, .02], kL: [.03, .15, -.06], kR: O3, ...DN }],
      [.83, { hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 8], head: [-8, 0, 6], root: [0, .10, .03], kL: [-.03, .04, 0], kR: [-.05, .05, .04], ...UP }], [.95, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [6, 0, 0], head: [6, 0, 0], root: [0, -.13, .02], kL: O3, kR: O3, ...DN }]]),
    // bowed, not struck: the forearm is drawn across the strings as long as an arm is, down and up, and the cheek lies on the wood
    'Dirge of Sorrow': ba(1.16, [[.17, 'whoosh'], [.34, 'cast']], [
      [.15, { hips: [4, 0, 0], spine: [8, 4, 0], chest: [10, 8, -4], neck: [6, 6, 0], head: [12, 14, 16], root: [.03, -.14, -.02], kL: O3, kR: O3, aR: [.40, -.70, .59], fR: [-.70, .30, .65], hR: [-.60, .60, .53] }],
      [.44, { hips: [4, -6, 0], spine: [10, -4, 0], chest: [14, -10, 4], head: [14, 16, 18], root: [-.04, -.18, .02], aR: [.84, -.40, .36], fR: [.60, -.16, .78], hR: [-.30, .70, .64] }],
      [.76, { hips: [2, 6, 0], spine: [6, 4, 0], chest: [8, 10, -4], head: [10, 12, 14], root: [.04, -.12, 0], aR: [.36, -.66, .66], fR: [-.76, .34, .55], hR: [-.60, .60, .53] }], [.98, { hips: [2, -2, 0], spine: [4, 0, 0], chest: [6, -4, 0], neck: O3, head: [8, 6, 6], root: [0, -.08, 0], aR: [.60, -.60, .53], fR: [0, 0, 1], hR: [-.60, .70, .39] }]]),
    // out of the crypt with them: the palm turned up, low, and lifted; not enough; and once more, and he goes up on his toes for the sopranos
    'Chorus of Spirits': ba(1.18, [[.21, 'whoosh'], [.42, 'cast']], [
      [.12, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [10, -4, 0], neck: O3, head: [-2, 4, 0], root: [0, -.22, .02], kL: [.02, 0, .04], kR: O3, aR: [.60, -.74, .30], fR: [.40, -.50, .77], hR: [.10, .70, -.71], fingR: [0, 0, -26] }], [.24, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [2, -4, 0], root: [0, -.08, .03], aR: [.66, -.30, .69], fR: [.40, .30, .87] }], [.31, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [8, -4, 0], root: [0, -.16, .03], aR: [.60, -.66, .45], fR: [.40, -.30, .87] }],
      [.44, { hips: [-6, -4, 0], spine: [-8, 0, 0], chest: [-12, -8, 0], neck: [-4, 0, 0], head: [-10, 4, 0], root: [0, .07, .05], kL: [0, .02, .04], aR: [.60, .50, .62], fR: [.36, .80, .48], hR: [.10, .40, -.91] }],
      [.60, { chest: [-14, -12, 6], head: [-14, 8, -6], root: [-.02, .08, .05], aR: [.66, .60, .45], fR: [.40, .86, .32] }], [.76, { chest: [-12, 4, -4], head: [-12, -6, 6], root: [.02, .07, .05], aR: [.50, .60, .62], fR: [.20, .88, .43] }],
      [.95, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], neck: O3, head: [4, 0, 4], root: [0, -.10, .02], kL: O3, ...DN, fingR: O3 }], [1.05, { chest: [0, 0, 2], root: [0, -.02, 0], ...STR }]]),
    // one run over all of them: from the last fret to the bridge and off the end, and it spins him on his heel till the cape stands out
    'Rhapsody Nova': ba(1.02, [[.18, 'whoosh'], [.36, 'cast']], [
      [.14, { hips: [0, 22, 0], spine: [2, 12, 0], chest: [4, 24, 4], neck: O3, head: [8, -20, -6], root: [.02, -.10, -.02], kL: O3, kR: [0, .04, .06], aR: [-.04, -.50, .86], fR: [-.70, .30, .65], hR: [-.60, .70, .39] }],
      [.26, { hips: [0, 4, 0], chest: [2, 0, 0], head: [6, 0, 0], root: [0, -.12, .02], kR: [0, .10, .10], aR: [.30, -.76, .58], fR: [-.44, 0, .90] }, 'l'],
      [.36, { hips: [-2, -26, 0], spine: [-4, -14, 0], chest: [-8, -30, 8], head: [-6, 40, 6], root: [-.02, .03, .04], kL: [0, .02, 0], kR: [.02, .16, -.10], aR: [.80, -.46, .39], fR: [.50, -.30, .81], hR: [-.30, .70, .64], fingR: [0, 0, -16] }, 'l'],
      [.54, { hips: [-4, -34, 0], chest: [-12, -36, 12], head: [-10, 50, 8], root: [-.02, .02, .03], kR: [.06, .10, -.16], aR: [.92, .20, .34], fR: [.86, .46, .20], hR: [-.10, .80, -.60], fingR: [0, 0, -26] }, 'o'],
      [.76, { hips: [2, -8, 0], spine: [2, -4, 0], chest: [4, -10, 0], head: [4, 14, 0], root: [0, -.12, .02], kL: O3, kR: [.03, 0, -.06], ...UP, fingR: O3 }], [.88, { chest: [0, 0, 2], root: [0, -.02, 0], ...STR }]]),
    // legs apart, the head goes down with the hand, and the neck of the lute is jerked at them
    'Power Chord': ba(.60, [[.08, 'whoosh'], [.22, 'cast']], [
      [.12, { hips: [-4, -8, 0], spine: [-8, -4, 0], chest: [-12, -12, 10], neck: [-4, 0, 0], head: [-14, 10, 0], root: [-.02, .06, -.02], kL: [.06, .10, .04], kR: [.02, 0, 0], aR: [.70, .60, .39], fR: [.30, .90, .30], hR: [-.60, .50, -.62], fingR: [0, 0, -14] }],
      [.17, { chest: [0, -10, 0], root: [-.01, -.10, .04], kL: [.14, .03, .08], aR: [.66, -.10, .74], fR: [-.10, .60, .79], hR: [-.74, .62, -.20] }, 'l'], [.20, { aR: [.50, -.62, .60], fR: [-.42, .18, .89], hR: [-.81, .53, .26] }, 'l'],
      [.23, { hips: [6, -16, 0], spine: [8, -8, 0], chest: [12, -14, -16], neck: [6, 0, 0], head: [24, 16, -8], root: [0, -.27, .06], kL: [.17, 0, .10], kR: [.12, 0, -.08], ...DN, fingR: [0, 0, 20] }, 'l'],
      [.36, { hips: [-2, -18, 0], spine: [-4, -8, 0], chest: [-6, -16, -8], neck: O3, head: [-10, 24, 0], root: [0, -.24, .08], aR: [.80, -.56, .20], fR: [.60, -.60, .53], hR: [-.40, .50, .77], fingR: [0, 0, -20] }, 'o'],
      [.48, { hips: [2, -4, 0], spine: [2, 0, 0], chest: [4, -4, 0], head: [8, 4, 0], root: [0, -.12, .03], kL: [.05, .02, .04], kR: [.04, .01, -.02], ...UP, fingR: O3 }]]),
    // a jump, both knees to the belt, and the riff goes through the boards with both boots
    'Shockwave Riff': ba(1.02, [[.19, 'whoosh'], [.38, 'cast']], [
      [.13, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: O3, head: [-2, 0, 0], root: [0, -.28, -.02], kL: O3, kR: O3, ...UP }],
      [.25, { hips: [2, 4, 0], spine: [-4, 0, 0], chest: [-8, 4, 10], head: [-6, -4, 0], root: [0, .34, .04], kL: [.03, .46, .10], kR: [.03, .52, .02], aR: [.70, .40, .59], fR: [.10, .90, .42], hR: [-.60, .60, -.53] }], [.32, { root: [0, .16, .08], kL: [.04, .22, .10], kR: [.04, .24, -.02], aR: [.60, -.36, .71], fR: [-.36, .40, .84], hR: [-.81, .53, .10] }, 'l'],
      [.385, { hips: [10, 0, 0], spine: [12, 0, 0], chest: [16, 0, -10], neck: [4, 0, 0], head: [12, 0, 0], root: [0, -.34, .10], kL: [.09, 0, .10], kR: [.09, 0, -.08], ...DN }, 'l'], [.46, { chest: [14, 4, -6], root: [0, -.30, .10], ...UP }], [.54, { chest: [17, 0, -10], head: [16, 0, 0], root: [0, -.34, .10], ...DN }], [.62, { chest: [12, 4, -4], root: [0, -.28, .09], ...UP }], [.70, { chest: [14, 0, -6], root: [0, -.30, .08], ...DN }],
      [.86, { hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 6], neck: O3, head: [-6, 0, 4], root: [0, .01, .03], kL: [.02, 0, .03], kR: [.02, 0, -.02], ...UP }]]),
    // one long string and one long bow: he leans away from the neck he is aiming, and draws, and draws back, each stroke higher on his toes
    'Resonance Beam': { ...ba(2.3, [[.14, 'roar'], [.30, 'hit']], [
      [.14, { hips: [2, -10, 0], spine: [2, -8, 0], chest: [4, -10, 0], neck: O3, head: [2, 20, 0], root: [0, -.12, -.02], kL: [.02, .02, .10], kR: O3, aR: [.44, -.70, .56], fR: [-.70, .26, .67], hR: [-.60, .60, .53] }],
      ...[[.30, 0], [.72, 1], [1.14, 2], [1.56, 3]].flatMap(([t, i]) => [[t, { hips: [-4 - i, -30, 0], spine: [-4 - i * 2, -16, 0], chest: [-4 - i * 2, -24, -6], head: [-4 - i * 2, 44 + i, 8], root: [0, -.16 + i * .04, .08], kL: [.04, 0, .24], kR: [.03, 0, -.08], aR: [.40, -.76, .51], fR: [-.60, .20, .77], hR: [-.60, .60, .53] }], [t + .21, { chest: [-8 - i * 2, -28, -2], root: [-.01, -.12 + i * .04, .05], aR: [.84, -.44, .32], fR: [.56, -.20, .80], hR: [-.30, .70, .64] }]]),
      [2.04, { hips: [2, -8, 0], spine: [2, -4, 0], chest: [4, -8, 0], head: [6, 12, 4], root: [0, -.10, .03], kL: [.02, 0, .10], kR: [.01, 0, -.02], ...UP }]]), strain: .36 },
    // it is let down from the loft on a rope, and the rope is let go; he has just time to pull his foot away
    'Bass Drop': ba(.86, [[.10, 'whoosh'], [.26, 'cast']], [
      [.13, { hips: [-4, 0, 0], spine: [-6, 0, 0], chest: [-10, -4, 0], neck: [-4, 0, 0], head: [-16, 4, 0], root: [0, .06, .02], kL: [0, 0, .06], kR: O3, aR: [.36, .90, .24], fR: [.10, .97, .20], hR: [-.90, .10, .40], fingR: [0, 0, 24] }],
      [.205, { hips: [2, 0, 0], chest: [0, 0, 0], head: [-8, 0, 0], root: [0, -.08, .02], aR: [.56, .30, .77], fR: [.10, .97, .20] }, 'l'], [.265, { hips: [6, 4, 0], spine: [6, 0, 0], chest: [10, 6, 0], neck: O3, head: [0, -4, 0], root: [0, -.24, 0], aR: [.70, -.40, .59], fR: [.30, .10, .95], hR: [-.70, .60, .38], fingR: [0, 0, -28] }, 'l'],
      [.40, { hips: [-8, 0, 0], spine: [4, 0, 0], chest: [8, 0, 0], head: [12, 0, 0], root: [0, .02, -.18], kL: [0, .24, -.10], kR: [0, 0, -.16], aR: [.90, .10, .42], fR: [.84, .44, .32], hR: [-.10, .80, -.60] }],
      [.58, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], head: [8, 0, 6], root: [0, -.12, -.12], kL: [0, 0, -.10], kR: [0, 0, -.14], aR: [.64, -.66, .40], fR: [-.10, .10, .99], hR: [-.76, .62, .20], fingR: O3 }], [.72, { chest: [-2, 0, 2], head: [-4, 0, 6], root: [0, -.01, -.04], kL: [0, .01, -.03], kR: [0, .02, -.04], ...STR }]]),
    // harps, from one wall to the other: the back of the hand runs along the whole row, and he sidles after it
    'Wall of Sound': ba(1.16, [[.21, 'whoosh'], [.42, 'cast']], [
      [.17, { hips: [2, 18, 0], spine: [2, 10, 0], chest: [4, 24, 0], neck: O3, head: [2, -22, 0], root: [.08, -.10, .02], kL: [.10, 0, .02], kR: O3, aR: [-.10, -.10, .99], fR: [-.50, .30, .81], hR: [-.30, .90, -.30], fingR: [0, 0, -20] }],
      [.32, { hips: [0, 4, 0], chest: [0, 0, 0], head: [0, 0, 0], root: [-.02, -.12, .04], kL: [.06, 0, .02], kR: [.10, .04, .02], aR: [.44, 0, .90], fR: [.16, .20, .97], hR: [-.10, .97, -.20] }],
      [.44, { hips: [0, -12, 0], spine: [0, -8, 0], chest: [-4, -22, 0], head: [0, 20, 0], root: [-.12, -.10, .03], kL: [-.06, 0, .02], kR: [.18, 0, .02], aR: [.84, .04, .54], fR: [.80, .16, .58], hR: [.10, .97, -.20] }],
      [.62, { hips: [0, -18, 0], chest: [-6, -34, 0], head: [-2, 30, 4], root: [-.16, -.07, .02], aR: [.90, .20, .10], fR: [.94, .34, 0], hR: [.20, .90, -.40] }, 'o'],
      [.86, { hips: [2, -4, 0], spine: [2, 0, 0], chest: [4, -4, 4], head: [6, 4, 4], root: [-.05, -.10, .01], kL: [-.05, .03, 0], kR: [.08, 0, 0], ...UP, fingR: O3 }], [1.0, { chest: [0, 0, 2], root: [0, -.03, 0], kL: O3, kR: [0, .02, 0], ...STR }]]),
    // he takes in all the air there is in the house; and gives it back
    'Sonic Boom': ba(1.12, [[.20, 'whoosh'], [.40, 'cast']], [
      [.12, { hips: [-3, 0, 0], spine: [-4, 0, 0], chest: [-7, 0, 0], neck: [-3, 0, 0], head: [-6, 0, 0], root: [0, .03, -.05], aR: [.80, -.48, .36], fR: [.66, .10, .74], hR: [-.60, .76, 0], fingR: [0, 0, -14] }, 'l'],
      [.28, { hips: [-6, 0, 0], spine: [-10, 0, 0], chest: [-16, 0, 0], neck: [-6, 0, 0], head: [-16, 0, 0], root: [0, .10, -.12], kL: [0, 0, -.02], kR: [0, 0, -.06], aR: [.80, -.30, -.50], fR: [.70, .20, -.68], hR: [-.40, .80, -.44], fingR: [0, 0, -20] }], [.34, { chest: [-18, 0, 0], root: [0, .12, -.14] }], [.37, { chest: [-8, 0, 0], root: [0, 0, .02], aR: [.84, -.44, .10], fR: [.80, .16, .30], hR: [-.46, .86, -.16] }, 'l'],
      [.405, { hips: [8, 0, 0], spine: [8, 0, 0], chest: [6, 0, 0], neck: [12, 0, 0], head: [-14, 0, 0], root: [0, -.20, .16], kL: [.04, 0, .20], kR: [.04, 0, -.10], aR: [.70, -.50, .51], fR: [.46, .10, .88], hR: [-.50, .80, .20] }, 'l'],
      [.52, { hips: [10, 0, 0], chest: [10, 4, 0], neck: [16, 0, 0], head: [-18, 0, 4], root: [0, -.25, .20], aR: [.86, -.10, .50], fR: [.76, .40, .51], hR: [-.10, .90, -.40] }, 'o'], [.70, { chest: [12, -4, 0], head: [-16, 0, -4], root: [0, -.26, .20] }],
      [.86, { hips: [4, 0, 0], spine: [8, 0, 0], chest: [12, 0, 0], neck: [4, 0, 0], head: [16, 0, 0], root: [0, -.20, .08], kL: [.02, 0, .10], kR: [.02, 0, -.04], aR: [.40, -.86, .30], fR: [-.20, -.40, .89], hR: [-.80, .50, .30], fingR: O3 }], [1.0, { hips: O3, spine: O3, chest: O3, neck: O3, head: [-2, 0, 4], root: [0, -.02, .02], kL: [0, 0, .03], kR: O3, ...STR }]]),
    // fingers snapped over his head, the hand comes down in front of his face like the curtain, and a finger on the lips
    'House Lights Down': ba(1.06, [[.17, 'whoosh'], [.34, 'cast']], [
      [.15, { hips: [-2, -4, 0], spine: [-4, 0, 0], chest: [-6, -8, -4], neck: O3, head: [-6, 10, 4], root: [-.02, .02, 0], kL: O3, kR: O3, aR: [.50, .80, .33], fR: [.24, .94, .24], hR: [-.60, .20, -.77], fingR: [0, 0, -6] }], [.21, { aR: [.54, .74, .40], fR: [.16, .90, .40], fingR: [0, 0, 24] }, 'o'],
      [.34, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], head: [12, 0, 0], root: [0, -.18, .02], kL: [.02, 0, .04], kR: [.02, 0, 0], aR: [.44, -.40, .80], fR: [-.10, -.16, .98], hR: [-.90, .20, .39], fingR: [0, 0, -20] }],
      [.54, { hips: [2, 6, 0], spine: [4, 4, 0], chest: [6, 10, 0], head: [2, -14, 8], root: [0, -.16, .03], aR: [.50, -.36, .79], fR: [-.66, .70, .28], hR: [-.40, .80, -.44], fingR: [0, 0, 10] }], [.78, { chest: [6, -6, 0], head: [2, 12, -8], root: [0, -.15, .03] }],
      [.94, { hips: O3, spine: O3, chest: O3, head: [0, 0, 0], root: [0, -.03, 0], kL: O3, kR: O3, aR: [.44, -.76, .48], fR: [-.40, .30, .87], hR: [-.76, .62, .10], fingR: O3 }]]),
    // in on the curtain rope: one hand over his head on it, boots first
    Swashbuckle: { ...ba(.74, [[.08, 'whoosh'], [.24, 'hit']], [
      [.11, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [2, -4, 0], neck: O3, head: [-4, 4, 0], root: [0, -.14, -.12], kL: O3, kR: [0, 0, -.06], aR: [.40, .80, .45], fR: [.10, .97, .20], hR: [-.90, .20, .38], fingR: [0, 0, 24] }],
      [.24, { hips: [-26, 8, 0], spine: [-6, 0, 0], chest: [-4, 6, 0], neck: [6, 0, 0], head: [18, -8, 0], root: [0, .10, .16], kL: [.02, .52, .74], kR: [.02, .34, .56], aR: [.36, .92, .10], fR: [.04, .99, -.10] }],
      [.40, { hips: [-20, 4, 0], chest: [-2, 2, 0], root: [0, .14, .14], kL: [.02, .44, .62], kR: [.02, .28, .40], aR: [.36, .90, -.20], fR: [.04, .97, -.24] }],
      [.54, { hips: [6, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], neck: O3, head: [0, 0, 0], root: [0, -.24, .08], kL: [.04, 0, .24], kR: [.04, 0, -.10], aR: [.90, .20, .38], fR: [.84, .50, .20], hR: [-.20, .80, -.56], fingR: [0, 0, -20] }], [.65, { hips: O3, spine: O3, chest: [0, 0, 0], root: [0, -.04, .03], kL: [0, 0, .08], kR: [0, .01, -.03], ...UP, fingR: O3 }]]), full: true },
    // the lute is held at arm's length from the great harp till it howls; he leans back from it, further than a man can, and his whole trunk goes round in a circle over his hips
    'Feedback Loop': ba(1.0, [[.17, 'whoosh'], [.34, 'cast']], [
      [.12, { hips: [6, 10, 0], spine: [8, 6, 0], chest: [10, 12, -8], neck: O3, head: [10, -10, 0], root: [.05, -.14, 0], kL: [.05, 0, .06], kR: [.04, 0, -.02], ...DN }],
      [.23, { hips: [2, 0, 10], spine: [0, 0, 8], chest: [-2, 0, 10], head: [-4, 0, 8], root: [.09, -.14, .04], aR: [.60, -.50, .62], fR: [.20, .20, .96], hR: [-.60, .70, -.20], fingR: [0, 0, -16] }],
      [.345, { hips: [-12, -6, 2], spine: [-14, 0, 2], chest: [-20, -6, 2], neck: [-6, 0, 0], head: [-18, 4, 4], root: [.02, -.18, .16], kL: [.05, 0, .10], kR: [.05, .05, -.02], aR: [.88, 0, .47], fR: [.80, .40, .44], hR: [-.30, .90, -.36] }],
      [.50, { hips: [-8, -8, -8], spine: [-8, 0, -8], chest: [-12, -8, -10], head: [-10, 6, -8], root: [-.08, -.16, .12], aR: [.90, .16, .40], fR: [.80, .56, .20] }],
      [.64, { hips: [6, 0, -6], spine: [8, 0, -4], chest: [10, 0, -6], neck: O3, head: [10, 0, -6], root: [-.06, -.15, .02], aR: [.70, -.60, .39], fR: [.10, .10, .99], hR: [-.70, .68, .10], fingR: [0, 0, 0] }], [.76, { hips: [4, 4, 2], spine: [4, 0, 2], chest: [6, 4, 2], head: [6, -4, 4], root: [.02, -.12, .02], kL: [.02, 0, .03], kR: [.02, 0, 0], ...DN }], [.88, { hips: O3, spine: O3, chest: [0, 0, 4], head: [-2, 0, 4], root: [0, -.03, .01], ...UP }]]),
    // the turning is the game's; the waltz is his: down on one, up on two, up on three, the free arm round a lady who is not there, and his eyes on her
    'Bladestorm Waltz': { ...ba(3.8, [[.12, 'roar'], [.28, 'hit']], [
      [.14, { hips: [4, 6, 0], spine: [2, 4, 0], chest: [4, 8, 0], neck: O3, head: [8, 6, 0], root: [0, -.16, 0], kL: [.02, 0, .04], kR: O3, aR: [.60, -.50, .62], fR: [.20, .20, .96], hR: [-.60, .76, .10], fingR: [0, 0, -14] }],
      ...Array.from({ length: 5 }, (_, i) => { const t = .28 + i * .66, s = i % 2 ? -1 : 1, big = 1 + i * .06; return [
        [t, { hips: [4, s * 8, s * 5], spine: [0, 0, -s * 3], chest: [2, s * 4, s * 8 * big], neck: [0, -8, 0], head: [2, -20, -s * 8], root: [s * .06, -.17, .04], kL: s > 0 ? [.10, 0, .06] : O3, kR: s > 0 ? O3 : [.10, 0, .06], aR: [.86, .06, .50], fR: [.16, .30, .94], hR: [-.50, .86, 0] }],
        [t + .23, { hips: [-2, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, -s * 2], head: [-4, -24, 0], root: [s * .02, .05, .02], kL: [0, .02, 0], kR: [0, .02, 0], aR: [.86, .16, .48], fR: [.20, .40, .89] }],
        [t + .44, { hips: [-3, -s * 4, 0], chest: [-8 * big, -s * 4, -s * 4], head: [-8, -26, s * 4], root: [-s * .02, .08, .01], kL: [0, .02, .02], kR: [0, .02, -.02], aR: [.88, .20, .43], fR: [.24, .46, .86] }]]; }).flat(),
      [3.58, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [10, -4, 0], neck: O3, head: [14, 0, 0], root: [0, -.16, -.02], kL: O3, kR: [0, 0, -.12], aR: [.90, -.10, .42], fR: [.84, -.10, .53], hR: [-.30, .90, .20] }]]), home: 3.6 },
    // there; there; and there: he sets them off with one finger, each higher than the last, and at the third he ducks
    'Firework Finale': ba(1.24, [[.22, 'whoosh'], [.44, 'hit']], [
      [.13, { hips: [0, 8, 0], spine: [-2, 4, 0], chest: [-4, 12, 0], neck: O3, head: [-6, -4, 0], root: [.03, -.05, 0], kL: O3, kR: [0, .04, .04], aR: [.10, .30, .95], fR: [-.10, .60, .79], hR: [-.60, .70, -.40], fingR: [0, 0, 10] }], [.20, { chest: [2, 6, 0], root: [.02, -.12, 0], aR: [.30, -.20, .93], fR: [-.20, .60, .77] }],
      [.27, { hips: [0, -4, 0], spine: [-4, 0, 0], chest: [-8, -6, 0], head: [-12, 6, 0], root: [-.02, .01, .02], kR: [0, .01, .06], aR: [.60, .56, .57], fR: [.40, .80, .44] }, 'o'], [.35, { chest: [2, -2, 0], root: [-.01, -.12, .02], aR: [.60, -.10, .79], fR: [.10, .76, .64] }],
      [.44, { hips: [-4, 0, 0], spine: [-8, 0, 0], chest: [-14, 0, -4], neck: [-4, 0, 0], head: [-20, 0, 0], root: [0, .12, .03], kL: [0, .02, 0], kR: [0, .10, -.10], aR: [.26, .96, .10], fR: [.04, .99, .06], hR: [-.60, .10, -.79] }, 'o'], [.60, { chest: [-15, 0, -4], root: [0, .12, .03] }],
      [.76, { hips: [8, 0, 0], spine: [12, 0, 0], chest: [16, 4, 0], neck: [6, 0, 0], head: [12, 0, 10], root: [0, -.32, -.04], kL: [.03, 0, 0], kR: [.03, 0, 0], aR: [.70, .30, .65], fR: [-.60, .76, -.20], hR: [-.50, .20, -.84], fingR: [0, 0, -10] }], [.92, { chest: [14, 0, 0], head: [2, -10, 12], root: [0, -.29, -.03] }],
      [1.10, { hips: O3, spine: O3, chest: [0, 0, 0], neck: O3, head: [-4, 0, 4], root: [0, -.04, 0], kL: O3, kR: O3, aR: [.50, -.60, .62], fR: [-.40, .40, .82], hR: [-.76, .62, 0], fingR: O3 }]]),
    // he turns his back on nothing: arms wide, flat out upon the air, and trusts them; and gets up off the boards by himself
    'Stage Dive': { ...ba(1.10, [[.10, 'jump'], [.40, 'whoosh']], [
      [.10, { hips: [6, 0, 0], spine: [2, 0, 0], chest: [0, 0, 0], neck: O3, head: [-8, 0, 0], root: [0, -.26, .02], kL: O3, kR: [0, 0, -.10], aR: [.86, -.46, .22], fR: [.80, -.10, .59], hR: [-.50, .84, .10], fingR: [0, 0, -20] }, 'l'],
      [.24, { hips: [36, 0, 0], spine: [-4, 0, 0], chest: [-12, 0, 0], neck: [-10, 0, 0], head: [-24, 0, 0], root: [0, .06, .10], kL: [.04, .20, -.30], kR: [.06, .30, -.44], aR: [.94, .20, .20], fR: [.94, .30, .10], hR: [-.10, .90, -.40] }],
      [.44, { hips: [58, 0, 0], spine: [-8, 0, 0], chest: [-18, 0, 0], head: [-30, 0, 0], root: [0, .02, .14], kL: [.06, .50, -.56], kR: [.08, .56, -.62], aR: [.94, .30, 0], fR: [.92, .40, -.10] }],
      [.60, { hips: [28, 0, 0], spine: [12, 0, 0], chest: [14, 0, 0], neck: O3, head: [-10, 0, 0], root: [0, -.46, .06], kL: [.05, 0, .16], kR: [.05, .06, -.40], aR: [.60, -.66, .45], fR: [.40, -.80, .45], hR: [-.60, .30, .74], fingR: [0, 0, -24] }], [.70, { chest: [16, 0, 0], head: [0, 0, 0], root: [0, -.49, .05] }],
      [.90, { hips: [-4, 0, 0], spine: [-6, 0, 0], chest: [-10, -4, 6], head: [-10, 4, 6], root: [0, .01, .04], kL: [0, 0, .08], kR: [0, .02, -.06], aR: [.86, .30, .41], fR: [.76, .60, .24], hR: [-.20, .70, -.68] }], [1.0, { hips: O3, spine: O3, chest: [0, 0, 2], head: O3, root: [0, -.06, .01], kL: [0, 0, .02], kR: O3, aR: [.60, -.50, .62], fR: [0, .30, .95], hR: [-.70, .66, 0], fingR: O3 }]]), full: true },
    // the lute is a drum: three with the flat hand on its belly, each with a heel under it, and each more certain than the last
    'Drum Roll': ba(1.0, [[.18, 'whoosh'], [.36, 'cast']], [
      [.10, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [2, 0, 4], neck: O3, head: [4, 0, 4], root: [0, -.03, 0], kL: O3, kR: [0, .09, .04], aR: [.66, -.56, .50], fR: [.10, .20, .97], hR: [-.60, .76, .20], fingR: [0, 0, -20] }], [.17, { chest: [6, 0, -2], head: [10, 0, 4], root: [0, -.08, 0], kR: [0, 0, .04], ...LAP }, 'l'],
      [.24, { chest: [0, 0, 4], head: [2, 0, 0], root: [0, -.02, 0], kL: [0, .13, .06], aR: [.72, -.40, .57], fR: [.20, .40, .89] }], [.30, { hips: [4, 0, 0], chest: [8, 0, -4], head: [12, 0, -4], root: [0, -.13, .02], kL: [0, 0, .06], ...LAP }, 'l'] , [.33, { chest: [2, 0, 4], root: [0, -.08, .02], kR: [0, .20, .10], aR: [.74, -.30, .60], fR: [.30, .56, .77] }],
      [.40, { hips: [8, 0, 0], spine: [8, 0, 0], chest: [12, 0, -8], head: [16, 0, 0], root: [0, -.24, .06], kL: [.03, 0, .06], kR: [.03, 0, .16], ...LAP }, 'l'], [.52, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [-2, 0, 8], head: [-6, 0, 6], root: [0, -.12, .06], aR: [.86, -.10, .50], fR: [.60, .60, .53], hR: [-.40, .80, -.44] }, 'o'],
      [.72, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [6, 0, 0], head: [8, 0, 4], root: [0, -.12, .03], kL: [0, 0, .03], kR: [0, 0, .06], ...LAP }], [.86, { chest: [0, 0, 2], head: [-2, 0, 4], root: [0, -.02, .01], kL: O3, kR: [0, .02, .02], ...STR, fingR: O3 }]]),
    // the arm straight out, and he is already looking somewhere else when he opens the hand
    'Mic Drop': ba(1.06, [[.18, 'whoosh'], [.36, 'cast']], [
      [.16, { hips: [0, -6, 0], spine: [-2, -4, 0], chest: [-4, -10, 0], neck: O3, head: [2, 14, 0], root: [-.02, -.02, .04], kL: [0, 0, .08], kR: O3, aR: [.56, .16, .81], fR: [.50, .16, .85], hR: [-.84, .10, -.54], fingR: [0, 0, 26] }], [.30, { chest: [-6, -14, 0], neck: [0, 14, 0], head: [-10, 44, 0], root: [-.02, .01, .04], aR: [.64, .20, .74], fR: [.60, .20, .77] }],
      [.365, { fingR: [0, 0, -30], tipR: [0, 0, -14], root: [-.02, 0, .04] }, 'l'], [.44, { chest: [-4, -14, 0], root: [-.02, -.05, .04], aR: [.66, .26, .70], fR: [.62, .30, .72] }], [.68, { chest: [-7, -16, 0], neck: [0, 12, 0], head: [-14, 46, 6], root: [-.02, .01, .02], aR: [.70, .20, .68] }],
      [.88, { hips: [0, 4, 0], spine: O3, chest: [0, 4, 0], neck: O3, head: [0, 10, 4], root: [0, -.04, .01], kL: [0, 0, .02], aR: [.56, -.56, .61], fR: [-.10, .20, .97], hR: [-.76, .62, .10], fingR: O3, tipR: O3 }]]),
    // for fourteen seconds: the knees apart, the hair thrown down, up, down, and the fist left standing over all of it
    'Rock Legend': ba(1.24, [[.21, 'roar'], [.42, 'cast']], [
      [.12, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [10, 0, -8], neck: [8, 0, 0], head: [30, 0, 0], root: [0, -.24, 0], kL: [.13, 0, .06], kR: [.13, 0, -.04], ...DN }], [.22, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-8, 0, 4], neck: [-8, 0, 0], head: [-18, 0, 0], root: [0, -.14, 0], ...UP }], [.31, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [12, 0, -8], neck: [8, 0, 0], head: [32, 0, 0], root: [0, -.26, 0], ...DN }],
      [.37, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [-4, -2, 0], neck: O3, head: [4, 0, 0], root: [0, -.18, .02], aR: [.70, 0, .70], fR: [.20, .50, .84], hR: [-.76, .56, -.30] }, 'l'], [.44, { hips: [-8, 0, 0], spine: [-12, 0, 0], chest: [-18, -6, 10], neck: [-8, 0, 0], head: [-22, 0, 0], root: [0, -.10, .04], aR: [.50, .84, .20], fR: [.24, .97, .06], hR: [-.60, .10, -.79], fingR: [0, 0, 24] }], [.80, { chest: [-20, -10, 14], head: [-26, 6, 6], root: [0, -.07, .04], aR: [.60, .78, .16], fR: [.30, .95, .06] }],
      [.94, { hips: [2, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], neck: O3, head: [10, 0, 0], root: [0, -.16, .02], kL: [.08, .03, .04], kR: [.07, 0, -.02], aR: [.70, .10, .70], fR: [-.10, .70, .70], hR: [-.76, .60, -.20] }], [1.06, { chest: [2, 0, 4], head: [4, 0, 4], root: [0, -.10, .01], kL: [.02, 0, .02], kR: [.05, .02, 0], ...DN, fingR: O3 }]]),
    // the rope was old: a pull, another, and at the second it comes; he looks up, and takes one step back, out from under it
    'The Grand Finale': ba(1.24, [[.21, 'whoosh'], [.42, 'hit']], [
      [.06, { chest: [-3, 0, -2], root: [0, -.03, 0], aR: [.70, -.10, .70], fR: [.10, .66, .74], hR: [-.86, .40, .30], fingR: [0, 0, -10] }, 'l'],
      [.13, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-8, -4, -6], neck: [-4, 0, 0], head: [-16, 4, 0], root: [-.02, .08, .02], kL: O3, kR: O3, aR: [.40, .90, .16], fR: [.10, .99, .10], hR: [-.90, .10, .40], fingR: [0, 0, 24] }], [.22, { hips: [2, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [-10, 0, 0], root: [0, -.12, .02], aR: [.60, .40, .69], fR: [.10, .98, .16] }, 'o'], [.31, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-8, -4, -6], head: [-16, 4, 0], root: [-.02, .08, .02], aR: [.40, .90, .16], fR: [.10, .99, .10] }],
      [.38, { chest: [2, 0, 0], root: [0, -.12, 0], aR: [.60, .24, .76], fR: [.10, .98, .16] }, 'l'], [.43, { hips: [12, 6, 0], spine: [10, 4, 0], chest: [12, 10, 0], neck: O3, head: [2, -8, 0], root: [0, -.36, -.04], kL: [.04, 0, .04], kR: [.04, 0, -.06], aR: [.70, -.56, .44], fR: [.36, -.20, .91], hR: [-.80, .50, .33] }, 'l'],
      [.58, { hips: [4, 0, 0], spine: [4, 0, 0], chest: [4, 0, 0], neck: [-6, 0, 0], head: [-22, 0, 8], root: [0, -.26, -.06], kL: [.04, 0, 0], fingR: [0, 0, -16] }], [.70, { hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], head: [-26, 0, 8], root: [0, -.10, -.18], kL: [0, 0, -.06], kR: [0, .06, -.24], aR: [.80, -.30, .52], fR: [.60, .30, .74], hR: [-.40, .80, -.44] }],
      [.88, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], neck: O3, head: [8, 0, 4], root: [0, -.12, -.16], kL: [0, .04, -.10], kR: [0, 0, -.22], aR: [.50, -.74, .45], fR: [-.40, .10, .91], hR: [-.80, .53, .26], fingR: O3 }], [1.06, { hips: O3, spine: O3, chest: [-2, 0, 2], head: [-4, 0, 6], root: [0, -.02, -.05], kL: [0, 0, -.03], kR: [0, .03, -.06], ...UP }]]),
    // over the shoulder, with the thumb: come on, girls. And the hips go left, right, left, so that they know which song it is
    'Backup Singers': ba(1.20, [[.21, 'whoosh'], [.42, 'cast']], [
      [.15, { hips: [0, 8, 6], spine: [0, 4, -4], chest: [0, -12, -4], neck: O3, head: [0, -30, 4], root: [.07, -.04, 0], kL: O3, kR: [0, .02, .02], aR: [.70, -.20, .68], fR: [.30, .80, .52], hR: [-.60, .40, -.69], fingR: [0, 0, 20] }], [.25, { aR: [.80, .10, .59], fR: [.50, .84, -.20], hR: [-.50, .10, -.86] }], [.34, { chest: [0, -10, -2], aR: [.70, -.10, .70], fR: [.30, .84, .45], hR: [-.60, .40, -.69] }],
      [.43, { hips: [-2, 14, 8], spine: [-2, 4, -6], chest: [-4, -20, -6], head: [-4, -36, 6], root: [.09, -.02, 0], aR: [.84, .20, .50], fR: [.50, .80, -.34], hR: [-.50, .06, -.86] }],
      [.62, { hips: [0, -8, -8], spine: [2, 0, 6], chest: [4, -4, 4], head: [6, 4, -6], root: [-.09, -.08, 0], kL: [0, .03, .02], kR: O3, ...DN, fingR: O3 }], [.80, { hips: [0, 8, 8], spine: [0, 0, -6], chest: [2, 4, -4], head: [2, -4, 8], root: [.09, -.04, 0], kL: O3, kR: [0, .03, .02], ...UP }], [.98, { hips: [0, -6, -6], spine: [0, 0, 4], chest: [2, -2, 4], head: [4, 2, -4], root: [-.07, -.07, 0], kL: [0, .02, .02], kR: O3, ...DN }]]),
  },
};
