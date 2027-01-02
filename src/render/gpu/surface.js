// The twin of surface.js: three's physical node material with the same patch, in WGSL. Read surface.js for what each line is for; the names are the same.
// Where the GLSL is one text with holes in it, this is four functions that three calls at the same four moments, and a light of its own:
//   pre     before the light: what the thing is painted with (blood on it, wounds, a coat, the fade before the hero)
//   rm      roughness and metalness     nrm   the normal     fin   after the light: shade, what blood, wet flesh and the rim do to what came back
//   Grid    the lamps of the light grid (render/lights.js), each through three's own physical model, then the knee
// What one of them finds and a later one needs (gGore, gWet ...) stands in private globals of the shader, as it does in the GLSL.
//
// Whoever hands surface() pieces of GLSL (map, rough, normal ...) hands it their twins beside them, as `gpu`:
//   gpu: { head: 'var<private> gN: vec4f; fn mine(...) ...',          what the pieces share: globals and functions
//          map, rough, metal, normal, ao, emissive, out: '...',        the pieces, in WGSL, at the same places
//          vary: { vExt: (t) => node },                                what is worked out for each point and wanted for each pixel (t: three/tsl)
//          attrs: { ext: 'vec4' },                                     what each point (or each copy) brings along beyond the usual
//          vert: '...',                                                where the point goes, if not where it is: writes `transformed`, in the thing's own space, before copies are set out.
//                                                                      Reads position, the attrs, inst (the matrix of this copy; of one thing alone: nothing), modelMatrix, uTime, uHero, uEye, uUp, uBreath, its uniforms (no pictures)
//          up: (t, at) => node }                                       where its foot stands (xz), if not where its own middle is
// The pieces write to these names:  diffuse (vec3f), alpha | r, m | n (the normal, in view space) | dd, id, ds, sky (light come back: direct and
// indirect diffuse, direct specular, mirrored sky), emissive | o (what leaves). They read these: vW, vWN, vP, pv (view position), vn, fc (the pixel),
// front, uTime, uFade, uWet, uHero, uEye, view (the camera's matrix), every uniform they were given in `uniforms` by its own name (a texture t comes
// with its sampler t_s), and every name in `vary`. Short forms: N(p) noise, T(t, uv) a texture, TL(t, uv, lod) one level of it, ss(a, b, x) smoothstep.
// The height of the ground (render/lift.js) is added at the very end, as there: vW stays in the flat world, vUp says how high its ground lies. `up: 'own'` reads the
// attribute; a thing drawn many times at once (a herd) says where each foot stands as `gpu.up: (t, at) => node` (xz), or all of them go up with the first.
// One set of nodes is made for each kind of patch (the `key` of surface.js) and shared by every material of that kind; what belongs to one material
// (its wounds, its pictures) is read from `material.userData.u` while it is drawn.
import * as T from 'three/webgpu';
import * as tsl from 'three/tsl';
import { LIB, upOf, node, tex } from './lib.js';
import { WORLD } from '../surface.js';
import { UP } from '../lift.js';
import { LAMPS, ROW } from './cluster.js';
import { CAST } from './cast.js';
import { GPU } from '../gpu.js';

const { select, normalView, transpose, cameraPosition, reference, referenceAttribute, referenceBuffer, nodeObject, mat4, buffer, instanceIndex, instancedDynamicBufferAttribute, instancedBufferAttribute, wgslFn, code, If, Loop, Break, float, int, ivec2, vec3, vec4, mix, max, varying, sampler, materialReference, positionWorld, positionView, positionGeometry, positionLocal, modelViewMatrix, mat3, normalLocal, normalViewGeometry, modelWorldMatrix, cameraViewMatrix, frontFacing, screenCoordinate, materialColor, materialRoughness, materialMetalness, materialNormal, normalMap, materialEmissive, diffuseColor, attribute, tangentLocal, transformNormal, renderGroup } = tsl;

const n1 = wgslFn('fn n1(t: texture_2d<f32>, s: sampler, p: vec2f) -> f32 { return textureSample(t, s, p).r; }');
const gore = wgslFn('fn gore(t: texture_2d<f32>, s: sampler, p: vec2f) -> vec4f { return textureSample(t, s, vec2f(p.x, 1. - p.y)); }');      // the blood map is a rendered picture
const bayer = wgslFn('fn bayer(p: vec2f) -> f32 { let q = vec2i(p) & vec2i(3); var b = array<f32, 16>(0., 8., 2., 10., 12., 4., 14., 6., 3., 11., 1., 9., 15., 7., 13., 5.); return (b[q.x + q.y * 4] + .5) / 16.; }');
const max3 = wgslFn('fn max3(c: vec3f) -> f32 { return max(c.r, max(c.g, c.b)); }');
const lin = wgslFn('fn lin(c: vec3f) -> vec3f { return pow(c, vec3f(2.2)); }');
const GLOBALS = code('var<private> gGore: f32; var<private> gWet: f32; var<private> gHoar: f32; var<private> gGlow: f32; var<private> gCoat: f32; var<private> gRub: f32; var<private> gGoreN: vec2f; var<private> gSlime: f32; var<private> gEye: f32; var<private> gBone: f32; var<private> gDome: f32; var<private> gWobble: vec3f; var<private> gCut: f32;');
/** The drowned man's skull inside the Slime Lord: the twin of egg, cup and drowned in surface.js. */
const SKULL = code(`fn egg(p: vec3f, r: vec3f) -> f32 { let k = length(p / r); return k * (k - 1.) / max(length(p / (r * r)), 1e-4); }
fn cup(a: f32, b: f32, k: f32) -> f32 { let h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }
fn drowned(p0: vec3f, uGape: f32) -> f32 { let p = p0 * 1.07 + vec3f(0., 0., .006);
  let x = abs(p.x); let q = vec3f(x, p.yz); var d = egg(q - vec3f(0., .034, -.018), vec3f(.0600, .0600, .0760)); d = cup(d, egg(q - vec3f(0., -.026, .026), vec3f(.0390, .0460, .0400)), .016); d = cup(d, egg(q - vec3f(.0390, -.026, .030), vec3f(.0170, .0085, .0270)), .010); d = cup(d, egg(q - vec3f(.0240, .0200, .0540), vec3f(.0230, .0070, .0110)), .008);
  d = -cup(-d, egg(q - vec3f(.0285, -.0010, .0560), vec3f(.0205, .0185, .0330)), .004); d = -cup(-d, max(egg(vec3f(x, p.y + .038, p.z - .062), vec3f(.0125, .0190, .0260)), x * .8 + p.y * .5 + .0095), .002); d = -cup(-d, egg(q - vec3f(.0420, -.048, .034), vec3f(.0120, .0150, .0220)), .006);
  var j = q; let g = uGape * .22; j.y += .012 * uGape; j = vec3f(j.x, j.yz + vec2f(-g, g) * (q.zy - vec2f(-.010, -.040)) * vec2f(.35, .0)); var w = max(egg(j - vec3f(0., -.0900, .0180), vec3f(.0430, .0170, .0500)), -egg(j - vec3f(0., -.0860, .0000), vec3f(.0310, .0300, .0480))); w = min(w, egg(j - vec3f(.0410, -.0600, -.0060), vec3f(.0060, .0300, .0110))); return min(d, w); }`);
/** A wound that bleeds (`bleed`). q: from its middle, in the body that has not moved; d: how far out, 1 at its lips; b: when it was torn, which way it looks, how much blood is in this body.
    Back come: torn flesh, how deep into the hole, blood that runs down from it, and how high all this stands (for the normal): the lips up, the middle down, each run a bead. */
const BLED = wgslFn(`fn bled(t: texture_2d<f32>, s: sampler, q: vec3f, d: f32, r: f32, b: vec4f, now: f32, n: f32) -> vec4f {
  let age = max(0., now - b.x); let gape = mix(.62, 1.12, 1. - exp(-age * 5.)); let e = d / gape;
  let torn = smoothstep(1., .72, e); let hole = smoothstep(.62, .18, e); let lip = smoothstep(.55, .86, e) * smoothstep(1.28, .95, e);
  let fall = -q.y; let out = dot(q.xz, b.yz); let side = q.x * b.z - q.z * b.y; var run = 0.;
  if (b.w > .05 && fall > -r * .4 && out > -r * 1.1) {
    for (var k = 0; k < 3; k++) { let f = f32(k); let h = fract(sin(b.x * 7.3 + f * 12.99 + n * 4.1) * 437.6);
      let long = r * (2.2 + 9. * h) * min(1.4, b.w) * (1. - exp(-age * (.28 + .5 * h))); let tip = long - fall;
      let way = (f - 1.) * r * .52 + (sin(fall * 4.3 + h * 31.) * .55 + sin(fall * 10.7 + h * 17. + n) * .25 + sin(fall * 23. + h * 7.) * .08) * r * .42 * smoothstep(0., r * 2.5, fall);
      let wide = r * (.085 + .075 * h) * (1. + .75 * smoothstep(r * .9, r * .12, tip)) * smoothstep(0., r * .22, tip);
      run = max(run, smoothstep(wide, wide * .45, abs(side - way)) * step(0., tip)); } }
  return vec4f(torn, hole, run * smoothstep(26., 12., age), (lip * .9 - hole * 1.2 + run * .55 * (1. - torn)) * smoothstep(26., 12., age * .5)); }`);
/** N(p) reads the noise, G(p) the blood, T(t, uv) a texture: written short, as in the GLSL. */
const short = (s) => s.replace(/\bN\(/g, 'n1(tNoise, tNoise_s, ').replace(/\bG\(/g, 'gore(tGore, tGore_s, ').replace(/\bT\((\w+),/g, 'textureSample($1, $1_s,').replace(/\bTL\((\w+),/g, 'textureSampleLevel($1, $1_s,');

const STD = 'vW: vec3f, vWN: vec3f, vP: vec3f, vUp: f32, uUp: vec4f, pv: vec3f, vn: vec3f, fc: vec2f, front: bool, view: mat4x4f, tGore: texture_2d<f32>, tGore_s: sampler, tNoise: texture_2d<f32>, tNoise_s: sampler, uGore: vec4f, uTime: f32, uFade: f32, uWet: f32, uHero: vec3f, uEye: vec3f, uBloodCol: vec3f, uBloodK: f32, uRim: vec3f, uLift: vec3f, uPop: vec4f, uPopC: vec3f, uPopD: vec3f, uPopL: vec3f, w0: vec4f, w1: vec4f, w2: vec4f, w3: vec4f, b0: vec4f, b1: vec4f, b2: vec4f, b3: vec4f, uBlood: f32, uIce: f32, uGone: f32, uCoat: vec4f, uCoat2: vec4f, uCoatM: vec3f, uFlash: vec4f, uTint: vec3f, uEdge: vec3f, uRimK: f32';

const PRE = (o, g, more) => `fn pre(base: vec4f, ${STD}${more}) -> vec4f {
  var diffuse = base.rgb; var alpha = base.a; gGore = 0.; gWet = 0.; gHoar = 0.; gGlow = 0.; gCoat = 0.; gRub = 1.; gGoreN = vec2f(0.); gSlime = 0.; gEye = 0.; gBone = 0.; gDome = 0.; gWobble = vec3f(0.); gCut = 0.;
${g.map || ''}
${o.fade ? `{ let toE = uEye - uHero; let L = length(toE); let u = toE / L; let q = vW - uHero + vec3f(0., vUp - uUp.w - 1., 0.); let t = dot(q, u);
  ${g.roof || ''}
  if (t > .9 && vW.y > .55 && vUp > uUp.w - 6.) { let d = length(q - u * t); let k = ss(2.6, 1.5, d) * ss(.9, 2.2, t) * uFade * ss(.5, 1.3, vW.y); if (k * .9 > bayer(fc)) { discard; } } }` : ''}
${o.gore ? `{ let wn = normalize(vWN); let up = ss(.15, .7, wn.y); let h = max(0., vW.y); let q = vW.xz + wn.xz * (.12 + .35 * (1. - up)); let gu = q / uGore.x;
  let g = G(gu); let side = (1. - up) * ss(1.7, .1, h + N(vW.xz * .4 + vW.y * .13) * .9); var a = g.r * mix(side * .85, 1., up) * ss(2.6, .4, h);
  let dn = max(0., -vW.y - .06); if (dn > 0.) { let al = vec2f(vW.x + vW.z, vW.x - vW.z) * 1.7; a *= ss(.10, -.04, dn / (.25 + 2.4 * pow(N(al), 2.)) - .9) * mix(1., .0, up * step(.5, dn)); }
  let e = N(vW.xz * .9 + vW.y * .37) * .55 + N(vW.xz * 3.1) * .25; a = ss(.10 + e * .34, .34 + e * .42, a);
  gGore = a; gWet = a * (.35 + .65 * g.g);
  ${o.ground ? (GPU.has('flow') ? 'let p = uGore.y * 1.5; gGoreN = vec2f(G(gu + vec2f(p, 0.)).b - G(gu - vec2f(p, 0.)).b, G(gu + vec2f(0., p)).b - G(gu - vec2f(0., p)).b) * 6.5 * ss(.02, .10, g.b) + (vec2f(N(vW.xz * .52), N(vW.zx * .47 + .3)) - .5) * .16 * g.r;' : 'let p = uGore.y * 1.3; gGoreN = vec2f(G(gu + vec2f(p, 0.)).r - g.r, G(gu + vec2f(0., p)).r - g.r) * 2.6 + (vec2f(N(vW.xz * .52), N(vW.zx * .47 + .3)) - .5) * .30 * g.r;') : ''}
  let lay = N(vW.xz * .21) * .62 + N(vW.xz * .83 + .4) * .38; let deep = ${GPU.has('flow') ? 'ss(.02, .21, g.b * (.7 + .6 * lay))' : 'ss(.30, .86, g.r * (.42 + 1.05 * lay))'} * (.35 + .65 * up); let bl = mix(vec3f(.085, .016, .009), uBloodCol, ss(.15, .75, g.g)) * mix(${GPU.has('flow') ? '.74, .10' : '1.05, .20'}, deep) * (.72 + .5 * diffuse.r) * (.8 + .5 * N(vW.xz * 1.7)); diffuse = mix(diffuse, bl, a * mix(${GPU.has('flow') ? '.66 + .2 * up * ss(.3, .7, g.r)' : '.80'}, .985, deep)); }` : ''}
${o.slime ? `{ gSlime = ss(.03, .13, diffuse.b - max(diffuse.r, diffuse.g) * 1.25);
  if (gSlime > 0.) { let uGape = .5 + .5 * sin(uTime * .9) * sin(uTime * .37 + 1.);
    let q = vP + vec3f(0., uTime * .010, 0.); let a1 = N(q.xy * 9. + q.z * 7.); let a2 = N(q.zy * 23. + q.x * 17.); let a3 = N(q.xz * 41. + q.y * 57.); let murk = a1 * .55 + a2 * .30 + a3 * .15;
    var body = mix(vec3f(.0025, .012, .030), vec3f(.006, .085, .170), ss(.28, .72, murk)); body = mix(body, vec3f(.030, .060, .022), ss(.62, .80, a2) * .55);
    let strand = ss(.055, .0, abs(N(vec2f(q.x * 30. + q.z * 26., q.y * 5.)) - .5)); body = mix(body, vec3f(.085, .006, .010), strand * .75);
    let ro = vP - uSkull; let rd = normalize(vRd); var bone = 0.; var t = .004;
    if (dot(ro, ro) < .040 && ro.y > -.14) {
      var d = 1.; for (var i = 0; i < 22; i++) { d = drowned(ro + rd * t, uGape); if (d < .0012 || t > .21) { break; } t += max(d * .85, .0016); }
      let p = ro + rd * t; let h = vec2f(.0016, 0.);
      if (d < .004) {
        let n = normalize(vec3f(drowned(p + h.xyy, uGape) - d, drowned(p + h.yxy, uGape) - d, drowned(p + h.yyx, uGape) - d) + 1e-6); let lit = .20 + .95 * max(0., dot(n, vec3f(.32, .74, .59))); let old = N(p.xy * 11. + p.z * 7.); let pit = N(p.zy * 47. + p.x * 31.); let hol = ss(.0, .010, drowned(p + n * .012, uGape));
        let mouth = ss(-.056, -.062, p.y) * ss(-.098, -.090, p.y) * step(.030, p.z); let bite = -.0765 - .010 * uGape; let upr = step(bite, p.y); var ta = atan2(p.x, p.z + .012) * 4.6; if (upr <= .5) { ta += .45; } let ti = floor(ta); let th = fract(sin(ti * 12.9 + upr * 4.7) * 43.7); var al = (p.y + .0965) / (bite + .0965); if (upr > .5) { al = (-.0575 - p.y) / (-.0575 - bite); }
        var gap = max(ss(-.05, .03, abs(fract(ta) - .5 + (th - .5) * .10) - mix(.45, .27, al * al)), ss(-.06, .04, al - .70 - .30 * th)); if ((upr > .5 && ti == 1.) || (upr < .5 && ti == -2.)) { gap = 1.; }
        var ivory = mix(vec3f(.50, .47, .30), vec3f(.21, .17, .075), ss(.40, .75, old)) * (.70 + .55 * pit); ivory = mix(ivory, mix(vec3f(.26, .16, .06), vec3f(.66, .60, .40), ss(.05, .55, al)), mouth * .8) * (1. - mouth * gap * .94); ivory *= lit * (.10 + .90 * hol) * .82;
        gDome = ss(.020, .044, p.y + (a2 - .5) * .016); let runs = ss(.50, .66, N(vec2f(atan2(p.x, p.z) * 3.1 + 7., p.y * 7. - uTime * .02))) * ss(-.02, .05, p.y);
        ivory = mix(ivory, vec3f(.010, .062, .088) * (.35 + .75 * lit) * (.55 + .75 * pit), gDome * .95);
        bone = exp(-max(0., t - .012) * 17.) * (1. - runs * .80); body = mix(body, ivory, bone * .94); }
      var e2 = 9.; for (var k = 0; k < 2; k++) { var ex = -.0285; if (k == 0) { ex = .0285; } let o = vec3f(ex, .000, .040) - ro; let s = dot(o, rd); if (s > 0. && s < t + .012) { e2 = min(e2, length(o - rd * s)); } } gEye = .75 * exp(-e2 * e2 * 52000.) + .05 * exp(-e2 * e2 * 2600.); }
    gBone = bone * gSlime;
    { let m = ro + rd * .022; let grit = ss(.74, .80, N(m.xy * 38. + m.z * 29.)) * (1. - bone); body = mix(body, vec3f(.030, .020, .010), grit * .7); }
    let bub = ss(.80, .86, N(vP.xy * 62. + vP.z * 40. + vec2f(0., -uTime * .55))) * (1. - bone * .7); body += vec3f(.012, .055, .075) * bub;
    diffuse = mix(diffuse, body, gSlime); gWobble = vec3f(a1 - .5, a2 - .5, a3 - .5) * gSlime;
  } }` : ''}
${o.wounds ? `if (uCoat.a > 0.) {
  let q = vP * uCoatM.z; let l0 = dot(diffuse, vec3f(.30, .55, .15)); let a1 = N(q.xy * .9 + q.z * .7); let a2 = N(q.zy * 3.1 + q.x * 2.3); let a3 = N(q.xz * 9.7 + q.y * 7.1); gRub = mix(1., ss(.36, .62, a1 * .50 + a2 * .34 + a3 * .16 + vWN.y * .07), uCoat2.a);
  gCoat = uCoat.a * mix(1., .86, a3); diffuse = mix(diffuse, mix(uCoat2.rgb, uCoat.rgb, gRub) * (.22 + 1.35 * sqrt(l0)) * (.78 + .44 * a2), gCoat); }
{ let nz = N(vP.xy * 1.7 + vP.z * .9); let nf = N(vP.zy * 6.1 + vP.x * 2.3); var w = 0.; var W = array<vec4f, 4>(w0, w1, w2, w3);${GPU.has('bleed') ? ' var B = array<vec4f, 4>(b0, b1, b2, b3); var hole = 0.; var runs = 0.;' : ''}
  for (var i = 0; i < 4; i++) { if (W[i].w > 0.) { let d = length(vP - W[i].xyz) / max(W[i].w, 1e-3); ${GPU.has('bleed') ? 'let ws = bled(tNoise, tNoise_s, vP - W[i].xyz, d + (nz - .5) * .9, W[i].w, B[i], uTime, f32(i)); w = max(w, ws.x); hole = max(hole, ws.y); runs = max(runs, ws.z); gCut += ws.w;' : 'w = max(w, ss(1., .55, d + (nz - .5) * .9));'} } }
  let soak = ss(1. - uBlood * .95, 1.18 - uBlood * .75, nz * .72 + nf * .34 + max(0., .35 - vP.y * .16) * uBlood);
  let meat = mix(vec3f(.20, .008, .006), vec3f(.46, .05, .035), nf) * (.55 + .8 * nz); diffuse = mix(diffuse, meat, w); let was = dot(diffuse, vec3f(.33)); let run = N(vec2f(vP.x * 9. + vP.z * 7., vP.y * 1.3)); diffuse = mix(diffuse, uBloodCol * (.10 + .26 * nf + .55 * min(was, .5)) * mix(.40, 1.1, ss(.35, .7, run)), soak * .86 * (1. - w)); gWet = max(w, soak * (.45 + .4 * ss(.4, .7, run))); gGore = w;${GPU.has('bleed') ? ' diffuse = mix(diffuse, mix(diffuse * vec3f(.42, .34, .34), vec3f(.030, .0014, .0012), hole * .9), w); { let k = runs * (1. - w); diffuse = mix(diffuse, uBloodCol * (.20 + .24 * nf), k * .94); gWet = max(gWet, k); }' : ''}
  gHoar = uIce * ss(.2, .75, nz * .6 + nf * .3 + uIce * .5); diffuse = mix(diffuse, vec3f(.42, .68, .92) * (.6 + .5 * nf), gHoar * .8);
  if (uGone > 0.) { let k = nz * .7 + nf * .3 - uGone * 1.15 + .02; if (k < 0.) { discard; } gGlow = ss(.10, 0., k); }
  ${o.flesh ? 'if (!front) { diffuse = meat * 1.15; gGore = 1.; gWet = 1.; }' : ''}
}` : ''}
${o.open ? 'if (!front) { diffuse = diffuse * .40 + vec3f(.0060, .0052, .0046); }' : ''}
  return vec4f(diffuse, alpha); }`;

const RM = (o, g, more) => `fn rm(r0: f32, m0: f32, ${STD}${more}) -> vec2f { var r = r0; var m = m0;
${g.rough || ''}
${g.metal || ''}
${o.gore ? `r = mix(r, mix(.42, ${GPU.has('flow') ? '.085' : '.17'}, gWet), gGore); m *= 1. - gGore;` : ''}
${o.wounds ? `{ let soft = 1. - ss(.22, .62, m); r = mix(max(r, .30), .80 + .16 * r, soft); }
  r = mix(r, mix(.86, uCoatM.y * (.65 + .6 * r), gRub), gCoat); m = mix(m, uCoatM.x * gRub, gCoat);
  r = mix(r, .22, gWet * .85); m *= 1. - gWet * .85; r = mix(r, .25, gHoar); m *= 1. - gHoar;` : ''}
${o.slime ? 'r = mix(r, .24 + .08 * gDome, gSlime); m *= 1. - gSlime;' : ''}
${o.open ? 'if (!front) { r = .94; m = 0.; }' : ''}
  return vec2f(r, m); }`;

const NRM = (o, g, more) => `fn nrm(n0: vec3f, ${STD}${more}) -> vec3f { var n = n0;
${g.normal || ''}
${o.wounds && GPU.has('bleed') ? '{ let hx = dpdx(gCut); let hy = dpdy(gCut); let sx = dpdx(pv); let sy = dpdy(pv); let r1 = cross(sy, n); let r2 = cross(n, sx); let det = dot(sx, r1); let up = sign(det) * (hx * r1 + hy * r2); if (abs(det) > 1e-12) { n = normalize(abs(det) * n - up * .014); } }' : ''}
${o.wounds ? '{ let own = -normalize(cross(dpdx(pv), dpdy(pv))); let off = dot(n, own); if (off < 0.) { n -= 2. * off * own; } }' : ''}
${o.ground ? 'n = normalize(mix(n, normalize((view * vec4f(normalize(vWN), 0.)).xyz), gGore * .75)); n = normalize(n + (view * vec4f(-gGoreN.x, 0., -gGoreN.y, 0.)).xyz * gGore);' : ''}
${o.slime ? 'n = normalize(n + (view * vec4f(gWobble, 0.)).xyz * .55);' : ''}
  return n; }`;

const FIN = (o, g, more) => `fn fin(dd0: vec3f, id0: vec3f, ds0: vec3f, sky0: vec3f, emissive0: vec3f, diffuse: vec3f, vAo: f32, nf: vec3f, ${STD}${more}) -> vec3f {
  var dd = dd0; var id = id0; var ds = ds0; var sky = sky0; var emissive = emissive0;
${o.ao ? '{ let av = mix(1., vAo, .85); id *= av * av; sky *= av; dd *= mix(.45, 1., av); ds *= mix(.4, 1., av); }' : ''}
${g.ao || ''}
${g.emissive || ''}
  var o = dd + id + ds + sky + emissive; let l = max3(ds);
${o.slime ? `{ let nv = abs(dot(nf, normalize(-pv))); let thin = pow(1. - nv, 2.2); let lit = min(1., dot(dd + id, vec3f(.33)) * 7. + .30); o -= gSlime * (sky * .74 + max(ds - vec3f(.22, .30, .34) * (1. - .72 * gDome), vec3f(0.)) * mix(.82, .96, gDome));
    o += gSlime * (vec3f(.006, .110, .220) * thin * mix(1.3, .5, gBone) * lit + vec3f(.004, .030, .055) * (.5 + gWobble.x)); o += gSlime * gEye * vec3f(1.2, 4.2, 5.2) * (.82 + .18 * sin(uTime * 5.3)); }` : ''}
${o.gore ? `{ let rip = N(vW.xz * 2.3 + vW.y) * .6 + N(vW.xz * 7.7) * .4;
    let keep = min(ds, vec3f(.16, .030, .026)) + vec3f(.95, .62, .56) * ${GPU.has('flow') ? 'ss(.9, 5., l) * (.30 + .70 * ss(.50, .72, rip)) * .85' : 'ss(2.2, 9., l) * ss(.62, .76, rip) * .55'}; let sl = max3(sky); let still = vec3f(.115, .0125, .0100) * min(1., sl * 1.6) + vec3f(.52, .36, .33) * ss(.10, .55, sl) * ss(.66, .80, rip) * .30; o += (keep - ds + still - sky) * gGore + vec3f(.050, .0016, .0012) * gGore;
    ${o.wounds ? '' : 'o *= mix(1., uBloodK, gGore);'} }
  ${o.ground ? '' : 'if (uBloodK < 1.) { let red = ss(4., 8., diffuse.r / max(.003, max(diffuse.g, diffuse.b))) * ss(.015, .05, diffuse.r) * (1. - gGore); o = max(o - (sky + ds * .6) * red, vec3f(0.)) * mix(vec3f(1.), vec3f(1.25, .55, .40), red); }'}` : ''}
${o.wounds ? `{ let keep = min(ds * vec3f(1., .42, .38), vec3f(.26, .075, .062)) + vec3f(.85, .58, .52) * ss(1.8, 9., l) * .55; o += (keep - ds - sky * vec3f(.45, .80, .82)) * gWet; }
  if (l > 1.1) { o -= ds * (1. - (1.1 + .45 * (1. - exp((1.1 - l) * .5))) / l) * (1. - gWet) * (1. - gSlime); }
  { let vv = normalize(-pv); let nv = dot(normalize(vn), vv); let ng = abs(dot(normalize(cross(dpdx(pv), dpdy(pv))), vv)); var fr = pow(max(0., 1. - abs(nv)), 3.6) * step(.0, vWN.y + .35) * (1. - ss(.28, .66, ng));
    ${o.open ? 'if (!front) { fr = 0.; o = max(o - sky - ds, vec3f(0.)) * .8; }' : ''}
    o += uLift * min(1., uRimK) * (.62 + .38 * vWN.y) * (1. - gWet * .5);
    o += uRim * uRimK * fr * (1. - gWet * .75) * (.28 + 1.18 * ss(-.24, .72, vWN.y));
    o += uTint * (fr * 1.6 + .12); o += uEdge * gGlow * 6.; o = mix(o, uFlash.rgb, uFlash.a * (.35 + .65 * fr)); }
  { let alive = clamp(uRimK, 0., 1.); let e = 1. - clamp(abs(dot(normalize(vn), normalize(-pv))), 0., 1.); var band = ss(.30, .88, e) * ss(-.10, .55, dot(normalize(vWN), uPopD));
    ${o.open ? 'if (!front) { band = 0.; }' : ''}
    let hl = dot(o, vec3f(.25, .6, .15)); let tall = ss(0., 1.5, vW.y); let key = ss(-.15, .85, dot(nf, vec3f(-.41, .62, .67))); let brake = 1. - ss(.20, .44, hl); let more = (uPop.z - 1.) * (key * (.55 + .90 * tall) * brake - .16 * (1. - key));
    let li = o / (diffuse + .06); let hot = ss(.55, .88, 1. - min(li.r, min(li.g, li.b)) / max(max3(li), .001)) * alive * (1. - ss(.45, 1., hl)); o = mix(o, diffuse * dot(li, vec3f(.25, .6, .15)) * 1.25, .38 * hot);
    o = max(vec3f(0.), mix(vec3f(hl), o, mix(uPop.y, 1. + (uPop.z - 1.) * (.12 + .30 * tall), alive))) * mix(uPop.x, 1. + more, alive) + uPopL * diffuse * key * (.25 + .75 * tall) * max(1. - ss(.06, .34, hl), .8 * hot * brake) * alive * (1. - .6 * gWet); o += uPopC * (diffuse * 1.6 + .10) * band * uPop.w * alive * (.15 + .85 * brake) * (1. - gWet * .5); }` : `{ let own = ss(.45, 1.6, max3(o)); let gl = dot(o, vec3f(.25, .6, .15)); o = mix(vec3f(gl), o, mix(uPop.y, 1., own)) * mix(mix(sqrt(uPop.x), uPop.x, ss(.004, .028, gl)) / (1. + (1. - uPop.x) * 10. * max(0., gl - .08)), 1., own); }`}
${g.out || ''}
  if (!(o.r + o.g + o.b < 1e5)) { o = vec3f(0.); } return o; }`;

const VUP = wgslFn('fn vUpOf(tUp: texture_2d<f32>, tUp_s: sampler, uUp: vec4f, w: vec2f, f: vec2f, far: f32) -> f32 { let uh = upOf(tUp, tUp_s, uUp, f); return uh.x + dot(clamp(w - f, vec2f(-far), vec2f(far)), uh.yz); }', [upOf]);
/** The creases of a thing. Phones hold them packed in light and alpha (squeeze.js), and three only looks for them in red and green. */
class Relief extends T.Node { static get type() { return 'Relief'; } constructor() { super('vec3'); } setup(b) { if (!b.material.normalMap?.ga) return materialNormal; const n = normalMap(materialReference('normalMap', 'texture'), materialReference('normalScale', 'vec2')); n.unpackNormalMode = T.NormalGAPacking; return n; } }
const mine = (name, type, i) => reference('material.userData.u.' + name + '.value' + (i === undefined ? '' : '.' + i), type);      // from the thing's own material, not from the one that is drawing: the shadow's pass draws with a material of its own and takes our points along
const TYPE = (v) => typeof v === 'number' ? ['f32', 'float'] : v.isVector2 ? ['vec2f', 'vec2'] : v.isVector3 ? ['vec3f', 'vec3'] : v.isColor ? ['vec3f', 'color'] : v.isVector4 ? ['vec4f', 'vec4'] : v.isMatrix4 ? ['mat4x4f', 'mat4'] : v.isMatrix3 ? ['mat3x3f', 'mat3'] : null;

/** The matrix of this copy of a thing that is drawn many times at once (three keeps its own to itself); of a thing alone: nothing. One for each herd, found when its shader is built. */
const INST = new WeakMap();
class Inst extends T.Node {
  constructor() { super('mat4'); }
  setup(builder) {
    const o = builder.object, im = o.isInstancedMesh && o.instanceMatrix; if (!im) return mat4(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1); if (Object.keys(o.geometry.attributes).length + 1 + (o.instanceColor ? 1 : 0) <= 8) return referenceAttribute('instanceMatrix', 'mat4'); /* the same question three asks (canReferenceInstanceData): where it finds the copies by name, the shader is shared by every herd of the kind, and may not hold the copies of one */ let n = INST.get(im); if (n) return n; const count = Math.max(im.count, 1);
    if (count * 64 <= builder.getUniformBufferLimit()) n = buffer(im.array, 'mat4', count).element(instanceIndex); else { const f = im.usage === T.DynamicDrawUsage ? instancedDynamicBufferAttribute : instancedBufferAttribute; n = mat4(...[0, 4, 8, 12].map((at) => f(new T.InterleavedBufferAttribute(im, 4, at)))); }
    INST.set(im, n); return n;
  }
}

/** The matrix of a copy the card has chosen itself (cull.js): it lies there row by row. */
const chosen = () => { const [a, b, c] = ['i0', 'i1', 'i2'].map((n) => attribute(n, 'vec4')); return mat4(vec4(a.x, b.x, c.x, 0), vec4(a.y, b.y, c.y, 0), vec4(a.z, b.z, c.z, 0), vec4(a.w, b.w, c.w, 1)); };
/** A holder that is the same for everything drawn in a picture stands in the uniforms all share: sent once, and not once for every thing. */
const world = (h) => { const n = node(h); if (n.isUniformNode && !n.isTextureNode) n.setGroup(renderGroup); return n; };

/** How the bones have turned this point of a skin (three's skinMatrix, which it keeps to itself); of what has no bones: nothing. */
class Skin extends T.Node {
  constructor() { super('mat3'); }
  setup(builder) { const o = builder.object; if (!o.isSkinnedMesh) return mat3(1, 0, 0, 0, 1, 0, 0, 0, 1); const B = referenceBuffer('skeleton.boneMatrices', 'mat4', o.skeleton.bones.length, o), i = attribute('skinIndex', 'uvec4'), w = attribute('skinWeight', 'vec4'); return mat3(reference('bindMatrixInverse', 'mat4', o).mul(B.element(i.x).mul(w.x).add(B.element(i.y).mul(w.y)).add(B.element(i.z).mul(w.z)).add(B.element(i.w).mul(w.w))).mul(reference('bindMatrix', 'mat4', o))); }
}

/** The heights a geometry brings along (`up: 'own'`); what brings none stands at nought. */
class Own extends T.Node { constructor() { super('vec3'); } setup(builder) { return builder.geometry?.hasAttribute('up') ? attribute('up', 'vec3') : vec3(0); } }

/** The lamps of the grid: every pixel looks at its own cell. */
class Grid extends T.LightingNode {
  constructor(tiers, wrap, vWN) { super(); this.tiers = tiers; this.wrap = wrap; this.vWN = vWN; }
  setup(builder) {
    const R = builder.context.reflectedLight, tG = node(WORLD.tGrid), tL = node(WORLD.tLights), uGrid = world(WORLD.uGrid), gc = positionWorld.xz.sub(uGrid.xy).div(uGrid.w).toVar(), wn = this.vWN.normalize().toVar();
    if (CAST.on) this.dim = float(1).toVar('lampDim');                                                    // what a lamp fills a corner with by way of the walls is missing in its shadow too: the light from all sides is weaker there
    If(gc.x.greaterThanEqual(0).and(gc.y.greaterThanEqual(0)).and(gc.x.lessThan(uGrid.z)).and(gc.y.lessThan(uGrid.z)), () => {
      const d0 = vec3(R.directDiffuse).toVar(), s0 = vec3(R.directSpecular).toVar(), Es = float(0).toVar();
      const shadow = (col, own, w) => {                                                                   // the few whose light is stopped by what stands in it (cast.js). Of a wall seen from within its back the other side counts
        const cut = (slot, k) => { const c = CAST.cut({ t: CAST.map, s: CAST.comp, E: CAST.at.element(slot), o: slot.mul(5), k, w: positionWorld, n: wn.mul(select(frontFacing, float(1), float(-1))) }).toVar(); col.mulAssign(c); this.dim.mulAssign(c.oneMinus().mul(w).mul(CAST.deep).oneMinus()); };
        const c = LAMPS.lamps.element(own.add(2)).toVar(); If(c.x.greaterThan(.5), () => cut(int(c.x).sub(1), c.y));
      };
      const one = (a, b, own) => {
        const d = a.xyz.sub(positionWorld).toVar(), r2 = d.dot(d).toVar(), q = r2.mul(a.w).mul(a.w).toVar();
        If(q.lessThan(1), () => {                                                                         // a.w = 1 / radius
          const w = q.oneMinus(), col = b.rgb.mul(w.mul(w).div(r2.mul(b.w).add(1))).toVar(), L = d.div(r2.max(1e-4).sqrt()).toVar(), nl = L.dot(wn).toVar();
          if (CAST.on) shadow(col, own, w);
          Es.addAssign(max(col.r, max(col.g, col.b)).mul(nl.max(0)));
          if (this.wrap) R.indirectDiffuse.addAssign(col.mul(diffuseColor.rgb).mul(float(.5).sub(nl.abs()).max(0)).mul(.22));
          builder.lightsNode.setupDirectLight(builder, this, { lightDirection: cameraViewMatrix.mul(vec4(L, 0)).xyz.normalize(), lightColor: col });
        });
      };
      if (LAMPS.on) {                                                                                     // the card has sorted them (cluster.js): all of this cell
        const o = int(gc.y).mul(int(uGrid.z)).add(int(gc.x)).mul(LAMPS.cap + 1).toVar(), n = int(LAMPS.cells.element(o)).toVar();
        Loop(n, ({ i: j }) => { const i = int(LAMPS.cells.element(o.add(j).add(1))).mul(ROW).toVar(); one(LAMPS.lamps.element(i).toVar(), LAMPS.lamps.element(i.add(1)).toVar(), i); });
      } else Loop(this.tiers, ({ i: k }) => {
        const ids = tG.load(ivec2(int(gc.x), int(gc.y).add(k.mul(int(uGrid.z))))).mul(255).add(.5).floor().toVar();
        Loop(4, ({ i: j }) => { const id = int(ids.element(j)).toVar(); If(id.equal(0), () => { Break(); }); one(tL.load(ivec2(id.sub(1), 0)).toVar(), tL.load(ivec2(id.sub(1), 1)).toVar(), id); });
      });
      const knee = float(1).div(Es.sub(2.2).max(0).mul(.20).add(1)).toVar(); R.directDiffuse.assign(mix(d0, R.directDiffuse, knee)); R.directSpecular.assign(mix(s0, R.directSpecular, knee.sqrt()));
    });
  }
}

/** three's physical model, and after it what surface.js does after it. */
class Model extends T.PhysicalLightingModel {
  constructor(k) { super(); this.k = k; }
  finish(builder) { super.finish(builder); const { k } = this, C = builder.context, R = C.reflectedLight; C.outgoingLight.assign(k.fin({ dd0: R.directDiffuse, id0: k.grid?.dim ? R.indirectDiffuse.mul(k.grid.dim) : R.indirectDiffuse, ds0: R.directSpecular, sky0: k.grid?.dim ? R.indirectSpecular.mul(k.grid.dim) : R.indirectSpecular, emissive0: materialEmissive, diffuse: diffuseColor.rgb, vAo: k.ao, nf: normalView, ...k.args })); }
}

const NONE = vec3(0);      // one for all of them: with a nought of its own every material passed for a kind of its own, and its shader was written again
const KINDS = new Map(), OWED = new Set(), HOOKS = ['map', 'rough', 'metal', 'normal', 'aoFrag', 'emissive', 'out', 'vert', 'vertHead', 'head', 'patch'];
function kind(key, o, U) {
  let k = KINDS.get(key); if (k) return k; const g = o.gpu || {}, vWN = varying(modelWorldMatrix.mul(vec4(normalLocal, 0)).xyz, 'vWN');
  if (!o.gpu && HOOKS.some((h) => o[h]) && !OWED.has(key)) { OWED.add(key); console.warn('WebGPU: no twin yet for the surface "' + key + '" (' + HOOKS.filter((h) => o[h]).join(', ') + ')'); }
  const args = { vW: positionWorld, vWN, vP: varying(positionGeometry, 'vP'), pv: positionView, vn: normalViewGeometry, fc: screenCoordinate.xy, front: frontFacing, view: cameraViewMatrix, ...tex('tGore', WORLD.tGore), ...tex('tNoise', WORLD.tNoise) };
  const inst = o.cull ? chosen() : nodeObject(new Inst()); args.LIB = LIB; args.inst = inst;
  { const foot = modelWorldMatrix.mul(inst.mul(vec4(0, 0, 0, 1))).xz, own = nodeObject(new Own()); args.uUp = world(UP.uUp); args.vUp = varying(o.up === 'own' ? own.x.add(own.yz.dot(positionWorld.xz.sub(foot))) : VUP({ ...tex('tUp', UP.tUp), uUp: args.uUp, w: positionWorld.xz, f: g.up ? g.up(tsl, args) : foot, far: float(o.far ? 1e4 : 1.2) }), 'vUp'); }
  for (const n of ['uGore', 'uTime', 'uFade', 'uWet', 'uHero', 'uEye', 'uBloodCol', 'uBloodK', 'uRim', 'uLift', 'uPop', 'uPopC', 'uPopD', 'uPopL']) args[n] = world(WORLD[n]);
  Object.assign(args, o.wounds ? { w0: mine('uWound', 'vec4', 0), w1: mine('uWound', 'vec4', 1), w2: mine('uWound', 'vec4', 2), w3: mine('uWound', 'vec4', 3), b0: mine('uBled', 'vec4', 0), b1: mine('uBled', 'vec4', 1), b2: mine('uBled', 'vec4', 2), b3: mine('uBled', 'vec4', 3), uBlood: mine('uBlood', 'float'), uIce: mine('uIce', 'float'), uGone: mine('uGone', 'float'), uCoat: mine('uCoat', 'vec4'), uCoat2: mine('uCoat2', 'vec4'), uCoatM: mine('uCoatM', 'vec3'), uFlash: mine('uFlash', 'vec4'), uTint: mine('uTint', 'color'), uEdge: mine('uEdge', 'color'), uRimK: mine('uRimK', 'float') }
    : { w0: vec4(0), w1: vec4(0), w2: vec4(0), w3: vec4(0), b0: vec4(0), b1: vec4(0), b2: vec4(0), b3: vec4(0), uBlood: float(0), uIce: float(0), uGone: float(0), uCoat: vec4(0), uCoat2: vec4(0), uCoatM: vec3(0, 1, 3), uFlash: vec4(0), uTint: vec3(0), uEdge: vec3(0), uRimK: float(1) });
  let more = '', moreV = ''; const argsV = {};
  if (o.slime) { args.uSkull = mine('uSkull', 'vec3'); args.vRd = varying(transpose(nodeObject(new Skin())).mul(transpose(mat3(modelWorldMatrix)).mul(positionWorld.add(vec3(0, args.vUp, 0)).sub(cameraPosition))), 'vRd'); more += ', uSkull: vec3f, vRd: vec3f'; }      // the way the eye looks, as the body sees it that has not moved                                                              // what this kind was given beyond the usual: its uniforms by their own names, and what it works out for each point
  if (o.gpu) for (const n in U) { if (n in args || n === 'uWound' || n === 'uBled' || n === 'uSkull') continue; const h = U[n], v = h.value, w = WORLD[n] === h || h.world; if (v === null || v?.isTexture) { const t = w ? node(h) : mine(n, 'texture'); args[n] = t; args[n + '_s'] = sampler(t); more += `, ${n}: texture_2d<f32>, ${n}_s: sampler`; } else { const ty = TYPE(v); if (!ty) continue; args[n] = argsV[n] = w ? world(h) : mine(n, ty[1]); more += `, ${n}: ${ty[0]}`; if (n !== 'uBreath') moreV += `, ${n}: ${ty[0]}`; } }      // uBreath: `moved` below has it always; said twice, the shader is refused (what sways and also glows with the heart)
  for (const n in g.vary || {}) { const v = g.vary[n](tsl, args); args[n] = v; more += `, ${n}: ${v.wgsl || 'vec4f'}`; }
  delete args.LIB; delete args.inst; let pos = g.pos ? g.pos(tsl, args) : null;
  if (g.vert) { let ap = ''; const aa = {}, WG = { float: 'f32', vec2: 'vec2f', vec3: 'vec3f', vec4: 'vec4f' }; for (const n in g.attrs || {}) { ap += `, ${n}: ${WG[g.attrs[n]]}`; aa[n] = attribute(n, g.attrs[n]); }
    const moved = wgslFn(`fn moved(position: vec3f, inst: mat4x4f, modelMatrix: mat4x4f, uTime: f32, uHero: vec3f, uEye: vec3f, uUp: vec4f, uBreath: vec4f${ap}${moreV}) -> vec3f { var transformed = position;\n{ ${g.vert} }\n  return transformed; }`, [...LIB, ...(g.head ? [code(short(g.head))] : [])])({ position: positionGeometry, inst, modelMatrix: modelWorldMatrix, uTime: args.uTime, uHero: args.uHero, uEye: args.uEye, uUp: args.uUp, uBreath: world(WORLD.uBreath), ...aa, ...argsV });
    pos = o.cull ? inst.mul(vec4(moved, 1)).xyz : positionLocal.add(mat3(inst).mul(moved.sub(positionGeometry))); }
  const inc = [...LIB, n1, gore, bayer, max3, lin, GLOBALS, ...(o.wounds && GPU.has('bleed') ? [BLED] : []), ...(o.slime ? [SKULL] : []), ...(g.head ? [code(short(g.head))] : [])], fn = (src) => wgslFn(short(src), inc);
  const P = fn(PRE(o, g, more))({ base: materialColor, ...args }).toVar('surfP'), rm = fn(RM(o, g, more))({ r0: materialRoughness, m0: materialMetalness, ...args }).toVar('surfRM');
  k = { o, args, inst, colorNode: P, roughnessNode: rm.x, metalnessNode: rm.y, normalNode: o.wounds || o.ground || o.slime || g.normal ? fn(NRM(o, g, more))({ n0: nodeObject(new Relief()), ...args }) : nodeObject(new Relief()), positionNode: pos, lift: () => modelViewMatrix.mul(positionLocal).xyz.add(mat3(cameraViewMatrix).mul(vec3(0, args.vUp, 0))), fin: fn(FIN(o, g, more)), ao: o.ao ? varying(attribute('ao', 'float'), 'vAo') : float(1), grid: o.grid ? new Grid(o.grid, o.wrap, vWN) : null };
  KINDS.set(key, k); return k;
}

/** The twin of lifted() in lift.js: a material of three's own goes up, all of it, by the height of the ground under its foot. */
export function lifted(mat) { const inst = nodeObject(new Inst()), h = upOf({ ...tex('tUp', UP.tUp), uUp: node(UP.uUp), p: modelWorldMatrix.mul(inst.mul(vec4(0, 0, 0, 1))).xz }).x; mat.setupPositionView = () => modelViewMatrix.mul(positionLocal).xyz.add(mat3(cameraViewMatrix).mul(vec3(0, h, 0))); return mat; }

/** Called by surface() in place of its onBeforeCompile. The material stays the plain one the game made; three makes the node material from it and takes these with it. */
export function surface(mat, o, key) {
  const k = kind(key, o, mat.userData.u); mat.colorNode = k.colorNode; mat.roughnessNode = k.roughnessNode; mat.metalnessNode = k.metalnessNode; if (k.normalNode) mat.normalNode = k.normalNode; if (k.positionNode) mat.positionNode = k.positionNode; mat.emissiveNode = NONE;      // what glows is added in `fin`, where the GLSL has it
  mat.setupLightingModel = () => new Model(k); mat.setupPositionView = k.lift;
  if (o.cull) mat.setupPosition = function (builder) { normalLocal.assign(transformNormal(normalLocal, k.inst)); if (builder.hasGeometryAttribute('tangent')) tangentLocal.assign(mat3(k.inst).mul(tangentLocal)); return T.NodeMaterial.prototype.setupPosition.call(this, builder); };      // what three does itself for an InstancedMesh
  if (k.grid) mat.setupMaterialLightings = function (builder) { const a = T.MeshStandardNodeMaterial.prototype.setupMaterialLightings.call(this, builder); a.push(k.grid); return a; };
  return mat;
}
