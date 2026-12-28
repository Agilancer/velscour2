// Who lost a bet in Hexenmere: a bare draft, three and the midwife.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
const ABS = { c: [.72, 1.1, .34], d: [.14, .26, .08], edge: [1.4, 2.4, .6] };
export const DEEDS = acts({
  hexen_back: { shape: 'round', of: 'iron', r: 2.6, tell: .9, dmg: .85 },
  hexen_pounce: { shape: 'leap', of: 'stone', r: 1.4, l: 6.5, high: 1.8, tell: .85, dmg: .8, plain: true },
  hexen_third: { shape: 'bolt', of: 'fire', n: 3, fan: 34, tell: .9, dmg: .7, ...ABS },
  hexen_column: { shape: 'spots', of: 'stone', how: 'row', n: 5, r: 1.25, R: 7, gap: .2, tell: 1.15, dmg: 1.0, clip: 'atk2' },
  hexen_ward: { shape: 'ring', of: 'fire', r: 8, v: 5, gaps: 3, wide: 50, tell: 1.3, dmg: .85, clip: 'cast', ...ABS },
  hexen_sink: { shape: 'suck', of: 'mud', r: 5, dur: 2, pull: 2.2, tell: 1.3, dmg: 1.0, clip: 'cast' },
});
export const FOES = foes({
  v_hexen_knight: { name: 'Hexed Knight', role: 'guard', acts: ['hexen_back'], voice: 'hexen_knight', life: .62, blow: .52, r: .55 },
  v_hexen_cat: { name: 'Basalt Cat', role: 'runner', acts: ['hexen_pounce'], voice: 'hexen_cat', blow: .54, r: .6, blood: .6 },
  v_hexen_three: { name: 'Three Under One Hat', role: 'caster', acts: ['hexen_third'], voice: 'hexen_three', blow: .52, r: .6, glow: ['poison', .25] },
  v_hexen_midwife: { name: 'The Violet Midwife', title: 'She delivers stone, and nothing else', role: 'guardian', acts: ['hexen_column', 'hexen_ward', 'hexen_sink'], stages: [0, 1, 2], r: 1.0, voice: 'hexen_midwife', stands: 18, blow: .76 },
}, DEEDS);
export const moves = people({
  v_hexen_knight: { gait: 'puppet', idle: 'proud', R: 'mace', L: 'shield', atk: 'backhand', atk2: 'round+hew@.62' , cast: 'spread', weight: 1, feel: 'iron', hurts: 'stiff', rise: 'plank' },
  v_hexen_three: { gait: 'totter', idle: 'twitch', arms2: 1, R: 'candle', L: 'book', atk: 'stab', atk2: 'backhand', cast: 'throw', weight: 1, skirt: 1, hurts: 'light', rise: 'heave' },
  v_hexen_midwife: { gait: 'stride', idle: 'heavy', R: 'pitchfork', boss: 1, atk: 'thrust', atk2: 'under', cast: 'raise', weight: 2, feel: 'heavy', skirt: 1, hurts: 'heavy', rise: 'heave' },
}, quick({ v_hexen_cat: quad({ like: 'cat', temper: 'mad', speed: 4.8, atk: 'swipe', atk2: 'pounce', cast: 'howl' }) }));
export const VOICES = voices({ hexen_knight: 'man hollow rough low metal', hexen_cat: 'beast high rough stone', hexen_three: 'crone high quick old paper', hexen_midwife: 'woman deep loud rough stone breath' });
export const ONLY = rule({ bowls: { kind: 'spring', of: 'acid', does: 'wrath', n: 4, says: ['A bowl is lit. She wants to bet', 'You are winning', 'You have stayed too long'] } }, { says: ['She calls the castle in', 'The night is over. It goes soft'] });
