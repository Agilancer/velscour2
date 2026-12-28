// The Red Canyon Tombs, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { gulch } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: gulch, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // Cold blue shade at the bottom; the sun is a strip high on the wall, and now and then a shaft of it finds a ledge
  mood: mood({ hour: 'dawn', high: '#c6d4ea', shadow: '#5e6672', low: '#5a7ea6', mist: .4, dark: .15, wet: 0, from: 'right', more: { sat: .82 } }),
  air: { gulchdust: { n: 60, v: [.18, -.10, .06], sway: .8, s: [.014, .036], how: 3, c: [1.0, .78, .50], a: .7, add: 0, high: 8 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things, 't_clay_jar:.4'),
  song: { root: 55.8, mode: [0, 1, 4, 5, 7, 8, 11], beat: .70, lead: 'whistle', often: .24, drone: 'wind', drum: 'x.....o.....o...', bass: [0, 1, -4, 0] },
};
