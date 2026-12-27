// What lies under a fleet or goes by under a train: one sheet, one draw, no picture of its own (only the noise every shader has already). It follows the eye, cut into pieces of a metre and a half, so that a swell really lifts it; it lies at a height of its own and not at the hero's feet, or it would climb with him.
//   A.under = { of: a word, y: how high it lies, and any dial of that word by name: colour, crest, foam ('#rrggbb'), swell (metres), foamy (0 to 1), speed (times), heel (degrees the picture leans), run (metres a second the land goes by), track: where the rails lie (z), next: how far off a second pair lies }
//   sea      black water with foam on its backs         blood    thick, slow, it shines           cloud    seen from above, no shine, it boils
//   ice      still, cracked, light in the cracks        void     nothing, and something turns in it    earth    the land beside a line; with `run` it flies past
//   fire     a crust that has split                     mud      the ground between the ditches, nearly still
import * as THREE from 'three';
import { WORLD } from '../render/surface.js';
import { UP } from '../render/lift.js';
const lin = (h) => (typeof h === 'string' ? [1, 3, 5].map((i) => (parseInt(h.slice(i, i + 2), 16) / 255) ** 2.2) : h);
//            deep, crest, foam                         swell foamy speed heel  soft crack shine streak  glow
export const SEAS = {
  sea: ['#0b1a24', '#2f5163', '#a9bcbc', .55, .5, 1, 1.4, [0, 0, 1, 0], 0], blood: ['#1a0203', '#6a0b08', '#c06a58', .40, .22, .5, 1, [0, 0, 1.5, 0], 0], cloud: ['#39424e', '#a7b0ba', '#dfe4e8', 1.5, .5, .8, 1.8, [1, 0, 0, 0], 0],
  ice: ['#16303f', '#7fa3b4', '#d4e6ee', .05, .25, 0, 0, [0, 1, .8, 0], .10], void: ['#050409', '#2a1c44', '#8a66c8', .7, .22, .6, 1.2, [1, 0, 0, 0], .5], earth: ['#231c13', '#66573f', '#a39172', .16, .3, 0, 0, [0, 0, .1, 1], 0], fire: ['#120605', '#3a120a', '#ff7a1e', .22, .3, .35, 0, [0, 1, .3, 0], 3.2], mud: ['#19130d', '#40342a', '#6b5c48', .10, .22, 0, 0, [0, 0, .28, 1], 0],
};
const VS = /* glsl */`uniform sampler2D tNoise; uniform vec4 uUp, uGo; uniform vec3 uAt; uniform float uTime; varying vec3 vP; varying float vH;
float n(vec2 p){ return textureLod(tNoise, p, 0.).r; }
float swell(vec2 p){ float t = uTime * uGo.x; return (sin(p.x * .21 + p.y * .13 + t * .9 + n(p * .006) * 5.) * .5 + sin(p.x * -.11 + p.y * .29 + t * 1.13) * .3 + (n(p * .021 + t * .008) - .5) * 1.1) * uGo.y; }
void main(){ vec3 p = vec3(position.x + uAt.x, uAt.y, position.z + uAt.z); vH = swell(p.xz + vec2(uGo.z, 0.)); p.y += vH; vP = p; vec4 w = vec4(p, 1.); gl_Position = projectionMatrix * viewMatrix * w; }`;
const FS = /* glsl */`precision highp float; uniform sampler2D tNoise; uniform vec4 uUp, uGo, uK; uniform vec3 uDeep, uCrest, uFoam, uEye, uMoon, uMoonC, uSky; uniform float uTime, uGlow, uFoamy, uTrack, uNext; varying vec3 vP; varying float vH;
float n(vec2 p){ return texture2D(tNoise, p).r; }
void main(){ vec2 p = vP.xz + vec2(uGo.z, 0.); float t = uTime * uGo.x; vec3 e = normalize(uEye - vP);
  vec2 a = p * .055 + vec2(t * .012, t * .007), b = p * .13 - vec2(t * .015, -t * .011), c = p * .41 + vec2(-t * .03, t * .024); float d = .012; float h0 = n(a) + n(b) * .5 + n(c) * .22, hx = n(a + vec2(d, 0.)) + n(b + vec2(d * 2.4, 0.)) * .5 + n(c + vec2(d * 7., 0.)) * .22, hz = n(a + vec2(0., d)) + n(b + vec2(0., d * 2.4)) * .5 + n(c + vec2(0., d * 7.)) * .22;
  float rough = 2.4 * (.35 + min(1., uGo.y * 1.4)) ; vec3 N = normalize(vec3((h0 - hx) * rough, 1., (h0 - hz) * rough)); float high = clamp(h0 * .62 + vH / max(.2, uGo.y * 1.7) * .25 - .05, 0., 1.), up = max(0., dot(N, uMoon));
  vec3 col = mix(uDeep, uCrest, smoothstep(.34, .86, high) * (.35 + .65 * up)); vec3 li = uMoonC * up * .30 + uSky * .5;
  if (uK.x > .5) { float m = n(p * .016 + t * .004), m2 = n(p * .05 + m * .6 - t * .008), w = smoothstep(.30, .78, m * .6 + m2 * .4 + vH * .10); col = mix(uDeep, uCrest, w); col = mix(col, uFoam, smoothstep(.62, .95, w) * .7); float v = abs(n(p * .022 + m2 * .15 + t * .003) - .5); col += uFoam * uGlow * smoothstep(.035, 0., v) * (.4 + .6 * m); }
  else if (uK.w > .5) { float q = n(p * vec2(.03, .12)) * .5 + n(p * vec2(.11, .43)) * .3 + n(p * .9) * .2; col = mix(uDeep, uCrest, smoothstep(.12, .88, q)); col = mix(col, uFoam, smoothstep(.55, 1., n(p * .57 + 3.) * .6 + q * .5) * uFoamy); col *= .82 + .36 * n(p * 2.3 + q);
    float z = vP.z - uTrack; if (abs(z - uNext) < 7. && abs(z) > abs(z - uNext)) z -= uNext; if (abs(z) < 7.) { float bed = smoothstep(4.4, 3.4, abs(z)); col = mix(col, mix(uDeep * 1.4, uFoam * .62, n(p * 1.7) * n(p * .8 + .3) * 1.9), bed); float s = abs(fract(p.x / .78) - .5), blur = clamp(abs(uGo.w) * .030, 0., .5), sl = mix(smoothstep(.30, .24, s), .55, blur * 2.) * step(abs(z), 2.7); col = mix(col, vec3(.030, .022, .015), sl * .9); for (int k = 0; k < 2; k++) { float r = abs(abs(z) - 1.9), i = smoothstep(.16, .10, r); col = mix(col, vec3(.05, .048, .05) + smoothstep(.06, .02, r) * vec3(.30, .29, .28), i); } } }
  else { float f = n(p * .16 + vec2(t * .02, 0.)) * .5 + n(p * .55 - t * .012) * .32 + n(p * 1.9) * .18, cap = smoothstep(.98 - uFoamy * .55, 1.25 - uFoamy * .45, high * .85 + f * .75); col = mix(col, uFoam, cap * .75 * (.4 + .6 * f));
    if (uK.y > .5) { vec2 q = p * .035 + (vec2(n(p * .02), n(p * .02 + .5)) - .5) * .5; float k = min(abs(n(q) - .5), abs(n(q * 1.7 + .31) - .5) * .8), l = smoothstep(.030, .004, k), wide = smoothstep(.10, .01, k); col = mix(col, uFoam, l * .8); col += uFoam * uGlow * (l + wide * .22) * (.75 + .25 * sin(t * 2. + p.x * .3)); } }
  vec3 H = normalize(e + uMoon); float sp = pow(max(0., dot(N, H)), 90.) * 2.2 + pow(max(0., dot(N, H)), 14.) * .10, fr = pow(1. - max(0., dot(N, e)), 3.); col = col * (li + .10) + (uMoonC * sp * .32 + uSky * fr * .55) * uK.z; gl_FragColor = vec4(col, 1.); }`;
export class Sheet {
  constructor(A, S, stage, by) {
    const o = this.o = A.under, D = SEAS[o.of || 'sea']; if (!D) throw new Error(`no such sea: ${o.of}. There are: ${Object.keys(SEAS).join(' ')}`); this.stage = stage; this.t = 0; this.run = o.run || 0; this.heel = (o.heel ?? D[6]) * Math.PI / 180; this.swell = o.swell ?? D[3]; const c = (a, b) => ({ value: new THREE.Vector3(...lin(a ?? b)) }), V = () => new THREE.Vector3();
    this.mat = new THREE.ShaderMaterial({ uniforms: { tNoise: WORLD.tNoise, uTime: WORLD.uTime, uEye: { value: V() }, uUp: UP.uUp, uAt: { value: V() }, uGo: { value: new THREE.Vector4(o.speed ?? D[5], this.swell, 0, this.run) }, uK: { value: new THREE.Vector4(...D[7]) }, uDeep: c(o.colour, D[0]), uCrest: c(o.crest, D[1]), uFoam: c(o.foam, D[2]), uFoamy: { value: o.foamy ?? D[4] }, uGlow: { value: o.glow ?? D[8] }, uTrack: { value: o.track ?? -999 }, uNext: { value: o.next ?? 0 }, uMoon: { value: V().copy(stage.moonDir) }, uMoonC: { value: V() }, uSky: { value: V() } }, vertexShader: VS, fragmentShader: FS });
    const g = this.geo = new THREE.PlaneGeometry(108, 108, 72, 72); g.rotateX(-Math.PI / 2); const w = this.mesh = new THREE.Mesh(g, this.mat); w.renderOrder = 3; w.frustumCulled = false; S.add(w); if (this.heel || this.run) stage.rock = { x: 0, y: 0, r: 0 };
    // what goes by: a stretch of land that repeats itself every `span` metres and is pushed along as one piece
    this.span = A.lay.span || 60; this.by = []; if (this.run && A.lay.passing) for (const [m, list] of A.lay.passing) by(m, list).then((h) => { if (!h) return; if (this.gone) h.dispose(); else this.by.push(h); });
  }
  update(dt, x, z) {
    const u = this.mat.uniforms, st = this.stage, q = 1.5; this.t += dt; u.uAt.value.set(Math.round((x - 4) / q) * q, this.o.y, Math.round((z - 4) / q) * q); u.uEye.value.copy(st.C.position); u.uGo.value.z += this.run * dt; if (u.uGo.value.z > 4096) u.uGo.value.z -= 4096; u.uMoon.value.copy(st.moonDir); const k = st.moon.intensity, M = st.moon.color, H = st.hemi.color, y = st.hemi.intensity; u.uMoonC.value.set(M.r * k, M.g * k, M.b * k); u.uSky.value.set(H.r * y, H.g * y, H.b * y);
    const J = st.rock, t = this.t; if (J) { const s = Math.min(1, st.shaky ?? 1); J.r = (this.heel * (.35 + .65 * Math.sin(t * .47) * (.7 + .3 * Math.sin(t * .13))) + (this.run ? Math.sin(t * 9.1) * Math.sin(t * 2.3) * .0016 : 0)) * s; J.y = (this.heel ? Math.sin(t * .61 + 1) * .22 * Math.min(1, this.swell) : 0) * s + (this.run ? Math.abs(Math.sin(t * 5.2)) ** 9 * .035 * s : 0); }
    for (const h of this.by) h.at((this.run * t) % this.span);
  }
  dispose() { this.gone = true; this.geo.dispose(); this.mat.dispose(); for (const h of this.by) h.dispose(); if (this.stage.rock) this.stage.rock = null; }
}
