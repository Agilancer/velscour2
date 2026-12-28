// Measured while the models were built: tools/blend/quickplace.py writes it, nobody else. What the land wants otherwise it says in its kit.
export const things = {
  walls: 'v_sluice_wall_a v_sluice_wall_b',
  posts: 'v_sluice_post',
  stubs: 'v_sluice_stub',
  low: 'v_sluice_low',
  small: 'v_sluice_barrel v_sluice_crate v_sluice_wheel v_sluice_bucket v_sluice_chest v_sluice_fish v_sluice_bundle v_sluice_bottles',
  stair: 'v_sluice_stair',
  lamps: { stand: 'v_sluice_lamp_a', wall: 'v_sluice_lamp_b', floor: 'v_sluice_lamp_c' },
  shine: {
    v_sluice_lamp_a: [1.9, '#ffb85a', 0],
    v_sluice_lamp_b: [0.46, '#ffb85a', 0, 0, 0.1],
    v_sluice_lamp_c: [0.35, '#ff7a3a', 0],
    v_sluice_great: [1.82, 'CANDLE', 0, -1.9, 1.2],
  },
  sizes: { v_sluice_post: 0.83, v_sluice_stub: 0.83, v_sluice_lamp_a: 0.24, v_sluice_lamp_b: 0.29, v_sluice_lamp_c: 0.17, v_sluice_barrel: 0.38, v_sluice_crate: 0.51, v_sluice_wheel: 0.55, v_sluice_bucket: 0.51, v_sluice_chest: 0.5, v_sluice_fish: 0.37, v_sluice_bundle: 0.59, v_sluice_bottles: 0.43, v_sluice_crank: 1.22, v_sluice_great: 3.06 },
  brittle: {
    v_sluice_barrel: ['wood', 12, 0.38, 0.81, { along: 'y', top: true, fill: ['rats'] }],
    v_sluice_crate: ['wood', 11, 0.51, 0.79, { top: true }],
    v_sluice_wheel: ['wood', 11, 0.55, 0.85, { goods: 'nails' }],
    v_sluice_bucket: ['wood', 9, 0.51, 1.13, { along: 'y', spill: 'water' }],
    v_sluice_chest: ['wood', 12, 0.5, 0.5, { rich: [6, 2.5, 3] }],
    v_sluice_fish: ['straw', 11, 0.37, 0.83, { fill: ['rats'] }],
    v_sluice_bundle: ['straw', 11, 0.59, 0.47, { rich: [1.5, 1.2, 1] }],
    v_sluice_bottles: ['glass', 12, 0.43, 1.1, { spill: 'wine', mix: 'wood', rich: [0.6, 0.4, 0.8] }],
  },
};
