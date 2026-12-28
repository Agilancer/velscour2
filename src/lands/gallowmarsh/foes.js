// Who works on the Gallowmarsh Night Mail: a bare draft, three and the man who never delivered it.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, ghost } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  letter_lick: { shape: 'hook', of: 'pages', l: 6.5, w: .5, tell: .95, dmg: .7, slow: 30 },                                       // it licks you shut
  letter_sort: { shape: 'bolt', of: 'ink', n: 3, fan: 40, v: 9, l: 10, tell: 1.0, dmg: .55 },                                      // four hands, three letters, all for you
  letter_undone: { shape: 'round', of: 'gas', r: 2.1, tell: .9, dmg: .8, c: [.3, 1.0, 1.5], d: [.05, .22, .34], edge: [.4, 1.5, 2.2] },
  letter_address: { shape: 'spots', of: 'wax', how: 'row', n: 7, R: 6.5, r: 1.15, gap: .15, tell: 1.15, dmg: 1.0, c: [1.1, .34, .56], d: [.38, .08, .18] },          // the blow comes to that address
  letter_return: { shape: 'seek', of: 'lightning', n: 3, v: 3.4, r: .8, stay: 4, tell: 1.1, dmg: .8, c: [.4, 1.2, 1.9], d: [.06, .2, .4] },
  letter_seal: { shape: 'ring', of: 'fire', r: 8, v: 5.4, gaps: 3, wide: 48, tell: 1.3, dmg: 1.0, clip: 'cast', c: [.35, 1.1, 1.8], d: [.05, .2, .4] },
});
export const FOES = foes({
  v_letter_wraith: { name: 'Mail Wraith', role: 'caster', acts: ['letter_lick'], voice: 'letter_wraith', blow: .6, r: .5, blood: .5 },
  v_letter_ghoul: { name: 'Sorting Ghoul', role: 'bruiser', acts: ['letter_sort'], voice: 'letter_ghoul', blow: .62, r: .55 },
  v_letter_parcel: { name: 'Parcel', role: 'swarm', acts: ['letter_undone'], voice: 'letter_parcel', blow: .6, r: .48 },
  v_letter_postmaster: { name: 'The Dead Letter Man', title: 'He has had it all the time', role: 'guardian', acts: ['letter_address', 'letter_return', 'letter_seal'], stages: [0, 1, 2], r: 1.0, voice: 'letter_postmaster', stands: 18, blow: .85 },
}, DEEDS);
export const moves = people({
  v_letter_ghoul: { gait: 'stalk', idle: 'twitch', atk: 'claw', atk2: 'rake', cast: 'throw', weight: 0, feel: 'loose', arms2: 1, hurts: 'whip' },
  v_letter_postmaster: { gait: 'stride', idle: 'lean', R: 'shoulder', L: 'lamp', atk: 'slam', atk2: 'sweep', cast: 'raise', weight: 2, feel: 'heavy', skirt: 1, boss: 1, rise: 'heave', hurts: 'heavy' },
}, quick({ v_letter_wraith: ghost({ temper: 'calm', speed: 3.2, atk: 'claw', atk2: 'pass', cast: 'gather' }), v_letter_parcel: crawler({ like: 'chest', temper: 'twitchy', speed: 3.8, atk: 'pounce', atk2: 'slam', cast: 'drum' }) }));
export const VOICES = voices({ letter_wraith: 'ghost high dry quick paper', letter_ghoul: 'man hollow dry quick paper', letter_parcel: 'rat dry soft paper wood', letter_postmaster: 'giant hollow slow deep paper bell' });
export const ONLY = rule({ arm: { kind: 'pass', of: 'iron', every: 32, w: 1.5, says: ['A whistle. Off the line!', 'The catching arm', 'It has caught something'] } }, { says: ['Returned to sender', 'He breaks the seal'] });
