// Everybody's motion, laid together: men.js goes on two legs, beasts.js crawls, drags and hangs, lord.js stands where it has always stood.
import { MEN_WHO, MEN_DIE, MEN_IS, MEN_FALLS, MEN_OWN } from './men.js'; import { CRAWL_WHO, CRAWL_IS, CRAWL_BEASTS } from './beasts.js'; import { LORD_WHO, LORD_IS, LORD_BEASTS } from './lord.js';
export const MEAT_WHO = { ...MEN_WHO, ...CRAWL_WHO, ...LORD_WHO }, MEAT_DIE = MEN_DIE, MEAT_IS = { ...MEN_IS, ...CRAWL_IS, ...LORD_IS }, MEAT_FALLS = MEN_FALLS, MEAT_OWN = MEN_OWN, MEAT_BEASTS = { ...CRAWL_BEASTS, ...LORD_BEASTS };
