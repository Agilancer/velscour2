// Who has come aboard the Dawnwake: a bare draft, three and the captain.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, ghost } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  keel_plank: { shape: 'line', of: 'wood', l: 6, w: .8, v: 18, tell: 1.0, dmg: .9, knock: 5 },
  keel_scrub: { shape: 'cone', of: 'brine', r: 3.4, tell: .85, dmg: .65, slow: 25 },
  keel_drop: { shape: 'leap', of: 'cloth', r: 1.4, l: 7, high: 3, tell: .9, dmg: .8, c: [.44, .58, .92], d: [.10, .16, .30] },
  keel_broadside: { shape: 'rain', of: 'iron', how: 'row', n: 8, R: 6, r: 1.1, gap: .14, tell: 1.2, dmg: .9, clip: 'cast' },
  keel_marrow: { shape: 'dash', of: 'bone', l: 9, w: 1.2, v: 13, tell: 1.1, dmg: 1.0, knock: 6, clip: 'cast' },
  keel_crossfire: { shape: 'cross', of: 'fire', l: 10, w: .7, n: 3, gap: .3, tell: 1.25, dmg: .85, burn: .6, clip: 'cast' },
});
export const FOES = foes({
  v_keel_plank: { name: 'Plank Bearer', role: 'bruiser', acts: ['keel_plank'], voice: 'keel_plank', blow: .58, r: .6 },
  v_keel_wraith: { name: 'Deck Wraith', role: 'grunt', acts: ['keel_scrub'], voice: 'keel_wraith', blow: .56, r: .5 },
  v_keel_topman: { name: 'Topman', role: 'ambusher', acts: ['keel_drop'], voice: 'keel_topman', blow: .58, r: .5 },
  v_keel_marrow: { name: 'Captain Marrow', title: 'So full of holes that one can read by him', role: 'guardian', acts: ['keel_broadside', 'keel_marrow', 'keel_crossfire'], stages: [0, 1, 2], r: 1.0, voice: 'keel_marrow', glow: ['fire', .3], stands: 18, blow: .74 },
}, DEEDS);
export const moves = people({
  v_keel_plank: { gait: 'burden', idle: 'heavy', R: 'cleaver', atk: 'chop', atk2: 'bash', cast: 'slam', weight: 1, feel: 'heavy', hurts: 'load' },
  v_keel_topman: { gait: 'scuttle', idle: 'twitch', R: 'hook', L: 'hook', atk: 'rake', atk2: '~hew', cast: 'leap', weight: 0, feel: 'lithe', hurts: 'whip', rise: 'drag' },
  v_keel_marrow: { gait: 'march', idle: 'proud', R: 'sword', L: 'swing', atk: '~heave+~war1@1.03', atk2: 'knee+war2@.83', cast: 'call', weight: 2, feel: 'iron', hurts: 'heavy', boss: 1, skirt: 1, rise: 'plank', falls: 'B B3,F F4,S3 S2' },
}, quick({ v_keel_wraith: ghost({ temper: 'heavy', speed: 3, atk: 'claw', atk2: 'reach', cast: 'gather' }) }));
export const VOICES = voices({ keel_plank: 'man deep rough slow wood', keel_wraith: 'ghost low wet soft water', keel_topman: 'man high dry quick wind', keel_marrow: 'giant hollow loud rough bone fire' });
export const ONLY = rule({ guns: { kind: 'thing', of: 'smoke', does: 'sweep', by: ['v_keel_gun'], n: 9, r: 5.5, min: 2, rest: 16, good: [.35, 1.2, .7], edge: [2.6, 1.5, .6], says: ['Your gun. Their problem'] } }, { says: ['He breaks his own leg for you, and drinks it', 'Both ships are firing. He gave the order'] });
