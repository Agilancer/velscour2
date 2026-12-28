// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_buoy_wall_a v_buoy_wall_b',
  posts: 'v_buoy_post',
  stubs: 'v_buoy_stub',
  low: 'v_buoy_low',
  small: 'v_buoy_barrel v_buoy_crate v_buoy_jar v_buoy_bucket v_buoy_nest v_buoy_anchor v_buoy_shroud v_buoy_books',
  stair: 'v_buoy_stair',
  lamps: { stand: 'v_buoy_lamp_a', wall: 'v_buoy_lamp_b', floor: 'v_buoy_lamp_c' },
  shine: {
    v_buoy_lamp_a: [1.86, '#ffb040', 0],
    v_buoy_lamp_b: [0.42, '#ffb040', 0, 0, 0.1],
    v_buoy_lamp_c: [0.35, '#ffb040', 0],
    v_buoy_float: [2.33, 'CANDLE', 0],
    v_buoy_great: [0.35, 'CANDLE', 0, -1.9, 1.3],
  },
  sizes: { v_buoy_post: 0.83, v_buoy_stub: 0.83, v_buoy_lamp_a: 0.24, v_buoy_lamp_b: 0.38, v_buoy_lamp_c: 0.39, v_buoy_barrel: 0.38, v_buoy_crate: 0.93, v_buoy_jar: 0.59, v_buoy_bucket: 0.5, v_buoy_nest: 0.44, v_buoy_anchor: 0.56, v_buoy_shroud: 0.86, v_buoy_books: 0.57, v_buoy_float: 1.65, v_buoy_great: 2.44 },
  brittle: {
    v_buoy_barrel: ['wood', 12, 0.38, 0.97, { along: 'y', top: true, fill: ['rats'] }],
    v_buoy_crate: ['wood', 11, 0.93, 0.71, { top: true }],
    v_buoy_jar: ['clay', 11, 0.59, 0.77, { fill: ['ash', 'flies'] }],
    v_buoy_bucket: ['wood', 9, 0.5, 1.13, { along: 'y', spill: 'water' }],
    v_buoy_nest: ['straw', 10, 0.44, 0.3, { fill: ['flies'], rich: [1, 0.5, 2] }],
    v_buoy_anchor: ['iron', 10, 0.56, 1.22, { big: true }],
    v_buoy_shroud: ['flesh', 11, 0.86, 0.37, { mix: 'paper', fill: ['flies', 'worms'] }],
    v_buoy_books: ['paper', 11, 0.57, 0.5, { top: true, rich: [0.6, 0.6, 1.4] }],
  },
};
