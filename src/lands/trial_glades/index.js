// The Trial Glades, everything of them: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { trials } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Trials } from './only.js';
export const land = {
  kit: trials, foes: FOES, deeds: DEEDS, voices: VOICES, only: Trials, ...moves,
  // between the glades it is the blue of a cellar at night; what colour there is belongs to the glade one stands in (kit.js, only.js)
  mood: { ...mood({ hour: 'under', high: '#b3bccf', shadow: '#1f2636', low: '#1a2030', mist: .60, dark: .41, wet: .30, from: 'behind', more: { sat: 1.04 } }), exp: 1.85 },
  air: { mothlight: { n: 46, v: [.06, .10, -.05], sway: 2.2, s: [.014, .036], how: 3, c: [.62, .70, .95], a: .9, add: 1, high: 4 } },               // small things that go from one light to the next
  brittle: { v_trial_eggs: ['bone', 14, .42, .38, { mix: 'straw', fill: ['flies'] }], v_trial_drum: ['wood', 12, .38, .7, { along: 'y', goods: 'nails' }], v_trial_cage: ['straw', 12, .42, .8, { goods: 'hair', fill: ['rats'] }], v_trial_lamp_b: ['fungus', 11, .46, .7, { goods: 'dust' }], v_trial_bells: ['paper', 9, .40, .6, {}] },
  litter: 'v_trial_eggs:3 v_trial_drum:.8 v_trial_cage:2.4 v_trial_lamp_b:1 v_trial_bells:1 t_bone_pile:.8 t_clay_jar:1 t_barrel:.3',
  song: { root: 65.4, mode: [0, 2, 3, 6, 7, 9, 10], beat: .84, lead: 'toll', often: .24, drone: 'choir', drum: 'o.......x.......', bass: [0, -2, 3, -5] },
};
