// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_lapis_wall_a v_lapis_wall_b v_lapis_wall_c',
  posts: 'v_lapis_post',
  stubs: 'v_lapis_stub',
  low: 'v_lapis_low',
  beyond: 'v_lapis_beyond',
  small: 'v_lapis_urn v_lapis_idol v_lapis_shroud v_lapis_chest v_lapis_scrolls v_lapis_basket v_lapis_jar v_lapis_coffin v_lapis_books',
  stair: 'v_lapis_stair',
  lamps: { stand: 'v_lapis_lamp_a', wall: 'v_lapis_lamp_b', floor: 'v_lapis_lamp_c' },
  shine: {
    v_lapis_lamp_a: [1.93, '#aab0ff', 0, 0.09, 0.21],
    v_lapis_lamp_b: [0.52, '#aab0ff', 0, 0, 0.1],
    v_lapis_lamp_c: [0.5, '#aab0ff', 0],
    v_lapis_great: [1.87, 'CANDLE', 0, -2, 1.7],
  },
  wicks: {
    v_lapis_lamp_b: [4, 0.13, [[0, 0.386, 0.1, 1], [0.07, 0.38, 0.138, 0.6], [-0.068, 0.38, 0.141, 0.6], [-0.001, 0.38, 0.02, 0.6]]],
    v_lapis_lamp_c: [4, 0.13, [[0, 0.262, 0, 1], [0.126, 0.25, 0.069, 0.6], [-0.123, 0.25, 0.074, 0.6], [-0.002, 0.25, -0.143, 0.6]]],
    v_lapis_great: [6, 0.13, [[-2, 1.605, 1.7, 1], [-1.862, 1.591, 1.775, 0.6], [-2.135, 1.591, 1.781, 0.6], [-2.002, 1.591, 1.543, 0.6], [2, 1.378, 1.97, 1], [2.124, 1.366, 2.038, 0.6], [1.879, 1.366, 2.043, 0.6], [1.998, 1.366, 1.829, 0.6]]],
  },
  sizes: { v_lapis_post: 0.92, v_lapis_stub: 1.48, v_lapis_lamp_a: 0.24, v_lapis_lamp_b: 0.33, v_lapis_lamp_c: 0.41, v_lapis_urn: 0.31, v_lapis_idol: 0.37, v_lapis_shroud: 0.87, v_lapis_chest: 0.54, v_lapis_scrolls: 0.59, v_lapis_basket: 0.37, v_lapis_jar: 0.53, v_lapis_coffin: 0.65, v_lapis_books: 0.58, v_lapis_bed: 1.4, v_lapis_watcher: 1.28, v_lapis_great: 3.02 },
  brittle: {
    v_lapis_urn: ['clay', 11, 0.31, 1.07, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_lapis_idol: ['stone', 11, 0.37, 0.85, { rich: [1.5, 0.8, 2.5], goods: 'dust' }],
    v_lapis_shroud: ['flesh', 11, 0.87, 0.38, { mix: 'paper', fill: ['flies', 'worms'] }],
    v_lapis_chest: ['wood', 12, 0.54, 0.76, { rich: [6, 2.5, 3] }],
    v_lapis_scrolls: ['straw', 11, 0.59, 0.47, { rich: [1.5, 1.2, 1] }],
    v_lapis_basket: ['straw', 11, 0.37, 0.52, { fill: ['rats'] }],
    v_lapis_jar: ['clay', 11, 0.53, 0.73, { fill: ['ash', 'flies'] }],
    v_lapis_coffin: ['wood', 14, 0.65, 2.15, { big: true, fill: ['bones', 'rats'], rich: [1.5, 1.5, 1.2] }],
    v_lapis_books: ['paper', 11, 0.58, 0.7, { top: true, rich: [0.6, 0.6, 1.4] }],
  },
};
