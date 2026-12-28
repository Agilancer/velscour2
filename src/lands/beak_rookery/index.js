// The Beak Rookery, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { beak } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: beak, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'storm', high: '#dce8f2', shadow: '#5a3c22', low: '#2e1a0c', mist: .4, dark: .15, wet: .8, from: 'behind' }),
  air: { gutterrain: { n: 420, v: [-1.6, -9.0, .4], sway: .1, s: [.012, .026], how: 2, c: [.80, .84, .90], a: .6, add: .3, high: 10 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 80.1, mode: [0, 1, 3, 4, 7, 8, 10], beat: .56, lead: 'saw', often: .30, drone: 'strings', drum: 'x..o..x..o..x.o.', bass: [0, 1, -4, -1] },
};
