// Who hangs in the Hanged Fleet, and has come down for a moment: a bare draft, three and the admiral.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, ghost, crawler } from '../../anim/quickbeasts.js';
const ROPE = { c: [.86, .74, .50], d: [.36, .29, .18] };
export const DEEDS = acts({
  halyard_vote: { shape: 'dash', of: 'cloth', l: 6, w: .8, v: 12, tell: .9, dmg: .75, c: [.36, .46, .80] },
  halyard_noose: { shape: 'hook', of: 'chains', l: 7, w: .7, tell: 1.05, dmg: .8, clip: 'cast' },
  halyard_shot: { shape: 'bolt', of: 'iron', n: 5, fan: 30, v: 10, l: 9, tell: 1.0, dmg: .7 },
  halyard_hawser: { shape: 'trio', of: 'hair', l: 9, w: .7, fan: 32, tell: 1.15, dmg: .85, clip: 'cast', ...ROPE },
  halyard_company: { shape: 'rain', of: 'bone', how: 'strew', n: 8, r: 1.2, R: 6, gap: .2, tell: 1.2, dmg: .85, clip: 'cast' },
  halyard_knots: { shape: 'spots', of: 'hair', how: 'spiral', n: 9, r: 1.15, R: 5, gap: .12, tell: 1.2, dmg: .85, clip: 'cast', ...ROPE },
});
export const FOES = foes({
  v_halyard_mutineer: { name: 'Mutineer', role: 'grunt', acts: ['halyard_vote'], voice: 'halyard_mutineer', blow: .58, r: .5 },
  v_halyard_wraith: { name: 'Noose Wraith', role: 'caster', acts: ['halyard_noose'], voice: 'halyard_wraith', blow: .56, r: .5 },
  v_halyard_gun: { name: 'Rat Gun', role: 'bruiser', acts: ['halyard_shot'], voice: 'halyard_gun', blow: .58, r: .75 },
  v_halyard_admiral: { name: 'The Admiral of Rope', title: 'There is a uniform, and there is rope', role: 'guardian', acts: ['halyard_hawser', 'halyard_company', 'halyard_knots'], stages: [0, 1, 2], r: 1.0, voice: 'halyard_admiral', stands: 18, blow: .74 },
}, DEEDS);
export const moves = people({
  v_halyard_mutineer: { gait: 'puppet', idle: 'sag', R: 'sword', atk: 'hew', atk2: 'stab', cast: 'lunge', weight: 0, feel: 'loose', hurts: 'whip', rise: 'plank' },
  v_halyard_admiral: { gait: 'march', idle: 'proud', R: 'whip', L: 'whip', atk: 'flick', atk2: '~sweep', cast: 'raise', weight: 2, feel: 'loose', hurts: 'whip', boss: 1, skirt: 1, rise: 'plank' },
}, quick({ v_halyard_wraith: ghost({ temper: 'calm', speed: 3.4, atk: 'claw', atk2: 'pass', cast: 'gather' }), v_halyard_gun: crawler({ like: 'crab', temper: 'twitchy', speed: 3.6, weight: 1, atk: 'bite', atk2: 'slam', cast: 'spit' }) }));
export const VOICES = voices({ halyard_mutineer: 'man dry hollow breath', halyard_wraith: 'ghost low slow soft wood', halyard_gun: 'rat shrill quick loud metal', halyard_admiral: 'giant dry deep slow wood wind' });
export const ONLY = rule({ pins: { kind: 'thing', of: 'chains', does: 'stun', by: ['v_halyard_gallows'], n: 8, r: 3.6, min: 2, rest: 18, last: 2.4, says: ['You pull the pin. One comes down, and they go up'] } }, { says: ['He is in the rigging, and his company comes down', 'He comes undone. It is one line, and it has knots'] });
