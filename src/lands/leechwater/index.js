// Leechwater, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { cure } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Warmth } from './only.js';
export const land = {
  kit: cure, foes: FOES, deeds: DEEDS, voices: VOICES, only: Warmth, ...moves,
  // the last red of an evening that has got into the steam and does not go out of it again: rose on whatever looks at the sun, plum in what does not
  mood: mood({ hour: 'dusk', high: '#eedfd6', shadow: '#44485e', low: '#565560', mist: .5, dark: .15, wet: .75, from: 'left', more: { fog: [.052, .046, .058], low: [.070, .058, .066], thick: .06, mist: 1.2, back: '#1a0a12', sat: .72, tint: [.97, 1.0, 1.0] } }),
  air: { curesteam: { n: 170, v: [.10, .62, .06], sway: .9, s: [.020, .060], how: 1, c: [1.0, .66, .58], a: .34, add: .25, high: 6 } },          // it rises, and it is warm
  brittle: { v_cure_jar: ['clay', 11, .46, .8, { fill: ['maggots'] }], v_cure_jars: ['glass', 13, .46, .5, { fill: ['maggots'], mix: 'straw', goods: 'glass' }], v_cure_pail: ['iron', 9, .36, .7, { along: 'y' }], v_cure_stool: ['straw', 12, .42, 1.0, { goods: 'dust' }] },
  litter: 'v_cure_jars:3 v_cure_pail:2.4 v_cure_jar:2 v_cure_stool:1.6 t_barrel:.4 t_crate:.4 t_clay_jar:.4 t_urn:.4',
  song: { root: 63.5, mode: [0, 1, 4, 5, 7, 8, 10], beat: .72, lead: 'gong', often: .12, drone: 'choir', drum: 'h.....h.........', bass: [0, 0, 1, -4] },
};
