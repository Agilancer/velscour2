// Where the blood lies. One texture covers 64 x 64 m round the hero and wraps like a globe: what is spilt stays until the hero is out of sight of
// it. Red channel: how much; green: how fresh (it dries). Every surface reads it (render/surface.js), so floors, stairs, rubble and the feet of
// walls all get wet.
import * as THREE from 'three';
import { WORLD } from './surface.js';

const SPAN = 64, TILE = 16, N = SPAN / TILE, CAP = 512;
export const SPLAT = { drop: 0, spray: 4, burst: 7, pool: 10, smear: 13, foot: 15 };                      // tiles of assets/tex/splat.webp, 4 x 4

export class Gore {
  constructor(R, splats, size = 2048) {
    this.R = R; this.rt = new THREE.WebGLRenderTarget(size, size, { depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearFilter }); this.held = new Int32Array(N * N * 2).fill(1e6); this.q = []; this.dry = 0;
    WORLD.tGore.value = this.rt.texture; WORLD.uGore.value.set(SPAN, 1 / size, 1, 0); this.cam = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1); const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4); this.b = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4); g.setAttribute('a', this.a); g.setAttribute('b', this.b);
    const m = new THREE.ShaderMaterial({ uniforms: { t: { value: splats } }, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      vertexShader: 'attribute vec4 a, b; varying vec2 u; varying float k; void main(){ float c = cos(b.x), s = sin(b.x); vec2 p = position.xy * a.zw; p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) + a.xy; u = (position.xy + .5) * .96 + .02; float t = floor(b.y + .5); u = (u + vec2(mod(t, 4.), floor(t / 4.))) / 4.; k = b.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0., 1.); }',
      fragmentShader: 'uniform sampler2D t; varying vec2 u; varying float k; void main(){ float v = texture2D(t, vec2(u.x, 1. - u.y)).r * k; gl_FragColor = vec4(v, v > .04 ? 1. : 0., 0., 1.); }' });
    this.scene = new THREE.Scene(); this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.scene.add(this.mesh);
    this.dryer = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).translate(.5, .5, 0), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, vertexShader: 'void main(){ gl_Position = vec4(position.xy * 2., 0., 1.); }', fragmentShader: 'void main(){ gl_FragColor = vec4(1., .94, 1., 1.); }' })); this.dryer.frustumCulled = false; this.s2 = new THREE.Scene(); this.s2.add(this.dryer);
  }
  /** Spill some: centre, width and length in metres, turn, tile, 0..1. */
  splat(x, z, w, l = w, turn = Math.random() * 6.28, tile = 0, k = 1) { if (this.q.length < 400) this.q.push([x, z, w, l, turn, tile, k]); }
  clearAll() { this.held.fill(1e6); this.q.length = 0; }
  /** How bloody is it here? A rough answer kept on the side, for skills that drink it. */
  update(dt, cx, cz) {
    const { R, held, q } = this, tx = Math.round(cx / TILE), tz = Math.round(cz / TILE), size = this.rt.width, px = size / N; let bound = false; const old = R.getRenderTarget(), auto = R.autoClear; R.autoClear = false;
    for (let j = tz - 2; j < tz + 2; j++) for (let i = tx - 2; i < tx + 2; i++) { const a = ((i % N) + N) % N, b = ((j % N) + N) % N, o = (b * N + a) * 2; if (held[o] === i && held[o + 1] === j) continue; held[o] = i; held[o + 1] = j; if (!bound) { R.setRenderTarget(this.rt); bound = true; } this.rt.scissorTest = true; this.rt.scissor.set(a * px, b * px, px, px); R.setRenderTarget(this.rt); R.setClearColor(0, 0); R.clear(true, false, false); }
    if (this.rt.scissorTest) { this.rt.scissorTest = false; R.setRenderTarget(this.rt); }
    this.dry += dt; if (this.dry > 2.5) { this.dry = 0; R.setRenderTarget(this.rt); R.render(this.s2, this.cam); bound = true; }
    if (q.length) {
      let n = 0; const A = this.a.array, B = this.b.array; for (const [x, z, w, l, t, tile, k] of q) { const r = Math.max(w, l) * .72, ux = x - Math.floor(x / SPAN) * SPAN, uz = z - Math.floor(z / SPAN) * SPAN; for (const ox of ux < r ? [0, SPAN] : ux > SPAN - r ? [0, -SPAN] : [0]) for (const oz of uz < r ? [0, SPAN] : uz > SPAN - r ? [0, -SPAN] : [0]) { if (n >= CAP) break; A.set([ux + ox, uz + oz, w, l], n * 4); B.set([t, tile, k, 0], n * 4); n++; } }
      q.length = 0; this.a.needsUpdate = this.b.needsUpdate = true; this.g.instanceCount = n; this.cam.left = 0; this.cam.right = SPAN; this.cam.top = SPAN; this.cam.bottom = 0; this.cam.updateProjectionMatrix(); R.setRenderTarget(this.rt); R.render(this.scene, this.cam); bound = true;
    }
    if (bound) R.setRenderTarget(old); R.autoClear = auto;
  }
}
