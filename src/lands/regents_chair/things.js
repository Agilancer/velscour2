// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_chair_wall_a v_chair_wall_b',
  posts: 'v_chair_post',
  stubs: 'v_chair_stub',
  low: 'v_chair_low',
  small: 'v_chair_lily v_chair_urn v_chair_chest v_chair_books v_chair_bottles v_chair_bust v_chair_fruit v_chair_shells',
  stair: 'v_chair_stair',
  lamps: { stand: 'v_chair_lamp_a', wall: 'v_chair_lamp_b', floor: 'v_chair_lamp_c' },
  shine: {
    v_chair_lamp_a: [2.06, 'GOLD', 0],
    v_chair_lamp_b: [0.4, 'GOLD', 0, 0, 0.16],
    v_chair_lamp_c: [0.35, '#9ce4e0', 0, 0, 0.06],
    v_chair_table: [1.02, 'CANDLE', 0, 0.5, -0.11],
    v_chair_great: [1.93, 'CANDLE', 0, -2.3, 1.4],
  },
  wicks: {
    v_chair_lamp_a: [6, 0.13, [[0, 2.163, 0, 1], [0.497, 1.876, 0, 1], [0.154, 1.843, 0.472, 1], [-0.402, 1.845, 0.292, 1], [-0.402, 1.872, -0.292, 1], [0.154, 1.856, -0.472, 1]]],
    v_chair_table: [1, 0.13, [[0.504, 1.02, -0.112, 1]]],
    v_chair_great: [6, 0.13, [[-2.3, 2.042, 1.4, 1], [-1.772, 1.709, 1.4, 1], [-2.137, 1.718, 1.902, 1], [-2.727, 1.7, 1.71, 1], [-2.727, 1.716, 1.09, 1], [-2.137, 1.714, 0.898, 1], [2.3, 2.358, 1.4, 1], [2.85, 1.887, 1.4, 1], [2.3, 1.86, 1.95, 1]]],
  },
  sizes: { v_chair_post: 0.92, v_chair_stub: 1.48, v_chair_lamp_a: 0.32, v_chair_lamp_b: 0.31, v_chair_lamp_c: 0.36, v_chair_lily: 0.28, v_chair_urn: 0.33, v_chair_chest: 0.42, v_chair_books: 0.59, v_chair_bottles: 0.43, v_chair_bust: 0.37, v_chair_fruit: 0.37, v_chair_shells: 0.42, v_chair_table: 1.24, v_chair_great: 3.22 },
  brittle: {
    v_chair_lily: ['clay', 11, 0.28, 1.09],
    v_chair_urn: ['clay', 11, 0.33, 1.01, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_chair_chest: ['wood', 12, 0.42, 0.5, { rich: [6, 2.5, 3] }],
    v_chair_books: ['paper', 11, 0.59, 0.69, { top: true, rich: [0.6, 0.6, 1.4] }],
    v_chair_bottles: ['glass', 12, 0.43, 1.09, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
    v_chair_bust: ['stone', 11, 0.37, 0.85, { rich: [1.5, 0.8, 2.5], goods: 'dust' }],
    v_chair_fruit: ['straw', 11, 0.37, 0.87, { fill: ['rats'] }],
    v_chair_shells: ['bone', 14, 0.42, 0.25, { goods: 'dust', rich: [0.6, 0.5, 2] }],
  },
};
