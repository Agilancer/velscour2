// Who lies in the Hollow King's Barrow: everybody with his trade. How they stand, go and fall, what each of them does that nobody else does, and how they sound.
import { acts, foes, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
const GREEN = [.30, .46, .36], RUST = [.10, .16, .12], GOLD = [1.0, .66, .20], EARTH = [.30, .19, .08], LIT = [2.6, 1.7, .5], VERD = [.75, 2.1, 1.45], PALE = [.70, .58, .40];
export const DEEDS = acts({
  king_wall: { shape: 'wall', of: 'bronze', body: 'coin', w: 2.2, thick: .5, v: 4.2, far: 6, stay: .4, tell: 1.0, dmg: .8, push: 6, plain: true, c: GREEN, d: RUST, edge: VERD },                                // the half of the wall that is missing comes on without him
  king_haft: { shape: 'round', of: 'iron', body: 'sickle', r: 3.6, hole: 1.5, tell: 1.1, dmg: 1.0, knock: 5, c: [.50, .52, .46], d: [.12, .12, .10], edge: [2.4, .9, .4], clip: 'atk2' },            // once round with the whole of the haft: who stands close to him stands well
  king_charge: { shape: 'dash', of: 'bone', l: 9, w: .7, v: 13, stay: 0, tell: 1.05, dmg: .9, knock: 7, c: PALE, d: EARTH, edge: [2.2, 1.9, 1.5] },                                    // both of them, in a straight line, as they fell
  king_mead: { shape: 'mend', of: 'oil', r: 8, k: .24, n: 4, tell: 1.1, c: GOLD, d: [.42, .24, .05], edge: LIT },                                                                   // another round for everybody
  king_leash: { shape: 'leap', of: 'chains', r: 1.2, l: 6, high: 1.5, tell: .7, dmg: .5, bleed: .5, c: GREEN, d: RUST, edge: [.8, 1.8, 1.7] },                                       // it is made of wire, and all of that is sharp
  // ---- a mask, a mantle, a sword, and nothing in between
  king_blades: { shape: 'trio', of: 'moon', body: 'spike', l: 10, w: .6, fan: 24, v: 15, tell: 1.0, dmg: 1.1, bleed: .6, c: [.86, .84, .66], d: [.20, .24, .20], edge: VERD, clip: 'atk2' },            // one sword, three ways it might have gone
  king_owed: { shape: 'suck', of: 'coins', r: 5.6, dur: 2.0, pull: 2.6, tell: 1.3, dmg: 1.35, end: 'burst', c: GOLD, d: [.34, .20, .05], edge: LIT, clip: 'cast' },                    // everything here is his. It comes when he calls, and what is in your pockets as well
  king_rows: { shape: 'call', of: 'wood', call: ['v_king_guard', 2], most: 3, tell: 1.35, c: [.42, .28, .14], d: EARTH, edge: [2.0, 1.3, .7], clip: 'cast' },                                     // he bids them to the oars
  king_mantle: { shape: 'swap', of: 'void', r: 2.2, delay: .8, tell: 1.0, dmg: 1.2, c: [.12, .16, .12], d: [.010, .012, .010], edge: [.9, 1.6, 1.1], clip: 'cast' },                  // where the mantle was, there are you
});
export const FOES = foes({
  v_king_guard: { name: 'House Guard', role: 'guard', acts: ['king_wall'], voice: 'king_guard', life: .64, blow: .74, r: .55, blood: .5, glow: ['fire', .15] },
  v_king_axe: { name: 'Axe Bearer', role: 'bruiser', acts: ['king_haft'], voice: 'king_axe', tall: 1.08, r: .62, life: .9, blow: .76, blood: .8, glow: ['fire', .15] },
  v_king_cup: { name: 'Cup Woman', role: 'healer', acts: ['king_mead'], voice: 'king_cup', r: .52, blood: .7 },
  v_king_rider: { name: 'One Grave, Two', role: 'runner', acts: ['king_charge'], voice: 'king_rider', life: 1.6, blow: .9, r: .8, blood: .5 },
  v_king_hound: { name: 'Hound of Wire', role: 'swarm', acts: ['king_leash'], voice: 'king_hound', blow: .85, r: .46, blood: .35 },
  v_king_hollow: { name: 'The Hollow King', title: 'A mask, a mantle, a sword, and nothing in between', role: 'guardian', acts: ['king_blades', 'king_owed', 'king_rows', 'king_mantle'], stages: [0, 0, 1, 2], tall: 1.18, r: 1.0, voice: 'king_hollow', stands: 25, blood: .8, glow: ['fire', .35] },
}, DEEDS);
export const moves = people({
  v_king_guard: { gait: 'march', idle: 'guard', R: 'spear', L: 'shield', atk: 'thrust', atk2: 'bash', cast: 'raise', weight: 2, feel: 'heavy', skirt: 1, hurts: 'guard', die: 'back', rise: 'claw' },
  v_king_axe: { gait: 'prowl', idle: 'lean', R: 'axe', L: 'clasp', atk: 'hew', atk2: 'whirl', cast: 'shoot', weight: 2, feel: 'loose', skirt: 1, hurts: 'heavy', die: 'knees', rise: 'heave' },
  v_king_cup: { gait: 'glide', idle: 'calm', R: 'low', L: 'clasp', atk: 'lash', cast: 'stir', weight: 0, skirt: 1, die: 'side', rise: 'plank' },
  v_king_hollow: { gait: 'march', idle: 'proud', R: 'ready', atk: 'sweep', atk2: 'thrust', cast: '~gather+~exalt@.93', weight: 2, feel: 'ghost', skirt: 1, boss: 1, falls: 'B3 B4,F F2,S2 S', own: { flat: .28 }, rise: 'throne' },
}, quick({ v_king_rider: quad({ like: 'horse', temper: 'heavy', speed: 6.2, atk: 'ram', atk2: 'stomp', cast: 'stamp' }), v_king_hound: quad({ like: 'hound', temper: 'twitchy', speed: 6.6, atk: 'bite', atk2: 'pounce', cast: 'howl' }) }));
export const VOICES = voices({ king_guard: 'man deep dry hollow metal', king_axe: 'giant dry rough loud wood', king_cup: 'woman low hollow soft slow water', king_rider: 'horse dry hollow rough bone', king_hound: 'hound high shrill dry quick metal', king_hollow: 'man deep hollow slow loud bell wind' });
