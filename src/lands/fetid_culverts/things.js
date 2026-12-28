// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_grate_wall_a v_grate_wall_b v_grate_wall_c',
  posts: 'v_grate_post',
  stubs: 'v_grate_stub',
  beyond: 'v_grate_far',
  small: 'v_grate_pot v_grate_basket v_grate_jar v_grate_bottles v_grate_chest v_grate_cage v_grate_barrel v_grate_wheel v_grate_bell',
  stair: 'v_grate_stair',
  lamps: { stand: 'v_grate_lamp_a', wall: 'v_grate_lamp_b', floor: 'v_grate_lamp_c' },
  shine: {
    v_grate_lamp_a: [1.9, '#a8ccec', 0],
    v_grate_lamp_b: [0.32, '#a8ccec', 0, 0, 0.1],
    v_grate_lamp_c: [0.35, '#e0d49a', 0],
    v_grate_table: [1.02, 'CANDLE', 0, 0.5, 0.25],
  },
  wicks: {
    v_grate_table: [1, 0.13, [[0.505, 1.02, 0.249, 1]]],
  },
  sizes: { v_grate_post: 0.79, v_grate_stub: 0.79, v_grate_lamp_a: 0.24, v_grate_lamp_b: 0.35, v_grate_lamp_c: 0.38, v_grate_pot: 0.36, v_grate_basket: 0.38, v_grate_jar: 0.58, v_grate_bottles: 0.46, v_grate_chest: 0.43, v_grate_cage: 0.35, v_grate_barrel: 0.33, v_grate_wheel: 0.55, v_grate_bell: 0.54, v_grate_table: 2.46, v_grate_heap: 1.62, v_grate_great: 3.09 },
  brittle: {
    v_grate_pot: ['iron', 11, 0.36, 0.75, { mix: 'bone' }],
    v_grate_basket: ['straw', 11, 0.38, 0.85, { fill: ['rats'] }],
    v_grate_jar: ['clay', 11, 0.58, 0.61, { fill: ['ash', 'flies'] }],
    v_grate_bottles: ['glass', 12, 0.46, 1.11, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
    v_grate_chest: ['wood', 12, 0.43, 0.5, { rich: [6, 2.5, 3] }],
    v_grate_cage: ['iron', 11, 0.35, 0.84, { mix: 'bone', rich: [0.8, 1.5, 1] }],
    v_grate_barrel: ['wood', 12, 0.33, 0.86, { along: 'y', top: true, fill: ['rats'] }],
    v_grate_wheel: ['wood', 11, 0.55, 0.85, { goods: 'nails' }],
    v_grate_bell: ['iron', 10, 0.54, 1],
  },
};
