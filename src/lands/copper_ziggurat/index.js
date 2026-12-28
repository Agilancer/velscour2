// The Ziggurat of the Sun, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { zigg } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: zigg, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // The third hour comes from one side only: what looks at it glows, and what does not is green and cold
  mood: mood({ hour: 'dusk', high: '#ffb070', shadow: '#2f7468', low: '#3c6a60', mist: .3, dark: .1, wet: .1, more: { dir: [-.86, .44, .10], moonK: 4.6, hemi: 2.0 } }),
  air: { copperscale: { n: 70, v: [.12, .45, .06], sway: .7, s: [.012, .030], how: 3, c: [1.6, .72, .28], a: .8, add: .5, high: 7 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things, 't_clay_jar:.4'),
  song: { root: 49.7, mode: [0, 3, 5, 6, 7, 10], beat: .56, lead: 'gong', often: .22, drone: 'engine', drum: 'x...x.x...x...o.', bass: [0, 3, -2, 0] },
};
