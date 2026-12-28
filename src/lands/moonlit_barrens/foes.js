// Who lives with the tide of the Moonlit Barrens: a bare draft, three and the Bride in her dress.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad, blob } from '../../anim/quickbeasts.js';
const SILVER = { c: [.95, 1.05, 1.35], d: [.26, .34, .44], edge: [.5, 2.2, 2.4] }, UNDER = { c: [.24, .80, .90], d: [.03, .14, .18], edge: [.5, 2.2, 2.4] };
export const DEEDS = acts({
  ebb_drink: { shape: 'leap', of: 'sand', r: 1.3, l: 6.5, high: 1.4, tell: .85, dmg: .75, ...SILVER },
  ebb_write: { shape: 'path', of: 'ink', l: 8, w: .55, v: 9, bend: .7, stay: 1.8, tell: 1.0, dmg: .7, ...UNDER },                      // what he writes in the sand goes off under you
  ebb_slam: { shape: 'ring', of: 'stone', r: 4.8, v: 5, gaps: 2, wide: 70, tell: 1.1, dmg: .8, ...SILVER },                            // it goes indoors, and the house comes down
  ebb_corner: { shape: 'cone', of: 'glass', r: 5.2, deg: 80, tell: 1.15, dmg: .95, knock: 5, clip: 'atk', ...SILVER },                   // shut, it turns, and strikes with a corner
  ebb_threads: { shape: 'cross', of: 'hair', l: 9, n: 2, gap: .6, w: .5, tell: 1.25, dmg: .8, slow: 35, clip: 'cast', ...SILVER },
  ebb_inside: { shape: 'spots', of: 'moon', how: 'spiral', n: 10, R: 6, r: 1.2, gap: .14, tell: 1.2, dmg: .8, clip: 'cast', ...UNDER },
});
export const FOES = foes({
  v_ebb_jackal: { name: 'Silver Jackal', role: 'runner', acts: ['ebb_drink'], voice: 'ebb_jackal', blow: .43, r: .6 },
  v_ebb_scribe: { name: 'Night Scribe', role: 'caster', acts: ['ebb_write'], voice: 'ebb_scribe', blow: .45, r: .5, blood: 1.2 },
  v_ebb_snail: { name: 'Tomb Snail', role: 'heavy', acts: ['ebb_slam'], voice: 'ebb_snail', blow: .48, r: .85, blood: .8 },
  v_ebb_bride: { name: "The Pyramid of the Moon's Bride", title: 'It is her dress', role: 'guardian', acts: ['ebb_corner', 'ebb_threads', 'ebb_inside'], stages: [0, 1, 2], r: 1.5, voice: 'ebb_bride', stands: 16, blow: .62 },
}, DEEDS);
export const moves = people({
  v_ebb_scribe: { gait: 'glide', idle: 'lean', R: 'staff', L: 'book', atk: 'thrust', atk2: 'flick', cast: 'stir', weight: 0, feel: 'calm', skirt: 1, hurts: 'light', die: 'slow' },
  v_ebb_bride: { gait: 'glide', idle: 'calm', atk: 'claw', atk2: 'rake', cast: 'spread', weight: 1, feel: 'ghost', skirt: 1, boss: 1, rise: 'throne', hurts: 'stiff' },
}, quick({ v_ebb_jackal: quad({ like: 'hound', temper: 'twitchy', speed: 5.0, atk: 'bite', atk2: 'pounce', cast: 'howl' }), v_ebb_snail: blob({ like: 'slime', temper: 'heavy', atk: 'slap', atk2: 'fall', cast: 'burst' }) }));
export const VOICES = voices({ ebb_jackal: 'hound high hollow soft water', ebb_scribe: 'man old dry soft paper', ebb_snail: 'slime deep slow stone', ebb_bride: 'woman high slow glass sobbing' });
export const ONLY = rule({ tide: { kind: 'tide', of: 'sand', every: 40, first: .5, tell: 4, last: 6, dmg: .5, slow: 30, by: ['v_ebb_tomb'], says: ['A bell. The sand is coming in', 'Flood', 'It goes out again. There is a street under it'], ...SILVER } }, { stages: { 1: ['tide'] }, says: ['The four sides come down', 'It has closed again. You are inside, with her'] });
