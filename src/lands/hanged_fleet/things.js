// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_halyard_post',
  stubs: 'v_halyard_stub',
  low: 'v_halyard_low',
  beyond: 'v_halyard_beyond',
  small: 'v_halyard_barrel v_halyard_crate v_halyard_coffin v_halyard_sack v_halyard_bones v_halyard_urn v_halyard_cage v_halyard_books',
  stair: 'v_halyard_stair',
  lamps: { stand: 'v_halyard_lamp_a', floor: 'v_halyard_lamp_c' },
  shine: {
    v_halyard_lamp_a: [1.15, '#c8dcff', 0, 0.33, 0.08],
    v_halyard_lamp_c: [0.78, '#c8dcff', 0, -0.08, -0.07],
    v_halyard_great: [0.82, 'CANDLE', 0, -0.48, 1.43],
  },
  wicks: {
    v_halyard_lamp_c: [3, 0.13, [[-0.079, 0.591, -0.067, 1], [0.022, 0.703, -0.022, 1], [0.09, 0.535, -0.112, 1]]],
    v_halyard_great: [6, 0.13, [[-0.484, 0.629, 1.428, 1], [-0.376, 0.748, 1.476, 1], [-0.304, 0.569, 1.38, 1], [0.62, 0.603, 1.431, 1], [0.723, 0.718, 1.477, 1], [0.792, 0.546, 1.385, 1]]],
  },
  sizes: { v_halyard_post: 0.63, v_halyard_stub: 0.63, v_halyard_lamp_a: 0.23, v_halyard_lamp_c: 0.25, v_halyard_barrel: 0.37, v_halyard_crate: 0.81, v_halyard_coffin: 1.07, v_halyard_sack: 0.69, v_halyard_bones: 0.69, v_halyard_urn: 0.33, v_halyard_cage: 0.32, v_halyard_books: 0.57, v_halyard_gallows: 1.21, v_halyard_noose: 0.74, v_halyard_great: 3.32 },
  brittle: {
    v_halyard_barrel: ['wood', 12, 0.37, 0.91, { along: 'y', top: true, fill: ['rats'] }],
    v_halyard_crate: ['wood', 11, 0.81, 0.67, { top: true }],
    v_halyard_coffin: ['wood', 14, 0.95, 0.46, { big: true, fill: ['bones', 'rats'], rich: [1.5, 1.5, 1.2] }],
    v_halyard_sack: ['straw', 11, 0.69, 0.75, { fill: ['rats'] }],
    v_halyard_bones: ['bone', 16, 0.69, 0.48, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_halyard_urn: ['clay', 11, 0.33, 1.07, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_halyard_cage: ['iron', 11, 0.32, 0.79, { mix: 'bone', rich: [0.8, 1.5, 1] }],
    v_halyard_books: ['paper', 11, 0.57, 0.42, { top: true, rich: [0.6, 0.6, 1.4] }],
  },
};
