// Only here: the lamps below. A chimney smokes: down there a door has opened, and four breaths later somebody climbs out of it in his nightcap. Whoever walks up to the stack first and pushes the pot down it has a house that stays at home.
// And the water itself, which is no danger until the sum comes out: a clear sheet over the streets, half a metre under the gutters, that lets the lit windows through. When the Tallyman has added up, it comes over the roof.
import * as THREE from 'three';
import { GPU } from '../../render/gpu.js';
import { rule } from '../quick.js'; import { WORLD } from '../../render/surface.js'; import { UP, UPGLSL } from '../../render/lift.js';
const VS = UPGLSL + 'varying vec3 vP; uniform float uLie; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; w.y = uLie + upAt(w.xz); gl_Position = projectionMatrix * viewMatrix * w; }';
const FS = /* glsl */`precision highp float; varying vec3 vP; uniform sampler2D tNoise; uniform float uTime, uOver; uniform vec3 uDeep, uShine;
float n(vec2 p){ return texture2D(tNoise, p).r; }
void main(){ vec2 p = vP.xz, a = p * .052 + vec2(uTime * .011, uTime * .006), b = p * .067 - vec2(uTime * .008, -uTime * .010); float w1 = n(a + n(b) * .10), w2 = n(b * 1.9 + w1 * .16), e = abs(w1 - w2);
  float net = pow(1. - smoothstep(.0, .11, e), 3.), far = n(p * .012 + 3.);                                      // the net of light that lies on clear water, finer than any wave
  float swell = n(p * vec2(.021, .034) + uTime * .012), glint = smoothstep(.80, .97, n(p * vec2(.31, .55) + vec2(uTime * .05, -uTime * .03)) * .62 + swell * .52);      // and the moon in it, broken small
  float al = mix(.34, .52, far) + uOver * .10; vec3 c = uDeep * al * (.8 + .5 * swell) + uShine * (net * .075 + glint * .55); gl_FragColor = vec4(c, al); }`;
const WG = { vert: 'let w = modelMatrix * vec4f(position, 1.); v1 = vec4f(w.xyz, 0.); gl_Position = projectionMatrix * viewMatrix * vec4f(w.x, uLie + UPAT(w.xz), w.z, 1.);',      // the same for WebGPU (gpu/shade.js)
  frag: `let p = v1.xz; let a = p * .052 + vec2f(uTime * .011, uTime * .006); let b = p * .067 - vec2f(uTime * .008, -uTime * .010); let w1 = N(a + N(b) * .10); let w2 = N(b * 1.9 + w1 * .16); let e = abs(w1 - w2); let net = pow(1. - ss(.0, .11, e), 3.); let far = N(p * .012 + 3.);
    let swell = N(p * vec2f(.021, .034) + uTime * .012); let glint = ss(.80, .97, N(p * vec2f(.31, .55) + vec2f(uTime * .05, -uTime * .03)) * .62 + swell * .52); let al = mix(.34, .52, far) + uOver * .10; let c = uDeep * al * (.8 + .5 * swell) + uShine * (net * .075 + glint * .55); gl_FragColor = vec4f(c, al);` };
/** The sheet of water: it goes where the hero goes, and lies as high as the roofs round it. */
const water = (R) => {
  const g = new THREE.PlaneGeometry(76, 76, 46, 46).rotateX(-Math.PI / 2), uniforms = { ...UP, tNoise: WORLD.tNoise, uTime: WORLD.uTime, uLie: { value: -.55 }, uOver: { value: 0 }, uDeep: { value: new THREE.Vector3(.010, .070, .088) }, uShine: { value: new THREE.Vector3(.34, .72, .80) } }, is = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation }, m = GPU.on ? GPU.shade({ name: 'streets', uniforms, ...is, ...WG }) : new THREE.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader: FS, ...is });
  const o = R.water = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = 4; o.userData.u = m.uniforms; R.G.stage.S.add(o);
};
export const Lamps = rule({
  lamps: { kind: 'nest', of: 'smoke', c: [.86, .74, .44], edge: [1.2, .86, .34], by: 'v_mercy_stack', calls: 'v_mercy_householder', every: 7, most: 3, body: 'flame', size: .55, n: 10, gives: .06, says: ['Somebody down there has opened his door', 'That house stays at home'] },
}, {
  stages: {}, says: ['He calls them up, house by house', 'The sum has come out. The water rises'],
  begin(R) { water(R); R.high = 0; },
  more(R, dt) { const { G } = R, w = R.water, b = G.boss, up = b && !b.dead && R.phase > 1 ? 1 : 0; if (!w) return; R.high += Math.sign(up - R.high) * Math.min(Math.abs(up - R.high), dt * .28); w.position.set(Math.round(G.hero.x / 1.65) * 1.65, 0, Math.round(G.hero.z / 1.65) * 1.65); w.userData.u.uLie.value = -.55 + R.high * .70 + Math.sin(G.t * .5) * .03; w.userData.u.uOver.value = R.high; },
  end(R) { const w = R.water; if (!w) return; w.removeFromParent(); w.geometry.dispose(); w.material.dispose(); R.water = null; },
});
