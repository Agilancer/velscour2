// Who has got out of the amber: a bare draft, three and the one with the frills.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, crawler, rooted } from '../../anim/quickbeasts.js';
const HONEY = { c: [1.5, .72, .14], d: [.40, .15, .03], edge: [2.6, 2.2, 1.6] };
export const DEEDS = acts({
  resin_swing: { shape: 'round', of: 'glass', r: 2.3, tell: .95, dmg: .85, knock: 4, ...HONEY },                                    // the block his back is in goes round with him
  resin_drink: { shape: 'dash', of: 'blood', l: 6.5, w: .6, v: 13, tell: .85, dmg: .75, bleed: 1 },
  resin_tap: { shape: 'pool', of: 'acid', r: 1.7, stay: 3.2, n: 2, tell: 1.0, dmg: .55, slow: 45, ...HONEY },                         // what stands in it is set
  resin_window: { shape: 'beam', of: 'light', l: 11, sweep: 100, dur: 2.2, tell: 1.35, dmg: .8, clip: 'cast', ...HONEY },              // the sun through one frill
  resin_rings: { shape: 'spots', of: 'glass', how: 'ring', n: 7, R: 3.4, r: 1.2, gap: .1, tell: 1.2, dmg: .85, slow: 40, clip: 'cast', ...HONEY },
  resin_shatter: { shape: 'bolt', of: 'salt', n: 9, fan: 130, waves: 2, gap: .5, v: 8, l: 10, tell: 1.25, dmg: .7, clip: 'cast', ...HONEY },
});
export const FOES = foes({
  v_resin_halfman: { name: 'Half-Set Man', role: 'bruiser', acts: ['resin_swing'], voice: 'resin_halfman', blow: .54, r: .6, blood: 1.2 },
  v_resin_gnat: { name: 'Needle Gnat', role: 'runner', acts: ['resin_drink'], voice: 'resin_gnat', blow: .5, r: .6, blood: 1.5 },
  v_resin_stump: { name: 'Bleeding Stump', role: 'heavy', acts: ['resin_tap'], voice: 'resin_stump', blow: .56, r: .75, blood: .6 },
  v_resin_frill: { name: 'Ambrecoil, the Amber Frill', title: 'It has waited since before there were kings', role: 'guardian', acts: ['resin_window', 'resin_rings', 'resin_shatter'], stages: [0, 1, 2], r: 1.6, voice: 'resin_frill', stands: 18, blow: .72 },
}, DEEDS);
export const moves = people({ v_resin_halfman: { gait: 'drag', idle: 'heavy', R: 'low', atk: 'chop', atk2: 'sweep', cast: 'whirl', weight: 2, feel: 'heavy', hurts: 'heavy', rise: 'heave' } }, quick({
  v_resin_gnat: crawler({ like: 'spider', temper: 'twitchy', speed: 4.2, atk: 'stab', atk2: 'bite', cast: 'spit' }), v_resin_stump: rooted({ like: 'totem', temper: 'heavy', atk: 'lash', atk2: 'smash', cast: 'spore' }), v_resin_frill: quad({ like: 'lizard', temper: 'heavy', weight: 1, speed: 3.4, atk: 'bite', atk2: 'swipe', cast: 'unfurl' }),
}));
export const VOICES = voices({ resin_halfman: 'man deep slow wet glass', resin_gnat: 'insect high quick wings wet', resin_stump: 'wood deep wet slow', resin_frill: 'snake deep loud glass breath' });
export const ONLY = rule({ blocks: { kind: 'thing', of: 'glass', does: 'heal', by: ['v_resin_block'], n: 6, gives: .3, once: 1, says: ['The block runs. What was in it was meant for somebody'], ...HONEY } }, { says: ['It drinks in the sun', 'The frills break'] });
