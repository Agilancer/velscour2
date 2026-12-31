// The long watch: whoever was posted before dawn and never relieved. No land of their own; they stand wherever something was once guarded (guests.js says where). Bodies: tools/borrow/watchbook.py.
// Each of them has turned into what he was posted with: the bell, the glass, the bucket, the lock. They do not hate you. You are the first who has come past since, and they have orders.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js';
const BRINE = { c: [.60, .86, .90], d: [.10, .22, .26] }, RIME = { c: [.70, .84, .96], d: [.14, .22, .32] }, STEEL = { c: [.70, .72, .78], d: [.14, .14, .18] }, SAND = { c: [.86, .64, .36], d: [.26, .16, .07] };
export const DEEDS = acts({
  watch_roost: { shape: 'rain', of: 'feathers', n: 8, r: .85, R: 3.8, gap: .12, tell: .95, dmg: .8, bleed: 1, clip: 'cast' },                          // whatever slept on the wall gets up at once
  watch_span: { shape: 'wall', of: 'iron', w: 4.6, thick: .5, stay: 3.4, tell: .9, dmg: .9, knock: 4, ...STEEL, clip: 'cast' },                         // the bridge is up, says the bucket
  watch_pickle: { shape: 'pool', of: 'brine', r: 1.8, n: 2, stay: 4.5, tell: .9, dmg: .7, slow: 35, ...BRINE, clip: 'cast' },                          // it kept him very well
  watch_hour: { shape: 'ring', of: 'bronze', r: 6.8, v: 5.2, gaps: 3, wide: 1, tell: 1.05, dmg: .9, stun: .4, clip: 'cast' },                          // he strikes the hour with his own head
  watch_claws: { shape: 'seek', of: 'flesh', n: 3, v: 3.4, r: .7, stay: 2.6, tell: .9, dmg: .8, bleed: 1, clip: 'cast' },                               // they have been living in there since low tide
  watch_dune: { shape: 'dash', of: 'sand', l: 8, w: .9, v: 13, tell: .7, dmg: 1, bleed: 1, stay: .6, ...SAND, clip: 'cast' },                          // behind you
  watch_splinter: { shape: 'round', of: 'glass', r: 3.2, tell: 1.0, dmg: 1.1, bleed: 1, knock: 4, ...RIME, clip: 'cast' },                               // he has been looked at too hard
  watch_howl: { shape: 'cone', of: 'smoke', r: 5.4, wide: 58, dur: .9, tell: .95, dmg: .8, fear: 1, clip: 'cast' },                                     // the mask was meant to keep the wolves off
  watch_joke: { shape: 'bolt', of: 'nails', n: 5, fan: 44, v: 13, l: 8, tell: .8, dmg: .6, bleed: 1, clip: 'cast' },                                    // pick a card
  watch_sight: { shape: 'beam', of: 'light', l: 9, sweep: 46, dur: 1.2, tell: 1.05, dmg: .9, clip: 'cast' },                                             // he has seen you. He has seen you since Tuesday
  watch_names: { shape: 'curse', of: 'chains', r: 1.8, stay: 5, tell: .95, dmg: .7, slow: 40, clip: 'cast' },                                            // he cannot read it. He knows them all by the weight
  watch_faces: { shape: 'cross', of: 'metal', l: 6, w: .6, tell: .9, dmg: 1.1, bleed: 1, ...STEEL, clip: 'cast' },                                       // which of him did that
  watch_joint: { shape: 'lob', of: 'blood', n: 3, r: 1.2, R: 1.9, high: 3, tell: .9, dmg: .9, stay: 1.6, clip: 'cast' },                                  // for the dogs, he says, and there are none
  watch_dose: { shape: 'mend', of: 'gas', k: .24, n: 3, tell: 1.05, c: [.62, .82, .46], d: [.12, .20, .08], clip: 'cast' },                             // everybody lies still for him. Afterwards they get up again
  watch_hatch: { shape: 'leap', of: 'bronze', r: 1.8, l: 6.5, high: 2.6, tell: .85, dmg: 1, stun: .3, quake: .2, clip: 'cast' },                       // he is not grown yet
  watch_sound: { shape: 'hook', of: 'iron', l: 7.5, w: .8, gap: .3, tell: 1.0, dmg: 1.1, slow: 35, ...STEEL, clip: 'cast' },                            // to see how deep it is here
  watch_round: { shape: 'ward', of: 'chains', less: .32, stay: 5, n: 5, tell: 1, clip: 'cast' },                                                          // everybody back to his cell. It is safer there
  watch_stare: { shape: 'line', of: 'void', l: 8, w: .9, v: 11, tell: 1.0, dmg: .9, weaken: 20, clip: 'cast' },                                           // it does not blink. It has nothing to do it with
  watch_kennels: { shape: 'trio', of: 'iron', l: 6.5, w: .8, fan: 34, v: 12, tell: .95, dmg: 1.1, bleed: 1, ...STEEL, clip: 'cast' },                    // the cage is to keep him from biting
  watch_writ: { shape: 'spots', of: 'wax', how: 'line', n: 6, R: 4.2, r: 1.0, gap: .12, tell: .95, dmg: .9, stun: .2, clip: 'cast' },                    // signed, sealed
});
export const FOES = foes({
  watch_bastion: { name: 'Rampart Roost', role: 'caster', acts: ['watch_roost'], voice: 'watch_bastion', r: .54 },
  watch_bridge: { name: 'The Bridgeman', role: 'guard', acts: ['watch_span'], voice: 'watch_bridge', r: .66, life: 1.2 },
  watch_brine: { name: 'The Pickled Ensign', role: 'caster', acts: ['watch_pickle'], voice: 'watch_brine', glow: ['cold', .25], r: .50, blood: .4 },
  watch_chime: { name: 'The Bell for a Head', role: 'bruiser', acts: ['watch_hour'], voice: 'watch_chime', r: .58 },
  watch_crab: { name: 'Low-Tide Sentry', role: 'grunt', acts: ['watch_claws'], voice: 'watch_crab', r: .56 },
  watch_dune: { name: 'Sand Runner', role: 'runner', acts: ['watch_dune'], voice: 'watch_dune', life: 1.1, r: .52 },
  watch_facet: { name: 'The Splintered Guard', role: 'heavy', acts: ['watch_splinter'], voice: 'watch_facet', r: .66, blood: .3 },
  watch_garrow: { name: 'The Lion-Mask', role: 'bruiser', acts: ['watch_howl'], voice: 'watch_garrow', r: .58, blood: 1.2 },
  watch_jack: { name: 'Jack of the Watch', role: 'runner', acts: ['watch_joke'], voice: 'watch_jack', life: .9, r: .46 },
  watch_lens: { name: 'The Lookout', role: 'caster', acts: ['watch_sight'], voice: 'watch_lens', r: .48 },
  watch_lockbook: { name: 'The Blind Clerk', role: 'caster', acts: ['watch_names'], voice: 'watch_lockbook', r: .48 },
  watch_maskduke: { name: 'Three Faces', role: 'ambusher', acts: ['watch_faces'], voice: 'watch_maskduke', r: .54 },
  watch_meat: { name: 'Dog Feeder', role: 'bruiser', acts: ['watch_joint'], voice: 'watch_meat', r: .64, blood: 1.6 },
  watch_orderly: { name: 'The Night Orderly', role: 'healer', acts: ['watch_dose'], voice: 'watch_orderly', r: .48 },
  watch_pinion: { name: 'Brass Fledgling', role: 'swarm', acts: ['watch_hatch'], voice: 'watch_pinion', life: 1.4, r: .52, blood: .4 },
  watch_sinker: { name: 'The Sinker', role: 'heavy', acts: ['watch_sound'], voice: 'watch_sinker', r: .74, life: 1.1 },
  watch_turnkey: { name: 'The Turnkey', role: 'guard', acts: ['watch_round'], voice: 'watch_turnkey', r: .66, life: 1.1 },
  watch_varnish: { name: 'The Eye at the Door', role: 'caster', acts: ['watch_stare'], voice: 'watch_varnish', life: 1.1, r: .46 },
  watch_warden: { name: 'Muzzled Warden', role: 'heavy', acts: ['watch_kennels'], voice: 'watch_warden', r: .70, life: 1.1, blood: 1.3 },
  watch_warrant: { name: 'The Warrant', role: 'guard', acts: ['watch_writ'], voice: 'watch_warrant', r: .56, life: 1.1 },
}, DEEDS);
export const moves = people({
  watch_bastion: { gait: 'prowl', idle: 'bristle', atk: 'claw', atk2: 'kick', cast: 'gather+open@.9', weight: 0, feel: 'lithe', hurts: 'whip', rise: 'claw' },
  watch_bridge: { gait: 'march', idle: 'proud', R: 'staff', atk: 'thrust', atk2: 'thump+quake@.8', cast: 'uplift+drive@.9', weight: 2, feel: 'iron', hurts: 'heavy', rise: 'plank' },
  watch_brine: { gait: 'puppet', idle: 'sway', R: 'staff', atk: 'thrust', atk2: 'butt', cast: 'round+unearth@.9', weight: 0, feel: 'lax', hurts: 'stiff', rise: 'plank' },
  watch_chime: { gait: 'stride', idle: 'calm', R: 'hammer', atk: 'hew', atk2: 'backhand', cast: 'exalt+clap@1.0', weight: 1, feel: 'iron', hurts: 'stiff', rise: 'throne' },
  watch_crab: { gait: 'lurch', idle: 'crouch', atk: '~claw', atk2: 'maul', cast: 'hunch+open@.9', weight: 1, feel: 'loose', hurts: 'crawl', rise: 'claw' },
  watch_dune: { gait: 'prowl', idle: 'crouch', R: 'blade', atk: 'backhand', atk2: 'bite', cast: 'ward+lance@.7', weight: 0, feel: 'lithe', hurts: 'light', rise: 'claw/1.2' },
  watch_facet: { gait: 'wade', idle: 'guard', atk: 'punch', atk2: 'slam', cast: 'flex+quake@.98', weight: 2, feel: 'iron', hurts: 'heavy', rise: 'heave' },
  watch_garrow: { gait: 'stalk', idle: 'watch', R: 'sword', atk: 'hack+sweep@.66', atk2: 'chop', cast: 'gather+warcry@.95', weight: 1, feel: 'loose', hurts: 'heavy', rise: 'drag' },
  watch_jack: { gait: 'skip', idle: 'lean', R: 'dagger', L: 'dagger', atk: 'flick+~jab@.39', atk2: 'rake', cast: 'twirl+fling@.8', weight: 0, feel: 'lithe', hurts: 'whip', rise: 'claw/1.4' },
  watch_lens: { gait: 'march', idle: 'watch', R: 'spear', atk: 'lunge', atk2: 'knee', cast: 'hunch+sweep@1.0', weight: 0, feel: 'calm', hurts: 'light', rise: 'drag' },
  watch_lockbook: { gait: 'shuffle', idle: 'pray', L: 'book', atk: 'claw', atk2: 'shove', cast: 'brood+beckon@.92', weight: 0, feel: 'lax', hurts: 'light', rise: 'drag' },
  watch_maskduke: { gait: 'stride', idle: 'proud', R: 'sword', atk: 'hopb+lance@.46', atk2: 'sweep', cast: 'round+rip@.86', weight: 0, feel: 'lithe', hurts: 'stiff', rise: 'throne/1.8' },
  watch_meat: { gait: 'burden', idle: 'heavy', R: 'cleaver', atk: 'chop', atk2: 'rake', cast: 'scoop+sling@.86', weight: 1, feel: 'heavy', hurts: 'load', rise: 'heave' },
  watch_orderly: { gait: 'stalk', idle: 'calm', R: 'needle', atk: 'flick', atk2: 'kick', cast: 'exalt+beckon@1.0', weight: 0, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'plank' },
  watch_pinion: { gait: 'scuttle', idle: 'twitch', atk: 'bite', atk2: '~claw', cast: 'hunch+pounce@.84', weight: 0, feel: 'loose', hurts: 'crawl', rise: 'claw/1.2' },
  watch_sinker: { gait: 'wade', idle: 'sag', atk: 'slam', atk2: 'backhand', cast: 'round+sling@.98', weight: 2, feel: 'heavy', hurts: 'load', rise: 'heave' },
  watch_turnkey: { gait: 'march', idle: 'guard', R: 'mace', atk: 'chop', atk2: 'thump+quake@.8', cast: 'uplift+warcry@.95', weight: 1, feel: 'iron', hurts: 'heavy', rise: 'heave' },
  watch_varnish: { gait: 'totter', idle: 'watch', R: 'staff', atk: 'twirl+sweep@.62', atk2: 'shove', cast: 'ward+open@.98', weight: 0, feel: 'lax', hurts: 'whip', rise: 'drag' },
  watch_warden: { gait: 'lurch', idle: 'bristle', R: 'greataxe', atk: 'split', atk2: 'mow', cast: 'flex+cleave@.94', weight: 2, feel: 'heavy', hurts: 'load', rise: 'heave' },
  watch_warrant: { gait: 'stride', idle: 'guard', R: 'mace', atk: 'hew+twin2@.66', atk2: 'heave+pommel@.62', cast: 'exalt+sunder@.96', weight: 1, feel: 'iron', hurts: 'stiff', rise: 'plank' },
});
export const VOICES = voices({
  watch_bastion: 'bird shrill dry wings', watch_bridge: 'man deep hollow metal', watch_brine: 'man hollow wet glass', watch_chime: 'bell low clean slow metal', watch_crab: 'insect wet rough bone', watch_dune: 'hound high quick dry', watch_facet: 'stone high clean glass',
  watch_garrow: 'hound low rough breath', watch_jack: 'man shrill quick bell', watch_lens: 'man high soft glass', watch_lockbook: 'man low old chain', watch_maskduke: 'choir clean soft quick', watch_meat: 'boar low rough blood', watch_orderly: 'bird low soft breath',
  watch_pinion: 'engine shrill quick metal', watch_sinker: 'toad deep slow chain', watch_turnkey: 'man rough loud chain', watch_varnish: 'ghost hollow soft wet', watch_warden: 'hound deep loud chain', watch_warrant: 'woman hollow clean loud metal',
});
