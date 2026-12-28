// Who worships in the Temple of the Sunless Dynasty: a bare draft, three and the king who ate the dawn.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, quad } from '../../anim/quickbeasts.js';
const NIGHT = { c: [.42, .46, 1.3], d: [.05, .06, .22], edge: [1.6, 1.6, 2.6] }, DAWN = { c: [1.6, 1.25, .60], d: [.44, .30, .10] };
export const DEEDS = acts({
  lapis_look: { shape: 'cone', of: 'void', r: 4.2, deg: 60, tell: 1.0, dmg: .75, slow: 20, ...NIGHT },                          // the face at his belt looks up
  lapis_stand: { shape: 'dive', of: 'shadow', r: 1.4, v: 7, under: .8, tell: .85, dmg: .75, ...NIGHT },                            // flat on the floor, until the ears are under you
  lapis_star: { shape: 'spot', of: 'metal', r: 1.6, from: 'sky', tell: 1.1, dmg: .95, ...DAWN },                                    // he has picked one, and lets go of it
  lapis_eat: { shape: 'suck', of: 'gas', r: 5, dur: 1.8, pull: 3, tell: 1.25, dmg: .7, clip: 'cast', ...NIGHT },
  lapis_rays: { shape: 'cross', of: 'light', l: 9, n: 2, gap: .7, w: .7, tell: 1.3, dmg: .85, clip: 'cast', ...DAWN },
  lapis_morning: { shape: 'dash', of: 'fire', l: 10, w: 1.0, v: 15, tell: 1.1, dmg: .9, knock: 5, clip: 'cast', ...DAWN },
});
export const FOES = foes({
  v_lapis_lord: { name: 'Belly Mask Lord', role: 'bruiser', acts: ['lapis_look'], voice: 'lapis_lord', life: .7, blow: .5, r: .6, blood: .6 },
  v_lapis_ear: { name: 'Ear Shadow', role: 'runner', acts: ['lapis_stand'], voice: 'lapis_ear', blow: .48, r: .55 },
  v_lapis_reader: { name: 'Star Reader', role: 'caster', acts: ['lapis_star'], voice: 'lapis_reader', blow: .5, r: .5, blood: 1.2 },
  v_lapis_pharaoh: { name: 'The Pharaoh Who Ate the Dawn', title: 'He was hungry, and it was early', role: 'guardian', acts: ['lapis_eat', 'lapis_rays', 'lapis_morning'], stages: [0, 1, 2], r: 1.2, voice: 'lapis_pharaoh', stands: 18, blow: .66, blood: 1.4 },
}, DEEDS);
export const moves = people({
  v_lapis_lord: { gait: 'glide', idle: 'proud', R: 'staff', atk: 'sweep', atk2: 'bash', cast: 'spread', weight: 2, feel: 'ghost', skirt: 1, hurts: 'stiff', die: 'knees' },
  v_lapis_reader: { gait: 'prowl', idle: 'sway', atk: 'claw', atk2: 'rake', cast: 'raise', weight: 0, feel: 'lax', skirt: 1, hurts: 'whip', die: 'slow' },
  v_lapis_pharaoh: { gait: 'burden', idle: 'heavy', R: 'swing', L: 'free', atk: 'mow', atk2: '~claw', cast: 'drink', weight: 2, feel: 'fat', skirt: 1, boss: 1, rise: 'throne', hurts: 'heavy' },
}, quick({ v_lapis_ear: quad({ like: 'hound', temper: 'mad', speed: 4.8, atk: 'bite', atk2: 'pounce', cast: 'howl' }) }));
export const VOICES = voices({ lapis_lord: 'choir deep slow soft', lapis_ear: 'hound hollow dry quick breath', lapis_reader: 'crone hollow slow bone', lapis_pharaoh: 'giant wet slow loud fire' });
export const ONLY = rule({ lamps: { kind: 'thing', of: 'shadow', does: 'light', by: ['v_lapis_lamp_a'], n: 8, r: 5, min: 2, rest: 22, says: ['You put the lamp out. There they are'] } }, { says: ['He has eaten too much of it', 'It is morning. It has never been morning here'] });
