// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_beak_wall_a v_beak_wall_b v_beak_wall_c',
  posts: 'v_beak_post',
  stubs: 'v_beak_stub',
  beyond: 'v_beak_far',
  weeds: 'v_beak_weed',
  small: 'v_beak_bucket v_beak_jar v_beak_bottles v_beak_crate v_beak_books v_beak_basket v_beak_shroud v_beak_cage v_beak_chest',
  stair: 'v_beak_stair',
  lamps: { stand: 'v_beak_lamp_a', wall: 'v_beak_lamp_b', floor: 'v_beak_lamp_c' },
  shine: {
    v_beak_lamp_a: [2.05, '#dcebff', 0],
    v_beak_lamp_b: [0.41, '#dcebff', 0, 0.03, 0.27],
    v_beak_lamp_c: [0.35, '#dcebff', 0],
    v_beak_table: [2.11, 'CANDLE', 0, 0, -0.9],
  },
  sizes: { v_beak_post: 0.81, v_beak_stub: 0.8, v_beak_lamp_a: 0.32, v_beak_lamp_b: 0.37, v_beak_lamp_c: 0.41, v_beak_bucket: 0.49, v_beak_jar: 0.52, v_beak_bottles: 0.43, v_beak_crate: 0.53, v_beak_books: 0.57, v_beak_basket: 0.37, v_beak_shroud: 0.86, v_beak_cage: 0.32, v_beak_chest: 0.5, v_beak_table: 1.92, v_beak_chair: 1.6, v_beak_great: 3.64 },
  brittle: {
    v_beak_bucket: ['wood', 9, 0.49, 1.13, { along: 'y', spill: 'water' }],
    v_beak_jar: ['clay', 11, 0.52, 0.68, { fill: ['ash', 'flies'] }],
    v_beak_bottles: ['glass', 12, 0.43, 1.11, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
    v_beak_crate: ['wood', 11, 0.53, 0.74, { top: true }],
    v_beak_books: ['paper', 11, 0.57, 0.52, { top: true, rich: [0.6, 0.6, 1.4] }],
    v_beak_basket: ['straw', 11, 0.37, 0.8, { fill: ['rats'] }],
    v_beak_shroud: ['flesh', 11, 0.86, 0.37, { mix: 'paper', fill: ['flies', 'worms'] }],
    v_beak_cage: ['iron', 11, 0.32, 0.87, { mix: 'bone', rich: [0.8, 1.5, 1] }],
    v_beak_chest: ['wood', 12, 0.5, 0.5, { rich: [6, 2.5, 3] }],
  },
};
