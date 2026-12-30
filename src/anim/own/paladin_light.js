// The Paladin: his book of the Light: Holy Bolt, Blessed Hammer, Consecration, Fist of the Heavens, Judgment Beam, Sanctuary, Purifying Nova, Heaven's Fury, Apocalypse of Light, and his two signs. What they are made with: paladin_base.js.
import { O3, cast } from './kit.js'; import { R, act, told, G, UP, BK, REC } from './paladin_base.js';

const LOW = G([.40, -.86, -.30], [.24, -.62, .74], UP, 74), HIGH = G([.62, .62, .20], [.14, .94, .30], BK, 60);

export const light = {
  // a splinter of a church window: bowled underarm from behind the hip, and flicked backhanded over the rim of the shield
  'Holy Bolt': [
    told(.76, 'punch-cross', [[0, .02], [.10, .08], [.25, .26], [.40, .36], [.76, .92]], [[.12, 'whoosh'], [.25, 'throw']], [[.11, G([.34, -.80, -.50], [.18, -.92, -.34], [.2, .1, -1], 66)], [.19, G([.28, -.90, .30], [.08, -.92, .38], [0, -.3, -1], 44)], [.255, G([.22, -.42, .88], [.02, -.10, .99], UP, 46)], [.38, G([.20, .00, .98], [-.04, .36, .93], UP, 46)]], { shield: [[.11, { look: 16 }], [.26, { look: 54 }], [.42, { look: 58 }]] }),
    act('k-light-d', [[0, .04], [.11, .10], [.25, .26], [.32, .34], [.46, .50]], [[.12, 'whoosh'], [.25, 'throw']], { tail: .30, depth: .3 }),
  ],
  // the shield laid flat before him is the anvil: a heavy blow on it, and a light one
  'Blessed Hammer': told(1.0, 'k-row-d', [[0, 1.90], [.18, 2.06], [.33, 2.22], [.44, 2.30], [.60, 2.40], [1.0, 2.64]], cast(.33, .10), [[.19, HIGH], [.33, G([.30, -.50, .80], [-.30, -.50, .81], UP, 66)], [.45, G([.36, -.10, .93], [-.10, .60, .80], BK, 80)], [.58, G([.30, -.50, .80], [-.30, -.50, .81], UP, 66)], [.70, G([.34, -.40, .85], [-.20, -.10, .97], UP, 70)]], { shield: [[.17, { look: 10, out: .3, up: .1, pitch: -60 }], [.33, { look: 4, out: .34, up: .06, pitch: -72 }], [.38, { look: 4, out: .3, up: -.04, pitch: -66 }], [.58, { look: 4, out: .34, up: .06, pitch: -72 }], [.70, { look: 8, out: .2, up: .04, pitch: -40 }]] }),
  // point down before his face, and into the floor with the whole back; then he leans on the guard and the floor remembers
  'Consecration': told(1.30, 'harvest', [[0, .02], [.22, .06], [.42, .34], [.90, .42], [1.30, .10]], cast(.42, .14), [[.20, { ...R([.62, .30, .72], [-.46, .30, .84], [0, -1, .12]), bow: [-10, 0, 0], sway: [0, .03, -.02] }], [.41, { ...R([.62, -.62, .48], [-.44, -.55, .71], [0, -1, .10]), bow: [12, 0, 0], sway: [0, -.05, .05] }], [.90, { ...R([.60, -.64, .48], [-.44, -.56, .70], [0, -1, .08]), bow: [16, 4, 0], eye: [14, 0, 0], sway: [0, -.06, .06] }]], { stones: [[.42, .92]], shield: [[.20, { look: 40 }], [.42, { look: 50 }], [.90, { look: 46 }]] }),
  // he reaches up on his toes, takes hold, and hauls it down with the whole back
  'Fist of the Heavens': told(1.10, 'call', [[0, .07], [.24, .48], [.30, .5], [.30, .05, 'jump-land', .5, .12], [.56, .26], [.74, .34], [1.10, .9]], cast(.26, .16), [[.14, HIGH], [.25, { ...G([.40, .88, .26], [.04, .96, .26], BK, 74), bow: [-10, 6, 0], eye: [-26, 0, 0], sway: [0, .05, .02] }], [.42, { ...G([.50, -.20, .84], [.06, .84, .54], BK, 76), bow: [2, 0, 0] }], [.56, { ...G([.44, -.78, -.44], [.14, .24, .96], UP, 74), bow: [22, -16, 0], sway: [0, -.06, -.04] }], [.74, { ...G([.44, -.78, -.44], [.14, .20, .97], UP, 74), bow: [20, -18, 0], sway: [0, -.05, -.04] }]], { shield: [[.25, { look: 34 }], [.56, { look: 8, up: .1 }], [.74, { look: 8, up: .1 }]] }),
  // the sun is caught on the boards and turned on them; it pushes back
  'Judgment Beam': told(2.40, 'shove', [[0, .3], [.34, .8], [2.0, 1.6], [2.40, 1.8]], cast(.36, .16), [[.16, LOW], [.36, { ...LOW, bow: [10, 0, 0] }], [2.0, { ...LOW, bow: [12, 0, 0] }]], { shield: [[.18, { look: 24, pitch: -56, up: .40, out: .2 }], [.35, { look: 2, up: .26, out: .5 }], [1.0, { look: 4, up: .24, out: .42 }], [1.5, { look: 1, up: .28, out: .5 }], [2.0, { look: 3, up: .24, out: .46 }]] }),
  // the salute: the hilt to his lips, then down and out, and the house is open
  'Sanctuary': told(1.36, 'nod', [[0, .05], [.5, .5], [1.36, 1.7]], cast(.56, .14), [[.26, { ...R([.40, -.62, .68], [-.34, .66, .67], [.10, .99, -.05]), eye: [10, 0, 0] }], [.42, { ...R([.40, -.60, .69], [-.34, .68, .66], [.10, .99, -.02]), eye: [14, 0, 0] }], [.58, R([.84, -.20, .50], [.80, -.10, .59], [.86, .30, .40])], [.74, { ...R([.66, -.74, .10], [.52, -.80, .30], [.70, -.50, .50]), bow: [6, 0, 0] }], [.94, { ...R([.66, -.74, .06], [.52, -.80, .30], [.70, -.54, .46]), bow: [7, 0, 0] }]], { shield: [[.28, { look: 20, up: .1 }], [.44, { look: 18, up: .1 }], [.70, { look: 66 }], [.94, { look: 66 }]] }),
  // the foot of the shield into the floor, with all he weighs
  'Purifying Nova': told(1.0, 'leap-land', [[0, 1.0], [.18, .9], [.32, .30], [.52, .35], [1.0, 1.0]], cast(.32, .12), [[.18, LOW], [.32, LOW], [.56, LOW]], { depth: .8, shield: [[.18, { look: 20, up: .5, out: .3 }], [.32, { look: 10, up: -.4, out: .2, fore: -.3 }], [.56, { look: 10, up: -.4, out: .2, fore: -.3 }]] }),
  // he cuts the sky open from his left hip to as high as he reaches, and noon falls through
  "Heaven's Fury": act('k-upper', [[0, .03], [.16, .10], [.30, .22], [.40, .30], [.70, .32]], cast(.36, .16), { tail: .32, depth: .2, air: 0 }),
  // the shield goes up like a trapdoor and breaks the window over him; he stands under it while the pieces come down
  'Apocalypse of Light': told(1.70, 'jump-start', [[0, .02], [.18, .10], [.32, .04], [1.70, .02]], cast(.34, .16), [[.18, { ...LOW, bow: [12, 0, 0], sway: [0, -.08, 0] }], [.34, { ...LOW, bow: [-8, 0, 0], sway: [0, .04, 0], eye: [-20, 0, 0] }], [1.1, { ...LOW, bow: [-2, 0, 0], eye: [-10, 0, 0] }]], { shield: [[.18, { look: 10, up: .2, pitch: -40 }], [.34, { look: 0, up: 1.6, out: .3, fore: .5, pitch: -82 }], [1.1, { look: 0, up: 1.5, out: .3, fore: .5, pitch: -80 }]] }),
};
export const signs = {
  // Judgement: once round with the whole weight of it, up, and down
  signature: act('k-row-d', [[0, 1.44], [.30, 1.80], [.52, 2.10], [.72, 2.32], [.92, 2.44]], [[.20, 'whoosh'], [.56, 'whoosh'], [.72, 'hit']], { tail: .40, depth: .5 }),
  great: act('k-row-c', [[0, .60], [.12, .74], [.22, .93], [.32, 1.15], [.50, 1.6], [.64, 2.02], [.76, 2.24], [1.0, 2.45]], [[.20, 'whoosh'], [.60, 'whoosh'], [.76, 'hit']], { tail: .60, depth: 1, air: .5 }),
};
