// The Rootmaze as a place: a labyrinth grown on purpose. Tight, wet, walled, up and down; umber earth, and in it everywhere the blind white tips that give what light there is.
import { kit, light } from '../quickkit.js';
const BLIND = light('#e2f2dc', { halo: .34, flick: .05 });          // it does not flicker: nothing burns down here
const LOW = 'v_root_low', PIER = 'v_root_post_a v_root_post_b:1.4', wild = (n, m = 'v_root_tips') => (o, A, W) => { for (let i = 0; i < n; i++) { const a = W.r.range(0, 6.283), d = W.h * W.r.range(.45, .95); W.put(m, Math.sin(a) * d, Math.cos(a) * d, { solid: 0, s: W.r.range(.8, 1.4) }); } };
export const maze = kit({
  name: 'rootmaze', country: 'walled', floors: 'root_a root_b root_c', across: [3.4, 3.6, 2.8], bright: 1.6, mote: '#dfe8d8',
  brick: 'root_a', inlay: 'runner 1.1', earth: 'edges .55',
  walls: 'v_root_wall_a:3 v_root_wall_b:2 v_root_wall_c:1.2', posts: PIER, stubs: 'v_root_stub', low: LOW, beyond: [['v_root_beyond_a', 1, [.40, .52], 3.4]], weeds: 'v_root_tips',
  small: 'v_root_bulbs:2 v_root_basket:1.4 v_root_stakes v_root_pod:1.4 v_root_jar:1.6',
  lamps: { stand: ['v_root_lamp_a', 1.52, BLIND, { p: 19, r: 9 }], wall: ['v_root_lamp_b', .42, BLIND, { p: 12 }], as: BLIND },
  shine: { v_root_great: [1.98, BLIND, 34, .34, .64], v_root_arch: [3.4, BLIND, 18, 0, .5], v_root_pod: [.62, BLIND, 7] },
  glow: { v_root_lamp_a: ['pale', .74, .94, 5], v_root_lamp_b: ['pale', .74, .94, 5], v_root_great: ['pale', .76, .95, 5], v_root_arch: ['pale', .76, .95, 5], v_root_pod: ['pale', .74, .94, 3.4], v_root_wall_a: ['pale', .76, .95, 4], v_root_wall_b: ['pale', .78, .96, 4], v_root_wall_c: ['pale', .78, .96, 4], v_root_tips: ['pale', .76, .95, 4], v_root_stair: ['pale', .80, .97, 4], v_root_post_a: ['pale', .78, .96, 4], v_root_post_b: ['pale', .78, .96, 4], v_root_choir: ['pale', .78, .96, 4], v_root_low: ['pale', .78, .96, 4], v_root_bulbs: ['pale', .78, .96, 4], v_root_bed: ['pale', .82, .97, 3] },
  sizes: { v_root_great: 3.3, v_root_arch: 2.8, v_root_choir: .82, v_root_bed: 1.65, v_root_level: 1.8, v_root_post_a: .75, v_root_post_b: .7, v_root_stub: .75, v_root_low: 1.05, v_root_pod: .55, v_root_bulbs: .55, v_root_basket: .5, v_root_stakes: .45, v_root_jar: .5, v_root_tips: .35 },
  first: ['gate', { of: 'v_root_arch', through: true }],
  last: ['arena', { of: 'v_root_great', ring: 'v_root_post_a v_root_lamp_a:2', tall: true, many: 9, mark: 0 }],
  rooms: {
    choir: ['rows', { of: 'v_root_choir', aisle: 1.6, end: 'v_root_arch', floor: 'inlay', small: 'v_root_jar v_root_bulbs', blood: 1 }],                                            // they held still while they prayed
    beds: ['graves', { of: 'v_root_bed', end: 'v_root_stub', floor: 'earth', small: 'v_root_basket v_root_jar', blood: 1, also: wild(6) }],                                       // it is sown by the hand
    survey: ['crossing', { of: 'v_root_stub v_root_stakes', end: 'v_root_level', small: 'v_root_stakes:3 v_root_basket', blood: 2 }],                                            // whoever is measured here is buried here
    turns: ['stacks', { of: LOW, small: 'v_root_pod v_root_bulbs', blood: 1, also: wild(5) }],                                                                                   // the labyrinth once more, knee high
    pillars: ['grove', { of: PIER, end: 'v_root_pod', tall: true, many: 7, blood: 1, also: wild(9) }],                                                                           // trees the wrong way up
    brood: ['nest', { of: 'v_root_pod v_root_bulbs', end: 'v_root_stub', floor: 'earth', small: 'v_root_pod:3 v_root_bulbs', blood: 2, also: wild(8) }],
    sump: ['pool', { of: 'v_root_choir v_root_post_b', end: 'v_root_stub', floor: 'earth', wet: .9, small: 'v_root_jar', blood: 1, also: wild(4) }],                              // where the water goes, and who went after it
    arches: ['avenue', { of: 'v_root_arch', end: 'v_root_choir', tall: true, floor: 'inlay', small: 'v_root_jar v_root_stakes', blood: 1 }],
  },
  packs: 'v_root_monk 3-5; v_root_lost 3; v_root_monk 2-3 + v_root_spit 1; v_root_worm 1 + v_root_lost 2; v_root_mole 1 + v_root_monk 2; v_root_spit 2 + v_root_lost 2; v_root_worm 1 + v_root_monk 2-3; v_root_mole 1 + v_root_spit 1 + v_root_lost 2',
  stair: 'v_root_stair', heights: { like: 'steep', stone: 'root_a', stairs: 'block' },
  more: { span: [3, 5], wide: .12, path: [7, 9] },
});
