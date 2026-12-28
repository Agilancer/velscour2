// The Great Hunt: The Scarab Emperor, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { chitin } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: chitin, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  // A sun like a coin behind the dust it throws up; what is in the shade is the blue of its wing cases
  mood: mood({ hour: 'dusk', high: '#ecc884', shadow: '#2a6470', low: '#7c6a2c', mist: .5, dark: .1, wet: 0, from: 'left', more: { sat: .95 } }),
  air: { chitindust: { n: 130, v: [1.1, .08, .5], sway: 1.2, s: [.014, .042], how: 3, c: [.72, .58, .22], a: .6, add: 0, high: 5 } },
  brittle: Object.fromEntries(Object.entries(things.brittle || {}).map(([m, [of, n, r, h, o = {}]]) => [m, [of, n, r, h, o]])), litter: litterOf(things),
  song: { root: 44.3, mode: [0, 1, 5, 6, 10], beat: .50, lead: 'slats', often: .34, drone: 'engine', drum: 'x.xx..x.x.xx..o.', bass: [0, 1, 0, -5] },
};
