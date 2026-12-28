// Gullwrack Light, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { buoy } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: buoy, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'night', high: '#d2c6e6', shadow: '#5a5272', low: '#6c6680', mist: .8, dark: .1, wet: .6, from: 'right' }),
  air: { buoyfog: { n: 44, v: [.5, .05, -.3], sway: 1.6, s: [.10, .24], how: 3, c: [.56, .52, .68], a: .22, add: 0, high: 5 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 71.3, mode: [0, 2, 3, 7, 8], beat: .92, lead: 'conch', often: .20, drone: 'glow', drum: 'x...........o...', bass: [0, -4, -2, 0] },
};
