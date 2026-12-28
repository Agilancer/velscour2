// The Black Glass Desert, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { crater } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: crater, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // the ninth hour: nothing above; what light there is lies on edges, and it is the green of old bottles
  mood: mood({ hour: 'night', high: '#dcf4e0', shadow: '#3c5c4c', low: '#0c1a18', mist: .05, dark: .10, wet: .85, from: 'behind' }),
  air: { craterglint: { n: 44, v: [.03, -.10, .02], sway: .4, s: [.010, .024], how: 1, c: [.90, 1.3, 1.0], a: .8, add: 1, high: 5 } },
  brittle: things.brittle, litter: litterOf(things),
  song: { root: 39.5, mode: [0, 1, 5, 6, 10], beat: 1.0, lead: 'clock', often: .18, drone: 'glow', drum: 'x...............', bass: [0, 0, 0, -1] },
};
