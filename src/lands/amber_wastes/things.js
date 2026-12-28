// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_resin_post',
  stubs: 'v_resin_stub',
  low: 'v_resin_low',
  weeds: 'v_resin_weed',
  small: 'v_resin_geode v_resin_lump v_resin_crate v_resin_chest v_resin_pot v_resin_bones v_resin_bole v_resin_flasks v_resin_arms',
  stair: 'v_resin_stair',
  lamps: { stand: 'v_resin_lamp_a', floor: 'v_resin_lamp_c' },
  shine: {
    v_resin_lamp_a: [1.41, '#ffa028', 0],
    v_resin_lamp_c: [0.38, '#ffa028', 0],
  },
  sizes: { v_resin_dune: 1.8, v_resin_spire: 0.89, v_resin_post: 1.12, v_resin_stub: 1.16, v_resin_lamp_a: 0.41, v_resin_lamp_c: 0.26, v_resin_geode: 0.51, v_resin_lump: 0.53, v_resin_crate: 0.89, v_resin_chest: 0.47, v_resin_pot: 0.37, v_resin_bones: 0.57, v_resin_bole: 0.64, v_resin_flasks: 0.43, v_resin_arms: 0.6, v_resin_block: 1.36, v_resin_camp: 2.5, v_resin_great: 4.24 },
  brittle: {
    v_resin_geode: ['glass', 12, 0.51, 0.74, { rich: [1, 0.5, 5], goods: 'dust' }],
    v_resin_lump: ['ice', 14, 0.53, 0.74, { rich: [0.5, 1.5, 1.5] }],
    v_resin_crate: ['wood', 11, 0.89, 0.75, { top: true }],
    v_resin_chest: ['wood', 12, 0.47, 0.5, { rich: [6, 2.5, 3] }],
    v_resin_pot: ['iron', 11, 0.37, 0.77, { mix: 'bone' }],
    v_resin_bones: ['bone', 16, 0.57, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_resin_bole: ['wood', 12, 0.64, 0.63, { along: 'y', top: true, goods: 'resin' }],
    v_resin_flasks: ['glass', 12, 0.43, 1.08, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
    v_resin_arms: ['wood', 12, 0.6, 1.5, { mix: 'iron', rich: [0.6, 4, 0.5], goods: 'nails' }],
  },
};
