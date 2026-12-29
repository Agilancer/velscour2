// Drops, sparks and embers by the ten thousand, born, moved and drawn by the card (only WebGPU can: GPU.has('swarm')). They come beside the sprites of fx.js, not instead of
// them: whoever asks for a burst of blood, sparks or embers there gets the same burst here once more, in fine. The processor only says "so many, from here, that way".
// A drop of blood that lands gives what it holds to the liquid on the floor (flow.js): a spray leaves a real trail of dots, and many drops in one place run together.
//   P   four numbers three times for each: where, how old | how fast, how long it lives | how large, which kind, its own chance number, -
//   K   its colour and strength, packed          E   the bursts asked for since the last step (at most 96)
import * as T from 'three/webgpu';
import { wgslFn, texture, storage, instancedArray, uniform, globalId, instanceIndex, positionGeometry, cameraProjectionMatrix, cameraViewMatrix, varying } from 'three/tsl';
import { LIB, upOf, node, tex } from './lib.js';
import { lampKit } from './shade.js';
import { WORLD } from '../surface.js';
import { UP } from '../lift.js';
import { GPU } from '../gpu.js';

const MOST = 96, WIDE = 6, SIZE = { low: 6144, mid: 16384, high: 131072 }, MORE = { low: 2, mid: 5, high: 14 };
export const KIND = { blood: 0, spark: 1, ember: 2, ash: 3, mist: 4 };      // 5: blood that has struck a wall and runs down it
const RND = wgslFn('fn rnd(s: ptr<function, u32>) -> f32 { *s = *s * 747796405u + 2891336453u; let w = ((*s >> ((*s >> 28u) + 4u)) ^ *s) * 277803737u; return f32((w >> 22u) ^ w) / 4294967295.; }');

const BORN = wgslFn(`fn born(id: vec3u, P: ptr<storage, array<vec4f>, read_write>, K: ptr<storage, array<vec2u>, read_write>, E: ptr<storage, array<vec4f>, read_write>, head: u32, cap: u32, all: u32, bursts: u32, seed: u32) -> void {
  if (id.x >= all) { return; } var e = 0u; for (var i = 0u; i < bursts; i++) { if (f32(id.x) >= E[i * ${WIDE}u].w) { e = i * ${WIDE}u; } } var s = ((id.x + 1u) * 2654435761u) ^ seed; _ = rnd(&s);
  let a = E[e]; let b = E[e + 1u]; let v = E[e + 2u]; let z = E[e + 3u]; let c = E[e + 4u]; let m = E[e + 5u];
  var d = vec3f(rnd(&s), rnd(&s), rnd(&s)) * 2. - 1.; d /= max(length(d), .05); if (b.w >= 0.) { d = b.xyz + d * b.w; } else if (b.w < -1.5) { d.y = abs(d.y) * b.y; }
  var at = a.xyz; if (m.x < 0.) { let t = rnd(&s) * 6.2832; at += vec3f(cos(t), 0., sin(t)) * -m.x; } else { at += d * m.x * rnd(&s); } at.y = max(at.y, .03);
  let q = rnd(&s); let i = ((head + id.x) % cap) * 3u; let small = pow(rnd(&s), 2.2);                                                   // many fine ones, few large
  P[i] = vec4f(at, 0.); P[i + 1u] = vec4f(d * mix(v.x, v.y, q) * mix(1.25, .7, small) + vec3f(m.z, mix(v.z, v.w, rnd(&s)), m.w), mix(z.z, z.w, rnd(&s))); P[i + 2u] = vec4f(mix(z.x, z.y, small), m.y, rnd(&s), 0.);
  K[i / 3u] = vec2u(pack2x16float(c.rg), pack2x16float(c.ba)); }`, [RND]);

/** How far behind (above nought) what is drawn at its place a drop is, in metres, by the last picture; out of the picture is nowhere. */
const BEHIND = (ms) => wgslFn(`fn behind(p: vec3f, up: f32, t: ${ms ? 'texture_depth_multisampled_2d' : 'texture_depth_2d'}, VP: mat4x4f, near: f32, far: f32) -> f32 { let q = VP * vec4f(p.x, p.y + up, p.z, 1.); let u = q.xy / q.w * vec2f(.5, -.5) + .5; if (any(u < vec2f(0.)) || any(u > vec2f(1.))) { return -99.; } let s = vec2f(textureDimensions(t)); let d = textureLoad(t, vec2i(min(u * s, s - 1.)), 0); return q.w - near * far / (far - (far - near) * d); }`);
const LIVE = (ms) => wgslFn(`fn live(id: vec3u, P: ptr<storage, array<vec4f>, read_write>, J: ptr<storage, array<atomic<u32>>, read_write>, tNoise: texture_2d<f32>, tNoise_s: sampler, n: i32, cap: u32, dt: f32, time: f32, wind: f32, gap: f32, tDepth: ${ms ? 'texture_depth_multisampled_2d' : 'texture_depth_2d'}, VP: mat4x4f, near: f32, far: f32, tUp: texture_2d<f32>, tUp_s: sampler, uUp: vec4f) -> void {
  if (id.x >= cap) { return; } let i = id.x * 3u; var p = P[i]; var v = P[i + 1u]; if (p.w >= v.w) { return; } if (gap > 0.) { P[i].w = p.w + gap; return; } var m = P[i + 2u]; var kind = i32(m.y + .5); p.w += dt; let up = upOf(tUp, tUp_s, uUp, p.xz).x;
  if (kind == 5) {                                                             // it sticks to a wall and runs down, slower and slower, until it is dry or on the floor; if what it stuck to is gone, it falls
    let run = .55 * exp(-m.w * (1.1 + 2.2 * m.z)) * ss(.008, .03, m.x) * dt; p.y -= run; m.w += run; let b = behind(p.xyz, up, tDepth, VP, near, far); if (b < -.45) { kind = 0; m.y = 0.; v = vec4f(0., -.5, 0., 2.); p.w = .2; } P[i + 2u] = m; if (kind == 5 && p.y > .02) { P[i] = p; return; } kind = 0; v.y = -.1; }
  if (kind == 0) { v = vec4f(v.xyz * exp(-.7 * dt) - vec3f(0., 11. * dt, 0.), v.w); }
  else if (kind == 1) { v = vec4f(v.xyz * exp(-1.4 * dt) - vec3f(0., 7. * dt, 0.), v.w); }
  else { let f = p.xz * .13 + vec2f(m.z, p.y * .11); let w = textureSampleLevel(tNoise, tNoise_s, f + time * .021, 0.).rgb - .5; let k = select(vec3f(3.4, 2.4, 3.4), vec3f(1.6, .5, 1.6), kind == 3);
    v = vec4f(v.xyz * exp(-select(1.5, 4.5, kind == 4) * dt) + (w * k * 3. + vec3f(0., select(select(-.5, 1.5, kind == 2), -.12, kind == 4), 0.)) * dt, v.w); }
  if (kind != 0) { v.x += wind * dt; } p = vec4f(p.xyz + v.xyz * dt, p.w);
  if (kind == 0 && p.y > .22 && p.w > .06 && abs(wind) < .01) { let b = behind(p.xyz, up, tDepth, VP, near, far); if (b > 0. && b < .5) { P[i] = vec4f(p.xyz, 0.); P[i + 1u] = vec4f(0., 0., 0., 7. + 6. * m.z); P[i + 2u] = vec4f(max(m.x, min(m.x * 1.6, .06)), 5., m.z, 0.); return; } }
  if (p.y < .02 && v.y < 0.) {
    if (kind == 0) { p.w = v.w + 1.; if (n > 1) { let side = 64. / f32(n); let whole = 2.6 * m.x * m.x / (side * side); let len = min(4., length(v.xz) * .5 / (side * 16.)); let dots = 1 + i32(len);      // fast and flat it draws a dash, straight down a dot
        for (var j = 0; j < dots; j++) { let q = p.xz + normalize(v.xz + 1e-4) * side * f32(j); let c = vec2i(floor(vec2f(fract(q.x / 64.), 1. - fract(q.y / 64.)) * f32(n))) & vec2i(n - 1); atomicAdd(&J[c.y * n + c.x], u32(clamp(whole / f32(dots), 0., 1.4) * 4096.)); } } }
    else if (kind == 1) { p.y = .02; v = vec4f(v.x * .6, -v.y * .42, v.z * .6, v.w); } else { p.y = .02; v = vec4f(v.x * .8, 0., v.z * .8, v.w); } }
  P[i] = p; P[i + 1u] = v; }`, [...LIB, upOf, BEHIND(ms)]);

// Keep the ring's blending order. One bit per slot, a local offset per word and a subtotal per 1024 slots.
// Only the last pass writes drawIndexedIndirect. There is no readback or CPU guess at the life of a drop on a wall.
const MASK = wgslFn(`fn swarmMask(id: vec3u, P: ptr<storage, array<vec4f>, read_write>, M: ptr<storage, array<u32>, read_write>, words: u32, used: u32) -> void {
  if (id.x >= words) { return; }
  var bits = 0u; let count = min(32u, used - id.x * 32u);
  for (var j = 0u; j < count; j++) { let i = (id.x * 32u + j) * 3u; if (P[i].w < P[i + 1u].w) { bits |= 1u << j; } }
  M[id.x] = bits;
}`);
const SUM = wgslFn(`fn swarmSum(id: vec3u, M: ptr<storage, array<u32>, read_write>, O: ptr<storage, array<u32>, read_write>, G: ptr<storage, array<u32>, read_write>, words: u32) -> void {
  let start = id.x * 32u; if (start >= words) { return; }
  var n = 0u;
  for (var i = start; i < min(start + 32u, words); i++) { O[i] = n; n += countOneBits(M[i]); }
  G[id.x] = n;
}`);
const GATHER = wgslFn(`fn swarmGather(id: vec3u, M: ptr<storage, array<u32>, read_write>, O: ptr<storage, array<u32>, read_write>, G: ptr<storage, array<u32>, read_write>, I: ptr<storage, array<u32>, read_write>, A: ptr<storage, array<u32>, read_write>, words: u32) -> void {
  if (id.x >= words) { return; }
  var bits = M[id.x]; let last = id.x == words - 1u;
  if (bits == 0u && !last) { return; }
  var at = 0u;
  if (words <= 32u) {
    // At most one group. Count preceding bits directly, without a separate scan dispatch.
    for (var i = 0u; i < id.x; i++) { at += countOneBits(M[i]); }
  } else {
    at = O[id.x];
    for (var i = 0u; i < id.x / 32u; i++) { at += G[i]; }
  }
  while (bits != 0u) { I[at] = id.x * 32u + firstTrailingBit(bits); bits &= bits - 1u; at++; }
  if (last) { A[0] = 6u; A[1] = at; A[2] = 0u; A[3] = 0u; A[4] = 0u; }
}`);

const VERT = (K) => wgslFn(K.ask(`fn swarmV(o: vec3f, p: vec4f, v: vec4f, m: vec4f, k: vec2u, P: mat4x4f, V: mat4x4f, tGrid: ${K.types[0]}, tLights: ${K.types[1]}, uGrid: vec4f, uAmb: vec3f, tUp: texture_2d<f32>, tUp_s: sampler, uUp: vec4f) -> mat4x4f {
  if (p.w >= v.w) { return mat4x4f(vec4f(2., 2., 2., 1.), vec4f(0.), vec4f(0.), vec4f(0.)); }
  let kind = i32(m.y + .5); let t = p.w / v.w; var q = V * vec4f(p.x, p.y + upOf(tUp, tUp_s, uUp, p.xz).x, p.z, 1.); let w = (V * vec4f(v.xyz, 0.)).xyz; let len = length(w.xy); var size = m.x; if (kind == 4) { size *= 1. + 3. * t; } if (kind == 1) { size *= 1. - .6 * t; }
  var ax = vec2f(0., 1.); if (len > .05) { ax = w.xy / len; } var long = 1.; if (kind == 0) { long = 1.15 + min(len * .42, 5.) * (.5 + m.z); size *= mix(1., .62, min(1., len * .12)); } else if (kind == 1) { long = 1. + min(len * .85, 9.); }
  if (kind == 5) { ax = -normalize((V * vec4f(0., 1., 0., 0.)).xy); long = 1. + m.w * .5 / size; q = vec4f(q.xy - ax * m.w * .5, q.z + .12, 1.); }
  let least = -q.z * .00075; let fade = min(1., size / least); size = max(size, least);                                       // finer than a pixel: a pixel, but fainter
  let ay = vec2f(ax.y, -ax.x); q = vec4f(q.xy + (ay * o.x + ax * o.y * long) * size, q.z, 1.); let rg = unpack2x16float(k.x); let ba = unpack2x16float(k.y); var c = vec3f(rg, ba.x); if (kind == 0 || kind >= 3) { c *= lamp(tGrid, tLights, uGrid, p.xyz) + uAmb; }
  return mat4x4f(P * q, vec4f(o.xy, t, m.y), vec4f(c, ba.y * fade), vec4f(m.z, 0., 0., 0.)); }`), [...LIB, upOf, ...K.inc]);

const FRAG = wgslFn(`fn swarmF(a: vec4f, c: vec4f, b: vec4f, time: f32) -> vec4f { let kind = i32(a.w + .5); let r = length(a.xy); if (r > 1. && kind != 5) { discard; } let t = a.z; let end = 1. - ss(.75, 1., t);
  if (kind == 0) { let y = a.y * .5 + .5; let wide = mix(.10, 1., pow(y, .8)) * sqrt(max(0., 1. - pow(max(0., (y - .74) / .26), 2.))); let x = abs(a.x) / max(wide, .02); let m = ss(1., .6, x) * ss(0., .10, y) * c.a * end * ss(.004, .045, t); if (m < .01) { discard; }
    let h = ss(.42, .0, length(vec2f(a.x + .26, (y - .74) * 3.))); return vec4f((c.rgb * (.30 + .55 * (1. - x)) + (c.rgb * 1.8 + vec3f(.05)) * h) * m, m); }
  if (kind == 5) { let y = a.y * .5 + .5; let w = mix(.34, 1., ss(.55, .9, y)); let m = ss(1., .55, length(vec2f(a.x / w, max(0., abs(a.y) - .55) / .45))) * c.a * end * .94; let h = ss(.5, .0, length(vec2f(a.x + .3, (y - .84) * 5.))) * (1. - .8 * t); return vec4f((c.rgb * mix(.42, .20, t) + c.rgb * h * 1.3) * m, m); }
  if (kind == 1) { let g = exp(-r * r * 5.); let hot = mix(vec3f(1.), vec3f(1., .42, .16), ss(.05, .8, t)); return vec4f(c.rgb * hot * g * c.a * (1. - t) * 1.6, 0.); }
  if (kind == 2) { let g = exp(-r * r * 4.5); let f = .55 + .45 * sin(time * (9. + 7. * b.x) + b.x * 40.); return vec4f(c.rgb * g * c.a * f * ss(0., .08, t) * (1. - t), 0.); }
  if (kind == 3) { let m = ss(1., .4, r) * c.a * ss(0., .15, t) * end * .8; return vec4f(c.rgb * m, m); }
  let m = exp(-r * r * 3.2) * c.a * (1. - t) * ss(0., .06, t) * .11; return vec4f(c.rgb * m, m); }`, LIB);

export class Swarm {
  constructor(R, q, flow, depth) {
    const cap = this.cap = SIZE[q] || SIZE.mid; this.more = MORE[q] || 5; this.R = R; this.flow = flow; this.head = this.used = 0; this.till = 0; this.t = 0; this.list = []; this.all = 0; const u = (v) => uniform(v, 'uint');
    const P = instancedArray(cap * 3, 'vec4'), K = instancedArray(cap, 'uvec2'), E = this.E = instancedArray(MOST * WIDE, 'vec4'), J = flow ? flow.J : instancedArray(1, 'uint').toAtomic(); this.P = P; this.U = { head: u(0), all: u(0), bursts: u(0), seed: u(1), dt: uniform(0), wind: uniform(0), gap: uniform(0) }; this.gap = 0; const U = this.U, id = globalId;
    this.born = BORN({ id, P, K, E, head: U.head, cap: u(cap), all: U.all, bursts: U.bursts, seed: U.seed }).computeKernel([64]); this.eye = { VP: uniform(new T.Matrix4()), near: uniform(1), far: uniform(100) }; this.limit = u(0); this.live = LIVE(GPU.samples > 1)({ id, P, J, tDepth: texture(depth), ...this.eye, ...tex('tUp', UP.tUp), uUp: node(UP.uUp), ...tex('tNoise', WORLD.tNoise), n: uniform(flow ? flow.n : 1, 'int'), cap: this.limit, dt: U.dt, time: node(WORLD.uTime), wind: U.wind, gap: U.gap }).computeKernel([64]); this.kernels = [this.born, this.live];
    const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = cap; const m = new T.NodeMaterial(); m.name = 'swarm'; m.transparent = true; m.depthWrite = false; m.blending = T.CustomBlending; m.blendSrc = T.OneFactor; m.blendDst = T.OneMinusSrcAlphaFactor; m.blendEquation = T.AddEquation;
    // The compact path uses five storage bindings. Smaller devices can still skip the untouched end of the ring.
    const lim = R.backend.device.limits;
    let indices;
    if (GPU.has('compact') && lim.maxStorageBuffersPerShaderStage >= 5 && (lim.maxStorageBuffersInVertexStage ?? 5) >= 5) {
      const words = this.words = u(0), M = instancedArray(cap / 32, 'uint'), O = instancedArray(cap / 32, 'uint'), G = instancedArray(Math.ceil(cap / 1024), 'uint'), I = instancedArray(cap, 'uint');
      const draw = new T.IndirectStorageBufferAttribute(new Uint32Array(5), 1), A = storage(draw, 'uint', 5);
      g.setIndirect(draw); this.indices = I.value; indices = storage(I.value, 'uint', cap).toReadOnly();
      this.steps = [this.live, MASK({ id, P, M, words, used: this.limit }).computeKernel([32]), SUM({ id, M, O, G, words }).computeKernel([32]), GATHER({ id, M, O, G, I, A, words }).computeKernel([32])];
      this.kernels.push(...this.steps.slice(1));
    }
    // Birth and simulation write the same storage in order. Keep the gap
    // update separate because it needs the old ring and a different clock.
    this.full = this.steps || [this.live];
    this.spawn = [this.born, ...this.full];
    if (this.steps) {
      this.small = [this.live, this.steps[1], this.steps[3]];
      this.spawnSmall = [this.born, ...this.small];
    }
    const see = (b, type, n) => storage(b.value, type, n).toReadOnly(), p = see(P, 'vec4', cap * 3), k = see(K, 'uvec2', cap), i = indices ? indices.element(instanceIndex).toVar('swarmIndex') : instanceIndex, lit = lampKit(),      /* views of their own: what is told to be read only is so for everybody */
      V = VERT(lit)({ o: positionGeometry, p: p.element(i.mul(3)), v: p.element(i.mul(3).add(1)), m: p.element(i.mul(3).add(2)), k: k.element(i), P: cameraProjectionMatrix, V: cameraViewMatrix, tGrid: lit.tGrid, tLights: lit.tLights, uGrid: node(WORLD.uGrid), uAmb: uniform(new T.Vector3(.05, .06, .09)), ...tex('tUp', UP.tUp), uUp: node(UP.uUp) }).toVar('swarmVertex');
    m.vertexNode = V.element(0); m.fragmentNode = FRAG({ a: varying(V.element(1), 'sa'), c: varying(V.element(2), 'sc'), b: varying(V.element(3), 'sb'), time: node(WORLD.uTime) }); this.mesh = new T.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 19; this.mesh.visible = false;
  }
  /** A burst asked for in fx.js (`Particles.burst`), once more in fine; what is no blood, spark or ember is let go by. */
  echo(x, y, z, o, tiles) {
    const t = Array.isArray(o.t) ? o.t[0] : o.t ?? 0, two = (v, d) => (v === undefined ? [d, d] : Array.isArray(v) ? v : [v, v]), blood = o.land === 2 && t >= tiles.drop && t < tiles.ring, kind = blood ? 0 : t === tiles.spark ? 1 : t === tiles.ember ? 2 : t === tiles.ash ? 3 : -1; if (kind < 0) return;
    const s = two(o.s, .1), l = two(o.life, 1), v = two(o.v, 1), k = blood ? .34 : .42, c = o.cs ? o.cs[Math.random() * o.cs.length | 0] : o.c || [1, 1, 1], n = Math.min(this.cap / 24, Math.ceil(o.n * this.more * (blood ? 1.6 : 1)));
    this.emit({ ...o, x, y, z, kind, n, c, s: [Math.max(.005, s[0] * k * .3), Math.max(.012, s[1] * k * (blood ? .85 : 1.15))], life: blood ? [1.6, 2.6] : [l[0] * .8, l[1] * 1.5], v: [v[0] * .55, v[1] * 1.35] }); if (blood && o.n > 5) this.emit({ ...o, x, y, z, kind: 4, n: Math.min(26, 3 + o.n * .22), c: c.map((v) => v * .55), s: [.08, .26], life: [.35, .8], v: [v[0] * .3, v[1] * .7], a: 1 });
  }
  /** n of a kind; x y z, dir [x, y, z] and cone or up as in fx.js; v, vy, s, life [from, to]; c colour (linear, above 1 it glows), a strength, r how far round the point, flat: in a ring */
  emit(o) { if (this.list.length >= MOST || !(o.n >= 1)) return; const n = Math.min(o.n | 0, this.cap - this.all); if (n < 1) return; this.list.push(o); o.from = this.all; this.all += n; this.till = Math.max(this.till, this.t + (o.kind === 0 ? 15 : (o.life?.[1] || 1) + .1)); if (o.kind === 0) this.flow?.stir(); }
  /** The picture just drawn, and from where: what a drop strikes is read out of its depth. */
  saw(C) { const E = this.eye; E.VP.value.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse); E.near.value = C.near; E.far.value = C.far; }
  update(dt, wind = 0) {
    this.t += dt; if (GPU.rush) { this.gap += dt; this.list.length = this.all = 0; return; } const { R, U, E, list, cap } = this, on = this.till > this.t; this.mesh.visible = on; if (!on) {
      // Nothing survived. Reuse the start on the next burst. Only slots born since this reset may be read.
      this.used = this.head = this.gap = list.length = this.all = 0; return;
    }
    if (this.gap) { U.gap.value = this.gap; if (this.used) { this.live.dispatchSize = [Math.ceil(this.used / 64), 1, 1]; R.compute(this.live); } U.gap.value = this.gap = 0; }      // steps were taken without a picture: whoever flew then is that much older
    const spawning = list.length > 0;
    if (spawning) { const a = E.value.array, two = (v, d) => (v === undefined ? [d, d] : Array.isArray(v) ? v : [v, v]); list.forEach((o, i) => { const d = o.dir || [0, o.up || 1, 0], vy = two(o.vy, 0), r = two(o.r, 0)[1]; a.set([o.x, o.y, o.z, o.from, d[0], d[1], d[2], o.dir ? o.cone ?? .35 : o.up ? -2 : -1, ...o.v, ...vy, ...o.s, ...o.life, ...o.c, two(o.a, 1)[1], o.flat ? -r - 1e-3 : r, o.kind, o.vx || 0, o.vz || 0], i * WIDE * 4); });
      E.value.addUpdateRange(0, list.length * WIDE * 4); E.value.needsUpdate = true; U.head.value = this.head; U.all.value = this.all; U.bursts.value = list.length; U.seed.value = Math.random() * 4294967295 >>> 0; this.born.dispatchSize = [Math.ceil(this.all / 64), 1, 1]; this.used = Math.min(cap, this.used + this.all); this.head = (this.head + this.all) % cap; list.length = this.all = 0; }
    U.dt.value = Math.min(dt, .05); U.wind.value = wind;
    if (!this.used) { this.mesh.visible = false; return; }
    this.mesh.geometry.instanceCount = this.limit.value = this.used;
    this.live.dispatchSize = [Math.ceil(this.used / 64), 1, 1];
    if (!this.steps) { R.compute(spawning ? this.spawn : this.full); return; }
    // The mask also bounds the last word, which can still contain old records from a previous fight.
    const words = this.words.value = Math.ceil(this.used / 32), [, mask, sum, gather] = this.steps;
    mask.dispatchSize = gather.dispatchSize = [Math.ceil(words / 32), 1, 1]; sum.dispatchSize = [Math.ceil(words / 1024), 1, 1];
    if (words <= 32) R.compute(spawning ? this.spawnSmall : this.small);
    else R.compute(spawning ? this.spawn : this.full);
  }
}
