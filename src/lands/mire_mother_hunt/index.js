// The Great Hunt: The Mire Mother, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { mire } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: mire, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: { ...mood({ hour: 'night', high: '#e8dcb0', shadow: '#4a4450', low: '#2a221c', mist: .3, dark: .1, wet: .5, from: 'left' }), exp: 1.7 },
  air: { mirecotton: { n: 40, v: [.3, .05, .16], sway: 1.6, s: [.03, .07], how: 3, c: [.88, .88, .86], a: .7, add: 0, high: 6 } },
  brittle: { ...Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), v_mire_sack: ['straw', 11, 0.49, 0.75, { fill: ['rats'] }] }, litter: litterOf(things, 'h_firewood:1 t_bone_pile:1'),
  song: { root: 40, mode: [0, 2, 3, 7, 8], beat: .88, lead: 'conch', often: .28, drone: 'wind', drum: 'x.....x.o.......', bass: [0, 0, 3, -4] },
};
