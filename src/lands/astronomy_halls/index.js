// The Buried Observatory, a bare draft: fetched when somebody finds the door (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { azimuth } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: azimuth, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // pinholes in a dome of ink; everything that shines is brass and has been oiled this morning
  mood: mood({ hour: 'inside', high: '#fff0cc', shadow: '#2c4878', low: '#101c38', mist: .05, dark: .30, wet: .30, from: 'right' }),
  air: { azimuthspark: { n: 46, v: [.02, -.05, .02], sway: .4, s: [.010, .022], how: 1, c: [1.4, 1.1, .6], a: .8, add: 1, high: 6 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 70.3, mode: [0, 2, 4, 6, 9, 11], beat: .34, lead: 'wheel', often: .36, drone: 'wires', drum: 'x...x...x...x.o.', bass: [0, 2, -5, 4] },
};
