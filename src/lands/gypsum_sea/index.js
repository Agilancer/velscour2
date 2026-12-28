// The White Gypsum Sea, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { chalk } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: chalk, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // The fifth hour: from everywhere at once, next to no sun of its own and so next to no shadow
  mood: mood({ hour: 'snow', high: '#eceff4', shadow: '#a8aeb8', low: '#b4b9c2', mist: .55, dark: .1, wet: 0, more: { dir: [-.05, .996, -.05], moonK: 2.3, hemi: 2.6, exp: 1.5, sat: 1.0 } }),
  air: { chalkveil: { n: 80, v: [.5, -.06, .3], sway: .9, s: [.012, .034], how: 3, c: [.16, .17, .21], a: .8, add: 0, high: 6 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things, 't_clay_jar:.4'),
  song: { root: 105.3, mode: [0, 1, 5, 6, 10], beat: .90, lead: 'saw', often: .20, drone: 'choir', drum: 'o...............', bass: [0, 1, -6, 0] },
};
