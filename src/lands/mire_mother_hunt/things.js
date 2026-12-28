// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_mire_post',
  stubs: 'v_mire_stub',
  low: 'v_mire_low',
  trees: 'v_mire_birch v_mire_snag',
  weeds: 'v_mire_cotton v_mire_sedge',
  small: 'v_mire_stump v_mire_turf v_mire_basket v_mire_nest v_mire_toad v_mire_sack v_mire_bones v_mire_barrel',
  stair: 'v_mire_stair',
  lamps: { stand: 'v_mire_lamp_a', floor: 'v_mire_lamp_c' },
  shine: {
    v_mire_lamp_a: [1.96, '#ffcf5a', 0],
    v_mire_lamp_c: [0.46, '#ffdc70', 0],
    v_mire_great: [2.55, 'CANDLE', 0, 0.9, 1],
  },
  wicks: {
    v_mire_lamp_c: [4, 0.13, [[0, 0.24, 0, 1], [0.115, 0.229, 0.063, 0.6], [-0.112, 0.229, 0.067, 0.6], [-0.002, 0.229, -0.131, 0.6]]],
  },
  sizes: { v_mire_birch: 0.89, v_mire_snag: 1.1, v_mire_post: 1.06, v_mire_stub: 1.16, v_mire_lamp_a: 0.41, v_mire_lamp_c: 0.37, v_mire_stump: 0.64, v_mire_turf: 0.6, v_mire_basket: 0.37, v_mire_nest: 0.44, v_mire_toad: 0.48, v_mire_sack: 0.71, v_mire_bones: 0.84, v_mire_barrel: 0.53, v_mire_raft: 1.8, v_mire_great: 2.48 },
  brittle: {
    v_mire_stump: ['wood', 12, 0.64, 0.46, { along: 'y', top: true, goods: 'resin' }],
    v_mire_turf: ['wood', 14, 0.6, 0.6, { goods: 'resin' }],
    v_mire_basket: ['straw', 11, 0.37, 0.82, { fill: ['rats'] }],
    v_mire_nest: ['straw', 10, 0.44, 0.32, { fill: ['flies'], rich: [1, 0.5, 2] }],
    v_mire_toad: ['fungus', 12, 0.48, 0.71, { fill: ['flies'], goods: 'dust' }],
    v_mire_sack: ['straw', 11, 0.71, 0.75, { fill: ['rats'] }],
    v_mire_bones: ['bone', 16, 0.84, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_mire_barrel: ['wood', 12, 0.53, 0.66, { along: 'y', top: true, fill: ['rats'] }],
  },
};
