// Who is at Mourncross, inside and outside: a bare draft, three and the abbot.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  abbey_spin: { shape: 'round', of: 'chains', r: 2.4, tell: .95, dmg: .8, knock: 3 },
  abbey_fall: { shape: 'line', of: 'mud', l: 6, w: 1.0, v: 12, tell: 1.15, dmg: 1.0, slow: 30 },                                 // he lets himself fall, flat as he is
  abbey_pitch: { shape: 'lob', of: 'fire', n: 1, r: 1.7, high: 3.4, tell: 1.05, dmg: .8, end: 'pool', stay: 2, burn: 1 },          // the pots on its back
  abbey_bless: { shape: 'rain', of: 'acid', n: 8, r: 1.15, R: 6, gap: .17, tell: 1.15, dmg: .85, stay: 1.2 },                      // every drop is a pool
  abbey_cope: { shape: 'hook', of: 'flesh', l: 8, w: .8, tell: 1.2, dmg: .9, clip: 'cast', stun: .3 },                                           // the brothers who nursed him reach out
  abbey_smoke: { shape: 'orbit', of: 'smoke', n: 3, R: 3.2, stay: 3.2, tell: 1.2, dmg: .7, c: [1.0, .80, .26], d: [.34, .25, .06] },
});
export const FOES = foes({
  v_abbey_brother: { name: 'Flail Brother', role: 'grunt', acts: ['abbey_spin'], voice: 'abbey_brother', blow: .64, r: .5, blood: 1.2 },
  v_abbey_giant: { name: 'Bog Giant', role: 'heavy', acts: ['abbey_fall'], voice: 'abbey_giant', blow: .7, r: .8, blood: .8 },
  v_abbey_mule: { name: 'Pannier Mule', role: 'runner', acts: ['abbey_pitch'], voice: 'abbey_mule', blow: .62, r: .7, blood: 1.2 },
  v_abbey_abbot: { name: 'The Plague Abbot', title: 'He was in there with the well all the time', role: 'guardian', acts: ['abbey_bless', 'abbey_cope', 'abbey_smoke'], stages: [0, 1, 2], r: 1.2, voice: 'abbey_abbot', stands: 17.5, blow: .7, blood: 1.4 },
}, DEEDS);
export const moves = people({
  v_abbey_brother: { gait: 'march', idle: 'pray', R: 'swing', atk: 'whirl', atk2: 'chop', cast: 'stir', weight: 1, feel: 'heavy', skirt: 1, hurts: 'crawl' },
  v_abbey_giant: { gait: 'wade', idle: 'slack', atk: 'maul', atk2: 'slam', cast: 'throw', weight: 2, feel: 'lax', hurts: 'heavy', rise: 'heave' },
  v_abbey_abbot: { gait: 'burden', idle: 'proud', R: 'staff', L: 'lamp', atk: 'sweep', atk2: 'bash', cast: 'raise', weight: 2, feel: 'fat', skirt: 1, arms2: 1, boss: 1, rise: 'throne', hurts: 'heavy' },
}, quick({ v_abbey_mule: quad({ like: 'horse', temper: 'mad', speed: 4.4, atk: 'ram', atk2: 'stomp', cast: 'stamp' }) }));
export const VOICES = voices({ abbey_brother: 'man deep hollow chain breath', abbey_giant: 'giant wet slow soft water', abbey_mule: 'horse shrill rough loud fire', abbey_abbot: 'giant wet loud slow bell sobbing' });
export const ONLY = rule({ smoke: { kind: 'spring', of: 'smoke', does: 'ward', n: 5, says: ['Nothing sick can stand in this smoke', 'It has burned down', 'It smokes again'] } }, { says: ['He opens his cope', 'He has cut the chain'] });
