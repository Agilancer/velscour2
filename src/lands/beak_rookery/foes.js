// Who practises in the Beak Rookery: a bare draft, three and the doctor himself.
import { acts, foes, rule, voices } from '../quick.js'; import { people } from '../../anim/quickfolk.js'; import { beasts as quick, flyer } from '../../anim/quickbeasts.js';
export const DEEDS = acts({
  beak_lance: { shape: 'line', of: 'nails', l: 6.5, w: .5, v: 16, tell: .95, dmg: .8, bleed: 1 },
  beak_stoop: { shape: 'dash', of: 'feathers', l: 7, w: .7, v: 12, tell: .9, dmg: .7 },
  beak_arm: { shape: 'cone', of: 'blood', r: 3.6, tell: 1.0, dmg: .85, knock: 4 },                                                        // the arm of somebody much larger
  beak_chalk: { shape: 'spots', of: 'salt', how: 'chase', n: 6, r: 1.35, gap: .28, tell: 1.15, dmg: .8, c: [1.2, 1.3, 1.4], d: [.4, .44, .5] },     // he chalks a circle, and in it something of yours is halved
  beak_sew: { shape: 'trio', of: 'iron', l: 8, w: .6, fan: 34, tell: 1.25, dmg: .8 },
  beak_halves: { shape: 'wall', of: 'bone', w: 6, thick: .7, stay: 4, v: 1.6, far: 6, tell: 1.25, dmg: .9 },
});
export const FOES = foes({
  v_beak_doctor: { name: 'Plague Doctor', role: 'caster', acts: ['beak_lance'], voice: 'beak_doctor', blow: .56, r: .5 },
  v_beak_crow: { name: 'Stitched Crow', role: 'flyer', acts: ['beak_stoop'], voice: 'beak_crow', blow: .54, r: .5 },
  v_beak_patient: { name: 'Patient', role: 'bruiser', acts: ['beak_arm'], voice: 'beak_patient', blow: .56, r: .55, blood: 1.4 },
  v_beak_halfpenny: { name: 'Doctor Halfpenny', title: 'Two opinions, and both of them are his', role: 'guardian', acts: ['beak_chalk', 'beak_sew', 'beak_halves'], stages: [0, 1, 2], r: 1.0, voice: 'beak_halfpenny', stands: 19, blow: .6, blood: 1.3 },
}, DEEDS);
export const moves = people({
  v_beak_doctor: { gait: 'stalk', idle: 'watch', R: 'spear', atk: 'thrust', atk2: 'stab', cast: 'push', weight: 1, feel: 'lithe', skirt: 1, hurts: 'stiff' },
  v_beak_patient: { gait: 'drag', idle: 'sag', atk: '~hew', atk2: '~sweep', cast: 'scream', weight: 1, feel: 'lax', skirt: 1, hurts: 'crawl', die: 'knees' },
  v_beak_halfpenny: { gait: 'puppet', idle: 'twitch', R: 'swing', L: 'ready', atk: 'chop', atk2: 'flick', cast: 'clap', weight: 2, feel: 'loose', boss: 1, rise: 'plank', hurts: 'whip' },
}, quick({ v_beak_crow: flyer({ like: 'bird', temper: 'twitchy', speed: 4.6, atk: 'peck', atk2: 'dive', cast: 'shriek' }) }));
export const VOICES = voices({ beak_doctor: 'man hollow dry soft metal', beak_crow: 'bird shrill rough wings', beak_patient: 'man wet slow loud sobbing', beak_halfpenny: 'giant high quick clean metal bone' });
export const ONLY = rule({ lamp: { kind: 'glare', of: 'light', every: 34, says: ['Next! Out of the light!', 'The lamp is on', 'They will call you again'] } }, { says: ['He wants a second opinion', 'The halves disagree'] });
