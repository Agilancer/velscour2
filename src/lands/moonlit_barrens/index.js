// The Moonlit Barrens, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { ebb } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: ebb, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // the tenth hour: a full moon, the ground brighter than the sky, and green in every shadow
  mood: mood({ hour: 'night', high: '#dce6fc', shadow: '#2c6470', low: '#1d4652', mist: .25, dark: .15, wet: .35, from: 'left' }),
  air: { ebbsilver: { n: 80, v: [.5, .03, .22], sway: 1.0, s: [.010, .026], how: 1, c: [.90, .98, 1.2], a: .8, add: 1, high: 4 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 88.6, mode: [0, 2, 3, 7, 8], beat: 1.04, lead: 'fiddle', often: .20, drone: 'bowls', drum: 'o...............', bass: [0, -4, -2, -5] },
};
