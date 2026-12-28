// The twins of post.js: lit fog, bloom down and up, and the grade. Same names, same arithmetic; read post.js for what each line is for.
import * as T from 'three/webgpu';
import { wgslFn, uv, vec4, positionGeometry, screenCoordinate } from 'three/tsl';
import { LIB, upOf, node, tex, plain } from './lib.js';

const NL = 14;
/** What is stored in the depth picture at p (v counted upward, as everywhere in these passes). */
const D = (ms) => ms ? 'texture_depth_multisampled_2d' : 'texture_depth_2d', twice = (f) => { const made = []; return (ms) => (made[+ms] ||= f(ms)); };      // the depth of a picture with four samples is another kind of thing in WGSL than that of one with a single one; its first sample is read
const zAt = twice((ms) => wgslFn(`fn zAt(t: ${D(ms)}, p: vec2f) -> f32 { let s = vec2f(textureDimensions(t)); return textureLoad(t, clamp(vec2i(vec2f(p.x, 1. - p.y) * s), vec2i(0), vec2i(s) - 1), 0); }`));

/** S: with light and shade in it (shafts.js): how many steps, and whether the lamps have shadows. */
const fogOf = (ms, S) => wgslFn(`fn fog(u: vec2f, tDepth: ${D(ms)}, tNoise: texture_2d<f32>, tNoise_s: sampler, uInv: mat4x4f, uEye: vec3f, uHero: vec3f, uFogC: vec3f, uLow: vec3f, uL: array<vec4f, ${NL}>, uC: array<vec4f, ${NL}>, uF: vec4f, uTime: f32, uAir: f32, uN: i32, uPx: vec2f, tUp: texture_2d<f32>, tUp_s: sampler, uUp: vec4f${S ? `, fc: vec2f, uOwn: array<vec4f, ${NL}>, tMoon: texture_depth_2d, tMoon_s: sampler_comparison, uM: mat4x4f, uMC: vec4f${S.cast ? `, tCast: texture_depth_2d_array, tCast_s: sampler_comparison, uAt: array<vec4f, ${S.cast.n}>` : ''}` : ''}) -> vec4f {
  let z = zAt(tDepth, u - uPx); let h = uInv * vec4f(u * 2. - 1., z, 1.); let p = h.xyz / h.w; var d = p - uEye; let L = length(d); d /= L;
  let du = upOf(tUp, tUp_s, uUp, p.xz).x - uUp.w; let gy = p.y - du; let top = uF.x + du; let y0 = uEye.y; var tIn = 0.; if (d.y < 0.) { tIn = max(0., (top - y0) / d.y); } let thick = max(0., L - tIn);
  let n = textureSample(tNoise, tNoise_s, p.xz * .021 + vec2f(uTime * .006, uTime * .004)).r * .6 + textureSample(tNoise, tNoise_s, p.xz * .067 - vec2f(uTime * .011, 0.)).r * .4;
  var low = 1. - exp(-thick * uF.y * ss(.22, .85, n) * 2.4 * ss(uF.x, 0., gy)); let deep = 1. - exp(-max(0., -gy) * uF.z); var far = 1. - exp(-max(0., L - uF.w) * .018); if (z >= 1.) { far *= uAir; low *= uAir; }
  var ab = uLow; if (deep > .02 && d.y < -.02) { let v1 = (uEye + d * ((-5. - y0) / d.y)).xz; let v2 = (uEye + d * ((-14. - y0) / d.y)).xz; let w1 = textureSample(tNoise, tNoise_s, v1 * .013 + uTime * vec2f(.0022, .0013)).r; let w2 = textureSample(tNoise, tNoise_s, v2 * .017 - uTime * vec2f(.0016, .0024) + w1 * .12).r; let w3 = textureSample(tNoise, tNoise_s, v1 * .051 + w2 * .2).r; let m1 = ss(.40, .82, w1 * .72 + w3 * .28); let m2 = ss(.45, .85, w2); ab = uLow * (.05 + 1.05 * m1 * m1 + .55 * m2 * m2); }
  let a = 1. - (1. - low) * (1. - deep) * (1. - far); ${S ? 'var' : 'let'} c = mix(uFogC, ab, deep) * a; var s = vec3f(0.);${S ? MOONLIT(S) : ''}
  for (var i = 0; i < ${NL}; i++) { if (i >= uN) { break; } let o = uL[i].xyz - uEye; let b = dot(o, d); let c2 = dot(o, o) - b * b; let w = uL[i].w; let k = 1. / sqrt(c2 + w); let I = (atan((L - b) * k) + atan(b * k)) * k; let e = c2 / (uC[i].w * uC[i].w);${S?.cast ? LAMPLIT(S) : ''} s += uC[i].rgb * I${S?.cast ? ' * lit' : ''} * max(0., 1. - e) * max(0., 1. - e); }
  let nr = min(1., length(uEye - uHero) / 17.); s *= (.55 + .9 * n) * (1. - deep * .7) * nr * nr; s /= 1. + max(0., max(s.r, max(s.g, s.b)) - .05) * 3.2;
  return vec4f(c + s, 1. - a); }`, [...LIB, zAt(ms), upOf, ...(S?.cast ? [S.cast.seen] : [])]), FOG = twice((ms) => fogOf(ms));
/** Where in the square of four by four a pixel begins its steps. */
const DITHER = 'let dq = vec2i(fc) & vec2i(3); var dB = array<f32, 16>(0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.); let dj = (dB[dq.x + dq.y * 4] + .5) / 16.;';
/** The moon in the layer over the ground: the share of it, thicker below, that the moon sees. */
const MOONLIT = (S) => ` ${DITHER} { let hi = 3.4 + du; var t0 = 0.; if (d.y < 0.) { t0 = max(0., (hi - y0) / d.y); } let t1 = min(L, t0 + 14.); let k = ss(.045, .15, uF.y) * (1. - deep);
    if (k > 0. && t1 > t0 && z < 1.) { var v = 0.; var g = 0.; for (var j = 0; j < ${S.steps[1]}; j++) { let q = uEye + d * mix(t0, t1, (f32(j) + dj) / ${S.steps[1]}.); let y = q.y - du; let m = exp(-max(0., y) * .75); let h = uM * vec4f(q.x, y, q.z, 1.); let e = h.xyz / h.w; let inn = all(e.xy > vec2f(0.)) && all(e.xy < vec2f(1.)); var o = 1.; if (inn) { o = textureSampleCompareLevel(tMoon, tMoon_s, vec2f(e.x, 1. - e.y), e.z); } v += o * m; g += m; }
      v /= max(g, 1e-4); let body = 1. - exp(-(t1 - t0) * .22); let puff = .45 + 1.1 * n; c *= max(.12, 1. + k * body * (v - .88) * 1.35); c += uMC.rgb * k * body * puff * .030 * v * v * v * (1. - ss(.85, 1., v) * .80); } }`;      // what the moon sees only half of gives next to nothing: lit air before a shadow would lift it, and the dark is to stay dark
/** Of the way past a lamp, the share it sees: steps at equal angles from the lamp, which is what the glow is made of. */
const LAMPLIT = (S) => ` var lit = 1.; if (e < 1. && uOwn[i].x > .5) { let sl = i32(uOwn[i].x) - 1; let D = 1. / k; let g0 = atan(-b * k); let g1 = atan((L - b) * k); lit = 0.; for (var j = 0; j < ${S.steps[0]}; j++) { let t = b + D * tan(mix(g0, g1, (f32(j) + dj) / ${S.steps[0]}.)); lit += lampSeen(tCast, tCast_s, uAt[sl], sl * 5, d * t - o); } lit = mix(1., lit / ${S.steps[0]}., uOwn[i].y); }`;
const SOFT = twice((ms) => wgslFn(`fn soft(u: vec2f, t: texture_2d<f32>, t_s: sampler, tDepth: ${D(ms)}, uPx: vec2f, uNear: vec4f) -> vec4f {
  let n = uNear.z; let f = uNear.w; let z = n * f / (f - (f - n) * zAt(tDepth, u - uPx)); var c = vec4f(0.); var w = 0.;
  for (var y = 0; y < 4; y++) { for (var x = 0; x < 4; x++) { let p = u + (vec2f(f32(x), f32(y)) - 2.) * uNear.xy; let q = n * f / (f - (f - n) * zAt(tDepth, p - uPx)); let k = 1e-3 + exp(-abs(q - z) * 5. / (1. + z * .06)); c += rt(t, t_s, p) * k; w += k; } } return c / w; }`, [...LIB, zAt(ms)]));

const DOWN = wgslFn(`fn down(u: vec2f, t: texture_2d<f32>, t_s: sampler, px: vec2f, first: f32) -> vec4f {
  var O = array<vec3f, 13>(vec3f(-2., 2., .03125), vec3f(0., 2., .0625), vec3f(2., 2., .03125), vec3f(-2., 0., .0625), vec3f(0., 0., .125), vec3f(2., 0., .0625), vec3f(-2., -2., .03125), vec3f(0., -2., .0625), vec3f(2., -2., .03125), vec3f(-1., 1., .125), vec3f(1., 1., .125), vec3f(-1., -1., .125), vec3f(1., -1., .125));
  var o = vec3f(0.); for (var i = 0; i < 13; i++) { var c = rt(t, t_s, u + O[i].xy * px).rgb; if (!(c.r + c.g + c.b < 1e5)) { c = vec3f(0.); } c = max(vec3f(0.), c); if (first > 0.) { let m = max(c.r, max(c.g, c.b)); c *= ss(.55, 2.2, m); c /= 1. + max(0., m - 12.) * .08; } o += c * O[i].z; }
  return vec4f(o, 1.); }`, LIB);

const UP = wgslFn(`fn up(u: vec2f, t: texture_2d<f32>, t_s: sampler, t2: texture_2d<f32>, t2_s: sampler, px: vec2f, k: f32) -> vec4f {
  var c = rt(t, t_s, u).rgb * 4.; for (var i = -1; i < 2; i += 2) { let f = f32(i); c += rt(t, t_s, u + vec2f(f, 0.) * px).rgb * 2. + rt(t, t_s, u + vec2f(0., f) * px).rgb * 2. + rt(t, t_s, u + vec2f(f, 1.) * px).rgb + rt(t, t_s, u + vec2f(f, -1.) * px).rgb; }
  return vec4f(c / 16. * k + rt(t2, t2_s, u).rgb, 1.); }`, LIB);

const OUT = twice((ms) => { const far = wgslFn(`fn far(t: ${D(ms)}, p: vec2f, m: vec4f) -> f32 { return m.z * m.w / (m.w - (m.w - m.z) * zAt(t, p)); }`, [zAt(ms)]),
  mist = wgslFn(`fn mist(tFog: texture_2d<f32>, tFog_s: sampler, tDepth: ${D(ms)}, p: vec2f, uMist: vec4f, uPx: vec2f) -> vec4f {
  let b = (floor(p * uMist.xy - .5) + .5) / uMist.xy; let s = 1. / uMist.xy; var q = b; let z = far(tDepth, p, uMist); let d = abs(vec4f(far(tDepth, b - uPx, uMist), far(tDepth, b + vec2f(s.x, 0.) - uPx, uMist), far(tDepth, b + vec2f(0., s.y) - uPx, uMist), far(tDepth, b + s - uPx, uMist)) - z); let n = min(min(d.x, d.y), min(d.z, d.w)); if (max(max(d.x, d.y), max(d.z, d.w)) < .05 * z) { return rt(tFog, tFog_s, p); }
  if (n == d.y) { q.x += s.x; } else if (n == d.z) { q.y += s.y; } else if (n == d.w) { q += s; } return rt(tFog, tFog_s, q); }`, [...LIB, far]);
  return wgslFn(`fn grade(u: vec2f, fc: vec2f, tMain: texture_2d<f32>, tMain_s: sampler, tFog: texture_2d<f32>, tFog_s: sampler, tBloom: texture_2d<f32>, tBloom_s: sampler, tVeil: texture_2d<f32>, tVeil_s: sampler, tNoise: texture_2d<f32>, tNoise_s: sampler, tLine: texture_2d<f32>, tLine_s: sampler, tDepth: ${D(ms)},
    w0: vec4f, w1: vec4f, w2: vec4f, w3: vec4f, uTint: vec3f, uShade: vec3f, uHurt: vec3f, uAsp: f32, uTime: f32, uExp: f32, uBloom: f32, uSat: f32, uCon: f32, uAb: f32, uFade: f32, uDesat: f32, uGrain: f32, uVeil: f32, uHeat: vec2f, uLine: vec2f, uPx: vec2f, uMist: vec4f) -> vec4f {
  var p = u; let c = u - .5; let eg = ss2(vec2f(0.), vec2f(.06), u) * ss2(vec2f(1.), vec2f(.94), u); let edge = eg.x * eg.y; var W = array<vec4f, 4>(w0, w1, w2, w3);
  for (var i = 0; i < 4; i++) { let q = W[i]; if (q.w <= 0.) { continue; } var d = p - q.xy; d.x *= uAsp; let r = length(d); let k = (r - q.z) / .07; let w = exp(-k * k) * q.w; p -= normalize(d + 1e-5) * w * edge * .035 * vec2f(1. / uAsp, 1.); }
  if (uHeat.x > 0.) { p += (textureSampleLevel(tNoise, tNoise_s, vec2f(u.x * 2.4 * uAsp, u.y * 2.4 - uTime * .35), 0.).rg - .5) * .006 * uHeat.x; }
  let ab = uAb * dot(c, c); let m = vec3f(rt(tMain, tMain_s, p + c * ab).r, rt(tMain, tMain_s, p).g, rt(tMain, tMain_s, p - c * ab).b); let f = mist(tFog, tFog_s, tDepth, p, uMist, uPx); var h = max(vec3f(0.), m) * f.a + f.rgb + rt(tBloom, tBloom_s, p).rgb * uBloom;
  let vl = rt(tVeil, tVeil_s, p).rgb; let veil = max(vl.r, max(vl.g, vl.b)) * .7 + dot(vl, vec3f(.1)); h /= 1. + max(0., veil - .16) * uVeil;
  let vg = 1. - ss(.32, 1.05, length(c * vec2f(mix(1., uAsp, .35), 1.) * 1.35)) * .62; h *= vg * uExp; let mx = max(h.r, max(h.g, h.b)); if (mx > 1.5) { h *= (1.5 + (1. - exp((1.5 - mx) / 4.)) * 2.4) / mx; }
  var x = h; let A = mat3x3f(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777); let B = mat3x3f(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602); x = A * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); x = clamp(B * x, vec3f(0.), vec3f(1.));
  let l = dot(x, vec3f(.25, .6, .15)); x = mix(vec3f(l), x, uSat * (1. - uDesat)); x = mix(x * uShade, x * uTint, ss(.0, .6, l)); x = mix(vec3f(.18), x, uCon); x = mix(x, x * vec3f(1.05, .22, .18) + vec3f(.16, .004, .002), min(.85, ss(.10, .46, dot(c, c)) * uHurt.r * 2.));
  x = pow(clamp(x, vec3f(0.), vec3f(1.)), vec3f(1. / 2.2)); if (uLine.x > 0.) {
    let m4 = rt(tLine, tLine_s, p); let o = max(max(rt(tLine, tLine_s, p + vec2f(uLine.x, 0.)).rgb, rt(tLine, tLine_s, p - vec2f(uLine.x, 0.)).rgb), max(rt(tLine, tLine_s, p + vec2f(0., uLine.y)).rgb, rt(tLine, tLine_s, p - vec2f(0., uLine.y)).rgb));
    var k = max(o.r, max(o.g, o.b)); if (k > .01) { let q = uLine * 3.; k *= 1. - max(rt(tLine, tLine_s, p + vec2f(q.x, 0.)).a * rt(tLine, tLine_s, p - vec2f(q.x, 0.)).a, rt(tLine, tLine_s, p + vec2f(0., q.y)).a * rt(tLine, tLine_s, p - vec2f(0., q.y)).a); }
    x = mix(x, o / max(k, .001), min(1., k * 1.15) * (1. - m4.a)); }
  let g = fract(sin(dot(fc + fract(uTime) * 61., vec2f(12.9898, 78.233))) * 43758.5453) - .5; x += g * uGrain * (1. - l * .7); return vec4f(x * uFade, 1.); }`, [...LIB, mist]); });

const BUILD = {
  fog: (U, ms) => FOG(ms)({ u: uv(), tDepth: node(U.tDepth), ...tex('tNoise', U.tNoise), ...tex('tUp', U.tUp), uL: node(U.uL), uC: node(U.uC), ...plain(U, ['uN']) }),
  shafts: (U, S) => fogOf(S.ms, S)({ u: uv(), tDepth: node(U.tDepth), ...tex('tNoise', U.tNoise), ...tex('tUp', U.tUp), uL: node(U.uL), uC: node(U.uC), ...plain(U, ['uN']), fc: screenCoordinate.xy, uOwn: S.own, tMoon: S.moon, tMoon_s: S.moonS, uM: S.M, uMC: S.C, ...(S.cast ? { tCast: S.cast.map, tCast_s: S.cast.comp, uAt: S.cast.at } : {}) }),
  soft: (U, ms) => SOFT(ms)({ u: uv(), ...tex('t', U.t), tDepth: node(U.tDepth), ...plain(U) }),
  down: (U) => DOWN({ u: uv(), ...tex('t', U.t), ...plain(U) }),
  up: (U) => UP({ u: uv(), ...tex('t', U.t), ...tex('t2', U.t2), ...plain(U) }),
  out: (U, ms) => { const W = node(U.uW), P = plain(U); return OUT(ms)({ u: uv(), fc: screenCoordinate.xy, ...tex('tMain', U.tMain), ...tex('tFog', U.tFog), ...tex('tBloom', U.tBloom), ...tex('tVeil', U.tVeil), ...tex('tNoise', U.tNoise), ...tex('tLine', U.tLine), tDepth: node(U.tDepth), w0: W.element(0), w1: W.element(1), w2: W.element(2), w3: W.element(3), ...P }); },
};

/** The material of one pass of post.js. ms: the depth picture has four samples (GPU.samples). */
export function post(name, uniforms, ms = false) {
  const m = new T.NodeMaterial(); m.depthTest = m.depthWrite = false; m.vertexNode = vec4(positionGeometry.xy, 0, 1); m.fragmentNode = BUILD[name](uniforms, ms); m.uniforms = uniforms; m.name = 'post.' + name; return m;
}
