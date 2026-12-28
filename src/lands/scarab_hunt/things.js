// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_chitin_post',
  stubs: 'v_chitin_stub',
  low: 'v_chitin_low',
  weeds: 'v_chitin_weed',
  small: 'v_chitin_eggs v_chitin_crate v_chitin_hive v_chitin_bones v_chitin_shells v_chitin_wheel v_chitin_stone v_chitin_sack v_chitin_bell',
  stair: 'v_chitin_stair',
  lamps: { stand: 'v_chitin_lamp_a', floor: 'v_chitin_lamp_c' },
  shine: {
    v_chitin_lamp_a: [1.18, '#ffd25a', 0, 0.33, 0.08],
    v_chitin_lamp_c: [0.35, '#5cd8e8', 0, -0, 0.21],
    v_chitin_spade: [2.49, 'CANDLE', 0, 0.82, 0.73],
  },
  wicks: {
    v_chitin_spade: [6, 0.13, [[0.815, 2.293, 0.727, 1], [0.924, 2.414, 0.776, 1], [0.997, 2.233, 0.679, 1], [-0.883, 2.216, 0.829, 1], [-0.776, 2.334, 0.876, 1], [-0.706, 2.157, 0.782, 1]]],
  },
  sizes: { v_chitin_ball_a: 1.73, v_chitin_ball_b: 1.92, v_chitin_post: 1.19, v_chitin_stub: 1.06, v_chitin_lamp_a: 0.23, v_chitin_lamp_c: 0.19, v_chitin_eggs: 0.46, v_chitin_crate: 0.52, v_chitin_hive: 0.45, v_chitin_bones: 0.51, v_chitin_shells: 0.39, v_chitin_wheel: 0.55, v_chitin_stone: 0.63, v_chitin_sack: 0.7, v_chitin_bell: 0.36, v_chitin_spade: 1.39, v_chitin_great: 3.36 },
  brittle: {
    v_chitin_eggs: ['flesh', 10, 0.46, 0.47, { spill: 'slime', fill: ['flies', 'worms'] }],
    v_chitin_crate: ['wood', 11, 0.52, 0.76, { top: true }],
    v_chitin_hive: ['straw', 12, 0.45, 0.74, { fill: ['flies'] }],
    v_chitin_bones: ['bone', 16, 0.51, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_chitin_shells: ['bone', 14, 0.39, 0.23, { goods: 'dust', rich: [0.6, 0.5, 2] }],
    v_chitin_wheel: ['wood', 11, 0.55, 0.85, { goods: 'nails' }],
    v_chitin_stone: ['stone', 10, 0.63, 0.76, { fill: ['bones'], rich: [0.8, 0.6, 1.2] }],
    v_chitin_sack: ['straw', 11, 0.7, 0.75, { fill: ['rats'] }],
    v_chitin_bell: ['iron', 10, 0.36, 0.69],
  },
};
