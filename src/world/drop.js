// The depth under a land whose floors hang (kit: `open: { drop: {...} }`, laid out in slung.js): one sheet that looks like a shaft without an end, and how everything on a rope swings.
import * as THREE from 'three';
import { WORLD } from '../render/surface.js';
import { UP } from '../render/lift.js';
import { GPU } from '../render/gpu.js';
/** How far everything that hangs leans at this moment: x and z in metres to every metre of rope; the third is how much it swings of its own accord. */
export const SWAY = { value: new THREE.Vector4(0, 0, 1, 0), world: true };      // world: the same for everything in a picture (gpu/surface.js)
/** What the swing of a hanging model is, in its own shader. top: how high it is tied (metres over its foot); k: how loosely. */
export const swingGLSL = ([top, k]) => `{ float hh = max(0., ${top.toFixed(2)} - position.y); vec3 at = instanceMatrix[3].xyz; float ph = at.x * .37 + at.z * .61; vec2 sw = vec2(sin(uTime * .83 + ph), cos(uTime * .67 + ph * 1.7)) * ${(.022 * k).toFixed(4)} * uSway.z + vec2(sin(uTime * 2.1 + ph * 3.), 0.) * ${(.004 * k).toFixed(4)} + uSway.xy * ${Math.min(1, k).toFixed(2)}; mat3 im = mat3(instanceMatrix); float s2 = dot(im[0], im[0]); vec3 loc = transpose(im) * vec3(sw.x, 0., sw.y) / s2; transformed += loc * hh; transformed.y += dot(sw, sw) * hh * .5; }`;

/** What turns as a whole (kit.spin: { model: ['z', 4.35] }: round which of its axes, and how high that lies; 'y': like a millstone). Whoever turns it writes the angle into spin(model).value. Its shadow stays where it was. */
const SPIN = {}; export const spin = (name) => (SPIN[name] ||= { value: 0, world: true });
export const spinGLSL = ([axis, y = 0]) => `{ float c = cos(uSpin), s = sin(uSpin); mat2 R = mat2(c, s, -s, c); ${axis === 'y' ? 'transformed.zx = R * transformed.zx;' : axis === 'x' ? `transformed.yz = R * (transformed.yz - vec2(${y.toFixed(3)}, 0.)) + vec2(${y.toFixed(3)}, 0.);` : `transformed.xy = R * (transformed.xy - vec2(0., ${y.toFixed(3)})) + vec2(0., ${y.toFixed(3)});`} }`;

/** The depth: one sheet far under the floors that looks like a shaft without an end. Chains with coffins on them, rows of lights that grow smaller, a wheel that turns, and between them mist that breathes. */
const FS = /* glsl */`precision highp float; uniform sampler2D tNoise; uniform float uTime, uGain; uniform vec3 uEye, uDark, uMist, uHigh, uLamp; uniform vec4 uSway, uWheel; uniform float uBox; varying vec3 vP;
float n(vec2 p){ return texture2D(tNoise, p).r; } float h1(float x){ return fract(sin(x * 91.17 + 3.1) * 4375.85); } float h2(vec2 p){ return fract(sin(dot(p, vec2(12.71, 78.33))) * 4375.85); }
void main(){ vec3 d = normalize(vP - uEye); vec3 col = vec3(0.); float T = 1., br = .5 + .5 * sin(uTime * .42), px = length(vP - uEye) * .0011;
  for (int k = 0; k < 6; k++) { float fk = float(k), dep = k == 0 ? 11. : k == 1 ? 18. : k == 2 ? 28. : k == 3 ? 42. : k == 4 ? 62. : 95., t = (-dep - uEye.y) / d.y; vec2 p = (uEye + d * t).xz + uSway.xy * dep * .5; float w = t * .0011, near = 1. - fk / 6.;
    vec2 q = vec2(p.x - p.y, p.x + p.y) * .7071; float V = 4.6 + fk * 1.5, id = floor(q.x / V), r1 = h1(id + fk * 17.), cx = (id + .25 + .5 * r1) * V + sin(uTime * (.23 + .1 * r1) + id) * .16; float dx = q.x - cx, on = step(.22, h1(id * 1.7 + fk * 5.));
    // the mist of this depth, in slow banks, coming and going
    float m = n(p * (.0085 - fk * .0008) + vec2(uTime * .0030, -uTime * .0021) * (1. + fk * .3) + fk * .37), m2 = n(p * .031 + m * .5 - uTime * .004); float bank = smoothstep(.36, .80, m * .74 + m2 * .26 + (br - .5) * .07 + fk * .025); vec3 mc = mix(uMist, uDark * 1.6, fk / 6.); mc = mix(mc, uHigh, bank * bank * .55 * near); mc = mix(vec3(dot(mc, vec3(.3, .5, .2))), mc, 1. - fk * .10); col += T * mc * bank * (k == 0 ? .08 : .13 + .09 * fk) * uGain;          // the uppermost is a breath and no more: what lies next to the boards must not be lighter than the boards
    T *= 1. - bank * (.13 + .11 * fk);
    if (k < 4) { // a chain, and what hangs on it one under the other
      float y = q.y / (7.5 + 3. * r1) + r1 * 9. + uTime * .012 * (r1 - .5), cell = floor(y), e = (fract(y) - .5) * (7.5 + 3. * r1), kind = h2(vec2(cell, id + fk)); float chain = (1. - smoothstep(.055, .055 + w * 1.5, abs(dx))) * (.55 + .45 * step(.4, fract(q.y * 1.9)));
      float a = abs(dx), half_ = e < -.45 ? mix(.22, .40, (e + 1.25) / .8) : mix(.40, .21, (e + .45) / 1.7), box = (1. - smoothstep(half_, half_ + w * 1.6, a)) * step(-1.25, e) * step(e, 1.25) * step(kind, .72); float bag = (1. - smoothstep(.34, .34 + w * 2., length(vec2(dx, e * .5)))) * step(.72, kind); float sil = max(max(box, bag), chain) * on * uBox; float lit = box * smoothstep(half_ * .1, half_, dx) * .8 + chain * .3;
      col = mix(col, col * .16 + T * (uDark * .22 + uHigh * lit * .34) * near, sil * T * .94 * near); T *= 1. - sil * .94 * near; }
    // lamps in rows: each row a gallery somebody still walks
    float R = 15. - fk * .4, row = floor(q.y / R + fk * .31), S = 1.55 + .22 * fk; vec2 g = vec2(q.x / S + h1(row + fk * 3.) * 7., 0.); float c = floor(g.x), have = step(.42, h2(vec2(row, floor(c / 11.) + fk))) * step(.10, h2(vec2(c, row * 1.3 + fk))); vec2 o = vec2((fract(g.x) - .5) * S, (fract(q.y / R + fk * .31) - .5) * R + 2.2 * abs(sin(c * .2856 + row)) - 1.2 + (h2(vec2(row, fk)) - .5) * 5.); float l2 = dot(o, o), rad = max(.085, w * 1.25), fl = .72 + .28 * sin(uTime * (3. + 4. * h2(vec2(c, row + 4.))) + c * 2.4);
    vec3 lamp = mix(uLamp, uLamp * vec3(.62, .60, 1.5), fk * .15); col += T * lamp * have * fl * (exp(-l2 / (rad * rad)) * 2.3 + .075 / (1. + l2 * 7.) * near) * (.30 + .70 * near);
    if (k == 3) { vec2 z = p - uWheel.xy; float a = atan(z.y, z.x) + uTime * .085, l = length(z), R2 = uWheel.z; float sp = abs(fract(a / 6.2832 * 14.) - .5) / 14. * 6.2832 * l, body = max(max(1. - smoothstep(.45, .6, abs(l - R2)), 1. - smoothstep(.28, .42, abs(l - R2 * .80))), (1. - smoothstep(.20, .34, sp)) * step(l, R2)); body = max(body, 1. - smoothstep(1.7, 1.9, l)); float rim = (1. - smoothstep(.0, .22, length(vec2((fract(a / 6.2832 * 28.) - .5) / 28. * 6.2832 * l, l - R2 * .9)) - .05)) ; col = mix(col, col * .12 + T * uHigh * .05, body * .9 * T); T *= 1. - body * .85; col += T * uLamp * rim * 1.6; }
  }
  col += T * uDark * .70; gl_FragColor = vec4(col, 1.); }`;
/** Its twin in WGSL. */
const FSH = 'fn h1(x: f32) -> f32 { return fract(sin(x * 91.17 + 3.1) * 4375.85); } fn h2(p: vec2f) -> f32 { return fract(sin(dot(p, vec2f(12.71, 78.33))) * 4375.85); }';
const FSW = /* wgsl */`let vP = v1.xyz; let d = normalize(vP - uEye); var col = vec3f(0.); var T = 1.; let br = .5 + .5 * sin(uTime * .42); let px = length(vP - uEye) * .0011; var deps = array<f32, 6>(11., 18., 28., 42., 62., 95.);
  for (var k = 0; k < 6; k++) { let fk = f32(k); let dep = deps[k]; let t = (-dep - uEye.y) / d.y; let p = (uEye + d * t).xz + uSway.xy * dep * .5; let w = t * .0011; let near = 1. - fk / 6.;
    let q = vec2f(p.x - p.y, p.x + p.y) * .7071; let V = 4.6 + fk * 1.5; let id = floor(q.x / V); let r1 = h1(id + fk * 17.); let cx = (id + .25 + .5 * r1) * V + sin(uTime * (.23 + .1 * r1) + id) * .16; let dx = q.x - cx; let on = step(.22, h1(id * 1.7 + fk * 5.));
    let m = N(p * (.0085 - fk * .0008) + vec2f(uTime * .0030, -uTime * .0021) * (1. + fk * .3) + fk * .37); let m2 = N(p * .031 + m * .5 - uTime * .004); let bank = smoothstep(.36, .80, m * .74 + m2 * .26 + (br - .5) * .07 + fk * .025); var mc = mix(uMist, uDark * 1.6, fk / 6.); mc = mix(mc, uHigh, bank * bank * .55 * near); mc = mix(vec3f(dot(mc, vec3f(.3, .5, .2))), mc, 1. - fk * .10); col += T * mc * bank * select(.13 + .09 * fk, .08, k == 0) * uGain;
    T *= 1. - bank * (.13 + .11 * fk);
    if (k < 4) {
      let y = q.y / (7.5 + 3. * r1) + r1 * 9. + uTime * .012 * (r1 - .5); let cell = floor(y); let e = (fract(y) - .5) * (7.5 + 3. * r1); let kind = h2(vec2f(cell, id + fk)); let chain = (1. - smoothstep(.055, .055 + w * 1.5, abs(dx))) * (.55 + .45 * step(.4, fract(q.y * 1.9)));
      let a = abs(dx); let half_ = select(mix(.40, .21, (e + .45) / 1.7), mix(.22, .40, (e + 1.25) / .8), e < -.45); let box = (1. - smoothstep(half_, half_ + w * 1.6, a)) * step(-1.25, e) * step(e, 1.25) * step(kind, .72); let bag = (1. - smoothstep(.34, .34 + w * 2., length(vec2f(dx, e * .5)))) * step(.72, kind); let sil = max(max(box, bag), chain) * on * uBox; let lit = box * smoothstep(half_ * .1, half_, dx) * .8 + chain * .3;
      col = mix(col, col * .16 + T * (uDark * .22 + uHigh * lit * .34) * near, sil * T * .94 * near); T *= 1. - sil * .94 * near; }
    let R = 15. - fk * .4; let row = floor(q.y / R + fk * .31); let S = 1.55 + .22 * fk; let g = vec2f(q.x / S + h1(row + fk * 3.) * 7., 0.); let c = floor(g.x); let have = step(.42, h2(vec2f(row, floor(c / 11.) + fk))) * step(.10, h2(vec2f(c, row * 1.3 + fk))); let o = vec2f((fract(g.x) - .5) * S, (fract(q.y / R + fk * .31) - .5) * R + 2.2 * abs(sin(c * .2856 + row)) - 1.2 + (h2(vec2f(row, fk)) - .5) * 5.); let l2 = dot(o, o); let rad = max(.085, w * 1.25); let fl = .72 + .28 * sin(uTime * (3. + 4. * h2(vec2f(c, row + 4.))) + c * 2.4);
    let lamp = mix(uLamp, uLamp * vec3f(.62, .60, 1.5), fk * .15); col += T * lamp * have * fl * (exp(-l2 / (rad * rad)) * 2.3 + .075 / (1. + l2 * 7.) * near) * (.30 + .70 * near);
    if (k == 3) { let z = p - uWheel.xy; let a = atan2(z.y, z.x) + uTime * .085; let l = length(z); let R2 = uWheel.z; let sp = abs(fract(a / 6.2832 * 14.) - .5) / 14. * 6.2832 * l; var body = max(max(1. - smoothstep(.45, .6, abs(l - R2)), 1. - smoothstep(.28, .42, abs(l - R2 * .80))), (1. - smoothstep(.20, .34, sp)) * step(l, R2)); body = max(body, 1. - smoothstep(1.7, 1.9, l)); let rim = (1. - smoothstep(.0, .22, length(vec2f((fract(a / 6.2832 * 28.) - .5) / 28. * 6.2832 * l, l - R2 * .9)) - .05)); col = mix(col, col * .12 + T * uHigh * .05, body * .9 * T); T *= 1. - body * .85; col += T * uLamp * rim * 1.6; }
  }
  col += T * uDark * .70; gl_FragColor = vec4f(col, 1.);`;
export class Drop {
  constructor(A, kit, S) {
    const D = kit.open.drop, c = (a) => ({ value: new THREE.Vector3(...a) }), w = A.W * A.U, h = A.H * A.U, at = D.wheel ? A.rooms.find((o) => o.kind === D.wheel) || A.rooms[A.rooms.length >> 1] : null;
    const U = { tNoise: WORLD.tNoise, uTime: WORLD.uTime, uEye: WORLD.uEye, uUp: UP.uUp, uSway: SWAY, uGain: { value: D.gain ?? 1 }, uBox: { value: D.coffins ?? 1 }, uDark: c(D.dark), uMist: c(D.mist), uHigh: c(D.high), uLamp: c(D.lamp), uWheel: { value: new THREE.Vector4(at ? at.cx : -999, at ? at.cz : -999, 13, 0) } };
    this.mat = GPU.on ? GPU.shade({ name: 'drop', uniforms: U, head: FSH, vert: 'var w = modelMatrix * vec4f(position, 1.); v1 = vec4f(w.xyz, 0.); w.y += uUp.w; gl_Position = projectionMatrix * viewMatrix * w;', frag: FSW }) : new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'uniform vec4 uUp; varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; w.y += uUp.w; gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: FS });
    const g = this.geo = new THREE.PlaneGeometry(w + 160, h + 160); g.rotateX(-Math.PI / 2); const m = this.mesh = new THREE.Mesh(g, this.mat); m.position.set(w / 2, -(D.at ?? 10), h / 2); m.renderOrder = 3; m.frustumCulled = false; S.add(m);
  }
  dispose() { this.geo.dispose(); this.mat.dispose(); SWAY.value.set(0, 0, 1, 0); }
}
