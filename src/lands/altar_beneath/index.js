// The Altar Beneath the Meat, everything of it: fetched when somebody goes there (lands/bring.js).
import { altar } from './kit.js'; import { MEAT } from './foes.js'; import { MEAT_WHO, MEAT_DIE, MEAT_IS, MEAT_FALLS, MEAT_OWN, MEAT_BEASTS } from './motion.js'; import { altarStrikes } from './deeds.js'; import { AltarBeneath } from './only.js'; import { voices } from './voices.js';
export const land = {
  kit: altar, foes: MEAT, who: MEAT_WHO, die: MEAT_DIE, is: MEAT_IS, falls: MEAT_FALLS, own: MEAT_OWN, beasts: MEAT_BEASTS, deeds: altarStrikes, only: AltarBeneath, voices,
  // the light one sees through one's own eyelid: a dull rose from above, tallow yellow low down, and the shade the colour of a bruise
  mood: { moon: '#dcc6c4', moonK: 2.9, dir: [-.42, .82, -.26], sky: '#727688', ground: '#4a3426', hemi: 1.9, env: 1.05, fog: [.040, .028, .034], low: [.060, .024, .032], mist: 1.5, thick: .12, deep: .12, far: 29, exp: 1.5, back: '#0a0409', wet: .55, tint: [1.05, 1.0, .93], shade: [.92, .97, 1.08], sat: 1.0, con: 1.10, rim: [.22, .26, .38] },
  air: { tallowmotes: { n: 260, v: [.05, .10, .04], sway: .9, s: [.012, .040], how: 1, c: [1.0, .74, .46], a: .55, add: .55, high: 6 } },                         // fat, warm enough to float, going up and down with the breath
  brittle: {},
  litter: 't_clay_jar:3 t_urn:2 t_bone_pile:2',
};
