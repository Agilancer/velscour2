// How they move: laid together from the three files of the people.
import * as A from './climbers.js'; import * as B from './swinging.js'; import * as C from './sexton.js';
const all = (k) => ({ ...A[k], ...B[k], ...C[k] });
export const HUNG_WHO = all('who'), HUNG_DIE = all('die'), HUNG_IS = all('is'), HUNG_FALLS = all('falls'), HUNG_OWN = all('own'), HUNG_BEASTS = all('beasts');
