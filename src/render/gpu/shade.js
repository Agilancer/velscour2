// The twin of a `THREE.ShaderMaterial`: the same uniforms, the same arithmetic, in WGSL. Whoever makes a ShaderMaterial writes, beside it:
//   GPU.on ? GPU.shade({ name, uniforms, attrs: { a: 'vec4', uv: 'vec2' }, head, vert, frag, thin, ...what the material is (transparent, blending, side ...) }) : new THREE.ShaderMaterial(...)
// vert and frag are the BODIES of the two programs; what stands before them is written here from `uniforms` and `attrs`.
//   vert  reads   position, every name in attrs, projectionMatrix, viewMatrix, modelMatrix, modelViewMatrix, cameraPosition, every uniform by its name
//         writes  gl_Position, and what the pixels are to get into v1, v2, v3 (a vec4f each: there are no varyings by name)
//   frag  reads   v1, v2, v3, fc (gl_FragCoord.xy, counted from below as in GLSL), cw (1. / gl_FragCoord.w), front, cameraPosition, every uniform
//         writes  gl_FragColor
//   A texture t comes with its sampler t_s; an array uniform needs its type said: arrays: { uW: 'array<vec4f, 4>' }.
//   Short forms: T(t, uv), TL(t, uv, lod), N(p) the noise (uniform tNoise), UPAT(p) the height of the ground (uniforms ...UP), ss(a, b, x) smoothstep, lamp(...) below.
//   thin: k   what fx.js's thin(mat, k) does (uniform uSeen is added here).
//   head      functions of one's own, in WGSL.
// Each body stands in braces of its own, so a name in it may be the name of a uniform (`let t = ...` beside a picture called t).
// What to mind when turning GLSL into WGSL: `let` for what never changes and `var` for what does; no `a ? b : c` (use select(c, b, a) or an if); `v.xy += q` is
// not allowed (write v = vec4f(v.xy + q, v.zw)); mod(a, b) is a % b only for positive numbers; every if and for wants braces; float(i) is f32(i);
// mat3(m) is mat3x3f(m[0].xyz, m[1].xyz, m[2].xyz); texelFetch is textureLoad; dFdy has the other sign; smoothstep with its edges the wrong way round is `ss`.
// A picture that was rendered (not loaded) has its first row at the top: read it with rt(t, t_s, uv).
import * as T from 'three/webgpu';
import { wgslFn, code, attribute, varying, vec2, uniform, cameraProjectionMatrix, cameraViewMatrix, cameraPosition, modelWorldMatrix, modelViewMatrix, frontFacing, screenCoordinate, screenSize } from 'three/tsl';
import { LIB, upOf, node } from './lib.js';
import { WORLD } from '../surface.js';
import { LAMPS, ROW } from './cluster.js';

const n1 = wgslFn('fn n1(t: texture_2d<f32>, s: sampler, p: vec2f) -> f32 { return textureSample(t, s, p).r; }');
const n1v = wgslFn('fn n1v(t: texture_2d<f32>, s: sampler, p: vec2f) -> f32 { return textureSampleLevel(t, s, p, 0.).r; }');      // before the pixels there is no telling how small the picture is drawn
/** The lamps of the light grid at a point of the world, for what is lit by the point and not by the pixel: lamp(tGrid, tLights, uGrid, w). The twin of LIT in fx.js. */
export const lamp = wgslFn(`fn lamp(tGrid: texture_2d<f32>, tLights: texture_2d<f32>, uGrid: vec4f, w: vec3f) -> vec3f { var s = vec3f(0.); let c = (w.xz - uGrid.xy) / uGrid.w; if (c.x < 0. || c.y < 0. || c.x >= uGrid.z || c.y >= uGrid.z) { return s; } var q = floor(textureLoad(tGrid, vec2i(c), 0) * 255. + .5);
  for (var j = 0; j < 4; j++) { let i = i32(q[j]); if (i == 0) { break; } let a = textureLoad(tLights, vec2i(i - 1, 0), 0); let b = textureLoad(tLights, vec2i(i - 1, 1), 0); let d = a.xyz - w; let r2 = dot(d, d); let k = max(0., 1. - r2 * a.w * a.w); s += b.rgb * k * k / (1. + r2 * b.w); } return s * .16; }`);
/** The same where the card has sorted the lamps (cluster.js): all of this cell. tGrid and tLights are lists then, no pictures. */
const lampOf = () => wgslFn(`fn lampOf(tGrid: ptr<storage, array<u32>, read>, tLights: ptr<storage, array<vec4f>, read>, uGrid: vec4f, w: vec3f) -> vec3f { var s = vec3f(0.); let c = (w.xz - uGrid.xy) / uGrid.w; if (c.x < 0. || c.y < 0. || c.x >= uGrid.z || c.y >= uGrid.z) { return s; } let o = (u32(c.y) * u32(uGrid.z) + u32(c.x)) * ${LAMPS.cap + 1}u; let n = tGrid[o];
  for (var j = 1u; j <= n; j++) { let i = tGrid[o + j] * ${ROW}u; let a = tLights[i]; let b = tLights[i + 1u]; let d = a.xyz - w; let r2 = dot(d, d); let k = max(0., 1. - r2 * a.w * a.w); s += b.rgb * k * k / (1. + r2 * b.w); } return s * .16; }`);
let lampAll;
/** For whoever writes a WGSL function that asks for the lamps by hand (swarm.js): the functions it includes, the types of its arguments tGrid and tLights, and what to give for them. Its text goes through `ask`. */
export const lampKit = () => (LAMPS.on ? { inc: [lampAll ||= lampOf()], types: ['ptr<storage, array<u32>, read>', 'ptr<storage, array<vec4f>, read>'], tGrid: LAMPS.cells, tLights: LAMPS.lamps, ask: (s) => s.replace(/\blamp\(tGrid,/g, 'lampOf(tGrid,') } : { inc: [lamp], types: ['texture_2d<f32>', 'texture_2d<f32>'], tGrid: node(WORLD.tGrid), tLights: node(WORLD.tLights), ask: (s) => s });
const seen = wgslFn('fn seen(fc: vec2f, cw: f32, uSeen: vec4f, k: f32) -> f32 { let d = (fc - uSeen.xy) / uSeen.z; return 1. - k * ss(1.3, .5, length(d * vec2f(1.12, .86))) * ss(.2, 1., uSeen.w - cw); }', LIB);
const INC = [...LIB, upOf, lamp, seen];
const short = (s, vertex) => (LAMPS.on ? s.replace(/\blamp\(tGrid,/g, 'lampOf(tGrid,') : s).replace(/\bN\(/g, (vertex ? 'n1v' : 'n1') + '(tNoise, tNoise_s, ').replace(/\bT\((\w+),/g, vertex ? 'textureSampleLevel($1, $1_s,' : 'textureSample($1, $1_s,').replace(/\bTL\((\w+),/g, 'textureSampleLevel($1, $1_s,').replace(/\bUPAT\(/g, 'upAt(tUp, tUp_s, uUp, ');
const upAt = wgslFn('fn upAt(tUp: texture_2d<f32>, tUp_s: sampler, uUp: vec4f, p: vec2f) -> f32 { return upOf(tUp, tUp_s, uUp, p).x; }', [upOf]);
const TYPE = (v) => typeof v === 'number' ? 'f32' : v.isVector2 ? 'vec2f' : v.isVector3 || v.isColor ? 'vec3f' : v.isVector4 ? 'vec4f' : v.isMatrix4 ? 'mat4x4f' : v.isMatrix3 ? 'mat3x3f' : null;
const WG = { float: 'f32', vec2: 'vec2f', vec3: 'vec3f', vec4: 'vec4f' };
const IS = ['name', 'uniforms', 'attrs', 'arrays', 'ints', 'head', 'vert', 'frag', 'thin'];

export function shade(spec) {
  const U = { ...spec.uniforms }; if (spec.thin) U.uSeen = WORLD.uSeen; let params = ''; const args = {}, all = short(spec.vert, true) + short(spec.frag) + short(spec.head || ''), sampled = (n) => new RegExp('\\b' + n + '_s\\b').test(all);      // a picture that is only looked up point by point (textureLoad) has no sampler, and may not be given one
  for (const n in U) { const h = U[n], v = h.value; if (LAMPS.on && (n === 'tGrid' || n === 'tLights')) { args[n] = n === 'tGrid' ? LAMPS.cells : LAMPS.lamps; params += `, ${n}: ptr<storage, array<${n === 'tGrid' ? 'u32' : 'vec4f'}>, read>`; } else if (spec.arrays?.[n]) { args[n] = node(h); params += `, ${n}: ${spec.arrays[n]}`; } else if (v === null || v?.isTexture) { const t = node(h); args[n] = t; params += `, ${n}: ${v?.isDepthTexture ? 'texture_depth_2d' : 'texture_2d<f32>'}`; if (sampled(n)) { args[n + '_s'] = t.convert('sampler'); params += `, ${n}_s: sampler`; } } else { const ty = spec.ints?.includes(n) ? 'i32' : TYPE(v); if (!ty) continue; args[n] = node(h, ty === 'i32' ? 'int' : undefined); params += `, ${n}: ${ty}`; } }
  const A = { position: 'vec3', ...spec.attrs }, inc = [...INC, ...(LAMPS.on ? [lampAll ||= lampOf()] : []), n1, n1v, upAt, ...(spec.head ? [code(short(spec.head))] : [])]; let ap = ''; const aa = {}; for (const n in A) { ap += `${n}: ${WG[A[n]]}, `; aa[n] = attribute(n, A[n]); }
  const vert = wgslFn(`fn vert_${spec.name}(${ap}projectionMatrix: mat4x4f, viewMatrix: mat4x4f, modelMatrix: mat4x4f, modelViewMatrix: mat4x4f, cameraPosition: vec3f${params}) -> mat4x4f { var gl_Position = vec4f(0.); var v1 = vec4f(0.); var v2 = vec4f(0.); var v3 = vec4f(0.);\n{ ${short(spec.vert, true)} }\n  return mat4x4f(gl_Position, v1, v2, v3); }`, inc);
  const frag = wgslFn(`fn frag_${spec.name}(v1: vec4f, v2: vec4f, v3: vec4f, fc: vec2f, cw: f32, front: bool, cameraPosition: vec3f${params}) -> vec4f { var gl_FragColor = vec4f(0.);\n{ ${short(spec.frag)} }\n${spec.thin ? `  gl_FragColor *= seen(fc, cw, uSeen, ${spec.thin.toFixed(2)});` : ''}\n  return gl_FragColor; }`, inc);
  const V = vert({ ...aa, projectionMatrix: cameraProjectionMatrix, viewMatrix: cameraViewMatrix, modelMatrix: modelWorldMatrix, modelViewMatrix, cameraPosition, ...args }).toVar('shadeV');
  const m = new T.NodeMaterial(); m.name = spec.name; m.uniforms = U; for (const k in spec) if (!IS.includes(k)) m[k] = spec[k];
  m.vertexNode = V.element(0); m.fragmentNode = frag({ v1: varying(V.element(1), 'v1'), v2: varying(V.element(2), 'v2'), v3: varying(V.element(3), 'v3'), cw: varying(V.element(0).w, 'cw'), fc: vec2(screenCoordinate.x, screenSize.y.sub(screenCoordinate.y)), front: frontFacing, cameraPosition, ...args });
  return m;
}
