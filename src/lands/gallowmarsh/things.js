// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_letter_post v_letter_pile',
  stubs: 'v_letter_stub',
  weeds: 'v_letter_reeds',
  small: 'v_letter_crate v_letter_sack v_letter_basket v_letter_chest v_letter_bundle v_letter_books v_letter_glue v_letter_coffin v_letter_cage',
  stair: 'v_letter_stair',
  lamps: { stand: 'v_letter_lamp_a v_letter_jet', floor: 'v_letter_lamp_c' },
  shine: {
    v_letter_lamp_a: [1.86, '#2f8fc0', 0],
    v_letter_lamp_c: [1.01, '#2f8fc0', 0, 0.13, 0.02],
    v_letter_jet: [1.64, '#2f8fc0', 0],
    v_letter_counter: [1.27, 'CANDLE', 0, 0.27, 0.14],
  },
  wicks: {
    v_letter_lamp_c: [1, 0.13, [[0.13, 0.82, 0.02, 1]]],
    v_letter_jet: [4, 0.13, [[0, 1.379, 0, 1], [0.137, 1.366, 0.075, 0.6], [-0.134, 1.366, 0.08, 0.6], [-0.002, 1.366, -0.156, 0.6]]],
    v_letter_counter: [1, 0.13, [[0.265, 1.27, 0.137, 1]]],
  },
  sizes: { v_letter_post: 0.81, v_letter_stub: 0.82, v_letter_pile: 0.8, v_letter_lamp_a: 0.24, v_letter_lamp_c: 0.26, v_letter_jet: 0.24, v_letter_crate: 0.86, v_letter_sack: 0.67, v_letter_basket: 0.37, v_letter_chest: 0.47, v_letter_bundle: 0.59, v_letter_books: 0.56, v_letter_glue: 0.49, v_letter_coffin: 1.08, v_letter_cage: 0.32, v_letter_sorter: 1.86, v_letter_counter: 2.4, v_letter_great: 3.22 },
  brittle: {
    v_letter_crate: ['wood', 11, 0.86, 0.63, { top: true }],
    v_letter_sack: ['straw', 11, 0.67, 0.75, { fill: ['rats'] }],
    v_letter_basket: ['straw', 11, 0.37, 0.46, { fill: ['rats'] }],
    v_letter_chest: ['wood', 12, 0.47, 0.5, { rich: [6, 2.5, 3] }],
    v_letter_bundle: ['straw', 11, 0.59, 0.47, { rich: [1.5, 1.2, 1] }],
    v_letter_books: ['paper', 11, 0.56, 0.61, { top: true, rich: [0.6, 0.6, 1.4] }],
    v_letter_glue: ['wood', 9, 0.49, 1.13, { along: 'y', spill: 'water' }],
    v_letter_coffin: ['wood', 14, 0.95, 0.45, { big: true, fill: ['bones', 'rats'], rich: [1.5, 1.5, 1.2] }],
    v_letter_cage: ['iron', 11, 0.32, 0.91, { mix: 'bone', rich: [0.8, 1.5, 1] }],
  },
};
