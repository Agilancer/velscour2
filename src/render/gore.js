// Where the blood lies. One texture covers 64 x 64 m round the hero and wraps like a globe: what is spilt stays until the hero is out of sight of
// it. Red channel: how much; green: how fresh (it dries). Every surface reads it (render/surface.js), so floors, stairs, rubble and the feet of
// walls all get wet.
import * as THREE from 'three';
import { WORLD } from './surface.js';
import { sendRange } from './fx.js';
import { GPU } from './gpu.js';

const SPAN = 64, TILE = 16, N = SPAN / TILE, CAP = 512;
export const SPLAT = { drop: 0, spray: 4, burst: 7, pool: 10, smear: 13, foot: 15 };                      // tiles of assets/tex/splat.webp, 4 x 4

export class Gore {
  constructor(R, splats, size = 2048) {
    this.R = R; this.rt = new THREE.WebGLRenderTarget(size, size, { format: GPU.has('flow') ? THREE.RedFormat : THREE.RGFormat, depthBuffer: false, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearFilter }); this.held = new Int32Array(N * N * 2).fill(1e6); this.spills = this.count = 0; this.dry = this.due = 0;
    WORLD.tGore.value = this.rt.texture; WORLD.uGore.value.set(SPAN, 1 / size, 1, 0); this.cam = new THREE.OrthographicCamera(0, 1, 1, 0, -1, 1); const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4).setUsage(THREE.DynamicDrawUsage); this.b = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('a', this.a); g.setAttribute('b', this.b);
    const U = { t: { value: splats } }, most = { depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor };
    const m = GPU.on ? GPU.shade({ name: 'spill', uniforms: U, attrs: { a: 'vec4', b: 'vec4' }, ...most,
      vert: 'let c = cos(b.x); let s = sin(b.x); var p = position.xy * a.zw; p = vec2f(p.x * c - p.y * s, p.x * s + p.y * c) + a.xy; var u = (position.xy + .5) * .96 + .02; let t = floor(b.y + .5); u = (u + vec2f(t % 4., floor(t / 4.))) / 4.; v1 = vec4f(u, b.z, 0.); gl_Position = projectionMatrix * modelViewMatrix * vec4f(p, 0., 1.);',
      frag: 'let v = T(t, vec2f(v1.x, 1. - v1.y)).r * v1.z; var fresh = 0.; if (v > .04) { fresh = 1.; } gl_FragColor = vec4f(v, fresh, 0., 1.);' })
      : new THREE.ShaderMaterial({ uniforms: U, ...most,
      vertexShader: 'attribute vec4 a, b; varying vec2 u; varying float k; void main(){ float c = cos(b.x), s = sin(b.x); vec2 p = position.xy * a.zw; p = vec2(p.x * c - p.y * s, p.x * s + p.y * c) + a.xy; u = (position.xy + .5) * .96 + .02; float t = floor(b.y + .5); u = (u + vec2(mod(t, 4.), floor(t / 4.))) / 4.; k = b.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0., 1.); }',
      fragmentShader: 'uniform sampler2D t; varying vec2 u; varying float k; void main(){ float v = texture2D(t, vec2(u.x, 1. - u.y)).r * k; gl_FragColor = vec4(v, v > .04 ? 1. : 0., 0., 1.); }' });
    this.scene = new THREE.Scene(); this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.scene.add(this.mesh);
    this.dryer = new THREE.Mesh(new THREE.PlaneGeometry(2, 2).translate(.5, .5, 0), GPU.on ? GPU.shade({ name: 'dry', uniforms: {}, depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, vert: 'gl_Position = vec4f(position.xy * 2., 0., 1.);', frag: 'gl_FragColor = vec4f(1., .94, 1., 1.);' }) : new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor, vertexShader: 'void main(){ gl_Position = vec4(position.xy * 2., 0., 1.); }', fragmentShader: 'void main(){ gl_FragColor = vec4(1., .94, 1., 1.); }' })); this.dryer.frustumCulled = false; this.s2 = new THREE.Scene(); this.s2.add(this.dryer);
    if (GPU.on && !GPU.has('flow')) { this.wiper = new THREE.Mesh(this.dryer.geometry, GPU.shade({ name: 'wipe', uniforms: {}, depthTest: false, depthWrite: false, blending: THREE.NoBlending, vert: 'gl_Position = vec4f(position.xy * 2., 0., 1.);', frag: 'gl_FragColor = vec4f(0.);' })); this.wiper.frustumCulled = false; this.s3 = new THREE.Scene(); this.s3.add(this.wiper); }      // WebGPU empties a whole picture or none of it: a corner of it is emptied by drawing nothing over it
    // With flow this target only supplies the new spill's red channel. A black background clears it in the spill pass.
    if (GPU.has('flow')) { this.scene.background = new THREE.Color(0); this.flow = new GPU.Flow(R, this.rt); WORLD.tGore.value = this.flow.tex; }
  }
  /** Spill some: centre, width and length in metres, turn, tile, 0..1. */
  splat(x, z, w, l = w, turn = Math.random() * 6.28, tile = 0, k = 1) {
    // Queue the instances directly in the two upload buffers, including copies over the edges of the map.
    if (this.asleep && (this.spills >= 400 || this.count > CAP - 4)) this.spills = this.count = 0;      // the card is shut (stage.close): the newest blood is what lies there when somebody looks again
    if (this.spills >= 400 || this.count >= CAP) return; this.spills++;
    const r = Math.max(w, l) * .72, u = x - Math.floor(x / SPAN) * SPAN, v = z - Math.floor(z / SPAN) * SPAN;
    const dx = u < r ? SPAN : u > SPAN - r ? -SPAN : 0, dz = v < r ? SPAN : v > SPAN - r ? -SPAN : 0;
    for (let i = 0; i < (dx ? 2 : 1); i++) for (let j = 0; j < (dz ? 2 : 1); j++) {
      if (this.count >= CAP) return; const n = this.count++;
      this.a.setXYZW(n, u + i * dx, v + j * dz, w, l); this.b.setXYZW(n, turn, tile, k, 0);
    }
  }
  clearAll() { this.held.fill(1e6); this.tx = null; this.spills = this.count = 0; }
  /** The floor of another land (build.js): where blood can run, it runs along its joints. */
  floor(maps, scale) { if (this.flow) { this.flow.wear(maps, scale); this.held.fill(1e6); this.tx = null; } }
  /** Where it runs, everybody who walks through it carries it on: a foot comes down every stride. units: whoever walks; bodies: the dead, who leave a broad smear when they are thrown or dragged. */
  tread(units, bodies) {
    if (!this.flow || !(this.flow.awake > 0)) return; const W = this.walks ||= new WeakMap(); this.soles ||= 0;
    const go = (u, x, z, dead) => { let w = W.get(u); if (!w) { W.set(u, { x, z, way: 0, id: (this.soles += 2) % 512, left: 0 }); return; } const dx = x - w.x, dz = z - w.z, d = Math.hypot(dx, dz); w.x = x; w.z = z; if (d > 2.5) { w.way = 0; return; } w.way += d; const k = Math.min(1.8, Math.max(.7, (u.r || .4) / .42));
      if (dead) { if (w.way > .10) { w.way = 0; this.flow.foot(x, z, Math.atan2(dx, dz), w.id, .30 * k, .24 * k, .22); } return; } if (w.way < .62 * k) return; w.way = 0; w.left ^= 1; const s = dx / d, c = dz / d, o = (w.left ? 1 : -1) * .10 * k; this.flow.foot(x + c * o, z - s * o, Math.atan2(s, c), w.id + w.left, .19 * k, .082 * k); };
    for (const u of units) if (u && !u.dead && !(u.y > .3)) go(u, u.x, u.z, false); for (const c of bodies) if (c.t < 4) go(c, c.x, c.z, true);
  }
  /** Where it runs (gpu/flow.js) `rt` holds only what is spilt in this step, and the map everybody reads is the liquid's. */
  run(dt, cx, cz) {
    const { R, held, flow } = this, tx = Math.round(cx / TILE), tz = Math.round(cz / TILE), n = this.count; this.due += dt; if (GPU.rush && tx === this.tx && tz === this.tz && n < 256) return; dt = this.due; this.due = 0; this.tx = tx; this.tz = tz;
    for (let j = tz - 2; j < tz + 2; j++) for (let i = tx - 2; i < tx + 2; i++) { const a = ((i % N) + N) % N, b = ((j % N) + N) % N, o = (b * N + a) * 2; if (held[o] === i && held[o + 1] === j) continue; held[o] = i; held[o + 1] = j; flow.begin(a, b, tx, tz); }
    if (n) { const old = R.getRenderTarget(); this.spills = this.count = 0; sendRange(this.a, n * 4); sendRange(this.b, n * 4); this.g.instanceCount = n; this.cam.left = 0; this.cam.right = SPAN; this.cam.top = SPAN; this.cam.bottom = 0; this.cam.updateProjectionMatrix(); R.setRenderTarget(this.rt); try { R.render(this.scene, this.cam); } finally { R.setRenderTarget(old); } }
    flow.update(dt, cx, cz, n > 0);
  }
  /** How bloody is it here? A rough answer kept on the side, for skills that drink it. */
  update(dt, cx, cz) {
    if (this.flow) return this.run(dt, cx, cz);
    const { R, held } = this, tx = Math.round(cx / TILE), tz = Math.round(cz / TILE), size = this.rt.width, px = size / N; let bound = false; const old = R.getRenderTarget(), auto = R.autoClear; R.autoClear = false;
    for (let j = tz - 2; j < tz + 2; j++) for (let i = tx - 2; i < tx + 2; i++) { const a = ((i % N) + N) % N, b = ((j % N) + N) % N, o = (b * N + a) * 2; if (held[o] === i && held[o + 1] === j) continue; held[o] = i; held[o + 1] = j; if (!bound) { R.setRenderTarget(this.rt); bound = true; } this.rt.scissorTest = true; if (this.wiper) { this.rt.scissor.set(a * px, size - (b + 1) * px, px, px); R.setRenderTarget(this.rt); R.render(this.s3, this.cam); } else { this.rt.scissor.set(a * px, b * px, px, px); R.setRenderTarget(this.rt); R.setClearColor(0, 0); R.clear(true, false, false); } }      /* there the rows of a picture are counted from the top */
    if (this.rt.scissorTest) { this.rt.scissorTest = false; R.setRenderTarget(this.rt); }
    this.dry += dt; if (this.dry > 2.5) { this.dry = 0; R.setRenderTarget(this.rt); R.render(this.s2, this.cam); bound = true; }
    if (this.count) {
      const n = this.count; this.spills = this.count = 0; sendRange(this.a, n * 4); sendRange(this.b, n * 4); this.g.instanceCount = n; this.cam.left = 0; this.cam.right = SPAN; this.cam.top = SPAN; this.cam.bottom = 0; this.cam.updateProjectionMatrix(); R.setRenderTarget(this.rt); R.render(this.scene, this.cam); bound = true;
    }
    if (bound) R.setRenderTarget(old); R.autoClear = auto;
  }
}
