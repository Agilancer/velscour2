// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_redoubt_wall_a v_redoubt_wall_b',
  posts: 'v_redoubt_post',
  stubs: 'v_redoubt_stub',
  low: 'v_redoubt_low',
  beyond: 'v_redoubt_tents v_redoubt_far',
  small: 'v_redoubt_crate v_redoubt_barrel v_redoubt_arms v_redoubt_sack v_redoubt_bundle v_redoubt_wheel v_redoubt_bones v_redoubt_jar v_redoubt_shroud',
  stair: 'v_redoubt_stair',
  lamps: { stand: 'v_redoubt_lamp_a', wall: 'v_redoubt_lamp_b', floor: 'v_redoubt_lamp_c' },
  shine: {
    v_redoubt_lamp_a: [1.83, '#ffb070', 0],
    v_redoubt_lamp_b: [0.63, '#ffb070', 0, 0, 0.13],
    v_redoubt_lamp_c: [0.45, '#ffb070', 0],
  },
  wicks: {
    v_redoubt_lamp_a: [4, 0.13, [[0, 1.363, 0, 1], [0.102, 1.337, 0.159, 0.7], [-0.189, 1.337, 0.008, 0.7], [0.089, 1.337, -0.167, 0.7]]],
    v_redoubt_lamp_b: [1, 0.13, [[0, 0.465, 0.13, 1]]],
    v_redoubt_lamp_c: [4, 0.13, [[0, 0.237, 0, 1], [0.113, 0.226, 0.062, 0.6], [-0.111, 0.226, 0.067, 0.6], [-0.002, 0.226, -0.129, 0.6]]],
  },
  sizes: { v_redoubt_post: 0.9, v_redoubt_stub: 1.17, v_redoubt_lamp_a: 0.32, v_redoubt_lamp_b: 0.37, v_redoubt_lamp_c: 0.34, v_redoubt_crate: 0.55, v_redoubt_barrel: 0.31, v_redoubt_arms: 0.6, v_redoubt_sack: 0.72, v_redoubt_bundle: 0.59, v_redoubt_wheel: 0.55, v_redoubt_bones: 0.71, v_redoubt_jar: 0.54, v_redoubt_shroud: 0.86, v_redoubt_tent: 2.39, v_redoubt_ram: 2.02, v_redoubt_great: 3.3 },
  brittle: {
    v_redoubt_crate: ['wood', 11, 0.55, 0.78, { top: true }],
    v_redoubt_barrel: ['wood', 12, 0.31, 0.8, { along: 'y', top: true, fill: ['rats'] }],
    v_redoubt_arms: ['wood', 12, 0.6, 1.5, { mix: 'iron', rich: [0.6, 4, 0.5], goods: 'nails' }],
    v_redoubt_sack: ['straw', 11, 0.72, 0.75, { fill: ['rats'] }],
    v_redoubt_bundle: ['straw', 11, 0.59, 0.47, { rich: [1.5, 1.2, 1] }],
    v_redoubt_wheel: ['wood', 11, 0.55, 0.85, { goods: 'nails' }],
    v_redoubt_bones: ['bone', 16, 0.71, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_redoubt_jar: ['clay', 11, 0.54, 0.73, { fill: ['ash', 'flies'] }],
    v_redoubt_shroud: ['flesh', 11, 0.86, 0.36, { mix: 'paper', fill: ['flies', 'worms'] }],
  },
};
