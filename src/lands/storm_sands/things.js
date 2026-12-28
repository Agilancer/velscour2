// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_djinn_post',
  stubs: 'v_djinn_stub',
  low: 'v_djinn_low',
  weeds: 'v_djinn_weed',
  small: 'v_djinn_geode v_djinn_jar v_djinn_ice v_djinn_bones v_djinn_crate v_djinn_bundle v_djinn_bucket v_djinn_cage v_djinn_urn',
  stair: 'v_djinn_stair',
  lamps: { stand: 'v_djinn_lamp_a', floor: 'v_djinn_lamp_c' },
  shine: {
    v_djinn_lamp_a: [1.89, '#c9b6f2', 0],
    v_djinn_lamp_c: [0.39, '#c9b6f2', 0],
  },
  sizes: { v_djinn_tree_a: 0.9, v_djinn_tree_b: 1.42, v_djinn_pole: 1.33, v_djinn_post: 0.97, v_djinn_stub: 0.93, v_djinn_lamp_a: 0.24, v_djinn_lamp_c: 0.29, v_djinn_geode: 0.54, v_djinn_jar: 0.36, v_djinn_ice: 0.53, v_djinn_bones: 0.79, v_djinn_crate: 0.57, v_djinn_bundle: 0.59, v_djinn_bucket: 0.49, v_djinn_cage: 0.32, v_djinn_urn: 0.33, v_djinn_well: 2.02, v_djinn_great: 3.25 },
  brittle: {
    v_djinn_geode: ['glass', 12, 0.54, 0.64, { rich: [1, 0.5, 5], goods: 'dust' }],
    v_djinn_jar: ['clay', 11, 0.36, 0.54, { fill: ['ash', 'flies'] }],
    v_djinn_ice: ['ice', 14, 0.53, 0.74, { rich: [0.5, 1.5, 1.5] }],
    v_djinn_bones: ['bone', 16, 0.79, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_djinn_crate: ['wood', 11, 0.57, 0.73, { top: true }],
    v_djinn_bundle: ['straw', 11, 0.59, 0.47, { rich: [1.5, 1.2, 1] }],
    v_djinn_bucket: ['wood', 9, 0.49, 1.13, { along: 'y', spill: 'water' }],
    v_djinn_cage: ['iron', 11, 0.32, 0.82, { mix: 'bone', rich: [0.8, 1.5, 1] }],
    v_djinn_urn: ['clay', 11, 0.33, 1.04, { fill: ['ash', 'bones'], rich: [1, 1, 2], goods: 'dust' }],
  },
};
