// The war bands: goblins, kobolds and goat-men. They have no land of their own; they come through other people's (guests.js says whose). Bodies: tools/borrow/bandbook.py.
// Goblins take, or burn what they cannot take. Kobolds were here first, and lower down. The goat-men come when somebody has called, and nobody will say who it was.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js';
const IRON = { c: [.62, .64, .68], d: [.12, .12, .14] }, PITCH = { c: [1.0, .46, .12], d: [.12, .06, .03] }, FAT = { c: [1.0, .78, .40], d: [.30, .20, .08] };
export const DEEDS = acts({
  band_grab: { shape: 'dash', of: 'coins', l: 6.5, w: .8, v: 12, tell: .65, dmg: .8, bleed: 1, stay: 0, clip: 'cast' },                                    // past you, and something of yours goes along
  band_prod: { shape: 'line', of: 'iron', l: 5.5, w: .6, v: 16, tell: .7, dmg: 1, bleed: 1, ...IRON, clip: 'cast' },                                     // from behind the door. It is a good door
  band_tax: { shape: 'round', of: 'metal', r: 3.0, tell: 1.05, dmg: 1.2, knock: 8, stun: .5, clip: 'cast' },                                                // everybody pays, says the hat
  band_barn: { shape: 'lob', of: 'fire', n: 3, r: 1.1, R: 1.8, high: 3, tell: .9, dmg: .8, burn: 1, stay: 2.4, ...PITCH, clip: 'cast' },                   // it was cold, he says
  band_volley: { shape: 'bolt', of: 'wood', n: 3, fan: 16, v: 13, l: 9, tell: .75, dmg: .7, bleed: 1, clip: 'cast' },                                      // he has more of them than you have places
  band_reading: { shape: 'curse', of: 'teeth', r: 1.7, stay: 5, tell: 1.0, dmg: .7, weaken: 25, clip: 'cast' },                                              // she has read it, and she is sorry
  band_knock: { shape: 'dash', of: 'wood', l: 9, w: 1.4, v: 8.5, tell: 1.0, dmg: 1.4, knock: 11, stun: .5, stay: 0, clip: 'cast' },                          // he has the key with him
  band_colours: { shape: 'ward', of: 'cloth', less: .30, stay: 5, n: 5, tell: 1, clip: 'cast' },                                                              // it was a tablecloth. They would die for it, and do
  band_drip: { shape: 'orbit', of: 'wax', n: 3, R: 2.2, stay: 3.6, tell: .8, dmg: .6, burn: 1, ...FAT, clip: 'cast' },                                       // six candles, and he has to look at you to see you
  band_undermine: { shape: 'dive', of: 'stone', r: 1.6, v: 7, under: 1.1, tell: .75, dmg: 1.1, stun: .3 },                                                    // the short way is always down
  band_shut: { shape: 'wall', of: 'wood', w: 4.2, thick: .6, stay: 3.5, tell: .85, dmg: .8, knock: 4, clip: 'cast' },                                         // closed, says the door
  band_fuses: { shape: 'trap', of: 'coals', n: 3, r: 1.3, R: 2.8, stay: 6, tell: .8, dmg: 1.1, burn: 1, knock: 5, ...PITCH, clip: 'cast' },                  // three small ones. He has kept the big one on
  band_harvest: { shape: 'cross', of: 'iron', l: 5.5, w: .9, tell: 1.0, dmg: 1.2, bleed: 1, ...IRON, clip: 'cast' },                                          // once along and once across, as one cuts a loaf
  band_piping: { shape: 'ring', of: 'smoke', r: 7, v: 5, gaps: 3, wide: 1, tell: 1.0, dmg: .7, fear: 1, clip: 'cast' },                                       // it is a tune from before there were feet
  band_gild: { shape: 'leap', of: 'metal', r: 2.4, l: 7, high: 2.4, tell: .95, dmg: 1.4, knock: 8, quake: .5, clip: 'cast' },                                 // they prayed to him for a while. It did not help them
  band_grace: { shape: 'trio', of: 'light', l: 7, w: .7, fan: 30, v: 15, tell: .9, dmg: .9, clip: 'cast' },                                                    // he stood in the temple so long that some of it came off on him
  band_basket: { shape: 'mend', of: 'blood', k: .26, n: 3, tell: 1.05, clip: 'cast' },                                                                         // she has brought something for everybody
});
export const FOES = foes({
  band_snatcher: { name: 'Toll Snatcher', role: 'runner', acts: ['band_grab'], voice: 'band_snatcher', life: .9, r: .42 },
  band_pike: { name: 'Borrowed Plate', role: 'guard', acts: ['band_prod'], voice: 'band_pike', r: .52 },
  band_bailiff: { name: "The Tin King's Bailiff", role: 'heavy', acts: ['band_tax'], voice: 'band_bailiff', r: .70, life: 1.2 },
  band_burner: { name: 'Barn Burner', role: 'caster', acts: ['band_barn'], voice: 'band_burner', glow: ['fire', .3], r: .48 },
  band_javeliner: { name: 'Stovepipe Spearman', role: 'caster', acts: ['band_volley'], voice: 'band_javeliner', life: .9, r: .44 },
  band_toothreader: { name: 'Tooth Reader', role: 'caster', acts: ['band_reading'], voice: 'band_toothreader', glow: ['poison', .25], life: 1.1, r: .44 },
  band_knocker: { name: 'Door Knocker', role: 'bruiser', acts: ['band_knock'], voice: 'band_knocker', r: .74, life: 1.2 },
  band_standard: { name: 'Banner Rat', role: 'guard', acts: ['band_colours'], voice: 'band_standard', r: .52 },
  band_wick: { name: 'Wick', role: 'swarm', acts: ['band_drip'], voice: 'band_wick', glow: ['fire', .25], life: 1.3, r: .40 },
  band_tunneler: { name: 'Cellar Knock', role: 'ambusher', acts: ['band_undermine'], voice: 'band_tunneler', r: .50 },
  band_doorman: { name: 'The Doorman', role: 'guard', acts: ['band_shut'], voice: 'band_doorman', r: .60, life: 1.2 },
  band_fuse: { name: 'Short Fuse', role: 'grunt', acts: ['band_fuses'], voice: 'band_fuse', glow: ['fire', .25], r: .54 },
  band_nightram: { name: 'Night Ram', role: 'bruiser', acts: ['band_harvest'], voice: 'band_nightram', r: .74, blood: 1.3 },
  band_piper: { name: 'The Pied Buck', role: 'caster', acts: ['band_piping'], voice: 'band_piper', life: 1.2, r: .60 },
  band_gilded: { name: 'The Gilded Buck', role: 'heavy', acts: ['band_gild'], voice: 'band_gilded', r: .90, life: 1.5, blood: 1.4 },
  band_templebuck: { name: 'Temple Buck', role: 'guard', acts: ['band_grace'], voice: 'band_templebuck', r: .70 },
  band_nanny: { name: 'Nanny', role: 'healer', acts: ['band_basket'], voice: 'band_nanny', r: .62, life: 1.1, blood: 1.2 },
}, DEEDS);
export const moves = people({
  band_snatcher: { gait: 'scuttle', idle: 'twitch', R: 'dagger', atk: 'flick', atk2: 'kick', cast: 'hunch+pounce@.84', weight: 0, feel: 'lithe', hurts: 'light', rise: 'claw/1.2' },
  band_pike: { gait: 'march', idle: 'guard', R: 'staff', L: 'shield', atk: 'thrust', atk2: 'thump+~hook@.54', cast: 'gather+drive@.9', weight: 0, feel: 'iron', hurts: 'heavy', rise: 'drag', falls: 'B4 B2,F F3,S2 S3' },
  band_bailiff: { gait: 'stride', idle: 'proud', R: 'mace', atk: 'chop', atk2: 'hew+twin2@.66', cast: 'flex+chop@1.0', weight: 1, feel: 'iron', hurts: 'heavy', rise: 'heave' },
  band_burner: { gait: 'lurch', idle: 'lean', R: 'torch', atk: 'flick', atk2: 'butt', cast: 'heave+toss@.84', weight: 0, feel: 'loose', hurts: 'load', rise: 'drag' },
  band_javeliner: { gait: 'prowl', idle: 'watch', R: 'spear', atk: 'ward+drive@.45', atk2: 'knee', cast: 'flick+fling@.7', weight: 0, feel: 'loose', hurts: 'light', rise: 'claw/1.4' },
  band_toothreader: { gait: 'totter', idle: 'pray', R: 'staff', atk: 'sweep', atk2: 'shove', cast: 'gather+beckon@.9', weight: 0, feel: 'lax', hurts: 'stiff', rise: 'plank', hangs: [[['hngA1', 'hngA2'], [0, -.20, 0], { drag: 5, stiff: .6, grav: 14, wind: .05 }]] },
  band_knocker: { gait: 'burden', idle: 'heavy', R: 'shoulder', atk: 'butt', atk2: 'exalt+quake@.9', cast: 'roar+drive@.9', weight: 1, feel: 'heavy', hurts: 'load', rise: 'heave', falls: 'B4 B2,F F3,S2 S3', lay: { cast: { keys: [[0, {}], [.7, { spine: [-10, 0, 0], chest: [-16, 0, 0] }], [.9, { spine: [-22, 0, 0], chest: [-34, 0, 0] }], [1.1, { spine: [-16, 0, 0], chest: [-24, 0, 0] }], [1.5, {}]] } } },
  band_standard: { gait: 'march', idle: 'bristle', R: 'axe', atk: 'hew', atk2: 'kick', cast: 'exalt+warcry@.9', weight: 0, feel: 'iron', hurts: 'light', rise: 'claw' },
  band_wick: { gait: 'skip', idle: 'crouch', R: 'dagger', atk: 'flick+~jab@.39', atk2: 'bite', cast: 'scoop+twirl@.72', weight: 0, feel: 'lithe', hurts: 'light', rise: 'claw/1.2', hangs: [[['hngA1', 'hngA2'], [0, -.20, 0], { drag: 5, stiff: .6, grav: 14, wind: .05 }]], falls: 'B4 B,F3 F5,S2 S' },
  band_tunneler: { gait: 'stalk', idle: 'weary', R: 'pick', atk: 'chop', atk2: 'hook', cast: 'uplift+sunder@.7', weight: 1, feel: 'heavy', hurts: 'load', rise: 'heave', falls: 'B4 B,F F4,S3 S2' },
  band_doorman: { gait: 'wade', idle: 'guard', R: 'axe', L: 'shield', atk: 'chop', atk2: 'shoulder+~hook@.6', cast: 'thump+quake@.8', weight: 1, feel: 'heavy', hurts: 'heavy', rise: 'drag', falls: 'B4 B2,F F3,S2 S3' },
  band_fuse: { gait: 'stagger', idle: 'twitch', R: 'torch', atk: 'lash', atk2: 'thump+quake@.8', cast: 'scoop+toss@.8', weight: 0, feel: 'loose', hurts: 'crawl', rise: 'drag' },
  band_nightram: { gait: 'stride', idle: 'heavy', R: 'greataxe', atk: 'mow', atk2: 'split', cast: 'round+cleave@.95', weight: 2, feel: 'heavy', hurts: 'heavy', rise: 'heave' },
  band_piper: { gait: 'stride', idle: 'calm', R: 'staff', atk: 'round+hew@.62', atk2: 'knee', cast: 'brood+exalt@.9', weight: 1, feel: 'calm', hurts: 'stiff', rise: 'throne/2.2', walk: 'great/walk', run: 'great/run', rest: .95 },
  band_gilded: { gait: 'wade', idle: 'proud', R: 'maul', atk: 'split', atk2: 'sweep', cast: 'gather+crush@.95/1.3', weight: 2, feel: 'heavy', hurts: 'heavy', rise: 'throne' },
  band_templebuck: { gait: 'march', idle: 'watch', R: 'staff', L: 'shield', atk: 'ward+drive@.63', atk2: 'gather+~hook@.58', cast: 'heave+quake@.98', weight: 1, feel: 'iron', hurts: 'heavy', rise: 'plank' },
  band_nanny: { gait: 'limp', idle: 'sway', R: 'censer', atk: 'lash', atk2: 'butt', cast: 'scoop+unearth@1.0', weight: 1, feel: 'loose', hurts: 'load', rise: 'claw', hangs: [[['hngA1', 'hngA2'], [0, -.22, 0], { drag: 5, stiff: .6, grav: 14, wind: .05 }]] },
});
export const VOICES = voices({
  band_snatcher: 'rat high quick metal', band_pike: 'man shrill rough chain', band_bailiff: 'man deep rough loud metal', band_burner: 'man high rough fire', band_javeliner: 'rat rough quick wood', band_toothreader: 'crone high dry bone', band_knocker: 'boar deep rough wood',
  band_standard: 'man shrill loud dry', band_wick: 'snake high quick fire', band_tunneler: 'snake low rough stone', band_doorman: 'snake deep slow wood', band_fuse: 'snake shrill rough fire', band_nightram: 'beast deep rough blood', band_piper: 'beast hollow soft breath',
  band_gilded: 'beast deep loud slow metal', band_templebuck: 'beast low clean slow bell', band_nanny: 'beast high rough wet',
});
