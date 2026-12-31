// Who is about in the Storm Sands: a bare draft, three and the djinn.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, ghost, quad } from '../../anim/quickbeasts.js';
const VIOLET = { c: [1.35, 1.0, 2.3], d: [.24, .18, .50], edge: [1.7, 1.3, 2.7] }, PANE = { c: [.80, .66, 1.3], d: [.16, .12, .32], edge: [1.5, 1.1, 2.4] };
export const DEEDS = acts({
  djinn_corner: { shape: 'path', of: 'lightning', l: 8, w: .6, v: 14, bend: 1, stay: .4, tell: .95, dmg: .7, ...VIOLET },
  djinn_branch: { shape: 'round', of: 'glass', r: 2.3, tell: 1.05, dmg: .75, bleed: .4, ...PANE },
  djinn_gives: { shape: 'bolt', of: 'lightning', n: 3, fan: 50, v: 7, l: 9, tell: 1.1, dmg: .7, ...VIOLET },
  djinn_tied: { shape: 'cross', of: 'lightning', l: 10, w: .9, n: 2, gap: .8, tell: 1.25, dmg: .85, clip: 'cast', ...VIOLET },
  djinn_helmet: { shape: 'rain', of: 'stone', how: 'spiral', n: 9, R: 5.5, r: 1.2, gap: .18, tell: 1.2, dmg: .85, clip: 'cast', c: [.52, .46, .78], d: [.16, .14, .26] },
  djinn_eye: { shape: 'round', of: 'smoke', r: 7.5, hole: 2.6, tell: 1.6, dmg: 1, clip: 'cast', ...VIOLET },
});
export const FOES = foes({
  v_djinn_grown: { name: 'Glass-Grown Man', role: 'grunt', acts: ['djinn_branch'], voice: 'djinn_grown', blow: .57, r: .5 },
  v_djinn_zigzag: { name: 'Zigzag Wraith', role: 'runner', acts: ['djinn_corner'], voice: 'djinn_zigzag', blow: .56, r: .5, glow: ['arcane', .25] },
  v_djinn_tortoise: { name: 'Thunder Tortoise', role: 'heavy', acts: ['djinn_gives'], voice: 'djinn_tortoise', blow: .60, r: .95 },
  v_djinn_djinn: { name: 'The Djinn of the Storm Pyramid', title: 'Somebody let the weather in, out of politeness', role: 'guardian', acts: ['djinn_tied', 'djinn_helmet', 'djinn_eye'], stages: [0, 1, 2], r: 1.3, voice: 'djinn_djinn', stands: 19, blow: .76, glow: ['arcane', .2] },
}, DEEDS);
export const moves = people({ v_djinn_grown: { gait: 'lurch', idle: 'twitch', R: 'claws', L: 'claws', atk: 'rake', atk2: 'maul', cast: 'spread', weight: 1, feel: 'loose', hurts: 'stiff' } }, quick({
  v_djinn_zigzag: ghost({ like: 'rags', temper: 'mad', speed: 5, atk: 'pass', atk2: 'claw', cast: 'wail' }), v_djinn_tortoise: quad({ like: 'lizard', temper: 'heavy', weight: 1, speed: 2.4, atk: 'bite', atk2: 'stomp', cast: 'stamp', lies: { as: { dieS: 'dieF' } } }), v_djinn_djinn: ghost({ like: 'torso', temper: 'heavy', weight: 1, speed: 3.2, atk: 'claw', atk2: 'reach', cast: 'gather' }),
}));
export const VOICES = voices({ djinn_grown: 'man high dry rough glass', djinn_zigzag: 'ghost shrill quick clean glass', djinn_tortoise: 'beast deep slow hollow stone', djinn_djinn: 'giant deep loud hollow wind breath' });
// Before every bolt the dune sings where it will land: the mark is there for more than a second, and never do more than two bolts fall in one.
export const ONLY = rule({ song: { kind: 'fall', of: 'lightning', every: 26, tell: 2, last: 5, n: 6, r: 1.4, warn: 1.25, dmg: .55, ...VIOLET, says: ['The dune is singing. Get off the note', '', 'It has gone up into something else'] } }, { says: ['He puts the pyramid on like a helmet, and comes out', 'There is no body any more. Stay in the eye'] });
