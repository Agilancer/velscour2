// Whoever the forest has eaten, put together again: how they stand, go and fall, what each of them does that nobody else does, and how they sound. And the two at the end, of whom one is inside the other.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, quad, roller } from '../../anim/quickbeasts.js';
const SAP = { c: [1.9, 1.02, .24], d: [.50, .20, .04], edge: [2.9, 1.35, .28] }, RED = { c: [.62, .28, .16], d: [.22, .08, .045], edge: [2.8, .95, .26] };
export const DEEDS = acts({
  heart_splint: { shape: 'trio', of: 'wood', l: 6.5, w: .8, tell: .8, dmg: .95, bleed: 1, ...RED },                                                       // his arm goes into the floor and comes up in three places
  heart_hymn: { shape: 'orbit', of: 'light', n: 5, tell: .9, dmg: .8, stay: 5, ...SAP },                                                                          // three mouths, one note, and it goes round them
  heart_grasp: { shape: 'leap', of: 'roots', r: 1.3, tell: .65, dmg: .9, ...RED },                                                                       // it closes
  heart_roll: { shape: 'dash', of: 'stone', l: 10, w: 1.5, v: 9, tell: .95, dmg: 1.25, knock: 6, ...RED },                                               // a wedding, downhill
  heart_antler: { shape: 'seek', of: 'thorns', n: 2, tell: .8, dmg: .95, ...RED },                                                                       // he takes one off and gives it to you
  heart_fell: { shape: 'line', of: 'wood', l: 11, w: 1.9, tell: 1.05, dmg: 1.6, quake: .7, stay: 1.4, clip: 'atk', ...RED },                              // as one fells a tree: from above, once
  heart_ring: { shape: 'wall', of: 'roots', w: 8, thick: 1.0, tell: 1.0, dmg: 1.1, stay: 4.5, clip: 'cast', ...RED },                                               // roots come up behind you and stay
  heart_bleed: { shape: 'spots', of: 'metal', ...SAP, n: 7, R: 5.5, r: 1.35, gap: .16, tell: 1.05, dmg: 1.05, clip: 'atk2' },   // he strikes himself, and it is not blood
  heart_comb: { shape: 'cross', of: 'hair', l: 10, w: .9, n: 2, gap: .5, tell: .9, dmg: 1.1, clip: 'cast', ...RED },                                             // she lets her hair down, in four directions
  heart_mend: { shape: 'call', of: 'flesh', call: ['v_heart_grub', 3], most: 6, tell: 1.0, clip: 'cast', ...RED },                                         // she has some hands left over
  heart_thread: { shape: 'beam', of: 'silk', l: 12, w: .7, sweep: 110, tell: 1.0, dmg: 1.2, clip: 'atk2', ...SAP },                                         // a thread of sap from her finger, drawn across the room
  heart_swallow: { shape: 'pool', of: 'oil', r: 3.0, tell: 1.1, dmg: .7, stay: 5, slow: 45, clip: 'cast', ...SAP },                                             // the floor opens its mouth a little
});
export const FOES = foes({
  v_heart_graft: { name: 'Graftling', role: 'grunt', acts: ['heart_splint'], voice: 'heart_graft', hits: ['atk', 'atk2'], life: .9, blow: .72 },
  v_heart_choir: { name: 'Three Who Agree', role: 'caster', acts: ['heart_hymn'], voice: 'heart_choir', life: 1.2, blow: .8, pace: .8, r: .6 },
  v_heart_grub: { name: 'Rootling', role: 'swarm', acts: ['heart_grasp'], voice: 'heart_grub', r: .45, blow: .74, blood: .6 },
  v_heart_burl: { name: 'Burl', role: 'heavy', acts: ['heart_roll'], voice: 'heart_burl', r: .85, blow: .8 },
  v_heart_hart: { name: 'The Wrong Stag', role: 'runner', acts: ['heart_antler'], voice: 'heart_hart', r: .7, life: 1.15, blow: .76 },
  v_heart_warden: { name: 'The Heartwood Warden', title: 'He came to cut it down, and they have come to an arrangement', role: 'guardian', acts: ['heart_fell', 'heart_bleed', 'heart_ring'], stages: [0, 0, 1], tall: 1.0, r: 1.1, voice: 'heart_warden', stands: 22, blow: .74 },
  v_heart_witch: { name: 'The Witch of the Wood', title: 'It was not him who swung the axe', role: 'guardian', acts: ['heart_comb', 'heart_thread', 'heart_mend', 'heart_swallow'], stages: [0, 0, 1, 2], tall: 1.0, r: 1.0, voice: 'heart_witch', stands: 22, blow: .72 },
}, DEEDS);
export const moves = people({
  v_heart_graft: { gait: 'limp', idle: 'twitch', R: 'low', atk: 'chop', atk2: 'claw', cast: 'slam', weight: 1, feel: 'loose', hurts: 'whip', rise: 'claw', die: 'side' },
  v_heart_choir: { gait: 'glide', idle: 'sway', arms2: 1, R: 'free', L: 'free', atk: 'slam', atk2: 'backhand', cast: 'summon', weight: 2, skirt: 1, hurts: 'stiff', rise: 'heave', die: 'front' },
  v_heart_warden: { gait: 'march', idle: 'heavy', R: 'greataxe', boss: 1, atk: 'split', atk2: 'slam', cast: 'kneel', weight: 2, feel: 'iron', skirt: 1, hurts: 'heavy', rise: 'heave' },
  v_heart_witch: { gait: 'stalk', idle: 'sway', arms2: 1, boss: 1, R: 'low', L: 'low', atk: 'rake', atk2: 'sweep', cast: 'spread', weight: 1, feel: 'ghost', skirt: 1, hangs: ['L', 'R', 'M'].map((q) => ({ bones: [1, 2, 3, 4].map((i) => 'hng' + q + i), tip: [0, -.34, -.06], stiff: 5, grav: 7, drag: 4, wind: .35, fly: .10, wall: 'back', pad: .20 })), hurts: 'whip', rise: 'claw' },
}, quick({
  v_heart_grub: crawler({ like: 'hand', temper: 'twitchy', atk: 'pounce', atk2: 'stab', cast: 'drum', rise: 'ground', speed: 4.4 }),
  v_heart_burl: roller({ like: 'ball', temper: 'heavy', atk: 'ram', atk2: 'crush', cast: 'shake', rise: 'ground' }),
  v_heart_hart: quad({ like: 'stag', temper: 'mad', atk: 'gore', atk2: 'stomp', cast: 'stamp', rise: 'ground' }),
}));
export const VOICES = voices({ heart_graft: 'man wet low slow bone', heart_choir: { kind: 'choir', pitch: .8, with: ['wind', 'wood'] }, heart_grub: 'insect quick wet high', heart_burl: 'stone deep hollow wood', heart_hart: 'beast old hollow bone', heart_warden: { kind: 'giant', pitch: .72, with: ['wood', 'metal', 'bone'] }, heart_witch: { kind: 'crone', pitch: .9, with: ['wind', 'choir', 'wood'] } });
