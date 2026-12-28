// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_carcass_wall_a v_carcass_wall_b',
  posts: 'v_carcass_post',
  stubs: 'v_carcass_stub',
  low: 'v_carcass_low',
  beyond: 'v_carcass_beyond',
  weeds: 'v_carcass_weed',
  small: 'v_carcass_bones v_carcass_urn v_carcass_cairn v_carcass_eggs v_carcass_box v_carcass_pot v_carcass_sack v_carcass_nest v_carcass_geode',
  stair: 'v_carcass_stair',
  lamps: { stand: 'v_carcass_lamp_a', floor: 'v_carcass_lamp_c' },
  shine: {
    v_carcass_lamp_a: [1.76, '#d4dc58', 0],
    v_carcass_lamp_c: [0.35, '#d4dc58', 0, 0, 0.22],
    v_carcass_great: [2.44, 'CANDLE', 0, -1.79, 1.92],
  },
  wicks: {
    v_carcass_lamp_a: [4, 0.13, [[0, 1.425, 0, 1], [0.094, 1.402, 0.146, 0.7], [-0.174, 1.402, 0.007, 0.7], [0.081, 1.402, -0.153, 0.7]]],
    v_carcass_great: [3, 0.13, [[-1.788, 2.233, 1.925, 1], [-1.675, 2.359, 1.975, 1], [-1.6, 2.171, 1.875, 1]]],
  },
  sizes: { v_carcass_blade: 1.1, v_carcass_post: 0.74, v_carcass_stub: 0.66, v_carcass_lamp_a: 0.2, v_carcass_lamp_c: 0.25, v_carcass_bones: 0.4, v_carcass_urn: 0.27, v_carcass_cairn: 0.5, v_carcass_eggs: 0.47, v_carcass_box: 0.32, v_carcass_pot: 0.37, v_carcass_sack: 0.71, v_carcass_nest: 0.44, v_carcass_geode: 0.56, v_carcass_arch: 2.07, v_carcass_bell: 1.79, v_carcass_great: 2.87 },
  brittle: {
    v_carcass_bones: ['bone', 16, 0.4, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_carcass_urn: ['clay', 11, 0.27, 0.93, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_carcass_cairn: ['stone', 10, 0.5, 0.94, { goods: 'nails' }],
    v_carcass_eggs: ['flesh', 10, 0.47, 0.48, { spill: 'slime', fill: ['flies', 'worms'] }],
    v_carcass_box: ['iron', 11, 0.32, 0.94, { mix: 'bone', rich: [0.8, 1.5, 1] }],
    v_carcass_pot: ['iron', 11, 0.37, 0.74, { mix: 'bone' }],
    v_carcass_sack: ['straw', 11, 0.71, 0.74, { fill: ['rats'] }],
    v_carcass_nest: ['straw', 10, 0.44, 0.32, { fill: ['flies'], rich: [1, 0.5, 2] }],
    v_carcass_geode: ['glass', 12, 0.56, 0.68, { rich: [1, 0.5, 5], goods: 'dust' }],
  },
};
