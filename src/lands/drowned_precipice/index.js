// The Drowned Precipice, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { ledge } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: ledge, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'under', high: '#d4eee6', shadow: '#3e6466', low: '#4e8a84', mist: .35, dark: .1, wet: .7, from: 'left' }),
  air: { ledgespray: { n: 70, v: [.15, -1.6, .1], sway: .5, s: [.02, .05], how: 3, c: [.72, .92, .88], a: .55, add: 0, high: 9 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things, 't_crate:1 t_barrel:1'),
  song: { root: 95.2, mode: [0, 2, 5, 7, 9], beat: .56, lead: 'slats', often: .32, drone: 'surf', drum: 'x...o.x...o.', bass: [0, -5, -3, 2] },
};
