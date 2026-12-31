// Who lives in Witchlight Hollow: how they go, strike and fall, what each of them does that nobody else does, and how they sound. And the three, who have one life and one tooth between them (only.js says who has it).
import { acts, foes, voices } from '../quick.js';
import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, crawler, ghost } from '../../anim/quickbeasts.js';
const BLUE = { c: [.34, .80, 1.7], d: [.05, .10, .34], edge: [.5, 1.3, 2.8] };
export const DEEDS = acts({
  wisp_beckon: { shape: 'seek', of: 'gas', n: 1, v: 2.5, r: .95, stay: 0, tell: .8, dmg: .9, slow: 30, ...BLUE },                                                     // the light leaves its lantern and comes to fetch you
  wisp_prick: { shape: 'curse', of: 'nails', r: 1.25, stay: 0, tell: 1.0, dmg: 1.0, bleed: 1, c: [.50, .48, .58], d: [.13, .11, .18], edge: [1.9, 1.0, 2.6] },          // he puts the pin into himself, and it is you who has it
  wisp_tongue: { shape: 'hook', of: 'flesh', l: 6.6, w: .5, tell: .95, dmg: .85, pull: 9, slow: 35, rest: 8, c: [.62, .24, .34], d: [.24, .07, .12] },                    // it swallows, and it spits out again what it does not like
  wisp_tread: { shape: 'spots', of: 'mud', how: 'chase', n: 8, r: .85, gap: .20, tell: .85, dmg: .62, slow: 30, c: [.33, .27, .38], d: [.11, .09, .15], edge: [2.0, 1.5, .5] },          // eight boots, one after the other, and all of them on you
  wisp_brine: { shape: 'lob', of: 'brine', n: 2, r: 1.25, R: 2.4, high: 3.4, tell: .95, dmg: .85, end: 'pool', stay: 2.8, ...BLUE },                                     // a jar of what keeps his head fresh
  // the tall one sews, the broad one ladles, the small one comes up behind
  wisp_stitch: { shape: 'path', of: 'iron', l: 11, w: .65, v: 10, bend: 2.2, stay: 0, tell: 1.05, dmg: 1.15, bleed: 1, range: [0, 14], rest: 5, clip: 'throw', c: [.62, .60, .72], d: [.18, .16, .24], edge: [2.2, 1.2, 2.8] },
  wisp_company: { shape: 'call', of: 'cloth', call: ['v_wisp_puppet', 2], most: 3, tell: 1.1, range: [0, 16], rest: 17, clip: 'summon', c: [.48, .40, .66], d: [.14, .11, .22] },
  wisp_reel: { shape: 'orbit', of: 'light', n: 5, R: 3.3, r: .75, stay: 5, tell: 1.2, dmg: .7, range: [0, 14], rest: 14, clip: 'raise', ...BLUE },                        // all the lights she has, round and round
  wisp_soup: { shape: 'cone', of: 'acid', r: 5.2, dur: 0, tell: 1.1, dmg: 1.2, end: 'pool', stay: 3, rest: 5, c: [.62, .54, .14], d: [.20, .16, .04], edge: [2.4, 1.9, .3] },
  wisp_snip: { shape: 'dive', of: 'smoke', r: 1.5, v: 7, under: .9, tell: .8, dmg: 1.2, bleed: 1, rest: 5, c: [.22, .17, .32], d: [.05, .04, .09], edge: [1.6, .7, 2.6] },
});
export const FOES = foes({
  v_wisp_light: { name: 'Will of the Wisp', role: 'caster', acts: ['wisp_beckon'], voice: 'wisp_light', glow: ['cold', .9], r: .42, blood: .3, life: .75, blow: .7 },
  v_wisp_puppet: { name: 'Hex Puppet', role: 'grunt', acts: ['wisp_prick'], voice: 'wisp_puppet', hits: ['atk', 'atk2'], blood: .7, life: .9, blow: .75 },
  v_wisp_toad: { name: 'Ferry Toad', role: 'bruiser', acts: ['wisp_tongue'], voice: 'wisp_toad', r: .78, hits: ['atk', 'atk2'], blood: 1.3, life: .85, blow: .7 },
  v_wisp_boots: { name: 'Boot Tree', role: 'heavy', acts: ['wisp_tread'], voice: 'wisp_boots', r: .85, pace: .9, life: .85, blow: .7, blood: .6 },
  v_wisp_jar: { name: 'Jar Head', role: 'grunt', acts: ['wisp_brine'], voice: 'wisp_jar', glow: ['cold', .6], hits: ['atk', 'atk2'], life: .95, blow: .75 },
  v_wisp_three: { name: 'The Three Who Share a Tooth', title: 'Whoever has it is the dangerous one', role: 'guardian', acts: ['wisp_stitch', 'wisp_company', 'wisp_reel'], stages: [0, 1, 2], hits: ['atk', 'atk2'], r: .7, voice: 'wisp_three', glow: ['cold', .35], stands: 50, tall: 1 },
  v_wisp_broad: { name: 'The Broad One', role: 'heavy', acts: ['wisp_soup'], voice: 'wisp_broad', hits: ['atk', 'atk2'], r: .72, blood: 1.6, sister: 1 },
  v_wisp_small: { name: 'The Small One', role: 'ambusher', acts: ['wisp_snip'], voice: 'wisp_small', hits: ['atk', 'atk2'], r: .45, sly: 0, sister: 1 },
}, DEEDS);
FOES.v_wisp_small.sly = 0;
export const moves = people({
  v_wisp_puppet: { gait: 'puppet', idle: 'slack', atk: 'flick', atk2: 'headlong', cast: 'clap', weight: 0, feel: 'loose', hurts: 'whip', die: 'knees', rise: 'drag' },
  v_wisp_jar: { gait: 'burden', idle: 'calm', atk: 'chop', atk2: 'backhand', cast: 'throw', weight: 1, feel: 'heavy', hurts: 'stiff', die: 'slow', skirt: 1, rise: 'heave' },
  v_wisp_three: { gait: 'glide', idle: 'watch', R: 'spear', atk: 'lunge', atk2: 'sweep', atk3: 'rake', throw: 'throw', summon: 'summon', raise: 'raise', weight: 1, feel: 'ghost', skirt: 1, rise: 'drag' },
  v_wisp_broad: { gait: 'wade', idle: 'heavy', R: 'ladle', atk: 'chop', atk2: 'slam', cast: 'spread', weight: 2, feel: 'fat', skirt: 1, die: 'back', rise: 'heave' },
  v_wisp_small: { gait: 'scuttle', idle: 'twitch', R: 'sickle', atk: 'mow', atk2: 'leap', cast: 'scream', weight: 0, feel: 'lithe', skirt: 1, die: 'side', rise: 'claw' },
}, quick({ v_wisp_light: ghost({ like: 'rags', temper: 'calm', atk: 'reach', atk2: 'claw', cast: 'gather' }), v_wisp_toad: quad({ like: 'bear', temper: 'heavy', atk: 'bite', atk2: 'stomp', cast: 'tongue', speed: 3.2, lies: { body: /^(hips|spine2?|chest|neck2?|head|jaw)$/ } }), v_wisp_boots: crawler({ like: 'spider', temper: 'heavy', atk: 'slam', atk2: 'stab', cast: 'drum', stiff: true, speed: 2.7 }) }));
export const VOICES = voices({ wisp_light: 'ghost high soft clean breath glass', wisp_puppet: 'crone dry quick high bone', wisp_toad: 'toad deep wet loud water', wisp_boots: 'wood deep slow old', wisp_jar: 'man wet hollow soft glass water', wisp_three: 'crone high old slow breath bell', wisp_broad: 'crone deep loud wet', wisp_small: 'crone shrill quick dry teeth' });
