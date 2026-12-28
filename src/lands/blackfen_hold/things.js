// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_moat_wall_a v_moat_wall_b v_moat_wall_c',
  posts: 'v_moat_post',
  stubs: 'v_moat_stub',
  beyond: 'v_moat_far v_moat_roofs',
  weeds: 'v_moat_weed',
  small: 'v_moat_barrel v_moat_bucket v_moat_crate v_moat_grave v_moat_arms v_moat_fish v_moat_cairn v_moat_trough v_moat_urn',
  stair: 'v_moat_stair',
  lamps: { stand: 'v_moat_lamp_a', wall: 'v_moat_lamp_b', floor: 'v_moat_lamp_c' },
  shine: {
    v_moat_lamp_a: [1.79, '#ffb468', 0],
    v_moat_lamp_b: [0.36, '#ffb468', 0, 0, 0.1],
    v_moat_lamp_c: [0.35, '#ff3a40', 0, 0, 0.25],
  },
  wicks: {
    v_moat_lamp_a: [4, 0.13, [[0, 1.406, 0, 1], [0.107, 1.38, 0.167, 0.7], [-0.198, 1.38, 0.008, 0.7], [0.093, 1.38, -0.175, 0.7]]],
  },
  sizes: { v_moat_post: 1.2, v_moat_stub: 1.46, v_moat_lamp_a: 0.3, v_moat_lamp_b: 0.31, v_moat_lamp_c: 0.28, v_moat_barrel: 0.36, v_moat_bucket: 0.48, v_moat_crate: 0.75, v_moat_grave: 0.67, v_moat_arms: 0.6, v_moat_fish: 0.37, v_moat_cairn: 0.5, v_moat_trough: 0.53, v_moat_urn: 0.3, v_moat_wheel: 1.7, v_moat_knight: 1.87, v_moat_great: 3.04 },
  brittle: {
    v_moat_barrel: ['wood', 12, 0.36, 0.89, { along: 'y', top: true, fill: ['rats'] }],
    v_moat_bucket: ['wood', 9, 0.48, 1.13, { along: 'y', spill: 'water' }],
    v_moat_crate: ['wood', 11, 0.75, 0.81, { top: true }],
    v_moat_grave: ['stone', 10, 0.67, 0.8, { fill: ['bones'], rich: [0.8, 0.6, 1.2] }],
    v_moat_arms: ['wood', 12, 0.6, 1.5, { mix: 'iron', rich: [0.6, 4, 0.5], goods: 'nails' }],
    v_moat_fish: ['straw', 11, 0.37, 0.54, { fill: ['rats'] }],
    v_moat_cairn: ['stone', 10, 0.5, 0.94, { goods: 'nails' }],
    v_moat_trough: ['stone', 12, 0.53, 0.42, { spill: 'water', big: true }],
    v_moat_urn: ['clay', 11, 0.3, 1.04, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
  },
};
