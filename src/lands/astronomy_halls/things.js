// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_azimuth_wall_a v_azimuth_wall_b v_azimuth_wall_c',
  posts: 'v_azimuth_post',
  stubs: 'v_azimuth_stub',
  low: 'v_azimuth_low',
  beyond: 'v_azimuth_beyond',
  small: 'v_azimuth_crate v_azimuth_books v_azimuth_lens v_azimuth_wheel v_azimuth_chest v_azimuth_urn v_azimuth_cage v_azimuth_charts v_azimuth_bones',
  stair: 'v_azimuth_stair',
  lamps: { stand: 'v_azimuth_lamp_a', wall: 'v_azimuth_lamp_b', floor: 'v_azimuth_lamp_c' },
  shine: {
    v_azimuth_lamp_a: [2, '#ffe4a8', 0, 0.07, 0.23],
    v_azimuth_lamp_b: [0.49, '#ffe4a8', 0, 0, 0.1],
    v_azimuth_lamp_c: [0.35, '#ffe4a8', 0],
  },
  sizes: { v_azimuth_post: 0.83, v_azimuth_stub: 0.8, v_azimuth_lamp_a: 0.32, v_azimuth_lamp_b: 0.36, v_azimuth_lamp_c: 0.17, v_azimuth_crate: 0.51, v_azimuth_books: 0.55, v_azimuth_lens: 0.43, v_azimuth_wheel: 0.55, v_azimuth_chest: 0.5, v_azimuth_urn: 0.26, v_azimuth_cage: 0.32, v_azimuth_charts: 0.59, v_azimuth_bones: 0.53, v_azimuth_crank: 0.55, v_azimuth_scope: 1.72, v_azimuth_globe: 0.75, v_azimuth_great: 2.7 },
  brittle: {
    v_azimuth_crate: ['wood', 11, 0.51, 0.55, { top: true }],
    v_azimuth_books: ['paper', 11, 0.55, 0.54, { top: true, rich: [0.6, 0.6, 1.4] }],
    v_azimuth_lens: ['glass', 12, 0.43, 1.11, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
    v_azimuth_wheel: ['wood', 11, 0.55, 0.85, { goods: 'nails' }],
    v_azimuth_chest: ['wood', 12, 0.5, 0.76, { rich: [6, 2.5, 3] }],
    v_azimuth_urn: ['clay', 11, 0.26, 0.89, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_azimuth_cage: ['iron', 11, 0.32, 0.77, { mix: 'bone', rich: [0.8, 1.5, 1] }],
    v_azimuth_charts: ['straw', 11, 0.59, 0.47, { rich: [1.5, 1.2, 1] }],
    v_azimuth_bones: ['bone', 16, 0.53, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
  },
};
