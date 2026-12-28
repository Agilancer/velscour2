// The Alchemists' Cellars as a place: vaults of white tile, scrubbed every night, a course of cobalt at the height of the eyes, and down the middle of every one of them a drain with a light in it. All the water stands behind glass along the walls.
import { kit } from '../quickkit.js'; import { roadAt } from '../../world/gen.js';
const cl = (v) => Math.max(0, Math.min(1, v)), LAMP = 'v_retort_lamp_a', SPIRIT = { c: [.34, .56, 1], p: 24, r: 9, flick: .07, soft: .7 };
/** The drain: straight, two feet wide, in the middle of the way; .5 at its edge. Round the still it runs once in a ring: whatever is done there has to go somewhere. */
const drain = (rm, X, Z, n, D, R, A) => { let k = cl(1 - (roadAt(A, X, Z) - .05) / 1.1); if (rm?.role === 'boss') k = Math.max(k, cl(1 - (Math.abs(Math.hypot(X - rm.cx, Z - rm.cz) - 7.2) - .05) / 1.1)); return k; };
export const retort = kit({
  name: 'alchemist_cellars', country: 'walled', floors: 'retort_a retort_b retort_c', across: [3.4, 3.2, 2.4], bright: 1.42, mote: '#9fc0ff',
  brick: 'retort_a', rail: 'coping', railBright: 1.5, inlay: drain, earth: 'patches .4',
  walls: [['v_retort_wall_a', 2.4], ['v_retort_wall_b', 1.3, { glow: { c: [.30, .5, 1], p: 10, r: 4.5 } }], ['v_retort_tankwall', 1.7, { glow: { c: [.22, .42, 1], p: 30, r: 8.5 } }], ['v_retort_shelfwall', 1.3, { glow: { c: [.34, .54, 1], p: 13, r: 5 } }]], posts: 'v_retort_post_a:2 v_retort_post_b', stubs: 'v_retort_stub', beyond: 'v_retort_beyond',
  small: 'v_retort_blue:1.6 v_retort_brown:1.5 v_retort_clear:1.5 v_retort_crate:1.2 v_retort_rack:1.4 v_retort_mortar',
  lamps: { stand: [LAMP, 1.98, SPIRIT], wall: ['v_retort_lamp_b', 2.3, { ...SPIRIT, p: 15, r: 7 }], floor: ['v_retort_lamp_c', .4, { ...SPIRIT, p: 13, r: 5.5 }], as: SPIRIT },
  shine: { v_retort_great: [3.2, '#6fa2ff', 34, 0, 5.2], v_retort_tank: [1.7, '#4f86ff', 22], v_retort_lab: [1.4, '#7fb0ff', 14], v_retort_slab: [2.0, '#cfe0ff', 20] },
  wicks: { v_retort_great: [0, 0.14, [[-2.05,1.42,1.01],[-1.71,1.42,1.35],[-1.38,1.42,1.59],[-1.04,1.42,1.73],[-0.7,1.42,1.78],[-0.36,1.42,1.73],[-0.02,1.42,1.59],[0.31,1.42,1.35],[0.65,1.42,1.01]]], v_retort_lab: [0, 0.14, [[-0.95,1.11,-0.05]]], v_retort_lamp_c: [0, 0.14, [[0.0,0.19,0.1],[0.3,0.19,-0.12],[-0.28,0.19,-0.08]]] },
  sizes: { v_retort_great: 3.2, v_retort_lab: 1.5, v_retort_slab: 1.4, v_retort_tank: 1.1, v_retort_drawers: 1.6, v_retort_chute: 1.5, h_bench: .8 },
  first: ['gate', { of: 'v_retort_tank' }],
  last: ['arena', { of: 'v_retort_great', ring: LAMP, many: 7, glow: '#6fa2ff', small: 'v_retort_blue:3 v_retort_brown v_retort_clear' }],
  rooms: {
    benches: ['rows', { of: 'v_retort_lab', end: 'v_retort_drawers', light: LAMP, small: 'v_retort_rack v_retort_mortar', blood: 1 }],
    lecture: ['ring', { of: 'h_bench', end: 'v_retort_slab', light: LAMP, small: 'v_retort_clear v_retort_mortar', blood: 2 }],
    cold: ['cells', { of: 'v_retort_drawers', end: 'v_retort_slab', light: LAMP, small: 'v_retort_clear v_retort_blue', blood: 1 }],
    tanks: ['avenue', { of: 'v_retort_tank', end: 'v_retort_lab', light: LAMP, small: 'v_retort_blue v_retort_rack', blood: 1 }],
    waste: ['corner', { end: 'v_retort_chute', of: 'v_retort_crate v_retort_mortar', floor: 'earth', light: LAMP, blood: 2, wet: .6 }],
    stock: ['field', { of: 'v_retort_blue v_retort_brown v_retort_clear', gap: 1.5, light: LAMP, small: 'v_retort_rack', blood: 1 }],
    still: ['workshop', { end: 'v_retort_lab', of: 'v_retort_rack v_retort_crate v_retort_brown', light: LAMP, blood: 1 }],
  },
  packs: 'v_retort_distiller 2-3; v_retort_beggar 3-4; v_retort_walker 2 + v_retort_distiller 1; v_retort_carrier 1 + v_retort_beggar 3; v_retort_broker 1 + v_retort_distiller 2; v_retort_walker 3; v_retort_broker 2 + v_retort_carrier 1; v_retort_beggar 3 + v_retort_distiller 1',
  more: {
    tops: [3.9, 5.2], stair: 'v_retort_stair', heights: { stairs: 'block', stone: 'retort_a', ledge: 'coping', climb: .9, most: 2, stage: .6 },
    // the drain: a course of cobalt tile on either side, copper bars, and under them it runs, blue, and lights the bars from below
    ground: async () => ({ key: 'retort', uniforms: {}, head: 'float gRun = 0., gHole = 0.;', mix: '',
      col: `{ float b = ar.b; gRun = smoothstep(.49, .52, b); float rim = smoothstep(.17, .185, b) * (1. - gRun), seam = smoothstep(.03, .07, abs(fract((p.x + p.y) * 1.15) - .5)) * smoothstep(.02, .05, abs(b - .34)); vec3 blue = vec3(.018, .055, .30) * (.65 + .7 * n1(p * 2.3)) * (.35 + .65 * seam); col = mix(col, blue, rim * .94); float l = dot(col, vec3(.3, .5, .2)); gHole = gRun * (1. - smoothstep(.030, .085, l)); vec2 fl = p * .9 + vec2(uTime * .22, uTime * .17); float w = n1(fl + n1(p * 1.7 - uTime * .3)); col = mix(col, vec3(.006, .022, .16) + vec3(.05, .16, .62) * smoothstep(.45, .80, w), gHole); col = mix(col, col * vec3(1.25, .82, .58), gRun * (1. - gHole)); gPud = max(gPud * (1. - gRun), gHole * .8); }`,
      ao: 'reflectedLight.indirectDiffuse += vec3(.012, .050, .30) * gHole * (.55 + .75 * n1(vW.xz * 1.3 + uTime * .25)) + vec3(.004, .012, .05) * gRun;' }),
  },
});
