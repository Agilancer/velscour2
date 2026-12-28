// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_keel_post',
  stubs: 'v_keel_stub',
  low: 'v_keel_low',
  small: 'v_keel_barrel v_keel_crate v_keel_bucket v_keel_sack v_keel_chest v_keel_bundle v_keel_wheel v_keel_shot',
  stair: 'v_keel_stair',
  lamps: { stand: 'v_keel_lamp_a', floor: 'v_keel_lamp_c' },
  shine: {
    v_keel_lamp_a: [1.19, '#ffb468', 0, 0.33, 0.08],
    v_keel_lamp_c: [0.65, '#ff9a4c', 0],
    v_keel_gun: [1.82, 'CANDLE', 0, 0, -0.75],
    v_keel_great: [0.35, 'CANDLE', 0, -1.5, 1.7],
  },
  wicks: {
    v_keel_lamp_c: [4, 0.13, [[0, 0.307, 0, 1], [0.096, 0.284, 0.149, 0.7], [-0.177, 0.284, 0.007, 0.7], [0.083, 0.284, -0.157, 0.7]]],
    v_keel_gun: [4, 0.13, [[0, 1.717, -0.75, 1], [0.055, 1.712, -0.72, 0.6], [-0.054, 1.712, -0.718, 0.6], [-0.001, 1.712, -0.813, 0.6]]],
  },
  sizes: { v_keel_post: 0.63, v_keel_stub: 0.63, v_keel_lamp_a: 0.23, v_keel_lamp_c: 0.43, v_keel_barrel: 0.6, v_keel_crate: 0.96, v_keel_bucket: 0.51, v_keel_sack: 0.7, v_keel_chest: 0.43, v_keel_bundle: 0.59, v_keel_wheel: 0.55, v_keel_shot: 0.37, v_keel_sail: 2.72, v_keel_gun: 1.09, v_keel_great: 3.29 },
  brittle: {
    v_keel_barrel: ['wood', 12, 0.6, 0.61, { along: 'y', top: true, fill: ['rats'] }],
    v_keel_crate: ['wood', 11, 0.95, 0.66, { top: true }],
    v_keel_bucket: ['wood', 9, 0.51, 1.13, { along: 'y', spill: 'water' }],
    v_keel_sack: ['straw', 11, 0.7, 0.75, { fill: ['rats'] }],
    v_keel_chest: ['wood', 12, 0.43, 0.5, { rich: [6, 2.5, 3] }],
    v_keel_bundle: ['straw', 11, 0.59, 0.47, { rich: [1.5, 1.2, 1] }],
    v_keel_wheel: ['wood', 11, 0.55, 0.85, { goods: 'nails' }],
    v_keel_shot: ['straw', 11, 0.37, 0.77, { fill: ['rats'] }],
  },
};
