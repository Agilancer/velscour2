// The Ninja: what everybody can do besides striking: guard, struck, down, up again, leap and dash, and all he does at peace. The blows: ninja_blows.js.
import { act, wince, ends, left, slash, LOOP, ON, REC, REAR, O3, also, folds, nods, turned, swings } from './ninja_base.js'; import { cast } from './kit.js';

export const rest = {
  // the fourth cut of the first row (Custom Kine), from the left shoulder round to the right hip, the whole man behind it
  slam: slash('k-row-two', [17.30, 17.66, 17.80], { w: .30, r: .10, turn: -18, after: .18, two: true, lean: [8, 0, 0], step: [0, -.06, .06] }),
  hurt: wince('hit-head', [0, .12, .43], [-44, 10, 4], [0, -.02, -.07]), hurt2: wince('~hit-chest', [0, .10, .33], [-30, -16, -6], [0, -.04, -.05]), hurt3: wince('k-hit-in-the-air-from-the-left', [.0, .03, .45], [-10, -14, -6], [.05, -.02, -.06], { air: 0 }), hurt4: wince('~hit-head', [.43, .16, .43], [-8, 18, 10], [-.06, -.02, -.05]),
  hurtB: wince('hit-chest', [.33, .18, .33], [18, -8, 0], [0, -.02, .12]), hurtL: wince('~hit-head', [0, .11, .40], [3, -16, 20], [-.11, -.03, 0]), hurtR: wince('hit-head', [0, .11, .40], [3, 16, -20], [.11, -.03, 0]),
  // Sword_Block (UAL) in a mirror: the blade rises before the brow with the point to his left and down, and what comes slides off it
  guard: act('~block', [[0, .04], [.11, .20], [.34, .50], [.50, .90]], [], { fade: .07, tail: .26, up: [[0, O3], [.11, [-3, 6, 0], [0, 0, -.06]], [.36, [-2, 4, 0], [0, 0, -.04]], [.70, O3]], hold: [[0, ON], [.11, { az: -62, el: -14, p: [.10, .22, .40], eR: .6, eL: .2 }], [.34, { az: -66, el: -18, p: [.10, .21, .38] }], [.74, ON]] }),
  // Shield_Dodge: the body goes back out of it, the sword upright beside his left cheek
  guard2: act('~shield-break', [[0, .04], [.12, .14], [.32, .30], [.46, .56]], [], { fade: .07, tail: .28, up: [[0, O3], [.12, [-5, 8, 4], [0, 0, -.08]], [.34, [-3, 6, 3], [0, 0, -.05]], [.64, O3]], hold: [[0, ON], [.12, { az: -24, el: 84, p: [-.06, -.10, .36] }], [.34, { az: -30, el: 80, p: [-.06, -.11, .35] }], [.72, ON]] }),
  // k-knocked-down (Custom Kine): off his feet and flat on his back
  die: ends('k-knocked-down', [[0, .02], [.16, .12], [.34, .24], [.56, .42], [.80, .62], [1.3, .84], [2.4, .86]], .56),
  // Death01 (UAL) in a mirror: the knees go, and he lays himself down over them
  die2: ends('~k-death', [[0, .30], [.34, .62], [.62, .86], [.80, .98], [1.00, 1.12], [1.3, 1.4], [2.7, 2.30]], .94),
  // three strides so low and quick that the scarf is all one sees
  dash: act('k-shield-sprint', [[0, .10], [.14, .24], [.28, .38], [.40, .50]], [[.02, 'whoosh']], { fade: .07, tail: .24, flat: true, loose: true, one: [[.03, .50]], hold: [[0, ON], [.10, REAR], [.40, REAR], [.62, ON]] }),
  leap: act('jump-start', [[0, .72], [.10, .86], [.18, .98], [.34, 1.16], [.50, 1.30], [.50, .04, 'jump-land', 1.30, .10], [.60, .14], [.74, .32], [.98, .80]], [[.18, 'jump'], [.50, 'whoosh']], { tail: .20, full: true, loose: true, deep: true, depth: .55, on: .60, up: [[0, O3], [.10, [10, 0, 0], [0, -.18, 0]], [.19, [-4, 0, 0], [0, .04, 0]], [.46, O3, [0, .12, 0]], [.60, [2, 0, 0], [0, .02, 0]], [.70, [8, 0, 0], [0, -.04, 0]], [.98, O3]], one: [[.06, 1.02]], hold: [[0, ON], [.16, REAR], [.86, REAR], [1.16, ON]] }),
  // two fingers before his lips, and a word nobody hears (Spell_Simple, UAL)
  cast: left('spell-in', [[0, .02], [.18, .24], [.30, .40], [.50, .44], [.60, .36]], cast(.24), { up: [[0, O3], [.16, [2, -6, 0]], [.28, [-2, 10, 0], [0, .01, .04]], [.50, [-2, 8, 0], [0, .01, .03]], [.90, O3]] }),
  push: left('~shove', [[0, .30], [.14, .50], [.26, .70], [.44, .96]], cast(.26), { fade: .12 }),
  // the fighting stance (ACCAD) and two fingers held up before the breast
  channel: act('k-idle-fighting-stance', [[0, .4], [1.0, 1.4], [2.0, .4]], [[.1, 'cast']], { ...LOOP, one: [[0, 99]], hold: [[0, { ...REAR }], [2, { ...REAR }]], f: folds('L', [[0, 30], [1, 36], [2, 30]]) }),
  raise: act('idle-torch', [[0, .10], [.22, .40], [.40, .70], [.66, 1.05]], cast(.30), { one: [[.04, .78]], tail: .30, up: [[0, O3], [.14, [5, -4, 0], [0, -.03, 0]], [.32, [-6, 6, 3], [-.03, .02, .02]], [.66, [-4, 4, 2], [-.02, .01, .01]], [.96, O3]], hold: [[0, ON], [.14, { az: 20, el: 60, p: [.24, -.10, .36], wl: 0 }], [.32, { az: 10, el: 84, p: [.24, .34, .22] }], [.64, { az: 8, el: 86, p: [.24, .35, .21] }], [.94, ON]] }),
  // OverhandThrow (UAL) in a mirror
  throw: left('~throw', [[0, .10], [.18, .27], [.26, .36], [.34, .42], [.52, .56]], [[.16, 'whoosh'], [.28, 'throw']], { depth: .2, tail: .34, rear: { az: 112, el: -30, p: [.42, -.34, .16], wl: 0 } }),
  roar: act('k-idle-with-a-sword', [[0, .1], [.30, .40], [.70, .80], [.95, 1.0]], [[.24, 'roar'], [.30, 'cast']], { tail: .30, up: [[0, O3], [.20, [6, 0, 0], [0, -.03, 0]], [.34, [-10, 0, 0], [0, .03, .02]], [.62, [-5, 7, 0], [.02, .01, .01]], [.90, [-10, -4, 0], [-.02, .03, .01]], [1.2, O3]], f: nods([[0, 0], [.20, 8], [.34, -10], [.9, -6], [1.2, 0]]), hold: [[0, ON], [.20, { az: -30, el: 60, p: [.0, -.24, .34] }], [.34, { az: 64, el: 10, p: [.40, -.10, .34], wl: 0 }], [.62, { az: 80, el: 24, p: [.45, -.02, .28], wl: 0 }], [.90, { az: 62, el: 4, p: [.40, -.14, .34], wl: 0 }], [1.22, ON]], one: [[.20, 1.04]] }),
  // a walk under a turning body, the blade level and far out
  whirl: act('walk-formal', [[0, 0], [.52, 1.4]], [], { ...LOOP, depth: .3, fade: .10, one: [[0, 99]], up: [[0, [-2, 18, 4], [.03, 0, 0]], [.52, [-2, 18, 4], [.03, 0, 0]]], hold: [[0, { az: 78, el: -2, p: [.44, -.16, .26], wl: 0, calm: 0 }], [.26, { az: 78, el: 3, p: [.44, -.14, .26] }], [.52, { az: 78, el: -2, p: [.44, -.16, .26] }]] }),
  drink: left('~drink', [[0, .06], [.26, .38], [.50, .44], [.50, .95, '~drink', .44, .06], [.80, 1.28]], [[.28, 'cast']], { tail: .24, flask: { L: [.07, .88], slide: .02 }, f: also(folds('L', [[.05, 0], [.26, 94], [.46, 104], [.72, 0]]), nods([[.16, 0], [.30, -10], [.46, -20], [.66, 0]]), turned('L', [0, 1, 0], [[.08, 0], [.26, -26], [.48, -26], [.70, 0]])) }),
  // kneel (UAL 2) in a mirror: the blade across before his knee, and he looks at the floor
  pray: act('~kneel', [[0, .10], [.70, .86], [1.9, 2.05], [1.9, 4.60, '~kneel', 2.05, .34], [2.45, 4.95]], [], { deep: true, loose: true, depth: 1, fade: .3, full: true, tail: .32, one: [[.10, 2.50]], f: nods([[0, 0], [.7, 14], [1.9, 14], [2.4, 0]]), hold: [[0, ON], [.40, { az: 60, el: -8, p: [.36, -.28, .24], wl: 0 }], [.80, { az: 30, el: -16, p: [.34, -.30, .30] }], [1.9, { az: 30, el: -16, p: [.34, -.30, .30] }], [2.4, { az: 30, el: 14, p: [.30, -.30, .30] }], [2.77, ON]] }),
  // from the floor to his feet (k-get-up-from-the-ground)
  wake: act('k-get-up-from-the-ground', [[0, .10], [1.30, 1.50]], [], { loose: true, deep: true, tail: .30, fade: 0, full: true, one: [[0, 1.34]], hold: [[0, { ...ON, az: 84, el: 0, p: [.36, -.30, .18], wl: 0, dig: 0 }], [.50, { az: 80, el: 0, p: [.34, -.30, .25] }], [.90, { az: 56, el: 6, p: [.34, -.28, .26], dig: -.05 }], [1.25, { az: 30, el: 20, p: [.24, -.32, .32] }], [1.58, ON]] }),
  // k-sword-exit, k-sword-enter (Custom Kine): his own sword hung there too, over the right shoulder
  stow: act('k-sword-exit', [[0, .04], [.20, .30], [.38, .52], [.54, .72], [.80, 1.10], [.92, 1.20]], [], { tail: .16, turns: .30, stows: { R: [.38, .52] }, one: [[.06, 9]], fade: .12, home: undefined, most: undefined, hold: [[0, ON], [.14, { ...REC, wl: 0, w: 0 }], [1.1, { w: 0 }]] }),
  fetch: act('k-sword-enter', [[0, .30], [.14, .50], [.24, .66], [.38, .88], [.58, 1.14]], [[.20, 'whoosh']], { tail: .16, turns: .12, fetches: { R: [.16, .28] }, one: [[0, .56]], fade: .08, out: .15, home: undefined, most: undefined, hold: [[0, { w: 0, wl: 0 }], [.30, { ...REC, w: 0, wl: 0 }], [.46, { ...REC, w: 1, wl: 0 }], [.72, ON]] }),
};
