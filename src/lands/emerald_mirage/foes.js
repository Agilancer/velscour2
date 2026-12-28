// Who is about in the Emerald Mirage: a bare draft, three and the one that all of it is.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, worm, ghost } from '../../anim/quickbeasts.js';
const SOUR = { c: [.80, 1.10, .30], d: [.16, .26, .06] };
export const DEEDS = acts({
  snake_spit: { shape: 'lob', of: 'acid', n: 2, r: 1.2, R: 2.4, high: 4, tell: .9, dmg: .6, poison: .5, stay: 2, end: 'pool', ...SOUR },
  snake_whirl: { shape: 'orbit', of: 'silk', n: 4, R: 2.4, stay: 2.2, tell: .8, dmg: .6, c: [.95, .28, .46], d: [.30, .05, .12] },
  snake_roll: { shape: 'leap', of: 'flesh', r: 1.9, l: 6, high: 1.6, tell: 1.05, dmg: .95, knock: 6 },
  snake_strike: { shape: 'spots', of: 'teeth', how: 'chase', n: 3, gap: .42, r: 1.2, tell: .95, dmg: .85, poison: .4, clip: 'atk' },
  snake_venom: { shape: 'cone', of: 'gas', r: 7, dur: 1.4, tell: 1.25, dmg: .8, ...SOUR, clip: 'cast' },
  snake_coil: { shape: 'ring', of: 'leaves', r: 8, v: 5.5, gaps: 3, wide: 50, tell: 1.3, dmg: .95, c: [.30, .85, .42], d: [.05, .22, .12], clip: 'cast' },
});
export const FOES = foes({
  v_snake_cobra: { name: 'Frond Cobra', role: 'caster', acts: ['snake_spit'], voice: 'snake_cobra', blow: .6, r: .55 },
  v_snake_dancer: { name: 'Scarf Dancer', role: 'runner', acts: ['snake_whirl'], voice: 'snake_dancer', blow: .6, r: .5, blood: .6 },
  v_snake_guest: { name: 'Sated Guest', role: 'heavy', acts: ['snake_roll'], voice: 'snake_guest', blow: .66, r: .8, blood: 1.5 },
  v_snake_serpent: { name: 'The Serpent Beneath the Oasis', title: 'The palm, the pool, the tune and the shade', role: 'guardian', acts: ['snake_strike', 'snake_venom', 'snake_coil'], stages: [0, 1, 2], r: 1.4, voice: 'snake_serpent', stands: 18, blow: .8 },
}, DEEDS);
export const moves = people({ v_snake_guest: { gait: 'totter', idle: 'slack', R: 'low', atk: 'chop', atk2: 'slam', cast: 'leap', weight: 2, feel: 'fat', hurts: 'heavy', skirt: 1 } }, quick({
  v_snake_cobra: worm({ up: true, temper: 'twitchy', atk: 'bite', atk2: 'lash', cast: 'spore', speed: 2.8 }), v_snake_dancer: ghost({ like: 'rags', temper: 'mad', speed: 4.6, atk: 'claw', atk2: 'pass', cast: 'gather' }), v_snake_serpent: worm({ up: true, temper: 'heavy', weight: 1, atk: 'bite', atk2: 'lash', cast: 'gape', speed: 2.6 }),
}));
export const VOICES = voices({ snake_cobra: 'snake high quick', snake_dancer: 'ghost high soft wind', snake_guest: 'man deep wet slow', snake_serpent: 'snake deep loud slow hollow' });
export const ONLY = rule({ shade: { kind: 'spring', of: 'water', n: 4, does: 'heal', bad: 4, by: ['v_snake_pool'], says: ['This one is true', 'It was a snake'] } }, { says: ['The pool shuts. That was an eye', 'The palms lie down. They were scales'] });
