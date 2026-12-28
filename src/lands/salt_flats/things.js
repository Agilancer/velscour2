// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_saline_post',
  stubs: 'v_saline_stub',
  low: 'v_saline_low',
  weeds: 'v_saline_weed',
  small: 'v_saline_crust v_saline_boatlet v_saline_rakes v_saline_sack v_saline_urn v_saline_cairn v_saline_bones v_saline_basket',
  stair: 'v_saline_stair',
  lamps: { stand: 'v_saline_lamp_a', floor: 'v_saline_lamp_c' },
  shine: {
    v_saline_lamp_a: [1.39, '#a4ecf6', 0],
    v_saline_lamp_c: [0.42, '#a4ecf6', 0],
    v_saline_great: [1.44, 'CANDLE', 0, -2.1, 1.9],
  },
  sizes: { v_saline_post: 0.98, v_saline_stub: 0.96, v_saline_lamp_a: 0.29, v_saline_lamp_c: 0.25, v_saline_dead_a: 0.34, v_saline_dead_b: 0.33, v_saline_dead_c: 0.28, v_saline_crust: 0.54, v_saline_boatlet: 0.54, v_saline_rakes: 0.6, v_saline_sack: 0.66, v_saline_urn: 0.28, v_saline_cairn: 0.5, v_saline_bones: 0.57, v_saline_basket: 0.37, v_saline_boat: 2.1, v_saline_great: 3.05 },
  brittle: {
    v_saline_crust: ['glass', 12, 0.54, 0.61, { rich: [1, 0.5, 5], goods: 'dust' }],
    v_saline_boatlet: ['stone', 12, 0.54, 0.43, { spill: 'water', big: true }],
    v_saline_rakes: ['wood', 12, 0.6, 1.5, { mix: 'iron', rich: [0.6, 4, 0.5], goods: 'nails' }],
    v_saline_sack: ['straw', 11, 0.66, 0.75, { fill: ['rats'] }],
    v_saline_urn: ['clay', 11, 0.28, 0.94, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_saline_cairn: ['stone', 10, 0.5, 1.26, { goods: 'nails' }],
    v_saline_bones: ['bone', 16, 0.57, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_saline_basket: ['straw', 11, 0.37, 0.8, { fill: ['rats'] }],
  },
};
