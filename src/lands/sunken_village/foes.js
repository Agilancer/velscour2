// Who is at home in Low Mercy: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, flyer, worm } from '../../anim/quickbeasts.js';
const WATER = [.30, .72, .78], DEEP = [.03, .11, .15], BUTTER = [1.0, .78, .34], CHALK = [.90, .92, .84], SLATE = [.36, .48, .54];
export const DEEDS = acts({
  mercy_wick: { shape: 'seek', of: 'wax', n: 1, v: 3.4, r: .8, stay: 3.2, tell: .85, dmg: .9, burn: 1, c: BUTTER, d: [.36, .20, .06] },                                       // the flame leaves the candle and comes to see who you are
  mercy_toll: { shape: 'round', of: 'bronze', r: 3.6, tell: 1.15, dmg: 1, stun: .5, knock: 6, quake: .5, c: [.60, .72, .46], d: [.12, .16, .10] },                             // he strikes himself, and it is you who rings
  mercy_smother: { shape: 'leap', of: 'cloth', r: 1.9, l: 6.5, high: 1.6, tell: 1.05, dmg: 1.2, slow: 55, weaken: 20, c: [.74, .74, .64], d: [.16, .22, .24] },                  // it lies down, and you are under it
  mercy_slates: { shape: 'bolt', of: 'stone', n: 5, fan: 44, v: 12, l: 9, tell: .8, dmg: .75, bleed: 1, c: SLATE, d: [.10, .14, .17] },                                        // it turns once on its iron and the roof goes with it
  mercy_ridge: { shape: 'dive', of: 'water', r: 1.6, v: 9, under: .9, tell: .8, dmg: 1.3, bleed: 1, knock: 7, c: WATER, d: DEEP },                                             // off the roof on this side, back over it on yours
  mercy_count: { shape: 'spots', of: 'bone', how: 'chase', n: 10, r: 1.05, gap: .24, tell: .9, dmg: .95, c: CHALK, d: SLATE },                                               // one, two, three: every stroke of the chalk is a blow somewhere else, up to ten
  mercy_strike: { shape: 'line', of: 'salt', l: 11, w: 1.1, v: 20, tell: .95, dmg: 1.5, bleed: 1, c: CHALK, d: SLATE },                                                       // you have been struck out
  mercy_board: { shape: 'cone', of: 'wood', r: 4.8, tell: 1.15, dmg: 1.6, knock: 12, quake: .7, c: [.62, .46, .28], d: [.14, .10, .07] },                                       // the board, for a cleaver
  mercy_sum: { shape: 'ring', of: 'brine', r: 12, v: 6, gaps: 3, wide: 1.1, tell: 1.4, dmg: 1.3, slow: 40, push: 5, c: WATER, d: DEEP },                                       // it comes out one short, and the water rises over it
});
export const FOES = foes({
  v_mercy_householder: { name: 'Householder', role: 'grunt', acts: ['mercy_wick'], voice: 'mercy_householder', blood: .8, blow: .5, glow: ['light', .35] },
  v_mercy_diver: { name: 'Bell Diver', role: 'heavy', acts: ['mercy_toll'], voice: 'mercy_diver', r: .72, pace: .85, blow: .5, blood: .8 },
  v_mercy_bed: { name: 'Feather Bed', role: 'bruiser', acts: ['mercy_smother'], voice: 'mercy_bed', r: .9, pace: .85, life: 1.1, blow: .5, blood: 1.1 },
  v_mercy_cock: { name: 'Weathercock', role: 'flyer', acts: ['mercy_slates'], voice: 'mercy_cock', r: .5, blood: .6, life: .85, blow: .5 },
  v_mercy_pike: { name: 'Parlour Pike', role: 'ambusher', acts: ['mercy_ridge'], clips: { mercy_ridge: 'cast' }, voice: 'mercy_pike', r: .62, blow: .5, blood: 1.3 },
  v_mercy_tallyman: { name: 'The Drowned Tallyman', title: 'Every night he counts the village, and every night he is one short', role: 'guardian', acts: ['mercy_count', 'mercy_strike', 'mercy_board', 'mercy_sum'], clips: { mercy_board: 'cast', mercy_sum: 'cast' }, stages: [0, 0, 1, 2], tall: 1.0, r: .95, voice: 'mercy_tallyman', blow: .55, blood: 1, stands: 46 },
}, DEEDS);
export const moves = people({
  v_mercy_householder: { gait: 'shuffle', idle: 'sway', R: 'candle', atk: 'claw', atk2: 'backhand', cast: 'throw', weight: 1, feel: 'loose', skirt: 1, hurts: 'stiff', rise: 'heave', die: 'knees' },
  v_mercy_diver: { gait: 'burden', idle: 'sag', R: 'hammer', atk: 'slam', atk2: 'sweep', cast: 'ring', weight: 2, feel: 'iron', hurts: 'heavy', die: 'front' },
  v_mercy_tallyman: { gait: 'stalk', idle: 'crouch', R: 'club', atk: '~heave+~chop@.73', atk2: '~thump+~shove@.82', cast: '~brood+~open@1.02', weight: 1, feel: 'loose', skirt: 1, hurts: 'heavy', falls: 'B B2,F F2,S S2' },
}, quick({
  v_mercy_bed: crawler({ like: 'table', temper: 'heavy', weight: 1, atk: 'slam', atk2: 'pounce', cast: 'flail', speed: 2.4 }), v_mercy_cock: flyer({ like: 'bird', temper: 'mad', atk: 'dive', atk2: 'peck', cast: 'gust', speed: 4.2 }),
  v_mercy_pike: worm({ like: 'eel', temper: 'mad', atk: 'strike', atk2: 'lash', cast: 'spit', speed: 3.4, rise: 'ground' }),
}));
export const VOICES = voices({ mercy_householder: 'man old soft slow wet breath', mercy_diver: 'giant low hollow slow bell metal', mercy_bed: 'ghost deep wet soft sobbing breath', mercy_cock: 'bird shrill rough quick metal wind', mercy_pike: 'fish deep wet quick teeth water', mercy_tallyman: 'man deep hollow loud slow stone water' });
