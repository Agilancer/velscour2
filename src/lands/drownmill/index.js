// Drownmill, everything of it: fetched when somebody goes there (lands/bring.js).
import { instruments } from '../../audio/audio.js';
import { drownmill } from './kit.js';
import { MILL } from './foes.js';
import { MILL_WHO, MILL_DIE, MILL_IS, MILL_FALLS, MILL_OWN } from './motion.js';
import { MILL_BEASTS } from './beasts.js';
import { millStrikes } from './deeds.js';
import { Drownmill } from './only.js';
import { voices, sounds } from './voices.js';
instruments(sounds);
export const land = {
  kit: drownmill, foes: MILL, who: MILL_WHO, die: MILL_DIE, is: MILL_IS, falls: MILL_FALLS, own: MILL_OWN, beasts: MILL_BEASTS, deeds: millStrikes, only: Drownmill, voices,
  // no moon and no sun: a white lid, and flour that hands its light on until it comes from everywhere. What is wood or mud stays black under it; what is lit is yellow like bile, or blue like what lives in the bed
  mood: { moon: '#eef3ea', moonK: 4.6, dir: [-.46, .80, -.36], sky: '#9aa3a2', ground: '#47463f', hemi: 2.2, env: 1.0, fog: [.092, .096, .092], low: [.150, .152, .138], mist: 1.7, thick: .10, deep: .08, far: 33, exp: 1.45, back: '#0b0d0f', wet: .45, tint: [1.05, 1.0, .91], shade: [.93, .98, 1.06], sat: 1.02, con: 1.16, rim: [.26, .30, .34] },
  air: { millflour: { n: 620, v: [.16, -.30, .10], sway: .50, s: [.012, .036], how: 1, c: [1.0, .97, .86], a: .62, add: .10, high: 9 } },
  brittle: { v_mill_sack: ['wood', 9, .42, 1.0, { along: 'y', mix: 'straw' }] }, litter: 'v_mill_sack:3 h_sacks:2 t_barrel:2 t_crate:1.6',
};
