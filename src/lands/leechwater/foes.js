// Who takes the cure at Leechwater: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, roller, flyer, worm } from '../../anim/quickbeasts.js'; import { MAKE } from '../../anim/beasts.js';
void MAKE;
const WINE = [.52, .07, .13], DARK = [.16, .02, .045], GLASS = [.95, .66, .58];
export const DEEDS = acts({
  cure_latch: { shape: 'hook', of: 'flesh', l: 6.5, w: .5, gap: .3, tell: .85, dmg: .65, bleed: 1, c: [.62, .30, .26], d: [.24, .07, .08] },                                       // a tongue as long as a rope, with a mouth on it; it holds on
  cure_spew: { shape: 'cone', of: 'blood', r: 4.6, tell: .95, dmg: .75, poison: 1, stay: 3, end: 'pool', c: WINE, d: DARK },                                                       // it brings up a pailful of somebody
  cure_roll: { shape: 'dash', of: 'blood', l: 9, w: 1.7, v: 9.5, stay: 2.2, tell: 1.1, dmg: 1.05, knock: 10, quake: .4, c: WINE, d: DARK },                                         // he rolls, and what he rolls over he leaves wet
  cure_cups: { shape: 'lob', of: 'glass', n: 4, r: 1.05, R: 3.2, high: 4.5, tell: .9, dmg: .65, pull: 5, weaken: 20, c: GLASS, d: [.40, .12, .14] },                                // cups; where one lands it draws
  cure_sting: { shape: 'bolt', of: 'nails', n: 3, gap: .16, fan: 12, v: 11, l: 8, tell: .75, dmg: .5, bleed: 1, c: [.78, .40, .30], d: [.26, .07, .07] },                          // three of them, one after the other
  cure_ring: { shape: 'spots', of: 'bone', how: 'ring', n: 11, R: 4.4, r: 1.05, gap: .03, tell: 1.3, dmg: 1.2, bleed: 1, stay: 1.2, c: [.90, .74, .54], d: [.34, .18, .13] },       // the rim of the mouth comes up all round you
  cure_drink: { shape: 'suck', of: 'water', r: 6.5, dur: 1.8, pull: 6, tell: 1.1, dmg: 1.1, c: [.72, .16, .22], d: DARK },                                                       // it drinks, and everything that stands on wet clay goes with it
  cure_burst: { shape: 'rain', of: 'silk', n: 10, r: 1.0, R: 6, gap: .12, tell: 1.0, dmg: .85, c: [.86, .30, .28], d: [.30, .05, .08] },                                          // it is too full. That comes down again
  cure_fall: { shape: 'line', of: 'mud', l: 9, w: 1.6, v: 16, tell: 1.4, dmg: 1.8, knock: 12, quake: .9, c: [.80, .52, .42], d: [.30, .15, .13] },                                    // five metres of it let themselves drop
});
export const FOES = foes({
  v_cure_leechman: { name: 'Leech Man', role: 'grunt', acts: ['cure_latch'], voice: 'cure_leechman', blow: .5, blood: 1.5, life: 1.1 },
  v_cure_cow: { name: 'Bloated Cow', role: 'bruiser', acts: ['cure_spew'], voice: 'cure_cow', blow: .5, r: .85, pace: .62, blood: 2.2, life: 1.2 },
  v_cure_ticklord: { name: 'Tick Lord', role: 'heavy', acts: ['cure_roll'], voice: 'cure_ticklord', blow: .5, r: .92, pace: .95, blood: 2.4 },
  v_cure_glassback: { name: 'Glass Back', role: 'caster', acts: ['cure_cups'], voice: 'cure_glassback', blow: .5, blood: 1.2, life: 1.15 },
  v_cure_gadfly: { name: 'Gadfly', role: 'flyer', acts: ['cure_sting'], voice: 'cure_gadfly', blow: .5, r: .45, blood: 1.3, life: .8 },
  v_cure_crown: { name: 'The Leech Crown', title: 'It is why the water is warm', role: 'guardian', acts: ['cure_ring', 'cure_drink', 'cure_burst', 'cure_fall'], stages: [0, 0, 1, 2], tall: 1.0, r: 1.35, voice: 'cure_crown', blood: 2.4, stands: 34 },
}, DEEDS);
export const moves = people({
  v_cure_leechman: { gait: 'burden', idle: 'sag', atk: 'bite', atk2: 'claw', cast: 'throw', weight: 1, feel: 'fat', skirt: 1, hurts: 'heavy', rise: 'heave', die: 'front' },
  v_cure_glassback: { gait: 'scuttle', idle: 'crouch', R: 'jar', atk: 'butt', atk2: 'backhand', cast: 'throw', weight: 1, feel: 'loose', hurts: 'stiff', die: 'knees' },
}, quick({
  v_cure_cow: quad({ like: 'bull', temper: 'heavy', weight: 1, atk: 'gore', atk2: 'stomp', cast: 'pail', speed: 2.6 }), v_cure_ticklord: roller({ like: 'ball', temper: 'heavy', atk: 'crush', atk2: 'ram', cast: 'shake', speed: 3.0 }),
  v_cure_gadfly: flyer({ like: 'wasp', temper: 'mad', atk: 'sting', atk2: 'dive', cast: 'gust', speed: 4.4 }), v_cure_crown: worm({ like: 'leech', temper: 'heavy', atk: 'strike', atk2: 'crush', cast: 'rattle', speed: 2.4, rise: 'ground' }),
}));
export const VOICES = voices({ cure_leechman: 'man wet hollow slow bell', cure_cow: 'beast deep hollow slow bell', cure_ticklord: 'man high dry quick wet teeth', cure_glassback: 'crone soft shrill glass breath', cure_gadfly: 'insect loud wet wings', cure_crown: 'slime deep wet loud slow breath water' });
