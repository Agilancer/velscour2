// How they sound, and what the place itself says (oss_...). A: audio.js, c: the machine, o: where to, t: when, w: wake attack die roar wail, s: how big.
import { voices as A } from './climbers.js'; import { voices as B } from './swinging.js'; import { voices as C } from './sexton.js';
export const voices = (V) => ({ ...A(V), ...B(V), ...C(V) });
