// The Great Hunt: Moon-Eater, a bare draft: fetched when somebody goes there (lands/bring.js).
import { mood } from '../quickkit.js'; import { hunt } from './kit.js'; import { DEEDS, FOES, VOICES, ONLY, moves } from './foes.js';
export const land = {
  kit: hunt, foes: FOES, deeds: DEEDS, voices: VOICES, only: ONLY, ...moves,
  mood: mood({ hour: 'night', high: '#e6e2d0', shadow: '#4a3a5c', low: '#241a2e', mist: .3, dark: .15, wet: .1, from: 'left' }),
  air: { moondust: { n: 40, v: [.2, .12, .1], sway: 1.4, s: [.02, .05], how: 3, c: [.85, .83, .74], a: .6, add: 0, high: 7 } },
  brittle: { v_hunt_stump: ['wood', 11, .5, .8, { along: 'y', goods: 'resin' }], v_hunt_nest: ['straw', 11, .5, .4, { goods: 'hair' }], v_hunt_bones: ['bone', 10, .5, .4, { goods: 'dust' }], v_hunt_sack: ['straw', 11, .42, .6, { goods: 'dust', fill: ['rats'] }], v_hunt_shard: ['stone', 10, .45, .5, { goods: 'glass', rich: [1.4, 1.4, 1.2] }] },
  litter: 'v_hunt_stump:2 v_hunt_nest:2 v_hunt_bones:2.4 v_hunt_sack:1.4 v_hunt_shard:2 t_bone_pile:1 h_firewood:1 p_antlers:.8 p_cairn:.8',
  song: { root: 55, mode: [0, 3, 5, 7, 10], beat: .78, lead: 'horn', often: .34, drone: 'wind', drum: 'x..x......x.x...', bass: [0, 0, -2, -5] },
};
