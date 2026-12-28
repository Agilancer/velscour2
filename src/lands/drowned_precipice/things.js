// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_ledge_wall_a v_ledge_wall_b',
  posts: 'v_ledge_post',
  stubs: 'v_ledge_stub',
  low: 'v_ledge_low',
  weeds: 'v_ledge_weed',
  small: 'v_ledge_barrel v_ledge_crate v_ledge_shells v_ledge_anchor v_ledge_bucket v_ledge_fish v_ledge_bones v_ledge_cairn',
  stair: 'v_ledge_stair',
  lamps: { stand: 'v_ledge_lamp_a', floor: 'v_ledge_lamp_c' },
  shine: {
    v_ledge_lamp_a: [1.33, '#ffd49a', 0, 0.33, 0.08],
    v_ledge_lamp_c: [0.45, '#bff4e6', 0],
    v_ledge_great: [1.58, 'CANDLE', 0, 0, 1.6],
  },
  wicks: {
    v_ledge_lamp_c: [4, 0.13, [[0, 0.236, 0, 1], [0.113, 0.225, 0.062, 0.6], [-0.11, 0.225, 0.066, 0.6], [-0.002, 0.225, -0.129, 0.6]]],
    v_ledge_great: [4, 0.13, [[0, 1.345, 1.6, 1], [0.124, 1.333, 1.668, 0.6], [-0.121, 1.333, 1.673, 0.6], [-0.002, 1.333, 1.459, 0.6]]],
  },
  sizes: { v_ledge_post: 0.83, v_ledge_stub: 0.84, v_ledge_lamp_a: 0.23, v_ledge_lamp_c: 0.37, v_ledge_barrel: 0.38, v_ledge_crate: 0.85, v_ledge_shells: 0.39, v_ledge_anchor: 0.56, v_ledge_bucket: 0.52, v_ledge_fish: 0.39, v_ledge_bones: 0.68, v_ledge_cairn: 0.5, v_ledge_mill: 1.72, v_ledge_great: 3.1 },
  brittle: {
    v_ledge_barrel: ['wood', 12, 0.38, 0.91, { along: 'y', top: true, fill: ['rats'] }],
    v_ledge_crate: ['wood', 11, 0.85, 0.62, { top: true }],
    v_ledge_shells: ['bone', 14, 0.39, 0.24, { goods: 'dust', rich: [0.6, 0.5, 2] }],
    v_ledge_anchor: ['iron', 10, 0.56, 1.22, { big: true }],
    v_ledge_bucket: ['wood', 9, 0.52, 1.13, { along: 'y', spill: 'water' }],
    v_ledge_fish: ['straw', 11, 0.39, 0.55, { fill: ['rats'] }],
    v_ledge_bones: ['bone', 16, 0.68, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_ledge_cairn: ['stone', 10, 0.5, 0.74, { goods: 'nails' }],
  },
};
