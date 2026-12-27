// The Antler Court as a place: a palace of state of which the wood has kept the manners. Old ivory and velvet moss, antlers for vaults, and pale candles on every point of them.
import { kit, light } from '../quickkit.js';
const CANDLE = light('#ffdf9c', { halo: .28, flick: .22 });          // forty of them to a hall: with the usual haze round each there would be no hall to see
const TREES = 'v_court_hedge', SEAT = 'v_court_chair:2 v_court_stool', wild = (n, m = 'v_court_shoot') => (o, A, W) => { for (let i = 0; i < n; i++) { const a = W.r.range(0, 6.283), d = W.h * W.r.range(.55, .92); W.put(m, Math.sin(a) * d, Math.cos(a) * d, { solid: 0, s: W.r.range(.8, 1.35) }); } };
export const court = kit({
  name: 'antler_court', country: 'walled', floors: 'court_a court_b court_c', across: [3.4, 3.4, 2.8], bright: 1.12, mote: '#e8dcae',
  brick: 'court_a', inlay: 'runner 1.25', earth: 'edges .7',
  walls: 'v_court_wall_a:3 v_court_wall_b:2 v_court_wall_c:3', posts: 'v_court_post_a:2 v_court_post_b', stubs: 'v_court_stub', low: 'v_court_low', beyond: [['v_court_beyond_a', 1, [.42, .56], 3.4]], weeds: 'v_court_shoot',
  small: 'v_court_chair:2 v_court_urn:2 v_court_hooves:1.6 v_court_horns v_court_stool',
  lamps: { stand: ['v_court_lamp_a', 2.12, CANDLE, { p: 15, r: 8.5 }], wall: ['v_court_lamp_b', .62, CANDLE, { p: 11 }], as: CANDLE },
  shine: { v_court_great: [4.6, CANDLE, 24, 0, 2.4], v_court_table: [1.8, CANDLE, 12], v_court_vault: [3.4, CANDLE, 14, 0, .8], v_court_hedge: [3.7, CANDLE, 7] },
  glow: { v_court_lamp_a: ['pale', .72, .92, 7], v_court_lamp_b: ['pale', .72, .92, 7], v_court_great: ['pale', .74, .94, 8], v_court_table: ['pale', .74, .94, 6], v_court_vault: ['pale', .74, .94, 7], v_court_hedge: ['pale', .74, .94, 7] },
  sizes: { v_court_great: 3.6, v_court_table: 1.9, v_court_vault: 2.7, v_court_bag: 2.0, v_court_hedge: 1.25, v_court_stub: .9, v_court_low: 1.1, v_court_chair: .68, v_court_urn: .5, v_court_hooves: .45, v_court_horns: .5, v_court_stool: .5, v_court_shoot: .4 },
  first: ['gate', { of: 'v_court_vault', through: true }],
  last: ['arena', { of: 'v_court_great', ring: 'v_court_hedge v_court_lamp_a:2', tall: true, many: 9, mark: 0 }],
  rooms: {
    feast: ['feast', { of: 'v_court_table', seat: SEAT, end: 'v_court_horns', floor: 'inlay', small: 'v_court_chair v_court_hooves', blood: 1 }],                               // the long table, laid with hooves
    bag: ['line', { of: 'v_court_bag', small: 'v_court_hooves:2 v_court_horns', blood: 2, floor: 'earth', also: wild(5) }],                                                    // what the day brought
    garden: ['avenue', { of: TREES, end: 'v_court_vault', floor: 'inlay', lamps: 2, blood: 0, also: wild(8) }],                                                                   // harts cut out of moss, a candle on every point
    dance: ['ring', { of: 'v_court_lamp_a v_court_urn', end: TREES, small: SEAT, floor: 'middle', blood: 1 }],                                                                   // the ballroom
    audience: ['rows', { of: 'v_court_chair', aisle: 1.7, end: 'v_court_hedge', floor: 'inlay', small: 'v_court_urn', blood: 1 }],
    gallery: ['crossing', { of: 'v_court_stub v_court_urn', end: 'v_court_bag', small: 'v_court_horns:2 v_court_urn', blood: 2 }],
    grown: ['ruin', { of: 'v_court_low v_court_stub', end: 'v_court_table', floor: 'earth', also: wild(14) }],                                                                     // here the wood has won
    vault: ['avenue', { of: 'v_court_vault', end: TREES, tall: true, floor: 'inlay', also: wild(5) }],
  },
  packs: 'v_court_courtier 3-4; v_court_hound 2-3; v_court_courtier 2-3 + v_court_lady 1; v_court_dance 1-2 + v_court_courtier 1-2; v_court_knight 1 + v_court_hound 2-3; v_court_dance 2; v_court_lady 1-2 + v_court_hound 2; v_court_knight 1-2 + v_court_courtier 2',
  stair: 'v_court_stair', heights: { stairs: 'ashlar', stone: 'court_a', climb: .9, most: 2, stage: .6 },
});
