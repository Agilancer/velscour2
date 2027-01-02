// The Ninja, first book: Way of the Blade. Every cut is a recorded one (Custom Kine: the two long rows, the heavy row of UAL 2, the cut in the air); how the whole man is turned is his own.
import { act, slash, ON, REC, O3, D, also, nods, turned } from './ninja_base.js';
const FLY = { ...REC, wl: 0, w: 0 };

export const blade = {
  // Tsubame gaeshi: he is through the foe already, and the blade comes back at the height of the ribs
  "Swallow's Flight": slash('k-row-two', [22.42, 22.72, 22.90], { w: .18, r: .09, turn: 18, after: .20, fade: .07, lean: [5, 0, 0], step: [0, -.04, .08] }),
  // out of a deep seat, from the floor to over his head, and the man goes up with it
  'Rising Moon': slash('k-row-two', [19.98, 20.475, 20.74], { w: .24, r: .11, laid: true, turn: -66, after: .22, depth: .8, deep: true, up: [[0, O3], [.20, [4, 0, 0], [0, -.02, 0], -66], [.35, [-2, 0, 0], [0, .02, .05], -66], [.60, [-6, 0, 0], [0, .05, .04], -66], [.84, [-4, 0, 0], [0, .02, 0], -60], [1.14, O3]] }),
  // both fists at the left hip and nothing moves; then the sword has been, and the arm stands far out to the right
  'Iaido': act('k-row-one', [[0, 19.12], [.20, 19.30], [.52, 19.44], [.58, 19.66], [.66, 19.79], [.80, 19.94], [1.12, 19.98]], [[.56, 'whoosh'], [.66, 'hit']], { fade: .10, tail: .34, one: [[.55, 1.16]], up: [[0, O3], [.20, [6, 0, 0], [0, -.06, -.04], 38], [.54, [7, 0, 0], [0, -.07, -.04], 38], [.66, [2, 0, 0], [0, -.04, .10], 38], [1.10, [2, 0, 0], [0, -.04, .09], 38], [1.44, O3]], f: nods([[0, 0], [.2, 8], [.54, 8], [.66, 0]]), hold: [[0, ON], [.20, { az: -128, el: -16, p: [-.10, -.38, .22], of: 1 }], [.54, { az: -130, el: -17, p: [-.10, -.38, .21], of: 1 }], [.63, FLY], [1.10, FLY], [1.44, ON]] }),
  // three passes, three different cuts
  'Crossing Blades': [
    slash('k-row-two', [22.95, 23.13, 23.34], { w: .13, r: .07, turn: -48, after: .10, fade: .06, tail: .26, lean: [6, 0, 0], step: [0, -.05, .05] }),
    slash('k-light-combo', [.44, .658, .80], { w: .13, r: .07, turn: 66, after: .10, fade: .06, tail: .26, lean: [6, 0, 0], step: [0, -.05, .05] }),
    slash('k-row-one', [7.05, 7.225, 7.40], { w: .13, r: .07, turn: -12, after: .10, fade: .06, tail: .26, lean: [6, 0, 0], step: [0, -.05, .05] }),
  ],
  // up (k-jump-take-off), the sword over his crown in both hands, and down with all that falls (k-jump-landing)
  "Heaven's Drop": act('k-jump-take-off', [[0, .02], [.14, .14], [.24, .26], [.44, .60], [.52, .76], [.52, 3.76, 'k-row-one', .76, .12], [.68, 3.965], [.78, 4.06], [1.14, 4.12]], [[.14, 'jump'], [.56, 'whoosh'], [.68, 'hit']], { tail: .34, full: true, loose: true, deep: true, depth: .7, on: .64, up: [[0, O3], [.12, [14, 0, 0], [0, -.16, 0]], [.24, [-6, 0, 0], [0, .05, 0], -30], [.50, [-10, 0, 0], [0, .12, 0], -30], [.66, [6, 0, 0], [0, -.03, .05], -30], [.77, [14, 0, 0], [0, -.15, .07], -30], [1.06, [8, 0, 0], [0, -.05, .04], -30], [1.48, O3]], hold: [[0, ON], [.16, { az: 10, el: 60, p: [.04, -.20, .36] }], [.38, { az: 4, el: 122, p: [.03, .32, .24] }], [.50, { az: 2, el: 116, p: [.03, .34, .26] }], [.60, REC], [1.12, REC], [1.48, ON]] }),
  // the blade goes round him in one slow circle without a corner, and the weight goes under it from foot to foot
  'Flowing Water': act('idle-sword', [[0, .1], [.50, .5], [1.0, 1.0], [1.20, 1.2]], [[.16, 'whoosh'], [.62, 'cast']], { tail: .34, up: [[0, O3], [.24, [2, 16, 0], [-.04, -.02, 0]], [.60, [0, -14, 0], [.04, -.02, 0]], [.94, [-3, 6, 0], [0, .01, 0]], [1.22, O3]], hold: [[0, ON], [.20, { az: -60, el: 4, p: [-.02, -.30, .40] }], [.42, { az: 6, el: -24, p: [.08, -.34, .42] }], [.62, { az: 64, el: 8, p: [.22, -.22, .38] }], [.84, { az: 40, el: 70, p: [.16, -.02, .38] }], [1.02, { az: 4, el: 84, p: [.02, -.06, .40] }], [1.20, { az: 0, el: 82, p: [.02, -.08, .40] }], [1.54, ON]] }),
  // round and round under falling petals, the blade far out (walk, UAL), the free hand against it
  'Falling Petals': act('walk', [[0, 0], [.60, 1.4]], [], { loop: true, home: undefined, most: undefined, steps: undefined, back: [9, 10], tail: 0, depth: .3, fade: .10, one: [[0, 99]], up: [[0, [4, -14, -5], [-.03, -.02, 0]], [.60, [4, -14, -5], [-.03, -.02, 0]]], hold: [[0, { az: 88, el: -12, p: [.46, -.12, .18], wl: 0, rec: 0 }], [.30, { az: 88, el: 14, p: [.46, -.02, .20] }], [.60, { az: 88, el: -12, p: [.46, -.12, .18] }]] }),
  // the heavy row of UAL 2, all four strokes of it, faster than it was ever recorded; the last one stays
  'Hundred-Cut Reckoning': act('cut-heavy', [[0, .16], [.16, .36], [.235, .472], [.33, .62], [.44, 1.62], [.56, 1.76], [.635, 1.833], [.76, 1.98], [.92, 2.42], [1.03, 2.617], [1.10, 2.67], [1.40, 2.70]], [[.14, 'whoosh'], [.235, 'hit'], [.54, 'whoosh'], [.635, 'hit'], [.94, 'whoosh'], [1.03, 'hit']], { tail: .36, depth: .12, one: [[.07, .70]], up: [[0, O3], [.15, O3, O3, 24], [.24, O3, [0, .03, 0], 24], [.36, O3, [0, .15, 0], 24], [.56, O3, [0, .16, 0], 90], [.74, O3, O3, 90], [.96, O3, O3, -6], [1.10, [6, 0, 0], [0, -.05, .04], -6], [1.40, [4, 0, 0], [0, -.04, .03], -6], [1.74, O3]], hold: [[0, ON], [.08, FLY], [.70, FLY], [.90, REC], [1.38, REC], [1.72, ON]] }),
};
