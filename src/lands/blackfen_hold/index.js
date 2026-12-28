// Blackfen Hold, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { moat } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: moat, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'storm', high: '#c4d2b0', shadow: '#33443a', low: '#1a2418', mist: .5, dark: .1, wet: .9, from: 'right' }),
  air: { holdrain: { n: 420, v: [.8, -9.5, .5], sway: .1, s: [.012, .026], how: 2, c: [.58, .68, .60], a: .6, add: .2, high: 10 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 53.4, mode: [0, 2, 3, 5, 7, 9, 10], beat: .80, lead: 'fiddle', often: .26, drone: 'wind', drum: 'x.....x...x.....', bass: [0, -2, -5, 0] },
};
