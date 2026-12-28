// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_gulch_wall_a v_gulch_wall_b',
  posts: 'v_gulch_post',
  stubs: 'v_gulch_stub',
  low: 'v_gulch_low',
  small: 'v_gulch_urn v_gulch_coffin v_gulch_pot v_gulch_shroud v_gulch_cairn v_gulch_bones v_gulch_basket v_gulch_jar',
  stair: 'v_gulch_stair',
  lamps: { stand: 'v_gulch_lamp_a', wall: 'v_gulch_lamp_b', floor: 'v_gulch_lamp_c' },
  shine: {
    v_gulch_lamp_a: [2.28, '#ffc870', 0, 0, 0.04],
    v_gulch_lamp_b: [0.54, '#ffc870', 0, 0, 0.1],
    v_gulch_lamp_c: [0.45, '#ffc870', 0],
    v_gulch_great: [1.6, 'CANDLE', 0, -1.75, 1.5],
  },
  wicks: {
    v_gulch_lamp_a: [1, 0.13, [[0, 2.055, 0.04, 1]]],
    v_gulch_lamp_b: [4, 0.13, [[0, 0.397, 0.1, 1], [0.075, 0.39, 0.141, 0.6], [-0.073, 0.39, 0.144, 0.6], [-0.001, 0.39, 0.014, 0.6]]],
    v_gulch_lamp_c: [4, 0.13, [[0, 0.238, 0, 1], [0.114, 0.227, 0.062, 0.6], [-0.111, 0.227, 0.067, 0.6], [-0.002, 0.227, -0.13, 0.6]]],
    v_gulch_great: [6, 0.13, [[-1.75, 1.338, 1.5, 1], [-1.609, 1.325, 1.577, 0.6], [-1.887, 1.325, 1.583, 0.6], [-1.752, 1.325, 1.34, 0.6], [1.75, 1.471, 1.5, 1], [1.889, 1.457, 1.576, 0.6], [1.614, 1.457, 1.582, 0.6], [1.748, 1.457, 1.342, 0.6]]],
  },
  sizes: { v_gulch_post: 1.14, v_gulch_stub: 1.17, v_gulch_lamp_a: 0.24, v_gulch_lamp_b: 0.35, v_gulch_lamp_c: 0.37, v_gulch_urn: 0.3, v_gulch_coffin: 0.63, v_gulch_pot: 0.36, v_gulch_shroud: 0.86, v_gulch_cairn: 0.51, v_gulch_bones: 0.51, v_gulch_basket: 0.37, v_gulch_jar: 0.53, v_gulch_counter: 1.42, v_gulch_great: 2.99 },
  brittle: {
    v_gulch_urn: ['clay', 11, 0.3, 0.91, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_gulch_coffin: ['wood', 14, 0.63, 2.15, { big: true, fill: ['bones', 'rats'], rich: [1.5, 1.5, 1.2] }],
    v_gulch_pot: ['iron', 11, 0.36, 0.69, { mix: 'bone' }],
    v_gulch_shroud: ['flesh', 11, 0.86, 0.36, { mix: 'paper', fill: ['flies', 'worms'] }],
    v_gulch_cairn: ['stone', 10, 0.51, 0.94, { goods: 'nails' }],
    v_gulch_bones: ['bone', 16, 0.51, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_gulch_basket: ['straw', 11, 0.37, 0.45, { fill: ['rats'] }],
    v_gulch_jar: ['clay', 11, 0.53, 0.61, { fill: ['ash', 'flies'] }],
  },
};
