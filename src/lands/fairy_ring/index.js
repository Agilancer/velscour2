// The Ring of Teeth, everything of it: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { teeth } from './kit.js'; import { DEEDS, FOES, VOICES, moves } from './foes.js'; import { Size } from './only.js';
export const land = {
  kit: teeth, foes: FOES, deeds: DEEDS, voices: VOICES, only: Size, ...moves,
  // hardly a sky: what light there is comes up out of the ground, like milk held against a lamp
  mood: mood({ hour: 'under', high: '#e2d2bc', shadow: '#4c2c40', low: '#7a5450', mist: .5, dark: .80, wet: .55, more: { ground: '#3a2024', exp: 1.32 } }),
  air: { teethdust: { n: 70, v: [.05, .22, .04], sway: .8, s: [.02, .06], how: 1, c: [1.1, .86, .66], a: .8, add: 1, high: 5 } },          // it goes up, not down: spores, or somebody's breath
  brittle: { v_teeth_loose: ['bone', 13, .5, .75, { mix: 'flesh', spill: 'blood', rich: [1, .8, 1.6] }], v_teeth_button: ['wood', 12, .5, .52, { goods: 'nails' }], v_teeth_cushion: ['flesh', 13, .42, .8, { mix: 'iron', goods: 'nails', spill: 'blood' }], v_teeth_cup: ['wood', 10, .45, .45, { goods: 'resin' }], v_teeth_dew: ['glass', 14, .4, .7, { rich: [.8, .6, 2.2] }], v_teeth_stub: ['bone', 14, .75, 1.5, { mix: 'flesh', spill: 'blood', big: true }], v_teeth_low: ['bone', 14, 1.1, .95, { mix: 'flesh', big: true, goods: 'dust' }] },
  litter: 'v_teeth_loose:4 v_teeth_button:3 v_teeth_cushion:2 v_teeth_cup:3 v_teeth_dew:2.4 v_teeth_stub:.7 v_teeth_low:.6 t_bone_pile:.8',
  song: { root: 98.0, mode: [0, 2, 3, 6, 7, 9, 11], beat: .44, lead: 'whistle', often: .30, drone: 'glow', drum: 'o...x.o...x.', bass: [0, 3, -4, 6] },
};
