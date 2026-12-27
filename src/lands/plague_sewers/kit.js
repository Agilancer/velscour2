// The Plague Sewers as a place: naves of liver-red brick, a channel of bile down the middle of every one of them, a towpath on either side, and tallow. Where all channels meet stands the kettle they come from.
import { kit } from '../quickkit.js'; import { roadAt } from '../../world/gen.js';
const cl = (v) => Math.max(0, Math.min(1, v)), LAMPS = 'v_gully_lamp_a';
/** The channel: .5 at its edge, 1 in the middle, nothing on the towpath. It runs beside the way, not under it: a step and a half nearer to whoever looks. In the last room it goes once round the kettle as well: that is where they walk. */
const channel = (rm, X, Z, n, D, R, A) => { let k = cl(1 - (roadAt(A, X - 1.45, Z - 1.45) - .55) / 1.1); if (rm?.role === 'boss') k = Math.max(k, cl(1 - (Math.abs(Math.hypot(X - rm.cx, Z - rm.cz) - 7.8) - .45) / 1.1)); return k; };
export const gully = kit({
  name: 'plague_sewers', country: 'walled', floors: 'gully_a gully_b gully_c', across: [3.4, 3.6, 3.0], bright: 1.55, mote: '#e8a860',
  brick: 'gully_a', rail: 'coping', railBright: 1.15, inlay: channel, earth: 'patches .55',
  walls: [['v_gully_wall_a', 3], ['v_gully_wall_b', 1.3], ['v_gully_wall_c', 1], ['v_gully_niche', 1.2, { glow: { c: [1, .56, .20], p: 26, r: 7.5 } }]], posts: 'v_gully_post_a:2 v_gully_post_b', stubs: 'v_gully_stub', beyond: 'v_gully_beyond',
  small: 'v_gully_crate:1.4 v_gully_flasks:2 v_gully_bucket:2 v_gully_lime:1.2 v_gully_nest:2.4',
  lamps: { stand: [LAMPS, 2.15, 'CANDLE'], wall: ['v_gully_lamp_b', 2.2, 'CANDLE'], floor: ['v_gully_lamp_c', .6, 'CANDLE', { p: 15, r: 6 }], as: 'CANDLE' },
  shine: { v_gully_great: [3.4, '#b6ff4a', 7, 0, 4.6], v_gully_wax: [2.6, 'CANDLE', 15, 0, 1.6], v_gully_mould: [1.2, '#ffe07a', 9] },
  glow: { v_gully_great: ['warm', .60, .90, 5] },
  wicks: { v_gully_great: [0, 0.14, [[-2.31,0.64,-2.08],[2.46,0.76,1.76],[-2.4,0.62,2.06],[-0.25,0.6,3.27],[-3.33,0.55,-0.27],[-1.97,0.63,2.69],[-3.25,0.7,-0.5],[2.5,0.6,1.73],[-3.17,0.66,-0.18],[-0.84,0.65,3.21],[0.76,0.6,3.21],[-2.92,0.64,0.82],[2.12,0.76,-2.24],[-2.81,0.54,-1.24],[-1.86,0.65,2.48],[2.4,0.7,-2.16],[0.12,0.63,3.25],[2.88,0.69,1.23],[2.43,0.74,-2.3],[-3.13,0.62,0.25],[-2.85,0.69,-1.61],[-2.54,0.75,2.1],[-3.15,0.59,-1.03],[2.39,0.57,-2.02],[-2.9,0.63,-1.33],[-3.28,0.62,-0.39]]], v_gully_lamp_a: [0, 0.14, [[0.17,1.48,0.6],[-0.13,1.5,0.61],[-0.4,1.61,0.48],[-0.57,1.59,0.24],[-0.62,1.5,-0.06],[-0.52,1.57,-0.34],[-0.3,1.47,-0.54],[-0.02,1.47,-0.62],[0.27,1.56,-0.56],[0.5,1.63,-0.37],[0.61,1.5,-0.09],[0.59,1.6,0.2],[0.42,1.58,0.45],[-0.11,2.13,0.36],[-0.33,2.06,0.18],[-0.36,2.16,-0.11],[-0.18,2.05,-0.33],[0.11,2.02,-0.36],[0.33,2.05,-0.18],[0.36,2.15,0.11],[0.18,2.05,0.33]]], v_gully_lamp_b: [0, 0.14, [[0.0,0.5,0.1],[0.31,0.3,0.1],[0.0,0.28,0.41],[-0.31,0.31,0.1],[-0.0,0.27,-0.21]]], v_gully_lamp_c: [0, 0.14, [[-0.16,0.1,0.14],[0.08,0.27,0.13],[-0.06,0.35,0.02],[0.2,0.3,0.03],[-0.28,0.16,0.16],[0.09,0.31,0.12],[-0.05,0.14,0.04],[-0.13,0.25,0.19],[-0.25,0.23,0.29]]], v_gully_niche: [0, 0.14, [[-0.52,0.69,0.41],[0.21,0.79,0.16],[-0.08,0.79,0.17],[0.55,0.72,0.29],[0.1,0.83,0.33],[-0.05,0.66,0.18],[-0.32,0.8,0.41],[0.07,0.68,0.34],[-0.5,0.85,0.36],[0.04,0.7,0.38],[0.16,0.73,0.34],[0.18,0.79,0.2],[0.15,0.81,0.2],[0.58,0.82,0.37],[-0.37,0.72,0.43],[-0.1,0.83,0.38],[0.27,0.67,0.25]]], v_gully_wax: [0, 0.14, [[-0.57,1.39,-0.17],[0.95,1.01,-0.37],[0.29,1.06,0.91],[-0.26,0.52,1.28],[-0.7,0.93,-0.77],[-0.34,1.3,-0.47],[1.31,0.44,-0.5],[-0.3,1.41,0.55],[0.51,1.45,-0.44],[-0.86,0.85,0.75],[1.58,0.35,-0.03],[-1.0,0.89,-0.34],[-0.86,1.07,-0.31],[-1.0,0.78,0.57],[-0.39,1.02,-1.04],[-1.07,0.63,-0.42],[-0.34,0.79,-1.06],[0.59,1.47,0.29],[0.86,1.25,-0.23],[-0.44,1.51,-0.36],[0.66,1.41,0.08],[-0.23,1.39,0.65],[0.06,1.27,-0.76],[-0.01,0.79,-1.17],[0.13,1.33,-0.58],[-0.5,0.46,1.46],[0.8,1.14,0.41],[-0.58,1.25,0.34],[1.0,0.89,-0.49],[-0.25,0.46,-1.57],[-1.15,0.68,0.5],[-1.5,0.41,0.42],[1.19,0.68,-0.3],[-0.19,0.66,1.17],[0.8,1.23,-0.4],[-0.83,0.83,0.84],[0.0,2.18,0.66]]] },
  sizes: { v_gully_great: 3.3, v_gully_ward: 1.7, v_gully_beds: 1.3, v_gully_mould: 1.4, v_gully_wax: 1.7, v_gully_out: 1.9, v_gully_punt: 1.8 },
  first: ['gate', { of: 'v_gully_out', through: true }],
  last: ['arena', { of: 'v_gully_great', ring: LAMPS, many: 8, glow: '#c6ff5a', small: 'v_gully_flasks v_gully_bucket' }],
  rooms: {
    wards: ['cells', { of: 'v_gully_ward', light: LAMPS, small: 'v_gully_bucket v_gully_nest', blood: 2 }],
    pest: ['rows', { of: 'v_gully_beds', light: LAMPS, small: 'v_gully_bucket v_gully_flasks', blood: 1 }],
    mould: ['field', { of: 'v_gully_mould', light: 'v_gully_lamp_c', floor: 'earth', small: 'v_gully_flasks', blood: 1 }],
    wharf: ['corner', { end: 'v_gully_punt', of: 'v_gully_crate v_gully_lime', light: LAMPS, wet: .8 }],
    wax: ['shrine', { end: 'v_gully_wax', of: 'v_gully_lamp_c', light: LAMPS }],
    mouth: ['corner', { end: 'v_gully_out', of: 'v_gully_nest v_gully_bucket', light: LAMPS, wet: .9, blood: 1 }],
    queue: ['line', { of: 'v_gully_beds', end: 'v_gully_wax', light: LAMPS, blood: 2 }],
  },
  packs: 'v_gully_rat 3-5; v_gully_blister 1-2 + v_gully_rat 3; v_gully_king 1-2; v_gully_heretic 1 + v_gully_rat 4; v_gully_blanket 2; v_gully_blister 2-3; v_gully_heretic 1-2; v_gully_king 1 + v_gully_blister 1; v_gully_blanket 1 + v_gully_rat 4',
  more: {
    tops: [4.8, 7.6], stair: 'v_gully_stair', heights: { stairs: 'block', stone: 'gully_a', ledge: 'coping', climb: .9, most: 2, stage: .6 },
    // the bile: it lies a hand below the towpath between two kerbs, moves downhill as slowly as cold fat, and gives a little light of its own
    ground: async () => ({ key: 'gully', uniforms: {}, head: 'float gBile = 0., gKerb = 0.;', mix: '',
      col: `{ float b = ar.b; gBile = smoothstep(.50, .53, b); gKerb = smoothstep(.30, .315, b) * (1. - gBile); float seam = smoothstep(.02, .06, abs(fract((p.x + p.y) * .92) - .5)); vec3 stone = vec3(.150, .118, .082) * (.62 + .75 * n1(p * 1.7)) * (.45 + .55 * seam) * smoothstep(.300, .325, b) * (.5 + .5 * smoothstep(.505, .470, b)); col = mix(col, stone, gKerb);
        vec2 fl = p * .16 + vec2(uTime * .010, uTime * .006); float w1 = n1(fl + (n1(p * .23 - uTime * .008) - .5) * .7), w2 = n1(p * .46 - uTime * vec2(.016, .010) + w1 * .9), fine = n1(p * 2.1 + w2 * .8); vec3 bile = mix(vec3(.022, .036, .005), vec3(.125, .180, .014), smoothstep(.34, .70, w1 * .65 + w2 * .35)); float scum = smoothstep(.60, .53, b - (fine - .5) * .05) * .75 + smoothstep(.70, .76, w2) * smoothstep(.42, .62, fine) * .8; bile = mix(bile, vec3(.33, .35, .10), clamp(scum, 0., 1.) * .62); bile *= .22 + .78 * smoothstep(.505, .56, b); col = mix(col, bile, gBile); gPud = max(gPud * (1. - gKerb), gBile * .92); gDamp = max(gDamp, gBile); }`,
      ao: 'reflectedLight.indirectDiffuse += vec3(.030, .046, .004) * gBile * (.5 + .5 * n1(vW.xz * .4 + uTime * .02));' }),
  },
});
