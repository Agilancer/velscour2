// The walking dead: plain people who were buried and did not stay. They have no land of their own; they turn up wherever somebody has dug (guests.js says where). Bodies: tools/borrow/deadbook.py.
// None of them is clever and none of them is quick, except the two or three who are. What makes them bad is that there is always another one.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick } from '../../anim/quickbeasts.js'; import { half } from './half.js';
const EARTH = { c: [.46, .36, .22], d: [.10, .075, .05] }, PUS = { c: [.78, .86, .30], d: [.20, .20, .05] }, POND = { c: [.42, .72, .58], d: [.04, .11, .09] }, OLD = { c: [.52, .10, .06], d: [.12, .02, .015] }, FLOUR = { c: [.92, .88, .78], d: [.34, .30, .24] };
export const DEEDS = acts({
  dead_heave: { shape: 'line', of: 'mud', l: 5.5, w: .8, v: 7, tell: .85, dmg: .9, slow: 35, ...EARTH, clip: 'cast' },                                            // what they put on top of him comes up again, and it is you it is thrown at
  dead_under: { shape: 'dive', of: 'mud', r: 1.4, v: 5, under: 1.3, tell: .8, dmg: 1.1, ...EARTH },                                                                   // he goes back down. He only wanted to be nearer
  dead_shut: { shape: 'spot', of: 'wood', r: 1.9, tell: 1.1, dmg: 1.3, stun: .6, knock: 5, clip: 'cast' },                                                              // the lid goes up, and comes down on somebody else for once
  dead_tines: { shape: 'dash', of: 'wood', l: 7, w: 1.0, v: 9, tell: .8, dmg: 1, bleed: 1, stay: 0, clip: 'cast' },                                                    // head down, and the fork goes with him
  dead_rope: { shape: 'hook', of: 'cloth', l: 7, w: .45, gap: .3, tell: .95, dmg: .7, slow: 40, c: [.70, .60, .42], d: [.20, .15, .09] },                              // his end of it is round his neck. The other end is for you
  dead_gift: { shape: 'bolt', of: 'flesh', n: 1, v: 9, l: 8, tell: .85, dmg: 1, bleed: 1, end: 'pool', stay: 2, ...OLD },                                              // he has no use for them and you look hungry
  dead_spear: { shape: 'dash', of: 'iron', l: 8.5, w: .8, v: 13, tell: .75, dmg: 1.2, bleed: 1, knock: 5, stay: 0, clip: 'cast' },                                      // it went in at the back and comes out in front, and it is still sharp there
  dead_wail: { shape: 'cone', of: 'flies', r: 5, wide: 60, dur: 1.0, tell: 1, dmg: .7, weaken: 20, clip: 'cast' },                                                     // she opens her mouth to say his name. It is not his name that comes out
  dead_sick: { shape: 'cone', of: 'acid', r: 4.2, wide: 54, dur: .9, tell: 1.05, dmg: .9, poison: 1, stay: 2.4, ...PUS, clip: 'cast' },                               // third helping
  dead_cleave: { shape: 'trio', of: 'blood', l: 6, w: .7, fan: 34, v: 12, tell: .95, dmg: 1, bleed: 1, ...OLD, clip: 'cast' },                                       // three cuts, as he was taught: neck, loin, shank
  dead_slab: { shape: 'round', of: 'stone', r: 3.2, tell: 1.15, dmg: 1.2, knock: 8, quake: .5, stun: .4, clip: 'cast' },                                              // here lies
  dead_field: { shape: 'spots', of: 'bone', how: 'chase', n: 6, r: 1.15, gap: .26, tell: .95, dmg: 1, bleed: 1, clip: 'cast' },                                         // the others he was put in with. They reach where he points
  dead_wave: { shape: 'line', of: 'water', l: 7, w: 1.5, v: 6, tell: .95, dmg: .8, push: 6, slow: 30, ...POND, clip: 'cast' },                                        // all that he has swallowed
  dead_lamp: { shape: 'seek', of: 'gas', n: 2, v: 2.8, r: .8, stay: 2.2, tell: .95, dmg: .8, weaken: 15, c: [.60, 1.0, .42], d: [.10, .24, .08] },                    // the light goes ahead and looks for a sister
  dead_suckle: { shape: 'mend', of: 'maggots', k: .22, n: 3, tell: 1.1, clip: 'cast' },                                                                                 // she has enough for all of them
  dead_wages: { shape: 'lob', of: 'coins', n: 5, r: .8, R: 2.6, high: 2.6, tell: .85, dmg: .6, clip: 'cast' },                                                         // the crew is paid
  dead_bed: { shape: 'trap', of: 'roots', n: 3, r: 1.0, R: 3.4, stay: 7, tell: .8, dmg: .9, slow: 60 },                                                                // it is soft here. Lie down
  dead_landlord: { shape: 'seek', of: 'feathers', n: 1, v: 4.4, r: .7, stay: 2.6, tell: .8, dmg: .9, bleed: 1 },                                                       // the bird does the seeing for both of them
  dead_shift: { shape: 'lob', of: 'coals', n: 4, r: 1.0, R: 2.2, high: 3, tell: .9, dmg: .8, burn: 1, stay: 2, clip: 'cast' },                                         // a full shovel. The furnace is wherever he throws it
  dead_cinders: { shape: 'round', of: 'ash', r: 2.8, tell: 1.0, dmg: 1.1, burn: 1, knock: 5, end: 'pool', stay: 2.4, c: [1.0, .42, .12], d: [.10, .07, .06], clip: 'cast' },   // he falls apart, a little. It is hot inside
  dead_breath: { shape: 'cone', of: 'sand', r: 4.6, wide: 50, dur: 1.2, tell: 1, dmg: .75, slow: 35, clip: 'cast' },                                                   // nothing wet has come out of him for four hundred years
  dead_levy: { shape: 'suck', of: 'sand', r: 4.6, dur: 1.8, pull: 2.2, tell: 1.2, dmg: 1.2, end: 'burst', clip: 'cast' },                                              // everybody is to come before the king
  dead_drift: { shape: 'pool', of: 'snow', r: 1.7, n: 3, stay: 4, tell: .95, dmg: .6, slow: 45, freeze: 0, clip: 'cast' },                                              // he brings the weather he died of
  dead_picket: { shape: 'line', of: 'ice', l: 8, w: .7, v: 14, tell: .9, dmg: 1.1, slow: 40, freeze: .5, clip: 'cast' },                                              // he is still on guard. Nobody has come to relieve him
  dead_fall: { shape: 'rain', of: 'stone', n: 7, r: 1.05, R: 4.2, gap: .16, tell: 1.05, dmg: .9, stun: .3, clip: 'cast' },                                             // he coughs, and the roof comes down again
  dead_feast: { shape: 'eat', of: 'blood', k: .5, far: 9, tell: .9, clip: 'cast' },                                                                                      // somebody has died here. How kind
  dead_shroud: { shape: 'leap', of: 'cloth', r: 1.4, l: 6, high: 1.4, tell: .75, dmg: 1.1, slow: 45, bleed: 1, c: [.70, .68, .58], d: [.20, .18, .14] },             // he has eaten his own. He would like yours
  dead_knell: { shape: 'call', of: 'mud', call: ['dead_tuesday', 2], most: 3, tell: 1.3, ...EARTH, clip: 'cast' },                                                      // one stroke of the little bell, and two more turn over
  dead_return: { shape: 'bolt', of: 'metal', n: 1, v: 11, l: 7.5, tell: .8, dmg: 1.1, bleed: 1, end: 'back', clip: 'cast' },                                           // he takes it out of his head, and lends it to you
  dead_thaw: { shape: 'spots', of: 'ice', how: 'ring', n: 6, R: 2.4, r: .8, gap: .05, tell: 1, dmg: .9, slow: 40, freeze: .4, clip: 'cast' },                          // he shakes it off
  dead_dust: { shape: 'pool', of: 'smoke', r: 2.2, n: 1, stay: 4.5, tell: .8, dmg: .6, weaken: 20, slow: 25, ...FLOUR, clip: 'cast' },                               // he claps his hands, and there is a day's work in the air
  dead_nursing: { shape: 'mend', of: 'spores', k: .30, n: 1, tell: 1, clip: 'cast' },                                                                                     // there, there
  dead_bilge: { shape: 'round', of: 'brine', r: 3.6, tell: 1.25, dmg: 1.1, push: 7, slow: 30, end: 'pool', stay: 2.2, ...POND, clip: 'cast' },                      // it has been coming for a week, and now it comes
  dead_colours: { shape: 'ward', of: 'iron', less: .35, stay: 5, n: 4, tell: 1, clip: 'cast' },                                                                          // close up! They close up
  dead_tap: { shape: 'cross', of: 'fire', l: 6, w: .8, tell: 1.05, dmg: 1.1, burn: 1, clip: 'cast' },                                                                  // he strikes the ground where the heat is
  dead_plot: { shape: 'trap', of: 'stone', n: 2, r: 1.2, R: 2.6, stay: 8, tell: .85, dmg: 1.1, stun: .6, c: EARTH.c, d: EARTH.d, clip: 'cast' },                       // two more, six foot by two
  dead_wick: { shape: 'orbit', of: 'wax', n: 4, R: 2.4, stay: 4, tell: .9, dmg: .7, burn: 1, clip: 'cast' },                                                           // five candles on a head with nothing in it
  dead_larder: { shape: 'cone', of: 'silk', r: 4.4, wide: 46, tell: .95, dmg: .7, slow: 65, clip: 'cast' },                                                            // he was wrapped to be kept. He passes it on
});
export const FOES = foes({
  dead_tuesday: { name: "Tuesday's Burial", role: 'grunt', acts: ['dead_heave'], voice: 'dead_tuesday', life: .9 },
  dead_wednesday: { name: "Wednesday's Burial", role: 'ambusher', acts: ['dead_under'], voice: 'dead_wednesday', pace: .72 },
  dead_sleeper: { name: 'Pauper', role: 'swarm', acts: [], voice: 'dead_sleeper', life: 1.4, pace: .66, r: .38 },
  dead_open: { name: 'Open Casket', role: 'grunt', acts: ['dead_gift'], voice: 'dead_open', blood: 1.6 },
  dead_barrowman: { name: 'Half of Him', role: 'swarm', acts: [], hits: ['atk', 'atk2'], voice: 'dead_barrowman', life: 1.2, pace: .39, r: .42, blood: 1.2 },
  dead_legless: { name: 'The Rest of Him', role: 'swarm', acts: [], hits: ['atk2', 'atk'], voice: 'dead_legless', life: 1.3, pace: .34, r: .42, blood: 1.2 },
  dead_lid: { name: 'Coffin Bearer to Himself', role: 'guard', acts: ['dead_shut'], voice: 'dead_lid', r: .72, pace: .9 },
  dead_fork: { name: 'Forked Farmhand', role: 'runner', acts: ['dead_tines'], voice: 'dead_fork', life: 1.2, pace: .82 },
  dead_hatchet: { name: 'Hatchet Head', role: 'grunt', acts: ['dead_return'], voice: 'dead_hatchet' },
  dead_noose: { name: 'Cut Down Too Soon', role: 'grunt', acts: ['dead_rope'], voice: 'dead_noose' },
  dead_groom: { name: 'Speared Bridegroom', role: 'runner', acts: ['dead_spear'], voice: 'dead_groom', life: 1.1 },
  dead_wife: { name: 'Churchyard Widow', role: 'caster', acts: ['dead_wail'], voice: 'dead_wife' },
  dead_glutton: { name: 'Third Helping', role: 'heavy', acts: ['dead_sick'], voice: 'dead_glutton', r: .86, blood: 2, pace: .9 },
  dead_butcher: { name: "Butcher's Apprentice", role: 'bruiser', acts: ['dead_cleave'], voice: 'dead_butcher', r: .84, blood: 1.6 },
  dead_bearer: { name: 'Stone Bearer', role: 'heavy', acts: ['dead_slab'], voice: 'dead_bearer', r: .86 },
  dead_potter: { name: "The Potter's Field", role: 'heavy', acts: ['dead_field'], voice: 'dead_potter', r: 1.05, life: 1.7, pace: .95, blood: 2 },
  dead_drowner: { name: 'Mill-race Drowner', role: 'grunt', acts: ['dead_wave'], voice: 'dead_drowner' },
  dead_abbess: { name: 'Mother Superior of the Weir', role: 'caster', acts: ['dead_lamp'], voice: 'dead_abbess', life: 1.2, glow: ['poison', .3] },
  dead_leechmother: { name: 'Leech Mother', role: 'healer', acts: ['dead_suckle'], voice: 'dead_leechmother', life: 1.8, r: .74, blood: 1.6 },
  dead_purser: { name: "The Ship's Purser", role: 'bruiser', acts: ['dead_wages'], voice: 'dead_purser' },
  dead_buoyed: { name: 'Buoyed Up', role: 'heavy', acts: ['dead_bilge'], voice: 'dead_buoyed', r: .86, blood: 1.8, pace: .85 },
  dead_lurker: { name: 'Leaf-bed Sleeper', role: 'ambusher', acts: ['dead_bed'], voice: 'dead_lurker', pace: .72, life: 1.3 },
  dead_shambler: { name: "The Crow's Landlord", role: 'grunt', acts: ['dead_landlord'], voice: 'dead_shambler' },
  dead_webbed: { name: 'Kept for Later', role: 'grunt', acts: ['dead_larder'], voice: 'dead_webbed' },
  dead_stoker: { name: 'Last Shift', role: 'bruiser', acts: ['dead_shift'], voice: 'dead_stoker', glow: ['fire', .3] },
  dead_cinder: { name: 'Cinder Man', role: 'runner', acts: ['dead_cinders'], voice: 'dead_cinder', glow: ['fire', .35], pace: .8, life: 1.1, blood: .5 },
  dead_smelter: { name: 'Slag-fed', role: 'heavy', acts: ['dead_tap'], voice: 'dead_smelter', glow: ['fire', .35], r: .84 },
  dead_husk: { name: 'Dried Man', role: 'grunt', acts: ['dead_breath'], voice: 'dead_husk', blood: .4 },
  dead_dryking: { name: 'King of a Dry Well', role: 'heavy', acts: ['dead_levy'], voice: 'dead_dryking', r: .66, blood: .4, pace: 1.1 },
  dead_driftling: { name: 'Driftling', role: 'grunt', acts: ['dead_drift'], voice: 'dead_driftling' },
  dead_rimewalker: { name: 'Picket Without Relief', role: 'guard', acts: ['dead_picket'], voice: 'dead_rimewalker' },
  dead_icicle: { name: 'Thawed by Mistake', role: 'grunt', acts: ['dead_thaw'], voice: 'dead_icicle' },
  dead_slagback: { name: 'Under the Rockfall', role: 'heavy', acts: ['dead_fall'], voice: 'dead_slagback', r: .78 },
  dead_gnawer: { name: 'Gnawer', role: 'runner', acts: ['dead_feast'], voice: 'dead_gnawer', life: 1.2, blood: 1.3 },
  dead_shroud: { name: 'Shroud-eater', role: 'ambusher', acts: ['dead_shroud'], voice: 'dead_shroud' },
  dead_caller: { name: 'Gravecaller', role: 'caster', acts: ['dead_knell'], voice: 'dead_caller', life: 1.3, glow: ['shadow', .3] },
  dead_miller: { name: "The Miller's Man", role: 'bruiser', acts: ['dead_dust'], voice: 'dead_miller' },
  dead_nurse: { name: 'Night Nurse', role: 'healer', acts: ['dead_nursing'], voice: 'dead_nurse' },
  dead_sergeant: { name: 'Colour Sergeant', role: 'guard', acts: ['dead_colours'], voice: 'dead_sergeant', r: .86, life: 1.2 },
  dead_digger: { name: "Gravedigger's Mate", role: 'bruiser', acts: ['dead_plot'], voice: 'dead_digger' },
  dead_tallow: { name: 'Candle-head', role: 'caster', acts: ['dead_wick'], voice: 'dead_tallow', glow: ['fire', .25] },
}, DEEDS);
export const moves = people({
  dead_tuesday: { gait: 'stagger', idle: 'slack', atk: 'claw', atk2: 'bite', cast: 'scream', weight: 1, feel: 'lax', hurts: 'whip', rise: 'claw' },
  dead_wednesday: { gait: 'limp', idle: 'sway', atk: '~claw', atk2: '~rake', cast: 'kneel', weight: 1, feel: 'lax', hurts: 'light', rise: 'drag' },
  dead_sleeper: { gait: 'shuffle', idle: 'slack', atk: 'claw', cast: 'spread', weight: 0, feel: 'lax', hurts: 'whip', rise: 'claw', atk2: 'bite' },
  dead_open: { flat: .5, gait: 'limp', idle: 'sway', atk: 'maul', atk2: 'shove', cast: 'gather+sling@.7', weight: 1, feel: 'loose', hurts: 'light', rise: 'claw' },
  dead_lid: { gait: 'burden', falls: 'B B3,F F2,S S3', idle: 'heavy', atk: 'shove', atk2: 'stomp', cast: 'exalt+hunch@1.05/1.6', weight: 1, feel: 'heavy', hurts: 'load', rise: 'plank', lay: { cast: { keys: [[0, {}], [1.05, { chest: [48, 0, 0], spine: [20, 0, 0], head: [-24, 0, 0] }], [1.35, { chest: [48, 0, 0], spine: [20, 0, 0], head: [-24, 0, 0] }], [1.6, {}]] } } },
  dead_fork: { gait: 'lurch', idle: 'weary', atk: 'claw', atk2: 'bite', cast: 'stomp+drive@.8', weight: 1, feel: 'heavy', hurts: 'crawl', rise: 'drag', lay: { cast: { keys: [[0, { aR: null, fR: null, aL: null, fL: null }], [.45, { spine: [-14, 0, 0], chest: [-16, 0, 0], head: [6, 0, 0], aR: [.45, -.55, -.70], fR: [.25, -.60, -.75], aL: [.45, -.55, -.70], fL: [.25, -.60, -.75] }], [1.15, { spine: [-14, 0, 0], chest: [-16, 0, 0], head: [6, 0, 0], aR: [.45, -.55, -.70], fR: [.25, -.60, -.75], aL: [.45, -.55, -.70], fL: [.25, -.60, -.75] }], [1.40, { aR: null, fR: null, aL: null, fL: null }]] } } },
  dead_hatchet: { gait: 'shuffle', idle: 'lean', atk: 'punch', atk2: 'backhand', cast: 'uplift+fling@.72', weight: 1, feel: 'loose', hurts: 'stiff', rise: 'claw', is: { lent: ['hngA1', .70, 1.6] }, lay: { cast: { keys: [[0, { aR: null, fR: null }], [.30, { aR: [.42, .84, .34], fR: [-.10, .97, .10] }], [.52, { aR: [.42, .86, .28], fR: [-.10, .97, .05] }], [.70, { aR: null, fR: null }]] } } },
  dead_noose: { gait: 'puppet', idle: 'slack', atk: 'rake', atk2: 'kick', cast: 'throw', weight: 0, feel: 'lax', hurts: 'whip', rise: 'plank', add: { neck: [6, 0, 14], head: [4, 0, 16] }, walk: 'plain/walkingb', rest: .95, hangs: [[['hngA1', 'hngA2', 'hngA3', 'hngA4'], [0, -.22, 0], { drag: 5, stiff: .6, grav: 14, wind: .05 }]] },
  dead_groom: { gait: 'skip', idle: 'twitch', atk: 'claw', atk2: 'bite', cast: 'roar+drive@.8', weight: 0, feel: 'lithe', hurts: 'light', rise: 'claw', lay: { cast: { keys: [[0, { aR: null, fR: null, aL: null, fL: null }], [.45, { chest: [18, 0, 0], head: [-10, 0, 0], aR: [.45, -.55, -.70], fR: [.25, -.60, -.75], aL: [.45, -.55, -.70], fL: [.25, -.60, -.75] }], [1.15, { chest: [24, 0, 0], head: [-14, 0, 0], aR: [.45, -.55, -.70], fR: [.25, -.60, -.75], aL: [.45, -.55, -.70], fL: [.25, -.60, -.75] }], [1.40, { aR: null, fR: null, aL: null, fL: null }]] } }, flat: .20 },
  dead_wife: { gait: 'totter', idle: 'pray', atk: 'rake', cast: 'scream', weight: 0, feel: 'lax', skirt: 1, hurts: 'whip', rise: 'plank', rest: .95, atk2: 'bite', walk: 'plain/walkingb' },
  dead_glutton: { flat: .80, gait: 'wade', idle: 'sag', atk: 'heave+quake@.95', atk2: 'butt', cast: 'scream', weight: 2, feel: 'fat', wide: .23, hurts: 'load', rise: 'heave', falls: 'B B2,S2,S S3' },
  dead_butcher: { gait: 'lurch', idle: 'heavy', R: 'axe', atk: 'chop', atk2: 'hew', cast: 'combo@.95', weight: 2, feel: 'fat', wide: .23, hurts: 'heavy', rise: 'heave' },
  dead_bearer: { gait: 'burden', falls: 'B B3,F3,S S3', idle: 'heavy', atk: 'maul', atk2: 'backhand', cast: 'slam@1.05', weight: 2, feel: 'heavy', skirt: 1, hurts: 'load', rise: 'heave' },
  dead_potter: { gait: 'wade', idle: 'bristle', atk: 'maul', atk2: 'exalt+quake@1.1', cast: 'summon', weight: 2, feel: 'fat', wide: .21, hurts: 'heavy', rise: 'heave/2.6', flat: .20 },
  dead_drowner: { gait: 'wade', idle: 'sway', atk: 'maul', atk2: 'rake', cast: 'push', weight: 1, feel: 'loose', hurts: 'heavy', rise: 'heave' },
  dead_abbess: { gait: 'shuffle', idle: 'calm', R: 'lamp', atk: '~claw', cast: 'brood+exalt@.84', weight: 0, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'plank', atk2: '~rake', hangs: [['hngA1', [0, -.36, 0]]] },
  dead_leechmother: { gait: 'burden', idle: 'sag', atk: 'shove', cast: 'spread', weight: 2, feel: 'fat', skirt: 1, wide: .2, hurts: 'load', rise: 'heave' },
  dead_purser: { gait: 'totter', idle: 'sag', atk: '~punch', atk2: 'butt', cast: '~throw', weight: 1, feel: 'fat', wide: .19, hurts: 'load', rise: 'drag', rest: .95, walk: 'plain/walkingb' },
  dead_buoyed: { flat: .80, gait: 'totter', idle: 'sway', atk: 'shove', atk2: 'stomp', cast: 'spread', weight: 2, feel: 'fat', wide: .24, hurts: 'crawl', rise: 'heave/2.3', rest: .95, falls: 'B B2,S2,S S3' },
  dead_lurker: { gait: 'stalk', idle: 'crouch', atk: 'rake', atk2: 'maul', cast: 'kneel', weight: 1, feel: 'loose', hurts: 'crawl', rise: 'claw/2.0', rest: .95, falls: 'B B2,F2,S S3', walk: 'plain/walkingb', run: 'dead/run' },
  dead_shambler: { gait: 'shuffle', idle: 'watch', atk: 'claw', atk2: 'backhand', cast: 'flick', weight: 1, feel: 'lax', skirt: 1, hurts: 'stiff', rise: 'claw' },
  dead_webbed: { gait: 'puppet', idle: 'twitch', atk: 'claw', atk2: 'knee', cast: 'brood+shove@.82', weight: 0, feel: 'loose', hurts: 'light', rise: 'drag', walk: 'plain/walkingb', rest: .95 },
  dead_stoker: { gait: 'march', idle: 'weary', R: 'shovel', atk: 'under', atk2: 'mow', cast: 'under@.9', weight: 1, feel: 'heavy', hurts: 'heavy', rise: 'heave' },
  dead_cinder: { gait: 'scuttle', idle: 'twitch', atk: 'claw', atk2: 'leap', cast: 'clap', weight: 0, feel: 'lithe', hurts: 'light', rise: 'claw/1.3' },
  dead_smelter: { gait: 'march', idle: 'guard', R: 'mace', atk: 'hew', atk2: 'sweep', cast: 'uplift+sunder@1.05', weight: 2, feel: 'fat', wide: .23, hurts: 'heavy', rise: 'heave' },
  dead_husk: { gait: 'drag', idle: 'lean', atk: 'rake', atk2: 'shove', cast: 'brood+roar', weight: 0, feel: 'lax', hurts: 'stiff', rise: 'plank' },
  dead_dryking: { gait: 'stride', idle: 'proud', R: 'scythe', atk: 'mow', atk2: 'sweep', cast: 'call', weight: 1, feel: 'calm', skirt: 1, hurts: 'guard', rise: 'plank', falls: 'B2 B3,F2 F3,S2 S3', is: { slim: 1 } },
  dead_driftling: { gait: 'totter', idle: 'pray', atk: 'claw', atk2: 'hook', cast: 'spread', weight: 0, feel: 'calm', hurts: 'stiff', rise: 'claw', flat: .6, rest: .95 },
  dead_rimewalker: { gait: 'march', idle: 'guard', R: 'lance', atk: 'thrust', atk2: 'lunge', cast: 'slam@.9', weight: 1, feel: 'iron', skirt: 1, hurts: 'stiff', rise: 'plank' },
  dead_icicle: { gait: 'limp', idle: 'weary', atk: 'backhand', atk2: 'butt', cast: 'clap', weight: 1, feel: 'heavy', hurts: 'stiff', rise: 'plank', flat: .20 },
  dead_slagback: { gait: 'lurch', idle: 'heavy', R: 'pick', atk: 'chop', atk2: 'sweep', cast: 'hunch+scream@1.0', weight: 2, feel: 'heavy', skirt: 1, hurts: 'heavy', rise: 'heave' },
  dead_gnawer: { gait: 'prowl', idle: 'crouch', atk: 'bite', atk2: 'maul', cast: 'gather+kneel@.9', weight: 0, feel: 'lithe', hurts: 'light', rise: 'claw/1.2' },
  dead_shroud: { gait: 'prowl', idle: 'bristle', atk: 'rake', atk2: 'bite', cast: 'hunch+pounce@.86', weight: 1, feel: 'lithe', hurts: 'crawl', rise: 'claw', falls: 'B B2,F F2,S S2', is: { slim: 1 } },
  dead_caller: { gait: 'limp', idle: 'proud', R: 'bell', atk: 'butt', cast: 'ring', weight: 1, feel: 'calm', skirt: 1, hurts: 'guard', rise: 'throne/2.6', hangs: [[['hngA1', 'hngA2'], [0, -.26, 0]]] },
  dead_miller: { flat: .80, gait: 'burden', idle: 'weary', atk: 'punch', atk2: 'hook', cast: 'clap', weight: 1, feel: 'heavy', hurts: 'load', rise: 'heave' },
  dead_nurse: { gait: 'march', idle: 'watch', atk: 'claw', cast: 'brood+exalt@.9', weight: 0, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'plank', atk2: 'bite' },
  dead_sergeant: { flat: .66, gait: 'march', idle: 'proud', R: 'mace', atk: 'chop', atk2: 'bash', cast: 'raise', weight: 2, feel: 'iron', wide: .22, hurts: 'heavy', rise: 'heave' },
  dead_digger: { gait: 'limp', idle: 'lean', R: 'pick', atk: 'chop', atk2: 'mow', cast: 'uplift+sunder@.95', weight: 1, feel: 'loose', hurts: 'light', rise: 'drag' },
  dead_tallow: { flat: .56, gait: 'stagger', idle: 'calm', atk: 'shove', cast: 'spread', weight: 0, feel: 'calm', hurts: 'stiff', rise: 'plank', atk2: 'butt' },
}, quick({ dead_barrowman: half({ side: 1, speed: 1.55 }), dead_legless: half({ side: -1, speed: 1.35 }) }));
export const VOICES = voices({
  dead_tuesday: 'man hollow slow breath', dead_wednesday: 'man low rough wet', dead_sleeper: 'man old soft breath', dead_open: 'man wet rough blood', dead_barrowman: 'man high rough quick wet', dead_legless: 'man hollow shrill quick bone', dead_lid: 'man deep hollow slow wood',
  dead_fork: 'beast rough quick wood', dead_hatchet: 'man low dry metal', dead_noose: 'man high dry slow breath', dead_groom: 'man loud quick rough blood', dead_wife: 'woman high shrill slow sobbing', dead_glutton: 'toad deep wet slow', dead_butcher: 'giant wet rough blood',
  dead_bearer: 'giant deep slow stone', dead_potter: 'giant deep hollow slow loud bone', dead_drowner: 'fish deep wet water', dead_abbess: 'woman hollow slow soft water', dead_leechmother: 'woman deep wet slow teeth', dead_purser: 'man wet low chain', dead_buoyed: 'toad low wet slow water',
  dead_lurker: 'man dry slow wood', dead_shambler: 'bird rough low breath', dead_webbed: 'insect soft dry paper', dead_stoker: 'man deep rough fire', dead_cinder: 'man shrill dry quick fire', dead_smelter: 'giant rough loud fire', dead_husk: 'man old dry paper', dead_dryking: 'ghost deep dry slow loud',
  dead_driftling: 'ghost high soft wind', dead_rimewalker: 'man deep hollow slow glass', dead_icicle: 'man high hollow glass', dead_slagback: 'giant deep dry stone', dead_gnawer: 'rat deep rough wet teeth', dead_shroud: 'hound hollow rough wet', dead_caller: 'choir deep slow bell',
  dead_miller: 'man low dry slow wood', dead_nurse: 'woman low soft slow breath', dead_sergeant: 'giant loud rough quick metal', dead_digger: 'man deep rough quick stone', dead_tallow: 'ghost low soft slow wet',
});
