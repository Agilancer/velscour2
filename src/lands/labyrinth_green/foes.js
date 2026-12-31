// Who keeps the Green Labyrinth: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
const LEAF = { c: [.50, .74, .26], d: [.17, .30, .09] }, STEEL = { c: [.86, .90, .92], d: [.24, .26, .28] };
export const DEEDS = acts({
  hedge_snip: { shape: 'cross', of: 'iron', l: 5.2, n: 1, w: .42, tell: .8, dmg: 1.1, bleed: 1, ...STEEL },                                                          // both blades at once, and you are where they meet
  hedge_spring: { shape: 'leap', of: 'moss', el: 'phys', r: 1.5, l: 6.5, high: 1.5, tell: .7, dmg: 1, end: 'burst', c: [.40, .62, .20], d: [.08, .16, .05] },                     // out of the hedge, as a hedge
  hedge_noon: { shape: 'beam', of: 'shadow', l: 8.5, sweep: 150, dur: 2.6, tell: 1.1, dmg: .55, slow: 35, clip: 'cast' },                                                          // the shadow of his hand goes round
  hedge_bees: { shape: 'seek', of: 'flies', n: 3, v: 3.4, r: .8, stay: 5, tell: .9, dmg: .55, c: [1.5, .86, .16], d: [.20, .11, .02], edge: [2.4, 1.3, .3] },                                 // three handfuls of bees, and they know your face
  hedge_gore: { shape: 'dash', of: 'thorns', l: 9, w: 1.05, v: 12, stay: 3, tell: 1.0, dmg: 1.35, knock: 8, c: [.60, .14, .12], d: [.16, .08, .06] },                                  // where he has run, roses stand
  hedge_grow: { shape: 'wall', of: 'leaves', w: 7, thick: 1.1, v: 4.2, far: 9, body: 'cubes', tell: 1.1, dmg: 1.2, slow: 45, knock: 5, ...LEAF, clip: 'atk2' },                            // a hedge gets up and walks
  hedge_shear: { shape: 'trio', of: 'iron', l: 10, w: .6, fan: 26, tell: 1.0, dmg: 1.4, bleed: 1, ...STEEL, clip: 'atk' },                                                            // he prunes from where he stands
  hedge_staff: { shape: 'call', of: 'mud', call: ['v_hedge_gardener', 2], most: 4, tell: 1.0, clip: 'cast' },                                                                       // more hands for the garden
  hedge_mate: { shape: 'rain', of: 'stone', n: 12, how: 'chase', r: 1.25, R: 6, gap: .15, body: 'pylon', tell: 1.2, dmg: .85, c: [.36, .56, .20], d: [.09, .16, .06], clip: 'cast' },              // his own chessmen, from above, one move after the other
});
export const FOES = foes({
  v_hedge_gardener: { name: 'Under-Gardener', role: 'grunt', acts: ['hedge_snip'], voice: 'hedge_gardener', hits: ['atk', 'atk2'], blow: .86, life: .92, glow: ['fire', .25] },
  v_hedge_lion: { name: 'Topiary Lion', role: 'runner', acts: ['hedge_spring'], voice: 'hedge_lion', r: .6, life: 1.1, blow: .9, blood: 1.2 },
  v_hedge_dial: { name: 'Sundial', role: 'caster', acts: ['hedge_noon'], voice: 'hedge_dial', life: 1.3, r: .54, pace: .85, blood: .8 },
  v_hedge_bees: { name: 'Bee Dress', role: 'caster', acts: ['hedge_bees'], voice: 'hedge_bees', life: 1.05, r: .66, blood: .5 },
  v_hedge_minotaur: { name: 'Thorn Minotaur', role: 'heavy', acts: ['hedge_gore'], voice: 'hedge_minotaur', r: .78, pace: 1.1 },
  v_hedge_regent: { name: 'The Hedge Regent', title: 'He rules until the King finds the way out of the middle', role: 'guardian', acts: ['hedge_shear', 'hedge_grow', 'hedge_staff', 'hedge_mate'], stages: [0, 0, 1, 2], tall: 1.3, voice: 'hedge_regent', stands: 36, blow: .72 },
}, DEEDS);
export const moves = people({
  v_hedge_gardener: { gait: 'stalk', idle: 'crouch', R: 'free', L: 'free', atk: 'chop', atk2: 'claw', atk3: 'thrust', cast: 'stir', weight: 1, hurts: 'whip', rise: 'claw', die: 'side' },
  v_hedge_dial: { gait: 'glide', idle: 'calm', atk: 'backhand', atk2: 'bash', cast: 'raise', weight: 2, feel: 'iron', skirt: 1, hurts: 'stiff', rise: 'plank', die: 'back' },
  v_hedge_bees: { gait: 'glide', idle: 'sway', atk: 'backhand', atk2: 'shove', cast: 'spread', weight: 0, skirt: 1, hurts: 'whip', rise: 'heave', die: 'knees' },
  v_hedge_minotaur: { gait: 'wade', idle: 'bristle', R: 'low', atk: 'heave+pommel@.72', atk2: 'butt', charge: 'butt', cast: '~hunch+~roar@.88', weight: 2, feel: 'heavy', hurts: 'heavy', rise: 'heave', falls: 'B B2,F5 F5,S S2', own: { flat: .5 }, lay: { atk2: { keys: [[.22, { aR: [.86, -.46, .10], fR: [.60, -.52, .40] }], [1.2, { aR: [.88, -.44, .06], fR: [.62, -.52, .36] }]] } } },
  v_hedge_regent: { gait: 'stride', idle: 'proud', R: 'halberd', L: 'skull', atk: 'sweep', atk2: 'split', atk3: 'thrust', cast: 'raise', weight: 2, feel: 'calm', skirt: 1, boss: 1, hurts: 'guard', rise: 'throne', die: 'slow' },
}, quick({ v_hedge_lion: quad({ like: 'cat', temper: 'heavy', atk: 'swipe', atk2: 'bite', cast: 'pounce', rise: 'sleep' }) }));
export const VOICES = voices({ hedge_gardener: 'man rough quick metal breath', hedge_lion: 'beast dry hollow wood wind', hedge_dial: 'stone deep slow bell', hedge_bees: 'crone high bees soft', hedge_minotaur: 'beast deep loud rough wood blood', hedge_regent: { kind: 'choir', pitch: .82, with: ['wood', 'metal'], slow: 1 } });
