// The Rogue: her six blows and the heavy one. What else everybody can do: rogue_rest.js; who she is and how she fights: rogue.js; how blade, guard and act are meant: rogue_base.js.
import { hit } from './kit.js'; import { act, pelvis, knee, guards, also, lend, turned, LOW, AT, O3 } from './rogue_base.js';

export const clips = {
  // Punch_Cross (UAL): the fist goes out straight from the hip behind it. R: a fist has no point, a dagger has: level, at his breast. up: the hips a hand's breadth further into it, a dagger reaches no further than that
  swing1: act('punch-cross', [[0, .04], [.10, .14], [.18, .25], [.29, .31]], hit(.185), { fade: .06, R: [[0, LOW], [.16, [0, .05, 1]], [.42, [0, .05, 1]]], up: [[0, O3], [.18, [4, 8, 0], [0, -.02, .10]], [.31, [2, 4, 0], [0, 0, .07]], [.56, O3]], f: also(guards('L', .02, .12), turned('R', [1, 0, 0], [[.06, 0], [.17, 13], [.38, 13], [.56, 0]])) }),
  // Melee_Hook (UAL) in a mirror: wound up behind her, round and in with a long step. L: turned back in the fist the blade stands out ahead of the knuckles as the forearm comes across
  swing2: act('~hook', [[0, 0.099], [.16, .17], [.25, .28], [.36, .38]], hit(.24), { fade: .10, up: [[0, O3], [.13, O3, [-.09, 0, -.05]], [.24, O3, O3]], L: [[0, 'lie'], [.12, [0, 80]], [.23, [-.55, -.45, .7]], [.32, [-.55, -.45, .7]], [.44, 'lie']], R: [[0, LOW]], f: guards('R', .0, .10) }),
  // Sword_Regular_A (UAL), the first half of it: out of the knees and up. It stops in him: the recorded sword went on over the head
  swing3: act('cut-a', [[0, .06], [.11, .185], [.19, .222], [.29, .232], [.38, .225]], hit(.17), { fade: .10, R: [[0, LOW], [.10, [.1, .1, 1]], [.20, [-.05, .62, .78]], [.42, [-.05, .55, .8]]], up: [[0, O3], [.10, [0, 0, 0], [0, 0, -.04]], [.21, [-2, 10, 0], [0, .03, .12]], [.40, [0, 6, 0], [0, .02, .08]], [.68, O3]], f: guards('L', .05) }),
  // OverhandThrow (UAL) in a mirror: nothing leaves the hand. L: the point ahead over the head, then down into him
  swing4: act('~throw', [[0, .26], [.16, .34], [.27, .45], [.40, .52]], hit(.205), { fade: .14, L: [[0, 'lie'], [.13, [-.2, .2, .9]], [.20, [-.3, -.65, .7]], [.28, [-.2, -.7, .7]], [.44, [0, -.8, .5]]], R: [[0, null], [.10, LOW]], f: guards('R', .10) }),
  // light-c (Custom Kine): the back wound up, the left edge across his belly, the right one from low left to high right in the same turn
  swing5: act('k-light-c', [[0, .28], [.13, .40], [.21, .47], [.29, .50], [.38, .51]], hit(.20), { slow: [.13, .10], span: [.16, .05], fade: .18, feet: [[0, O3, O3], [.12, O3, [0, 0, -.08]], [.30, O3, [0, 0, -.08]], [.6, O3, O3]], R: [[0, null], [.13, [0, 60]], [.24, [.2, .05, 1]], [.34, [.6, .3, .7]]], L: [[0, 'lie'], [.14, [0, 80]], [.24, 'lie']] }),
  // light-b (Custom Kine): the hips fly open and the edge comes from her left hip out over his belly
  swing6: act('k-light-b', [[0, .14], [.13, .18], [.20, .225], [.29, .29]], hit(.205), { fade: .18, slow: [.13, .06], R: [[0, null], [.20, [.2, 0, 1]], [.32, [.6, 0, .8]]], f: also(guards('high', .02, .12, .7), turned('L', [0, 0, 1], [[.08, 0], [.18, -20], [.44, -20], [.6, 0]]), turned('R', [0, 0, 1], [[.17, 0], [.27, 26], [.6, 26]])), up: [[0, O3], [.20, [2, 12, 0], [0, -.01, .10]], [.34, [0, 8, 0], [0, 0, .06]], [.6, O3]] }),
  // the end of a row of blows (Custom Kine): she leaps, the blade goes over her head and comes down with her, the other one behind her in the same line
  slam: act('k-row-one', [[0, 17.16], [.22, 17.40], [.42, 17.62], [.50, 17.71], [.57, 17.76]], hit(.375, .08), { f: guards('L', .54, .30),  fade: .12, tail: .42, air: .8, R: [[0, LOW], [.26, null], [.42, [0, -.5, .9]], [.64, [0, -.6, .8]]] }),
};
