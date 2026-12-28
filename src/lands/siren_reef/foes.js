// Who sings on the Siren Reef, and who came to listen: a bare draft, three and the choir itself.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, rooted, roller, blob } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  siren_arm: { shape: 'line', of: 'brine', l: 5.5, w: .6, tell: .9, dmg: .75, slow: 25 },
  siren_note: { shape: 'suck', of: 'light', on: 1, r: 3.2, dur: 1.2, pull: 4, tell: 1.1, dmg: .75, c: [.5, 1.6, 1.4], d: [.1, .4, .4], edge: [.6, 2.2, 1.9] },
  siren_spines: { shape: 'bolt', of: 'bone', n: 10, fan: 360, v: 8, l: 6, tell: 1.0, dmg: .65, c: [.72, .42, .95], d: [.24, .10, .36] },
  siren_round: { shape: 'ring', of: 'water', r: 8, v: 5, gaps: 3, wide: 50, tell: 1.25, dmg: .85, clip: 'cast' },
  siren_growth: { shape: 'spots', of: 'thorns', how: 'chase', n: 6, r: 1.3, gap: .28, tell: 1.15, dmg: .8, clip: 'cast', c: [1.0, .42, .32], d: [.42, .12, .16] },
  siren_breath: { shape: 'cone', of: 'brine', r: 6, tell: 1.3, dmg: 1.0, clip: 'cast', knock: 6 },
});
export const FOES = foes({
  v_siren_suitor: { name: 'Drowned Suitor', role: 'grunt', acts: ['siren_arm'], voice: 'siren_suitor', blow: .58, r: .5 },
  v_siren_throat: { name: 'Siren', role: 'caster', acts: ['siren_note'], voice: 'siren_throat', blow: .54, r: .7 },
  v_siren_ball: { name: 'Spine Ball', role: 'runner', acts: ['siren_spines'], voice: 'siren_ball', blow: .58, r: .7 },
  v_siren_choir: { name: 'The Choir Below', title: 'Twenty throats, and one breath between them', role: 'guardian', acts: ['siren_round', 'siren_growth', 'siren_breath'], stages: [0, 1, 2], r: 1.7, voice: 'siren_choir', stands: 18, blow: .74 },
}, DEEDS);
export const moves = people({
  v_siren_suitor: { gait: 'stagger', idle: 'sway', R: 'low', atk: 'hook', atk2: '~claw', cast: 'push', weight: 0, feel: 'lax', hurts: 'whip', die: 'knees' },
}, quick({ v_siren_throat: rooted({ like: 'pod', temper: 'calm', atk: 'lash', atk2: 'bite', cast: 'gape' }), v_siren_ball: roller({ like: 'ball', temper: 'mad', speed: 4.4, atk: 'ram', atk2: 'spin', cast: 'shake' }), v_siren_choir: blob({ like: 'heap', temper: 'heavy', weight: 1, speed: 2.6, atk: 'slap', atk2: 'fall', cast: 'boil' }) }));
export const VOICES = voices({ siren_suitor: 'man wet soft low sobbing', siren_throat: 'woman high clean wet glass', siren_ball: 'stone high dry quick bone', siren_choir: 'choir deep wet loud slow water' });
export const ONLY = rule({ song: { kind: 'wind', of: 'light', c: [.5, 1.6, 1.4], d: [.1, .4, .4], edge: [.6, 2.2, 1.9], every: 34, push: 1.7, by: ['v_siren_rope'], says: ['They are singing. To a rope!', 'Do not let go', ''] } }, { says: ['Two songs now, and one rope', 'It draws breath. The pools run dry'] });
