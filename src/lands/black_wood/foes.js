// Who lives in the Black Wood: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, blob } from '../../anim/quickbeasts.js'; import { MAKE } from '../../anim/beasts.js';
const { K } = MAKE;
export const DEEDS = acts({
  wood_tines: { shape: 'line', of: 'bone', l: 7, w: .55, bend: .3, v: 10, tell: .85, dmg: 1.1, stay: .8, c: [.86, .76, .54], d: [.30, .22, .13] },                          // antlers, one after the other, out of the ground towards you
  wood_grasp: { shape: 'hook', of: 'roots', l: 7.5, w: .5, gap: .3, tell: .95, dmg: .8, slow: 40 },                                                                                       // a root goes under the leaves and comes back with your foot
  wood_pounce: { shape: 'leap', of: 'wax', r: 1.45, l: 6, high: 1.3, tell: .7, dmg: 1, slow: 45, end: 'pool', stay: 2.6, c: [1.0, .46, .07], d: [.34, .12, .02] },               // where he lands the resin stays
  wood_hark: { shape: 'ring', of: 'moon', r: 6, v: 5.2, gaps: 3, wide: 46, tell: 1.1, dmg: .9, slow: 30, c: [.62, 1.0, .70], edge: [.45, 1.1, .60] },                                                   // the scream; it has holes, one can hear where
  wood_under: { shape: 'dive', of: 'leaves', r: 1.7, v: 6.5, under: 1.1, tell: .8, dmg: 1.15, c: [.62, .19, .06], d: [.20, .07, .03] },                                          // gone; then under you
  wood_roll: { shape: 'dash', of: 'thorns', l: 10, w: 1.6, v: 11, stay: 2.4, tell: 1.15, dmg: 1.5, knock: 9, quake: .5, c: [.60, .20, .07], d: [.12, .06, .035], clip: 'roll' },                                          // it rolls, briars and all
  wood_shed: { shape: 'rain', of: 'wood', n: 9, r: 1.15, R: 6, gap: .16, tell: 1.0, dmg: .9, clip: 'shed' },                                                                     // it shakes, and the wood on its back comes down
  wood_fruit: { shape: 'call', of: 'cloth', call: ['v_wood_horned', 2], most: 2, tell: 1.0, clip: 'cast' },                                                                      // who hung in it has fallen out, and gets up
  wood_stand: { shape: 'round', of: 'mud', r: 5.2, tell: 1.6, dmg: 1.9, knock: 12, quake: .9, end: 'seeds', clip: 'stand' },                                                    // at the end it stands up. Then it comes down
});
export const FOES = foes({
  v_wood_horned: { name: 'Antlered Dead', role: 'grunt', acts: ['wood_tines'], voice: 'wood_horned', glow: ['fire', .35], hits: ['atk', 'atk2'] },
  v_wood_stalker: { name: 'Tree Stalker', role: 'heavy', acts: ['wood_grasp'], voice: 'wood_stalker', tall: 1.0, r: .72, pace: .95, blood: .6 },
  v_wood_wolf: { name: 'Bark Wolf', role: 'runner', acts: ['wood_pounce'], voice: 'wood_wolf', r: .58, blood: .8, life: 1.15 },
  v_wood_listener: { name: 'Listener', role: 'caster', acts: ['wood_hark'], voice: 'wood_listener', life: 1.1 },
  v_wood_drift: { name: 'Leaf Drift', role: 'ambusher', acts: ['wood_under'], voice: 'wood_drift', r: .66, pace: .72 },
  v_wood_thornback: { name: 'The Thornback', title: 'Those who went to look what sings in there are singing now', role: 'guardian', acts: ['wood_roll', 'wood_shed', 'wood_fruit', 'wood_stand'], stages: [0, 1, 1, 2], tall: 1.15, r: 1.45, voice: 'wood_thornback', stands: 52 },
}, DEEDS);
// ---- the bear's own three: over its shoulder and round, the shaking, and up on its hind legs
const EAR = [0, 34, -18], up = (a, h) => ({ root: [0, h, -.30], hips: [-62 + a, 0, 2], neck: [14, 0, 0], neck2: [6, 0, 0], head: [30, 0, a], jaw: 44, flex: [8, 0, 0], pFL: [.18, 1.05 + a * .01, .20], pFR: [.18, .98 - a * .01, .26], tF: [40, 30, 0], ears: EAR });
const BEAR = {
  roll: K([[0, {}], [.40, { root: [0, -.12, -.24], hips: [-8, 0, 0], neck: [26, 0, 0], head: [30, 0, 0], flex: [20, 0, 0], ears: EAR }, 'o'], [.62, { root: [0, -.10, .10], hips: [40, 0, 0], neck: [40, 0, 0], head: [40, 0, 0], flex: [30, 0, 0], pF: [.05, .40, .05], pH: [.05, .30, .10] }, 'i'], [.88, { root: [0, -.20, .20], hips: [200, 0, 0], neck: [44, 0, 0], head: [44, 0, 0], flex: [34, 0, 0], pF: [.05, .6, 0], pH: [.05, .6, 0] }], [1.14, { root: [0, -.10, .20], hips: [360, 0, 0], neck: [30, 0, 0], head: [20, 0, 0], flex: [24, 0, 0], pF: [.05, .2, .10], pH: [.05, .1, .05] }], [1.36, { root: [0, -.12, .10], hips: [364, 0, 0], neck: [6, 0, 0], head: [-8, 0, 0], jaw: 30 }, 'o'], [1.8, { hips: [360, 0, 0] }]], { ev: [[.44, 'whoosh'], [.62, 'cast'], [.88, 'thud'], [1.14, 'thud']] }),
  shed: K([[0, {}], [.26, { root: [0, -.10, -.06], hips: [3, 0, 6], neck: [10, 0, 0], head: [12, 0, 0], ears: EAR }, 'o'], ...[0, 1, 2, 3, 4, 5].map((i) => { const s = i % 2 ? 1 : -1; return [.40 + i * .13, { root: [.05 * s, -.08, 0], hips: [2, 5 * s, 15 * s], flex: [4, -13 * s, 10 * s], neck: [8, 12 * s, 0], head: [8, 0, 24 * s], jaw: 24, ears: EAR }]; }), [1.5, {}]], { ev: [[.40, 'whoosh'], [.62, 'cast'], [.80, 'thud']] }),
  stand: K([[0, {}], [.30, { root: [0, -.14, -.08], hips: [5, 0, 0], neck: [12, 0, 0], flex: [10, 0, 0], ears: EAR }, 'o'], [.80, up(0, .16), 'o'], [1.15, up(4, .19)], [1.45, up(-3, .17)], [1.62, { root: [0, -.20, .20], hips: [14, 0, 0], neck: [20, 0, 0], head: [8, 0, 0], jaw: 16, flex: [-10, 0, 0], pFL: [.10, 0, .20], pFR: [.10, 0, .20] }, 'i'], [1.78, { root: [0, -.10, .14], hips: [4, 0, 0], neck: [8, 0, 0], pF: [.08, 0, .18] }, 'o'], [2.3, {}]], { ev: [[1.48, 'whoosh'], [1.62, 'hit'], [1.62, 'cast'], [1.62, 'thud']] }),
};
export const moves = people({
  v_wood_horned: { gait: 'burden', idle: 'weary', L: 'lamp', R: 'claws', atk: 'butt', atk2: 'rake', cast: 'kneel', weight: 1, skirt: 1, hurts: 'stiff', rise: 'claw' },
  v_wood_stalker: { gait: 'wade', idle: 'guard', atk: 'slam', atk2: 'sweep', cast: 'throw', weight: 2, feel: 'iron', skirt: 1, hurts: 'stiff', rise: 'heave', die: 'slow' },
  v_wood_listener: { gait: 'totter', idle: 'twitch', atk: 'claw', cast: 'scream', weight: 0, feel: 'lax', hurts: 'whip', die: 'knees' },
}, quick({ v_wood_wolf: quad({ like: 'wolf', temper: 'mad', atk: 'bite', atk2: 'pounce', cast: 'pounce' }), v_wood_drift: blob({ like: 'heap', temper: 'calm', speed: 2.5 }), v_wood_thornback: quad({ like: 'bear', temper: 'heavy', weight: 1, atk: 'swipe', atk2: 'gore', cast: 'roar', rise: 'sleep', clips: BEAR }) }));
export const VOICES = voices({ wood_horned: 'man deep hollow slow bone breath', wood_stalker: 'giant deep dry slow wood', wood_wolf: 'hound rough dry wood', wood_listener: 'crone high shrill loud breath', wood_drift: 'snake soft dry paper', wood_thornback: 'beast deep rough wet loud slow wood sobbing' });
