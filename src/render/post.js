// The picture after the picture: lit fog with a glow round every light, bloom in six steps, shock waves that bend the view, and the grade.
import * as THREE from 'three';
import { WORLD } from './surface.js';
import { Outline } from './outline.js';

const VS = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const scene = new THREE.Scene(); scene.add(quad); const cam = new THREE.Camera();
const pass = (frag, uniforms, defines = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'precision highp float; varying vec2 u;\n' + frag, uniforms, defines, depthTest: false, depthWrite: false });
const NL = 14;

export class Post {
  constructor(R, q) {
    this.R = R; this.q = q; this.lines = new Outline(); const HF = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.main = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: q.msaa, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }); this.fog = new THREE.WebGLRenderTarget(4, 4, HF); this.chain = Array.from({ length: q.bloom }, () => new THREE.WebGLRenderTarget(4, 4, HF)); this.up = Array.from({ length: q.bloom - 1 }, () => new THREE.WebGLRenderTarget(4, 4, HF));
    this.L = Array.from({ length: NL }, () => new THREE.Vector4()); this.C = Array.from({ length: NL }, () => new THREE.Vector4()); this.W = Array.from({ length: 4 }, () => new THREE.Vector4()); this.waves = [];
    const v3 = () => ({ value: new THREE.Vector3() });
    this.mFog = pass(`uniform sampler2D tDepth, tNoise; uniform mat4 uInv; uniform vec3 uEye, uHero, uFogC, uLow, uMoon, uMoonC; uniform vec4 uL[${NL}], uC[${NL}]; uniform vec4 uF; uniform float uTime; uniform int uN;
      void main(){ float z = texture2D(tDepth, u).r; vec4 h = uInv * vec4(u * 2. - 1., z * 2. - 1., 1.); vec3 p = h.xyz / h.w, d = p - uEye; float L = length(d); d /= L; 
        float top = uF.x, y0 = uEye.y, a = 0., t1 = L; float tIn = d.y < 0. ? max(0., (top - y0) / d.y) : 0.; float thick = max(0., L - tIn);                 // the layer of ground mist the ray passes through
        vec2 q = p.xz * .035 + d.xz * 2.; float n = texture2D(tNoise, p.xz * .021 + vec2(uTime * .006, uTime * .004)).r * .6 + texture2D(tNoise, p.xz * .067 - vec2(uTime * .011, 0.)).r * .4;
        float low = 1. - exp(-thick * uF.y * smoothstep(.22, .85, n) * 2.4 * smoothstep(top, 0., p.y)), deep = 1. - exp(-max(0., -p.y) * uF.z), far = 1. - exp(-max(0., L - uF.w) * .018);
        vec3 ab = uLow; if (deep > .02 && d.y < -.02) { vec2 v1 = (uEye + d * ((-5. - y0) / d.y)).xz, v2 = (uEye + d * ((-14. - y0) / d.y)).xz; float w1 = texture2D(tNoise, v1 * .013 + uTime * vec2(.0022, .0013)).r, w2 = texture2D(tNoise, v2 * .017 - uTime * vec2(.0016, .0024) + w1 * .12).r, w3 = texture2D(tNoise, v1 * .051 + w2 * .2).r; float m1 = smoothstep(.40, .82, w1 * .72 + w3 * .28), m2 = smoothstep(.45, .85, w2); ab = uLow * (.05 + 1.05 * m1 * m1 + .55 * m2 * m2); }   // what lies under the world: slow banks of it, with black between
        a = 1. - (1. - low) * (1. - deep) * (1. - far); vec3 c = mix(uFogC, ab, deep) * a; vec3 s = vec3(0.);
        for (int i = 0; i < ${NL}; i++) { if (i >= uN) break; vec3 o = uL[i].xyz - uEye; float b = dot(o, d), c2 = dot(o, o) - b * b, w = uL[i].w, k = 1. / sqrt(c2 + w); float I = (atan((L - b) * k) + atan(b * k)) * k; float e = c2 / (uC[i].w * uC[i].w); s += uC[i].rgb * I * max(0., 1. - e) * max(0., 1. - e); }
        float nr = min(1., length(uEye - uHero) / 17.); s *= (.55 + .9 * n) * (1. - deep * .7) * nr * nr;
        gl_FragColor = vec4(c + s, 1. - a); }`,
    { tDepth: { value: this.main.depthTexture }, tNoise: WORLD.tNoise, uInv: { value: new THREE.Matrix4() }, uEye: WORLD.uEye, uHero: WORLD.uHero, uFogC: { value: new THREE.Color(.02, .025, .04) }, uLow: { value: new THREE.Color(.05, .012, .01) }, uMoon: v3(), uMoonC: v3(), uL: { value: this.L }, uC: { value: this.C }, uF: { value: new THREE.Vector4(1.6, .16, .12, 26) }, uTime: WORLD.uTime, uN: { value: 0 } });
    this.mDown = pass('uniform sampler2D t; uniform vec2 px; uniform float first; vec3 s(vec2 o){ vec3 c = texture2D(t, u + o * px).rgb; if (!(c.r + c.g + c.b < 1e5)) c = vec3(0.); c = max(vec3(0.), c); if (first > 0.) { float m = max(c.r, max(c.g, c.b)); c *= smoothstep(.55, 2.2, m); c /= 1. + max(0., m - 12.) * .08; } return c; } void main(){ vec3 a = s(vec2(-2.,2.)), b = s(vec2(0.,2.)), c = s(vec2(2.,2.)), d = s(vec2(-2.,0.)), e = s(vec2(0.)), f = s(vec2(2.,0.)), g = s(vec2(-2.)), h = s(vec2(0.,-2.)), i = s(vec2(2.,-2.)), j = s(vec2(-1.,1.)), k = s(vec2(1.)), l = s(vec2(-1.)), m = s(vec2(1.,-1.)); gl_FragColor = vec4(e * .125 + (a + c + g + i) * .03125 + (b + d + f + h) * .0625 + (j + k + l + m) * .125, 1.); }', { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
    this.mUp = pass('uniform sampler2D t, t2; uniform vec2 px; uniform float k; void main(){ vec3 c = texture2D(t, u).rgb * 4.; for (int i = -1; i < 2; i += 2) { c += texture2D(t, u + vec2(float(i), 0.) * px).rgb * 2. + texture2D(t, u + vec2(0., float(i)) * px).rgb * 2. + texture2D(t, u + vec2(float(i), 1.) * px).rgb + texture2D(t, u + vec2(float(i), -1.) * px).rgb; } gl_FragColor = vec4(c / 16. * k + texture2D(t2, u).rgb, 1.); }', { t: { value: null }, t2: { value: null }, px: { value: new THREE.Vector2() }, k: { value: 1 } });
    this.mOut = pass(`uniform sampler2D tMain, tFog, tBloom, tNoise; uniform vec4 uW[4]; uniform vec3 uTint, uShade, uHurt; uniform float uAsp, uTime, uExp, uBloom, uSat, uCon, uAb, uFade, uDesat, uGrain; uniform vec2 uHeat, uLine; uniform sampler2D tLine;
      void main(){ vec2 p = u, c = u - .5, eg = smoothstep(vec2(0.), vec2(.06), u) * smoothstep(vec2(1.), vec2(.94), u); float edge = eg.x * eg.y;
        for (int i = 0; i < 4; i++) { if (uW[i].w <= 0.) continue; vec2 d = p - uW[i].xy; d.x *= uAsp; float r = length(d), k = (r - uW[i].z) / .07; float w = exp(-k * k) * uW[i].w; p -= normalize(d + 1e-5) * w * edge * .035 * vec2(1. / uAsp, 1.); }
        if (uHeat.x > 0.) p += (texture2D(tNoise, vec2(u.x * 2.4 * uAsp, u.y * 2.4 - uTime * .35)).rg - .5) * .006 * uHeat.x;
        float ab = uAb * dot(c, c); vec3 m = vec3(texture2D(tMain, p + c * ab).r, texture2D(tMain, p).g, texture2D(tMain, p - c * ab).b); vec4 f = texture2D(tFog, p); vec3 h = max(vec3(0.), m) * f.a + f.rgb + texture2D(tBloom, p).rgb * uBloom;
        float vg = 1. - smoothstep(.32, 1.05, length(c * vec2(mix(1., uAsp, .35), 1.) * 1.35)) * .62; h *= vg * uExp; float mx = max(h.r, max(h.g, h.b)); if (mx > 1.5) h *= (1.5 + (1. - exp((1.5 - mx) / 4.)) * 2.4) / mx;
        vec3 x = h; mat3 A = mat3(.59719,.07600,.02840, .35458,.90834,.13383, .04823,.01566,.83777), B = mat3(1.60475,-.10208,-.00327, -.53108,1.10813,-.07276, -.07367,-.00605,1.07602); x = A * x; x = (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .4329510) + .238081); x = clamp(B * x, 0., 1.);
        float l = dot(x, vec3(.25, .6, .15)); x = mix(vec3(l), x, uSat * (1. - uDesat)); x = mix(x * uShade, x * uTint, smoothstep(.0, .6, l)); x = mix(vec3(.18), x, uCon); x = mix(x, x * vec3(1.05, .22, .18) + vec3(.16, .004, .002), min(.85, smoothstep(.10, .46, dot(c, c)) * uHurt.r * 2.));
        x = pow(clamp(x, 0., 1.), vec3(1. / 2.2)); if (uLine.x > 0.) {                                                      // the lines the player asked for (outline.js)
          float in0 = texture2D(tLine, p).a; vec3 o = vec3(0.), far = vec3(0.); for (int i = 0; i < 8; i++) { float a = float(i) * .7854; vec2 q = vec2(cos(a), sin(a)) * uLine; o = max(o, texture2D(tLine, p + q).rgb); far += texture2D(tLine, p + q * 2.7).rgb; }
          o = min(vec3(1.), (o * .92 + far * .05) * (1. - in0)); x = 1. - (1. - x) * (1. - o); }
        float g = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61., vec2(12.9898, 78.233))) * 43758.5453) - .5; x += g * uGrain * (1. - l * .7); gl_FragColor = vec4(x * uFade, 1.); }`,
    { tMain: { value: this.main.texture }, tFog: { value: this.fog.texture }, tBloom: { value: null }, tNoise: WORLD.tNoise, uW: { value: this.W }, uTint: { value: new THREE.Color(1.04, 1, .94) }, uShade: { value: new THREE.Color(.92, .97, 1.08) }, uHurt: { value: new THREE.Color(0, 0, 0) }, uAsp: { value: 1 }, uTime: WORLD.uTime, uExp: { value: 1 }, uBloom: { value: .34 }, uSat: { value: 1.12 }, uCon: { value: 1.06 }, uAb: { value: .004 }, uFade: { value: 1 }, uDesat: { value: 0 }, uGrain: { value: .035 }, uHeat: { value: new THREE.Vector2() }, uLine: { value: new THREE.Vector2() }, tLine: { value: this.lines.mask.texture } });
  }
  size(w, h) { this.w = w; this.h = h; this.main.setSize(w, h); this.lines.size(w, h); const k = this.q.fog; this.fog.setSize(Math.ceil(w / k), Math.ceil(h / k)); let a = w, b = h; this.chain.forEach((t, i) => { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); t.setSize(a, b); if (i < this.up.length) this.up[i].setSize(a, b); }); this.mOut.uniforms.uAsp.value = w / h; }
  /** A ring that bends the picture: a world point, strength 0..1, how wide it grows (share of the screen height), seconds. */
  wave(x, y, z, k = .6, r = .5, dur = .5) { this.waves.push({ p: new THREE.Vector3(x, y, z), k, r, dur, t: 0 }); if (this.waves.length > 4) this.waves.shift(); }
  go(mat, target) { quad.material = mat; this.R.setRenderTarget(target); this.R.render(scene, cam); }
  render(S, C, lights, dt) {
    const { R, chain, up, L, C: K } = this; R.setRenderTarget(this.main); R.clear(); R.render(S, C);
    const F = this.mFog.uniforms; F.uInv.value.copy(C.matrixWorld).multiply(C.projectionMatrixInverse); let n = 0; for (const l of lights.near) { if (n >= NL) break; const s = l.halo ?? 1; if (!s) continue; L[n].set(l.x, l.y, l.z, l.core ?? .25); const e = l.now * .0042 * s; K[n].set(l.c[0] * e, l.c[1] * e, l.c[2] * e, l.r * .7); n++; } F.uN.value = n; this.go(this.mFog, this.fog);
    const w0 = this.w, h0 = this.h; let src = this.main.texture, w = w0, h = h0; chain.forEach((t, i) => { const U = this.mDown.uniforms; U.t.value = src; U.px.value.set(1 / w, 1 / h); U.first.value = i ? 0 : 1; this.go(this.mDown, t); src = t.texture; w = t.width; h = t.height; });
    for (let i = up.length - 1; i >= 0; i--) { const U = this.mUp.uniforms, from = i === up.length - 1 ? chain[i + 1] : up[i + 1]; U.t.value = from.texture; U.t2.value = chain[i].texture; U.px.value.set(1 / from.width, 1 / from.height); U.k.value = .95; this.go(this.mUp, up[i]); }
    const U = this.mOut.uniforms, px = Math.max(1.35, Math.min(w0, h0) / 430); if (this.lines.draw(R, C, this.main.depthTexture)) U.uLine.value.set(px / w0, px / h0); else U.uLine.value.set(0, 0); U.tBloom.value = up[0].texture; this.waves = this.waves.filter((o) => (o.t += dt) < o.dur); for (let i = 0; i < 4; i++) { const o = this.waves[i]; if (!o) { this.W[i].w = 0; continue; } const p = o.v ||= new THREE.Vector3(); p.copy(o.p).project(C); const t = o.t / o.dur; this.W[i].set(p.x * .5 + .5, p.y * .5 + .5, o.r * (1 - (1 - t) ** 2.2), o.k * (1 - t) ** 1.3); }
    this.go(this.mOut, null);
  }
}
