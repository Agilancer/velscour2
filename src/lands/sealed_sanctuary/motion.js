// How everybody in the Sealed Sanctuary moves, put together: the two-legged (men.js, keepers.js) and what goes as nothing else goes (worm.js).
import { MEN_WHO, MEN_DIE, MEN_IS, MEN_FALLS, MEN_OWN } from './men.js'; import { KEEP_WHO, KEEP_IS, KEEP_FALLS, KEEP_OWN } from './keepers.js'; import { WORM_WHO, WORM_BEASTS } from './worm.js';
export const INK_WHO = { ...MEN_WHO, ...KEEP_WHO, ...WORM_WHO }, INK_DIE = MEN_DIE, INK_IS = { ...MEN_IS, ...KEEP_IS }, INK_FALLS = { ...MEN_FALLS, ...KEEP_FALLS }, INK_OWN = { ...MEN_OWN, ...KEEP_OWN }, INK_BEASTS = { ...WORM_BEASTS };
