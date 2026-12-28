// The Siren Reef, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood, litterOf } from '../quickkit.js'; import { siren } from './kit.js'; import { things } from './things.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: siren, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'under', high: '#ffd0c4', shadow: '#5a3468', low: '#2c8a84', mist: .35, dark: .15, wet: .7, from: 'right' }),
  air: { sirenlight: { n: 90, v: [.05, .55, .05], sway: .9, s: [.012, .034], how: 1, c: [.40, 1.0, .90], a: .6, add: 1, high: 6 } },
  brittle: { ...things.brittle, v_siren_plant: ['clay', 11, .28, 1.09, { goods: 'resin' }] }, litter: litterOf(things),
  song: { root: 95.2, mode: [0, 1, 4, 7, 8], beat: .84, lead: 'voice', often: .36, drone: 'choir', drum: '....x.......o...', bass: [0, 1, -4, 0] },
};
