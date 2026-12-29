// What every twin is made with: the node behind a `{ value }` holder, and the few WGSL functions all of them call. See index.js for what differs from GLSL.
import * as T from 'three/webgpu';
import * as tsl from 'three/tsl';

const { uniform, uniformArray, texture, sampler, wgslFn } = tsl;
export const BLANK = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); BLANK.minFilter = BLANK.magFilter = T.LinearFilter; BLANK.needsUpdate = true;      // a stand-in for a filtered picture must have a sampler too, even while the land loads

/** The node behind one of the game's `{ value }` holders, made once; from then on the holder's value IS the node's. type: 'int' where the shader wants one.
 * A holder that already has a `node` keeps it: forms.js hands in holders whose node is a varying or the camera's place, to get more into the pixels than three vec4f. */
export function node(h, type) {
  if (h.node) return h.node; const v = h.value, list = Array.isArray(v), n = h.node = list ? uniformArray(v) : v === null || v?.isTexture ? texture(v || BLANK) : type ? uniform(v, type) : uniform(v);
  if (!list) Object.defineProperty(h, 'value', { get: () => n.value, set: (x) => { n.value = x ?? (n.isTextureNode ? BLANK : x); } }); return n;
}
/** A texture and its sampler, as two arguments of a WGSL function: ...tex('t', U.t) gives { t, t_s }. */
export const tex = (name, h) => { const n = node(h); return { [name]: n, [name + '_s']: sampler(n) }; };
/** Every holder of U that is not a texture, by its own name. */
export const plain = (U, ints = []) => { const o = {}; for (const k in U) { const v = U[k].value; if (v !== null && !v?.isTexture && !Array.isArray(v)) o[k] = node(U[k], ints.includes(k) ? 'int' : undefined); } return o; };

/** What every twin may call. */
/** The height of the ground (render/lift.js): upOf(tUp, tUp_s, uUp, p) is its `upOf(p)`. */
export const upOf = wgslFn('fn upOf(tUp: texture_2d<f32>, tUp_s: sampler, uUp: vec4f, p: vec2f) -> vec4f { if (uUp.z < .5) { return vec4f(0.); } let q = p * uUp.xy; if (q.x < -.5 || q.y < -.5 || q.x > 1.5 || q.y > 1.5) { return vec4f(0.); } return textureSampleLevel(tUp, tUp_s, q, 0.); }');

export const LIB_SOURCE = [
  'fn ss(a: f32, b: f32, x: f32) -> f32 { let t = clamp((x - a) / (b - a), 0., 1.); return t * t * (3. - 2. * t); }',
  'fn ss2(a: vec2f, b: vec2f, x: vec2f) -> vec2f { let t = clamp((x - a) / (b - a), vec2f(0.), vec2f(1.)); return t * t * (3. - 2. * t); }',
  'fn rt(t: texture_2d<f32>, s: sampler, p: vec2f) -> vec4f { return textureSampleLevel(t, s, vec2f(p.x, 1. - p.y), 0.); }',
];
export const LIB = LIB_SOURCE.map((source) => wgslFn(source));
