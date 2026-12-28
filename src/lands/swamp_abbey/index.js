// Mourncross, the Swamp Abbey, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { abbey } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: abbey, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'dusk', high: '#f6dc98', shadow: '#465f6c', low: '#3a3820', mist: .35, dark: .0, wet: .2, from: 'left' }),
  air: { sickchaff: { n: 70, v: [.35, .10, .12], sway: 1.1, s: [.018, .05], how: 3, c: [.86, .70, .26], a: .8, add: 0, high: 6 } },          // straw dust in yellow smoke
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 56.6, mode: [0, 2, 3, 5, 7, 8, 10], beat: .88, lead: 'chant', often: .28, drone: 'choir', drum: 'o...o...o.o.o...', bass: [0, -2, -4, -5] },
};
