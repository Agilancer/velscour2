// Who collects in the Ring of Teeth: how they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, crawler, blob } from '../../anim/quickbeasts.js';
const MILK = { c: [.95, .88, .72], d: [.40, .33, .22] }, GUM = { c: [.80, .34, .36], d: [.30, .08, .10] };
export const DEEDS = acts({
  teeth_pull: { shape: 'hook', of: 'chains', l: 7, w: .55, tell: .8, dmg: .95, pull: 4, c: [.80, .80, .84], d: [.26, .25, .27] },                                       // the pliers go out, and what they hold comes with them
  teeth_count: { shape: 'spots', of: 'coins', n: 8, R: 3.6, r: .95, how: 'row', gap: .22, tell: .9, dmg: .85, c: [1.2, .86, .36], d: [.36, .20, .06] },                 // one, two, three; he counts on until he has you
  teeth_lunge: { shape: 'dash', of: 'nails', l: 8.5, w: .5, v: 17, tell: .8, dmg: 1.05, bleed: 1 },                                                                      // a needle, and a man behind it
  teeth_grind: { shape: 'ring', of: 'teeth', r: 6.5, v: 6, gaps: 3, wide: 46, tell: 1.0, dmg: 1.15, knock: 5, ...MILK },                                                  // it sits down, and it goes through the whole jaw
  teeth_teethe: { shape: 'dive', of: 'flesh', r: 1.5, v: 7, under: .9, tell: .7, dmg: 1, ...GUM },                                                                       // down into the gum, and through it again under you
  teeth_snap: { shape: 'cone', of: 'bone', r: 6, deg: 84, tell: .95, dmg: 1.45, quake: .5, clip: 'atk', ...MILK },                                                        // the whole mouth, once
  teeth_spit: { shape: 'bolt', of: 'ribs', n: 7, fan: 80, waves: 2, gap: .45, v: 9, l: 11, tell: .85, dmg: .8, ...MILK, clip: 'cast' },                                    // a broadside of them
  teeth_fetch: { shape: 'call', of: 'hair', call: ['v_teeth_swarm', 3], most: 6, tell: 1.0, clip: 'cast' },                                                                 // she whistles for the little ones
  teeth_shed: { shape: 'rain', of: 'salt', n: 14, how: 'spiral', R: 6.5, r: 1.15, gap: .12, body: 'tooth', tell: 1.1, dmg: .95, stay: 0, ...MILK, clip: 'cast' },         // they come out, all of them, and it is somebody's dream
});
export const FOES = foes({
  v_teeth_collector: { name: 'Tooth Fairy', role: 'grunt', acts: ['teeth_pull'], voice: 'teeth_collector', hits: ['atk', 'atk2'], life: .86, blow: .66 },
  v_teeth_counter: { name: 'The Counter', role: 'caster', acts: ['teeth_count'], voice: 'teeth_counter', life: 1.05, blow: .8, pace: .8 },
  v_teeth_knight: { name: 'Needle Knight', role: 'runner', acts: ['teeth_lunge'], voice: 'teeth_knight', life: 1.0, blow: .68, r: .5 },
  v_teeth_molar: { name: 'Wisdom Tooth', role: 'heavy', acts: ['teeth_grind'], voice: 'teeth_molar', blow: .76, life: .92, r: .82, blood: .5 },
  v_teeth_swarm: { name: 'Milk Teeth', role: 'swarm', acts: ['teeth_teethe'], voice: 'teeth_swarm', blow: .7, life: .9, r: .5, blood: .5 },
  v_teeth_queen: { name: 'The Smallest Queen', title: 'As tall as a hand. She has never had to shout', role: 'guardian', acts: ['teeth_snap', 'teeth_spit', 'teeth_fetch', 'teeth_shed'], stages: [0, 0, 1, 2], tall: 1.0, r: 1.3, voice: 'teeth_queen', stands: 33, blow: .74 },
}, DEEDS);
export const moves = people({
  v_teeth_collector: { gait: 'skip', idle: 'twitch', R: 'low', L: 'free', atk: 'rake', atk2: 'stab', cast: 'lash', weight: 0, feel: 'lithe', skirt: 1, hurts: 'whip', rise: 'claw', die: 'side' },
  v_teeth_counter: { gait: 'totter', idle: 'weary', L: 'book', R: 'free', atk: 'bash', atk2: 'claw', cast: 'summon', weight: 1, skirt: 1, hurts: 'light', rise: 'heave', die: 'knees' },
  v_teeth_knight: { gait: 'march', idle: 'proud', R: 'spear', L: 'shield', atk: 'thrust', atk2: 'lunge', charge: 'lunge', cast: 'lunge', weight: 1, feel: 'iron', skirt: 1, hurts: 'guard', rise: 'plank', die: 'back' },
}, quick({
  v_teeth_molar: crawler({ like: 'crab', temper: 'heavy', atk: 'slam', atk2: 'bite', cast: 'drum', rise: 'ground', speed: 3.0 }),
  v_teeth_swarm: blob({ like: 'heap', temper: 'twitchy', atk: 'slap', atk2: 'fall', cast: 'burst', rise: 'ground' }),
  v_teeth_queen: crawler({ like: 'chest', temper: 'mad', atk: 'bite', atk2: 'slam', cast: 'spit', rise: 'ground' }),
}));
export const VOICES = voices({ teeth_collector: 'crone high quick wings metal', teeth_counter: 'man dry old slow bone', teeth_knight: 'rat shrill metal quick', teeth_molar: 'stone deep hollow teeth', teeth_swarm: 'insect high teeth quick', teeth_queen: { kind: 'choir', pitch: 1.45, with: ['teeth', 'bone', 'wings'] } });
