// The Ninja, made anew from the owner's recordings (Universal Animation Library 1 and 2, Custom Kine): "The Empty Sleeve", 1.78 m. Side on, silent; a blur, and then stillness. Katana in both hands or in the right one, nunchaku in his belt until a deed asks for them, scabbard on his back.
// His blows: ninja_blows.js; what everybody can do: ninja_rest.js; the four books: ninja_blade.js, ninja_shadow.js, ninja_tools.js, ninja_ninpo.js.
import { poise } from './kit.js';
import { swings } from './ninja_blows.js'; import { rest } from './ninja_rest.js'; import { blade } from './ninja_blade.js'; import { shadow } from './ninja_shadow.js'; import { tools } from './ninja_tools.js'; import { ninpo, signs } from './ninja_ninpo.js'; import { m, GUARD, RUN, LOOSE, FISTS, OPEN } from './ninja_base.js';
const goes = (walk, run) => ({ walk: { f: m(walk), l: m(walk + '-left'), r: m(walk + '-right') }, run: { f: m(run), l: m(run + '-left'), r: m(run + '-right') } });

export default {
  soft: .30, stance: { ...GUARD, ...FISTS }, runPose: RUN,
  // he does not move; only the front foot weighs a little more or less, and the breast breathes behind the sword
  poise: poise(11, { root: [-.045, 0, -.03], hips: [0, -2, -1], spine: [0, -1, 0], chest: [-1, -1, 0], neck: [1, 1, 0], head: [1, 2, 0] }, { root: [.03, 0, .02], hips: [0, 2, 1], spine: [0, 1, 0], chest: [1, 2, 0], head: [0, -3, 0] }),
  gait: { walk: 1.6, stride: 1.5, runStride: 6.6, armSwing: 0, step: 1.1, leap: .8, lean: 2, runLean: 5, twist: .2, weave: 0, bob: 0, breath: .5, breathe: .6 },
  moves: {
    shrug: 24, late: 'roll', told: true, lone: true, square: [0, 0, 0, 0], human: {}, hips: .15, bound: { rise: .35, tall: .12, give: 2, walk: 14, stay: .35, land: .65 },
    idle: [m('idle-still')], ...goes('walk-still', 'run-blur'),
    keep: { arms: [1, 1, .6], fores: [1, 1, .6], hands: [1, 1, .1], spine: [0, .2, .2], chest: [0, .2, .2] }, track: { stand: .12, walk: .09, run: .06, side: .20, toes: 26 }, gaze: { by: .8, most: 52, quick: 20 }, lunge: [.60, .44],
  },
  clips: { ...swings, ...rest }, skills: { ...blade, ...shadow, ...tools, ...ninpo }, signs,
  peace: { stance: { ...LOOSE, ...OPEN }, gait: { carry: null }, poise: poise(12, { root: [-.08, 0, -.02], kL: [-.07, 0, 0], kR: [-.07, 0, 0], hips: [1, 4, -5], chest: [-1, -3, 4], head: [2, 2, -1] }, { root: [-.03, 0, 0], kL: [-.07, 0, 0], kR: [-.07, 0, 0], hips: [0, 1, -1], chest: [-2, 1, 0], head: [1, -6, 1] }, [0, 27]), moves: { track: { stand: .115, walk: .09, run: .06, side: .20, toes: 24 }, idle: [m('k-idle-relaxed')], ...goes('walk-easy', 'run-easy'), keep: { arms: [.6, 0, 0], fores: [.6, 0, 0], hands: [.6, 0, 0] } } },
};
