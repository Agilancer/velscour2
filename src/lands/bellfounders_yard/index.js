// The Bellfounder's Yard, everything of it: fetched when somebody goes there (lands/bring.js).
import { bellyard } from './kit.js'; import { YARD } from './foes.js'; import { YARD_WHO, YARD_DIE, YARD_IS, YARD_FALLS, YARD_OWN, YARD_BEASTS } from './motion.js'; import { yardStrikes } from './deeds.js'; import { Yard } from './only.js'; import { voices } from './voices.js';
export const land = {
  kit: bellyard, foes: YARD, who: YARD_WHO, die: YARD_DIE, is: YARD_IS, falls: YARD_FALLS, own: YARD_OWN, beasts: YARD_BEASTS, deeds: yardStrikes, only: Yard, voices,
  // a green night: the moon comes through copper smoke, and everything it does not reach is brown and soot
  mood: { moon: '#d3dccb', moonK: 3.6, dir: [-.42, .84, -.22], sky: '#75868a', ground: '#54432f', hemi: 2.6, env: 1.15, fog: [.024, .031, .026], low: [.032, .042, .030], mist: 1.3, thick: .10, deep: .07, far: 31, exp: 1.55, back: '#040805', wet: .32, tint: [1.04, 1.0, .96], shade: [.95, 1.01, 1.01], sat: 1.0, con: 1.10, rim: [.16, .24, .17] },
  air: { greensoot: { n: 210, v: [.25, .85, -.15], sway: .7, s: [.010, .030], how: 2, c: [.95, .72, .30], a: .8, add: 1, high: 7 } },
  brittle: {}, litter: 't_barrel:2 t_crate:2',
};
