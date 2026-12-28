// Who is about on the Caravan Road: a bare draft, three and the despot.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
const DUST = { c: [.78, .68, .54], d: [.30, .30, .34] };
export const DEEDS = acts({
  trek_spit: { shape: 'cone', of: 'sand', r: 4, dur: .5, tell: .8, dmg: .6, weaken: 15, ...DUST },
  trek_slide: { shape: 'dash', of: 'smoke', l: 9, w: .8, v: 15, tell: .85, dmg: .8, bleed: .4, ...DUST },
  trek_burst: { shape: 'round', of: 'maggots', r: 3.4, tell: 1.15, dmg: 1, slow: 25 },
  trek_return: { shape: 'bolt', of: 'wood', body: 'quill', n: 5, fan: 34, waves: 2, gap: .5, v: 11, l: 13, tell: .9, dmg: .75, c: [.72, .60, .42], d: [.22, .18, .16], clip: 'cast' },
  trek_fan: { shape: 'rain', of: 'bone', body: 'quill', n: 11, how: 'row', R: 6, r: 1.1, gap: .13, tell: 1.25, dmg: .85, clip: 'cast' },
  trek_open: { shape: 'ring', of: 'blood', r: 8, v: 5.5, gaps: 3, wide: 48, tell: 1.3, dmg: .95, clip: 'cast' },
});
export const FOES = foes({
  v_trek_jackal: { name: 'Sand Jackal', role: 'swarm', acts: ['trek_spit'], voice: 'trek_jackal', blow: .6, r: .5 },
  v_trek_raider: { name: 'Dune Raider', role: 'runner', acts: ['trek_slide'], voice: 'trek_raider', blow: .62, r: .55 },
  v_trek_camel: { name: 'Corpse Camel', role: 'heavy', acts: ['trek_burst'], voice: 'trek_camel', blow: .66, r: .85, blood: 1.4 },
  v_trek_despot: { name: 'The Quiverback Despot', title: 'Thirty years they have shot at him, and he has kept every arrow', role: 'guardian', acts: ['trek_return', 'trek_fan', 'trek_open'], stages: [0, 1, 2], r: 1.2, voice: 'trek_despot', stands: 17.3, blow: .8 },
}, DEEDS);
export const moves = people({
  v_trek_raider: { gait: 'prowl', idle: 'crouch', R: 'spear', L: 'shield', atk: 'thrust', atk2: 'lunge', charge: 'lunge', cast: 'lunge', weight: 0, feel: 'lithe', hurts: 'light', skirt: 1 },
  v_trek_despot: { gait: 'stalk', idle: 'heavy', R: 'low', atk: 'bash', atk2: 'stomp', cast: 'raise', weight: 2, feel: 'heavy', hurts: 'heavy', boss: 1 },
}, quick({ v_trek_jackal: quad({ like: 'hound', temper: 'twitchy', speed: 5, atk: 'bite', atk2: 'pounce', cast: 'spit' }), v_trek_camel: quad({ like: 'horse', temper: 'heavy', weight: 1, speed: 3.4, atk: 'stomp', atk2: 'bite', cast: 'stamp' }) }));
export const VOICES = voices({ trek_jackal: 'hound high dry quick', trek_raider: 'man dry rough quick wind', trek_camel: 'beast deep wet hollow slow', trek_despot: 'giant deep rough old wood' });
export const ONLY = rule({ gust: { kind: 'wind', of: 'sand', every: 36, push: 1.8, by: ['v_trek_low', 'v_trek_post', 'v_trek_cart'], says: ['The dunes are moving. Get into the lee', 'Hold on', ''] } }, { says: ['He kneels down. The whole fan goes up', 'His back is empty. What the arrows held shut comes open'] });
