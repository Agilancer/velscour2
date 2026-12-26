import { fall, O3, deed, late } from './kit.js';

// bard: he plays to the back row: hip out, head up and on one side, never still between two beats; the whole man is the instrument, the lute only makes it loud.
// The lute hangs on his breast and the left hand never leaves its neck; so what the lute does, the back and the hips do. The right hand lives at the strings (STR), strikes them from above (UP) through to below (DN), lies flat on the belly of the lute (LAP), or is given to the house.
const STR = { aR: [.51, -.55, .66], fR: [-.82, -.25, .52], hR: [-.67, .72, -.15] }, UP = { aR: [.55, -.57, .61], fR: [-.79, -.13, .60], hR: [-.72, .66, -.20] }, DN = { aR: [.41, -.56, .72], fR: [-.77, -.40, .50], hR: [-.60, .79, -.10] }, LAP = { aR: [.42, -.59, .69], fR: [-.88, -.19, .44], hR: [-.60, .78, -.15] },
  HI = { aR: [.66, -.42, .62], fR: [-.70, .28, .66], hR: [-.72, .60, -.36] }, LO = { aR: [.44, -.50, .75], fR: [-.60, -.60, .53], hR: [-.60, .79, .10] };          // UP and DN: a stroke from the wrist; HI and LO: one from the shoulder. The forearm lies over the upper rim of the lute in all of them
const BA = { ...STR, aL: [.50, -.70, .50], fL: [.20, .50, .80], hL: [0, .8, .6] }, ba0 = deed(BA), ba = (dur, ev, rows, o) => late(ba0(dur, ev, [], o), () => ba0(dur, ev, rows(), o).keys);
// a death that is too quick in the middle: from second a to second b of the recording it goes at the rate r
const slow = (c, a, b, r) => { const p = c.parts[0], t = (a - p.from) / p.rate, u = t + (b - a) / r, n = (v) => Math.round(v * 1000) / 1000; return { ...c, dur: n(c.dur + u - t - (b - a) / p.rate), parts: [{ ...p, t1: n(t) }, { mo: p.mo, from: a, rate: r, t0: n(t), t1: n(u) }, { mo: p.mo, from: b, rate: p.rate, t0: n(u), t1: n(c.dur + u - t - (b - a) / p.rate) }] }; };
export default {
  stance: { ...BA, hips: [-2, 10, 7], spine: [-4, -4, -6], chest: [-4, -8, -3], neck: [-2, -4, 4], head: [2, -8, 8], kL: [.01, 0, -.04], kR: [.07, 0, .14], root: [.06, -.01, 0] },
  gait: { step: 1.02, armSwing: 0, carry: { R: [1.2, .5], turn: [15, 0] }, walk: 2.1, lean: -2, runLean: 17, bob: 1.9, twist: 1.5, weave: .07, sway: 2.2, breath: 2.6, breathe: .8 },
  moves: { idle: ['plain/idle3'], walk: { f: 'plain/walking', b: 'axe/unarmed-walk-back', l: 'plain/left-strafe-walking', r: 'plain/right-strafe-walking' }, keep: { hips: [.8, 0, 0], spine: [.9, .4, .3], chest: [1, .7, .5], neck: [.9, .6, .4], head: [.8, .6, .4], root: [.9, 0, 0], kL: [1, 0, 0], kR: [1, 0, 0], left: 1, right: 1 }, add: {}, rest: 1.3 },
  clips: {
    // the chord: the foot comes up, the arm goes over, and both come down on the beat; the neck of the lute jumps, and he nods to the beat after
    swing1: ba(.54, [[.08, 'whoosh'], [.18, 'cast']], () => [
      [.09, { hips: [-4, -8, 0], spine: [-6, -6, 0], chest: [-8, -14, -6], neck: [-2, 0, 0], head: [-6, 8, 0], root: [-.02, .02, -.05], kL: O3, kR: [0, .20, .04], aR: [.78, .30, .55], fR: [.10, .84, .54], hR: [-.60, .70, -.30], fingR: [0, 0, -14] }],
      [.13, { chest: [0, 0, 0], root: [-.01, -.04, .04], kR: [0, .16, .12], aR: [.72, -.10, .69], fR: [-.40, .62, .68], hR: [-.72, .62, -.30] }, 'l'],
      [.16, { aR: [.62, -.40, .67], fR: [-.72, .10, .69], hR: [-.72, .66, -.22] }, 'l'],
      [.19, { hips: [8, 10, 0], spine: [4, 8, 4], chest: [6, 16, 12], neck: [2, 0, 0], head: [10, -8, 8], root: [0, -.20, .10], kR: [0, 0, .14], ...LO, fingR: [0, 0, 12] }, 'l'],
      [.28, { hips: [-4, -2, 0], spine: [-4, 0, 6], chest: [-6, -4, 22], neck: O3, head: [-12, 8, 14], root: [-.03, -.04, .10], aR: [.80, -.42, .44], fR: [.30, -.40, .87], hR: [-.40, .80, .44], fingR: [0, 0, -20] }, 'o'],
      [.40, { hips: [3, 4, 0], spine: [3, 0, 2], chest: [6, 4, 8], head: [10, 0, 4], root: [0, -.12, .06], kR: [0, 0, .08], ...UP, fingR: O3 }]]),
    // the windmill: a whole circle of the arm, over his head and behind him, and up through the strings from below; the sound lifts him off his heels
    swing2: ba(.62, [[.10, 'whoosh'], [.24, 'cast']], () => [
      [.085, { hips: [4, 6, -4], spine: [4, 4, 0], chest: [6, 10, -4], neck: O3, head: [2, -8, 0], root: [-.04, -.12, -.02], kL: O3, kR: O3, aR: [.50, .04, .86], fR: [.24, .20, .95], hR: [-.50, .86, 0], fingR: [0, 0, -14] }],
      [.13, { chest: [-4, 0, -6], aR: [.60, .74, .30], fR: [.46, .86, .22], hR: [-.50, .20, -.84] }, 'l'],
      [.17, { spine: [-4, -4, 0], chest: [-8, -12, -8], root: [-.04, -.12, 0], kL: [0, .05, .06], aR: [.86, .30, -.42], fR: [.78, .30, -.54], hR: [-.30, -.60, -.74] }, 'l'],
      [.20, { hips: [4, -4, 0], chest: [2, -10, 0], kL: [0, .06, .16], aR: [.86, -.42, .28], fR: [.60, -.60, .53], hR: [-.60, .10, .79] }, 'l'],
      [.22, { aR: [.70, -.50, .51], fR: [.08, -.58, .81], hR: [-.60, .50, .62] }, 'l'],
      [.242, { hips: [4, 10, 0], chest: [4, -2, 4], root: [-.02, -.18, .12], kL: [0, 0, .24], kR: [0, .04, -.04], ...LO, fingR: [0, 0, 10] }, 'l'],
      [.275, { hips: [-8, 14, 0], spine: [-10, 0, 4], chest: [-14, 4, 10], head: [-12, -4, 6], root: [-.02, 0, .15], ...UP }, 'l'],
      [.36, { hips: [-10, 12, 0], chest: [-16, 8, 14], head: [-16, -8, 10], root: [-.02, .06, .16], kR: [0, .08, -.02], aR: [.84, .20, .50], fR: [.50, .80, .34], hR: [-.60, .60, -.50], fingR: [0, 0, -16] }, 'o'],
      [.49, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 4], head: [6, 0, 0], root: [0, -.10, .07], kL: [0, 0, .12], kR: O3, ...UP, fingR: O3 }]]),
    // down on both knees in front of everybody, bent back till his hair touches his heels
    swing3: ba(.88, [[.12, 'whoosh'], [.27, 'cast']], () => [
      [.11, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [8, -6, 0], neck: O3, head: [4, 0, 0], root: [-.03, -.12, .02], kL: [.02, 0, .04], kR: [-.02, .02, -.06], aR: [.76, .44, .47], fR: [.10, .88, .46], hR: [-.60, .60, -.50], fingR: [0, 0, -14] }],
      [.19, { hips: [-2, 0, -4], spine: [0, 2, 2], chest: [0, 0, 2], root: [-.05, -.26, .10], kL: [.04, .06, -.08], kR: [.02, .08, -.26], aR: [.70, -.06, .71], fR: [-.14, .60, .79], hR: [-.76, .62, -.10] }, 'l'],
      [.235, { root: [-.06, -.44, .14], aR: [.52, -.64, .57], fR: [-.40, .18, .90], hR: [-.81, .53, .26] }, 'l'],
      [.28, { hips: [-14, 0, -7], spine: [-14, 4, 6], chest: [-16, 8, 6], neck: [-8, 0, 0], head: [-12, 4, 0], root: [-.06, -.58, .16], kL: [.06, .06, -.26], kR: [.06, .06, -.42], ...DN, fingR: [0, 0, 20] }, 'l'],
      [.42, { hips: [-18, 0, -7], spine: [-20, 4, 6], chest: [-22, 12, 14], neck: [-10, 0, 0], head: [-18, 0, 8], root: [-.06, -.61, .22], aR: [.90, .10, .42], fR: [.74, .60, .30], hR: [-.50, .60, -.60], fingR: [0, 0, -10] }, 'o'],
      [.52, { chest: [-18, 10, 10], root: [-.06, -.59, .22], fR: [.60, .74, .30] }],
      [.68, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [8, 4, 2], neck: O3, head: [4, 0, 0], root: [-.03, -.26, .06], kL: [.02, .02, -.02], kR: [0, .04, -.20], ...UP, fingR: O3 }],
      [.79, { hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], root: [0, .02, .02], kL: O3, kR: [0, .01, -.04], ...STR }]]),
    // the high note: pinched off the string with his nose almost on it, and given away with the open hand, out over all their heads
    cast: ba(.66, [[.10, 'whoosh'], [.24, 'cast']], () => [
      [.11, { hips: [2, 8, 0], spine: [8, 6, 0], chest: [10, 14, 0], neck: [4, 0, 0], head: [14, 6, -8], root: [-.02, -.12, -.05], kL: O3, kR: O3, aR: [.28, -.86, .42], fR: [-.56, .10, .82], hR: [-.60, .76, .26], fingR: [0, 0, 24] }],
      [.17, { hips: [-1, 0, 0], chest: [0, 2, 0], root: [-.01, -.05, .04], kL: [0, .05, .12], aR: [.40, -.40, .82], fR: [-.24, .40, .88], hR: [-.60, .76, -.26] }, 'l'],
      [.21, { head: [-4, 6, 0], aR: [.44, -.20, .87], fR: [.10, .30, .95] }, 'l'],
      [.25, { hips: [-4, -8, 0], spine: [-6, -4, 0], chest: [-10, -12, 0], neck: [-4, 0, 0], head: [-12, 10, 6], root: [0, -.03, .20], kL: [0, 0, .34], kR: [0, .04, -.04], aR: [.44, -.06, .90], fR: [.30, .14, .94], hR: [-.10, .86, -.50], fingR: [0, 0, -28], tipR: [0, 0, -10] }, 'l'],
      [.42, { chest: [-14, -18, 0], head: [-14, 16, 6], root: [-.01, -.02, .20], aR: [.66, .04, .75], fR: [.60, .20, .77], hR: [.10, .80, -.60] }, 'o'],
      [.54, { hips: [2, -2, 0], spine: [2, 0, 0], chest: [2, -4, 2], neck: O3, head: [4, 6, 4], root: [0, -.08, .06], kL: [0, 0, .10], kR: O3, aR: [.70, -.50, .51], fR: [-.10, .30, .95], hR: [-.70, .66, .10], fingR: O3, tipR: O3 }]]),
    // a coin skimmed at them: backhand, from under the neck of the lute, low, with a dancer's step after it; and the hand stays there pointing to where it went
    throw: ba(.52, [[.08, 'whoosh'], [.20, 'throw']], () => [
      [.10, { hips: [2, 14, 0], spine: [4, 8, 0], chest: [8, 22, 0], neck: O3, head: [2, -26, 0], root: [.02, -.10, -.02], kL: O3, kR: [0, .05, .04], aR: [.04, -.46, .89], fR: [-.86, .30, .40], hR: [-.30, .90, -.30], fingR: [0, 0, 20] }],
      [.15, { hips: [0, 10, 0], spine: [2, 6, 0], chest: [4, 14, 0], head: [0, -16, 0], root: [.01, -.12, .08], kR: [.02, .06, .20], aR: [.06, -.26, .96], fR: [-.50, .20, .84], hR: [-.24, .96, -.10] }, 'l'],
      [.205, { hips: [2, 6, 0], spine: [0, 4, 0], chest: [2, 8, 0], head: [-2, -8, 0], root: [-.01, -.17, .18], kR: [.02, 0, .32], aR: [.12, -.18, .98], fR: [-.10, -.04, 1], hR: [0, .99, .06], fingR: [0, 0, -26], tipR: [0, 0, -14] }, 'l'],
      [.31, { hips: [4, 6, 0], chest: [4, 6, -4], head: [-4, -4, 4], root: [-.02, -.20, .19], aR: [.14, -.18, .97], fR: [-.06, .02, 1], hR: [.06, .97, .20] }, 'o'],
      [.41, { hips: [2, 4, 0], spine: O3, chest: [2, 4, 0], head: [2, -2, 0], root: [-.01, -.09, .06], kR: [0, .03, .14], aR: [.44, -.44, .78], fR: [-.40, .10, .91], hR: [-.50, .80, .10], fingR: O3, tipR: O3 }]]),
    // the neck of the lute goes up against the sky and he goes down behind it: one leg long in front, the free arm with the cape across his brow. The heroine, act three
    guard: ba(.46, [], () => [
      [.08, { hips: [-12, 14, 8], spine: [-6, 6, 12], chest: [-4, 10, 26], neck: [4, -6, -8], head: [8, -20, -16], root: [-.04, -.30, -.24], kL: [.08, 0, .30], kR: [.10, 0, -.16], aR: [.80, .46, .38], fR: [-.60, .60, .53], hR: [-.50, .40, -.76] }, 'o'],
      [.19, { chest: [-2, 12, 30], root: [-.04, -.35, -.27], head: [10, -24, -18] }], [.31, { chest: [-4, 10, 22], root: [-.03, -.27, -.22], head: [4, -16, -12] }]]),
    // a wrong note: folded in the middle, one step back, and the hand flies off the strings
    hurt: ba(.50, [], () => [
      [.07, { hips: [14, -10, 0], spine: [18, -10, 0], chest: [16, -18, 6], neck: [-4, 4, 0], head: [2, 16, 10], root: [0, -.12, -.18], kL: O3, kR: [0, .14, -.16], aR: [.86, -.16, .48], fR: [.80, .40, .44], hR: [-.10, .80, -.60], fingR: [0, 0, -24] }, 'o'],
      [.13, { spine: [20, -10, 0], head: [6, 18, 14], root: [0, -.16, -.19] }],
      [.25, { hips: [8, -4, 0], spine: [14, -4, 0], chest: [14, -6, 2], neck: [-4, 0, 0], head: [4, 6, 6], root: [0, -.24, -.20], kR: [0, 0, -.30], ...UP, fingR: O3 }],
      [.38, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], neck: O3, head: [-4, 0, 0], root: [0, -.04, -.10], kR: [0, .04, -.14], ...STR }]]),
    // a string has gone, right across his fingers: the head jerks away from it, and he shakes the hand, twice
    hurt2: ba(.54, [], () => [
      [.07, { hips: [-4, -6, 0], spine: [-8, -6, 0], chest: [-12, -14, -10], neck: [-4, 0, 0], head: [-14, 20, -14], root: [-.04, .02, -.12], kL: [0, .05, -.02], kR: [0, 0, -.08], aR: [.70, -.20, .68], fR: [.40, .70, .59], hR: [-.60, .60, -.50], fingR: [0, 0, -24] }, 'o'],
      [.14, { head: [-6, 26, -18], fR: [.70, .10, .71], hR: [-.60, .60, .50] }], [.20, { chest: [-4, -10, -6], fR: [.40, .60, .69], hR: [-.60, .60, -.50] }], [.26, { chest: [-2, -12, -6], fR: [.66, .04, .75], hR: [-.60, .60, .50] }],
      [.38, { hips: O3, spine: [2, 0, 0], chest: [6, -2, 0], neck: O3, head: [14, 4, 0], root: [0, -.10, -.06], kL: O3, ...UP, fingR: O3 }]]),
    // from behind: two quick steps he had not meant to take, the arm thrown round the lute like a drunk round a friend
    hurtB: ba(.48, [], () => [
      [.06, { hips: [-2, 0, 0], spine: [-12, 0, 0], chest: [-18, -4, 4], neck: [-6, 0, 0], head: [-18, 0, 6], root: [0, .02, .10], kL: [0, .08, .10], kR: O3, aR: [.80, -.40, .44], fR: [.30, .10, .95], hR: [-.60, .76, 0] }, 'o'],
      [.14, { hips: [6, 6, 0], spine: [6, 4, 0], chest: [10, 8, 0], neck: O3, head: [6, -6, 0], root: [.01, -.08, .22], kL: [0, 0, .30], kR: [0, .10, .06], ...LAP }],
      [.24, { hips: [6, -6, 0], spine: [10, -4, 0], chest: [16, -8, 0], head: [16, 10, 4], root: [-.01, -.12, .24], kL: [0, .02, .18], kR: [0, 0, .34] }],
      [.36, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], head: [-2, 0, 0], root: [0, -.02, .12], kL: [0, .02, .08], kR: [0, .05, .14], ...STR }]]),
    // from the left the neck of the lute is struck, and it turns him round itself on one toe
    hurtL: ba(.47, [], () => [
      [.07, { hips: [0, -20, 6], spine: [2, -12, 6], chest: [4, -26, 10], neck: [0, 0, 4], head: [0, 34, 14], root: [-.08, .04, -.04], kL: [-.08, .16, .08], kR: [.04, 0, 0], aR: [.90, .10, .42], fR: [.80, .50, .32], hR: [-.10, .80, -.60], fingR: [0, 0, -20] }, 'o'],
      [.13, { hips: [0, -28, 4], chest: [4, -30, 12], head: [4, 44, 18] }],
      [.26, { hips: [2, -10, 0], spine: [2, -4, 0], chest: [6, -8, 0], neck: O3, head: [4, 12, 4], root: [-.09, -.14, -.04], kL: [-.10, 0, .02], kR: [.08, 0, 0], aR: [.60, -.70, .40], fR: [-.20, .10, .97], hR: [-.80, .60, .10], fingR: O3 }]]),
    // from the right he bends like a reed over his hip, one knee up, and hops to keep the rest of him under it
    hurtR: ba(.45, [], () => [
      [.07, { hips: [0, 6, -10], spine: [0, 4, -12], chest: [4, 8, -18], neck: [0, 0, -4], head: [2, -8, -12], root: [.10, .02, -.02], kL: [.04, 0, 0], kR: [-.02, .20, .06], aR: [.20, -.80, .56], fR: [-.70, -.30, .64], hR: [-.80, .56, .20] }, 'o'],
      [.13, { head: [4, -10, -20], chest: [6, 8, -20] }],
      [.25, { hips: [2, 0, 0], spine: [4, 0, 2], chest: [6, 0, 4], neck: O3, head: [4, 0, 4], root: [.11, -.13, -.02], kL: [.10, 0, 0], kR: [-.08, 0, .02], ...UP }]]),
    // the last bow is backwards: both arms flung out to the gallery, a step he does not have, and the floor
    die: slow(fall('magic/react-death-backward', .15, 3.5, 1.95, { ev: [[1.40, 'fall']], keys: [[.12, { aR: [.80, .10, .60], fR: [.70, .50, .50], hR: [.20, .60, -.77] }], [.42, { aR: [.20, -.20, .96], fR: [-.70, .70, .20], hR: [0, .3, -.95], head: [-10, 0, 0] }], [.92, { aR: [.60, .50, .60], fR: [.30, .90, .30], hR: [.2, .2, -.96] }], [1.55, { aR: [.95, .20, .20], fR: [.95, .20, .20], hR: [.3, .9, .1] }]] }), 1.45, 2.0, .85),
    // as one drinks in a tavern: belly out, elbow out, all of it; the sleeve across the mouth, and the foot down
    drink: ba(.80, [[.32, 'cast']], () => [
      [.14, { hips: [-4, 0, 0], spine: [-6, 0, 0], chest: [-6, 6, 0], neck: [-4, 0, 0], head: [-6, -8, 0], root: [0, -.04, .04], kL: O3, kR: O3, aR: [.72, -.04, .69], fR: [-.60, .72, .34], hR: [-.40, .80, -.44], fingR: [0, 0, 20] }],
      [.30, { hips: [-8, 0, 0], spine: [-12, 0, 0], chest: [-12, 8, -4], neck: [-12, 0, 0], head: [-20, -8, -6], root: [0, -.06, .08], aR: [.74, .20, .64], fR: [-.64, .74, .20], hR: [-.20, .60, -.78] }],
      [.42, { chest: [-14, 8, -4], head: [-24, -8, -6] }],
      [.52, { hips: O3, spine: O3, chest: [2, 4, 0], neck: O3, head: [4, -10, 0], root: [-.02, .02, .02], kR: [0, .14, .02], aR: [.56, -.10, .82], fR: [-.84, .46, .30], hR: [-.30, .80, -.50] }],
      [.61, { chest: [4, -8, 4], head: [4, 14, 4], root: [0, -.12, .02], kR: [0, 0, .06], aR: [.86, -.10, .50], fR: [.20, .50, .84], hR: [-.60, .76, .20] }, 'o'],
      [.70, { chest: [-2, -4, 0], head: [-4, 6, 4], root: [0, -.01, 0], kR: [0, .01, .02], ...UP, fingR: O3 }]]),
    // the long note: he fetches the breath from the floor, sings it to the last row with the arm flung after it, and shakes it out of himself
    roar: ba(1.04, [[.18, 'roar'], [.32, 'cast']], () => [
      [.15, { hips: [6, 0, 0], spine: [10, 0, 0], chest: [14, 10, 0], neck: [4, 0, 0], head: [16, -8, 0], root: [-.02, -.20, -.04], kL: O3, kR: O3, ...DN }],
      [.24, { hips: [0, 0, 0], chest: [2, 0, 0], root: [-.01, -.06, .04], kL: [0, .06, .10], aR: [.60, -.40, .69], fR: [-.10, .40, .91], hR: [-.60, .76, -.20], fingR: [0, 0, -16] }],
      [.33, { hips: [-6, -6, 0], spine: [-10, -4, 0], chest: [-14, -14, 4], neck: [-8, 0, 0], head: [-18, 10, 6], root: [0, -.04, .14], kL: [.02, 0, .22], kR: [0, .02, 0], aR: [.90, .20, .40], fR: [.86, .40, .30], hR: [.10, .80, -.60], fingR: [0, 0, -26] }],
      [.43, { chest: [-18, -16, 6], head: [-24, 12, 8], root: [0, .02, .14], aR: [.90, .34, .30], fR: [.80, .56, .20] }], [.51, { chest: [-14, -16, 4], head: [-18, 12, 4], root: [0, -.04, .14] }], [.59, { chest: [-20, -18, 6], head: [-26, 14, 8], root: [0, .03, .14], aR: [.88, .44, .20], fR: [.74, .66, .10] }], [.67, { chest: [-15, -18, 4], head: [-18, 14, 4], root: [0, -.03, .14] }],
      [.80, { hips: [4, 2, 0], spine: [8, 0, 0], chest: [12, 4, 6], neck: O3, head: [14, 0, 4], root: [0, -.16, .08], kL: [0, 0, .10], kR: O3, aR: [.24, -.86, .45], fR: [-.40, -.30, .87], hR: [-.81, .53, .26], fingR: [0, 0, 16] }],
      [.92, { hips: O3, spine: O3, chest: [-2, 0, 2], head: [-4, 0, 4], root: [0, .01, .02], kL: [0, .01, .03], ...UP, fingR: O3 }]]),
    // up, up, all of you: the arm pumps it twice, and the second time he goes up with it
    raise: ba(.82, [[.20, 'whoosh'], [.36, 'cast']], () => [
      [.11, { hips: [2, 4, 0], spine: [4, 2, 0], chest: [6, 8, 0], neck: O3, head: [2, -6, 0], root: [-.02, -.12, 0], kL: O3, kR: O3, aR: [.70, -.60, .40], fR: [.40, .70, .59], hR: [-.70, .30, -.65], fingR: [0, 0, 10] }],
      [.20, { spine: [-2, 0, 0], chest: [-6, -4, -4], head: [-6, 4, 0], root: [-.01, -.02, .02], aR: [.60, .60, .53], fR: [.24, .94, .24], fingR: [0, 0, -24] }],
      [.28, { hips: [4, 0, 0], chest: [6, 4, 2], head: [4, -4, 4], root: [-.01, -.18, .02], kR: [0, 0, .04], aR: [.76, -.40, .51], fR: [.40, .80, .45], fingR: [0, 0, 10] }],
      [.37, { hips: [-6, -6, 4], spine: [-8, -4, 0], chest: [-12, -10, -4], neck: [-4, 0, 0], head: [-16, 6, 6], root: [0, .10, .06], kL: [0, .02, 0], kR: [0, .30, .14], aR: [.40, .90, .20], fR: [.16, .98, .10], hR: [-.60, .10, -.79], fingR: [0, 0, -28] }],
      [.52, { chest: [-14, -14, -6], head: [-18, 10, 8], root: [0, .07, .06], kR: [0, .24, .16], aR: [.50, .86, .14] }],
      [.64, { hips: [6, 2, 0], spine: [6, 0, 0], chest: [8, 4, 6], neck: O3, head: [8, 0, 4], root: [0, -.16, .06], kL: O3, kR: [0, 0, .12], aR: [.60, -.60, .53], fR: [-.30, .40, .87], hR: [-.76, .62, .10], fingR: O3 }],
      [.73, { hips: O3, spine: O3, chest: [-2, 0, 0], head: [-2, 0, 0], root: [0, 0, .02], kR: [0, .02, .04], ...STR }]]),
    // the bass: one knee up to his chin, and the boot, the lute and the hand go into the boards together
    slam: ba(.84, [[.18, 'whoosh'], [.34, 'cast']], () => [
      [.17, { hips: [-8, 6, 0], spine: [-10, 4, 0], chest: [-12, 6, 12], neck: O3, head: [-8, -8, 6], root: [.03, .06, -.06], kL: O3, kR: [0, .42, .22], aR: [.84, .40, .36], fR: [.30, .92, .24], hR: [-.60, .50, -.60], fingR: [0, 0, -20] }],
      [.25, { hips: [2, 4, 0], chest: [4, 0, 4], root: [.02, -.08, .06], kR: [0, .26, .28], aR: [.74, -.10, .66], fR: [-.10, .60, .79], hR: [-.76, .62, -.10] }, 'l'],
      [.30, { aR: [.54, -.60, .59], fR: [-.40, .18, .90], hR: [-.81, .53, .26], kR: [0, .10, .28] }, 'l'],
      [.345, { hips: [16, 0, 0], spine: [18, 0, 0], chest: [24, 6, -14], neck: [2, 0, 0], head: [6, -4, -6], root: [0, -.32, .14], kL: [.02, 0, -.08], kR: [.03, 0, .26], ...DN, fingR: [0, 0, 20] }, 'l'],
      [.48, { chest: [28, 10, -18], head: [10, -8, -10], root: [0, -.36, .14], aR: [.70, -.60, .39], fR: [.50, -.76, .42], hR: [-.60, .40, .69], fingR: [0, 0, -20] }, 'o'],
      [.62, { hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 10], neck: O3, head: [-8, 0, 6], root: [0, .01, .06], kL: O3, kR: [0, .05, .10], ...UP, fingR: O3 }],
      [.72, { hips: [2, 0, 0], chest: [4, 0, 2], head: [4, 0, 0], root: [0, -.06, .02], kR: [0, 0, .04], ...STR }]]),
    // the neck of the lute is levelled at them, and the hip gives it the push
    push: ba(.64, [[.14, 'whoosh'], [.25, 'cast']], () => [
      [.12, { hips: [2, 12, 0], spine: [2, 6, 0], chest: [4, 10, 0], neck: O3, head: [2, -14, 0], root: [-.02, -.12, -.08], kL: [0, .04, .02], kR: O3, ...UP }],
      [.19, { hips: [0, -14, 0], spine: [0, -10, 0], chest: [2, -14, -6], head: [0, 26, 0], root: [0, -.12, .06], kL: [0, .04, .20], aR: [.60, -.60, .53] }, 'l'],
      [.255, { hips: [-10, -34, 0], spine: [-6, -18, -4], chest: [0, -26, -18], neck: [0, 10, 0], head: [-6, 48, 10], root: [0, -.16, .18], kL: [.04, 0, .28], kR: [.02, .02, -.04], ...DN, fingR: [0, 0, 20] }, 'l'],
      [.36, { hips: [-12, -36, 0], chest: [-4, -28, -22], root: [0, -.12, .22], aR: [.76, -.62, -.20], fR: [.60, -.70, .39], hR: [-.60, .30, .74], fingR: [0, 0, -20] }, 'o'],
      [.46, { hips: [-2, -20, 0], spine: [0, -8, 0], chest: [4, -14, -6], head: [4, 26, 4], root: [0, -.16, .12], kL: [.02, 0, .18], ...UP, fingR: O3 }]]),
    // for once he plays to nobody: down on one heel, the brow against the neck of the lute, three soft notes
    pray: ba(2.3, [[.9, 'cast']], () => [
      [.42, { hips: [8, 6, 0], spine: [12, 0, 4], chest: [14, 6, 6], neck: [6, 6, 0], head: [16, 14, -10], root: [0, -.52, -.08], kL: [.03, 0, .22], kR: [.03, .06, -.30], ...UP }],
      [.56, { ...DN, chest: [16, 6, 8] }], [.74, { ...UP, chest: [13, 5, 4], root: [0, -.51, -.08] }], [.92, { ...DN, chest: [17, 8, 8], head: [20, 16, -12] }], [1.14, { ...UP, chest: [13, 2, 2], head: [14, 10, -4] }], [1.36, { ...DN, chest: [18, 6, 8], head: [22, 14, -12], root: [0, -.53, -.08] }],
      [1.60, { chest: [10, 0, 2], head: [0, 0, 0], root: [0, -.50, -.06], aR: [.60, -.60, .53], fR: [-.10, .30, .95], hR: [-.70, .70, .10], fingR: [0, 0, -14] }],
      [2.02, { hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], neck: O3, head: [-6, 0, 4], root: [0, -.03, 0], kL: [0, 0, .04], kR: [0, .02, -.06], ...STR, fingR: O3 }]]),
    // rolled up round the lute like a cat round a bottle; the stretch, the yawn behind the hand, and then he remembers that he is being looked at
    wake: { ...ba(2.7, [], () => [
      [0, { hips: [18, 0, 0], spine: [20, 0, 0], chest: [24, 0, 4], neck: [10, 6, 0], head: [24, 16, -10], root: [0, -.56, -.04], kL: [.04, 0, .16], kR: [.05, .06, -.30], ...LAP }],
      [.60, { chest: [20, 0, 2], head: [10, 20, -4], root: [0, -.55, -.04] }],
      [1.05, { hips: [-4, 0, 0], spine: [-10, 0, 4], chest: [-16, -8, 6], neck: [-8, 0, 0], head: [-18, 4, 6], root: [0, -.10, .02], kL: [0, 0, .06], kR: [.01, .02, -.10], aR: [.80, .56, .20], fR: [.50, .86, .10], hR: [-.60, .20, -.77], fingR: [0, 0, -26] }],
      [1.35, { chest: [-18, 4, 10], head: [-22, -4, 8], root: [0, .07, .02], kL: O3, kR: O3, aR: [.60, .78, .16], fR: [.30, .94, .14] }],
      [1.62, { hips: O3, spine: [2, 0, 0], chest: [4, 6, 0], neck: O3, head: [8, -6, -6], root: [0, -.06, 0], aR: [.60, -.10, .79], fR: [-.62, .70, .34], hR: [-.40, .80, -.44], fingR: [0, 0, -10] }],
      [1.90, { chest: [-2, -6, 0], head: [-4, 14, 0], root: [0, -.02, 0], kR: [0, .12, .06], aR: [.78, .30, .55], fR: [.20, .86, .47], hR: [-.60, .70, -.30] }], [1.99, { aR: [.62, -.40, .67], fR: [-.24, .40, .88], hR: [-.81, .53, .26] }, 'l'],
      [2.06, { hips: [4, 6, 0], spine: [6, 0, 0], chest: [10, 8, 10], head: [12, -4, 4], root: [0, -.12, .04], kR: [0, 0, .08], ...DN, fingR: O3 }, 'l'],
      [2.24, { hips: [-4, 0, 0], spine: [-6, 0, 2], chest: [-8, -4, 14], head: [-12, 6, 8], root: [0, 0, .04], aR: [.86, .06, .50], fR: [.80, .46, .38], hR: [-.10, .80, -.60], fingR: [0, 0, -20] }, 'o'], [2.46, { hips: O3, spine: O3, chest: [0, 0, 4], head: [-2, 0, 4], root: [0, -.03, .02], kR: [0, 0, .03], ...UP, fingR: O3 }]]), out: .5, full: true, fade: .1 },
    // a leap for the gallery: heels to the hams, the hand flung up to them; and down on one knee, sliding, with the other foot already up again
    leap: ba(.98, [[.10, 'jump'], [.58, 'hit']], () => [
      [.10, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: O3, head: [-6, 0, 0], root: [0, -.32, 0], kL: [.05, 0, .06], kR: [.05, 0, -.06], aR: [.70, -.50, -.50], fR: [.56, -.60, -.10], hR: [-.30, .90, .30], fingR: [0, 0, -16] }, 'o'],
      [.25, { hips: [-8, 0, 0], spine: [-10, 0, 4], chest: [-14, -4, 10], head: [-10, 0, 0], root: [0, .12, .06], kL: [.10, .54, -.26], kR: [.12, .60, -.34], aR: [.50, .84, .20], fR: [.26, .96, .06], hR: [-.50, .10, -.86] }],
      [.42, { chest: [-16, -8, 12], root: [0, .16, .08], kL: [.12, .60, -.30], kR: [.14, .66, -.38], aR: [.60, .78, .16], fR: [.40, .90, .10] }],
      [.52, { hips: [4, 0, 0], spine: [0, 0, 0], chest: [0, 0, 4], head: [-6, 0, 0], root: [0, -.10, .10], kL: [.03, .20, .20], kR: [.04, .28, -.24], aR: [.80, .30, .50], fR: [.50, .60, .60] }, 'l'],
      [.585, { hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], head: [-6, 0, 0], root: [0, -.52, .06], kL: [.05, 0, .26], kR: [.06, .06, -.30], aR: [.84, -.10, .53], fR: [.76, .10, .64], hR: [-.30, .80, -.50] }, 'l'],
      [.70, { hips: [-8, 0, 0], chest: [-10, -8, 4], root: [0, -.55, .04], aR: [.90, .10, .42], fR: [.84, .36, .40] }, 'o'],
      [.86, { hips: [2, 0, 0], spine: O3, chest: [2, 0, 0], head: O3, root: [0, -.16, .02], kL: [.02, 0, .10], kR: [.03, .03, -.10], aR: [.60, -.60, .53], fR: [0, .10, .99], hR: [-.70, .66, .20], fingR: O3 }]], { full: true }),
    // on his heels along the boards, knees bent, leaning back from it, the lute riding in front: they have waxed the floor for this
    dash: ba(.44, [[.02, 'whoosh']], () => [
      [.09, { hips: [-10, 10, 0], spine: [-8, 6, 0], chest: [-6, 10, 8], neck: O3, head: [10, -16, -4], root: [0, -.28, -.08], kL: [.04, 0, .44], kR: [.05, 0, .16], aR: [.80, .10, -.50], fR: [.80, .40, -.30], hR: [-.10, .90, .30], fingR: [0, 0, -20] }],
      [.23, { hips: [-18, 12, 0], spine: [-10, 6, 0], chest: [-8, 14, 12], head: [16, -20, -4], root: [0, -.42, -.16], kL: [.04, 0, .56], kR: [.05, 0, .24], aR: [.84, .36, -.36], fR: [.70, .70, -.10] }],
      [.33, { hips: [2, 4, 0], spine: [0, 0, 0], chest: [2, 4, 2], head: [0, -4, 0], root: [0, -.22, .10], kL: [.02, 0, .26], kR: [.03, .02, 0], aR: [.70, -.50, .51], fR: [.20, .10, .97], hR: [-.60, .76, .20], fingR: O3 }]]),
    // round with the free arm out for the house to hang on to: low over one knee, then up on the toes of the other with a foot behind him
    whirl: { ...ba(.80, [], () => [
      [.01, { hips: [4, 0, -4], spine: [2, 0, -4], chest: [2, 0, -8], neck: O3, head: [0, -18, 8], root: [.06, -.26, 0], kL: [.06, 0, .04], kR: [.22, 0, 0], aR: [.92, -.24, .30], fR: [.90, -.16, .40], hR: [-.10, .97, .20], fingR: [0, 0, -24] }],
      [.20, { hips: [0, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 2], head: [-4, -22, 0], root: [0, -.04, .02], kL: [-.06, .06, .08], kR: [.06, 0, 0], aR: [.90, .10, .42], fR: [.70, .40, .59] }],
      [.40, { hips: [-4, 0, 4], spine: [-8, 0, 4], chest: [-12, 0, 12], head: [-8, -24, -8], root: [-.05, .06, 0], kL: [.04, .34, -.30], kR: [-.02, .02, 0], aR: [.84, .44, .30], fR: [.70, .70, .14], hR: [-.40, .60, -.70] }],
      [.60, { hips: [0, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, 0], head: [-4, -22, 0], root: [0, -.08, 0], kL: [.06, .10, -.06], kR: [.04, 0, 0], aR: [.92, .10, .38], fR: [.84, .20, .50], hR: [-.20, .90, -.20] }],
      [.80, { hips: [4, 0, -4], spine: [2, 0, -4], chest: [2, 0, -8], head: [0, -18, 8], root: [.06, -.26, 0], kL: [.06, 0, .04], kR: [.22, 0, 0], aR: [.92, -.24, .30], fR: [.90, -.16, .40], hR: [-.10, .97, .20] }]], { loop: true, hold: true, slide: true, fade: .16 }), hold: false },
    // a tremolo, eight to the bar; the hand does the notes and the whole of him the two beats under them
    channel: { ...ba(.84, [[.10, 'cast']], () => [
      [.01, { hips: [-4, 0, 6], spine: [-4, 0, 0], chest: [-6, -4, 6], neck: O3, head: [-6, 4, 8], root: [.07, -.08, 0], kL: [.02, 0, .10], kR: [.05, .03, -.04], ...UP }],
      [.105, DN], [.21, { hips: [2, 0, 0], spine: [0, 0, 0], chest: [2, 0, 0], head: [6, 0, 0], root: [.01, -.16, .04], kR: [.05, 0, -.04], ...UP }], [.315, DN],
      [.42, { hips: [-4, 0, -6], spine: [-4, 0, 0], chest: [-6, 4, 0], head: [-6, -4, -8], root: [-.07, -.08, 0], kL: [.02, .04, .12], ...UP }], [.525, DN], [.63, { hips: [2, 0, 0], spine: [0, 0, 0], chest: [2, 0, 2], head: [6, 0, 0], root: [-.01, -.16, .04], kL: [.02, 0, .10], ...UP }], [.735, DN],
      [.84, { hips: [-4, 0, 6], spine: [-4, 0, 0], chest: [-6, -4, 6], head: [-6, 4, 8], root: [.07, -.08, 0], kR: [.05, .03, -.04], ...UP }]], { loop: true, hold: true, fade: .14 }), hold: false },
  },
  // ---- what he does with his skills: every one of them is a number, and he is in it
  skills: {
    // rocked like a child: from the one hip far over to the other, the strings only stroked, the wood against his cheek; and then he goes down to them and gives it, low, in the open hand
    'Hymn of Mending': ba(1.30, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.18, { hips: [2, 6, 14], spine: [2, 0, -2], chest: [2, 6, 4], neck: [0, 6, 6], head: [8, 12, 18], root: [.17, -.12, 0], kL: O3, kR: [.03, .06, 0], ...HI }], [.42, { hips: [2, -6, -14], spine: [2, 0, 10], chest: [2, -6, 24], neck: [2, 8, 8], head: [8, 16, 20], root: [-.17, -.10, 0], kL: [.03, .08, 0], kR: O3, ...LO }],
      [.62, { hips: [4, 4, 10], spine: [4, 0, 2], chest: [4, 6, 8], neck: [0, 4, 4], head: [6, 6, 10], root: [.12, -.18, .04], kL: [0, 0, .10], kR: [.02, .04, 0], ...HI }],
      [.84, { hips: [12, -4, 0], spine: [8, 0, 0], chest: [8, -8, 0], neck: O3, head: [-8, 6, 0], root: [0, -.42, .12], kL: [.03, 0, .28], kR: [.03, .02, -.14], aR: [.50, -.36, .79], fR: [.30, -.30, .90], hR: [-.10, .92, -.38], fingR: [0, 0, -26] }], [.98, { chest: [6, -14, 0], root: [0, -.36, .12], aR: [.60, -.24, .76], fR: [.44, 0, .90] }],
      [1.16, { hips: [0, 0, 2], spine: O3, chest: O3, head: [0, 0, 4], root: [.01, -.07, .03], kL: [0, 0, .06], kR: O3, ...UP, fingR: O3 }]]),
    // the tenor's third act: the fist upon the heart, twice; and then a step at them as long as he is, and the arm goes out along it with a sword in it that is not there
    'Ballad of Valor': ba(1.20, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.16, { hips: [-2, 10, 0], spine: [2, 4, 0], chest: [6, 10, 0], neck: O3, head: [12, -10, 0], root: [0, -.08, -.06], kL: [0, 0, 0], kR: O3, aR: [.50, -.60, .62], fR: [-.86, .44, .26], hR: [-.30, .90, .30], fingR: [0, 0, 24] }], [.24, { chest: [2, 8, 0], root: [0, -.04, -.06], aR: [.60, -.46, .65] }], [.31, { chest: [7, 10, 0], head: [10, -10, 0], root: [0, -.08, -.04], kL: [0, .06, .10], aR: [.50, -.60, .62] }, 'o'],
      [.37, { hips: [4, 0, 0], chest: [2, 0, 0], head: [0, 0, 0], root: [0, -.20, .16], kL: [.02, .05, .36], aR: [.36, -.10, .93], fR: [-.40, .40, .82] }, 'l'],
      [.435, { hips: [8, -6, 0], spine: [0, -4, 0], chest: [-4, -14, 4], neck: O3, head: [-10, 18, 0], root: [0, -.32, .28], kL: [.02, 0, .56], kR: [.03, 0, -.22], aR: [.30, .24, .92], fR: [.20, .30, .93], hR: [-.60, .60, -.50] }, 'l'],
      [.62, { chest: [-6, -18, 6], root: [0, -.35, .30], aR: [.34, .34, .88], fR: [.24, .42, .88] }], [.78, { chest: [-4, -14, 2], root: [0, -.33, .29], head: [-12, 16, 6] }],
      [1.02, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 4], neck: O3, head: [4, 0, 4], root: [0, -.12, .08], kL: [0, 0, .14], kR: [0, .02, 0], ...UP, fingR: O3 }]]),
    // the shoes have started: knee, knee, knee, as fast as the hand goes over the strings; he is thrown up and down by them and looks at them and cannot help it
    'Song of Swiftness': ba(1.18, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.10, { hips: [2, 8, 0], spine: [2, 0, 0], chest: [4, 4, 0], neck: O3, head: [16, 6, 0], root: [.04, -.02, 0], kL: O3, kR: [0, .30, .20], ...HI }], [.18, { hips: [2, -8, 0], chest: [2, -4, 0], root: [-.04, -.14, 0], kL: [0, .08, .06], kR: [0, .06, .06], ...LO }], [.26, { root: [-.04, -.01, 0], kL: [0, .32, .20], kR: O3, ...HI }], [.34, { hips: [2, 6, 0], chest: [4, 4, 0], root: [.03, -.15, 0], kL: [0, .08, .06], kR: [.04, .10, -.06], ...LO }],
      [.43, { hips: [-6, 12, 0], spine: [-6, 0, 0], chest: [-8, 8, 8], head: [-6, -10, 6], root: [.04, .10, .02], kL: [0, .05, 0], kR: [.02, .44, .34], ...HI }], [.53, { hips: [4, -8, 0], spine: [2, 0, 0], chest: [6, -6, 0], head: [10, 6, 0], root: [0, -.20, .04], kL: [0, .04, .06], kR: [0, 0, .12], ...LO }], [.62, { hips: [-4, -10, 0], chest: [-6, -8, -4], root: [-.04, .08, .02], kL: [.02, .42, .32], kR: [0, .04, 0], ...HI }], [.72, { hips: [4, 6, 0], chest: [6, 4, 0], root: [0, -.20, .04], kL: [0, 0, .12], kR: [0, .04, 0], ...LO }],
      [.83, { hips: [-6, 0, 0], spine: [-4, 0, 0], chest: [-8, 0, 8], head: [-8, 0, 6], root: [0, .16, .03], kL: [.16, .26, 0], kR: [.18, .26, 0], ...HI }], [.95, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [6, 0, 0], head: [6, 0, 0], root: [0, -.22, .02], kL: [.02, 0, .02], kR: [.02, 0, 0], ...LO }], [1.06, { hips: O3, chest: O3, head: [0, 0, 4], root: [0, -.02, .01], kL: O3, kR: O3, ...UP }]]),
    // bowed, not struck: the forearm is drawn across the strings as long as an arm is, down and up, and he sinks over it with every stroke, from the one knee on to the other
    'Dirge of Sorrow': ba(1.16, [[.17, 'whoosh'], [.34, 'cast']], () => [
      [.15, { hips: [4, 8, 6], spine: [6, 4, 0], chest: [6, 10, -2], neck: [2, 6, 0], head: [8, 10, 14], root: [.10, -.12, -.02], kL: [.02, 0, .04], kR: [.02, .05, -.08], aR: [.60, -.44, .67], fR: [-.86, .30, .42], hR: [-.46, .76, -.46] }],
      [.44, { hips: [12, -10, -6], spine: [8, -6, 0], chest: [8, -12, 10], neck: [0, 0, 0], head: [6, 14, 16], root: [-.10, -.34, .06], kL: [.03, 0, .16], kR: [.03, .04, -.22], aR: [.86, -.34, .40], fR: [.50, -.36, .79], hR: [-.40, .80, .44] }],
      [.76, { hips: [4, 10, 6], spine: [6, 4, 0], chest: [4, 12, -4], head: [8, 6, 12], root: [.10, -.14, 0], kL: [.02, 0, .08], kR: [.02, .05, -.10], aR: [.60, -.44, .67], fR: [-.86, .30, .42], hR: [-.46, .76, -.46] }], [.98, { hips: [4, -4, 0], spine: [4, 0, 0], chest: [4, -4, 0], neck: O3, head: [6, 6, 6], root: [0, -.12, 0], kL: [.01, 0, .03], kR: O3, ...HI }]]),
    // out of the crypt with them: from the very floor, the palm turned up, slowly, as if they were heavy; and only at the end is he up on his toes with the neck of the lute in the clouds
    'Chorus of Spirits': ba(1.30, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.20, { hips: [12, 0, 0], spine: [10, 0, 0], chest: [12, -4, 0], neck: O3, head: [-6, 4, 0], root: [0, -.44, .02], kL: [.04, 0, .14], kR: [.04, .03, -.14], aR: [.80, -.42, .43], fR: [.60, -.60, .53], hR: [.10, .70, -.71], fingR: [0, 0, -26] }], [.32, { root: [0, -.48, .02], chest: [13, -4, 0] }],
      [.44, { hips: [10, 0, 0], spine: [6, 0, 0], chest: [6, -4, 2], root: [0, -.42, .04], aR: [.80, -.30, .52], fR: [.56, -.20, .80] }], [.70, { hips: [2, 0, 0], spine: [-2, 0, 2], chest: [-4, -10, 8], head: [-6, 6, -2], root: [-.04, -.24, .08], kL: [.04, 0, .18], kR: [.04, 0, -.12], aR: [.64, .10, .76], fR: [.46, .44, .77] }],
      [.92, { hips: [-6, 0, 2], spine: [-8, 0, 6], chest: [-12, -8, 14], neck: O3, head: [-12, 6, -8], root: [0, .08, .05], kL: [0, .02, .06], kR: O3, aR: [.60, .40, .69], fR: [.36, .74, .57], hR: [.10, .40, -.91] }], [1.02, { chest: [-13, -8, 16], root: [0, .09, .05] }],
      [1.18, { hips: O3, spine: O3, chest: [2, 0, 0], head: [2, 0, 4], root: [0, -.07, .02], kL: [0, 0, .02], ...UP, fingR: O3 }]]),
    // one run over all of them: from the last fret to the bridge and off the end, and it spins him on his heel till the cape stands out
    'Rhapsody Nova': ba(1.02, [[.18, 'whoosh'], [.36, 'cast']], () => [
      [.14, { hips: [0, 22, 0], spine: [2, 12, 0], chest: [4, 24, 4], neck: O3, head: [8, -20, -6], root: [.02, -.10, -.02], kL: O3, kR: [0, .04, .06], aR: [.06, -.40, .92], fR: [-.70, .30, .65], hR: [-.60, .70, .39] }],
      [.26, { hips: [0, 4, 0], chest: [2, 0, 0], head: [6, 0, 0], root: [0, -.12, .02], kR: [0, .10, .10], aR: [.46, -.42, .78], fR: [-.66, -.10, .74] }, 'l'],
      [.36, { hips: [-2, -26, 0], spine: [-4, -14, 0], chest: [-8, -30, 8], head: [-6, 40, 6], root: [-.02, .03, .04], kL: [0, .02, 0], kR: [.02, .16, -.10], aR: [.86, -.36, .36], fR: [.50, -.20, .84], hR: [-.30, .70, .64], fingR: [0, 0, -16] }, 'l'],
      [.54, { hips: [-4, -34, 0], chest: [-12, -36, 12], head: [-10, 50, 8], root: [-.02, .02, .03], kR: [.06, .10, -.16], aR: [.92, .20, .34], fR: [.86, .46, .20], hR: [-.10, .80, -.60], fingR: [0, 0, -26] }, 'o'],
      [.76, { hips: [2, -8, 0], spine: [2, -4, 0], chest: [4, -10, 0], head: [4, 14, 0], root: [0, -.12, .02], kL: O3, kR: [.03, 0, -.06], ...UP, fingR: O3 }], [.88, { chest: [0, 0, 2], root: [0, -.02, 0], ...STR }]]),
    // legs apart, the head goes down with the hand, and the neck of the lute is jerked at them
    'Power Chord': ba(.60, [[.08, 'whoosh'], [.22, 'cast']], () => [
      [.12, { hips: [-4, -8, 0], spine: [-8, -4, 0], chest: [-12, -12, 10], neck: [-4, 0, 0], head: [-14, 10, 0], root: [-.02, .06, -.02], kL: [.06, .10, .04], kR: [.02, 0, 0], aR: [.70, .60, .39], fR: [.30, .90, .30], hR: [-.60, .50, -.62], fingR: [0, 0, -14] }],
      [.17, { chest: [0, -10, 0], root: [-.01, -.10, .04], kL: [.14, .03, .08], aR: [.66, -.10, .74], fR: [-.10, .60, .79], hR: [-.74, .62, -.20] }, 'l'], [.20, { aR: [.50, -.62, .60], fR: [-.42, .18, .89], hR: [-.81, .53, .26] }, 'l'],
      [.23, { hips: [6, -16, 0], spine: [8, -8, 0], chest: [12, -14, -16], neck: [6, 0, 0], head: [24, 16, -8], root: [0, -.27, .06], kL: [.17, 0, .10], kR: [.12, 0, -.08], ...DN, fingR: [0, 0, 20] }, 'l'],
      [.36, { hips: [-2, -18, 0], spine: [-4, -8, 0], chest: [-6, -16, -8], neck: O3, head: [-10, 24, 0], root: [0, -.24, .08], aR: [.80, -.56, .20], fR: [.60, -.60, .53], hR: [-.40, .50, .77], fingR: [0, 0, -20] }, 'o'],
      [.48, { hips: [2, -4, 0], spine: [2, 0, 0], chest: [4, -4, 0], head: [8, 4, 0], root: [0, -.12, .03], kL: [.05, .02, .04], kR: [.04, .01, -.02], ...UP, fingR: O3 }]]),
    // a jump, both knees to the belt, and the riff goes through the boards with both boots
    'Shockwave Riff': ba(1.02, [[.19, 'whoosh'], [.38, 'cast']], () => [
      [.13, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: O3, head: [-2, 0, 0], root: [0, -.28, -.02], kL: O3, kR: O3, ...UP }],
      [.25, { hips: [2, 4, 0], spine: [-4, 0, 0], chest: [-8, 4, 10], head: [-6, -4, 0], root: [0, .34, .04], kL: [.03, .46, .10], kR: [.03, .52, .02], aR: [.70, .40, .59], fR: [.10, .90, .42], hR: [-.60, .60, -.53] }], [.32, { root: [0, .16, .08], kL: [.04, .22, .10], kR: [.04, .24, -.02], aR: [.60, -.36, .71], fR: [-.36, .40, .84], hR: [-.81, .53, .10] }, 'l'],
      [.385, { hips: [10, 0, 0], spine: [12, 0, 0], chest: [16, 0, -10], neck: [4, 0, 0], head: [12, 0, 0], root: [0, -.34, .10], kL: [.09, 0, .10], kR: [.09, 0, -.08], ...DN }, 'l'], [.46, { chest: [14, 4, -6], root: [0, -.30, .10], ...UP }], [.54, { chest: [17, 0, -10], head: [16, 0, 0], root: [0, -.34, .10], ...DN }], [.62, { chest: [12, 4, -4], root: [0, -.28, .09], ...UP }], [.70, { chest: [14, 0, -6], root: [0, -.30, .08], ...DN }],
      [.86, { hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 6], neck: O3, head: [-6, 0, 4], root: [0, .01, .03], kL: [.02, 0, .03], kR: [.02, 0, -.02], ...UP }]]),
    // one long string and one long bow: he leans away from the neck he is aiming, and draws, and draws back, each stroke from the one leg on to the other and higher on his toes
    'Resonance Beam': { ...ba(2.3, [[.14, 'roar'], [.30, 'hit']], () => [
      [.14, { hips: [2, -10, 0], spine: [2, -8, 0], chest: [4, -10, 0], neck: O3, head: [2, 20, 0], root: [0, -.16, -.06], kL: [.02, .02, .10], kR: O3, aR: [.60, -.44, .67], fR: [-.84, .26, .48], hR: [-.46, .76, -.46] }],
      ...[[.30, 0], [.72, 1], [1.14, 2], [1.56, 3]].flatMap(([t, i]) => [[t, { hips: [4 - i, -34, 0], spine: [2 - i * 2, -16, 0], chest: [-2 - i * 2, -22, 0], head: [-6 - i * 2, 44 + i, 8], root: [.04, -.26 + i * .03, .20], kL: [.04, 0, .40], kR: [.03, .06, -.12], aR: [.60, -.44, .67], fR: [-.86, .20, .47], hR: [-.46, .76, -.46] }], [t + .21, { hips: [-10 - i * 2, -28, 0], chest: [-14 - i * 2, -28, 14], root: [-.05, -.06 + i * .04, -.06], kL: [.04, .05, .34], kR: [.03, 0, -.12], aR: [.86, -.34, .40], fR: [.50, -.36, .79], hR: [-.40, .80, .44] }]]),
      [2.04, { hips: [2, -8, 0], spine: [2, -4, 0], chest: [4, -8, 0], head: [6, 12, 4], root: [0, -.10, .03], kL: [.02, 0, .10], kR: [.01, 0, -.02], ...UP }]]), strain: .36 },
    // it is let down from the loft on a rope, and the rope is let go; he has just time to pull his foot away
    'Bass Drop': ba(.86, [[.10, 'whoosh'], [.26, 'cast']], () => [
      [.13, { hips: [-4, 0, 0], spine: [-6, 0, 0], chest: [-10, -4, 0], neck: [-4, 0, 0], head: [-16, 4, 0], root: [0, .06, .02], kL: [0, 0, .06], kR: O3, aR: [.36, .90, .24], fR: [.10, .97, .20], hR: [-.90, .10, .40], fingR: [0, 0, 24] }],
      [.205, { hips: [2, 0, 0], chest: [0, 0, 0], head: [-8, 0, 0], root: [0, -.08, .02], aR: [.56, .30, .77], fR: [.10, .97, .20] }, 'l'], [.265, { hips: [6, 4, 0], spine: [6, 0, 0], chest: [10, 6, 0], neck: O3, head: [0, -4, 0], root: [0, -.24, 0], aR: [.70, -.40, .59], fR: [.30, .10, .95], hR: [-.70, .60, .38], fingR: [0, 0, -28] }, 'l'],
      [.40, { hips: [-8, 0, 0], spine: [4, 0, 0], chest: [8, 0, 0], head: [12, 0, 0], root: [0, .02, -.18], kL: [0, .24, -.10], kR: [0, 0, -.16], aR: [.90, .10, .42], fR: [.84, .44, .32], hR: [-.10, .80, -.60] }],
      [.58, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [4, 0, 0], head: [8, 0, 6], root: [0, -.12, -.12], kL: [0, 0, -.10], kR: [0, 0, -.14], aR: [.64, -.66, .40], fR: [-.10, .10, .99], hR: [-.76, .62, .20], fingR: O3 }], [.72, { chest: [-2, 0, 2], head: [-4, 0, 6], root: [0, -.01, -.04], kL: [0, .01, -.03], kR: [0, .02, -.04], ...STR }]]),
    // harps, a whole wall of them, on castors: he puts the flat of the hand and then the shoulder to it, and out it rolls
    'Wall of Sound': ba(1.16, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.18, { hips: [-4, -14, 0], spine: [-2, -8, 0], chest: [-4, -20, 0], neck: O3, head: [0, 24, 0], root: [-.02, -.16, -.14], kL: [.02, 0, .04], kR: [.03, 0, -.20], aR: [.76, -.44, -.30], fR: [.10, .30, .95], hR: [-.50, .56, -.66], fingR: [0, 0, -26] }],
      [.30, { hips: [6, -4, 0], spine: [4, -2, 0], chest: [6, -4, 0], head: [-6, 6, 0], root: [0, -.24, .06], kL: [.02, .03, .30], aR: [.50, -.20, .84], fR: [.16, .16, .98] }, 'l'],
      [.425, { hips: [14, 10, 0], spine: [8, 6, 0], chest: [8, 12, 0], neck: O3, head: [-16, -16, 0], root: [.02, -.28, .26], kL: [.02, 0, .44], kR: [.03, .03, -.40], aR: [.24, .10, .97], fR: [.06, .16, .98], hR: [-.30, .60, -.74] }, 'l'],
      [.54, { chest: [4, 8, 0], root: [.02, -.26, .20], aR: [.30, .04, .95], fR: [0, .26, .97] }], [.66, { hips: [18, 12, 0], chest: [10, 16, 0], head: [-18, -20, 0], root: [.02, -.34, .32], kL: [.02, 0, .50], aR: [.22, .12, .97], fR: [.06, .16, .98] }], [.78, { chest: [11, 17, 0], root: [.02, -.35, .33] }],
      [.98, { hips: [2, 0, 0], spine: O3, chest: [2, 0, 2], head: [-2, 0, 4], root: [0, -.10, .10], kL: [0, 0, .16], kR: [0, .04, -.06], ...UP, fingR: O3 }]]),
    // the last row shall have it too: hung back upon his heels, and the whole belly and the lute upon it thrown at them, one chord, with a leg as long as he is in front of it; and he stays in it and shakes his head to the echo
    'Sonic Boom': ba(1.12, [[.20, 'whoosh'], [.40, 'cast']], () => [
      [.12, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [6, 0, -4], neck: O3, head: [4, 0, 0], root: [0, -.20, -.04], kL: O3, kR: [0, .05, -.10], ...HI, fingR: [0, 0, -10] }, 'l'],
      [.28, { hips: [16, 0, 0], spine: [8, 0, 0], chest: [4, 0, -8], neck: [-6, 0, 0], head: [-10, 0, 0], root: [0, -.30, -.26], kL: [0, .10, .10], kR: [.03, 0, -.20], aR: [.80, .10, .59], fR: [.24, .66, .71], hR: [-.60, .60, -.50], fingR: [0, 0, -20] }], [.34, { chest: [6, 0, -10], root: [0, -.33, -.28] }], [.37, { chest: [-4, 0, 4], root: [0, -.20, .02], kL: [0, .10, .40], aR: [.68, -.34, .65], fR: [-.60, .30, .74], hR: [-.70, .66, -.26] }, 'l'],
      [.405, { hips: [-24, 0, 0], spine: [-10, 0, 0], chest: [0, 0, 14], neck: [6, 0, 0], head: [10, 0, 0], root: [0, -.24, .34], kL: [.04, 0, .66], kR: [.04, .06, -.20], ...LO }, 'l'],
      [.52, { hips: [-26, 0, 0], chest: [-2, 4, 18], head: [6, -8, 6], root: [0, -.27, .38], ...LAP, fingR: [0, 0, -14] }, 'o'], [.62, { head: [6, 10, -6] }], [.72, { hips: [-22, 0, 0], chest: [0, -4, 12], head: [6, -8, 6], root: [0, -.25, .34] }],
      [.88, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], neck: O3, head: [8, 0, 0], root: [0, -.20, .12], kL: [.02, 0, .20], kR: [.02, 0, -.06], ...UP, fingR: O3 }], [1.0, { hips: O3, spine: O3, chest: O3, neck: O3, head: [-2, 0, 4], root: [0, -.02, .02], kL: [0, 0, .04], kR: O3, ...STR }]]),
    // fingers snapped over his head, the hand comes down in front of his face like the curtain, he sinks with it, and a finger on the lips
    'House Lights Down': ba(1.06, [[.17, 'whoosh'], [.34, 'cast']], () => [
      [.15, { hips: [-2, -4, 0], spine: [-4, 0, 0], chest: [-6, -8, -4], neck: O3, head: [-6, 10, 4], root: [-.02, .02, 0], kL: O3, kR: O3, aR: [.50, .80, .33], fR: [.24, .94, .24], hR: [-.60, .20, -.77], fingR: [0, 0, -6] }], [.21, { aR: [.54, .74, .40], fR: [.16, .90, .40], fingR: [0, 0, 24] }, 'o'],
      [.34, { hips: [10, 0, 0], spine: [6, 0, 0], chest: [6, 0, 0], head: [6, 0, 0], root: [0, -.40, .06], kL: [.03, 0, .22], kR: [.03, .03, -.16], aR: [.44, -.30, .84], fR: [-.10, -.10, .98], hR: [-.90, .20, .39], fingR: [0, 0, -20] }],
      [.54, { hips: [12, 12, 4], spine: [6, 6, 0], chest: [6, 16, 0], head: [-2, -22, 8], root: [.06, -.36, .10], aR: [.50, -.26, .82], fR: [-.60, .74, .32], hR: [-.40, .80, -.44], fingR: [0, 0, 10] }], [.78, { hips: [10, -8, -4], chest: [6, -14, 0], head: [-2, 24, -8], root: [-.06, -.34, .10] }],
      [.94, { hips: O3, spine: O3, chest: O3, head: [0, 0, 0], root: [0, -.05, .02], kL: [0, 0, .04], kR: O3, ...UP, fingR: O3 }]]),
    // in on the curtain rope: the boots first, and the free hand low before him with a blade in it that only he can see
    Swashbuckle: { ...ba(.74, [[.08, 'whoosh'], [.24, 'hit']], () => [
      [.11, { hips: [10, 10, 0], spine: [6, 6, 0], chest: [4, 12, 0], neck: O3, head: [-6, -14, 0], root: [0, -.26, -.14], kL: O3, kR: [0, 0, -.06], aR: [.70, -.40, .20], fR: [.10, -.20, .97], hR: [-.30, .90, .30], fingR: [0, 0, 24] }],
      [.24, { hips: [-26, -8, 0], spine: [-6, -4, 0], chest: [-4, -10, 0], neck: [6, 0, 0], head: [14, 12, 0], root: [0, .10, .16], kL: [.02, .52, .74], kR: [.02, .34, .56], aR: [.50, -.36, .79], fR: [.20, -.04, .98], hR: [-.10, .98, .06] }],
      [.40, { hips: [-20, -4, 0], chest: [-2, -14, 0], root: [0, .14, .14], kL: [.02, .44, .62], kR: [.02, .28, .40], aR: [.64, -.30, .71], fR: [.44, .06, .90] }],
      [.54, { hips: [6, 0, 0], spine: [4, 0, 0], chest: [6, 0, 0], neck: O3, head: [0, 0, 0], root: [0, -.24, .08], kL: [.04, 0, .24], kR: [.04, 0, -.10], aR: [.90, .10, .42], fR: [.84, .40, .36], hR: [-.20, .80, -.56], fingR: [0, 0, -20] }], [.65, { hips: O3, spine: O3, chest: [0, 0, 0], root: [0, -.04, .03], kL: [0, 0, .08], kR: [0, .01, -.03], ...UP, fingR: O3 }]]), full: true },
    // the lute is held at arm's length from the great harp till it howls; he leans back from it, further than a man can, and his whole trunk goes round in a circle over his hips
    'Feedback Loop': ba(1.0, [[.17, 'whoosh'], [.34, 'cast']], () => [
      [.12, { hips: [6, 10, 0], spine: [8, 6, 0], chest: [10, 12, -8], neck: O3, head: [10, -10, 0], root: [.05, -.14, 0], kL: [.05, 0, .06], kR: [.04, 0, -.02], ...DN }],
      [.23, { hips: [2, 0, 10], spine: [0, 0, 8], chest: [-2, 0, 10], head: [-4, 0, 8], root: [.09, -.14, .04], aR: [.60, -.50, .62], fR: [.20, .20, .96], hR: [-.60, .70, -.20], fingR: [0, 0, -16] }],
      [.345, { hips: [-12, -6, 2], spine: [-14, 0, 2], chest: [-20, -6, 2], neck: [-6, 0, 0], head: [-18, 4, 4], root: [.02, -.18, .16], kL: [.05, 0, .10], kR: [.05, .05, -.02], aR: [.88, 0, .47], fR: [.80, .40, .44], hR: [-.30, .90, -.36] }],
      [.50, { hips: [-8, -8, -8], spine: [-8, 0, -8], chest: [-12, -8, -10], head: [-10, 6, -8], root: [-.08, -.16, .12], aR: [.90, .16, .40], fR: [.80, .56, .20] }],
      [.64, { hips: [6, 0, -6], spine: [8, 0, -4], chest: [10, 0, -6], neck: O3, head: [10, 0, -6], root: [-.06, -.15, .02], aR: [.70, -.60, .39], fR: [.10, .10, .99], hR: [-.70, .68, .10], fingR: [0, 0, 0] }], [.76, { hips: [4, 4, 2], spine: [4, 0, 2], chest: [6, 4, 2], head: [6, -4, 4], root: [.02, -.12, .02], kL: [.02, 0, .03], kR: [.02, 0, 0], ...DN }], [.88, { hips: O3, spine: O3, chest: [0, 0, 4], head: [-2, 0, 4], root: [0, -.03, .01], ...UP }]]),
    // the turning is the game's; the waltz is his: down on one, up on two and three, foot over foot; every second time round the lute flies out by its neck, and his eyes are always there before him
    'Bladestorm Waltz': { ...ba(3.8, [[.12, 'roar'], [.28, 'hit']], () => [
      [.14, { hips: [4, 6, 0], spine: [2, 4, 0], chest: [4, 8, 0], neck: O3, head: [8, 6, 0], root: [0, -.16, 0], kL: [.02, 0, .04], kR: O3, aR: [.60, -.40, .69], fR: [.20, .20, .96], hR: [-.60, .76, .10], fingR: [0, 0, -14] }],
      ...Array.from({ length: 8 }, (_, i) => { const t = .28 + i * .41, s = i % 2 ? -1 : 1, out = i % 4 > 1; return [
        [t, { hips: [6, s * 12, s * 7], spine: [0, 0, -s * 2], chest: [4, s * 8, out ? 26 : -8], neck: [0, -10, 0], head: [0, -30, out ? -14 : 6], root: [s * .09, -.27, .04], kL: s > 0 ? [.02, 0, -.04] : [-.30, 0, .28], kR: s > 0 ? [-.30, 0, .28] : [.02, 0, -.04], aR: out ? [.80, .52, .30] : [.90, -.26, .34], fR: out ? [.40, .90, .16] : [.80, -.20, .56], hR: out ? [-.60, .20, -.77] : [-.10, .96, .24] }],
        [t + .21, { hips: [-4, 0, 0], spine: [-4, 0, 0], chest: [-6, 0, out ? 20 : 0], head: [-6, -36, 0], root: [s * .02, .07, .02], kL: s > 0 ? [.24, .18, .10] : [-.06, .02, .08], kR: s > 0 ? [-.06, .02, .08] : [.24, .18, .10], aR: [.86, .20, .47], fR: [.40, .50, .77], hR: [-.40, .76, -.50] }]]; }).flat(),
      [3.60, { hips: [4, 0, 0], spine: [6, 0, 0], chest: [10, -4, 0], neck: O3, head: [8, 0, 0], root: [0, -.18, -.02], kL: O3, kR: [0, 0, -.12], aR: [.90, -.10, .42], fR: [.84, -.10, .53], hR: [-.30, .90, .20] }]]), home: 3.62 },
    // there; and there; he sets them off with one finger; and the third with the lute, up from the knees, at the neck, like a man with a gun at geese; and then he ducks
    'Firework Finale': ba(1.24, [[.22, 'whoosh'], [.44, 'hit']], () => [
      [.13, { hips: [0, 8, 0], spine: [-2, 4, 0], chest: [-4, 12, 0], neck: O3, head: [-6, -4, 0], root: [.03, -.05, 0], kL: O3, kR: [0, .04, .04], aR: [.10, .30, .95], fR: [-.10, .60, .79], hR: [-.60, .70, -.40], fingR: [0, 0, 10] }], [.20, { chest: [2, 6, 0], root: [.02, -.12, 0], aR: [.30, -.20, .93], fR: [-.20, .60, .77] }],
      [.27, { hips: [0, -4, 0], spine: [-4, 0, 0], chest: [-8, -6, 0], head: [-12, 6, 0], root: [-.02, .01, .02], kR: [0, .01, .06], aR: [.60, .56, .57], fR: [.40, .80, .44] }, 'o'], [.35, { hips: [6, 0, -4], spine: [4, 0, -6], chest: [8, 0, -10], head: [-4, 0, 8], root: [.03, -.30, 0], kL: [.05, 0, .06], kR: [.06, 0, -.04], ...LAP }],
      [.445, { hips: [-8, 0, 12], spine: [-10, 0, 14], chest: [-10, 0, 32], neck: [0, 0, -12], head: [-10, 10, -20], root: [-.08, .10, .02], kL: [.08, .06, .02], kR: [.04, 0, -.04], ...LAP }, 'l'], [.58, { chest: [-12, 0, 35], root: [-.08, .08, .01] }],
      [.76, { hips: [8, 0, 0], spine: [12, 0, 0], chest: [16, 4, 0], neck: [6, 0, 0], head: [12, 0, 10], root: [0, -.36, -.04], kL: [.03, 0, 0], kR: [.03, 0, 0], aR: [.70, .30, .65], fR: [-.60, .76, -.20], hR: [-.50, .20, -.84], fingR: [0, 0, -10] }], [.92, { chest: [14, 0, 0], head: [2, -10, 12], root: [0, -.32, -.03] }],
      [1.10, { hips: O3, spine: O3, chest: [0, 0, 0], neck: O3, head: [-4, 0, 4], root: [0, -.04, 0], kL: O3, kR: O3, aR: [.50, -.60, .62], fR: [-.40, .40, .82], hR: [-.76, .62, 0], fingR: O3 }]]),
    // he turns his back on nothing: arms wide, flat out upon the air, and trusts them; and gets up off the boards by himself
    'Stage Dive': { ...ba(1.10, [[.10, 'jump'], [.40, 'whoosh']], () => [
      [.10, { hips: [6, 0, 0], spine: [2, 0, 0], chest: [0, 0, 0], neck: O3, head: [-8, 0, 0], root: [0, -.26, .02], kL: O3, kR: [0, 0, -.10], aR: [.86, -.46, .22], fR: [.80, -.10, .59], hR: [-.50, .84, .10], fingR: [0, 0, -20] }, 'l'],
      [.24, { hips: [36, 0, 0], spine: [-4, 0, 0], chest: [-12, 0, 0], neck: [-10, 0, 0], head: [-24, 0, 0], root: [0, .06, .10], kL: [.04, .20, -.30], kR: [.06, .30, -.44], aR: [.94, .20, .20], fR: [.94, .30, .10], hR: [-.10, .90, -.40] }],
      [.44, { hips: [58, 0, 0], spine: [-8, 0, 0], chest: [-18, 0, 0], head: [-30, 0, 0], root: [0, .02, .14], kL: [.06, .50, -.56], kR: [.08, .56, -.62], aR: [.94, .30, 0], fR: [.92, .40, -.10] }],
      [.60, { hips: [28, 0, 0], spine: [12, 0, 0], chest: [14, 0, 0], neck: O3, head: [-10, 0, 0], root: [0, -.46, .06], kL: [.05, 0, .16], kR: [.05, .06, -.40], aR: [.60, -.66, .45], fR: [.40, -.80, .45], hR: [-.60, .30, .74], fingR: [0, 0, -24] }], [.70, { chest: [16, 0, 0], head: [0, 0, 0], root: [0, -.49, .05] }],
      [.90, { hips: [-4, 0, 0], spine: [-6, 0, 0], chest: [-10, -4, 6], head: [-10, 4, 6], root: [0, .01, .04], kL: [0, 0, .08], kR: [0, .02, -.06], aR: [.86, .30, .41], fR: [.76, .60, .24], hR: [-.20, .70, -.68] }], [1.0, { hips: O3, spine: O3, chest: [0, 0, 2], head: O3, root: [0, -.06, .01], kL: [0, 0, .02], kR: O3, aR: [.60, -.50, .62], fR: [0, .30, .95], hR: [-.70, .66, 0], fingR: O3 }]]), full: true },
    // the lute is a drum: three with the flat hand on its belly, from the breast, from the shoulder, from over his head, with a heel under each
    'Drum Roll': ba(1.04, [[.18, 'whoosh'], [.36, 'cast']], () => [
      [.09, { hips: [0, 0, 0], spine: [2, 0, 0], chest: [0, 0, 6], neck: O3, head: [2, 0, 4], root: [0, 0, 0], kL: O3, kR: [0, .16, .08], aR: [.70, -.30, .65], fR: [.10, .50, .86], hR: [-.60, .76, .20], fingR: [0, 0, -20] }], [.15, { chest: [8, 0, -4], head: [12, 0, 4], root: [0, -.12, 0], kR: [0, 0, .04], ...LAP }, 'l'],
      [.215, { hips: [-2, 0, 0], chest: [-4, 0, 8], head: [0, 0, 0], root: [0, .02, 0], kL: [0, .24, .10], aR: [.76, 0, .65], fR: [.20, .74, .64] }, 'l'], [.265, { hips: [4, 0, 0], chest: [10, 0, -6], head: [14, 0, -4], root: [0, -.18, .02], kL: [0, 0, .06], ...LAP }, 'l'] , [.33, { hips: [-6, 0, 0], spine: [-4, 0, 0], chest: [-10, 0, 10], head: [-6, 0, 0], root: [0, .05, .02], kR: [0, .32, .14], aR: [.70, .50, .51], fR: [.20, .94, .27] }, 'l'],
      [.395, { hips: [10, 0, 0], spine: [8, 0, 0], chest: [12, 0, -10], head: [18, 0, 0], root: [0, -.32, .06], kL: [.03, 0, .06], kR: [.03, 0, .18], ...LAP }, 'l'], [.46, { root: [0, -.35, .06] }], [.60, { hips: [0, 0, 0], spine: [0, 0, 0], chest: [-4, 0, 10], head: [-10, 0, 6], root: [0, -.10, .06], aR: [.86, -.20, .47], fR: [.60, .50, .62], hR: [-.40, .80, -.44] }, 'o'],
      [.76, { hips: [2, 0, 0], spine: [2, 0, 0], chest: [6, 0, 0], head: [8, 0, 4], root: [0, -.12, .03], kL: [0, 0, .03], kR: [0, 0, .06], ...LAP }], [.90, { chest: [0, 0, 2], head: [-2, 0, 4], root: [0, -.02, .01], kL: O3, kR: [0, .02, .02], ...STR, fingR: O3 }]]),
    // the arm straight out, he is looking somewhere else already, and the hand opens; the arm falls after it as if that had been the last of its strength, and he has turned to go
    'Mic Drop': ba(1.10, [[.18, 'whoosh'], [.36, 'cast']], () => [
      [.15, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [-4, -2, 0], neck: O3, head: [-2, 4, 0], root: [-.02, -.02, .06], kL: [0, 0, .12], kR: O3, aR: [.36, .10, .93], fR: [.24, .10, .97], hR: [-.90, .06, -.40], fingR: [0, 0, 26] }], [.30, { chest: [-6, 2, 0], neck: [0, 14, 0], head: [-10, 40, 0], root: [-.02, .01, .05], aR: [.40, .14, .90] }],
      [.36, { fingR: [0, 0, -30], tipR: [0, 0, -14], root: [-.02, .02, .04], aR: [.42, .20, .88], fR: [.28, .20, .94] }, 'l'],
      [.44, { hips: [2, 14, 0], spine: [2, 6, 0], chest: [6, 14, -10], head: [-4, 40, 8], root: [0, -.12, .01], aR: [.60, -.66, .45], fR: [.50, -.60, .62], hR: [-.70, .10, .70] }, 'l'],
      [.62, { hips: [-2, 36, 0], spine: [-2, 12, 0], chest: [-4, 16, -4], neck: [0, 6, 0], head: [-12, 10, 8], root: [.04, -.02, -.12], kL: [.02, 0, -.12], kR: [.02, .02, -.02], aR: [.64, -.76, .10], fR: [.56, -.80, .20], hR: [-.60, 0, .80] }], [.78, { hips: [-2, 34, 6], chest: [-6, 10, 0], neck: [0, -8, 0], head: [-10, -20, 4], root: [.07, -.04, -.12] }],
      [.96, { hips: [0, 6, 0], spine: O3, chest: [0, 2, 0], neck: O3, head: [0, -4, 4], root: [.01, -.03, -.03], kL: [0, 0, -.03], kR: O3, aR: [.46, -.80, .38], fR: [-.10, -.10, .99], hR: [-.76, .50, .40], fingR: O3, tipR: O3 }]]),
    // for fourteen seconds: the knees apart, the hair thrown down, up, down; a boot on the monitor, and the fist left standing over all of it
    'Rock Legend': ba(1.30, [[.21, 'roar'], [.42, 'cast']], () => [
      [.12, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [10, 0, -8], neck: [8, 0, 0], head: [30, 0, 0], root: [0, -.24, 0], kL: [.13, 0, .06], kR: [.13, 0, -.04], ...DN }], [.22, { hips: [-2, 0, 0], spine: [-6, 0, 0], chest: [-8, 0, 4], neck: [-8, 0, 0], head: [-18, 0, 0], root: [0, -.14, 0], ...UP }], [.31, { hips: [6, 0, 0], spine: [8, 0, 0], chest: [12, 0, -8], neck: [8, 0, 0], head: [32, 0, 0], root: [0, -.26, 0], ...DN }],
      [.37, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [-4, -2, 0], neck: O3, head: [4, 0, 0], root: [0, -.14, .06], kL: [.06, .24, .30], kR: [.08, 0, -.08], aR: [.70, 0, .70], fR: [.20, .50, .84], hR: [-.76, .56, -.30] }, 'l'], [.44, { hips: [-6, 0, 0], spine: [-10, 0, 0], chest: [-16, -6, 12], neck: [-8, 0, 0], head: [-20, 0, 0], root: [0, -.02, .08], kL: [.05, .30, .44], kR: [.06, 0, -.12], aR: [.50, .84, .20], fR: [.24, .97, .06], hR: [-.60, .10, -.79], fingR: [0, 0, 24] }],
      [.60, { chest: [-14, -10, 14], head: [-6, 6, 6], root: [0, -.08, .10] }], [.76, { chest: [-18, -10, 16], head: [-24, 6, 6], root: [0, -.01, .08], aR: [.60, .78, .16], fR: [.30, .95, .06] }],
      [.94, { hips: [2, 0, 0], spine: [4, 0, 0], chest: [8, 0, 0], neck: O3, head: [14, 0, 0], root: [0, -.18, .06], kL: [.05, .05, .20], kR: [.06, 0, -.04], aR: [.70, .10, .70], fR: [-.10, .70, .70], hR: [-.76, .60, -.20] }], [1.10, { chest: [2, 0, 4], head: [4, 0, 4], root: [0, -.08, .01], kL: [.02, 0, .04], kR: [.03, 0, 0], ...DN, fingR: O3 }]]),
    // the last rope: he jumps for it, hangs on it with all he has, kicks; it gives; and down he comes with the whole theatre after him; and, there being nothing left to spoil: ta-da
    'The Grand Finale': ba(1.66, [[.21, 'whoosh'], [.42, 'hit']], () => [
      [.08, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [2, 0, 0], neck: O3, head: [-14, 0, 0], root: [0, -.26, 0], kL: [.03, 0, .02], kR: [.03, 0, 0], aR: [.60, .10, .79], fR: [.10, .70, .70], hR: [-.90, .10, .40], fingR: [0, 0, -20] }, 'o'],
      [.16, { hips: [0, 0, 0], spine: [-6, 0, 4], chest: [-10, 0, 12], neck: [-4, 0, 0], head: [-16, 0, 0], root: [0, .32, .04], kL: [.02, .24, 0], kR: [.02, .28, -.10], aR: [.30, .95, .10], fR: [.04, .99, .06], fingR: [0, 0, 24] }, 'l'],
      [.25, { hips: [-14, 6, 6], chest: [-6, 0, 14], root: [0, .34, -.06], kL: [.04, .66, .50], kR: [.04, .50, .30] }], [.34, { hips: [14, -6, 0], chest: [-14, 0, 12], root: [0, .32, .08], kL: [.04, .44, -.40], kR: [.04, .60, -.50] }],
      [.385, { hips: [8, 0, 0], spine: [0, 0, 0], chest: [0, 0, 6], head: [-8, 0, 0], root: [0, -.08, .04], kL: [.06, .08, .04], kR: [.06, .12, -.16], aR: [.50, .60, .62], fR: [.06, .90, .43] }, 'l'], [.43, { hips: [14, 0, 0], spine: [10, 0, 0], chest: [12, 0, 0], neck: O3, head: [2, 0, 0], root: [0, -.52, .02], kL: [.12, 0, .16], kR: [.12, 0, -.12], aR: [.56, -.10, .82], fR: [.16, .10, .98], hR: [-.80, .50, .33] }, 'l'],
      [.52, { chest: [14, 0, 0], head: [6, 0, 0], root: [0, -.56, .02], aR: [.56, -.30, .77], fR: [.16, -.20, .97] }], [.66, { chest: [10, 0, 0], head: [-18, 0, 10], root: [0, -.48, 0] }],
      [.86, { hips: [-8, -8, 4], spine: [-10, -4, 0], chest: [-16, -14, 6], neck: [-4, 0, 0], head: [-14, 20, 0], root: [-.04, -.10, -.16], kL: [.08, 0, .36], kR: [.10, 0, -.16], aR: [.92, .34, .20], fR: [.84, .54, .06], hR: [-.10, .80, -.60], fingR: [0, 0, -30] }, 'o'], [1.02, { chest: [-18, -18, 8], root: [-.05, -.13, -.18], aR: [.94, .30, .10] }], [1.16, { chest: [-15, -12, 4], root: [-.04, -.09, -.15], head: [-12, 14, 6] }],
      [1.36, { hips: [4, 0, 0], spine: [2, 0, 0], chest: [6, 0, 0], neck: O3, head: [10, 0, 0], root: [0, -.12, -.04], kL: [.02, 0, .10], kR: [.03, 0, -.06], aR: [.60, -.50, .62], fR: [-.20, .20, .96], hR: [-.76, .60, .10], fingR: O3 }], [1.52, { hips: O3, spine: O3, chest: O3, head: [0, 0, 4], root: [0, -.02, -.01], kL: O3, kR: O3, ...UP }]]),
    // come on, girls: over this shoulder, with the thumb; over the other; and the hips go left, right, left, so that they know which song it is
    'Backup Singers': ba(1.24, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.14, { hips: [0, -14, -4], spine: [0, -10, 0], chest: [0, -22, 0], neck: [0, -12, 0], head: [0, -26, 4], root: [-.06, -.04, 0], kL: [0, .02, .02], kR: O3, aR: [.80, -.10, .59], fR: [.50, .70, .51], hR: [-.60, .40, -.69], fingR: [0, 0, 20] }], [.24, { chest: [-4, -26, -4], aR: [.90, .10, .42], fR: [.50, .80, -.34], hR: [-.50, .06, -.86], root: [-.07, -.01, 0] }],
      [.33, { hips: [0, 4, 0], spine: [0, 2, 0], chest: [2, 4, 0], neck: O3, head: [2, 4, 0], root: [.01, -.10, .02], kL: O3, aR: [.50, .06, .86], fR: [-.10, .76, .64] }, 'l'],
      [.43, { hips: [-2, 22, 6], spine: [0, 14, 0], chest: [2, 28, -4], neck: [0, 14, 0], head: [-2, 30, 0], root: [.09, -.06, 0], kR: [0, .03, .02], aR: [.10, .24, .97], fR: [-.86, .50, .06], hR: [-.10, -.30, -.95] }], [.52, { chest: [0, 32, -6], aR: [-.04, .34, .94], fR: [-.86, .46, -.22], root: [.10, -.03, 0] }],
      [.66, { hips: [0, -8, -10], spine: [2, 0, 6], chest: [4, -4, 6], neck: O3, head: [6, 4, -6], root: [-.12, -.10, 0], kL: [.02, .04, .02], kR: O3, ...DN, fingR: O3 }], [.84, { hips: [0, 8, 10], spine: [0, 0, -6], chest: [2, 4, -6], head: [2, -4, 8], root: [.12, -.05, 0], kL: O3, kR: [.02, .04, .02], ...UP }], [1.02, { hips: [0, -6, -8], spine: [0, 0, 4], chest: [2, -2, 6], head: [4, 2, -4], root: [-.09, -.08, 0], kL: [.02, .03, .02], kR: O3, ...DN }]]),
    // an iron sheet as big as a door, at arm's length: a tremble; a rumble; with the shoulder; with the knees; and when it answers by itself he lets go and puts his hand on his hip
    'Symphony of Storms': ba(1.20, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.10, { hips: [0, 6, 0], spine: [0, 4, 0], chest: [2, 8, 0], neck: O3, head: [2, -8, 0], root: [.02, -.08, -.06], kL: [.03, 0, .10], kR: [.05, 0, -.10], aR: [.40, .20, .89], fR: [.10, .60, .79], hR: [-.70, .40, .59], fingR: [0, 0, 24] }],
      [.17, { fR: [.16, .40, .90], aR: [.42, .12, .90] }, 'l'], [.24, { chest: [0, 6, 0], fR: [.10, .70, .70], aR: [.40, .28, .87], root: [.02, -.05, -.06] }, 'l'], [.31, { chest: [6, 6, 0], fR: [.16, .24, .95], aR: [.42, 0, .91], root: [.02, -.14, -.02] }, 'l'],
      [.42, { hips: [-4, 0, 0], chest: [-6, 2, 4], head: [-4, -2, 0], fR: [.10, .84, .53], aR: [.40, .50, .77], root: [0, .04, -.04] }], [.50, { hips: [6, 6, 0], chest: [10, 8, -4], fR: [.16, .04, .98], aR: [.42, -.20, .88], root: [.02, -.26, .02] }], [.58, { hips: [-4, 0, 0], chest: [-8, 2, 6], fR: [.10, .88, .46], aR: [.40, .60, .69], root: [0, .05, -.04] }], [.66, { hips: [8, 6, 0], chest: [12, 8, -6], fR: [.16, -.06, .98], aR: [.42, -.26, .87], root: [.02, -.30, .02] }],
      [.84, { hips: [-4, 14, 8], spine: [-4, 0, -4], chest: [-8, 4, -4], neck: [-4, 0, 0], head: [-20, -10, 6], root: [.09, -.02, -.06], kL: [0, 0, .02], kR: [.10, 0, .06], aR: [.86, -.50, -.10], fR: [.24, -.80, .55], hR: [-.60, .30, .74], fingR: O3 }, 'o'], [.98, { chest: [-9, 8, -4], head: [-18, -16, 8], root: [.09, -.04, -.06] }],
      [1.10, { hips: [-1, 4, 2], spine: O3, chest: [-2, 0, 0], neck: O3, head: [-4, -2, 2], root: [.03, -.02, -.02], kL: O3, kR: [.03, 0, .02], aR: [.70, -.52, .49], fR: [-.40, .10, .91] }]]),
    // the evening itself: he takes the edge of the curtain, walks it back, stands there with the neck of the lute in the sky, so tall; and lets them have the bow, the long one, right down to the boards, with the lute held up out of it and the arm behind like a wing
    'Magnum Opus': ba(1.76, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.14, { hips: [0, 14, 0], spine: [-2, 10, 0], chest: [-4, 22, 0], neck: O3, head: [-4, -26, 0], root: [.06, -.02, 0], kL: [.04, 0, 0], kR: O3, aR: [.10, .60, .79], fR: [-.40, .84, .36], hR: [-.60, .30, .74], fingR: [0, 0, 22] }],
      [.28, { hips: [0, 0, 0], spine: [-2, 0, 6], chest: [-6, 0, 12], head: [-6, 0, -6], root: [0, -.08, 0], kR: [.08, .05, 0], aR: [.60, .44, .67], fR: [.30, .80, .52] }, 'l'],
      [.42, { hips: [-6, -10, 4], spine: [-6, -6, 12], chest: [-10, -14, 28], neck: [-2, 0, -8], head: [-10, 20, -14], root: [-.07, .08, 0], kL: [0, .02, 0], kR: [.08, .02, 0], aR: [.92, .04, .38], fR: [.90, .30, .30], hR: [-.20, .80, .56] }], [.56, { chest: [-12, -12, 32], head: [-12, 16, -14], root: [-.06, .09, 0], fingR: [0, 0, -20] }],
      [.84, { hips: [40, 0, 0], spine: [12, 0, 10], chest: [2, -4, 28], neck: [-6, 0, 0], head: [-2, 0, -10], root: [0, -.30, -.12], kL: [.02, 0, .28], kR: [.04, 0, -.40], aR: [.80, .10, -.58], fR: [.76, .36, -.54], hR: [-.10, .90, .40] }], [1.02, { hips: [44, 0, 0], chest: [4, -8, 30], root: [0, -.36, -.14], aR: [.76, .26, -.60], fR: [.66, .56, -.50] }], [1.14, { hips: [41, 0, 0], chest: [2, -4, 28], root: [0, -.32, -.13] }],
      [1.40, { hips: [0, 0, 0], spine: [-4, 0, 0], chest: [-6, 4, 0], neck: O3, head: [-4, -4, 6], root: [0, 0, -.04], kL: [0, 0, .06], kR: [.02, 0, -.14], ...HI, fingR: O3 }], [1.58, { hips: O3, spine: O3, chest: [-2, 0, 2], head: [0, 0, 4], root: [0, -.02, -.01], kL: O3, kR: [0, 0, -.03], ...UP }]]),
    // the fork is struck on his own teeth and held out to them; and then he puts a hand behind his ear to hear what the wall has to say to that
    Echo: ba(1.06, [[.18, 'whoosh'], [.32, 'cast']], () => [
      [.11, { hips: [2, 4, 0], spine: [4, 4, 0], chest: [6, 8, 0], neck: O3, head: [8, -6, 0], root: [.02, -.10, -.02], kL: O3, kR: O3, aR: [.50, -.24, .83], fR: [-.60, .70, .40], hR: [-.60, .20, -.77], fingR: [0, 0, 20] }], [.17, { fR: [-.66, .74, .12], head: [2, -4, 0] }, 'o'], [.22, { chest: [2, 4, 0], aR: [.46, -.10, .88], fR: [-.30, .66, .69] }, 'l'],
      [.32, { hips: [4, -4, 0], spine: [0, 0, 0], chest: [-2, -8, 0], head: [-4, 10, 0], root: [0, -.10, .14], kL: [0, 0, .24], kR: [0, .02, 0], aR: [.34, .10, .94], fR: [.16, .16, .97], hR: [-.60, .76, -.20] }, 'l'], [.40, { chest: [-3, -10, 0], aR: [.36, .14, .92] }],
      [.58, { hips: [10, 16, -4], spine: [6, 10, -4], chest: [8, 14, -14], neck: [4, 14, 0], head: [2, 30, -18], root: [-.05, -.22, .16], kL: [.03, 0, .30], kR: [.03, .05, -.12], aR: [.94, .20, .28], fR: [-.40, .80, -.44], hR: [-.50, .30, -.80], fingR: [0, 0, 10] }], [.76, { chest: [10, 16, -16], head: [4, 34, -20], root: [-.05, -.24, .18] }], [.84, { head: [-2, 30, -14], root: [-.05, -.21, .16] }],
      [.96, { hips: [2, 4, 0], spine: O3, chest: [2, 2, 0], neck: O3, head: [0, 6, 2], root: [0, -.07, .05], kL: [0, 0, .08], kR: O3, aR: [.60, -.50, .62], fR: [-.40, .40, .82], hR: [-.76, .56, .10], fingR: O3 }]]),
    // the talking machine: it is wound, one, two, three; and then with two fingers and held breath the needle is let down on it; and he waits for the tune, and it is that one
    'Amplifier Pylon': ba(1.20, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.08, { hips: [8, -10, 0], spine: [4, -4, 0], chest: [6, -10, 0], neck: O3, head: [4, 6, 0], root: [-.03, -.20, .02], kL: [.02, 0, .08], kR: [.04, 0, -.04], aR: [.60, -.50, .62], fR: [.20, 0, .98], hR: [-.60, .76, 0], fingR: [0, 0, 24] }],
      [.14, { chest: [10, -10, 0], root: [-.03, -.25, .03], aR: [.60, -.70, .39], fR: [.30, -.50, .81] }, 'l'], [.20, { chest: [4, -10, 0], root: [-.03, -.18, .01], aR: [.66, -.56, .50], fR: [.30, .10, .95] }, 'l'], [.26, { chest: [10, -10, 0], root: [-.03, -.25, .03], aR: [.60, -.70, .39], fR: [.30, -.50, .81] }, 'l'],
      [.34, { hips: [2, 4, 0], spine: [2, 0, 0], chest: [2, 0, 0], head: [10, 0, 0], root: [0, .02, .06], kL: [0, 0, .12], kR: [0, .06, -.06], aR: [.56, .10, .82], fR: [.10, .20, .97], hR: [-.60, .60, -.50], fingR: [0, 0, 6] }],
      [.43, { hips: [10, 6, 0], spine: [8, 0, 0], chest: [8, 4, 0], neck: [4, 0, 0], head: [14, 0, 8], root: [.01, -.10, .12], kL: [0, 0, .14], kR: [.02, .28, -.30], aR: [.40, -.24, .88], fR: [.04, -.20, .98], hR: [-.50, .70, .50] }], [.52, { root: [.01, -.11, .13], head: [16, 0, 10] }],
      [.70, { hips: [-4, 12, 8], spine: [-2, 0, -4], chest: [-4, 4, -8], neck: O3, head: [-4, -4, 18], root: [.09, -.05, 0], kL: O3, kR: [.06, 0, .10], aR: [.80, .06, .60], fR: [.10, .66, .74], hR: [-.50, .80, -.30] }], [.82, { hips: [-2, 0, -6], chest: [-2, 0, 4], root: [-.06, -.10, 0], kL: [.06, .06, .06], kR: O3, head: [2, 4, -10], fR: [.30, .50, .81] }], [.93, { hips: [-2, 6, 6], root: [.07, -.04, 0], kL: O3, kR: [.05, .03, .06], head: [-4, -4, 14], fR: [.10, .66, .74] }],
      [1.08, { hips: [0, 4, 2], spine: O3, chest: O3, head: [0, 0, 4], root: [.03, -.03, 0], kR: [.02, .02, .02], ...UP, fingR: O3 }]]),
    // the lady's fan: from the left hip and flat round to the right, open, with a crack, and the whole man goes round with it; and as it is open anyway, and he is warm
    'Fan of Notes': ba(.92, [[.10, 'whoosh'], [.22, 'cast']], () => [
      [.10, { hips: [4, 20, 4], spine: [4, 14, 0], chest: [6, 26, 0], neck: [0, -8, 0], head: [2, -34, 0], root: [.05, -.18, 0], kL: O3, kR: [0, .03, .04], aR: [.10, -.44, .89], fR: [-.90, -.04, .42], hR: [-.40, .80, -.44], fingR: [0, 0, 22] }],
      [.16, { hips: [2, 8, 0], spine: [2, 6, 0], chest: [2, 10, 0], head: [0, -14, 0], root: [.01, -.16, .06], kR: [.02, .06, .16], aR: [.28, -.26, .92], fR: [-.40, 0, .92], hR: [-.30, .94, -.10] }, 'l'],
      [.22, { hips: [0, -8, -4], spine: [0, -6, 0], chest: [-2, -10, 4], neck: O3, head: [-4, 12, -4], root: [-.05, -.17, .10], kR: [.02, 0, .24], aR: [.44, -.20, .88], fR: [.24, -.02, .97], hR: [-.10, .98, .06], fingR: [0, 0, -30] }, 'l'], [.31, { hips: [0, -22, -4], spine: [0, -14, 0], chest: [-4, -26, 6], neck: [0, 10, 0], head: [-4, 40, -4], root: [-.06, -.18, .10], aR: [.92, -.14, .36], fR: [.94, -.04, .34] }, 'o'],
      [.44, { hips: [-2, -4, 8], spine: [-4, 0, -4], chest: [-6, -6, -6], neck: [-4, 0, 0], head: [-12, 12, 10], root: [.08, -.02, .02], kL: O3, kR: [.05, 0, .12], aR: [.64, -.40, .66], fR: [-.10, .80, .59], hR: [-.90, .20, .30] }], [.52, { fR: [-.36, .84, .40] }, 'l'], [.60, { fR: [-.06, .78, .62], head: [-13, 8, 10] }, 'l'], [.68, { fR: [-.36, .84, .40] }, 'l'],
      [.80, { hips: [0, 2, 2], spine: O3, chest: O3, neck: O3, head: [0, 0, 4], root: [.02, -.03, 0], kR: [.01, 0, .03], ...HI, fingR: O3 }]]),
    // the taper to the fuse, at the full length of his arm; and round, and away, with a shoulder in one ear and the hand on the other
    Pyrotechnics: ba(1.08, [[.18, 'whoosh'], [.32, 'hit']], () => [
      [.15, { hips: [10, -4, 0], spine: [6, 0, 0], chest: [8, -6, 0], neck: O3, head: [-6, 24, 6], root: [0, -.38, -.02], kL: [.05, 0, .24], kR: [.05, .02, -.14], aR: [.34, -.40, .85], fR: [.14, -.44, .89], hR: [-.60, .76, .20], fingR: [0, 0, 18] }], [.25, { chest: [9, -10, 0], head: [-4, 34, 10], root: [0, -.40, -.05] }],
      [.32, { hips: [12, 0, 0], chest: [12, 0, 0], head: [-10, 10, 4], root: [0, -.44, .06], aR: [.24, -.40, .88], fR: [.08, -.50, .86] }],
      [.46, { hips: [6, 40, 0], spine: [8, 14, 0], chest: [12, 26, 0], neck: [8, 0, 0], head: [18, 14, 14], root: [.06, -.26, -.18], kL: [.02, 0, -.12], kR: [.02, .02, -.04], aR: [.90, .30, .30], fR: [-.70, .70, .10], hR: [-.60, 0, -.80], fingR: [0, 0, 8] }, 'o'], [.56, { chest: [16, 28, 0], root: [.06, -.34, -.18], head: [22, 14, 16] }], [.66, { chest: [12, 26, 0], root: [.06, -.27, -.18] }],
      [.80, { hips: [2, 30, 0], spine: [2, 8, 0], chest: [4, 14, 0], neck: [0, -14, 0], head: [-4, -34, 0], root: [.05, -.16, -.14], aR: [.90, 0, .44], fR: [-.50, .80, .34] }],
      [.97, { hips: [0, 4, 0], spine: O3, chest: [0, 2, 0], neck: O3, head: [0, -4, 4], root: [.01, -.05, -.03], kL: [0, 0, -.03], kR: O3, aR: [.54, -.66, .52], fR: [-.44, .30, .85], hR: [-.80, .50, 0], fingR: O3 }]]),
    // up sideways and the heels knocked together, with a hand on a hat he has not got; and down; and that was so good that there is a little one after it
    'Dancing Notes': ba(1.10, [[.17, 'whoosh'], [.34, 'cast']], () => [
      [.14, { hips: [4, 0, 8], spine: [2, 0, 0], chest: [6, 0, 6], neck: O3, head: [0, 0, -4], root: [-.08, -.30, 0], kL: [.06, 0, 0], kR: [.04, 0, 0], ...DN, fingR: [0, 0, -10] }],
      [.24, { hips: [0, 0, -4], chest: [-4, 0, -6], root: [.08, .10, 0], kL: [-.06, .14, 0], kR: [.14, .10, 0], aR: [.80, .10, .59], fR: [.10, .80, .59], hR: [-.70, .30, -.60] }, 'l'],
      [.34, { hips: [0, 0, -14], spine: [0, 0, -6], chest: [-4, 0, -12], head: [0, 0, 10], root: [.18, .26, 0], kL: [-.34, .56, 0], kR: [.34, .56, 0], aR: [.76, .56, .34], fR: [-.44, .88, .16], hR: [-.80, -.10, -.50] }, 'l'], [.40, { kL: [-.26, .50, 0], kR: [.40, .46, 0], root: [.19, .25, 0] }], [.45, { kL: [-.32, .46, 0], kR: [.32, .48, 0], root: [.19, .18, 0] }],
      [.56, { hips: [4, 0, 6], spine: [2, 0, 0], chest: [6, 0, 4], head: [2, 0, 4], root: [.14, -.26, 0], kL: [.06, 0, 0], kR: [-.04, .06, .02], aR: [.80, .10, .59], fR: [-.30, .80, .52] }],
      [.70, { hips: [-2, 0, 8], chest: [-4, 0, 8], head: [0, 0, -8], root: [-.02, .08, 0], kL: [.24, .24, 0], kR: [-.16, .16, 0], aR: [.86, .16, .48], fR: [.60, .60, .53] }], [.82, { hips: [2, 0, 0], chest: [4, 0, 0], head: [2, 0, 0], root: [0, -.16, 0], kL: [.02, 0, 0], kR: [0, 0, 0], ...DN }],
      [.98, { hips: O3, spine: O3, chest: O3, head: [0, 0, 4], root: [0, -.01, 0], kL: O3, kR: O3, ...UP, fingR: O3 }]]),
    // down through the trap, waving; the boards close; and out of the next one he comes up like a cork, and stands there on one leg till they clap
    'Mirror Images': ba(1.24, [[.21, 'whoosh'], [.42, 'cast']], () => [
      [.13, { hips: [2, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], neck: O3, head: [-8, 0, 6], root: [0, -.34, -.02], kL: [.02, 0, .02], kR: [.02, 0, -.02], aR: [.44, .86, .24], fR: [.20, .97, .10], hR: [-.90, .20, -.30], fingR: [0, 0, -20] }],
      [.21, { fR: [-.10, .99, .10], root: [0, -.50, -.02], head: [-10, 0, -6] }], [.32, { hips: [6, 0, 0], spine: [6, 0, 0], chest: [8, 0, 0], head: [12, 0, 0], root: [0, -.64, -.02], kL: [.04, 0, .04], kR: [.04, .03, -.04], aR: [.60, .30, .74], fR: [-.10, .90, .42] }],
      [.38, { hips: [0, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 0], head: [0, 0, 0], root: [0, -.10, 0], kL: [0, .04, 0], kR: [0, .06, -.04], aR: [.80, .10, .59], fR: [.50, .60, .62] }, 'l'],
      [.44, { hips: [-4, 0, 0], spine: [-6, 0, 0], chest: [-12, -6, 6], head: [-8, 6, 0], root: [0, .30, .02], kL: [0, .30, 0], kR: [.10, .52, .14], aR: [.92, .16, .36], fR: [.86, .34, .38], hR: [-.10, .80, -.60] }, 'l'],
      [.56, { hips: [0, -6, -4], chest: [-6, -10, 6], head: [-6, 14, 6], root: [.05, -.12, .02], kL: [0, 0, 0], kR: [.16, .46, .20], aR: [.96, -.06, .28], fR: [.90, .16, .40] }], [.68, { hips: [0, -4, 4], chest: [-8, -8, -4], root: [.07, -.03, .02], kR: [.18, .50, .20], head: [-8, 10, -4] }], [.80, { hips: [0, -6, -2], chest: [-7, -10, 4], root: [.05, -.05, .02], kR: [.16, .46, .18], head: [-6, 12, 6] }],
      [1.00, { hips: O3, spine: O3, chest: [0, 0, 0], head: [2, 0, 4], root: [.01, -.09, .01], kR: [.02, 0, .04], ...DN, fingR: O3 }], [1.12, { root: [0, -.01, 0], kR: O3, ...UP }]]),
    // the photographer: his head goes under the cloth and the tray goes up; keep quite still; and it goes off so near that he has to turn away from it himself, with the arm before his eyes
    Flashbang: ba(1.06, [[.17, 'whoosh'], [.34, 'cast']], () => [
      [.13, { hips: [16, 6, 0], spine: [12, 4, 0], chest: [4, 8, 0], neck: [-2, 0, 0], head: [6, -4, 0], root: [0, -.30, .04], kL: [.08, 0, .26], kR: [.08, 0, -.18], aR: [.60, .70, .39], fR: [.20, .97, .14], hR: [-.90, .10, .40], fingR: [0, 0, 20] }], [.25, { chest: [6, 8, 0], head: [8, -8, 0], root: [0, -.33, .06] }], [.30, { root: [0, -.28, .05], aR: [.56, .76, .33] }],
      [.345, { hips: [10, 6, 0], chest: [2, 8, 0], root: [0, -.24, -.04], aR: [.50, .84, .20], fR: [.10, .99, .04] }, 'l'], [.42, { hips: [2, 16, 0], spine: [2, 10, 0], chest: [0, 18, 0], neck: [0, 8, 0], head: [6, 16, 8], root: [.04, -.24, -.14], kR: [.06, .06, -.30], aR: [.64, .34, .69], fR: [-.40, .80, .45], hR: [-.70, .10, -.70] }, 'o'],
      [.57, { hips: [-2, 24, 4], spine: [-2, 14, 0], chest: [-4, 26, 6], neck: [2, 14, 0], head: [12, 28, 12], root: [.09, -.20, -.18], kL: [.04, .04, .10], kR: [.06, 0, -.34], aR: [.60, .20, .78], fR: [-.86, .42, .30], hR: [-.40, .10, -.91], fingR: [0, 0, 0] }], [.72, { chest: [-2, 28, 6], root: [.09, -.23, -.19], head: [14, 30, 14] }], [.82, { hips: [0, 10, 0], spine: [0, 6, 0], chest: [0, 10, 0], neck: O3, head: [-2, -8, 0], root: [.04, -.12, -.08], kR: [.03, .03, -.14], aR: [.66, -.10, .74], fR: [-.40, .60, .69], hR: [-.60, .60, -.50] }],
      [.94, { hips: O3, spine: O3, chest: O3, neck: O3, head: [0, 0, 2], root: [.01, -.04, -.01], kL: [0, 0, .02], kR: [.01, 0, -.02], ...UP, fingR: O3 }]]),
    // the cue: you there; two fingers; now. And then the palm, turned up: that was not all, surely
    'Bright Note': ba(.92, [[.10, 'whoosh'], [.22, 'hit']], () => [
      [.10, { hips: [-2, -4, 0], spine: [-4, 0, 0], chest: [-6, -8, 0], neck: O3, head: [-6, 10, 0], root: [-.01, .03, -.02], kL: [0, .06, .05], kR: O3, aR: [.64, .30, .71], fR: [.10, .94, .33], hR: [-.90, .10, -.40], fingR: [0, 0, 12] }],
      [.16, { hips: [2, 0, 0], chest: [0, -2, 0], root: [0, -.04, .06], kL: [0, .05, .16], aR: [.50, .30, .81], fR: [.10, .60, .79] }, 'l'], [.22, { hips: [6, 4, 0], spine: [2, 2, 0], chest: [6, 4, 0], head: [-6, -4, 0], root: [0, -.12, .14], kL: [0, 0, .26], kR: [0, .02, -.04], aR: [.30, .06, .95], fR: [.08, -.10, .99], hR: [-.70, .70, 0] }, 'l'], [.30, { chest: [7, 4, 0], root: [0, -.13, .14] }],
      [.44, { hips: [2, -4, 0], spine: [2, 0, 0], chest: [4, -8, -4], head: [2, 10, -10], root: [-.03, -.16, .08], aR: [.56, -.70, .44], fR: [.36, -.20, .91], hR: [.20, .60, -.77], fingR: [0, 0, -24] }], [.56, { hips: [-2, -4, 0], spine: [-2, 0, 0], chest: [-6, -8, 0], head: [-8, 10, -8], root: [-.02, 0, .07], aR: [.60, -.40, .69], fR: [.36, .50, .79] }], [.64, { chest: [0, -6, 0], root: [-.02, -.08, .06], aR: [.58, -.56, .59], fR: [.36, .20, .91] }], [.71, { chest: [-6, -8, 0], root: [-.01, 0, .06], aR: [.60, -.36, .71], fR: [.34, .56, .75] }],
      [.82, { hips: O3, spine: O3, chest: O3, head: [0, 2, 4], root: [0, -.02, .02], kL: [0, 0, .06], kR: O3, aR: [.50, -.70, .51], fR: [-.36, .20, .91], hR: [-.76, .56, 0], fingR: O3 }]]),
    // the cross of tape: the toe looks for it, there; he puts himself on it, and looks up into the lamp from under his hand to see who is working it tonight
    Spotlight: ba(1.16, [[.20, 'whoosh'], [.40, 'cast']], () => [
      [.10, { hips: [-4, -8, 0], spine: [0, 0, 0], chest: [4, -4, 0], neck: O3, head: [18, 4, 0], root: [-.02, -.04, -.04], kL: [-.06, .10, .26], kR: O3, ...LAP }], [.17, { hips: [-4, 0, 0], kL: [-.02, .01, .36], root: [-.02, -.07, -.04] }, 'o'], [.225, { kL: [.06, .07, .32], hips: [-4, 6, 0], root: [-.02, -.05, -.04] }], [.28, { kL: [.02, .01, .38], root: [-.02, -.07, -.03] }, 'o'],
      [.40, { hips: [-2, 4, 0], spine: [-4, 0, 0], chest: [-10, 0, 0], neck: [-4, 0, 0], head: [-14, 0, 0], root: [.02, .06, .22], kL: [.02, 0, .24], kR: [-.02, .02, .20], aR: [.80, -.30, .52], fR: [.70, .10, .70], hR: [-.20, .90, -.30], fingR: [0, 0, -14] }],
      [.56, { hips: [-6, 6, 4], spine: [-8, 0, 0], chest: [-14, 4, -4], neck: [-6, 0, 0], head: [-22, -8, 4], root: [.05, .02, .19], aR: [.76, .50, .42], fR: [-.70, .66, .26], hR: [-.50, -.10, -.86], fingR: [0, 0, 4] }], [.74, { hips: [-6, -4, -4], chest: [-16, -8, 4], head: [-24, 14, -4], root: [-.05, .01, .18] }], [.82, { root: [-.05, -.02, .17] }],
      [1.02, { hips: O3, spine: O3, chest: [-2, 0, 0], neck: O3, head: [-4, 0, 4], root: [0, -.03, .05], kL: [0, .02, .06], kR: [0, 0, .04], aR: [.50, -.64, .58], fR: [-.40, .30, .87], hR: [-.80, .50, 0], fingR: O3 }]]),
    // the row of lamps along the front of the stage, each brighter than its neighbour: three strokes, each from higher up than the last, and the third one is kicked out over them
    'Crescendo Wave': ba(1.04, [[.18, 'whoosh'], [.38, 'hit']], () => [
      [.07, { hips: [2, 2, 0], spine: [2, 0, 0], chest: [2, 0, 0], neck: O3, head: [10, 0, 0], root: [0, -.03, -.02], kL: O3, kR: O3, ...UP }], [.12, { chest: [4, 0, -2], root: [0, -.06, -.02], ...DN }],
      [.18, { hips: [-2, 0, 0], spine: [-2, 0, 0], chest: [-4, 0, 4], head: [0, 0, 4], root: [0, .02, -.04], ...HI }], [.235, { hips: [4, 0, 0], chest: [6, 0, -4], head: [10, 0, 0], root: [0, -.14, 0], ...LO }], [.28, { hips: [-2, -2, 0], chest: [-4, -4, 4], root: [0, -.04, -.08], ...HI }, 'l'],
      [.33, { hips: [-8, -6, 0], spine: [-8, 0, 0], chest: [-14, -8, 10], neck: [-4, 0, 0], head: [-10, 6, 0], root: [0, .06, -.14], kL: [0, 0, -.10], kR: [0, .16, .06], aR: [.70, .56, .44], fR: [.10, .97, .20], hR: [-.74, .30, -.50], fingR: [0, 0, -14] }],
      [.36, { hips: [-12, 2, 0], spine: [-4, 2, 0], chest: [-4, 0, 0], root: [0, -.04, -.15], kR: [0, .24, .34], aR: [.70, -.06, .71], fR: [-.44, .54, .72], hR: [-.72, .64, -.28] }, 'l'],
      [.39, { hips: [-14, 8, 0], spine: [0, 4, 0], chest: [0, 8, -4], neck: O3, head: [4, -8, 0], root: [0, -.14, -.16], kL: [0, 0, -.12], kR: [0, .34, .62], ...DN }, 'l'], [.46, { hips: [-16, 8, 0], chest: [-2, 8, -4], root: [0, -.12, -.16], kR: [0, .40, .64], ...LO }, 'o'],
      [.60, { hips: [6, 4, 0], spine: [2, 0, 0], chest: [6, 4, 14], head: [-8, 0, -8], root: [.02, -.30, .14], kL: [.02, 0, -.10], kR: [.03, 0, .36], aR: [.80, -.10, .59], fR: [.60, .30, .74], hR: [-.40, .80, -.44] }], [.72, { chest: [8, 0, 18], root: [.02, -.33, .15], head: [-10, 4, -10] }],
      [.90, { hips: O3, spine: O3, chest: [0, 0, 2], head: [0, 0, 4], root: [0, -.07, .04], kL: [0, .02, -.02], kR: [0, 0, .10], ...UP, fingR: O3 }]]),
  },
};
