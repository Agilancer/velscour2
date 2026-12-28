// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_ebb_post',
  stubs: 'v_ebb_stub',
  low: 'v_ebb_low',
  weeds: 'v_ebb_weed',
  small: 'v_ebb_coffin v_ebb_urn v_ebb_chest v_ebb_shroud v_ebb_barrel v_ebb_shells v_ebb_anchor v_ebb_idol v_ebb_bones',
  stair: 'v_ebb_stair',
  lamps: { stand: 'v_ebb_lamp_a', floor: 'v_ebb_lamp_c' },
  shine: {
    v_ebb_lamp_a: [1.27, '#a8f0e8', 0, 0.33, 0.08],
    v_ebb_lamp_c: [0.35, '#a8f0e8', 0, 0, 0.06],
    v_ebb_boat: [1.95, 'CANDLE', 0, -1.2, 1.2],
  },
  sizes: { v_ebb_tomb: 1.98, v_ebb_mooring: 1.8, v_ebb_post: 0.91, v_ebb_stub: 1.48, v_ebb_lamp_a: 0.23, v_ebb_lamp_c: 0.34, v_ebb_coffin: 1.09, v_ebb_urn: 0.32, v_ebb_chest: 0.55, v_ebb_shroud: 0.85, v_ebb_barrel: 0.33, v_ebb_shells: 0.38, v_ebb_anchor: 0.56, v_ebb_idol: 0.37, v_ebb_bones: 0.71, v_ebb_boat: 1.95, v_ebb_door: 1.86, v_ebb_great: 4.6 },
  brittle: {
    v_ebb_coffin: ['wood', 14, 0.95, 0.44, { big: true, fill: ['bones', 'rats'], rich: [1.5, 1.5, 1.2] }],
    v_ebb_urn: ['clay', 11, 0.32, 0.99, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_ebb_chest: ['wood', 12, 0.55, 0.76, { rich: [6, 2.5, 3] }],
    v_ebb_shroud: ['flesh', 11, 0.85, 0.37, { mix: 'paper', fill: ['flies', 'worms'] }],
    v_ebb_barrel: ['wood', 12, 0.33, 0.8, { along: 'y', top: true, fill: ['rats'] }],
    v_ebb_shells: ['bone', 14, 0.38, 0.24, { goods: 'dust', rich: [0.6, 0.5, 2] }],
    v_ebb_anchor: ['iron', 10, 0.56, 1.22, { big: true }],
    v_ebb_idol: ['stone', 11, 0.37, 0.85, { rich: [1.5, 0.8, 2.5], goods: 'dust' }],
    v_ebb_bones: ['bone', 16, 0.71, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
  },
};
