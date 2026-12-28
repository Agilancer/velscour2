// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_cistern_wall_a v_cistern_wall_b',
  posts: 'v_cistern_post',
  stubs: 'v_cistern_stub',
  low: 'v_cistern_low',
  small: 'v_cistern_urn v_cistern_coffin v_cistern_bones v_cistern_bell v_cistern_geode v_cistern_jar v_cistern_shroud v_cistern_stone',
  stair: 'v_cistern_stair',
  lamps: { stand: 'v_cistern_lamp_a', wall: 'v_cistern_lamp_b', floor: 'v_cistern_lamp_c' },
  shine: {
    v_cistern_lamp_a: [2, 'CANDLE', 0],
    v_cistern_lamp_b: [0.31, 'CANDLE', 0, 0, 0.1],
    v_cistern_lamp_c: [0.78, '#ffb48c', 0, -0.08, -0.07],
    v_cistern_altar: [1.26, 'CANDLE', 0, -1.01, -0.15],
    v_cistern_great: [2.12, 'CANDLE', 0, -2.2, 1.2],
  },
  wicks: {
    v_cistern_lamp_a: [6, 0.13, [[0, 2.119, 0, 1], [0.56, 1.747, 0, 1], [0.173, 1.777, 0.533, 1], [-0.453, 1.704, 0.329, 1], [-0.453, 1.744, -0.329, 1], [0.173, 1.762, -0.533, 1]]],
    v_cistern_lamp_c: [3, 0.13, [[-0.079, 0.594, -0.068, 1], [0.023, 0.707, -0.023, 1], [0.09, 0.537, -0.113, 1]]],
    v_cistern_altar: [6, 0.13, [[-1.008, 1.257, -0.154, 1], [-0.756, 1.318, -0.218, 1], [-0.504, 1.425, -0.121, 1], [-0.252, 1.414, -0.288, 1], [0, 1.426, -0.202, 1], [0.252, 1.288, -0.321, 1], [0.504, 1.276, -0.132, 1], [0.756, 1.264, -0.241, 1], [1.008, 1.385, -0.357, 1]]],
    v_cistern_great: [6, 0.13, [[-2.2, 2.402, 1.2, 1], [-1.641, 1.92, 1.2, 1], [-2.027, 1.84, 1.731, 1], [-2.652, 1.844, 1.528, 1], [-2.652, 1.841, 0.872, 1], [-2.027, 1.828, 0.669, 1], [-1.873, 2.116, 1.379, 1], [-2.379, 2.1, 1.527, 1], [-2.527, 2.125, 1.021, 1]]],
  },
  sizes: { v_cistern_post: 0.82, v_cistern_stub: 0.82, v_cistern_lamp_a: 0.32, v_cistern_lamp_b: 0.37, v_cistern_lamp_c: 0.26, v_cistern_urn: 0.31, v_cistern_coffin: 1.22, v_cistern_bones: 0.98, v_cistern_bell: 0.36, v_cistern_geode: 0.53, v_cistern_jar: 0.25, v_cistern_shroud: 0.86, v_cistern_stone: 0.8, v_cistern_altar: 1.31, v_cistern_great: 3.25 },
  brittle: {
    v_cistern_urn: ['clay', 11, 0.31, 0.97, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_cistern_coffin: ['wood', 14, 0.95, 0.4, { big: true, fill: ['bones', 'rats'], rich: [1.5, 1.5, 1.2] }],
    v_cistern_bones: ['bone', 16, 0.95, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_cistern_bell: ['iron', 10, 0.36, 0.7],
    v_cistern_geode: ['glass', 12, 0.53, 0.75, { rich: [1, 0.5, 5], goods: 'dust' }],
    v_cistern_jar: ['clay', 11, 0.25, 0.86, { fill: ['ash', 'flies'] }],
    v_cistern_shroud: ['flesh', 11, 0.86, 0.36, { mix: 'paper', fill: ['flies', 'worms'] }],
    v_cistern_stone: ['stone', 10, 0.8, 0.79, { fill: ['bones'], rich: [0.8, 0.6, 1.2] }],
  },
};
