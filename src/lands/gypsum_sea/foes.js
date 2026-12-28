// Who wears black in the White Gypsum Sea: a bare draft, three and the king.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
const INK = { c: [.16, .17, .24], d: [.03, .03, .05], edge: [1.7, .16, .14] }, RED = { edge: [1.9, .22, .16] };
export const DEEDS = acts({
  chalk_under: { shape: 'dive', of: 'sand', r: 1.4, v: 7, under: .8, tell: .85, dmg: .75, c: [.80, .82, .86], d: [.20, .21, .26], ...RED },
  chalk_look: { shape: 'cone', of: 'light', r: 4.6, dur: .5, tell: 1.05, dmg: .6, weaken: 25, ...RED },
  chalk_mark: { shape: 'lob', of: 'ink', n: 2, r: 1.3, R: 2.6, high: 5, tell: .95, dmg: .7, slow: 20, ...INK },
  chalk_shadow: { shape: 'cross', of: 'shadow', l: 9, w: 1.0, n: 2, gap: .6, tell: 1.2, dmg: .85, clip: 'cast', ...INK },
  chalk_veils: { shape: 'path', of: 'cloth', l: 9, w: 1.1, v: 8, stay: 2, tell: 1.15, dmg: .85, clip: 'cast', ...INK },
  chalk_dark: { shape: 'ring', of: 'void', r: 8.5, v: 5.5, gaps: 3, wide: 52, tell: 1.3, dmg: .95, clip: 'cast', ...INK },
});
export const FOES = foes({
  v_chalk_crawler: { name: 'Blind Crawler', role: 'swarm', acts: ['chalk_under'], voice: 'chalk_crawler', blow: .56, r: .55 },
  v_chalk_monk: { name: 'White Monk', role: 'caster', acts: ['chalk_look'], voice: 'chalk_monk', blow: .58, r: .5 },
  v_chalk_grinder: { name: 'Black Grinder', role: 'bruiser', acts: ['chalk_mark'], voice: 'chalk_grinder', blow: .58, r: .6 },
  v_chalk_king: { name: 'The Alabaster King', title: 'One can see what he has swallowed', role: 'guardian', acts: ['chalk_shadow', 'chalk_veils', 'chalk_dark'], stages: [0, 1, 2], r: 1.0, voice: 'chalk_king', stands: 17.5, blow: .76 },
}, DEEDS);
export const moves = people({
  v_chalk_monk: { gait: 'glide', idle: 'pray', R: 'staff', atk: 'bash', atk2: 'thrust', cast: 'spread', weight: 0, feel: 'calm', skirt: 1, hurts: 'stiff' },
  v_chalk_grinder: { gait: 'burden', idle: 'slack', R: 'maul', L: 'swing', atk: 'slam', atk2: 'chop', cast: '~throw', weight: 2, feel: 'fat', hurts: 'load', rise: 'heave' },
  v_chalk_king: { gait: 'stride', idle: 'calm', R: 'greatsword', boss: 1, atk: 'mow', atk2: 'split', cast: 'summon', weight: 1, feel: 'calm', skirt: 1, hurts: 'stiff', rise: 'throne' },
}, quick({ v_chalk_crawler: quad({ like: 'lizard', temper: 'twitchy', speed: 4.6, atk: 'bite', atk2: 'swipe', cast: 'spit' }) }));
export const VOICES = voices({ chalk_crawler: 'beast dry low quick breath', chalk_monk: 'man soft hollow slow bell', chalk_grinder: 'man deep rough dry stone', chalk_king: 'man clean deep slow loud glass' });
export const ONLY = rule({ steps: { kind: 'hush', of: 'sand', every: 32, first: .5, who: ['v_chalk_crawler'], says: ['Something goes under the crust. Stand still', '', 'It has gone by', 'It heard your steps'] } }, { says: ['He tears off every veil. Yours first', 'All the light goes into him'] });
