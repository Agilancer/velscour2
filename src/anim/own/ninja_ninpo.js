// The Ninja, fourth book: Dragon Ninpo; and his two signs. Here the nunchaku come out of the belt (flail), and here are the finger signs.
import { act, left, slash, LOOP, ON, REC, REAR, O3, also, folds, nods, turned } from './ninja_base.js'; import { cast } from './kit.js';
const FLY = { ...REC, wl: 0, w: 0 }, LOW = { az: 120, el: -34, p: [.38, -.36, .12], wl: 0 }, HIGH = { az: 40, el: 66, p: [.30, -.20, .24], wl: 0 };

export const ninpo = {
  // four strokes of the left arm: across, back, down, and out (the light row of Custom Kine in a mirror)
  'Nunchaku Flurry': left('~k-light-combo', [[0, .08], [.15, .24], [.27, .40], [.40, .62], [.52, .78], [.66, .90]], [[.10, 'whoosh'], [.18, 'hit'], [.34, 'whoosh'], [.42, 'hit']], { flail: true, strikes: 'L', cuts: false, tail: .30 }),
  'Art of the Fire Wheels': left('spell-in', [[0, .0], [.20, .30], [.38, .50], [.60, .44], [.80, .30]], cast(.36), { tail: .34, up: [[0, O3], [.18, [4, 14, 0], [0, -.04, 0]], [.38, [-6, -14, 0], [0, .03, 0]], [.80, [-4, -8, 0], [0, .01, 0]], [1.14, O3]], f: turned('L', [1, 0, 0], [[0, 0], [.38, -50], [.70, -50], [1.0, 0]]), rear: HIGH }),
  // he is a flash, and the knee comes out of it
  'Thunder Step': act('k-sprint-enter', [[0, .05], [.10, .20], [.20, .36], [.34, .56], [.46, .70]], [[.03, 'whoosh'], [.24, 'hit']], { cuts: false, strikes: 'L', fade: .05, tail: .28, loose: true, one: [[.03, .52]], up: [[0, O3], [.12, [14, 0, 0], [0, -.06, .06]], [.34, [8, 0, 0], [0, -.03, .04]], [.74, O3]], hold: [[0, ON], [.10, REAR], [.44, REAR], [.74, ON]] }),
  'Dragon Flail': act('walk-formal', [[0, 0], [.52, 1.4]], [], { ...LOOP, flail: true, depth: .3, fade: .10, one: [[0, 99]], f: turned('L', [0, 0, 1], [[0, 56], [.26, 72], [.52, 56]]), up: [[0, [-3, -16, -4], [-.03, 0, 0]], [.52, [-3, -16, -4], [-.03, 0, 0]]], hold: [[0, LOW], [.52, LOW]] }),
  // ring of thumb and finger before the mouth, and the fire goes through it
  'Art of the Inferno': left('~k-celebration', [[0, .10], [.20, .30], [.34, .46], [.62, .60], [.80, .70]], [[.22, 'whoosh'], [.38, 'throw']], { tail: .32, rear: LOW, f: also(folds('L', [[0, 0], [.20, 60], [.66, 60], [.9, 0]]), nods([[0, 0], [.20, -14], [.38, 10], [.66, 8], [1.0, 0]])), up: [[0, O3], [.20, [-10, 0, 0], [0, .03, -.05]], [.38, [12, 0, 0], [0, -.05, .08]], [.68, [10, 0, 0], [0, -.04, .07]], [1.10, O3]] }),
  // one finger, slowly, through nothing
  'Art of the Piercing Void': left('punch-cross', [[0, .02], [.24, .08], [.34, .20], [.42, .24], [.74, .26]], [[.26, 'whoosh'], [.36, 'throw']], { tail: .34, up: [[0, O3], [.24, [0, 16, 0], [0, 0, -.05]], [.36, [5, -26, 0], [0, -.01, .08]], [.74, [4, -24, 0], [0, -.01, .07]], [1.08, O3]] }),
  // the leg goes out in the air and stays out until it has landed (take-off in a mirror, double jump)
  'Lightning Kick': act('~k-jump-take-off', [[0, .02], [.12, .14], [.22, .26], [.48, .60], [.60, .80], [.60, .03, '~k-jump-landing', .80, .10], [.70, .14], [.86, .30], [1.06, .66]], [[.12, 'jump'], [.46, 'whoosh'], [.62, 'hit']], { strikes: 'L', cuts: false, tail: .28, full: true, loose: true, deep: true, depth: .6, on: .66, one: [[.05, 1.10]], feet: [[0, O3, O3], [.24, O3, O3], [.44, [0, .52, .86], O3], [.56, [0, .46, .90], O3], [.63, [0, .06, .40], O3], [.70, O3, O3]], up: [[0, O3], [.10, [10, 0, 0], [0, -.16, 0]], [.24, [-10, 0, 0], [0, .06, 0]], [.50, [-20, 0, 0], [0, .16, 0]], [.66, [0, 0, 0], [0, .03, 0]], [.78, [10, 0, 0], [0, -.10, 0]], [1.06, O3]], hold: [[0, ON], [.16, REAR], [1.04, REAR], [1.32, ON]] }),
  // three signs, one after the other, without haste
  'Ninpo Trance': act('k-1-handed-spell-casting', [[0, .20], [.30, .60], [.60, 1.0], [.90, 1.4], [1.10, 1.7]], [[.26, 'whoosh'], [.62, 'cast']], { tail: .36, one: [[.06, 1.20]], up: [[0, O3], [.30, [4, -8, 0], [0, -.03, 0]], [.62, [-4, 8, 0], [0, .01, 0]], [.86, [3, -6, 0], [0, -.03, 0]], [1.10, [-2, 4, 0]], [1.46, O3]], f: nods([[0, 0], [.3, 12], [.62, 4], [1.2, 0]]), hold: [[0, ON], [.20, HIGH], [.62, { ...HIGH, el: 80, p: [.28, -.08, .28] }], [.86, { ...HIGH, el: 64, p: [.32, -.18, .24] }], [1.06, HIGH], [1.44, ON]] }),
  // the whole first row at once: three cuts, and the last goes up like something that flies away
  'True Dragon Technique': act('k-row-air', [[0, 5.66], [.17, 5.88], [.25, 5.965], [.36, 6.10], [.50, 6.27], [.59, 6.353], [.70, 6.48], [.70, 13.13, 'k-row-air', 6.48, .12], [.84, 13.225], [.93, 13.313], [1.03, 13.38], [1.30, 13.40]], [[.15, 'whoosh'], [.25, 'hit'], [.50, 'whoosh'], [.59, 'hit'], [.84, 'whoosh'], [.93, 'hit']], { tail: .36, air: 0, one: [[.07, 1.34]], up: [[0, O3], [.16, O3, O3, -54], [.32, O3, O3, -54], [.53, O3, O3, 54], [.70, O3, O3, 54], [.86, O3, O3, 18], [1.06, O3, O3, 18], [1.30, O3, O3, 14], [1.64, O3]], hold: [[0, ON], [.08, FLY], [1.28, FLY], [1.64, ON]] }),
};

export const signs = {
  // Zanshin: he has cut before anybody saw it, and only then the blade comes down (the last stroke of the second row)
  signature: slash('cut-b', [.02, .242, .42], { w: .26, r: .08, laid: true, turn: -30, after: .34, tail: .36, lean: [4, 0, 0], step: [0, -.05, .05], ev: [[.24, 'whoosh'], [.34, 'hit']] }),
  // Moonless Night: the blade before his face, a sign over it, and then one cut all the way round
  great: act('k-row-air', [[0, 3.20], [.40, 3.36], [.62, 3.44], [.70, 3.56], [.745, 3.595], [.86, 3.74], [1.20, 3.80]], [[.60, 'whoosh'], [.745, 'hit'], [.75, 'cast']], { tail: .40, one: [[.62, 1.24]], up: [[0, O3], [.30, [-3, 0, 0], [0, .02, 0], 40], [.60, [3, 0, 0], [0, -.05, 0], 84], [.90, O3, [0, -.03, .05], 84], [1.18, O3, [0, -.02, .03], 70], [1.60, O3]], hold: [[0, ON], [.26, { az: -50, el: 84, p: [.0, .02, .34], of: 1 }], [.52, { az: -50, el: 84, p: [.0, .03, .34], of: 1 }], [.67, FLY], [1.18, FLY], [1.58, ON]] }),
};
