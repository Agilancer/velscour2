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
  mood: { moon: '#eef3ea', moonK: 4.6, dir: [-.46, .80, -.36], sky: '#8fa2b4', ground: '#47463f', hemi: 3.1, env: 1.25, fog: [.092, .096, .092], low: [.140, .148, .146], mist: 1.5, thick: .10, deep: .08, far: 33, exp: 1.45, back: '#0b0d0f', wet: .20, blood: [.150, .0050, .0040], bloodK: .30, lift: [.026, .027, .030], tint: [1.05, 1.0, .91], shade: [.93, .98, 1.06], sat: 1.02, con: 1.16, rim: [.26, .30, .34] },
  air: { millflour: { n: 620, v: [.16, -.30, .10], sway: .50, s: [.012, .036], how: 1, c: [1.0, .97, .86], a: .62, add: .10, high: 9 } },
  // whatever has flour in it leaves it in the air when it goes (only.js)
  brittle: {
    v_mill_sack: ['straw', 11, .46, 1.0, { along: 'y', fill: ['bones'], goods: 'hair' }], v_mill_sacks: ['straw', 18, 1.5, 1.9, { big: true, fill: ['rats'], goods: 'hair', rich: [1.4, 1, 1] }], v_mill_drift: ['bone', 12, 1.0, .55, { mix: 'flesh', fill: ['bones'] }], v_mill_trap: ['wood', 14, .85, .9, { along: 'z', mix: 'straw', fill: ['rats'] }],
    v_mill_trough: ['wood', 14, 1.2, 2.1, { along: 'x', mix: 'flesh', goods: 'nails' }], v_mill_rack: ['wood', 16, 1.0, 2.6, { along: 'y', mix: 'wax', goods: 'nails' }], v_mill_runner: ['stone', 10, 1.0, 1.7, { big: true, mix: 'iron', rich: [.8, 1, 2] }], v_mill_reeds: ['straw', 9, .6, 1.5, { along: 'y', fill: ['flies'] }],
  },
  litter: 'v_mill_sack:4 h_sacks:2 t_barrel:2 t_crate:1.6 v_mill_trap:1.6 v_mill_drift:1.2 h_firewood:.8 v_mill_reeds:.8 v_mill_trough:.5 t_bone_pile:1.2',
};
