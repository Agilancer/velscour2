// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_chalk_post',
  stubs: 'v_chalk_stub',
  low: 'v_chalk_low',
  weeds: 'v_chalk_weed',
  small: 'v_chalk_mould v_chalk_urn v_chalk_shroud v_chalk_coffin v_chalk_jar v_chalk_cage v_chalk_bones v_chalk_rose v_chalk_sack',
  stair: 'v_chalk_stair',
  lamps: { stand: 'v_chalk_lamp_a', floor: 'v_chalk_lamp_c' },
  shine: {
    v_chalk_lamp_a: [1.43, '#f4f6ff', 0, 0.33, 0.08],
    v_chalk_lamp_c: [0.5, '#f4f6ff', 0],
    v_chalk_great: [1.92, 'CANDLE', 0, -2.2, 1],
  },
  wicks: {
    v_chalk_lamp_c: [4, 0.13, [[0, 0.264, 0, 1], [0.126, 0.252, 0.069, 0.6], [-0.123, 0.252, 0.074, 0.6], [-0.002, 0.252, -0.144, 0.6]]],
  },
  sizes: { v_chalk_veil: 1.46, v_chalk_post: 0.92, v_chalk_stub: 1.48, v_chalk_lamp_a: 0.23, v_chalk_lamp_c: 0.41, v_chalk_mould: 0.37, v_chalk_urn: 0.27, v_chalk_shroud: 0.85, v_chalk_coffin: 1.09, v_chalk_jar: 0.34, v_chalk_cage: 0.32, v_chalk_bones: 0.75, v_chalk_rose: 0.56, v_chalk_sack: 0.68, v_chalk_arch: 2.62, v_chalk_great: 3.23 },
  brittle: {
    v_chalk_mould: ['stone', 11, 0.37, 0.85, { rich: [1.5, 0.8, 2.5], goods: 'dust' }],
    v_chalk_urn: ['clay', 11, 0.27, 0.93, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_chalk_shroud: ['flesh', 11, 0.85, 0.38, { mix: 'paper', fill: ['flies', 'worms'] }],
    v_chalk_coffin: ['wood', 14, 0.95, 0.45, { big: true, fill: ['bones', 'rats'], rich: [1.5, 1.5, 1.2] }],
    v_chalk_jar: ['clay', 11, 0.34, 0.66, { fill: ['ash', 'flies'] }],
    v_chalk_cage: ['iron', 11, 0.32, 0.81, { mix: 'bone', rich: [0.8, 1.5, 1] }],
    v_chalk_bones: ['bone', 16, 0.75, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_chalk_rose: ['glass', 12, 0.56, 0.78, { rich: [1, 0.5, 5], goods: 'dust' }],
    v_chalk_sack: ['straw', 11, 0.68, 0.74, { fill: ['rats'] }],
  },
};
