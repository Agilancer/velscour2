// Who is about in the Bone Wastes: a bare draft, three and the tenant.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, worm, blob } from '../../anim/quickbeasts.js';
const MARROW = { c: [1.1, 1.2, .40], d: [.26, .27, .10], edge: [1.7, 2.0, .5] };
export const DEEDS = acts({
  carcass_gaol: { shape: 'spot', of: 'ribs', r: 1.3, tell: 1.0, dmg: .65, stun: .5 },
  carcass_under: { shape: 'dive', of: 'blood', r: 1.2, v: 7, under: 1.1, tell: .8, dmg: .7 },
  carcass_crutch: { shape: 'cone', of: 'feathers', r: 4.2, tell: .95, dmg: .75, knock: 3 },
  carcass_windows: { shape: 'spots', of: 'bone', how: 'chase', n: 6, r: 1.25, gap: .28, tell: 1.15, dmg: .85, clip: 'cast' },
  carcass_walks: { shape: 'ring', of: 'ash', r: 8.5, v: 5.2, gaps: 3, wide: 52, tell: 1.3, dmg: .9, quake: .6, clip: 'cast' },
  carcass_shell: { shape: 'path', of: 'flesh', l: 11, w: 1.1, v: 8, bend: .6, stay: 2.5, tell: 1.15, dmg: .85, slow: 30, clip: 'cast', ...MARROW },
});
export const FOES = foes({
  v_carcass_worm: { name: 'Marrow Worm', role: 'swarm', acts: ['carcass_under'], voice: 'carcass_worm', blow: .56, r: .5, blood: 1.3 },
  v_carcass_cage: { name: 'Shut Ribcage', role: 'guard', acts: ['carcass_gaol'], voice: 'carcass_cage', blow: .58, r: .65, blood: .5 },
  v_carcass_vulture: { name: 'Undertaker Vulture', role: 'bruiser', acts: ['carcass_crutch'], voice: 'carcass_vulture', blow: .60, r: .6 },
  v_carcass_tenant: { name: "The Ossuary Pyramid's Tenant", title: 'Five storeys, and somebody soft lives in them', role: 'guardian', acts: ['carcass_windows', 'carcass_walks', 'carcass_shell'], stages: [0, 1, 2], r: 1.7, voice: 'carcass_tenant', stands: 18, blow: .76 },
}, DEEDS);
export const moves = people({
  v_carcass_vulture: { gait: 'limp', idle: 'crouch', R: 'staff', L: 'swing', atk: 'butt', atk2: 'sweep', cast: 'spread', weight: 1, feel: 'loose', hurts: 'light', skirt: 1 },
}, quick({
  v_carcass_cage: crawler({ like: 'spider', temper: 'twitchy', weight: 1, speed: 3.4, atk: 'slam', atk2: 'stab', cast: 'drum' }), v_carcass_worm: worm({ like: 'leech', temper: 'mad', speed: 3.8, atk: 'strike', atk2: 'lash', cast: 'spit' }), v_carcass_tenant: blob({ like: 'bones', temper: 'heavy', weight: 1, speed: 2.6, atk: 'slap', atk2: 'fall', cast: 'burst' }),
}));
export const VOICES = voices({ carcass_worm: 'slime high wet quick blood', carcass_cage: 'wood dry hollow quick bone', carcass_vulture: 'bird deep dry old breath', carcass_tenant: 'giant deep hollow slow loud bone' });
export const ONLY = rule({ home: { kind: 'dead', of: 'bone', does: 'rise', odds: .22, calls: 'v_carcass_worm', from: ['v_carcass_cage', 'v_carcass_vulture'], says: ['His bones have got up without him'] } }, { says: ['The house stands up, and walks', 'It has come out. It is looking for somewhere else to live'] });
