// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_tenfold_wall_a v_tenfold_wall_b',
  posts: 'v_tenfold_post',
  stubs: 'v_tenfold_stub',
  low: 'v_tenfold_low',
  beyond: 'v_tenfold_beyond',
  small: 'v_tenfold_urn v_tenfold_chest v_tenfold_idol v_tenfold_jar v_tenfold_bones v_tenfold_shroud v_tenfold_bundle v_tenfold_bottles v_tenfold_coffin',
  stair: 'v_tenfold_stair',
  lamps: { stand: 'v_tenfold_lamp_a', wall: 'v_tenfold_lamp_b', floor: 'v_tenfold_lamp_c' },
  shine: {
    v_tenfold_lamp_a: [1.4, '#ffd766', 0, 0, 0.27],
    v_tenfold_lamp_b: [0.56, '#ffd766', 0, 0, 0.13],
    v_tenfold_lamp_c: [0.46, '#ffd766', 0],
  },
  wicks: {
    v_tenfold_lamp_a: [4, 0.13, [[0, 1.147, 0.27, 1], [0.136, 1.134, 0.344, 0.6], [-0.132, 1.134, 0.35, 0.6], [-0.002, 1.134, 0.116, 0.6]]],
    v_tenfold_lamp_b: [1, 0.13, [[0, 0.405, 0.126, 1]]],
    v_tenfold_lamp_c: [4, 0.13, [[0, 0.242, 0, 1], [0.116, 0.231, 0.063, 0.6], [-0.113, 0.231, 0.068, 0.6], [-0.002, 0.231, -0.132, 0.6]]],
  },
  sizes: { v_tenfold_post: 0.92, v_tenfold_stub: 1.48, v_tenfold_lamp_a: 0.2, v_tenfold_lamp_b: 0.34, v_tenfold_lamp_c: 0.35, v_tenfold_urn: 0.26, v_tenfold_chest: 0.54, v_tenfold_idol: 0.37, v_tenfold_jar: 0.35, v_tenfold_bones: 0.89, v_tenfold_shroud: 0.85, v_tenfold_bundle: 0.59, v_tenfold_bottles: 0.43, v_tenfold_coffin: 1.18, v_tenfold_gate: 2.1, v_tenfold_tomb_a: 0.83, v_tenfold_tomb_b: 0.83, v_tenfold_tomb_c: 0.84, v_tenfold_great: 3.91 },
  brittle: {
    v_tenfold_urn: ['clay', 11, 0.26, 0.89, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_tenfold_chest: ['wood', 12, 0.54, 0.76, { rich: [6, 2.5, 3] }],
    v_tenfold_idol: ['stone', 11, 0.37, 0.85, { rich: [1.5, 0.8, 2.5], goods: 'dust' }],
    v_tenfold_jar: ['clay', 11, 0.35, 0.75, { fill: ['ash', 'flies'] }],
    v_tenfold_bones: ['bone', 16, 0.89, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_tenfold_shroud: ['flesh', 11, 0.85, 0.36, { mix: 'paper', fill: ['flies', 'worms'] }],
    v_tenfold_bundle: ['straw', 11, 0.59, 0.47, { rich: [1.5, 1.2, 1] }],
    v_tenfold_bottles: ['glass', 12, 0.43, 1.11, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
    v_tenfold_coffin: ['wood', 14, 0.95, 0.4, { big: true, fill: ['bones', 'rats'], rich: [1.5, 1.5, 1.2] }],
  },
};
