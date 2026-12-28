// The Serpent Sepulcher as a place: halls of jade cut into scales, a coil as thick as a man along every wall, and from door to door, down the middle, a tongue. Every door is round.
import { kit } from '../quickkit.js'; import { roadAt } from '../../world/gen.js';
const cl = (v) => Math.max(0, Math.min(1, v)), LAMP = 'v_throat_lamp_a', VENOM = { c: [.62, 1, .78], p: 22, r: 8.5, flick: .10, soft: .7 };
/** The tongue: it winds from door to door; .5 at its edge, 1 in the furrow. In the last hall it is a tail, and goes round once. */
const tongue = (rm, X, Z, n, D, R, A) => { const w = Math.sin(X * .42 + Z * .31) * .55, v = Math.cos(Z * .40 - X * .27) * .55; let k = cl(1 - (roadAt(A, X + w, Z + v) - .1) / 1.9); if (rm?.role === 'boss') k = Math.max(k, cl(1 - (Math.abs(Math.hypot(X - rm.cx, Z - rm.cz) - 7.4 - Math.sin(Math.atan2(X - rm.cx, Z - rm.cz) * 5) * .35) - .1) / 1.6)); return k; };
export const throat = kit({
  name: 'serpent_sepulcher', country: 'walled', floors: 'throat_a throat_b throat_c', across: [3.4, 3.2, 3.0], bright: 1.4, mote: '#c4ffdc',
  brick: 'throat_a', rail: 'coping', railBright: 1.2, inlay: tongue, earth: 'patches .4',
  walls: [['v_throat_wall_a', 2.6], ['v_throat_wall_b', 1.7, { glow: { c: [1, .36, .30], p: 26, r: 7.5 } }], ['v_throat_niche', 1.2, { glow: { c: [.55, 1, .70], p: 24, r: 7 } }], ['v_throat_wall_c', 1.1]], posts: 'v_throat_post_a:2 v_throat_post_b', stubs: 'v_throat_stub', beyond: 'v_throat_beyond',
  small: 'v_throat_egg:2.2 v_throat_canopic:2.2 v_throat_basket:1.4 v_throat_venom:1.2 v_throat_shed:1.6',
  lamps: { stand: [LAMP, 1.98, VENOM], wall: ['v_throat_lamp_b', 2.2, { ...VENOM, p: 14, r: 6.5 }], floor: ['v_throat_lamp_c', .5, { ...VENOM, p: 14, r: 6 }], as: VENOM },
  shine: { v_throat_great: [3.0, '#ffd890', 46, 0, 5.4], v_throat_press: [1.4, '#8fffc0', 14], v_throat_nest: [1.3, '#ffb090', 16], v_throat_skull: [1.2, '#8fffc0', 16] },
  wicks: { v_throat_great: [0, 0.14, [[-1.15,1.32,-1.45],[1.05,1.32,-1.55],[0.0,1.32,-2.0],[-1.9,1.32,0.9],[1.95,1.32,0.7]]], v_throat_lamp_a: [0, 0.14, [[0.0,1.84,0.02]]], v_throat_lamp_b: [0, 0.14, [[0.0,0.2,0.32]]], v_throat_lamp_c: [0, 0.14, [[0.0,0.26,0.0]]], v_throat_niche: [0, 0.14, [[-0.95,0.56,0.3],[0.95,0.56,0.3]]], v_throat_skull: [0, 0.14, [[0.0,0.34,0.45]]] },
  sizes: { v_throat_great: 3.3, v_throat_maw: 1.7, v_throat_press: 1.5, v_throat_nest: 1.5, v_throat_pit: 1.6, v_throat_hoard: 1.6, v_throat_skull: 1.7 },
  first: ['gate', { of: 'v_throat_maw' }],
  last: ['arena', { of: 'v_throat_great', ring: LAMP, many: 7, glow: '#c4ffdc', small: 'v_throat_egg v_throat_canopic v_throat_shed' }],
  rooms: {
    hoods: ['avenue', { of: 'v_throat_lamp_a', end: 'v_throat_maw', small: 'v_throat_canopic v_throat_venom', blood: 1 }],
    press: ['workshop', { end: 'v_throat_press', of: 'v_throat_basket v_throat_venom v_throat_canopic', light: LAMP, blood: 2 }],
    nest: ['nest', { end: 'v_throat_nest', of: 'v_throat_egg v_throat_shed', light: LAMP, floor: 'earth', blood: 1 }],
    pens: ['rows', { of: 'v_throat_pit', end: 'v_throat_maw', light: LAMP, small: 'v_throat_basket', blood: 1 }],
    hoard: ['corner', { end: 'v_throat_hoard', of: 'v_throat_canopic v_throat_shed', light: LAMP, blood: 1 }],
    mother: ['shrine', { end: 'v_throat_skull', of: 'v_throat_lamp_c', light: LAMP, small: 'v_throat_egg', blood: 2 }],
    doors: ['line', { of: 'v_throat_maw', light: LAMP, small: 'v_throat_shed v_throat_canopic', blood: 1 }],
  },
  packs: 'v_throat_priest 2-3; v_throat_coiled 3; v_throat_mason 3 + v_throat_priest 1; v_throat_widow 1 + v_throat_coiled 3; v_throat_idol 1 + v_throat_priest 2; v_throat_idol 2; v_throat_mason 4; v_throat_widow 1 + v_throat_priest 2 + v_throat_mason 1',
  more: {
    tops: [4.0, 5.2], stair: 'v_throat_stair', heights: { stairs: 'block', stone: 'throat_a', ledge: 'coping', climb: .9, most: 2, stage: .6 },
    // the tongue: thick at the edges, a furrow down the middle, wet all over; a swallow goes along it every few breaths
    ground: async () => ({ key: 'throat', uniforms: {}, head: 'float gTong = 0.;', mix: '',
      col: `{ float b = ar.b; gTong = smoothstep(.48, .53, b); float lip = smoothstep(.36, .47, b) * (1. - gTong), swal = sin((p.x + p.y) * .55 - uTime * 1.5); col *= 1. - .72 * lip; float buds = smoothstep(.50, .72, n1(p * 7.)) * .30, fur = smoothstep(.90, .995, b), side = smoothstep(.50, .62, b); vec3 t = mix(vec3(.125, .028, .028), vec3(.44, .150, .130), side * (.62 + .38 * n1(p * 2.2))) * (.86 + buds); t *= 1. - .62 * fur; t += vec3(.10, .03, .025) * smoothstep(.80, 1., swal) * side; col = mix(col, t, gTong * .92); gPud = max(gPud * (1. - gTong), gTong * (.34 + .40 * smoothstep(.45, .70, n1(p * 1.4 + 3.)))); gDamp = max(gDamp, gTong * .8); }`,
      ao: 'reflectedLight.indirectDiffuse += vec3(.030, .006, .006) * gTong * smoothstep(.70, 1., sin((vW.x + vW.z) * .55 - uTime * 1.5));' }),
  },
});
