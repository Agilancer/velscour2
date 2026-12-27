// A flame on every candle. The wicks are found on the model itself: the highest points with nothing higher close by.
import * as THREE from 'three';
import { WORLD } from '../render/surface.js';
import { premul, quadGeo, send } from '../render/fx.js';
export const CANDLES = { t_candelabra: [9, .13], t_chandelier: [10, .13], t_skull_candles: [9, .13], t_candle_floor: [9, .13], t_wall_skulls: [8, .12], t_altar: [6, .13], v_pitlamp: [9, .12], p_candle: [9, .14], p_cake: [9, .12], v_altar_hand: [1, .15], v_altar_tapers: [12, .15], v_altar_prickets: [9, .13], v_altar_waxpost: [9, .13] };   // how many at most, how tall a flame

/** The tips of a model's candles: [[x, y, z] ...]. */
export function wicks(geo, box, most) {
  const P = geo.attributes.position, lo = box[0][1] + (box[1][1] - box[0][1]) * .16, V = []; for (let i = 0; i < P.count; i++) if (P.getY(i) > lo) V.push([P.getX(i), P.getY(i), P.getZ(i)]); V.sort((a, b) => b[1] - a[1]); const wide = Math.max(box[1][0] - box[0][0], box[1][2] - box[0][2]), R = Math.max(.055, wide * .045), cell = new Map(), key = (x, z) => Math.floor(x / R) + ',' + Math.floor(z / R), out = [];
  for (const v of V) { let top = true; const a = Math.floor(v[0] / R), b = Math.floor(v[2] / R); for (let i = -1; i < 2 && top; i++) for (let j = -1; j < 2 && top; j++) for (const w of cell.get((a + i) + ',' + (b + j)) || []) if ((w[0] - v[0]) ** 2 + (w[2] - v[2]) ** 2 < R * R) { top = false; break; } const k = key(v[0], v[2]); (cell.get(k) || cell.set(k, []).get(k)).push(v); if (top) { const s = V.filter((w) => w[1] > v[1] - R * .9 && (w[0] - v[0]) ** 2 + (w[2] - v[2]) ** 2 < R * R * .5).length; if (s > 2 && s < 260) out.push(v); } if (out.length >= most) break; }
  return out;
}
export class Wicks {
  constructor(scene, cap = 420) {
    this.cap = cap; this.q = quadGeo({ a: 4, b: 2 }, cap); this.n = 0;
    this.mesh = new THREE.Mesh(this.q.g, new THREE.ShaderMaterial({ uniforms: { tNoise: WORLD.tNoise, uTime: WORLD.uTime }, ...premul,
      vertexShader: 'attribute vec4 a; attribute vec2 b; varying vec2 u; varying float S, K; uniform float uTime; void main(){ vec2 p = position.xy; u = p; S = b.x; K = b.y; vec3 r = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0])), up = normalize(mix(vec3(0., 1., 0.), vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]), .55)); float h = a.w; vec3 w = a.xyz + r * p.x * h * .95 + up * (p.y + .50) * h * .80; if (K > .5) { float q = max(0., (p.y + .5) / 1.5); w += vec3(cos(K - 1.), -.12, sin(K - 1.)) * h * .62 * q * q; } w -= normalize(a.xyz - cameraPosition) * .06; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }',
      fragmentShader: `precision highp float; uniform sampler2D tNoise; uniform float uTime; varying vec2 u; varying float S, K;
        /* a tongue of fire: torn, thinner towards its end, white only where it is rooted, then orange, then dark red, then nothing */
        void blaze(){ float t = clamp(((u.y + 1.) * .5 - .17) / .80, 0., 1.), s = S * 3.71, a = texture2D(tNoise, vec2(u.x * .16 + s, t * .22 - uTime * .30)).r - .5, b = texture2D(tNoise, vec2(u.x * .42 - s, t * .55 - uTime * .62)).r - .5, c = texture2D(tNoise, vec2(u.x * .9 + s * 1.7, t * 1.1 - uTime * .95)).r - .5;
          float x = u.x + (a * 1.5 + b * .6) * t * 1.15, w = .46 * pow(1. - t, .72) * smoothstep(-.10, .16, t), d = 1. - abs(x) / max(w, .001) + (b * 1.5 + c * 1.1) * (.35 + t * 1.5) - t * .30; d *= smoothstep(1., .82, abs(u.x)) * smoothstep(1., .90, t); float f = smoothstep(.02, .22, d), hot = clamp(d * .95 + .42 - t * 1.05 + a * .5, 0., 1.);
          vec3 k = mix(vec3(.16, .012, .003), vec3(1.05, .17, .016), smoothstep(.02, .38, hot)); k = mix(k, vec3(2.3, .74, .10), smoothstep(.36, .72, hot)); k = mix(k, vec3(3.1, 2.0, .85), smoothstep(.72, 1., hot) * smoothstep(.34, .06, t)); f *= smoothstep(.0, .07, t); gl_FragColor = vec4(k * f, f * .62); }
        void main(){ if (K > .5) { blaze(); return; } float y = (u.y + 1.) * .5, n = texture2D(tNoise, vec2(S, uTime * .55 + S)).r - .5, m = texture2D(tNoise, vec2(S * 3. + y * .10, uTime * .9)).r - .5; float x = u.x + (n * .55 + m * .5) * y * y * 1.1, t = clamp((y - .16) / (.72 + n * .28), 0., 1.), w = .24 * sqrt(max(0., t * 1.6)) * pow(1. - t, .62) * 1.7; float f = smoothstep(w, w * .35, abs(x)) * step(.001, t) * step(t, .999), core = smoothstep(w * .75, 0., abs(x)) * f;
          vec3 c = mix(vec3(1.9, .62, .10), vec3(2.6, 1.75, .75), core) * f * (.75 + .5 * smoothstep(.1, .5, t)); c = mix(c, vec3(.12, .20, .75) * f, smoothstep(.22, .04, t) * .7); float g = exp(-dot(vec2(x, y - .45) * vec2(1.5, 1.7), vec2(x, y - .45) * vec2(1.5, 1.7)) * 5.) * smoothstep(1., .72, max(abs(u.x), abs(u.y))); c += vec3(.55, .22, .06) * g * (.55 + n * .5); gl_FragColor = vec4(c, f * .35); }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 8; scene.add(this.mesh);
  }
  begin() { this.n = 0; } end() { send(this.q, this.n); this.mesh.visible = this.n > 0; }
  /** One flame; M is the prop's matrix (16 numbers), p the wick on the model, h the height of the flame; wind: it is no candle but something burning, and the wind takes it that way (radians, 0 to 6.28). */
  put(M, p, h, seed, wind, up = 0) { if (this.n >= this.cap) return; const A = this.q.buf.array, o = this.n++ * this.q.n; A[o] = M[0] * p[0] + M[4] * p[1] + M[8] * p[2] + M[12]; A[o + 1] = M[1] * p[0] + M[5] * p[1] + M[9] * p[2] + M[13] + up; A[o + 2] = M[2] * p[0] + M[6] * p[1] + M[10] * p[2] + M[14]; A[o + 3] = h * Math.hypot(M[4], M[5], M[6]); A[o + 4] = seed; A[o + 5] = wind === undefined ? 0 : 1 + wind; }
}
