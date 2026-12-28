// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_siren_wall_a v_siren_wall_b',
  posts: 'v_siren_post',
  stubs: 'v_siren_stub',
  low: 'v_siren_low',
  beyond: 'v_siren_beyond',
  weeds: 'v_siren_weed',
  small: 'v_siren_shells v_siren_reef v_siren_urn v_siren_chest v_siren_bones v_siren_barrel v_siren_eggs v_siren_plant',
  stair: 'v_siren_stair',
  lamps: { stand: 'v_siren_lamp_a', floor: 'v_siren_lamp_c' },
  shine: {
    v_siren_lamp_a: [1.64, '#6ef0e0', 0],
    v_siren_lamp_c: [0.35, '#6ef0e0', 0, 0, 0.06],
    v_siren_great: [0.35, 'CANDLE', 0, -1, 1.36],
  },
  sizes: { v_siren_post: 1.01, v_siren_stub: 0.87, v_siren_lamp_a: 0.3, v_siren_lamp_c: 0.34, v_siren_shells: 0.53, v_siren_reef: 0.42, v_siren_urn: 0.34, v_siren_chest: 0.55, v_siren_bones: 0.78, v_siren_barrel: 0.32, v_siren_eggs: 0.49, v_siren_plant: 0.28, v_siren_rope: 0.86, v_siren_pool: 1.79, v_siren_great: 4.1 },
  brittle: {
    v_siren_shells: ['bone', 14, 0.53, 0.28, { goods: 'dust', rich: [0.6, 0.5, 2] }],
    v_siren_reef: ['stone', 12, 0.42, 0.55, { goods: 'dust', rich: [0.6, 0.5, 1.8] }],
    v_siren_urn: ['clay', 11, 0.34, 1.09, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_siren_chest: ['wood', 12, 0.55, 0.76, { rich: [6, 2.5, 3] }],
    v_siren_bones: ['bone', 16, 0.78, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_siren_barrel: ['wood', 12, 0.32, 0.94, { along: 'y', top: true, fill: ['rats'] }],
    v_siren_eggs: ['flesh', 10, 0.49, 0.48, { spill: 'slime', fill: ['flies', 'worms'] }],
    v_siren_plant: ['clay', 11, 0.28, 1.09],
  },
};
