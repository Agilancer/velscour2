import { act, hit, cast } from './kit.js';

// the bruiser: chest first, arms hanging wide, two axes trailing the fists; he winds up from the hip and falls into the blow with everything he has
export default {
  stance: { aR: [.44, -.81, .38], fR: [.27, -.83, .49], hR: [.23, -.97, -.1], aL: [.39, -.83, .39], fL: [.21, -.84, .49], hL: [.21, -.97, -.09] }, runPose: { aR: [.63, -.72, .29], fR: [.35, -.78, .51], hR: [.28, -.94, .19], aL: [.65, -.73, .21], fL: [-.11, -.73, .68], hL: [.22, -.96, .19] },
  gait: { leap: 1.1, carry: { turn: [0, 0] }, twist: 1.3, lean: 9, runLean: 22 }, moves: { idle: ['beast/breathing-idle', 'beast/idle2'], walk: { f: 'beast/walking', b: 'axe/unarmed-walk-back', l: 'axe/walk-left', r: 'axe/walk-right' }, run: { f: 'beast/run', b: 'axe/unarmed-run-back', l: 'plain/left-strafe', r: 'plain/right-strafe' }, over: undefined, keep: { arms: [.7, .35, .3], fores: [.8, .45, .4], hands: [1, .9, .9] }, add: { chest: [2, 0, 0], head: [-6, 0, 0] }, rest: 1 },
  clips: {
    swing1: act('axe/melee-combo-attack2', [[0, .46], [.24, .84], [.35, 1.02], [.42, 1.12], [.54, 1.20], [.60, .1, 'beast/breathing-idle', 1.24, .24], [.88, .5]], hit(.35, .13)),
    swing2: act('axe/melee-combo-attack1', [[0, .95], [.24, 1.55], [.37, 1.92], [.44, 2.04], [.58, 2.14], [.66, .3, 'beast/idle2', 2.18, .22], [.90, .6]], hit(.37, .13), { flat: true }),
    swing3: act('beast/jump-attack', [[0, .90], [.26, 1.34], [.40, 1.57], [.48, 1.68], [.70, 1.95], [.95, 2.7]], hit(.40, .14), { flat: true, full: true, keys: [[.14, { aR: [.48, .85, .2], fR: [.32, .89, .32], hR: [.2, .77, -.61], aL: [.45, .85, .27], fL: [.28, .89, .37], hL: [.3, .75, -.58] }], [.28, { aR: [.4, .68, -.61], fR: [-.22, .97, -.07], hR: [.03, .38, -.93], aL: [.32, .89, -.33], fL: [.16, .96, -.23], hL: [.17, .37, -.91] }], [.40, { head: [-14, 0, 0], aR: [.14, .14, .98], fR: [.02, .3, .96], hR: [-.01, .68, .73], aL: [.01, .23, .97], fL: [-.1, .38, .92], hL: [-.09, .68, .73] }, 'i'], [.48, { head: [-16, 0, 0], aR: [.54, .23, .81], fR: [-.51, .75, -.42], hR: [-.07, .98, .21], aL: [.57, .29, .77], fL: [-.46, .62, -.63], hL: [.03, .98, .21] }], [.62, { head: [-16, 0, 0], aR: [.56, -.33, .76], fR: [-.28, .88, -.38], hR: [-.01, 1, .06], aL: [.63, .12, .77], fL: [-.52, .44, -.73], hL: [-.03, 1, .06] }], [.80, { head: [-14, 0, 0], aR: [-.28, -.27, .92], fR: [.88, .07, -.47], hR: [.19, .94, .28], aL: [-.14, .01, .99], fL: [.69, -.2, -.69], hL: [.09, .96, .27] }], [.95, { head: [-6, 0, 0], aR: [.74, -.56, .37], fR: [-.2, -.13, .97], hR: [-.05, .37, .93], aL: [.25, -.96, .15], fL: [.72, -.67, .19], hL: [.61, .19, .77] }]] }),
    cast: act('axe/taunt-chest-thump', [[0, .34], [.13, .78], [.20, .98], [.28, 1.20], [.36, 2.1, 'beast/roaring', 1.35, .12], [.60, 3.1], [.80, 4.9]], cast(.36, .12)),
    throw: act('magic/2h-attack1', [[0, .52], [.17, .84], [.28, 1.10], [.36, 1.26], [.54, 1.60], [.74, 2.0]], cast(.28, .12, 'throw')),
    guard: act('axe/block-idle', [[0, .0], [.14, .30], [.50, 1.75]], [], { fade: .08, out: .18 }),
    hurt: act('axe/react-large-gut', [[0, .06], [.14, .28], [.32, .60], [.58, 1.3]], [], { fade: .07 }), hurt2: act('magic/react-large-from-front', [[0, .06], [.14, .32], [.56, 1.15]], [], { fade: .07 }),
    die: act('beast/dying', [[0, .5], [.55, 1.45], [1.05, 2.05], [1.35, 2.42], [1.55, 2.60], [2.1, 3.4]], [[1.46, 'fall']], { hold: true, full: true, fade: .12 }),
  },
};
