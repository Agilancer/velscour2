// Who is about in the Great Hunt of the Fen: a bare draft, three and the Mother.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, crawler } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  mire_root: { shape: 'spot', of: 'roots', r: 1.3, tell: .85, dmg: .7 },
  mire_tufts: { shape: 'cone', of: 'hair', r: 3.6, tell: .9, dmg: .75, slow: 25 },
  mire_gallop: { shape: 'dash', of: 'water', l: 9, w: 1.1, v: 11, tell: .95, dmg: .85, knock: 4 },
  mire_tilt: { shape: 'dash', of: 'mud', l: 11, w: 1.7, v: 10, tell: 1.3, dmg: 1.05, knock: 7, quake: .6, clip: 'cast', same: 'both are something heavy that runs' },
  mire_terraces: { shape: 'spots', of: 'spores', how: 'spiral', n: 9, R: 6, r: 1.2, gap: .16, tell: 1.15, dmg: .85, clip: 'cast', c: [.92, .36, .16], d: [.30, .10, .05] },
  mire_under: { shape: 'ring', of: 'mud', r: 8, v: 5.2, gaps: 3, wide: 50, tell: 1.3, dmg: .9, clip: 'cast' },
});
export const FOES = foes({
  v_mire_spawn: { name: 'Bogwood Spawn', role: 'swarm', acts: ['mire_root'], voice: 'mire_spawn', blow: .62, r: .5 },
  v_mire_cotton_woman: { name: 'Cotton Woman', role: 'ambusher', acts: ['mire_tufts'], voice: 'mire_cotton', blow: .64 },
  v_mire_pony: { name: 'The Long Pony', role: 'runner', acts: ['mire_gallop'], voice: 'mire_pony', blow: .62, r: .7, life: 1.3 },
  v_mire_mother: { name: 'The Mire Mother', title: 'She is the island. Somebody has woken her', role: 'guardian', acts: ['mire_tilt', 'mire_terraces', 'mire_under'], stages: [0, 1, 2], r: 1.6, voice: 'mire_mother', stands: 18, blow: .80 },
}, DEEDS);
export const moves = people({ v_mire_cotton_woman: { gait: 'glide', idle: 'sway', R: 'claws', L: 'claws', atk: 'claw', atk2: 'rake', cast: 'spread', weight: 0, feel: 'ghost', skirt: 1, hurts: 'whip', rise: 'claw' } }, quick({
  v_mire_spawn: crawler({ like: 'altar', temper: 'twitchy', speed: 3.8, atk: 'bite', atk2: 'slam', cast: 'drum', rise: 'ground' }), v_mire_pony: quad({ like: 'horse', temper: 'mad', speed: 5, atk: 'stomp', atk2: 'bite', cast: 'stamp', hangs: [[['hngtress1', 'hngtress2', 'hngtress3', 'hngtress4'], { stiff: 7, grav: 1, drag: 4, wind: .7, max: 64 }]] }), v_mire_mother: quad({ like: 'bear', temper: 'heavy', weight: 1, speed: 3.4, atk: 'swipe', atk2: 'stomp', cast: 'howl', rise: 'ground' }),
}));
export const VOICES = voices({ mire_spawn: 'wood wet quick high', mire_cotton: 'woman high dry soft wind', mire_pony: 'horse wet low sobbing', mire_mother: 'beast deep wet loud slow old' });
export const ONLY = rule({ hunt: { kind: 'beast', of: 'mud', says: ['That hill was not there before', 'The well is warm', 'The ground has got up!'] } }, { says: ['She shakes herself, and things grow', 'She lies down over the hole'] });
