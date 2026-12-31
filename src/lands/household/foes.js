// The household: whoever kept a great house running and has not been told that it is over. They have no land of their own; one meets them in halls, cellars and chapels that had a master once (guests.js says which). Bodies: tools/borrow/housebook.py.
// Every one of them is still at work. That is what is wrong with them: the work has gone on without anybody to say enough.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js';
const GREEN = { c: [.55, 1.0, .35], d: [.10, .22, .06] }, WINE = { c: [.60, .10, .14], d: [.16, .02, .03] }, RUST = { c: [.62, .34, .18], d: [.14, .07, .04] }, SILVER = { c: [.86, .90, .98], d: [.24, .26, .32] };
export const DEEDS = acts({
  house_bind: { shape: 'orbit', of: 'pages', n: 5, R: 2.6, stay: 4, tell: .95, dmg: .7, bleed: 1, clip: 'cast' },                                           // his own work, all five volumes
  house_gate: { shape: 'line', of: 'iron', l: 8.5, w: .8, v: 15, tell: .85, dmg: 1.2, knock: 6, clip: 'cast' },                                                 // nobody comes in without a name
  house_wind: { shape: 'ring', of: 'metal', r: 6.5, v: 4.5, gaps: 4, wide: .9, tell: 1.0, dmg: .9, slow: 30, clip: 'cast' },                                   // he winds it, and everybody is late
  house_still: { shape: 'lob', of: 'acid', n: 3, r: 1.2, R: 2, high: 2.8, tell: .9, dmg: .8, poison: 1, stay: 2.6, ...GREEN, clip: 'cast' },                 // the second pressing. The first was for the family
  house_curtsey: { shape: 'dash', of: 'cloth', l: 7.5, w: .7, v: 14, tell: .7, dmg: 1.1, bleed: 1, stay: 0, ...WINE, clip: 'cast' },                          // may she have this one
  house_serve: { shape: 'round', of: 'blood', r: 3.4, tell: 1.15, dmg: 1.3, knock: 8, quake: .5, ...WINE, clip: 'cast' },                                       // dinner is served. It is still warm
  house_hang: { shape: 'wall', of: 'wood', w: 3.6, thick: .5, stay: 3.2, tell: .85, dmg: .8, c: [.78, .60, .24], d: [.24, .15, .05], clip: 'cast' },           // a little to the left, he thinks
  house_mirror: { shape: 'cross', of: 'glass', l: 6, w: .7, tell: 1.0, dmg: 1.1, bleed: 1, ...SILVER, clip: 'cast' },                                           // she is the same lady, from the other side
  house_opus: { shape: 'leap', of: 'flesh', r: 2.2, l: 7, high: 2, tell: .95, dmg: 1.3, knock: 7, quake: .4, clip: 'cast' },                                    // the left half jumps, and the right half goes along
  house_entry: { shape: 'curse', of: 'ink', r: 1.8, stay: 5, tell: .95, dmg: .7, weaken: 25, clip: 'cast' },                                                      // you are on page four hundred and eleven
  house_jars: { shape: 'trap', of: 'glass', n: 3, r: 1.2, R: 2.8, stay: 7, tell: .85, dmg: 1, poison: 1, ...GREEN, clip: 'cast' },                               // mind where you step, she has only just put them out
  house_chain: { shape: 'hook', of: 'chains', l: 8, w: .5, gap: .3, tell: .95, dmg: .9, slow: 40, clip: 'cast' },                                                // back where you belong
  house_whistle: { shape: 'cone', of: 'teeth', r: 5, wide: 62, dur: .9, tell: .95, dmg: .8, fear: 1, clip: 'cast' },                                              // the dogs have been dead for years, and still they come
  house_lesson: { shape: 'pool', of: 'water', r: 1.7, n: 3, stay: 4, tell: .95, dmg: .6, slow: 45, c: [.40, .74, .62], d: [.05, .14, .11], clip: 'cast' },      // turn to the wet page
  house_order: { shape: 'ward', of: 'iron', less: .35, stay: 5, n: 5, tell: 1, clip: 'cast' },                                                                     // the line holds, he says. There has been no line since autumn
  house_brood: { shape: 'seek', of: 'feathers', n: 3, v: 3.2, r: .7, stay: 2.8, tell: .9, dmg: .7, bleed: 1, clip: 'cast' },                                     // she has sent the little ones out to play
  house_sitting: { shape: 'cone', of: 'ink', r: 4.6, wide: 48, dur: .8, tell: .9, dmg: .8, weaken: 15, stay: 2.4, ...WINE, clip: 'cast' },                      // he is out of red
  house_stores: { shape: 'rain', of: 'metal', n: 7, r: 1.05, R: 4.0, gap: .15, tell: 1.05, dmg: .9, stun: .3, ...RUST, clip: 'cast' },                          // everything must go
  house_govern: { shape: 'beam', of: 'light', l: 7, sweep: 70, dur: 1.4, tell: 1.05, dmg: .9, clip: 'cast' },                                                     // too fast, he says, and too loud
  house_stars: { shape: 'spots', of: 'stars', how: 'spiral', n: 8, R: 3.4, r: .9, gap: .10, tell: .95, dmg: .8, clip: 'cast' },                                    // it is written up there. He has only had to pull it down
  house_strike: { shape: 'trio', of: 'metal', l: 7, w: .9, fan: 36, v: 10, tell: 1.05, dmg: 1.2, stun: .4, ...RUST, clip: 'cast' },                              // three o'clock
});
export const FOES = foes({
  house_binder: { name: 'The Binder', role: 'heavy', acts: ['house_bind'], voice: 'house_binder', r: .80 },
  house_captain: { name: 'Captain of the Gate', role: 'guard', acts: ['house_gate'], voice: 'house_captain', r: .66, life: 1.1 },
  house_clockmaker: { name: 'The Clockmaker', role: 'caster', acts: ['house_wind'], voice: 'house_clockmaker', r: .52, blood: .5 },
  house_distiller: { name: 'The Distiller', role: 'caster', acts: ['house_still'], voice: 'house_distiller', glow: ['poison', .3], r: .54 },
  house_duchess: { name: 'The Duchess at Home', role: 'runner', acts: ['house_curtsey'], voice: 'house_duchess', life: 1.3, r: .50, pace: .8 },
  house_feast: { name: 'The Feast That Walks', role: 'heavy', acts: ['house_serve'], voice: 'house_feast', r: .95, life: 1.4, blood: 1.8 },
  house_framer: { name: 'The Framer', role: 'bruiser', acts: ['house_hang'], voice: 'house_framer', r: .54 },
  house_glass: { name: 'The Duchess in the Glass', role: 'ambusher', acts: ['house_mirror'], voice: 'house_glass', life: 1.3, r: .52, pace: .8, blood: .4 },
  house_greatwork: { name: 'The Great Work', role: 'heavy', acts: ['house_opus'], voice: 'house_greatwork', r: .92, life: 1.5, blood: 1.6 },
  house_indexer: { name: 'The Indexer', role: 'caster', acts: ['house_entry'], voice: 'house_indexer', r: .46 },
  house_jarmother: { name: 'Mother of Jars', role: 'heavy', acts: ['house_jars'], voice: 'house_jarmother', glow: ['poison', .25], r: .86, life: 1.1 },
  house_keeper: { name: 'Keeper of the Chains', role: 'heavy', acts: ['house_chain'], voice: 'house_keeper', r: .84, life: 1.2 },
  house_kennelmaster: { name: 'The Kennelmaster', role: 'bruiser', acts: ['house_whistle'], voice: 'house_kennelmaster', r: .76, life: 1.2, blood: 1.3 },
  house_lector: { name: 'The Drowned Lector', role: 'caster', acts: ['house_lesson'], voice: 'house_lector', r: .52 },
  house_marshal: { name: 'The Old Marshal', role: 'guard', acts: ['house_order'], voice: 'house_marshal', r: .78, life: 1.3 },
  house_matron: { name: 'The Matron', role: 'caster', acts: ['house_brood'], voice: 'house_matron', r: .60, life: 1.2 },
  house_painter: { name: 'The Portrait Painter', role: 'caster', acts: ['house_sitting'], voice: 'house_painter', r: .50, blood: 1.2 },
  house_quartermaster: { name: 'The Quartermaster', role: 'heavy', acts: ['house_stores'], voice: 'house_quartermaster', r: .96, life: 1.4, blood: .8 },
  house_regulator: { name: 'The Regulator', role: 'guard', acts: ['house_govern'], voice: 'house_regulator', r: .60, blood: .5 },
  house_starreader: { name: 'The Star Reader', role: 'caster', acts: ['house_stars'], voice: 'house_starreader', r: .54, life: 1.1 },
  house_striker: { name: 'The Hour Striker', role: 'heavy', acts: ['house_strike'], voice: 'house_striker', r: 1.0, life: 1.5, blood: .4 },
}, DEEDS);
export const moves = people({
  house_binder: { gait: 'burden', idle: 'heavy', atk: 'maul', atk2: 'shove', cast: 'gather+open@.9', weight: 2, feel: 'heavy', skirt: 1, hurts: 'load', rise: 'heave' },
  house_captain: { gait: 'march', idle: 'guard', R: 'lance', atk: 'thrust', atk2: 'mow', cast: 'uplift+sunder@.86', weight: 1, feel: 'iron', hurts: 'heavy', rise: 'plank' },
  house_clockmaker: { gait: 'puppet', idle: 'twitch', R: 'mace', atk: 'chop', atk2: 'hook', cast: 'gather+twirl@.9', weight: 0, feel: 'iron', hurts: 'stiff', rise: 'plank' },
  house_distiller: { gait: 'shuffle', idle: 'weary', R: 'ladle', atk: 'sweep', atk2: 'kick', cast: 'scoop+sling@.84', weight: 1, feel: 'lax', hurts: 'light', rise: 'drag', hangs: [['hngA1', [0, -.30, 0], { drag: 5, stiff: .6, grav: 14, wind: .05 }]] },
  house_duchess: { gait: 'stride', idle: 'proud', R: 'blade', atk: 'hopb+~jab@.42', atk2: 'backhand', cast: 'ward+lance@.7', weight: 0, feel: 'lithe', skirt: 1, hurts: 'light', rise: 'throne/1.8' },
  house_feast: { flat: .7, gait: 'wade', idle: 'sag', R: 'cleaver', atk: 'chop', atk2: 'butt', cast: 'exalt+quake@1.05', weight: 2, feel: 'fat', wide: .22, hurts: 'load', rise: 'heave' },
  house_framer: { gait: 'lurch', idle: 'watch', R: 'hammer', atk: 'heave+pommel@.62', atk2: 'bash', cast: 'heave+shove@.82', weight: 1, feel: 'loose', hurts: 'crawl', rise: 'drag' },
  house_glass: { gait: 'glide', idle: 'calm', R: 'sword', atk: 'lunge', atk2: 'sweep', cast: 'exalt+sweep@.92', weight: 0, feel: 'ghost', skirt: 1, hurts: 'stiff', rise: 'plank' },
  house_greatwork: { gait: 'lurch', idle: 'bristle', atk: '~maul', atk2: 'punch', cast: 'hunch+pounce@.95', weight: 2, feel: 'heavy', hurts: 'heavy', rise: 'heave' },
  house_indexer: { gait: 'scuttle', idle: 'pray', R: 'needle', L: 'book', atk: 'flick+~jab@.39', atk2: 'shove', cast: 'gather+flick@.84', weight: 0, feel: 'loose', hurts: 'whip', rise: 'claw' },
  house_jarmother: { flat: .7, gait: 'totter', idle: 'heavy', atk: 'claw', atk2: 'rake', cast: 'scoop+gather@.9', weight: 2, feel: 'fat', wide: .20, hurts: 'load', rise: 'heave' },
  house_keeper: { gait: 'stalk', idle: 'bristle', R: 'maul', atk: 'mow', atk2: 'split', cast: 'round+sling@.95', weight: 2, feel: 'heavy', hurts: 'heavy', rise: 'heave' },
  house_kennelmaster: { gait: 'prowl', idle: 'crouch', R: 'mace', atk: 'uplift+cleave@.60', atk2: 'bite', cast: 'thump+warcry@.86', weight: 1, feel: 'heavy', hurts: 'crawl', rise: 'claw' },
  house_lector: { gait: 'limp', idle: 'sway', L: 'book', atk: 'claw', atk2: 'butt', cast: 'beckon+exalt@.9', weight: 0, feel: 'lax', skirt: 1, hurts: 'whip', rise: 'plank' },
  house_marshal: { gait: 'march', idle: 'proud', R: 'greatsword', atk: 'split', atk2: 'sweep', cast: 'uplift+warcry@.95', weight: 2, feel: 'iron', hurts: 'heavy', rise: 'throne' },
  house_matron: { gait: 'stalk', idle: 'watch', R: 'crook', atk: 'sweep', atk2: 'knee', cast: 'brood+open@.95', weight: 1, feel: 'lithe', skirt: 1, hurts: 'stiff', rise: 'claw' },
  house_painter: { gait: 'skip', idle: 'lean', R: 'staff', atk: 'flick', atk2: 'kick', cast: 'round+rip@.8', weight: 0, feel: 'loose', skirt: 1, hurts: 'light', rise: 'drag', hangs: [['hngA1', [0, -.24, 0], { drag: 5, stiff: .6, grav: 14, wind: .05 }]] },
  house_quartermaster: { flat: .66, gait: 'march', idle: 'heavy', R: 'mace', atk: 'chop', atk2: 'thump+quake@.85', cast: 'flex+cleave@1.0', weight: 2, feel: 'iron', wide: .22, hurts: 'heavy', rise: 'heave' },
  house_regulator: { gait: 'stride', idle: 'guard', R: 'staff', atk: 'thrust', atk2: 'bash', cast: 'twirl+sweep@.95', weight: 1, feel: 'iron', hurts: 'heavy', rise: 'plank' },
  house_starreader: { gait: 'glide', idle: 'pray', R: 'staff', atk: 'hopb+lance@.46', atk2: 'shove', cast: 'uplift+beckon@.9', weight: 0, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'throne/2.2' },
  house_striker: { gait: 'burden', idle: 'heavy', atk: 'slam', atk2: 'backhand', cast: 'exalt+clap@1.05', weight: 2, feel: 'iron', wide: .22, hurts: 'heavy', rise: 'heave' },
});
export const VOICES = voices({
  house_binder: 'giant low slow paper', house_captain: 'man deep loud metal', house_clockmaker: 'engine high dry quick metal', house_distiller: 'man wet rough glass', house_duchess: 'woman clean quick soft', house_feast: 'boar deep wet slow', house_framer: 'man high dry wood',
  house_glass: 'ghost high clean glass', house_greatwork: 'giant rough wet loud', house_indexer: 'crone quick dry paper', house_jarmother: 'crone deep wet glass', house_keeper: 'beast deep hollow chain', house_kennelmaster: 'hound deep rough loud', house_lector: 'choir low wet water',
  house_marshal: 'man deep hollow slow metal', house_matron: 'bird low rough wings', house_painter: 'man soft quick wet', house_quartermaster: 'engine deep rough loud chain', house_regulator: 'engine low clean slow bell', house_starreader: 'ghost low soft slow breath', house_striker: 'bell deep loud slow metal',
});
