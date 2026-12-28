// Wreckers' Cove, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { cove } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: cove, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'night', high: '#aab0ee', shadow: '#343a72', low: '#5a5c20', mist: .35, dark: .2, wet: .75, from: 'behind' }),
  air: { covedrip: { n: 70, v: [.1, -2.4, .1], sway: .2, s: [.010, .026], how: 1, c: [.62, .66, .98], a: .5, add: 0, high: 8 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 67.3, mode: [0, 1, 3, 6, 7, 10], beat: .70, lead: 'nails', often: .28, drone: 'wind', drum: 'x.....o.x..o....', bass: [0, 1, -5, -1] },
};
