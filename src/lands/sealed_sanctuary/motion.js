// How everybody in the Sealed Sanctuary moves, put together: the two-legged (men.js) and what goes as nothing else goes (worm.js).
import { MEN_WHO, MEN_DIE, MEN_IS, MEN_FALLS, MEN_OWN } from './men.js'; import { WORM_WHO, WORM_BEASTS } from './worm.js';
export const INK_WHO = { ...MEN_WHO, ...WORM_WHO }, INK_DIE = MEN_DIE, INK_IS = MEN_IS, INK_FALLS = MEN_FALLS, INK_OWN = MEN_OWN, INK_BEASTS = { ...WORM_BEASTS };
