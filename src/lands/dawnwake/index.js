// Aboard the Dawnwake, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { keel } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: keel, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // powder smoke with the day behind it: white from above, blue in every shadow, and the flash of a gun in between
  mood: mood({ hour: 'storm', high: '#efe8da', shadow: '#3e5880', low: '#8a7c74', mist: .6, dark: .2, wet: .3, from: 'left' }),
  air: { keelsmoke: { n: 60, v: [2.6, .10, .3], sway: 1.2, s: [.05, .14], how: 3, c: [.80, .78, .74], a: .35, add: 0, high: 5 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 63.5, mode: [0, 2, 4, 7, 9], beat: .34, lead: 'lute', often: .30, drone: 'surf', drum: 'x.o.x.oox.o.x.oo', bass: [0, 0, 5, -5] },
};
