// Who is about in the Great Pyramid of Khepra: a bare draft, three and the king.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, ghost } from '../../anim/quickbeasts.js';
const GOLD = { c: [1.35, .90, .30], d: [.36, .20, .05] }, BLUE = { c: [.24, .85, 1.0], d: [.04, .18, .24] };
export const DEEDS = acts({
  khep_tie: { shape: 'hook', of: 'cloth', l: 6.5, w: .5, tell: .85, dmg: .6, pull: 3, slow: 25, c: [.82, .72, .50], d: [.26, .20, .12] },
  khep_open: { shape: 'pool', of: 'gas', r: 1.8, stay: 3, n: 1, tell: .9, dmg: .6, ...BLUE },
  khep_drop: { shape: 'leap', of: 'metal', r: 1.7, l: 7, high: 3, tell: .95, dmg: .9, ...BLUE },
  khep_roll: { shape: 'dash', of: 'coins', l: 12, w: 1.7, v: 11, tell: 1.3, dmg: 1.05, knock: 7, quake: .6, clip: 'cast', ...GOLD },
  khep_break: { shape: 'rain', of: 'bone', n: 10, how: 'spiral', R: 6, r: 1.15, gap: .15, tell: 1.2, dmg: .85, clip: 'cast' },
  khep_beam: { shape: 'beam', of: 'light', l: 11, sweep: 90, dur: 2.2, both: true, tell: 1.35, dmg: .8, burn: .4, clip: 'cast', ...GOLD },
});
export const FOES = foes({
  v_khep_courtier: { name: 'Linen Courtier', role: 'grunt', acts: ['khep_tie'], voice: 'khep_courtier', blow: .6, r: .5 },
  v_khep_jarling: { name: 'Canopic Guardian', role: 'swarm', acts: ['khep_open'], voice: 'khep_canopic', blow: .6, r: .6 },
  v_khep_knight: { name: 'Scarab Knight', role: 'bruiser', acts: ['khep_drop'], voice: 'khep_knight', blow: .66, r: .65 },
  v_khep_khepra: { name: 'Khepra, Who Rolls the Sun', title: 'Somebody has to', role: 'guardian', acts: ['khep_roll', 'khep_break', 'khep_beam'], stages: [0, 1, 2], r: 1.6, voice: 'khep_khepra', stands: 18, blow: .8 },
}, DEEDS);
export const moves = people({ v_khep_knight: { gait: 'march', idle: 'proud', R: 'spear', L: 'shield', atk: 'thrust', atk2: 'bash', cast: 'leap', weight: 2, feel: 'iron', hurts: 'guard' } }, quick({
  v_khep_courtier: ghost({ like: 'shroud', temper: 'calm', speed: 3.6, atk: 'claw', atk2: 'reach', cast: 'gather' }), v_khep_jarling: crawler({ like: 'chest', temper: 'twitchy', speed: 3.6, atk: 'bite', atk2: 'slam', cast: 'spit' }), v_khep_khepra: crawler({ like: 'crab', temper: 'heavy', weight: 1, speed: 3.4, atk: 'stab', atk2: 'slam', cast: 'drum' }),
}));
export const VOICES = voices({ khep_courtier: 'ghost dry slow paper', khep_canopic: 'stone hollow quick wet', khep_knight: 'insect deep loud metal wings', khep_khepra: 'giant deep slow stone wings' });
export const ONLY = rule({ mirrors: { kind: 'thing', of: 'light', does: 'burst', by: ['v_khep_lamp_a'], r: 4.4, min: 2, rest: 20, says: ['You turn the mirror. They burn'] } }, { says: ['The ball has broken. Everybody in it comes out', 'He has shut himself in the shell'] });
