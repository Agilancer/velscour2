// The Elder Heartwood, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { heartwood } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Roots } from './only.js';
export const land = {
  kit: heartwood, foes: FOES, deeds: DEEDS, voices: VOICES, only: Roots, ...moves,
  // no sky at all: warm, red, close, and what shines is in the walls
  mood: mood({ hour: 'inside', high: '#ecc8a2', shadow: '#5a3434', low: '#6a4034', mist: .5, dark: .55, wet: .45, more: { ground: '#40221a', exp: 1.42, sat: .95 } }),
  air: { sapmotes: { n: 70, v: [.04, -.10, .03], sway: .6, s: [.02, .055], how: 1, c: [1.6, .86, .26], a: .8, add: 1, high: 5 } },
  brittle: { v_heart_amber: ['glass', 15, .5, 1.1, { mix: 'flesh', spill: 'blood', rich: [1.2, 1, 2.2] }], v_heart_gall: ['flesh', 15, .5, .6, { spill: 'blood' }], v_heart_urn: ['wood', 12, .42, .8, { goods: 'resin' }], v_heart_pod: ['wood', 12, .45, .95, { mix: 'flesh', spill: 'blood', goods: 'resin' }], v_heart_stub: ['wood', 15, .8, 1.35, { mix: 'flesh', spill: 'blood', big: true, goods: 'resin' }], v_heart_root: ['wood', 15, 1.2, 5.8, { mix: 'flesh', spill: 'blood', big: true, goods: 'resin' }] },
  litter: 'v_heart_amber:3 v_heart_gall:3 v_heart_urn:3 v_heart_pod:3 v_heart_stub:.7 t_bone_pile:.8 h_bench:.6 t_barrel:.8',
  song: { root: 36.7, mode: [0, 2, 3, 5, 7, 8, 11], beat: .64, lead: 'organ', often: .20, drone: 'bellows', drum: 'x.x.....x.x.....', bass: [0, -2, 3, -4] },
};
