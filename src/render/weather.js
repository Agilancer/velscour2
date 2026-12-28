// What falls, drifts or rises through the air of a place. One quad per drop, wrapped round the hero on the card itself, so a whole storm costs one draw call.
import * as THREE from 'three';
import { premul, quadGeo } from './fx.js';
import { WORLD } from './surface.js';
import { UP } from './lift.js';
import { GPU } from './gpu.js';
// n how many (at full quality), v how it moves (m/s), sway, s size from/to, how: 0 streak 1 soft 2 spark 3 leaf 4 flake, c colour, a opacity, add glows
export const SKY = {
  storm: { n: 1100, v: [2.6, -17, 1.6], sway: 0, s: [.010, .34], how: 0, c: [.42, .52, .66], a: .34, add: .35, high: 13, bolt: [9, 22] },
  snow: { n: 900, v: [1.1, -1.25, .5], sway: .55, s: [.018, .052], how: 1, c: [.85, .95, 1.15], a: .85, add: .15, high: 12 },
  embers: { n: 420, v: [.5, 1.15, .2], sway: .6, s: [.012, .034], how: 2, c: [4.2, 1.1, .16], a: 1, add: 1, high: 9 },
  spores: { n: 420, v: [.10, .16, .06], sway: .8, s: [.018, .060], how: 2, c: [.25, 2.0, 1.55], a: .8, add: 1, high: 7 },
  leaves: { n: 170, v: [1.0, -.72, .55], sway: 1.2, s: [.055, .115], how: 3, c: [.52, .19, .035], a: 1, add: 0, high: 9 },
  chaff: { n: 210, v: [-3.1, -.34, 1.3], sway: .9, s: [.022, .058], how: 3, c: [.60, .47, .25], a: 1, add: 0, high: 8 },
  dust: { n: 260, v: [.07, -.05, .04], sway: .35, s: [.008, .020], how: 1, c: [1.1, .85, .55], a: .5, add: .8, high: 7 },
  wisps: { n: 150, v: [.12, .22, .10], sway: 1.1, s: [.020, .055], how: 2, c: [.20, 2.1, 1.5], a: .8, add: 1, high: 6 },
  cinders: { n: 260, v: [13, -.25, .6], sway: .5, s: [.012, .030], how: 2, c: [4.4, 1.3, .2], a: 1, add: 1, high: 9 },
  petals: { n: 130, v: [.55, -.48, .40], sway: 1.5, s: [.035, .075], how: 3, c: [.42, .37, .32], a: 1, add: 0, high: 9 },
  gale: { n: 1300, v: [21, -15, 3], sway: 0, s: [.010, .42], how: 0, c: [.42, .52, .66], a: .34, add: .35, high: 13, bolt: [3, 9] },
  spindrift: { n: 240, v: [-9, -.35, .5], sway: .5, s: [.010, .026], how: 2, c: [3.0, 1.25, .55], a: .55, add: 1, high: 9 },                                       // the four winds of the Sky Lanes: everything goes back along the ship
  squall: { n: 1300, v: [-15, -14, 2], sway: 0, s: [.010, .42], how: 0, c: [.42, .54, .68], a: .32, add: .35, high: 13, bolt: [4, 10] },
  blizzard: { n: 1300, v: [-13, -2.6, 1.4], sway: .7, s: [.018, .050], how: 1, c: [.85, .95, 1.15], a: .85, add: .15, high: 11 },
  ashfall: { n: 520, v: [-6, 1.3, .6], sway: .7, s: [.012, .036], how: 2, c: [4.2, 1.0, .14], a: 1, add: 1, high: 10 },
  mist: { n: 170, v: [.25, -.10, .12], sway: .7, s: [.012, .030], how: 2, c: [.55, .85, 2.0], a: .7, add: 1, high: 8 },
};
export class Weather {
  constructor(stage, kind, audio) {
    const K = this.K = SKY[kind]; this.stage = stage; this.audio = audio; if (!K) return; const n = Math.max(40, Math.round(K.n * (stage.Q.amount ?? 1))), q = quadGeo({ a: 4, b: 4 }, n), A = q.buf.array; for (let i = 0; i < A.length; i++) A[i] = Math.random(); q.buf.needsUpdate = true; q.g.instanceCount = n;
    this.box = new THREE.Vector3(34, K.high, 34); this.at = new THREE.Vector3(); this.t = Math.random() * 50; this.wait = K.bolt ? 3 + Math.random() * 6 : 0; this.flash = 0;
    const U = { uT: { value: 0 }, uAt: { value: this.at }, uBox: { value: this.box }, uV: { value: new THREE.Vector3(...K.v) }, uC: { value: new THREE.Vector4(...K.c, K.a) }, uK: { value: new THREE.Vector4(K.sway, K.s[0], K.s[1], K.add) }, uF: { value: 1 }, tNoise: WORLD.tNoise, uUp: UP.uUp };
    this.mat = GPU.on ? GPU.shade({ name: 'weather' + K.how, uniforms: U, attrs: { a: 'vec4', b: 'vec4' }, ...premul, depthTest: true,
      vert: `let u = position.xy; var s = b; var p = a.xyz * uBox + uV * uT * (.75 + .5 * a.w); let sw = uK.x * vec2f(sin(uT * (.6 + b.x) + b.y * 6.28), cos(uT * (.5 + b.y) + b.x * 6.28)); p = vec3f(p.x + sw.x, p.y, p.z + sw.y); let lo = uAt - vec3f(uBox.x * .5, .0, uBox.z * .5); p = (p - lo) - uBox * floor((p - lo) / uBox);      /* mod() for numbers below nought too */ let fd = smoothstep(0., .8, p.y) * ss(uBox.y, uBox.y - 1.6, p.y) * smoothstep(0., 3., min(min(p.x, uBox.x - p.x), min(p.z, uBox.z - p.z))); p += lo;
          let R = vec3f(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); let U = vec3f(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); var w = vec3f(0.);
          ${K.how === 0 ? 'let d = normalize(uV); let e = normalize(cross(d, normalize(cameraPosition - vec3f(0., uUp.w, 0.) - p))); w = p + e * u.x * uK.y + d * u.y * uK.z * (.6 + .8 * b.z);' : K.how === 3 ? 'let r = b.z * 6.28 + uT * (1. + b.w * 2.); let f = cos(uT * (1.6 + b.x * 2.) + b.y * 6.28); let q = mat2x2f(cos(r), -sin(r), sin(r), cos(r)) * (u * vec2f(1., .55)); w = p + (R * q.x + mix(U, vec3f(0., 0., 0.), .0) * q.y * f) * mix(uK.y, uK.z, b.w); s.x = f;' : 'w = p + (R * u.x + U * u.y) * mix(uK.y, uK.z, b.z * b.z);'}
          gl_Position = projectionMatrix * viewMatrix * vec4f(w.x, w.y + uUp.w, w.z, 1.); v1 = vec4f(u, fd, 0.); v2 = s;`,
      frag: `let u = v1.xy; let s = v2; let fd = v1.z; let r = length(u); var a = 0.; var c = uC.rgb; ${K.how === 0 ? 'a = (1. - abs(u.x)) * smoothstep(-1., .6, u.y) * ss(1., .8, u.y);' : K.how === 1 ? 'a = ss(1., .25, r);' : K.how === 2 ? 'a = exp(-r * r * 4.) * ss(1., .6, r) * (.45 + .55 * sin(uT * (2. + s.x * 5.) + s.y * 40.)); c *= 1. + 1.6 * ss(.35, 0., r);' : 'let e = 1. - smoothstep(.0, .06, abs(u.y) - .82 * (1. - u.x * u.x) * (.75 + .25 * cos(u.x * 14.))); a = e; c *= (.45 + .75 * abs(s.x)) * (.7 + .8 * s.y) * mix(1., .6, ss(.10, .0, abs(u.y)));'}
          a *= uC.a * fd * uF; gl_FragColor = vec4f(c * a, a * (1. - uK.w));` })
      : new THREE.ShaderMaterial({ ...premul, depthTest: true, uniforms: U,
      vertexShader: `attribute vec4 a, b; uniform float uT; uniform vec4 uUp; uniform vec3 uAt, uBox, uV; uniform vec4 uK; varying vec2 u; varying vec4 s; varying float fd;
        void main(){ u = position.xy; s = b; vec3 p = a.xyz * uBox + uV * uT * (.75 + .5 * a.w); p.xz += uK.x * vec2(sin(uT * (.6 + b.x) + b.y * 6.28), cos(uT * (.5 + b.y) + b.x * 6.28)); vec3 lo = uAt - vec3(uBox.x * .5, .0, uBox.z * .5); p = mod(p - lo, uBox); fd = smoothstep(0., .8, p.y) * smoothstep(uBox.y, uBox.y - 1.6, p.y) * smoothstep(0., 3., min(min(p.x, uBox.x - p.x), min(p.z, uBox.z - p.z))); p += lo;
          vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), U = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vec3 w;
          ${K.how === 0 ? 'vec3 d = normalize(uV), e = normalize(cross(d, normalize(cameraPosition - vec3(0., uUp.w, 0.) - p))); w = p + e * u.x * uK.y + d * u.y * uK.z * (.6 + .8 * b.z);' : K.how === 3 ? 'float r = b.z * 6.28 + uT * (1. + b.w * 2.), f = cos(uT * (1.6 + b.x * 2.) + b.y * 6.28); vec2 q = mat2(cos(r), -sin(r), sin(r), cos(r)) * (u * vec2(1., .55)); w = p + (R * q.x + mix(U, vec3(0., 0., 0.), .0) * q.y * f) * mix(uK.y, uK.z, b.w); s.x = f;' : 'w = p + (R * u.x + U * u.y) * mix(uK.y, uK.z, b.z * b.z);'}
          gl_Position = projectionMatrix * viewMatrix * vec4(w.x, w.y + uUp.w, w.z, 1.); }`,
      fragmentShader: `precision highp float; uniform vec4 uC, uK; uniform float uT, uF; varying vec2 u; varying vec4 s; varying float fd;
        void main(){ float r = length(u), a; vec3 c = uC.rgb; ${K.how === 0 ? 'a = (1. - abs(u.x)) * smoothstep(-1., .6, u.y) * smoothstep(1., .8, u.y);' : K.how === 1 ? 'a = smoothstep(1., .25, r);' : K.how === 2 ? 'a = exp(-r * r * 4.) * smoothstep(1., .6, r) * (.45 + .55 * sin(uT * (2. + s.x * 5.) + s.y * 40.)); c *= 1. + 1.6 * smoothstep(.35, 0., r);' : 'float e = 1. - smoothstep(.0, .06, abs(u.y) - .82 * (1. - u.x * u.x) * (.75 + .25 * cos(u.x * 14.))); a = e; c *= (.45 + .75 * abs(s.x)) * (.7 + .8 * s.y) * mix(1., .6, smoothstep(.10, .0, abs(u.y)));'}
          a *= uC.a * fd * uF; gl_FragColor = vec4(c * a, a * (1. - uK.w)); }` });
    this.mesh = new THREE.Mesh(q.g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 9; stage.S.add(this.mesh); this.q = q;
  }
  update(dt, x, z) {
    if (!this.K) return; this.t += dt; this.at.set(x, 0, z); this.mat.uniforms.uT.value = this.t; const M = this.stage.mooded, st = this.stage;
    if (this.K.bolt) { this.wait -= dt; if (this.wait < 0) { const [a, b] = this.K.bolt; this.wait = a + Math.random() * (b - a); this.flash = 1; this.again = .12 + Math.random() * .1; const far = Math.random(); this.audio?.play('thunder', .35 + .5 * (1 - far), 0, 0, 1 - far * .3); } if (this.again > 0 && (this.again -= dt) <= 0) this.flash = .8; this.flash *= Math.exp(-7 * dt); st.moon.intensity = M.moonK * (1 + this.flash * 4.5); st.hemi.intensity = M.hemi * (1 + this.flash * 1.6); this.mat.uniforms.uF.value = 1 + this.flash * 1.5; }
  }
  dispose() { if (!this.K) return; this.mesh.removeFromParent(); this.mat.dispose(); this.q.g.dispose(); this.K = null; }
}
