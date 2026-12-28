// Who is about in the Golden Expanse: a bare draft, three and the priest.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, blob } from '../../anim/quickbeasts.js';
const SUN = { c: [1.5, 1.05, .40], d: [.42, .24, .06], edge: [2.2, .8, .2] };
export const DEEDS = acts({
  noon_swallow: { shape: 'dive', of: 'nails', r: 1.4, v: 7, under: .8, tell: .8, dmg: .7, c: [.20, .32, .62], d: [.05, .07, .16] },
  noon_ray: { shape: 'beam', of: 'light', l: 8, sweep: 50, dur: 1.2, tell: 1.1, dmg: .7, burn: .5, ...SUN },
  noon_furrow: { shape: 'line', of: 'stone', l: 7, w: .7, v: 11, tell: .95, dmg: .85, c: [.80, .60, .26], d: [.14, .18, .36] },
  noon_hand: { shape: 'dash', of: 'shadow', l: 11, w: 1.3, v: 12, tell: 1.2, dmg: 1, knock: 5, clip: 'cast' },
  noon_twelve: { shape: 'round', of: 'fire', r: 7.5, hole: 3.2, tell: 1.6, dmg: 1.1, burn: .6, clip: 'cast', ...SUN },
  noon_out: { shape: 'rain', of: 'metal', n: 10, how: 'spiral', R: 6, r: 1.15, gap: .16, tell: 1.15, dmg: .85, clip: 'cast', ...SUN },
});
export const FOES = foes({
  v_noon_heap: { name: 'Scarab Heap', role: 'swarm', acts: ['noon_swallow'], voice: 'noon_heap', blow: .46, r: .55, blood: .5 },
  v_noon_priest: { name: 'Sun Priest', role: 'caster', acts: ['noon_ray'], voice: 'noon_priest', blow: .5, glow: ['fire', .15] },
  v_noon_legionary: { name: 'Buried Legionary', role: 'guard', acts: ['noon_furrow'], voice: 'noon_legionary', blow: .54, r: .62 },
  v_noon_sunpriest: { name: 'The Sun Priest of the Sixth Hour', title: 'It is noon because he has not finished speaking', role: 'guardian', acts: ['noon_hand', 'noon_twelve', 'noon_out'], stages: [0, 1, 2], r: 1.1, voice: 'noon_sunpriest', stands: 17.3, blow: .8 },
}, DEEDS);
export const moves = people({
  v_noon_priest: { gait: 'glide', idle: 'pray', R: 'staff', atk: 'bash', atk2: 'sweep', cast: 'raise', weight: 0, feel: 'calm', hurts: 'stiff', skirt: 1 },
  v_noon_legionary: { gait: 'wade', idle: 'guard', R: 'spear', L: 'shield', atk: 'thrust', atk2: 'shove', cast: 'stomp', weight: 1, feel: 'iron', hurts: 'guard' },
  v_noon_sunpriest: { gait: 'stride', idle: 'proud', R: 'staff', L: 'swing', atk: 'sweep', atk2: 'bash', cast: 'summon', weight: 1, feel: 'calm', hurts: 'stiff', skirt: 1, boss: 1 },
}, quick({ v_noon_heap: blob({ like: 'heap', temper: 'twitchy', atk: 'slap', atk2: 'fall', cast: 'burst', rise: 'ground' }) }));
export const VOICES = voices({ noon_heap: 'insect dry quick', noon_priest: 'man clean slow bell', noon_legionary: 'man deep dry metal', noon_sunpriest: 'choir deep loud slow bell fire' });
export const ONLY = rule({ hour: { kind: 'glare', of: 'fire', every: 38, dmg: .6, by: ['v_noon_obelisk_a', 'v_noon_obelisk_b', 'v_noon_post', 'v_noon_gate'], says: ['It strikes noon. Into the shade', 'The sun is looking', ''] } }, { stages: { 1: ['hour'] }, says: ['He strikes noon. There are no shadows left', 'He has put out the sun, and burns in its place'] });
