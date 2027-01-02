// The Ninja, third book: Tools of War. All of it leaves his left hand, each thing the way such a thing is thrown; the sword waits low behind him.
import { act, left, ON, REAR, SIDE, SIDLE, LIFT, PASS, O3, also, folds, nods, turned } from './ninja_base.js'; import { cast } from './kit.js';
const thrown = (t, w = .08) => [[+(t - w).toFixed(3), 'whoosh'], [t, 'throw']], LOW = { ...REAR, az: 138 }, SHOULDER = { az: 168, el: 34, p: [.30, -.10, .22], wl: 0 };

export const tools = {
  // from the breast, from the hip, and backhanded: three flicks that take turns
  'Shuriken': [
    left('punch-jab', [[0, .04], [.12, .10], [.20, .20], [.30, .28], [.42, .40]], thrown(.20), { fade: .06, tail: .36, up: [[0, O3], [.10, [0, 12, 0]], [.22, [4, -14, 0], [0, 0, .04]], [.40, [3, -10, 0], [0, 0, .03]], [.66, O3]], rear: SIDE, pass: SIDLE }),
    left('~k-light-a', [[0, .02], [.13, .12], [.21, .20], [.30, .27], [.44, .32]], thrown(.21), { fade: .06, tail: .26, rear: SIDE, pass: SIDLE }),
    left('~k-light-combo', [[0, .44], [.13, .55], [.22, .645], [.32, .74], [.46, .80]], thrown(.22), { fade: .06, tail: .26, up: [[0, O3], [.12, [0, 0, 0], O3, -20], [.24, [3, 0, 0], [0, 0, .04], -40], [.42, [3, 0, 0], [0, 0, .03], -40], [.70, O3]], rear: SIDE, pass: SIDLE }),
  ],
  // strewn in a half circle before his feet (scattering seeds, Custom Kine, in a mirror)
  'Caltrops': left('~k-scattering-seeds', [[0, .10], [.20, .40], [.34, .62], [.48, .88], [.68, 1.15]], [[.24, 'whoosh'], [.36, 'cast']], { tail: .30, up: [[0, O3], [.18, [8, 20, 0], [0, -.05, 0]], [.38, [10, -12, 0], [0, -.06, .04]], [.66, [4, -20, 0], [0, -.02, .02]], [.96, O3]] }),
  // three between the fingers, over the shoulder and down (the overhand stroke of the row in the air, Custom Kine, in a mirror)
  'Kunai Burst': left('~k-row-air', [[0, 3.88], [.18, 4.05], [.28, 4.15], [.38, 4.24], [.54, 4.30]], thrown(.28), { tail: .30, rear: SHOULDER }),
  // as wide as a shield: the whole man turns with it, and lets it go off the hip (Sword attack standing, Custom Kine, in a mirror)
  'Windmill Shuriken': left('~k-sword-attack-standing', [[0, .10], [.22, .34], [.34, .50], [.46, .62], [.72, .84]], thrown(.35, .12), { tail: .34, up: [[0, O3], [.20, [4, 30, 0], [0, -.05, -.05]], [.36, [6, -24, 0], [0, -.03, .10]], [.60, [5, -30, 0], [0, -.03, .08]], [1.06, O3]], rear: SIDE, pass: SIDLE }),
  // over backwards, and the caltrops fall out of the sleeve while he is upside down (k-backflip)
  'Backflip Scatter': act('k-backflip', [[0, .06], [.12, .18], [.24, .35], [.40, .62], [.54, .80], [.66, .98], [.86, 1.30], [1.04, 1.70]], [[.14, 'jump'], [.30, 'whoosh'], [.40, 'throw'], [.64, 'land']], { cuts: false, full: true, loose: true, deep: true, depth: .55, bow: 179, wring: 179, away: true, chin: 200, tail: .28, on: .64, one: [[.05, 9]], hold: [[0, ON], [.05, LIFT], [.28, { ...SIDE, w: .9, az: 88, el: 0 }], [.90, { ...SIDE, az: 88 }], [1.12, SIDLE], [1.30, ON]] }),
  // one tag after the other pressed on the air before him (Shield_Bash, UAL, with no shield)
  'Blast Tags': left('shield-bash', [[0, .02], [.18, .16], [.32, .30], [.50, .42], [.70, .58]], [[.20, 'whoosh'], [.34, 'cast']], { tail: .30, rear: LOW, up: [[0, O3], [.16, [2, 10, 0]], [.34, [8, -14, 0], [0, -.04, .06]], [.56, [6, -10, 0], [0, -.03, .05]], [1.0, O3]] }),
  // both arms up out of a low seat, and the sky is full of it (calling, UAL, in a mirror)
  'Storm of Steel': left('~call', [[0, .02], [.16, .24], [.30, .44], [.56, .80], [.78, 1.20]], [[.16, 'whoosh'], [.32, 'cast']], { tail: .32, up: [[0, O3], [.14, [12, 12, 0], [0, -.10, 0]], [.32, [-16, -8, 0], [0, .04, 0]], [.60, [-14, -6, 0], [0, .03, 0]], [1.08, O3]], rear: LOW }),
  // a pipe at his lips: the left fist before the mouth, and the breast gives a jerk (drinking, UAL, in a mirror)
  'Poison Darts': left('~drink', [[0, .10], [.18, .36], [.28, .44], [.40, .46], [.56, .60]], thrown(.30), { tail: .30, rear: LOW, f: also(folds('L', [[.04, 0], [.18, 96], [.34, 104], [.50, 96], [.72, 0]]), turned('L', [0, 1, 0], [[.04, 0], [.18, -26], [.50, -26], [.72, 0]]), nods([[0, 0], [.20, -8], [.30, 8], [.5, 4], [.8, 0]])), up: [[0, O3], [.20, [-6, 0, 0], [0, .01, -.03]], [.30, [10, 20, 0], [0, -.03, .06]], [.56, [8, 24, 0], [0, -.03, .06]], [.86, O3]] }),
  // it is swung once round his head before it goes round him
  'Demon Wind Shuriken': left('~water', [[0, .30], [.24, .80], [.44, 1.20], [.62, 1.60], [.84, 2.00]], [[.24, 'whoosh'], [.46, 'cast']], { tail: .34, f: turned('L', [1, 0, 0], [[0, 0], [.22, -60], [.48, -80], [.84, 0]]), up: [[0, O3], [.22, [2, 24, 0], [0, -.03, 0]], [.48, [0, -24, 0], [0, .01, .03]], [.84, [0, -10, 0]], [1.18, O3]] }),
};
