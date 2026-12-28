// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_hexen_wall_a v_hexen_wall_b',
  posts: 'v_hexen_post',
  stubs: 'v_hexen_stub',
  low: 'v_hexen_low',
  small: 'v_hexen_pot v_hexen_books v_hexen_bottles v_hexen_toad v_hexen_cage v_hexen_urn v_hexen_wheel v_hexen_chest',
  stair: 'v_hexen_stair',
  lamps: { stand: 'v_hexen_lamp_a', wall: 'v_hexen_lamp_b', floor: 'v_hexen_lamp_c' },
  shine: {
    v_hexen_lamp_a: [1.65, '#b4dc6a', 0],
    v_hexen_lamp_b: [0.56, '#b4dc6a', 0, 0, 0.1],
    v_hexen_lamp_c: [0.52, '#b4dc6a', 0],
    v_hexen_great: [1.4, 'CANDLE', 0, -1.9, 1.87],
  },
  wicks: {
    v_hexen_lamp_a: [4, 0.13, [[0, 1.388, 0, 1], [0.14, 1.374, 0.077, 0.6], [-0.137, 1.374, 0.083, 0.6], [-0.002, 1.374, -0.16, 0.6]]],
    v_hexen_lamp_b: [4, 0.13, [[0, 0.429, 0.1, 1], [0.071, 0.422, 0.139, 0.6], [-0.07, 0.422, 0.142, 0.6], [-0.001, 0.422, 0.019, 0.6]]],
    v_hexen_lamp_c: [4, 0.13, [[0, 0.272, 0, 1], [0.13, 0.259, 0.071, 0.6], [-0.127, 0.259, 0.076, 0.6], [-0.002, 0.259, -0.148, 0.6]]],
    v_hexen_great: [6, 0.13, [[-1.9, 1.137, 1.87, 1], [-1.762, 1.124, 1.945, 0.6], [-2.035, 1.124, 1.951, 0.6], [-1.902, 1.124, 1.713, 0.6], [1.9, 1.141, 1.87, 1], [2.04, 1.127, 1.947, 0.6], [1.763, 1.127, 1.953, 0.6], [1.898, 1.127, 1.71, 0.6]]],
  },
  sizes: { v_hexen_post: 0.98, v_hexen_stub: 0.94, v_hexen_lamp_a: 0.31, v_hexen_lamp_b: 0.37, v_hexen_lamp_c: 0.42, v_hexen_pot: 0.37, v_hexen_books: 0.62, v_hexen_bottles: 0.43, v_hexen_toad: 0.37, v_hexen_cage: 0.32, v_hexen_urn: 0.31, v_hexen_wheel: 0.55, v_hexen_chest: 0.43, v_hexen_throne: 1.52, v_hexen_great: 3.03 },
  brittle: {
    v_hexen_pot: ['iron', 11, 0.37, 0.71, { mix: 'bone' }],
    v_hexen_books: ['paper', 11, 0.62, 0.41, { top: true, rich: [0.6, 0.6, 1.4] }],
    v_hexen_bottles: ['glass', 12, 0.43, 1.1, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
    v_hexen_toad: ['stone', 11, 0.37, 0.85, { rich: [1.5, 0.8, 2.5], goods: 'dust' }],
    v_hexen_cage: ['iron', 11, 0.32, 0.81, { mix: 'bone', rich: [0.8, 1.5, 1] }],
    v_hexen_urn: ['clay', 11, 0.31, 1.05, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_hexen_wheel: ['wood', 11, 0.55, 0.85, { goods: 'nails' }],
    v_hexen_chest: ['wood', 12, 0.43, 0.5, { rich: [6, 2.5, 3] }],
  },
};
