// The title: VELSCOUR 2, sculpted (tools/forge/logo.py), wet, and looking back at you. It has its own small renderer, so it can be up and
// bleeding while the temple is still being built, and is thrown away whole when the player goes in.
import * as THREE from 'three';
import { loadGLB, bitmap } from '../core/glb.js';
import { Bleed, REACH, blood } from './bleed.js';

const V3 = THREE.Vector3, UP = new V3(0, 1, 0), VA = new V3(), VB = new V3(), rnd = (a, b) => a + Math.random() * (b - a), ease = (t) => t * t * (3 - 2 * t);
/** A place and three directions: from a to b, towards `pole`, and across. */
const frame = (a, b, pole) => { const x = new V3().subVectors(b, a).normalize(), y = pole.clone().addScaledVector(x, -pole.dot(x)).normalize(); return new THREE.Matrix4().makeBasis(x, y, new V3().crossVectors(x, y)).setPosition(a); };
const NOISE = /* glsl */`
uniform sampler2D tN; float n2(vec2 p){ return texture2D(tN, p).r; } float h1(float x){ return fract(sin(x * 127.1) * 43758.5453); }
// Blood on the move: in every narrow column a bead crawls down, slows, gathers, runs on, and leaves the way behind it wet. x = wet, y = how thick, z = lean of the surface
vec3 run(vec2 p, float w, float sp, float seed){
  p.x += .020 * (n2(vec2(p.x * .5, p.y * .16) + seed) - .5) + .012 * sin(p.y * 5. + seed); float c = floor(p.x / w), r = h1(c + seed), x = fract(p.x / w) - .34 - .32 * r, T = uT * sp * (.45 + r) + r * 19. + seed, k = floor(T), f = fract(T), s = h1(c * 3.1 + k * 17.7 + seed);
  if (s > .42 + uGush * .5) return vec3(0.); float s2 = h1(c * 5.3 + k * 9.1 + seed), top = mix(1.45, -1.9, s2), go = f + .035 * sin(f * 26.), head = top - go * (1.0 + 1.6 * r), d = p.y - head, up = top - p.y; if (up < 0. || d < -.05) return vec3(0.);
  float bead = exp(-676. * d * d), wd = mix(.125 + .075 * s2, .36, bead) * (.86 + .34 * sin(p.y * 11. + r * 40.) * sin(p.y * 4.3 + r * 90.)) * smoothstep(0., .14, up + .02), fade = 1. - smoothstep(.72, 1., f), a = smoothstep(wd, wd * .55, abs(x)) * smoothstep(-.035, -.012, d - .045 * min(1.5, x * x / (wd * wd))); return vec3(a, (1. - pow(abs(x) / wd, 2.)) * a * (.35 + bead), x / wd) * vec3(fade, fade, 1.);
}`;

/** Every point knows what it belongs to: 0 the word, 1 the ring, 2 the 2, 3 its heart, 4 and 5 the arms, 6 the chain on the shackle, 7 the eye's lids (they move with the eye). uPt: how far that part has moved and turned (about uPv), and how tight its muscles are. On an upright phone all but the word stands uBig.x times larger. */
const MOVE = /* glsl */`attribute float aK; uniform vec4 uPt[7]; uniform vec2 uPv[7], uBig; uniform vec3 uHt;
vec3 part(vec3 p, int i){ vec4 a = uPt[i]; vec2 q = p.xy - uPv[i]; float c = cos(a.z), s = sin(a.z); return vec3(uPv[i] + vec2(q.x * c - q.y * s, q.x * s + q.y * c) + a.xy, p.z); }
vec3 moved(vec3 p){ int w = int(aK / 32. + .01); if (w > 6) return p; vec3 o = w == 6 ? part(part(p, 6), 5) : part(p, w); if (w == 3) o = mix(part(p, 2), o, smoothstep(.62, .34, length((position - uHt) * vec3(1., .85, .6)))); if (w > 0) o = vec3(o.x, o.y - uBig.y, o.z) * uBig.x + vec3(0., uBig.y, 0.); return o; }`;
/** The one material the whole sculpture wears: bone, meat, iron and blood, told apart by what the sculptor wrote on it. */
function gore(U, low) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 1, metalness: 1, side: low ? 0 : 2 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
${MOVE} attribute float aO; varying vec4 vK; varying vec3 vP, vM, vS; varying float vO, vB, vTwo, vD; uniform float uBeat, uT, uFs; uniform mat3 uNM;`).replace('#include <begin_vertex>', `int who = int(aK / 32. + .01); float ak = aK - float(who) * 32., kk = floor(ak / 2. + .01); vB = ak - kk * 2.; vTwo = float(who == 2); vK = vec4(kk == 0., kk == 1., kk == 2., kk == 3.); vS = vec3(kk == 4., kk == 5., kk == 6.); vP = position; vM = who == 7 ? inverse(uNM) * normalMatrix * normal : normal; vO = aO; vec3 transformed = position + normal * vK.y * (.010 * uBeat + .003 * sin(uT * 2.3 + position.x * 5. + position.y * 7.)); if (who == 3) transformed += (position - uHt) * smoothstep(.46, .26, length((position - uHt) * vec3(1., .85, .6))) * (.11 * uBeat - .02) * vec3(1., .55, 1.); transformed = moved(transformed); vD = (who > 0 && who < 7 ? (transformed.y - uBig.y) / uBig.x + uBig.y : transformed.y) - uFs;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vK; varying vec3 vP, vM, vS; varying float vO, vB, vTwo, vD; uniform sampler2D tR, tK; uniform vec4 uBox; uniform float uT, uGush, uBeat, uFs, uMir; uniform mat3 uNM; uniform sampler2D tF, tFi; float gWet, gMeat, gBone, gIron, gAO; vec3 gN;
${NOISE}`).replace('#include <map_fragment>', `
 vec3 N = normalize(vM); vec2 uv = vec2((vP.x - uBox.x) / (uBox.y - uBox.x), (uBox.w - vP.y) / (uBox.w - uBox.z)); float b = vB > .5 ? smoothstep(.02, .30, N.z) : 0.; float kt = max(.001, dot(vK, vec4(1.)) + dot(vS, vec3(1.))); vec4 K = vK / kt; vec3 Sk = vS / kt * (1. - b);
 vec3 a = texture2D(tR, uv).xyz, k = texture2D(tK, uv).xyz, bn = vec3(a.xy * 2. - 1., 0.); bn.z = sqrt(max(.05, 1. - dot(bn.xy, bn.xy))); gAO = vO * mix(1., a.z, b); float fat = 0., old = k.z;
 gBone = mix(K.x, smoothstep(.10, .24, k.x), b); gMeat = mix(K.y, smoothstep(.2, .45, k.y) * (1. - gBone), b); gWet = mix(K.w, k.z, b); gWet = max(gWet, smoothstep(.50, .06, vD + .30 * (n2(vec2(vP.x * 1.7, vP.y * .35)) - .5)) * (1. - .85 * K.x * (1. - b))); if (b < .5) gWet = max(gWet, K.x * smoothstep(.60, .30, gAO + .5 * (n2(vP.xy * 1.9) - .5))); gIron = clamp(1. - gBone - gMeat - gWet - dot(Sk, vec3(1.)), 0., 1.); float crack = b * gBone * (1. - smoothstep(.45, .98, k.x)); fat = mix(smoothstep(.55, .8, n2(vP.xy * .9)) * .22, smoothstep(.58, .95, k.y), b);
 vec2 q = abs(N.z) > .5 ? vP.xy : abs(N.x) > abs(N.y) ? vP.zy : vP.xz; float lo = n2(q * .23), mi = n2(q * 1.1 + .3), hi = n2(q * 4.3 + .7), fb = mix(n2(vec2(q.x * 3.2, q.y * .5) + mi * .2), mi, vTwo); gN = normalize(mix(N, bn, b)); vec2 dt = vec2(n2(q * 4.3 + .7 + vec2(.004, 0.)) - hi, n2(q * 4.3 + .7 + vec2(0., .004)) - hi);
 vec3 bone = mix(vec3(.42, .31, .17), vec3(.81, .76, .62), smoothstep(.15, .85, mi * .5 + lo * .5)) * (.62 + .5 * hi); bone = mix(bone, vec3(.20, .055, .025), crack * .92); bone = mix(bone, vec3(.33, .10, .045), smoothstep(.45, .75, lo + .25 * (mi - .5)) * .42 + (1. - gAO) * .75);
 vec3 meat = mix(vec3(.060, .002, .004), vec3(.202, .010, .014), smoothstep(.2, .8, fb * .6 + mi * .4)); meat = mix(meat, vec3(.60, .30, .18), fat * .55 * smoothstep(.3, .7, hi + .2)); meat = mix(meat, vec3(.055, .0, .018), smoothstep(.5, .8, lo) * .6); meat *= mix(1., mix(.22, 1., smoothstep(.50, .90, a.z)), vTwo * b);
 vec3 iron = mix(vec3(.012, .011, .012), vec3(.034, .031, .032), smoothstep(.30, .8, hi * .4 + mi * .6)); float rust = smoothstep(.50, .82, mi * .40 + lo * .15 + hi * .45 + (1. - gAO) * .26); iron = mix(iron, vec3(.032, .011, .006), rust * .75); iron += vec3(.030, .029, .031) * smoothstep(.55, .95, hi) * (1. - rust) * smoothstep(.6, .95, gAO); // dead skin: grey, bruised at the joints, filthy; fat; a vein
 vec3 skin = mix(vec3(.235, .185, .170), vec3(.105, .062, .088), smoothstep(.42, .78, lo * .6 + mi * .5)); skin = mix(skin, vec3(.36, .31, .27), smoothstep(.72, 1., gAO) * smoothstep(.45, .8, mi) * .6) * (.62 + .55 * hi); skin = mix(skin, vec3(.050, .010, .014), smoothstep(.85, .45, gAO) * .85); vec3 grease = mix(vec3(.30, .10, .045), vec3(.50, .31, .13), smoothstep(.25, .7, hi * .6 + mi * .4)), vessel = vec3(.030, .022, .060);
 // blood that has dried where it always runs, and blood that is running now
 vec3 r1 = vec3(0.), r2 = r1; if (uMir < .5) { r1 = run(vP.xy, .105, .085, 0.); r2 = run(vP.xy + 3.7, .062, .13, 5.); } float down = smoothstep(-.35, .15, N.z + .3); down *= (1. - .85 * gMeat * b) * (1. - vTwo) * (1. - (1. - b) * (K.x + K.z)); gWet = max(gWet, (1. - b) * K.z * .8 * smoothstep(.70, .98, n2(q * .42 + .2) * .8 + hi * .30)); r1 *= vec3(down, down, 1.); r2 *= vec3(down * .9, down * .9, 1.); float live = max(r1.x, r2.x), th = max(r1.y, r2.y), lean = r1.y > r2.y ? r1.z : r2.z;
 // and what runs to the places where it lets go: tFi says which place this spot feeds, tF where that is and how much is on its way
 float id = floor(texture2D(tFi, uv).r * 255. + .5); if (id > .5 && vTwo < .5) { vec4 F = texture2D(tF, vec2((id - .5) / 128., .5)); float u = vP.y - F.y, ln = .34 + .62 * F.w, sd = fract(id * .618), x = vP.x - F.x - .075 * (n2(vec2(u * .55 + sd * 3., sd)) - .5) * smoothstep(0., .25, u); float pu = pow(.5 + .5 * sin(6.2832 * (u * 2.1 + uT * .55 + sd)), 4.), w = (.013 + .016 * F.w) * (1. + 1.3 * exp(-max(0., u) * 16.) + .35 * pu) * (1. - .5 * smoothstep(0., ln, u)), a = smoothstep(w, w * .62, abs(x)) * smoothstep(-.07, -.03, u) * smoothstep(ln, ln * .72, u) * smoothstep(-.5, .1, N.z) * mix(1., step(.5, fract(id * .382)), gBone * b); if (a > live * .5) { live = max(live, a); th = max(th, (1. - pow(min(1., abs(x) / w), 2.)) * a * (.55 + .5 * pu * F.z)); lean = clamp(x / w, -1., 1.); } } gWet = max(gWet, live); gWet = max(gWet, Sk.x * smoothstep(.46, .74, n2(vec2(q.x * 1.9, q.y * .40) + .13) * .62 + hi * .22 + lo * .16 + (1. - gAO) * .42)); float d0 = mix(smoothstep(.12, .55, gWet), smoothstep(.10, .95, gWet), Sk.x);
 vec3 blood = mix(vec3(.120, .001, .002), vec3(.030, .0, .002), clamp(old * (1. - live) * (.35 + mi), 0., 1.) * .6 + th * .35); blood = mix(blood, vec3(.118, .002, .003), gMeat * .8); blood = mix(blood, vec3(.018, .0, .001), b * gBone * (1. - live) * (1. - smoothstep(.58, .80, old)) * .75); vec3 col = bone * gBone + meat * gMeat + iron * gIron + skin * Sk.x + grease * Sk.y + vessel * Sk.z; col = mix(col, blood, d0 * mix(.94, .80, gMeat)); col = mix(col, vec3(.052, .0006, .0010), smoothstep(.20, .0, vD) * .94); diffuseColor.rgb = col;
 gN = normalize(gN + vec3(-dt * (3.4 * gBone + 2.2 * gMeat + 3. * gIron + 2.6 * Sk.x + 1.5 * Sk.y) * (1. - d0 * .8), 0.) + vec3(lean * th * .85, 0., 0.) * d0);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(gBone * (.50 + .22 * mi) + gMeat * mix(.24, .40, hi) + gIron * mix(.36, .72, rust) + Sk.x * mix(.38, .60, hi) + Sk.y * .28 + Sk.z * .22, .085 + .10 * old * (1. - live), d0); vec3 bend = max(abs(dFdx(gN)), abs(dFdy(gN))); roughnessFactor = min(1., sqrt(roughnessFactor * roughnessFactor + min(.22, dot(bend, bend) * .55)));      // where the surface turns within a pixel it cannot glitter\n').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gIron * (1. - rust * .8) * (1. - d0) * .8;')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(uNM * gN); if (!gl_FrontFacing && vB < .5) normal = -normal;').replace('#include <aomap_fragment>', 'float ambientOcclusion = mix(1., gAO, .92); reflectedLight.indirectDiffuse *= ambientOcclusion; reflectedLight.indirectSpecular *= smoothstep(.0, .75, ambientOcclusion); reflectedLight.directDiffuse *= mix(1., ambientOcclusion, .55); reflectedLight.directSpecular *= smoothstep(.05, .55, ambientOcclusion);')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = (vec3(.30, .006, .004) * gMeat * (1. - d0) * (.05 + .22 * uBeat) + vec3(.55, .02, .0) * crack * (.08 + .30 * uBeat)) * gAO;');
  };
  return m;
}
// Original files in the offline cache have 32-bit indices and no indexBytes.
function faces(buffer, offset, info) {
  const Index = info.indexBytes === 2 ? Uint16Array : Uint32Array;
  return new THREE.BufferAttribute(new Index(buffer, offset, info.tris * 3), 1);
}

/** The two arms wear their own paint (tools/forge/title_arms.py): the Barbarian's, ruined. Each point follows the hand, the forearm and the upper arm by its own shares; the fourth share is how loosely it hangs. */
const LIMB = /* glsl */`attribute vec4 aW; attribute vec2 aI; uniform mat4 uAM[6]; uniform vec4 uPt[7]; uniform vec2 uBig; uniform float uT, uBeat; uniform vec3 uSw[2]; uniform vec4 uGr[2];
mat4 bone(){ int i = int(aI.x + .1) * 3; return (uAM[i] * aW.x + uAM[i + 1] * aW.y + uAM[i + 2] * aW.z) / max(.001, aW.x + aW.y + aW.z); }
vec3 grip(vec3 p, vec4 h, float a){ vec2 o = normalize(h.xy - vec2(0., -.62)); vec3 x = vec3(o.y, -o.x, 0.), q = p - h.xyz; float c = cos(a), s = sin(a); return h.xyz + q * c + cross(x, q) * s + x * dot(x, q) * (1. - c); }      // the fingers close round the iron, each point by its share
vec3 limb(mat4 B){ int n = int(aI.x + .1); float own = step(.99, aW.x), sw = aW.w * (1. - own), i = aI.x, k = uPt[4 + int(i + .1)].w, l = dot(aW.yz, vec2(1.)); vec3 p = position + normal * (aI.y * (.007 * uBeat + .004 * sin(uT * 2.1 + position.y * 9. + i * 2.)) + l * (1. - sw) * .010 * k * smoothstep(.0, .5, l)); if (own * aW.w > 0.) p = grip(p, uGr[n], uGr[n].w * aW.w); p = (B * vec4(p, 1.)).xyz; p.x += sw * (mix(uSw[n].x, uSw[n].y, sw) + .020 * sin(uT * 1.7 + position.x * 7. + position.z * 9.)); p.z += sw * .5 * uSw[n].z; return vec3(p.x, p.y - uBig.y, p.z) * uBig.x + vec3(0., uBig.y, 0.); }`;
function hide(U, T) {
  const m = new THREE.MeshPhysicalMaterial({ map: T[0], normalMap: T[1], roughnessMap: T[2], metalnessMap: T[2], roughness: 1, metalness: 1, color: new THREE.Color(1.22, 1.16, 1.10), side: 2 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${LIMB} attribute float aO; varying vec3 vP, vM; varying float vO, vD; uniform float uFs;`).replace('#include <beginnormal_vertex>', 'mat4 B = bone(); vec3 objectNormal = mat3(B) * normal;\n#ifdef USE_TANGENT\nvec3 objectTangent = mat3(B) * tangent.xyz;\n#endif').replace('#include <begin_vertex>', 'vec3 transformed = limb(B); vP = position; vM = normal; vO = aO; vD = (transformed.y - uBig.y) / uBig.x + uBig.y - uFs;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vP, vM; varying float vO, vD; uniform float uT, uGush, uBeat, uMir, uFs; float gW, gRaw, gL, low;\n${NOISE}`).replace('#include <map_fragment>', `#include <map_fragment>
 vec3 c = diffuseColor.rgb; gRaw = smoothstep(.05, .20, c.r - 2.6 * c.g) * step(c.g, .2); float mi = n2(vP.xy * 1.1 + vP.z), hi = n2(vP.xy * 4.3 + .7), l = 0., th = 0.; gL = 0.; if (uMir < .5) { float dr = .024 * sin(vP.y * 7.3 + vP.x * 3.) + .013 * sin(vP.y * 17. + vP.x * 9.) + .035 * vM.x; vec3 r1 = run(vP.xy + vec2(vP.z * .4 + dr, 0.), .17, .10, 2.), r2 = run(vP.xy + vec2(1.7 + dr, 1.7), .125, .15, 7.); float f = smoothstep(-.3, .25, vM.z + .25); l = max(r1.x, r2.x) * f; th = max(r1.y, r2.y) * f; gL = r1.y > r2.y ? r1.z : r2.z; }
 low = smoothstep(.17, .10, vP.y - uFs + .20 * (n2(vec2(vP.x * 2.3 + vP.z, vP.y * .9)) - .5) + .16 * (n2(vec2(vP.x * 7.1 - vP.z * 3., vP.y * 1.7 + 4.)) - .5) + .07 * (n2(vP.xy * 17. + vP.z * 9.) - .5)); gW = clamp(max(l, low), 0., 1.); vec3 bl = mix(vec3(.170, .003, .003), vec3(.026, .0, .001), clamp(th * 1.3 * (.6 + .8 * hi) + low * .5 * mi, 0., 1.)); c = mix(c, bl, smoothstep(.12, .6, gW) * .90); c = mix(c, vec3(.052, .0006, .0010), smoothstep(.13, .02, vD) * .96); diffuseColor.rgb = c * mix(.55, 1., smoothstep(.1, .7, vO)); gL *= th * .8;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, mix(.14, .40, low), smoothstep(.12, .6, gW));').replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor *= 1. - smoothstep(.12, .6, gW);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize(normal + vec3(gL, 0., 0.)); { vec3 bd = max(abs(dFdx(normal)), abs(dFdy(normal))); roughnessFactor = min(1., sqrt(roughnessFactor * roughnessFactor + min(.22, dot(bd, bd) * .55))); }')
      .replace('#include <aomap_fragment>', 'float ambientOcclusion = mix(1., vO, .92); reflectedLight.indirectDiffuse *= ambientOcclusion; reflectedLight.indirectSpecular *= smoothstep(.0, .75, ambientOcclusion); reflectedLight.directDiffuse *= mix(1., ambientOcclusion, .55); reflectedLight.directSpecular *= smoothstep(.05, .55, ambientOcclusion) * mix(vec3(1.), vec3(.70, .34, .32), low);').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = vec3(.30, .006, .004) * gRaw * (1. - smoothstep(.12, .6, gW)) * (.03 + .16 * uBeat) * vO;');
  }; return m;
}
function hideShade(U) { const m = new THREE.MeshDepthMaterial({ side: 2 }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${LIMB}`).replace('#include <begin_vertex>', 'vec3 transformed = limb(bone());'); }; return m; }
/** Its shadow moves with it. */
function shade(U) { const m = new THREE.MeshDepthMaterial({ side: 2 }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${MOVE}`).replace('#include <begin_vertex>', 'vec3 transformed = moved(position);'); }; return m; }
const EYE = {
  vertexShader: 'varying vec3 vL, vN, vV; void main(){ vL = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = -p.xyz; gl_Position = projectionMatrix * p; }',
  fragmentShader: `uniform float uT, uP, uBeat; uniform vec3 uL; varying vec3 vL, vN, vV; ${NOISE.replace('uGush', '0.')}
void main(){ vec3 N = normalize(vN), V = normalize(vV); float a = acos(clamp(vL.z, -1., 1.)), an = atan(vL.y, vL.x), R = .61, pu = .13 + .16 * uP; float ve = 0.; for (int i = 0; i < 2; i++) { float f = i == 0 ? 11. : 23.; float w = an * f / 6.283 + (n2(vec2(an * .4, a * .5)) - .5) * 3.; ve += smoothstep(.10, .0, abs(fract(w) - .5)) * smoothstep(.42, 1.5, a + n2(vec2(floor(w) * .13, .3)) * .5); }
 vec3 wh = mix(vec3(.58, .43, .27), vec3(.40, .022, .014), smoothstep(.7, 1.6, a) * .85 + .25 * n2(vL.xy * .5)); wh = mix(wh, vec3(.48, .01, .01), clamp(ve, 0., 1.) * .8);
 float s = n2(vec2(an * 2.2, a * .35)) * .6 + n2(vec2(an * 6.1, a * .2 + .4)) * .4; vec3 ir = mix(vec3(1.0, .42, .045), vec3(.32, .01, .0), smoothstep(pu, R, a)) * (.35 + 1.5 * s); ir = mix(ir, vec3(.02, .0, .0), smoothstep(R - .09, R, a)); vec3 c = mix(ir, wh, smoothstep(R - .012, R + .03, a)); float sl = length(vL.xy * vec2(1.85, .84)), dk = smoothstep(pu * .92, pu * 1.10, sl); if (a < R) c = mix(vec3(.004, .0, .0), c, dk);
 float d = max(0., dot(N, uL)), sh = smoothstep(1., .55, length(vL.xy) * .98); vec3 o = c * (.10 + 1.15 * d) * mix(.12, 1., sh); if (a < R) o += ir * .35 * (.6 + uBeat) * dk; vec3 H = normalize(uL + V); o += vec3(1., .93, .85) * (a < R ? mix(.05, 1., smoothstep(pu * .95, pu * 1.9, sl)) : 1.) * (pow(max(0., dot(N, H)), 260.) * 7. + pow(max(0., dot(N, H)), 30.) * .16); o += vec3(.35, .02, .01) * pow(1. - max(0., dot(N, V)), 3.) * .5; gl_FragColor = vec4(o, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` };
/** The distant chancel ends at the water. Both shaders use the same projection,
 * so smoke and the reflected candlelight follow the waterline on rotation. */
const SKY = /* glsl */`uniform float uT, uA, uGush, uBeat, uH, uWater, uSky;
uniform sampler2D tSky;
${NOISE}
vec2 chancel(vec2 u){
  float x = (u.x - .5) * min(1., uA / (uA < 1. ? .48 : 1.64));
  return vec2(.5 + x, (1. - u.y) / max(.1, 1. - uWater));
}
vec3 sky(vec2 u){
  vec2 uv = chancel(u);
  vec2 p = (u - vec2(.5, .60)) * vec2(uA, 1.);
  float t = .009 * uT, a = n2(p * .55 + vec2(t, -t));
  float mist = n2(p * 1.22 + vec2(-t, t) + a * .21);
  float fog = smoothstep(.25, .95, .6 * mist + .4 * a);
  vec3 nave = texture2D(tSky, uv).rgb * uSky;
  float wick = .88 + .12 * sin(9.1 * uT + uv.x * 25.) * sin(5.7 * uT);
  nave *= mix(vec3(.48, .51, .56), vec3(.88, .73, .64) * wick, smoothstep(.35, .86, uv.y));
  float veil = smoothstep(.70, 1.05, uv.y);
  vec3 smoke = vec3(.016, .019, .026) * fog * (1. - veil);
  smoke += vec3(.17, .006, .002) * (.22 + fog) * veil * (.77 + .22 * uBeat + .85 * uGush);
  return nave * (1. - .32 * fog) + smoke + vec3(.002, .001, .002);
}`;
const BACK = `varying vec2 vU; ${SKY}
void main(){ gl_FragColor = vec4(sky(vU), 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb += (h1(dot(gl_FragCoord.xy, vec2(.0713, .1931))) - .5) / 255.;
}`;
const POOL = `uniform sampler2D tM, tW; uniform vec4 uWB; uniform vec2 uWP, uRes; uniform vec3 uK, uArm[2]; varying vec3 vW; varying vec4 vC; ${SKY}
void main(){ vec2 p = vW.xz, g = vec2(n2(p * .10 + uT * .006) - .5, n2(p * .10 + .5 - uT * .005) - .5) * .085, q = (p - uWB.xy) * uWB.zw; float in_ = step(0., q.x) * step(q.x, 1.) * step(0., q.y) * step(q.y, 1.), h = 0.; vec2 w = vec2(0.);
 if (in_ > .5) { h = texture2D(tW, q).x; w = vec2(texture2D(tW, q + vec2(uWP.x, 0.)).x - texture2D(tW, q - vec2(uWP.x, 0.)).x, texture2D(tW, q + vec2(0., uWP.y)).x - texture2D(tW, q - vec2(0., uWP.y)).x) * uWP.xy / uWP.x * uWS; w *= smoothstep(0., .16, min(min(q.x, 1. - q.x) * 2., min(q.y, 1. - q.y))); w /= 1. + 7. * length(w); g -= w; }
 vec3 N = normalize(vec3(g.x, 1., g.y)), V = normalize(cameraPosition - vW); vec2 s = vC.xy / vC.w * .5 + .5 + g * vec2(.12, .46 * min(1., uA * .8)); float f = .12 + .88 * pow(1. - max(0., dot(N, V)), 3.2); vec3 m = texture2D(tM, s, clamp(length(g) * 16. + max(0., uH - gl_FragCoord.y / uRes.y) * 5., .0, 3.4)).rgb * mix(1., .34, smoothstep(.6, 5.5, p.y));
 float side = smoothstep(9.5, 2.5, length(vec2(p.x, min(p.y, 0.) * 1.1 + max(0., p.y) * .12))) * mix(1., .30, smoothstep(9., 30., p.y)), pat = .55 + .8 * n2(p * .045 + vec2(uT * .004, 0.)); vec3 o = vec3(.045, .0009, .0016) * side * pat; o += m * f * vec3(.80, .27, .22); vec3 L = reflect(-V, N);
 vec2 sc = gl_FragCoord.xy / uRes;
 float depth = max(0., uWater - sc.y);
 vec2 gleam = chancel(vec2(sc.x, uWater + depth * .78) + g * vec2(.24, .85));
 vec3 shrine = texture2D(tSky, gleam, 1.8).rgb * uSky;
 o += shrine * vec3(.65, .26, .13) * (1. - smoothstep(.0, .27, depth)) * (.7 + 2. * length(w));
 float sp = pow(max(0., dot(L, normalize(vec3(.30, .34, -.92)))), 150.) * .30 + pow(max(0., dot(L, normalize(vec3(-.42, .26, -.86)))), 110.) * .11, sk = pow(max(0., dot(L, uK)), 40.) * .4; o += (vec3(.34, .060, .062) * sp + vec3(.9, .42, .26) * sk) * (.15 + 1.65 * smoothstep(.01, .14, length(w))) * side; o += vec3(.51, .046, .018) * clamp(h * 3., 0., .36); for (int i = 0; i < 2; i++) { float d = length((p - uArm[i].xy) * vec2(1., .9)) / uArm[i].z; o *= mix(.62, 1., smoothstep(.95, 1.9, d)); }
 float far = smoothstep(-.6, -13., p.y); far = max(far, smoothstep(6.5, 15., abs(p.x) - max(0., p.y) * .3)); if (far > .001) o = mix(o, sky(gl_FragCoord.xy / uRes), far); gl_FragColor = vec4(o, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb += (h1(dot(gl_FragCoord.xy, vec2(.0713, .1931))) - .5) / 255.;
}`;

/** A broken reliquary behind the skull. Each nail is forged from four
 * bevelled faces with a wider collar. One batch, no lights or texture maps. */
function reliquary() {
  const vertices = [], colors = [], index = [];
  const iron = new THREE.Color('#463331'), gilt = new THREE.Color('#bb884d');
  const rust = new THREE.Color('#711d11'), edge = new THREE.Color('#dfba78');
  const point = (x, y, z, c) => {
    vertices.push(x, y, z);
    colors.push(c.r, c.g, c.b);
  };
  const join = () => {
    const v = vertices.length / 3 - 8;
    for (let i = 0; i < 4; i++) {
      const a = v + i, b = v + ((i + 1) % 4);
      index.push(a, b, a + 4, b, b + 4, a + 4);
    }
  };
  for (const [radius, width] of [[.456, .028], [.524, .010]]) {
    for (let i = -30; i <= 30; i++) {
      const t = i * Math.PI / 48;
      for (const [r, z, c] of [[radius + width, 0, gilt], [radius, width, iron],
                               [radius - width, 0, edge], [radius, -width, iron]]) {
        point(Math.sin(t) * r, Math.cos(t) * r, z, c);
      }
      if (i > -30) join();
    }
  }
  for (let i = -9; i <= 9; i++) {
    const a = i * Math.PI / 16, x = Math.sin(a), y = Math.cos(a);
    const long = i % 2 === 0, w = long ? .046 : .024;
    const h = long ? .88 + .105 * Math.cos(1.6 * i) : .62 + .08 * Math.sin(i * 7);
    const bend = x * .10;
    const rings = [[.26, .46, rust], [.42, 1, iron], [.47, 1.38, gilt],
                   [.51, .63, rust], [.56, .78, gilt], [h, .015, edge]];
    for (const [r, k, c] of rings) {
      const d = (r - .4) ** 2 * bend;
      for (const [l, z, tint] of [[-w, 0, iron], [0, w, c], [w, 0, c], [0, -w, iron]]) {
        point(r * x + y * (l * k + d), r * y - x * (l * k + d), k * z + .022, tint);
      }
      if (r > .26) join();
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  const halo = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: .38, metalness: .62, side: THREE.DoubleSide,
  }));
  halo.position.set(-.035, 1.28, -.26);
  return halo;
}

export class Title {
  /** `alpha`: no backdrop and no floor, for taking pictures of the logo on its own. */
  constructor(canvas, { base = '', low = false, noise = null, alpha = false, dpr = 0, renderer = null } = {}) {
    this.maps = new Set(); this.base = base; this.low = low; this.alpha = alpha; this.t = 0; this.gush = 0; this.look = { x: 0, y: 0, t: 0 }; this.canvas = canvas; const R = this.R = renderer || new THREE.WebGLRenderer({ canvas, antialias: !low || alpha, alpha, powerPreference: 'high-performance', preserveDrawingBuffer: alpha }); R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.04; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; this.dpr = dpr || Math.min(devicePixelRatio || 1, low ? 1.35 : 2);
    this.noise = noise ? null : mist();
    this.U = { tN: { value: noise || this.noise }, tR: { value: null }, tK: { value: null }, uBox: { value: new THREE.Vector4() }, uT: { value: 0 }, uGush: { value: 0 }, uBeat: { value: 0 }, uNM: { value: new THREE.Matrix3() }, uA: { value: 1 }, uH: { value: .4 }, uWater: { value: .2 }, uSky: { value: 0 }, tSky: { value: null }, uRes: { value: new THREE.Vector2(1, 1) }, tF: { value: null }, tFi: { value: null }, uHt: { value: new V3() }, uFs: { value: 0 }, uMir: { value: 0 }, uAM: { value: Array.from({ length: 6 }, () => new THREE.Matrix4()) }, uSw: { value: [new V3(), new V3()] }, uGr: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uPx: { value: .004 }, uBig: { value: new THREE.Vector2(1, 0) }, uPt: { value: Array.from({ length: 7 }, () => new THREE.Vector4()) }, uPv: { value: Array.from({ length: 7 }, () => new THREE.Vector2()) } }; this.S = new THREE.Scene(); this.C = new THREE.PerspectiveCamera(24, 1, 1, 80); this.G = new THREE.Group(); this.S.add(this.G);
    const E = new THREE.Scene(), card = (c, k, w, h, ...p) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: 2 })); m.position.set(...p); m.lookAt(0, 0, 0); E.add(m); }; E.add(new THREE.Mesh(new THREE.SphereGeometry(20, 16, 10), new THREE.MeshBasicMaterial({ color: '#0a0506', side: 1 }))); card('#cfdcff', 7, 7, 3, -6, 9, 5); card('#ffd2a0', 5, 3, 6, 9, 3, 6); card('#ff2a10', 2, 14, 2, 0, -8, 5); card('#8fa8ff', 3, 2, 8, -11, 0, -2); card('#ffffff', 5, 1.2, 1.2, 2, 6, 9); const pm = new THREE.PMREMGenerator(R); this.env = pm.fromScene(E, .02, .1, 100, { size: low ? 64 : 128 }); this.S.environment = this.env.texture; E.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); this.S.environmentIntensity = .62; pm.dispose();
    const key = this.key = new THREE.DirectionalLight('#ffead2', 3.25); key.position.set(-5, 8, 9); key.castShadow = true; key.shadow.mapSize.set(low ? 1024 : 2048, low ? 640 : 1280); key.shadow.bias = -.0010; key.shadow.normalBias = .024; key.shadow.radius = 2.2; this.S.add(key.target); const under = this.under = new THREE.PointLight('#ff1a06', 8, 14, 1.7); under.position.set(0, -3.4, 2.6); const rim = new THREE.DirectionalLight('#aac4dd', 3.8); rim.position.set(6, 5, -5); this.candle = new THREE.PointLight('#ff9a56', 20, 12, 1.8); this.candle.position.set(4.6, 1.5, 3.4); this.S.add(key, under, rim, this.candle);
  }
  /** Fetch only the composition needed by this viewport. Keep the old one
   * until its replacement arrives, even if the player rotates mid-load. */
  async backdrop(tall) {
    if (this.alpha || this.tall === tall) return;
    this.tall = tall;
    const sky = this.U.tSky;
    try {
      const res = await fetch(this.base + 'assets/ui/title/chancel' + (tall ? '_tall' : '') + '.webp');
      if (!res.ok) return;
      const im = await bitmap(await res.blob(), this.low ? 1152 : 0);
      if (this.dead || this.tall !== tall) { im.close(); return; }
      const t = new THREE.Texture(im);
      t.flipY = false;
      t.colorSpace = THREE.SRGBColorSpace;
      t.needsUpdate = true;
      if (sky.value) {
        this.maps.delete(sky.value);
        sky.value.dispose();
        sky.value.image.close();
      }
      this.maps.add(t);
      sky.value = t;
      this.U.uSky.value = 1;
    } catch { /* The procedural fog also works offline without a painting. */ }
  }
  async load({ deferSize = false } = {}) {
    const painting = this.backdrop(this.canvas.clientWidth < this.canvas.clientHeight);
    const B = this.base + 'assets/ui/title/', tex = async (u, c) => {
      const im = await bitmap(await (await fetch(B + u)).blob(), this.low ? (u.startsWith('logo') ? 1024 : 640) : 0);
      const t = new THREE.Texture(im);
      if (this.dead) { im.close(); return t; }
      this.maps.add(t); t.flipY = false; if (c) t.colorSpace = THREE.SRGBColorSpace;
      t.needsUpdate = true; t.anisotropy = this.low ? 4 : 8; return t;
    }, [b, tR, tK, sk, ab, ...at] = await Promise.all([fetch(B + (this.low ? 'logo_low.bin' : 'logo.bin')).then((r) => r.arrayBuffer()), tex('logo_n.webp'), tex('logo_m.webp'), loadGLB(this.base + 'assets/models/g_gib_skull.glb', { own: true }), fetch(B + (this.low ? 'arms_low.bin' : 'arms.bin')).then((r) => r.arrayBuffer()), tex('arms_c.webp', 1), tex('arms_n.webp'), tex('arms_o.webp')]); if (this.dead) return this;
    const n = new DataView(b).getUint32(0, true), I = this.I = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), o = 4 + n, v = I.verts, P = new Int16Array(b, o, v * 4), N = new Int8Array(b, o + v * 8, v * 4), g = new THREE.BufferGeometry(), pos = new Float32Array(v * 3), nor = new Int8Array(v * 3), K = new Uint8Array(v), O = new Int8Array(v); for (let i = 0; i < v; i++) { for (let j = 0; j < 3; j++) { pos[i * 3 + j] = P[i * 4 + j] / 32767 * I.scale; nor[i * 3 + j] = N[i * 4 + j]; } K[i] = P[i * 4 + 3]; O[i] = N[i * 4 + 3]; }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3, true)); g.setAttribute('aK', new THREE.BufferAttribute(K, 1)); g.setAttribute('aO', new THREE.BufferAttribute(O, 1, true)); g.setIndex(faces(b, o + v * 12, I)); this.U.tR.value = tR; this.U.tK.value = tK; this.U.uBox.value.fromArray(I.box);
    const M = this.M = new THREE.Mesh(g, gore(this.U, this.low)); M.castShadow = M.receiveShadow = true; M.customDepthMaterial = shade(this.U); M.frustumCulled = false; this.G.add(M); this.limbs(ab, at); const wear = (m, h, x, y, z, ry = 0, rz = 0) => { const T = m.tex, q = new THREE.Mesh(m.geo, new THREE.MeshPhysicalMaterial({ map: T.base, normalMap: T.normal, roughnessMap: T.orm, metalness: 0, roughness: .62, color: '#ffd8cc', side: 2, clearcoat: .8, clearcoatRoughness: .16 })); q.material.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nfloat pit = smoothstep(.015, .11, dot(diffuseColor.rgb, vec3(.34))); material.clearcoat *= pit; material.specularColorBlended *= mix(.12, 1., pit); material.roughness = mix(.85, material.roughness, pit);'); }; const k = h / m.height; q.scale.setScalar(k); q.rotation.set(0, ry, rz); q.castShadow = q.receiveShadow = true; const L = m.extras.lods?.[0]; if (L) m.geo.setDrawRange(L[0], L[1]); const pv = new THREE.Group(); pv.position.set(x, y, z); pv.add(q); this.G.add(pv); return { pv, q, k }; };
    const [sx, sy, sz] = I.skull; this.skull = wear(sk, 1.62, sx + .02, sy - 1.28, sz + .10, -.12, .05); this.halo = reliquary(); this.skull.pv.add(this.halo); this.skull.at = this.skull.pv.position.clone(); this.skull.k0 = this.skull.q.scale.x; this.U.uHt.value.fromArray(I.heart); this.U.uFs.value = I.floor;
    [[0, .3], [0, -.62], [0, -.40], [I.heart[0], -.55], ...I.arms.map((a) => a.hold), I.chain].forEach((v, i) => this.U.uPv.value[i].set(v[0], v[1]));
    // the eye in the O, and the lids it blinks with
    this.eye = new THREE.Mesh(new THREE.SphereGeometry(.222, 40, 28), new THREE.ShaderMaterial({ ...EYE, uniforms: { ...this.U, uP: { value: .5 }, uL: { value: new V3() } } })); this.eye.position.set(I.eye[0], I.eye[1], .02); this.eye.scale.y = 1.12; this.own = new THREE.Group(); this.G.add(this.own); this.own.add(this.eye); const lid = new THREE.SphereGeometry(.240, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), lp = lid.attributes.position, nv = lp.count; for (let i = 0; i < nv; i++) { const x = lp.getX(i) / .24, e = Math.max(0, 1 - lp.getY(i) / .10); lp.setXYZ(i, lp.getX(i) * (1 + .035 * e * e), lp.getY(i) - .030 * x * x * e, lp.getZ(i) * (1 + .035 * e * e)); } lid.computeVertexNormals(); lid.setAttribute('aK', new THREE.BufferAttribute(Float32Array.from({ length: nv }, (_, i) => 224 + (i >= nv - 37 ? 6 : 2)), 1)); lid.setAttribute('aO', new THREE.BufferAttribute(new Float32Array(nv).fill(.75), 1)); this.lids = [1, -1].map((s) => { const h = new THREE.Group(), m = new THREE.Mesh(lid, this.M.material); if (s < 0) m.rotation.z = Math.PI; else m.scale.setScalar(1.02); h.add(m); h.position.copy(this.eye.position); h.scale.y = 1.12; this.own.add(h); return h; }); this.blink = 2;
    // the blood: it hangs from the word, not in it, so it belongs to the scene
    this.floor = I.floor; this.bleed = new Bleed(this.S, I.drops, { floor: I.floor, low: this.low, U: this.U, R: this.R, pool: !this.alpha }); this.bleed.onDrop = (x, r) => this.onDrop?.(x, r); this.bleed.onLand = (x, y) => { if (Math.abs(x - I.eye[0]) < .26 && y > I.eye[1] && y < I.eye[1] + .4 && this.blink > .1) this.blink = .1; }; this.feed(I); this.collars();
    if (!this.alpha) this.world();
    if (!deferSize) this.size();
    await painting;
    if (!this.dead) this.ready = true;
    return this;
  }
  /** The arms: points, shares and joints. */
  limbs(b, tex) {
    const n = new DataView(b).getUint32(0, true), I = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), v = I.verts, o = 4 + n, P = new Int16Array(b, o, v * 4), N = new Int8Array(b, o + v * 8, v * 8), pos = new Float32Array(v * 3), nor = new Int8Array(v * 3), tan = new Int8Array(v * 4), O = new Int8Array(v), A = new Float32Array(v * 2), g = new THREE.BufferGeometry(); for (let i = 0; i < v; i++) { for (let j = 0; j < 3; j++) { pos[i * 3 + j] = P[i * 4 + j] / 32767 * I.scale; nor[i * 3 + j] = N[i * 8 + j]; tan[i * 4 + j] = N[i * 8 + 4 + j]; } tan[i * 4 + 3] = N[i * 8 + 7] < 0 ? -127 : 127; O[i] = N[i * 8 + 3]; A[i * 2] = P[i * 4 + 3] & 1; A[i * 2 + 1] = (P[i * 4 + 3] >> 1) / 100; }
    for (const [k, a, s] of [['position', pos, 3], ['normal', nor, 3], ['tangent', tan, 4], ['aO', O, 1], ['aI', A, 2]]) g.setAttribute(k, new THREE.BufferAttribute(a, s, a instanceof Int8Array)); g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(b, o + v * 16, v * 2), 2, true)); g.setAttribute('aW', new THREE.BufferAttribute(new Uint8Array(b, o + v * 20, v * 4), 4, true)); g.setIndex(faces(b, o + v * 24, I));
    const M = this.A = new THREE.Mesh(g, hide(this.U, tex)); M.castShadow = M.receiveShadow = true; M.customDepthMaterial = hideShade(this.U); M.frustumCulled = false; this.G.add(M); const V = (a) => new V3(...a); I.arms.forEach((a, i) => this.U.uGr.value[i].set(...a.hold, 0)); this.joints = I.arms.map((a) => { const W = V(a.wrist), E = V(a.elbow), S = V(a.shoulder), pole = E.clone().sub(W).addScaledVector(S.clone().sub(W).normalize(), -E.clone().sub(W).dot(S.clone().sub(W).normalize())).normalize(); return { W, E, S, H: V(a.hold), o: new V3(), pole, a: W.distanceTo(E), b: E.distanceTo(S), w: W.clone(), e: E.clone(), s: S.clone(), f0: frame(W, E, pole).invert(), u0: frame(E, S, pole).invert() }; });
  }
  /** The hand goes where the ring goes, the shoulder stays under the blood, and the elbow finds its place between them. */
  bend() {
    const M = this.U.uAM.value, fl = this.U.uFs.value; (this.joints || []).forEach((j, i) => { const p = this.U.uPt.value[4 + i], c = Math.cos(p.z), s = Math.sin(p.z), h = j.H; M[i * 3].set(c, -s, 0, h.x - h.x * c + h.y * s + p.x, s, c, 0, h.y - h.x * s - h.y * c + p.y, 0, 0, 1, 0, 0, 0, 0, 1); j.w.copy(j.W).applyMatrix4(M[i * 3]); j.s.copy(j.S).add(j.o); j.s.y += p.y * .06; const d = VA.copy(j.s).sub(j.w), L = Math.min(d.length(), (j.a + j.b) * .999); d.normalize(); const x = (L * L + j.a * j.a - j.b * j.b) / (2 * L), y = Math.sqrt(Math.max(0, j.a * j.a - x * x)), q = VB.copy(j.pole).addScaledVector(d, -j.pole.dot(d)).normalize(); j.e.copy(j.w).addScaledVector(d, x).addScaledVector(q, y); M[i * 3 + 1].multiplyMatrices(frame(j.w, j.e, q), j.f0); M[i * 3 + 2].multiplyMatrices(frame(j.e, j.s, q), j.u0); const k = (j.e.y - fl) / Math.max(.05, j.e.y - j.s.y), k0 = (j.E.y - fl) / Math.max(.05, j.E.y - j.S.y); j.dy = fl - (j.e.y + (j.s.y - j.e.y) * k0); j.dx = (j.e.x + (j.s.x - j.e.x) * k) - (j.E.x + (j.S.x - j.E.x) * k0); j.dz = (j.e.z + (j.s.z - j.e.z) * k) - (j.E.z + (j.S.z - j.E.z) * k0); });
  }
  /** Blood climbs a little way up whatever stands in it: a wet lip round each arm, in the shape the arm has where it goes in. */
  collars() {
    if (this.alpha) return; this.dip = this.I.arms.map((a) => { const m0 = a.r.length, n = m0 * 2, P = [], X = [], C = [], w = 9, of = (r, i) => (r[(i >> 1) % m0] + r[((i + 1) >> 1) % m0]) / 2, at = (i) => of(a.r, i), Q = []; for (let j = 0; j <= w; j++) for (let i = 0; i < n; i++) { const g = i / n * Math.PI * 2, t = j / w, l = 1 + .16 * Math.sin(g * 3 + a.x * 9) + .12 * Math.sin(g * 7 + 1), r = at(i) - .022 + t * .175 * l; Q.push(of(a.r1, i) - at(i)); P.push(Math.cos(g) * r, .078 * l * (1 - t) ** 2.8 + .001, Math.sin(g) * r); const e = (1.15 - .55 * t) * (.86 + .22 * Math.sin(g * 5 + a.x * 4) * Math.sin(g * 2 + 1)); C.push(e, e, e, 1 - ease(Math.max(0, (t - .25) / .75))); } for (let j = 0; j < w; j++) for (let i = 0; i < n; i++) { const a0 = j * n + i, b0 = j * n + (i + 1) % n; X.push(a0, b0, a0 + n, b0, b0 + n, a0 + n); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); g.setAttribute('aQ', new THREE.Float32BufferAttribute(Q, 1)); g.setIndex(X); const uD = { value: 0 }; g.computeVertexNormals(); const m = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: '#4a0204', vertexColors: true, transparent: true, roughness: .30, metalness: 0, envMapIntensity: .7, specularColor: '#a02c22', specularIntensity: .35, emissive: '#180001', side: 2 })); m.material.onBeforeCompile = (s) => { s.uniforms.uD = uD; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aQ; uniform float uD;').replace('#include <begin_vertex>', 'vec3 transformed = position; transformed.xz += normalize(position.xz) * aQ * uD;'); s.fragmentShader = s.fragmentShader.replace('#include <aomap_fragment>', 'reflectedLight.directSpecular *= vec3(.60, .15, .12); reflectedLight.directDiffuse *= vec3(1., .5, .4);'); }; this.S.add(m); return { a, m, uD, p: new V3(a.x, this.floor, a.z), r: a.r.reduce((u, v) => u + v, 0) / m0 }; });
  }
  /** Which spot of the sculpture feeds which drop: a small picture of numbers, and beside it a row of what each is doing now. */
  feed(I) {
    const D = this.bleed.D, w = 512, h = 280, [x0, x1, y0, y1] = I.box, a = new Uint8Array(w * h), best = new Float32Array(w * h).fill(9), sx = (x1 - x0) / w, sy = (y1 - y0) / h; D.forEach((d, n) => { const ln = .36 + .62 * d.k; for (let j = Math.max(0, Math.floor((y1 - d.p.y - ln) / sy)); j <= Math.min(h - 1, (y1 - d.p.y + .08) / sy); j++) for (let i = Math.max(0, Math.floor((d.p.x - .1 - x0) / sx)); i <= Math.min(w - 1, (d.p.x + .1 - x0) / sx); i++) { const e = Math.abs(x0 + (i + .5) * sx - d.p.x), q = j * w + i; if (e < best[q]) { best[q] = e; a[q] = n + 1; } } }); const t = this.U.tFi.value = new THREE.DataTexture(a, w, h, THREE.RedFormat); t.needsUpdate = true;
    const f = this.U.tF.value = new THREE.DataTexture(new Float32Array(128 * 4), 128, 1, THREE.RGBAFormat, THREE.FloatType); D.forEach((d, n) => f.image.data.set([d.p.x, d.p.y, 0, d.k], n * 4)); f.needsUpdate = true;
  }
  world() {
    const W = this.bleed.waves; this.back = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthWrite: false, uniforms: { ...this.U }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 1., 1.); }', fragmentShader: BACK })); this.back.renderOrder = 2;      // the sky last, the pool before it: neither is worked out where the sculpture stands before it
    this.back.frustumCulled = false; this.S.add(this.back);
    // the pool, and in it the title upside down
    this.RT = new THREE.WebGLRenderTarget(this.low ? 512 : 1024, this.low ? 384 : 768, { type: THREE.UnsignedByteType, colorSpace: THREE.SRGBColorSpace, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.MC = this.C.clone(); this.pool = new THREE.Mesh(new THREE.PlaneGeometry(90, 90).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { ...this.U, tM: { value: this.RT.texture }, uMV: { value: new THREE.Matrix4() }, tW: { value: null }, uWB: { value: W.box }, uWP: { value: W.px }, uK: { value: this.key.position.clone().normalize() }, uArm: { value: this.dip.map((d) => new V3(d.p.x, d.p.z, d.r)) } }, vertexShader: 'uniform mat4 uMV; varying vec3 vW; varying vec4 vC; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vC = uMV * w; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: POOL.replace('uWS', (W.a.width / (REACH * 2) * .5).toFixed(2)) })); this.pool.renderOrder = 1; this.pool.position.set(0, this.floor, 20); this.S.add(this.pool);
    // ash and embers
    const n = this.low ? 90 : 220, g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { a[i * 3] = rnd(-8, 8); a[i * 3 + 1] = rnd(0, 8); a[i * 3 + 2] = rnd(-4, 5); s[i] = Math.random(); } g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1)); this.ash = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { ...this.U, uPx: { value: 1 } }, vertexShader: 'attribute float aS; uniform float uT, uPx, uGush; varying float vA; void main(){ vec3 p = position; float t = uT * (.12 + .25 * aS); p.y = mod(p.y + t, 8.) - 3.6; p.x += sin(uT * .5 * aS + aS * 40.) * .35; p.z += cos(uT * .4 + aS * 60.) * .2; vA = smoothstep(-3.6, -2.8, p.y) * smoothstep(4.2, 2., p.y) * (.35 + .65 * abs(sin(uT * 3. * aS + aS * 99.))); vec4 q = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q; gl_PointSize = uPx * (.6 + 1.6 * aS * aS) / -q.z; }', fragmentShader: 'varying float vA; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(vec3(1., .26, .05) * smoothstep(.5, .0, d) * vA * 1.5, 1.); }' })); this.ash.frustumCulled = false; this.S.add(this.ash);
  }
  /** Fits the sculpture into the picture, whatever its shape: `free` is the share of the height kept clear below for words. */
  size(w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight) {
    if (!(w > 0 && h > 0)) return;
    this.w = w; this.h = h;
    this.nextMirror = this.nextShadow = 0;
    this.backdrop(w < h);
    const dpr = this.alpha ? this.dpr : Math.min(this.dpr, Math.sqrt((this.low ? 700000 : 2500000) / (w * h)));
    this.R.setDrawingBufferSize(w, h, dpr); const C = this.C, a = w / h; C.aspect = a; const T = Math.tan(C.fov * Math.PI / 360), tall = a < 1; this.free = this.alpha ? 0 : tall ? .16 : Math.min(.28, Math.max(.15, (66 + (this.safeBottom || 0)) / h)); const H = this.alpha ? 6.70 : tall ? 7.1 : 6.46, W = 9.95, d = Math.max(H / (1 - this.free) / 2 / T, W / 2 / T / a) + .3; this.dist = d; this.rise = this.alpha ? .9 : d * (tall ? .19 : .10); const half = d * T; C.updateProjectionMatrix(); this.cy = this.alpha ? -.25 : tall ? -.62 - half * .10 : -.40 - half * this.free; this.U.uA.value = a; this.U.uPx.value = 2 * half / (h * dpr); if (this.bleed) { const I = this.I, b = tall && !this.alpha ? I.big : 1; this.bleed.wide = tall ? 1.4 : 1; this.U.uBig.value.set(b, I.pivot); this.floor = I.pivot + (I.floor - I.pivot) * b; this.bleed.level(this.floor, b > 1 ? 1 : 0, b); if (this.pool) this.pool.position.y = this.floor; if (this.RT) { const k = this.low ? 304 : 570, q = Math.sqrt(a), e = (v) => Math.max(8, Math.round(v / 8) * 8); this.RT.setSize(e(k * q), e(k / q)); } this.lamp(b); } this.R.getDrawingBufferSize(this.U.uRes.value); if (this.ash) this.ash.material.uniforms.uPx.value = h * dpr * .055;
  }
  /** The key light sees the sculpture and nothing else, so that its shadows are as fine as they can be. */
  lamp(b) { const k = this.key, c = k.shadow.camera, y0 = this.floor - .1; k.target.position.set(0, -.8, 0); k.position.set(-5, 7.2, 9); k.updateMatrixWorld(); k.target.updateMatrixWorld(); const m = new THREE.Matrix4().lookAt(k.position, k.target.position, UP).setPosition(k.position).invert(), v = new V3(), B = new THREE.Box3(); for (const x of [-4.75, 4.75]) for (const y of [y0, 1.75]) for (const z of [-.75 * b, .65 * b]) B.expandByPoint(v.set(x * (y < 0 ? .74 : 1), y, z).applyMatrix4(m)); B.expandByPoint(v.set(0, 1.9 * b, 0).applyMatrix4(m)); Object.assign(c, { left: B.min.x, right: B.max.x, bottom: B.min.y, top: B.max.y, near: -B.max.z - 1, far: -B.min.z + 1 }); c.updateProjectionMatrix(); }
  /** Where the player's finger or mouse is, -1..1 both ways: the eye goes there, and the word leans after it. */
  watch(x, y) { this.look = { x, y, t: 2.6 }; }
  /** All of it lets go at once. */
  surge(x = 0, y = 0) {
    this.nextMirror = this.nextShadow = 0;
    this.gush = 1; this.bleed?.surge(); this.wide = 1; this.jolt = 0; this.sinceBeat = 0;
    // An off-centre blow turns the iron. Keep the velocity of the last blow,
    // including when the next finger lands on the opposite side.
    const j = this.impact ||= { fall: 0, v: 0, tilt: 0, spin: 0, lag: 0, swing: 0 };
    const power = rnd(2.4, 3.7) * (1 + .22 * y) * (this.reduced ? .24 : 1);
    j.rate = rnd(.85, 1.16);
    j.edge = Math.max(-1, Math.min(1, x + rnd(-.26, .26)));
    j.v = Math.min(4.6, j.v + power);
    j.spin = Math.max(-.86, Math.min(.86, j.spin - power * .25 * j.edge));
    j.swing = Math.max(-1.3, Math.min(1.3, j.swing + power * rnd(.14, .34) * (j.edge < 0 ? -1 : 1)));
    for (const d of this.dip || []) this.bleed.waves?.hit(d.p.x, d.p.z, rnd(.17, .26), .035 * power * (1 + Math.sign(d.p.x) * j.edge * .52));
  }
  // Semi-implicit damped springs. The suspended numeral trails the ring.
  // Limit the substep so a missed frame cannot pump energy into the system.
  recoil(dt) {
    const j = this.impact;
    if (!j) return;
    const n = Math.max(1, Math.ceil(dt * 120)), h = dt / n;
    for (let i = 0; i < n; i++) {
      j.v -= (j.fall * 230 * j.rate + 8.5 * j.v) * h;
      j.fall += j.v * h;
      j.spin -= (j.tilt * 170 * j.rate + 7 * j.spin) * h;
      j.tilt += j.spin * h;
      j.swing += ((j.tilt - j.lag) * 128 - 5.8 * j.swing) * h;
      j.lag += j.swing * h;
    }
    if (this.jolt > 3) this.impact = null;
  }
  update(dt) {
    if (!this.ready) return; const t = this.t += dt, U = this.U, bt = (t * 1.05) % 1, jt = this.jolt = (this.jolt ?? 9) + dt, beat = Math.max(Math.exp(-Math.pow((bt - .10) * 13, 2)) + .7 * Math.exp(-Math.pow((bt - .32) * 13, 2)), 1.25 * Math.exp(-Math.pow((jt - .16) * 11, 2))); this.gush = Math.max(0, this.gush - dt * .45); U.uT.value = t; U.uBeat.value = beat; U.uGush.value = this.gush; if (beat > .9 && !this.lub) { this.lub = true; this.onBeat?.(); } else if (beat < .2) this.lub = false;
    const L = this.look; L.t -= dt; if (L.t < 0) { L.t = rnd(.5, 2.4); L.x = rnd(-.9, .9); L.y = rnd(-.6, .7); } const k = 1 - Math.exp(-dt * (jt < .6 ? 45 : 14)), e = this.gaze ||= { x: 0, y: 0, lx: 0, ly: 0 }; e.x += (L.x - e.x) * k; e.y += (L.y - e.y) * k; const s = 1 - Math.exp(-dt * 1.6); e.lx += (L.x - e.lx) * s; e.ly += (L.y - e.ly) * s; this.eye.rotation.set(-e.y * .50, e.x * .62, 0); this.eye.material.uniforms.uP.value = .45 + .35 * beat - (this.wide ? .35 : 0); this.eye.material.uniforms.uL.value.copy(this.key.position).normalize().transformDirection(this.C.matrixWorldInverse);
    // a blink: shut in .07 s, closed for .05, open in .16; the upper lid does most of the way and comes down over the lower
    this.blink -= dt; if (this.blink < -.28) this.blink = rnd(1.6, 6); const bl = -this.blink, sh = this.wide ? 0 : bl < 0 ? 0 : bl < .07 ? ease(bl / .07) : bl < .12 ? 1 : ease(Math.max(0, 1 - (bl - .12) / .14)); this.lids[0].rotation.x = -(.90 + .10 * e.y + (this.wide ? .14 : 0)) * (1 - sh) + .20 * sh; this.lids[1].rotation.x = Math.max(.5, .98 + .10 * e.y) * (1 - sh) + .06 * sh; if (this.wide) this.wide = Math.max(0, this.wide - dt * .5);
    this.G.rotation.y = this.still ? 0 : .085 * Math.sin(t * .31) + e.lx * .10; this.G.rotation.x = this.still ? 0 : .025 * Math.sin(t * .23 + 1) - e.ly * .035; this.candle.intensity = 20 * (.75 + .25 * Math.sin(t * 9.1) * Math.sin(t * 5.3) + .12 * Math.sin(t * 23)); this.under.intensity = 7 + 6 * beat + 16 * this.gush;
    this.strain(dt, t, jt); this.G.updateMatrix(); const big = U.uBig.value.x;
    this.bleed.update(dt, (d) => this.place(d.w.copy(d.p), d.who, false, d).applyMatrix4(this.G.matrix)); const F = U.tF.value; this.bleed.D.forEach((d, n) => { F.image.data[n * 4 + 2] = d.flow; }); F.needsUpdate = true;
    if (this.dip) this.dip.forEach((d, i) => { const j = this.joints[i], a = d.a; d.uD.value = Math.max(-.4, Math.min(1.25, j.dy / .15)); d.p.set(a.x + j.dx, U.uFs.value, a.z + j.dz); this.place(d.p, 1, true).applyMatrix4(this.G.matrix); d.p.y = this.floor; d.m.position.copy(d.p); d.m.scale.set(big, big * (1 + .7 * Math.min(1, Math.abs(d.k || 0))), big); this.pool.material.uniforms.uArm.value[i].set(d.p.x, d.p.z, d.r * big); });
    const C = this.C; C.position.set(this.still ? 0 : .35 * Math.sin(t * .17), this.cy + this.rise, this.dist); C.lookAt(0, this.cy, 0); C.updateMatrixWorld(); this.U.uH.value = (this.v3 ||= new V3()).set(0, this.floor, -16).project(C).y * .5 + .5; U.uWater.value = this.v3.set(0, this.floor, -2).project(C).y * .5 + .5; this.G.updateMatrixWorld(); U.uNM.value.getNormalMatrix((this.m4 ||= new THREE.Matrix4()).multiplyMatrices(C.matrixWorldInverse, this.G.matrixWorld));
  }
  /** Where a point of part `who` is now, the way the shader works it out. */
  place(p, who, bare, d) {
    const U = this.U, b = U.uBig.value; if (d && (who === 4 || who === 5)) {      // on an arm: it goes with the point of the arm it hangs from
      const g = this.A.geometry.attributes, Q = g.position, W = g.aW; if (d.at === undefined) { let e = 9; for (let i = 0; i < Q.count; i++) { if (g.aI.getX(i) !== who - 4) continue; const l = (Q.getX(i) - p.x) ** 2 + (Q.getY(i) - p.y) ** 2 + (Q.getZ(i) - p.z) ** 2; if (l < e) { e = l; d.at = i; } } }
      const M = U.uAM.value, i = d.at, k = (who - 4) * 3, x = W.getX(i), y = W.getY(i), z = W.getZ(i), w = W.getW(i), n = x + y + z || 1, X = Q.getX(i), Z = Q.getZ(i), q = VB.set(0, 0, 0); [x, y, z].forEach((v, m) => { if (v) q.addScaledVector(VA.copy(p).applyMatrix4(M[k + m]), v / n); }); p.copy(q); if (x < .99) { const v = U.uSw.value[who - 4]; p.x += w * (v.x + (v.y - v.x) * w + .020 * Math.sin(this.t * 1.7 + X * 7 + Z * 9)); p.z += w * .5 * v.z; } } else if (!bare) for (const i of who === 6 ? [6, 5] : [who === 3 ? 2 : who]) { const a = U.uPt.value[i], v = U.uPv.value[i], x = p.x - v.x, y = p.y - v.y, c = Math.cos(a.z), s = Math.sin(a.z); p.x = v.x + x * c - y * s + a.x; p.y = v.y + x * s + y * c + a.y; } if (who) { p.x *= b.x; p.y = b.y + (p.y - b.y) * b.x; p.z *= b.x; } return p; }
  /** They haul on it. A breath in (up a finger's breadth, the fists turn), then the pull, with one catch half way, a hold in which the arms shake, and slowly the weight wins it back. What hangs lower on its chains comes after.
   *  Between two hauls they never let go: the arms tremble, and now and then one takes a better grip. A tap goes through all of it like a blow. */
  strain(dt, t, jt) {
    const H = this.haul ||= { t: -2.3, d: 1, p: 1 }, P = this.U.uPt.value, W = this.bleed.waves, hit = (k) => { for (const d of this.dip || []) W?.hit(d.p.x + rnd(-.03, .03), d.p.z + .02, .20, k); }; if (this.still && !this.calm) { for (const v of P) v.set(0, 0, 0, 0); this.bend(); return; } const was = H.t; H.t = this.calm ? -9 : H.t + dt; const past = (x) => was < x && H.t >= x; if (past(0)) { H.d = -H.d; H.p = rnd(.85, 1.1); } if (past(.27)) hit(.16); if (past(.42)) this.bleed.shake(.25); if (past(.70)) { hit(.24); this.bleed.shake(.35); } if (past(1.2)) hit(.07); if (H.t > 3.2) H.t = -rnd(3, 6.5);
    const sm = (a, b, x) => ease(Math.max(0, Math.min(1, (x - a) / (b - a)))), pull = (x) => H.p * (-.20 * sm(0, .22, x) * (1 - sm(.24, .34, x)) + .56 * sm(.27, .42, x) + .44 * sm(.49, .70, x) - 1.05 * sm(1.12, 1.92, x) + .05 * sm(1.95, 2.3, x)), sway = (x, f, z) => (x > .42 ? Math.exp(-(x - .42) * z) * Math.sin((x - .42) * f) : 0) + (x > .70 ? 1.4 * Math.exp(-(x - .70) * z) * Math.sin((x - .70) * f) : 0) - (x > 1.5 ? .8 * Math.exp(-(x - 1.5) * z) * Math.sin((x - 1.5) * f) : 0);
    this.recoil(dt);
    const j = this.impact, drop = .23 * Math.tanh((j?.fall || 0) / .23), tilt = .05 * Math.tanh((j?.tilt || 0) / .05);
    const blow = drop * 7, swing = .07 * Math.tanh((j?.lag || 0) / .07);
    const y = (late) => -.135 * pull(H.t - late) - drop, z = (late) => -.016 * H.d * pull(H.t - late) + tilt, hold = sm(.35, .62, H.t) * (1 - sm(1.15, 1.6, H.t)), idle = 1 - hold;
    const br = (l) => .0055 * Math.sin((t - l) * 1.7) + .0035 * Math.sin((t - l) * 2.9 + 1), bz = (l) => .0022 * Math.sin((t - l) * 1.1);      // it never hangs quite still
    P[1].set(0, y(0) + br(0), z(0) + bz(0), 0); P[0].set(0, y(.05) * .93 + br(.1), z(.05) + bz(.1), 0); P[2].set(0, y(.09) + br(.2), z(.09) + bz(.3) + .020 * H.d * sway(H.t - .05, 9.5, 2.6) + .6 * swing, 0); P[3].set(0, y(.13) * 1.12 + br(.3), z(.13) + bz(.5) + .075 * H.d * sway(H.t - .1, 12, 2.4) + 1.2 * swing, 0);
    for (const i of [0, 1]) { const g = i ? 1 : -1, f = i ? 8.3 : 7.1, sh = Math.sin(t * 6.2832 * f + i * 2) * (.6 + .4 * Math.sin(t * 3.1 + i)), R = (H.g ||= [{ t: rnd(1, 2) }, { t: rnd(2, 3.5) }])[i]; if (R.t >= 0 && R.t < dt && this.dip) W?.hit(this.dip[i].p.x, this.dip[i].p.z + .03, .19, .07); R.t -= dt; if (R.t < -.7) R.t = rnd(1.6, 2.8); const grip = R.t < 0 ? Math.sin(Math.min(1, -R.t / .7) * Math.PI) : 0, wind = sm(0, .22, H.t) * (1 - sm(.27, .45, H.t)), soon = sm(-.62, -.45, H.t) * (1 - sm(0, .1, H.t)), J = this.joints?.[i]; if (!J) continue;
      // the hand is bound to the iron: it goes where that point of the ring goes and only turns about it. The fingers close before the jerk, ease afterwards, and now and then take a better hold
      const v = this.U.uPv.value[1], a = P[1].z, x = J.H.x - v.x, q = J.H.y - v.y, c = Math.cos(a), s = Math.sin(a); P[4 + i].set(v.x + x * c - q * s - J.H.x, v.y + x * s + q * c + P[1].y - J.H.y, a + g * (.020 * wind - .014 * hold + .018 * grip * idle), Math.min(1.3, .25 * idle * (.5 + .5 * Math.sin(t * 1.7 + i * 2)) + hold * (1 + .18 * sh) + .5 * grip + Math.max(0, blow)));
      this.U.uGr.value[i].w = .15 * sm(.10, .22, H.t) * (1 - sm(1.2, 1.9, H.t)) - .05 * sm(1.3, 2, H.t) * (1 - sm(2.4, 3.1, H.t)) - .13 * grip * idle + .012 * Math.sin(t * 2.3 + i * 4) + .16 * Math.max(0, blow);
      // the elbow is never still: it works against the weight, each in its own time, draws in before the pull and shakes under it
      J.o.set(0, idle * (.011 * Math.sin(t * (i ? 3.7 : 3.05) + i * 2) + .006 * Math.sin(t * (i ? 2.1 : 2.6) + i)) - .016 * wind + sh * (.0026 * soon + .0055 * hold), 0);
      const G = (this.rag ||= [{ a: 0, v: 0, l: 0 }, { a: 0, v: 0, l: 0 }])[i]; if (past(.30)) G.v += 1.5 * g; if (past(.52)) G.v -= 1.7 * g; if (past(.72)) G.v += 1.2 * H.d; if (past(1.4)) G.v -= .9 * g; if (jt >= .06 && jt - dt < .06) G.v = Math.max(-2.7, Math.min(2.7, G.v + (1.55 * g + (j?.edge || 0)) * (this.reduced ? .24 : 1))); G.v += (-(i ? 74 : 58) * G.a - 3.4 * G.v) * dt; G.a += G.v * dt; G.l += (G.a - G.l) * (1 - Math.exp(-dt / .10)); this.U.uSw.value[i].set(G.a * .30, G.l * .62, Math.abs(G.l) * .3); if (this.dip) this.dip[i].k = hold; }
    // the chain on the shackle hangs plumb whatever the arm does, comes late and swings itself out
    const c = this.ch ||= { a: 0, v: 0 }; if (past(.36)) c.v += 1.5 * H.d; if (past(.62)) c.v -= 1.7 * H.d; if (past(1.3)) c.v += .9 * H.d; if (jt >= .06 && jt - dt < .06) c.v = Math.max(-3, Math.min(3, c.v + (j?.swing > 0 ? 1 : -1) * rnd(1.35, 2.4) * (this.reduced ? .24 : 1))); c.v += (-88 * c.a - 4.4 * c.v + .5 * Math.sin(t * 2.3)) * dt; c.a += c.v * dt; P[6].set(0, 0, c.a - P[5].z, 0);
    this.bend(); if (this.joints) { const h = VA.set(this.I.chain[0], this.I.chain[1], this.joints[1].W.z), x = h.x, y = h.y; h.applyMatrix4(this.U.uAM.value[4]); P[5].set(h.x - x, h.y - y, 0, P[5].w); this.U.uPv.value[5].set(x, y); P[6].z = c.a; }
    if (Math.random() < dt * 1.6) { const d = this.dip?.[Math.random() < .5 ? 0 : 1]; if (d) W?.hit(d.p.x, d.p.z + .02, .17, .030); }
    this.own.position.set(P[0].x, P[0].y, 0); this.own.rotation.z = P[0].z; const S = this.skull, b = this.U.uBig.value.x, p = S.pv.position.copy(S.at); P[1].set(0, y(.05) + br(.1), z(.05) + bz(.1), 0); this.place(p, 1); P[1].set(0, y(0) + br(0), z(0) + bz(0), 0); S.q.scale.setScalar(S.k0 * b); this.halo.rotation.z = tilt; this.halo.scale.setScalar(b); this.halo.position.set(-.035 * b, (1.28 - drop) * b, -.26 * b); S.pv.rotation.z = P[1].z * 1.2 + Math.sin(t * .7) * .015 + .03 * H.d * sway(H.t - .05, 11, 3.2);
  }
  /** Reuse the reflected sculpture between samples. Ripples, the wet lip
   * and the specular response of the pool still move on every frame. */
  reflect() {
    const R = this.R, M = this.MC, C = this.C, f = this.floor;
    M.copy(C);
    M.position.set(C.position.x, 2 * f - C.position.y, C.position.z);
    M.up.set(0, -1, 0);
    M.lookAt(0, 2 * f - this.cy, 0);
    M.up.set(0, 1, 0);
    M.updateMatrixWorld();
    const uniform = this.pool.material.uniforms.uMV;
    uniform.value.multiplyMatrices(M.projectionMatrix, M.matrixWorldInverse);
    // Oblique near plane through the pool. Hide everything below the surface.
    const pl = (this.pl ||= new THREE.Plane()).set(UP, -f).applyMatrix4(M.matrixWorldInverse);
    const e = M.projectionMatrix.elements;
    const qx = (Math.sign(pl.normal.x) + e[8]) / e[0], qy = (Math.sign(pl.normal.y) + e[9]) / e[5];
    const k = 2 / (pl.normal.x * qx + pl.normal.y * qy - pl.normal.z + pl.constant * (1 + e[10]) / e[14]);
    e[2] = pl.normal.x * k; e[6] = pl.normal.y * k; e[10] = pl.normal.z * k + 1; e[14] = pl.constant * k;
    const normal = this.U.uNM.value, saved = (this.savedNM ||= new THREE.Matrix3()).copy(normal);
    normal.getNormalMatrix((this.m4b ||= new THREE.Matrix4()).multiplyMatrices(M.matrixWorldInverse, this.G.matrixWorld));
    this.pool.visible = this.ash.visible = this.back.visible = false;
    this.U.uMir.value = 1;
    R.setRenderTarget(this.RT);
    R.setClearColor('#050102', 1);
    R.render(this.S, M);
    R.setRenderTarget(null);
    this.U.uMir.value = 0;
    this.pool.visible = this.ash.visible = this.back.visible = true;
    normal.copy(saved);
  }
  render() {
    if (!this.ready) return;
    const R = this.R;
    if (this.pool) {
      const moving = this.jolt < .55 || (this.haul?.t > 0 && this.haul.t < 1.95);
      R.shadowMap.autoUpdate = false;
      if (moving || this.t >= this.nextShadow) {
        R.shadowMap.needsUpdate = true;
        this.nextShadow = this.t + (this.low ? .064 : .040);
      }
      if (this.t >= this.nextMirror) {
        this.reflect();
        this.nextMirror = this.t + (moving ? .046 : this.low ? .095 : .064);
      }
      this.pool.material.uniforms.tW.value = this.bleed.waves.texture;
    }
    if (this.alpha) R.setClearColor(0, 0);
    R.render(this.S, this.C);
  }
  dispose() { if (this.dead) return; this.dead = true; this.ready = false; for (const t of this.maps) { t.dispose(); t.image.close(); } this.maps.clear(); this.noise?.dispose(); this.U.tF.value?.dispose(); this.U.tFi.value?.dispose(); this.S.traverse((o) => { o.geometry?.dispose(); if (o.material) for (const m of [].concat(o.material)) { for (const k in m) m[k]?.isTexture && m[k].dispose(); m.dispose(); } }); this.M?.customDepthMaterial.dispose(); this.A?.customDepthMaterial.dispose(); this.env.dispose(); this.key.shadow.dispose(); this.RT?.dispose(); this.bleed?.dispose(); this.R.dispose(); if (!this.R.getContext().isContextLost()) this.R.forceContextLoss(); }
}
/** Soft tiling noise. */
function mist(n = 256) {
  let s = 777; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, d = new Uint8Array(n * n * 4), L = [6, 13, 27, 55].map((p) => { const g = Float32Array.from({ length: p * p }, r); return (x, y) => { x *= p / n; y *= p / n; const a = x | 0, b = y | 0, u = x - a, v = y - b, e = u * u * (3 - 2 * u), f = v * v * (3 - 2 * v), q = (i, j) => g[(j % p) * p + (i % p)]; return (q(a, b) * (1 - e) + q(a + 1, b) * e) * (1 - f) + (q(a, b + 1) * (1 - e) + q(a + 1, b + 1) * e) * f; }; }); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = (L[0](x, y) * .5 + L[1](x, y) * .27 + L[2](x, y) * .15 + L[3](x, y) * .08 - .22) / .56, i = (y * n + x) * 4; d[i] = d[i + 1] = d[i + 2] = Math.max(0, Math.min(1, v)) * 255; d[i + 3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
