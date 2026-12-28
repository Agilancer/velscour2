// The Flooded Crypts, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { cistern } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: cistern, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'inside', high: '#f0ccc4', shadow: '#33406a', low: '#1c2438', mist: .25, dark: .2, wet: .5, from: 'behind' }),
  air: { saltrise: { n: 44, v: [.03, .42, .03], sway: .8, s: [.02, .045], how: 3, c: [.92, .74, .78], a: .7, add: 0, high: 7 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things, 't_urn:1.2 t_candle_floor:1.4'),
  song: { root: 50.4, mode: [0, 1, 4, 5, 7, 8, 11], beat: .82, lead: 'glass', often: .26, drone: 'bowls', drum: '........o...x...', bass: [0, 1, -4, 0] },
};
