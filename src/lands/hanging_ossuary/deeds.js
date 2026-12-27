// What their deeds do: laid together from the three files of the people.
import { deeds as A } from './climbers.js'; import { deeds as B } from './swinging.js'; import { deeds as C } from './sexton.js';
export const hungStrikes = (S) => ({ ...A(S), ...B(S), ...C(S) });
