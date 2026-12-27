// The Widow's Canopy, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { silk } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Threads } from './only.js';
export const land = {
  kit: silk, foes: FOES, deeds: DEEDS, voices: VOICES, only: Threads, ...moves,
  // the moon comes through silk: it has no edge and no direction left, only a pearl's own light, and whatever is not silk is as dark as a plum
  mood: mood({ hour: 'night', high: '#e2ded2', shadow: '#352c3c', low: '#231a26', mist: .62, dark: .22, wet: .25, from: 'behind' }),
  air: { gossamer: { n: 46, v: [.34, -.05, .16], sway: 1.9, s: [.035, .085], how: 3, c: [.70, .66, .60], a: .55, add: 0, high: 8 } },          // single threads that have come loose and go somewhere
  brittle: { v_silk_hatbox: ['paper', 13, .44, .8, { goods: 'hair', rich: [1.2, 1.6, 1] }], v_silk_yarn: ['straw', 11, .42, .95, { goods: 'hair' }], v_silk_bundle: ['straw', 10, .62, .4, { mix: 'flesh', spill: 'blood', fill: ['flies'] }], v_silk_urn: ['clay', 11, .34, .8, { fill: ['ash', 'bones'], rich: [1, 1, 2.2], goods: 'dust' }], v_silk_clutch: ['fungus', 12, .62, .5, { spill: 'slime', fill: ['flies'] }] },
  litter: 'v_silk_hatbox:3 v_silk_yarn:3 v_silk_bundle:2.4 v_silk_urn:2 v_silk_clutch:1.6 p_cake:1.5 p_frames:1.5 t_bone_pile:1.5 t_urn:1.5 t_candle_floor:1.5',
  song: { root: 87.3, mode: [0, 1, 4, 5, 7, 8, 11], beat: .94, lead: 'saw', often: .30, drone: 'glow', drum: '..x...o...x.....', bass: [0, 1, 0, -4] },
};
