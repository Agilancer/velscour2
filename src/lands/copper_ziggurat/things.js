// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_zigg_wall_a v_zigg_wall_b',
  posts: 'v_zigg_post',
  stubs: 'v_zigg_stub',
  low: 'v_zigg_low',
  small: 'v_zigg_ingots v_zigg_crucible v_zigg_coal v_zigg_urn v_zigg_jar v_zigg_face v_zigg_wheel v_zigg_bell v_zigg_crate',
  stair: 'v_zigg_stair',
  lamps: { stand: 'v_zigg_lamp_a', wall: 'v_zigg_lamp_b', floor: 'v_zigg_lamp_c' },
  shine: {
    v_zigg_lamp_a: [1.74, '#ff9a4a', 0],
    v_zigg_lamp_b: [0.56, '#ff9a4a', 0, 0, 0.1],
    v_zigg_lamp_c: [0.43, '#ff9a4a', 0],
    v_zigg_great: [3.36, 'CANDLE', 0],
  },
  wicks: {
    v_zigg_lamp_a: [4, 0.13, [[0, 1.372, 0, 1], [0.102, 1.347, 0.16, 0.7], [-0.189, 1.347, 0.008, 0.7], [0.089, 1.347, -0.167, 0.7]]],
    v_zigg_lamp_b: [4, 0.13, [[0, 0.429, 0.1, 1], [0.071, 0.422, 0.139, 0.6], [-0.07, 0.422, 0.142, 0.6], [-0.001, 0.422, 0.019, 0.6]]],
    v_zigg_lamp_c: [4, 0.13, [[0, 0.223, 0, 1], [0.107, 0.213, 0.058, 0.6], [-0.104, 0.213, 0.063, 0.6], [-0.002, 0.213, -0.122, 0.6]]],
    v_zigg_great: [4, 0.13, [[0, 2.967, 0, 1], [0.109, 2.94, 0.17, 0.7], [-0.201, 2.94, 0.008, 0.7], [0.094, 2.94, -0.178, 0.7]]],
  },
  sizes: { v_zigg_post: 0.9, v_zigg_stub: 1.32, v_zigg_lamp_a: 0.24, v_zigg_lamp_b: 0.37, v_zigg_lamp_c: 0.35, v_zigg_ingots: 0.55, v_zigg_crucible: 0.37, v_zigg_coal: 0.37, v_zigg_urn: 0.32, v_zigg_jar: 0.34, v_zigg_face: 0.37, v_zigg_wheel: 0.55, v_zigg_bell: 0.36, v_zigg_crate: 0.54, v_zigg_mould: 2.11, v_zigg_great: 2.5 },
  brittle: {
    v_zigg_ingots: ['wood', 12, 0.55, 0.76, { rich: [6, 2.5, 3] }],
    v_zigg_crucible: ['iron', 11, 0.37, 0.7, { mix: 'bone' }],
    v_zigg_coal: ['straw', 11, 0.37, 0.82, { fill: ['rats'] }],
    v_zigg_urn: ['clay', 11, 0.32, 1, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
    v_zigg_jar: ['clay', 11, 0.34, 0.69, { fill: ['ash', 'flies'] }],
    v_zigg_face: ['stone', 11, 0.37, 1.01, { rich: [1.5, 0.8, 2.5], goods: 'dust' }],
    v_zigg_wheel: ['wood', 11, 0.55, 0.85, { goods: 'nails' }],
    v_zigg_bell: ['iron', 10, 0.36, 0.71],
    v_zigg_crate: ['wood', 11, 0.54, 0.69, { top: true }],
  },
};
