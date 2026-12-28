// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_abbey_wall_a v_abbey_wall_b v_abbey_wall_c',
  posts: 'v_abbey_post',
  stubs: 'v_abbey_stub',
  low: 'v_abbey_low',
  beyond: 'v_abbey_far v_abbey_tower',
  weeds: 'v_abbey_weed',
  small: 'v_abbey_bucket v_abbey_sack v_abbey_basket v_abbey_barrel v_abbey_shroud v_abbey_flasks v_abbey_crate v_abbey_logs v_abbey_trough',
  stair: 'v_abbey_stair',
  lamps: { stand: 'v_abbey_lamp_a', wall: 'v_abbey_lamp_b', floor: 'v_abbey_lamp_c' },
  shine: {
    v_abbey_lamp_a: [1.91, '#ffd45a', 0],
    v_abbey_lamp_b: [0.6, 'FIRE', 0, 0, 0.13],
    v_abbey_lamp_c: [0.52, '#ffd45a', 0],
  },
  wicks: {
    v_abbey_lamp_b: [1, 0.13, [[0, 0.446, 0.127, 1]]],
    v_abbey_lamp_c: [4, 0.13, [[0, 0.27, 0, 1], [0.129, 0.258, 0.071, 0.6], [-0.126, 0.258, 0.076, 0.6], [-0.002, 0.258, -0.147, 0.6]]],
  },
  sizes: { v_abbey_post: 0.92, v_abbey_stub: 1.48, v_abbey_lamp_a: 0.32, v_abbey_lamp_b: 0.36, v_abbey_lamp_c: 0.39, v_abbey_bucket: 0.53, v_abbey_sack: 0.7, v_abbey_basket: 0.37, v_abbey_barrel: 0.58, v_abbey_shroud: 0.85, v_abbey_flasks: 0.43, v_abbey_crate: 0.49, v_abbey_logs: 0.6, v_abbey_trough: 0.55, v_abbey_bed: 1.18, v_abbey_cart: 2.3, v_abbey_ladder: 1.73, v_abbey_great: 3.3 },
  brittle: {
    v_abbey_bucket: ['wood', 9, 0.53, 1.13, { along: 'y', spill: 'water' }],
    v_abbey_sack: ['straw', 11, 0.7, 0.74, { fill: ['rats'] }],
    v_abbey_basket: ['straw', 11, 0.37, 0.44, { fill: ['rats'] }],
    v_abbey_barrel: ['wood', 12, 0.58, 0.72, { along: 'y', top: true, fill: ['rats'] }],
    v_abbey_shroud: ['flesh', 11, 0.85, 0.37, { mix: 'paper', fill: ['flies', 'worms'] }],
    v_abbey_flasks: ['glass', 12, 0.43, 1.1, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
    v_abbey_crate: ['wood', 11, 0.49, 0.8, { top: true }],
    v_abbey_logs: ['wood', 14, 0.6, 0.6, { goods: 'resin' }],
    v_abbey_trough: ['stone', 12, 0.55, 0.43, { spill: 'water', big: true }],
  },
};
