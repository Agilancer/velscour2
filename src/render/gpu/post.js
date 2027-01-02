// The twins of post.js: lit fog, bloom down and up, and the grade. Same names, same arithmetic; read post.js for what each line is for.
import { down, up } from './bloom.js';
import * as T from 'three/webgpu';
import { wgslFn, uv, vec4, positionGeometry, screenCoordinate } from 'three/tsl';
import { LIB, upOf, node, tex, plain } from './lib.js';
import { GRADE } from '../post.js';

const NL = 14;
/** What is stored in the depth picture at p (v counted upward, as everywhere in these passes). */
const D = (ms) => ms ? 'texture_depth_multisampled_2d' : 'texture_depth_2d', twice = (f) => { const made = []; return (ms) => (made[+ms] ||= f(ms)); };      // the depth of a picture with four samples is another kind of thing in WGSL than that of one with a single one; its first sample is read
const zAt = twice((ms) => wgslFn(`fn zAt(t: ${D(ms)}, p: vec2f) -> f32 { let s = vec2f(textureDimensions(t)); return textureLoad(t, clamp(vec2i(vec2f(p.x, 1. - p.y) * s), vec2i(0), vec2i(s) - 1), 0); }`));

/** S: with light and shade in it (shafts.js): how many steps, and whether the lamps have shadows. */
const fogOf = (ms, S) => wgslFn(`fn fog(u: vec2f, tDepth: ${D(ms)}, tNoise: texture_2d<f32>, tNoise_s: sampler, uInv: mat4x4f, uEye: vec3f, uHero: vec3f, uFogC: vec3f, uLow: vec3f, uL: array<vec4f, ${NL}>, uC: array<vec4f, ${NL}>, uF: vec4f, uTime: f32, uAir: f32, uN: i32, uPx: vec2f, tUp: texture_2d<f32>, tUp_s: sampler, uUp: vec4f${S ? `, fc: vec2f, uOwn: array<vec4f, ${NL}>, tMoon: texture_depth_2d, tMoon_s: sampler_comparison, uM: mat4x4f, uMC: vec4f${S.cast ? `, tCast: texture_depth_2d_array, tCast_s: sampler_comparison, uAt: array<vec4f, ${S.cast.n}>` : ''}` : ''}) -> vec4f {
  let z = zAt(tDepth, u - uPx); let h = uInv * vec4f(u * 2. - 1., z, 1.); let p = h.xyz / h.w; var d = p - uEye; let L = length(d); d /= L;
  let du = upOf(tUp, tUp_s, uUp, p.xz).x - uUp.w; let gy = p.y - du; let top = uF.x + du; let y0 = uEye.y; var tIn = 0.; if (d.y < 0.) { tIn = max(0., (top - y0) / d.y); } let thick = max(0., L - tIn);
  let n = textureSample(tNoise, tNoise_s, p.xz * .021 + vec2f(uTime * .006, uTime * .004)).r * .6 + textureSample(tNoise, tNoise_s, p.xz * .067 - vec2f(uTime * .011, 0.)).r * .4;
  var low = 1. - exp(-thick * uF.y * ss(.22, .85, n) * 2.4 * ss(max(uF.x, .0001), 0., gy)); let deep = 1. - exp(-max(0., -gy) * uF.z); var far = 1. - exp(-max(0., L - uF.w) * .018); if (z >= 1.) { far *= uAir; low *= uAir; }
  var ab = uLow; if (deep > .02 && d.y < -.02) { let v1 = (uEye + d * ((-5. - y0) / d.y)).xz; let v2 = (uEye + d * ((-14. - y0) / d.y)).xz; let w1 = textureSample(tNoise, tNoise_s, v1 * .013 + uTime * vec2f(.0022, .0013)).r; let w2 = textureSample(tNoise, tNoise_s, v2 * .017 - uTime * vec2f(.0016, .0024) + w1 * .12).r; let w3 = textureSample(tNoise, tNoise_s, v1 * .051 + w2 * .2).r; let m1 = ss(.40, .82, w1 * .72 + w3 * .28); let m2 = ss(.45, .85, w2); ab = uLow * (.05 + 1.05 * m1 * m1 + .55 * m2 * m2); }
  let a = 1. - (1. - low) * (1. - deep) * (1. - far); ${S ? 'var' : 'let'} c = mix(uFogC, ab, deep) * a; var s = vec3f(0.);${S ? MOONLIT(S) : ''}
  for (var i = 0; i < ${NL}; i++) { if (i >= uN) { break; } let o = uL[i].xyz - uEye; let b = dot(o, d); let c2 = dot(o, o) - b * b; let w = uL[i].w; let e = c2 / (uC[i].w * uC[i].w); if (e >= 1.) { continue; } let k = inverseSqrt(max(0., c2) + w); let I = (atan((L - b) * k) + atan(b * k)) * k;${S?.cast ? LAMPLIT(S) : ''} s += uC[i].rgb * I${S?.cast ? ' * lit' : ''} * max(0., 1. - e) * max(0., 1. - e); }
  let nr = min(1., length(uEye - uHero) / 17.); s *= (.55 + .9 * n) * (1. - deep * .7) * nr * nr; s /= 1. + max(0., max(s.r, max(s.g, s.b)) - .05) * 3.2;
  return vec4f(c + s, 1. - a); }`, [...LIB, zAt(ms), upOf, ...(S?.cast ? [S.cast.seen] : [])]), FOG = twice((ms) => fogOf(ms));
/** Where in the square of four by four a pixel begins its steps. */
const DITHER = 'let dq = vec2i(fc) & vec2i(3); var dB = array<f32, 16>(0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.); let dj = (dB[dq.x + dq.y * 4] + .5) / 16.;';
/** The moon in the layer over the ground: the share of it, thicker below, that the moon sees. */
const MOONLIT = (S) => ` ${DITHER} { let hi = 3.4 + du; var t0 = 0.; if (d.y < 0.) { t0 = max(0., (hi - y0) / d.y); } let t1 = min(L, t0 + 14.); let k = ss(.045, .15, uF.y) * (1. - deep);
    if (k > 0. && t1 > t0 && z < 1.) { var v = 0.; var g = 0.; for (var j = 0; j < ${S.steps[1]}; j++) { let q = uEye + d * mix(t0, t1, (f32(j) + dj) / ${S.steps[1]}.); let y = q.y - du; let m = exp(-max(0., y) * .75); let h = uM * vec4f(q.x, y, q.z, 1.); let e = h.xyz / h.w; let inn = all(e.xy > vec2f(0.)) && all(e.xy < vec2f(1.)); var o = 1.; if (inn) { o = textureSampleCompareLevel(tMoon, tMoon_s, vec2f(e.x, 1. - e.y), e.z); } v += o * m; g += m; }
      v /= max(g, 1e-4); let body = 1. - exp(-(t1 - t0) * .22); let puff = .45 + 1.1 * n; c *= max(.12, 1. + k * body * (v - .88) * 1.35); c += uMC.rgb * k * body * puff * .030 * v * v * v * (1. - ss(.85, 1., v) * .80); } }`;      // what the moon sees only half of gives next to nothing: lit air before a shadow would lift it, and the dark is to stay dark
/** Of the way past a lamp, the share it sees: steps at equal angles from the lamp, which is what the glow is made of. */
const LAMPLIT = (S) => ` var lit = 1.; if (uOwn[i].x > .5) { let sl = i32(uOwn[i].x) - 1; let D = 1. / k; let g0 = atan(-b * k); let g1 = atan((L - b) * k); lit = 0.; for (var j = 0; j < ${S.steps[0]}; j++) { let t = b + D * tan(mix(g0, g1, (f32(j) + dj) / ${S.steps[0]}.)); lit += lampSeen(tCast, tCast_s, uAt[sl], sl * 5, d * t - o); } lit = mix(1., lit / ${S.steps[0]}., uOwn[i].y); }`;
const SOFT = twice((ms) => wgslFn(`fn soft(u: vec2f, t: texture_2d<f32>, t_s: sampler, tDepth: ${D(ms)}, uPx: vec2f, uNear: vec4f) -> vec4f {
  let n = uNear.z; let f = uNear.w; let z = n * f / (f - (f - n) * zAt(tDepth, u - uPx)); var c = vec4f(0.); var w = 0.;
  for (var y = 0; y < 4; y++) { for (var x = 0; x < 4; x++) { let p = u + (vec2f(f32(x), f32(y)) - 2.) * uNear.xy; var k = 1.001;
    if (x != 2 || y != 2) {
      let q = n * f / (f - (f - n) * zAt(tDepth, p - uPx));
      k = 1e-3 + exp(-abs(q - z) * 5. / (1. + z * .06));
    }
    c += rt(t, t_s, p) * k; w += k; } } return c / w; }`, [...LIB, zAt(ms)]));

/** Where things meet (alpha: the light that is left) and what a pool of blood mirrors (colour). See deep.js. */
const deepOf = (S) => wgslFn(`fn deep(u: vec2f, fc: vec2f, tMain: texture_2d<f32>, tMain_s: sampler, tDepth: ${D(S.ms)}, tGore: texture_2d<f32>, tGore_s: sampler, tNoise: texture_2d<f32>, tNoise_s: sampler, tUp: texture_2d<f32>, tUp_s: sampler, uUp: vec4f, uGore: vec4f, uInv: mat4x4f, uVP: mat4x4f, uEye: vec3f, uPx: vec2f, uNear: vec4f, uTime: f32, uN: i32, uL: array<vec4f, ${NL}>, uC: array<vec4f, ${NL}>) -> vec4f {
  let z = zAt(tDepth, u - uPx); if (z >= 1.) { return ${S.steps ? 'vec4f(0., 0., 0., 1.)' : 'vec4f(1.)'}; } let P = backTo(uInv, u, z); let L = length(P - uEye); let d = (P - uEye) / L; ${DITHER} var ao = 1.; var c = vec3f(0.); let n0 = uNear.z; let f0 = uNear.w;
  ${S.ao ? `{ let e = uPx * 4.; let zl = zAt(tDepth, u - uPx - vec2f(e.x, 0.)); let zr = zAt(tDepth, u - uPx + vec2f(e.x, 0.)); let zd = zAt(tDepth, u - uPx - vec2f(0., e.y)); let zu = zAt(tDepth, u - uPx + vec2f(0., e.y));
    var X = backTo(uInv, u + vec2f(e.x, 0.), zr) - P; if (abs(zl - z) < abs(zr - z)) { X = P - backTo(uInv, u - vec2f(e.x, 0.), zl); } var Y = backTo(uInv, u + vec2f(0., e.y), zu) - P; if (abs(zd - z) < abs(zu - z)) { Y = P - backTo(uInv, u - vec2f(0., e.y), zd); }
    var N = normalize(cross(X, Y)); if (dot(N, d) > 0.) { N = -N; } let R = .85; let r0 = R * uNear.x * .5 / L; var s = 0.;
    for (var i = 0; i < ${S.ao}; i++) { let t = (f32(i) + dj) / ${S.ao}.; let a = 6.2832 * (t * 3. + dj * 7.); let q = u + vec2f(cos(a) / uNear.y, sin(a)) * r0 * (.08 + .92 * t); let v = backTo(uInv, q, zAt(tDepth, q - uPx)) - P; let vv = dot(v, v); let g = max(0., R * R - vv); s += g * g * g * max(0., dot(v, N) - .02 - .0012 * L) / (vv + .02); }
    ao = max(.45, 1. - s * ${(2.3 / S.ao).toFixed(4)} / ${(.85 ** 5).toFixed(5)}); }` : ''}
  ${S.steps ? `{ let gy = P.y - (upOf(tUp, tUp_s, uUp, P.xz).x - uUp.w); let g = rt(tGore, tGore_s, P.xz / uGore.x); let k = ss(.30, .60, g.r) * (1. - ss(.05, .14, abs(gy))) * uGore.z;
    if (k > .01) { let w = textureSampleLevel(tNoise, tNoise_s, P.xz * .9, 0.).rg - .5; let r = reflect(d, normalize(vec3f(w.x * .03, 1., w.y * .03))); var last = 0.; var met = 99.; let slope = pow(1. - max(0., r.y), 3.);
      for (var i = 0; i < ${S.steps}; i++) { let t = (f32(i) + .35 + dj) / ${S.steps}.; let far = .06 + 4.8 * t * t; let Q = P + r * far; let h = uVP * vec4f(Q, 1.); let q = h.xy / h.w * .5 + .5; if (any(q < vec2f(0.)) || any(q > vec2f(1.))) { break; }
        let zq = n0 * f0 / (f0 - (f0 - n0) * h.z / h.w); let zs = n0 * f0 / (f0 - (f0 - n0) * zAt(tDepth, q - uPx)); let over = zq - zs; if (over > .03 && over < .25 + (far - last) * 1.6) { var a = last; var b = far; var hit = q; for (var j = 0; j < 4; j++) { let mid = (a + b) * .5; let H = uVP * vec4f(P + r * mid, 1.); let o = H.xy / H.w * .5 + .5; if (H.z / H.w > zAt(tDepth, o - uPx)) { b = mid; hit = o; } else { a = mid; } } let e = ss2(vec2f(0.), vec2f(.08), hit) * ss2(vec2f(1.), vec2f(.92), hit); var m = vec3f(0.); for (var j = 0; j < 4; j++) { m += max(vec3f(0.), rt(tMain, tMain_s, hit + vec2f(0., (f32(j) - 1.5) * uPx.y * 6.)).rgb) * .25; } if (!(m.r + m.g + m.b < 1e5)) { m = vec3f(0.); } m /= 1. + max(0., max(m.r, max(m.g, m.b)) - 3.) * .5; m = max(vec3f(0.), m - .10); m *= 1. + ss(.5, 2., max(m.r, max(m.g, m.b))); met = far; c = m * vec3f(1., .42, .36) * k * e.x * e.y * (1. - t * t) * (.22 + .78 * slope); break; } last = far; }
      let rl = reflect(d, normalize(vec3f(w.x * .10, 1., w.y * .10))); var g3 = vec3f(0.); for (var i = 0; i < min(uN, ${S.lamps}); i++) { let o = uL[i].xyz - P; let t = dot(o, rl); if (t <= 0.) { continue; } let f = o - rl * t; let d2 = f.x * f.x + f.z * f.z + f.y * f.y * .30; g3 += uC[i].rgb * (exp(-d2 * 60.) * 1.6 + exp(-d2 * 6.) * .25) * k * vec3f(1., .32, .22) * (1. - ss(3., 7., t)) * (1. - ss(met - .3, met + .3, t)); } c += g3; c *= min(1., .30 / max(c.r, 1e-4)); } }` : ''}
  return ${S.steps ? 'vec4f(c, ao)' : 'vec4f(ao)'}; }`, [...LIB, zAt(S.ms), upOf, backTo]);
const backTo = wgslFn('fn backTo(m: mat4x4f, u: vec2f, z: f32) -> vec3f { let h = m * vec4f(u * 2. - 1., z, 1.); return h.xyz / h.w; }');

const DOWN = wgslFn(down, LIB), UP = wgslFn(up, LIB);

const outs = new Map(), OUT = (ms, X = {}) => { const key = `${ms} ${!!X.deep} ${!!X.mirror} ${X.hot || 0} ${X.aa || 0}`; if (outs.has(key)) return outs.get(key); const f = grade(ms, X); outs.set(key, f); return f; }, grade = (ms, X) => { const far = wgslFn(`fn far(t: ${D(ms)}, p: vec2f, m: vec4f) -> f32 { return m.z * m.w / (m.w - (m.w - m.z) * zAt(t, p)); }`, [zAt(ms)]),
  mist = wgslFn(`fn mist(tFog: texture_2d<f32>, tFog_s: sampler, tDepth: ${D(ms)}, p: vec2f, uMist: vec4f, uPx: vec2f, z: f32) -> vec4f {
  let b = (floor(p * uMist.xy - .5) + .5) / uMist.xy; let s = 1. / uMist.xy; let d = abs(vec4f(far(tDepth, b - uPx, uMist), far(tDepth, b + vec2f(s.x, 0.) - uPx, uMist), far(tDepth, b + vec2f(0., s.y) - uPx, uMist), far(tDepth, b + s - uPx, uMist)) - z); let n = min(min(d.x, d.y), min(d.z, d.w)); if (max(max(d.x, d.y), max(d.z, d.w)) < .05 * z) { return rt(tFog, tFog_s, p); }
  // Keep interpolation along a silhouette without sampling across it.
  let cut = max(n, .05 * z);
  var q = b;
  if (max(d.x,d.y) <= cut) { q = vec2f(p.x, b.y); }
  else if (max(d.z,d.w) <= cut) { q = vec2f(p.x, b.y + s.y); }
  else if (max(d.x,d.z) <= cut) { q = vec2f(b.x, p.y); }
  else if (max(d.y,d.w) <= cut) { q = vec2f(b.x + s.x, p.y); }
  else if (n == d.y) { q.x += s.x; } else if (n == d.z) { q.y += s.y; } else if (n == d.w) { q += s; }
  return rt(tFog, tFog_s, q); }`, [...LIB, far]);
  const peak = wgslFn(`fn peak(a: vec4f) -> f32 { return max(a.r, max(a.g, a.b)); }`);
  const lum = wgslFn(`fn lum(c: vec3f) -> f32 { let l = dot(max(c, vec3f(0.)), vec3f(.299, .587, .114)); return l / (1. + l); }`);
  const brighter = wgslFn(`fn brighter(a: vec4f, b: vec4f) -> vec4f { return select(b, a, peak(a) >= peak(b)); }`, [peak]);
  return wgslFn(`fn grade(u: vec2f, fc: vec2f, tMain: texture_2d<f32>, tMain_s: sampler, tFog: texture_2d<f32>, tFog_s: sampler, tBloom: texture_2d<f32>, tBloom_s: sampler, tVeil: texture_2d<f32>, tVeil_s: sampler, tNoise: texture_2d<f32>, tNoise_s: sampler, tLine: texture_2d<f32>, tLine_s: sampler, tDepth: ${D(ms)},
    w0: vec4f, w1: vec4f, w2: vec4f, w3: vec4f, uTint: vec3f, uShade: vec3f, uHurt: vec3f, uAsp: f32, uTime: f32, uExp: f32, uBloom: f32, uSat: f32, uCon: f32, uAb: f32, uFade: f32, uDesat: f32, uGrain: f32, uVeil: f32, uHeat: vec2f, uLine: vec2f, uPx: vec2f, uFocus: vec2f, uMist: vec4f${X.deep ? ', tDeep: texture_2d<f32>, tDeep_s: sampler, uDeep: vec4f' : ''}${X.hot ? `, uHot: array<vec4f, ${X.hot}>` : ''}) -> vec4f {
  var p = u; let c = u - .5; let eg = ss2(vec2f(0.), vec2f(.06), u) * ss2(vec2f(1.), vec2f(.94), u); let edge = eg.x * eg.y; var W = array<vec4f, 4>(w0, w1, w2, w3);
  for (var i = 0; i < 4; i++) { let q = W[i]; if (q.w <= 0.) { continue; } var d = p - q.xy; d.x *= uAsp; let r = length(d); let k = (r - q.z) / .07; let w = exp(-k * k) * q.w; p -= normalize(d + 1e-5) * w * edge * .035 * vec2f(1. / uAsp, 1.); }
  if (uHeat.x > 0.) { p += (textureSampleLevel(tNoise, tNoise_s, vec2f(u.x * 2.4 * uAsp, u.y * 2.4 - uTime * .35), 0.).rg - .5) * .006 * uHeat.x; }
  ${X.hot ? `for (var i = 0; i < ${X.hot}; i++) { let q = uHot[i]; if (q.w <= 0.) { continue; } let e = (u - q.xy) * vec2f(uAsp, 1.) / q.z; if (abs(e.x) > 1. || e.y < -.2 || e.y > 2.2) { continue; } let w = exp(-e.x * e.x * 6. / (.35 + .4 * max(0., e.y))) * ss(-.2, .25, e.y) * (1. - ss(.7, 2.2, e.y)) * floor(q.w) / 64.; p += (textureSampleLevel(tNoise, tNoise_s, vec2f(e.x * .32 + fract(q.w) * 7., e.y * .20 - uTime * .55), 0.).rg - .5) * w * q.z * vec2f(.12 / uAsp, .07); }` : ''}
  let radius2 = dot(c, c);
  var m = rt(tMain, tMain_s, p).rgb;
  ${X.aa ? `{ let t = uPx * 2.; let nw = rt(tMain, tMain_s, p + vec2f(-.5, -.5) * t).rgb; let ne = rt(tMain, tMain_s, p + vec2f(.5, -.5) * t).rgb; let sw = rt(tMain, tMain_s, p + vec2f(-.5, .5) * t).rgb; let se = rt(tMain, tMain_s, p + vec2f(.5, .5) * t).rgb;
    let lnw = lum(nw); let lne = lum(ne); let lsw = lum(sw); let lse = lum(se); let lm = lum(m); let lo = min(lm, min(min(lnw, lne), min(lsw, lse))); let hi = max(lm, max(max(lnw, lne), max(lsw, lse))); let range = hi - lo; let edgy = max(.035, hi * .14);
    if (range > edgy) {
      var dir = vec2f(-((lnw + lne) - (lsw + lse)), (lnw + lsw) - (lne + lse)); let rcp = 1. / (min(abs(dir.x), abs(dir.y)) + max((lnw + lne + lsw + lse) * .03125, .0078125)); dir = clamp(dir * rcp, vec2f(-8.), vec2f(8.)) * t;
      let A = .5 * (rt(tMain, tMain_s, p + dir * (1. / 3. - .5)).rgb + rt(tMain, tMain_s, p + dir * (2. / 3. - .5)).rgb); let B = A * .5 + .25 * (rt(tMain, tMain_s, p - dir * .5).rgb + rt(tMain, tMain_s, p + dir * .5).rgb); let lb = lum(B);
      if (lb < lo || lb > hi) { m = A; } else { m = B; }
    } else { m = max(vec3f(0.), m + (m - (nw + ne + sw + se) * .25) * ${X.aa.toFixed(2)} * (1. - range / edgy)); } }` : ''}
  if (radius2 > .09 && uAb > 0.) {
    let offset = c * (uAb * (1. - .8 * uFocus.y) * radius2 * ss(.09, .25, radius2));
    m.r = rt(tMain, tMain_s, p + offset).r;
    m.b = rt(tMain, tMain_s, p - offset).b;
  }
  let z = far(tDepth, p, uMist);
  let blur = smoothstep(uFocus.x, uFocus.x + 4., z) * uFocus.y;
  if (blur > .01) {
    let r = vec2f(.0026 / uAsp, .0026) * blur;
    let a = r * vec2f(1., .45); let b = r * vec2f(.45, -1.);
    let soft = rt(tMain, tMain_s, p + a).rgb + rt(tMain, tMain_s, p - a).rgb
             + rt(tMain, tMain_s, p + b).rgb + rt(tMain, tMain_s, p - b).rgb;
    m = mix(m, soft * .25, .84 * blur) * (1. - .28 * blur);
  }
  let f = mist(tFog, tFog_s, tDepth, p, uMist, uPx, z); var m1 = max(vec3f(0.), m); ${X.deep ? '{ let raw = mist(tDeep, tDeep_s, tDepth, p, uDeep, uPx, z); let q = ' + (X.mirror ? 'raw' : 'vec4f(0., 0., 0., raw.r)') + '; let br = max(m1.r, max(m1.g, m1.b)); m1 = m1 * mix(q.a, 1., max(ss(.25, 1.4, br), .6 * (1. - ss(.02, .12, br)))) + q.rgb; }' : ''}
  let bloom = rt(tBloom, tBloom_s, p).rgb;
  let vl = rt(tVeil, tVeil_s, p).rgb;
  let core = max(vec3f(0.), bloom - vl);
  let warm = ss(.02, .38, vl.r - max(vl.g, vl.b));
  let halo = bloom + .18 * core + vl * warm * vec3f(.15, .04, -.06);
  let flare = ss(.75, 3., max(bloom.r, max(bloom.g, bloom.b)));
  var h = m1 * f.a + f.rgb + mix(halo, bloom * .62, flare) * uBloom;
  let veil = max(vl.r, max(vl.g, vl.b)) * .7 + dot(vl, vec3f(.1)); h /= 1. + max(0., veil - .16) * uVeil;
  let vg = 1. - ss(.32, 1.05, length(c * vec2f(mix(1., uAsp, .35), 1.) * 1.35)) * .62; h *= vg * uExp * ${GRADE.exp.toFixed(3)}; let mx = max(h.r, max(h.g, h.b)); if (mx > 1.5) { h *= (1.5 + (1. - exp((1.5 - mx) / 4.)) * 2.4) / mx; }
  var x = h; let A = mat3x3f(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777); let B = mat3x3f(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602); x = A * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); x = clamp(B * x, vec3f(0.), vec3f(1.));
  let l = dot(x, vec3f(.25, .6, .15)); x = mix(vec3f(l), x, uSat * (1. - uDesat)); x = mix(x * uShade, x * uTint, ss(.0, .6, l)); x = mix(vec3f(.18), x, uCon + ${GRADE.con.toFixed(3)});
        let toe = max(0., uCon + ${GRADE.con.toFixed(3)} - 1.) * .18; let low = max(vec3f(0.), vec3f(toe) - max(x, vec3f(-toe))); x = max(x, vec3f(-toe)) + low * low / max(4. * toe, 1e-6);      // keep the land’s shadow colours below the old black cutoff
        x = mix(x, x * vec3f(1.05, .22, .18) + vec3f(.16, .004, .002), min(.85, ss(.10, .46, dot(c, c)) * uHurt.r * 2.));
  x = pow(clamp(x, vec3f(0.), vec3f(1.)), vec3f(1. / 2.2)); if (uLine.x > 0.) {
    let m4 = rt(tLine, tLine_s, p); let px1 = 1. / vec2f(textureDimensions(tLine));
    let o9 = brighter(brighter(rt(tLine, tLine_s, p + vec2f(uLine.x, 0.)), rt(tLine, tLine_s, p - vec2f(uLine.x, 0.))),
                     brighter(rt(tLine, tLine_s, p + vec2f(0., uLine.y)), rt(tLine, tLine_s, p - vec2f(0., uLine.y))));
    let o = brighter(o9, brighter(brighter(rt(tLine, tLine_s, p + vec2f(px1.x, 0.)), rt(tLine, tLine_s, p - vec2f(px1.x, 0.))), brighter(rt(tLine, tLine_s, p + vec2f(0., px1.y)), rt(tLine, tLine_s, p - vec2f(0., px1.y)))));
    let k = peak(o); let here = peak(m4);
    if (k > .01) {
      var ink = select(0., 1., m4.a > .999 && o.a > .999 && here > .01 && k < .999 && k > here + .002);
      if (m4.a < .999) {
        let q = uLine + px1 * 2.;
        let slit = max(rt(tLine, tLine_s, p + vec2f(q.x, 0.)).a * rt(tLine, tLine_s, p - vec2f(q.x, 0.)).a, rt(tLine, tLine_s, p + vec2f(0., q.y)).a * rt(tLine, tLine_s, p - vec2f(0., q.y)).a);
        ink = min(1., o.a * 1.15) * (1. - m4.a) * (1. - slit);
      }
      x = mix(x, o.rgb / k, ink * (1. - .84 * uFocus.y));
    } else if (here < .01) {
      let q = uLine + px1;
      let d = max(max(peak(rt(tLine, tLine_s, p + vec2f(q.x, 0.))), peak(rt(tLine, tLine_s, p - vec2f(q.x, 0.)))), max(peak(rt(tLine, tLine_s, p + vec2f(0., q.y))), peak(rt(tLine, tLine_s, p - vec2f(0., q.y)))));
      x *= 1. - .5 * min(1., d * 2.) * (1. - uFocus.y);
    }
  }
  var seed = fract(fc.xyx * vec3f(.1031, .1030, .0973));
  seed += dot(seed, seed.yzx + 33.33);
  let grain = fract((seed.xx + seed.yz) * seed.zy);
  let g = .64 * (grain.x - .5) + .30 * (abs(2. * fract(grain.y + uTime * .5) - 1.) - .5);
  x += g * uGrain * (1. - l * .7); return vec4f(x * uFade, 1.); }`, [...LIB, far, mist, peak, brighter, ...(X.aa ? [lum] : [])]); };

const BUILD = {
  fog: (U, ms) => FOG(ms)({ u: uv(), tDepth: node(U.tDepth), ...tex('tNoise', U.tNoise), ...tex('tUp', U.tUp), uL: node(U.uL), uC: node(U.uC), ...plain(U, ['uN']) }),
  shafts: (U, S) => fogOf(S.ms, S)({ u: uv(), tDepth: node(U.tDepth), ...tex('tNoise', U.tNoise), ...tex('tUp', U.tUp), uL: node(U.uL), uC: node(U.uC), ...plain(U, ['uN']), fc: screenCoordinate.xy, uOwn: S.own, tMoon: S.moon, tMoon_s: S.moonS, uM: S.M, uMC: S.C, ...(S.cast ? { tCast: S.cast.map, tCast_s: S.cast.comp, uAt: S.cast.at } : {}) }),
  soft: (U, ms) => SOFT(ms)({ u: uv(), ...tex('t', U.t), tDepth: node(U.tDepth), ...plain(U) }),
  deep: (U, S) => deepOf(S)({ uL: node(U.uL), uC: node(U.uC), u: uv(), fc: screenCoordinate.xy, ...tex('tMain', U.tMain), tDepth: node(U.tDepth), ...tex('tGore', U.tGore), ...tex('tNoise', U.tNoise), ...tex('tUp', U.tUp), ...plain(U, ['uN']) }),
  down: (U) => DOWN({ u: uv(), ...tex('t', U.t), ...plain(U) }),
  up: (U) => UP({ u: uv(), ...tex('t', U.t), ...tex('t2', U.t2), ...plain(U) }),
  out: (U, ms, defs) => { const W = node(U.uW), P = plain(U); const X = { aa: +(/#define AA ([\d.]+)/.exec(defs)?.[1] || 0), deep: !!U.tDeep, mirror: U.tDeep?.value.format === T.RGBAFormat, hot: U.uHot?.value.length }; return OUT(ms, X)({ ...(X.deep ? tex('tDeep', U.tDeep) : {}), ...(X.hot ? { uHot: node(U.uHot) } : {}), u: uv(), fc: screenCoordinate.xy, ...tex('tMain', U.tMain), ...tex('tFog', U.tFog), ...tex('tBloom', U.tBloom), ...tex('tVeil', U.tVeil), ...tex('tNoise', U.tNoise), ...tex('tLine', U.tLine), tDepth: node(U.tDepth), w0: W.element(0), w1: W.element(1), w2: W.element(2), w3: W.element(3), ...P }); },
};

/** The material of one pass of post.js. ms: the depth picture has four samples (GPU.samples). */
export function post(name, uniforms, ms = false, defs = '') {
  const m = new T.NodeMaterial(); m.depthTest = m.depthWrite = false; m.vertexNode = vec4(positionGeometry.xy, 0, 1); m.fragmentNode = BUILD[name](uniforms, ms, defs); m.uniforms = uniforms; m.name = 'post.' + name; return m;
}
