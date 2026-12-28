// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  posts: 'v_crater_post',
  stubs: 'v_crater_stub',
  low: 'v_crater_low',
  weeds: 'v_crater_weed',
  small: 'v_crater_lump v_crater_geode v_crater_bones v_crater_wheel v_crater_arms v_crater_crate v_crater_barrel v_crater_flasks v_crater_cairn',
  stair: 'v_crater_stair',
  lamps: { stand: 'v_crater_lamp_a', floor: 'v_crater_lamp_c' },
  shine: {
    v_crater_lamp_a: [1.37, '#c4f4d0', 0],
    v_crater_lamp_c: [0.37, '#c4f4d0', 0],
  },
  sizes: { v_crater_splash: 0.85, v_crater_curl: 1.64, v_crater_post: 1.08, v_crater_stub: 0.97, v_crater_lamp_a: 0.31, v_crater_lamp_c: 0.23, v_crater_lump: 0.53, v_crater_geode: 0.53, v_crater_bones: 0.57, v_crater_wheel: 0.55, v_crater_arms: 0.6, v_crater_crate: 0.86, v_crater_barrel: 0.38, v_crater_flasks: 0.43, v_crater_cairn: 0.5, v_crater_cart: 2.27, v_crater_twice: 1.34, v_crater_great: 2.5 },
  brittle: {
    v_crater_lump: ['ice', 14, 0.53, 0.74, { rich: [0.5, 1.5, 1.5] }],
    v_crater_geode: ['glass', 12, 0.53, 0.72, { rich: [1, 0.5, 5], goods: 'dust' }],
    v_crater_bones: ['bone', 16, 0.57, 0.49, { rich: [0.6, 1, 1.8], fill: ['rats'] }],
    v_crater_wheel: ['wood', 11, 0.55, 0.85, { goods: 'nails' }],
    v_crater_arms: ['wood', 12, 0.6, 1.5, { mix: 'iron', rich: [0.6, 4, 0.5], goods: 'nails' }],
    v_crater_crate: ['wood', 11, 0.86, 0.75, { top: true }],
    v_crater_barrel: ['wood', 12, 0.38, 0.9, { along: 'y', top: true, fill: ['rats'] }],
    v_crater_flasks: ['glass', 12, 0.43, 1.11, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
    v_crater_cairn: ['stone', 10, 0.5, 1.26, { goods: 'nails' }],
  },
};
