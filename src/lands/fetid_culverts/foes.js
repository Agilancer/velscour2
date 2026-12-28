// What was lost in the Fetid Culverts, and what it has grown: a bare draft, three and all the rest of it.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, blob } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  grate_snap: { shape: 'leap', of: 'teeth', r: 1.2, l: 5, high: 1.4, tell: .8, dmg: .5 },
  grate_shed: { shape: 'pool', of: 'hair', r: 1.8, n: 1, stay: 3.5, tell: 1.0, dmg: .55, slow: 45, c: [.42, .28, .18], d: [.10, .06, .04] },          // what it sheds holds you
  grate_hop: { shape: 'spot', of: 'wood', r: 1.9, tell: 1.05, dmg: .75, quake: .3, knock: 4 },                                                         // one hop, one blow
  grate_through: { shape: 'cross', of: 'flesh', l: 8, w: .9, tell: 1.2, dmg: 1.0, c: [.80, .72, .52], d: [.28, .22, .14] },                            // it pushes itself through, in strands
  grate_spoons: { shape: 'bolt', of: 'metal', n: 7, fan: 90, v: 8, l: 11, tell: 1.15, dmg: .7, c: [.72, .80, .90], d: [.22, .26, .30] },
  grate_drain: { shape: 'suck', of: 'mud', r: 7.5, dur: 1.6, pull: 3, tell: 1.25, dmg: .9, c: [.70, .66, .46], d: [.22, .20, .12] },
});
export const FOES = foes({
  v_grate_gnawer: { name: 'Gnawer', role: 'swarm', acts: ['grate_snap'], voice: 'grate_gnawer', blow: .44, r: .42 },
  v_grate_wig: { name: 'Wig', role: 'guard', acts: ['grate_shed'], voice: 'grate_wig', blow: .64, r: .7, blood: .7 },
  v_grate_peg: { name: 'Peg Leg', role: 'heavy', acts: ['grate_hop'], voice: 'grate_peg', blow: .58, r: .7, blood: 1.3 },
  v_grate_thing: { name: 'The Thing in the Grate', title: 'All the rest of it', role: 'guardian', acts: ['grate_through', 'grate_spoons', 'grate_drain'], stages: [0, 1, 2], r: 1.5, voice: 'grate_thing', stands: 17.5, blow: .85, blood: 1.4 },
}, DEEDS);
export const moves = people({ v_grate_peg: { gait: 'limp', idle: 'heavy', R: 'swing', atk: 'slam', atk2: 'sweep', cast: 'stir', weight: 2, feel: 'fat', hurts: 'load', rise: 'heave' } }, quick({
  v_grate_gnawer: quad({ like: 'rat', temper: 'mad', speed: 4.8, atk: 'bite', atk2: 'pounce', cast: 'howl' }), v_grate_wig: blob({ like: 'heap', temper: 'calm', speed: 2.6, atk: 'slap', atk2: 'fall', cast: 'boil' }), v_grate_thing: blob({ like: 'heap', temper: 'heavy', weight: 1, speed: 2.8, atk: 'slap', atk2: 'fall', cast: 'burst' }),
}));
export const VOICES = voices({ grate_gnawer: 'rat quick loud teeth', grate_wig: 'slime soft slow breath', grate_peg: 'giant rough loud wood', grate_thing: 'slime deep loud slow metal teeth' });
export const ONLY = rule({ gully: { kind: 'fall', of: 'iron', n: 5, r: 1.3, every: 30, dmg: .45, says: ['A rattle in the shaft', 'Something is coming down', 'It was only a pan'] } }, { says: ['It comes through', 'It has put itself together again, wrongly'] });
