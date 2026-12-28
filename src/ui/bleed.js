// The blood of the title, alive: it gathers at the lower edges of the letters, sags, draws a thread, lets go, falls and goes into the pool, and the pool answers.
// Three parts: threads and drops (one instanced tube whose outline the shader works out), crowns (what stands up where a heavy drop goes in), and the pool's
// surface, a small wave equation. All of it lives in the world, not in the sculpture: the word may lean, what falls falls straight.
import * as THREE from 'three';

const rnd = (a, b) => a + Math.random() * (b - a), G = 6.6, BEAD = 7.5; export const REACH = 6.4;
/** The beat of the beads down a stream: no two the same time apart. The shader and the drops at its end count alike. */
const BEAT = (t, s) => BEAD * t + .18 * Math.sin(t * 14.3 + s * 50) + .10 * Math.sin(t * 8.7 + s * 91), born = (n, s) => { let t = (n + .25 - s) / BEAD; for (let i = 0; i < 7; i++) t -= (BEAT(t, s) + s - .25 - n) / (BEAD + 2.574 * Math.cos(t * 14.3 + s * 50) + .87 * Math.cos(t * 8.7 + s * 91)); return t; }, fr = (x) => x - Math.floor(x), fat = (n, s) => fr(n * .377 + s * 3) < .16 ? .22 : .45 + 1.0 * fr(n * .618 + s * 7);
/** How a thread is drawn. aA: x, y of its root, z, y of its tip. aB: half width of the thread, of the bead at the tip, how the root holds (1 on an edge, 2 on a tip, 0 torn off: a tail, 3 a jet that stands up out of the pool, 4 a finger thrown out by a crown), a number of its own (before the point: how far the lowest bead has necked off, in hundredths). */
const SHAPE = /* glsl */`
attribute vec4 aA, aB; uniform float uT, uPx; varying float vThin, vFade;
float rad(float s, float L){ if (s <= 0. || s >= L) return 0.; float jet = step(2.5, aB.z), thrown = step(3.5, aB.z), hold = min(1., aB.z) * (1. - jet), tip = clamp(aB.z - 1., 0., 1.) * (1. - jet), R = min(aB.y, L * .5), d = L - s, k = s / L, nk = floor(aB.w) / 100., sd = fract(aB.w), b = d < R ? sqrt(max(0., 2. * R * d - d * d)) : R / (1. + pow((d - R) / (1.15 * R + .0001), 2.));
 if (jet > .5) return max(b, aB.x * (.42 + (2.1 - 1.7 * thrown) * pow(max(0., 1. - k * 1.5), 2.5)) * min(1., d / (R * .7 + .0001)));
 float fall = sqrt(2. * s / ${G.toFixed(1)}), run = smoothstep(.10, 1.0, s) * hold, ta = uT - fall, pz = ${BEAD.toFixed(1)} * ta + .18 * sin(ta * 14.3 + sd * 50.) + .10 * sin(ta * 8.7 + sd * 91.) + sd, bn = floor(pz + .25), bead = pow(.5 + .5 * sin(6.2832 * pz), 2.5), fat = fract(bn * .377 + sd * 3.) < .16 ? .22 : .45 + fract(bn * .618 + sd * 7.), th = aB.x * pow(1. + s * 2.4, -.5) * mix(smoothstep(0., .75, k), 1., hold); th *= 1. + hold * .16 * sin(s * 8. + sd * 40. - uT * 2.) + run * (1.25 * fat * bead - .42 * (1. - bead));
 float root = smoothstep(.03, .16, L) * (1. - smoothstep(.12, .45, L)) * (hold - tip) * (aB.x * 1.1 + aB.y * .22) * pow(max(0., 1. - max(0., s - .035) / (.04 + 1.6 * aB.y)), 2.4); th *= 1. - nk * exp(-pow((d - 5.5 * R) / (2.4 * R + .0001), 2.));
 float cap = mix(1., mix(smoothstep(0., mix(.055, .20, smoothstep(.12, .5, L)), s), min(1., s / .008) * mix(.30, 1., smoothstep(.01, .11, s)), tip), hold), lim = d < R ? sqrt(max(0., 2. * R * d - d * d)) : R + (d - R) * mix(.15, .8, smoothstep(.35, .95, R / (aB.x + .0001))); return (max(b, min(th, lim)) + root) * cap; }`;

/** Threads, drops and jets: `max` of them, all in one draw, each cut into `n` rings. */
function tubes(max, ro, n, U) {
  const P = [], I = []; for (let j = 0; j <= n; j++) for (let i = 0; i < ro; i++) P.push(Math.cos(i / ro * 6.2832), j / n, Math.sin(i / ro * 6.2832)); for (let j = 0; j < n; j++) for (let i = 0; i < ro; i++) { const a = j * ro + i, b = j * ro + (i + 1) % ro; I.push(a, b, a + ro, b, b + ro, a + ro); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setAttribute('aA', new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4)); g.setAttribute('aB', new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4)); g.instanceCount = 0;
  // the rings stand close where the outline bends: at the root and round the bead. Nothing is ever drawn thinner than a pixel and a half: what would be, fades
  const m = blood(U, SHAPE, `float L = abs(aA.w - aA.y), dir = sign(aA.w - aA.y), v = position.y, a = min(.12, L * .3), b = min(aB.y * 4., L * .5), s = v < .16 ? a * v / .16 : v < .62 ? mix(a, L - b, (v - .16) / .46) : L - b * pow((1. - v) / .38, 2.), e = .004;
 float r0 = rad(s, L), sl = (rad(min(L * .9995, s + e), L) - rad(max(L * .0005, s - e), L)) / (2. * e), r = r0 > 0. ? max(r0, uPx * .75) : 0.; vFade = clamp(r0 / (uPx * .75), 0., 1.); vThin = clamp(1. - r / .030, 0., 1.) * .8; vec3 nn = normalize(vec3(position.x, -dir * clamp(sl, -3., 3.), -dir * position.z)); if (v > .995) nn = vec3(0., dir, 0.); vec2 lean = aB.z > 3.5 ? vec2(cos(aB.w * 6.2832), sin(aB.w * 6.2832)) * (.35 * s + 1.6 * s * s / (L + .001) * .35) : vec2(step(2.5, aB.z) * s * (fract(aB.w * 7.31) - .5) * .42, 0.);`, 'vec3(aA.x + position.x * r + lean.x, aA.y + dir * s, aA.z - dir * position.z * r + lean.y)', { fade: true });
  const M = new THREE.Mesh(g, m); M.frustumCulled = false; M.count_ = 0; M.max_ = max; return M;
}
const put = (M, x, y, z, e, th, r, hold, seed) => { const n = M.count_; if (n >= M.max_) return; M.geometry.attributes.aA.setXYZW(n, x, y, z, e); M.geometry.attributes.aB.setXYZW(n, th, r, hold, seed); M.count_++; }, done = (M) => { const g = M.geometry; g.instanceCount = M.count_; M.visible = M.count_ > 0; g.attributes.aA.needsUpdate = g.attributes.aB.needsUpdate = true; M.count_ = 0; };

/** The crown a heavy drop throws up: aA: x, z, age 0..1, size. A thin wall that leans out, torn into fingers no two of which are as long. */
function crowns(max, low, U) {
  const ro = low ? 30 : 54, n = low ? 5 : 8, P = [], I = []; for (let j = 0; j <= n; j++) for (let i = 0; i <= ro; i++) P.push(i / ro, j / n, 0); for (let j = 0; j < n; j++) for (let i = 0; i < ro; i++) { const a = j * (ro + 1) + i; I.push(a, a + ro + 1, a + 1, a + 1, a + ro + 1, a + ro + 2); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.setAttribute('aA', new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4)); g.instanceCount = 0;
  const m = blood(U, `attribute vec4 aA; uniform float uT, uFl; varying float vThin, vFade; float hh(float x){ return fract(sin(x * 91.7 + aA.x * 37.) * 4375.85); }
vec3 crown(vec2 q){ float a = aA.z, k = aA.w, N = 7. + floor(5. * fract(aA.x * 7.3 + aA.y * 3.1)), th = q.x * 6.2832, c = q.x * N + .22 * sin(th * 2. + aA.x * 9.), id = mod(floor(c), N), f = abs(fract(c) - .5) * 2., fing = (.5 + .5 * cos(f * 3.1416)) * (.15 + .5 * hh(id)), up = a < .34 ? pow(a / .34, .55) : pow(1. - (a - .34) / .66, 1.4), H = k * 1.45 * up, R = k * (.55 + 1.15 * sqrt(a)); float y = q.y * (.50 + .20 * sin(th + aA.x * 20.) * sin(th * 2. + 1.)) + q.y * q.y * fing * .95; return vec3(cos(th) * (R + (y + y * y) * H * .42 + k * .30 * pow(1. - q.y, 3.)), -.03 * k + H * y, sin(th) * (R + (y + y * y) * H * .42 + k * .30 * pow(1. - q.y, 3.))); }`,
  'vec3 c = crown(position.xy), cu = crown(position.xy + vec2(.004, 0.)) - c, cv = crown(position.xy + vec2(0., .02)) - c, nn = normalize(cross(cv, cu)); vThin = position.y * position.y * .6; vFade = 1.;', 'c + vec3(aA.x, uFl, aA.y)', { side: 2, rough: .38, env: .9, tint: '#a83a2c' });
  const M = new THREE.Mesh(g, m); M.frustumCulled = false; return M;
}
/** Wet, nearly black where it is thick, red where light comes through. */
export function blood(U, head, body, at, { side = 0, rough = .10, env = 2.4, tint = '#ffffff', fade = false } = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: rough, metalness: 0, envMapIntensity: env, specularColor: tint, specularIntensity: side ? .45 : 1, side, transparent: fade });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${head}`).replace('#include <beginnormal_vertex>', `${body} vec3 objectNormal = nn;`).replace('#include <begin_vertex>', `vec3 transformed = ${at};`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vThin, vFade;').replace('#include <map_fragment>', `diffuseColor.rgb = mix(vec3(.062, .001, .002), vec3(.23, .006, .005), vThin * vThin); diffuseColor.a = vFade;${side ? ' if (!gl_FrontFacing) diffuseColor.rgb *= .45;' : ''}`).replace('#include <emissivemap_fragment>', `float rimm = pow(1. - abs(dot(normal, normalize(vViewPosition))), 1.6); totalEmissiveRadiance = vec3(.13, .003, .003) * (rimm * ${side ? '.35' : '.8'} + vThin * .24)${side ? ' * (gl_FrontFacing ? 1. : .4)' : ''};`); }; m.customProgramCacheKey = () => 'bleed' + head.length + side + fade; return m;
}

/** The pool's surface: heights now and a moment ago, moved on by the wave equation on a small sheet. */
class Waves {
  constructor(R, low, floorZ = .3) {
    this.R = R; const w = low ? 224 : 416, h = low ? 112 : 208, o = { type: THREE.HalfFloatType, format: THREE.RGFormat, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }; this.a = new THREE.WebGLRenderTarget(w, h, o); this.b = this.a.clone(); this.z = floorZ; this.left = 0; this.hits = []; this.box = new THREE.Vector4(-REACH, floorZ - REACH / 2, 1 / (REACH * 2), 1 / REACH); this.px = new THREE.Vector2(1 / w, 1 / h);
    this.H = Array.from({ length: 10 }, () => new THREE.Vector4()); this.S = new THREE.Scene(); this.C = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { tP: { value: null }, uP: { value: this.px }, uC: { value: (1.0 / 60 * w / (REACH * 2)) ** 2 }, uH: { value: this.H }, uB: { value: this.box } }, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: `uniform sampler2D tP; uniform vec2 uP; uniform float uC; uniform vec4 uH[10], uB; varying vec2 vU; void main(){ vec2 s = texture2D(tP, vU).xy; vec2 l = texture2D(tP, vU + vec2(uP.x, 0.)).xy + texture2D(tP, vU - vec2(uP.x, 0.)).xy + texture2D(tP, vU + vec2(0., uP.y)).xy + texture2D(tP, vU - vec2(0., uP.y)).xy - 4. * s; float h = s.x + (s.x - s.y) * .972 + uC * l.x + .10 * (l.x - l.y); vec2 w = uB.xy + vU / uB.zw; for (int i = 0; i < 10; i++) if (uH[i].w != 0.) { float d = length(w - uH[i].xy) / uH[i].z; h += uH[i].w * (1. - d * d) * exp(-d * d); }
 vec2 e = min(vU, 1. - vU); h *= .994 * mix(.90, 1., smoothstep(0., .09, min(e.x * 2., e.y))); gl_FragColor = vec4(clamp(h, -1., 1.), s.x, 0., 1.); }` }); this.S.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.m)); for (const t of [this.a, this.b]) { R.setRenderTarget(t); R.setClearColor(0, 1); R.clear(); } R.setRenderTarget(null);
  }
  /** Something goes in at x, z: `r` wide, `k` deep. */
  hit(x, z, r, k) { if (this.hits.length < 40) this.hits.push(x, z, r, k); }
  step(dt) {
    this.left = Math.min(.05, this.left + dt); while (this.left >= 1 / 60) { this.left -= 1 / 60; for (const v of this.H) if (this.hits.length) v.set(this.hits.shift(), this.hits.shift(), this.hits.shift(), -this.hits.shift()); else v.set(0, 0, 1, 0); this.m.uniforms.tP.value = this.a.texture; this.R.setRenderTarget(this.b); this.R.render(this.S, this.C); [this.a, this.b] = [this.b, this.a]; } this.R.setRenderTarget(null);
  }
  get texture() { return this.a.texture; }
  dispose() { this.a.dispose(); this.b.dispose(); this.m.dispose(); }
}

/** Where it lets go and what becomes of it. `drops`: [x, y, z, y of what lies below, how much 0..1, a tip or an edge, which part of the sculpture it hangs from, y of what lies below when the lower parts stand larger] as the sculptor left them. */
export class Bleed {
  constructor(S, drops, { floor, low, U, R, pool = true }) {
    this.floor = floor; this.low = low; this.U = U; this.wide = 1; U.uFl = { value: floor }; const L = drops.slice(0, low ? 46 : 84); this.D = L.map(([x, y, z, land, k, tip, who = 0, land2 = land], i) => ({ hold: tip ? 2 : 1, p: new THREE.Vector3(x, y + (tip ? low ? .032 : .010 : .060), tip ? z : z - .015), w: new THREE.Vector3(x, y, z), who, lands: [land, land2], land, pool: true, k, seed: (i * .618) % 1, s: 'swell', t: rnd(0, 3), d: rnd(1.2, 4.5), L: 0, l0: 0, v: 0, flow: 0 }));
    this.F = []; this.J = []; this.K = []; this.M = tubes(L.length + (low ? 75 : 130), low ? 6 : 8, low ? 16 : 23, U); this.Q = tubes(6, low ? 7 : 10, low ? 56 : 86, U); S.add(this.M, this.Q); this.crown = crowns(low ? 6 : 10, low, U); S.add(this.crown); this.waves = pool ? new Waves(R, low) : null; this.level(floor, 0, 1);
    this.bits = Array.from({ length: low ? 60 : 150 }, () => ({ t: 9 })); this.bi = 0; this.spray = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 7, 5), new THREE.MeshPhysicalMaterial({ color: '#4a0203', roughness: .16, metalness: 0, envMapIntensity: 1.0, specularColor: '#d05040', emissive: '#200101' }), this.bits.length); this.spray.frustumCulled = false; S.add(this.spray);
  }
  /** Where the pool lies now. `tall`: the lower parts stand larger, `big` times. Over the 2 nothing runs in a stream: it would hang like a bar before it. */
  level(floor, tall, big) { this.floor = floor; this.U.uFl.value = floor; for (const d of this.D) { d.land = d.lands[tall] > floor + .01 ? d.lands[tall] : floor; d.pool = d.land <= floor + .01; const x = d.p.x * (d.who ? big : 1); d.may = d.pool && d.who < 1 && d.k > .4 && (x < -1.25 * big || x > 1.15 * big) && Math.abs(Math.abs(x) - 1.45 * big) > .30; } }
  /** Everything lets go at once, a breath after the blow. */
  surge() { this.rush = 1.2; for (const d of this.D) { if ((d.s === 'swell' || d.s === 'back') && Math.random() < .68) { d.s = 'swell'; d.t = d.d - rnd(.05, .30) - (Math.random() < .5 ? rnd(.1, .5) : 0); d.gush = true; } } }
  /** This share of what hangs is shaken loose. */
  shake(k) { for (const d of this.D) if (d.s === 'swell' && Math.random() < k) d.t = Math.max(d.t, d.d - rnd(0, .45)); }
  splash(x, z, r, small) {
    const W = this.wide, near = (l, q) => l.some((o) => Math.hypot(o.x - x, (o.z - z) * .5) < q); this.waves?.hit(x, z, .06 + r * 1.4, Math.min(small ? .15 : .24, r * 3.2)); const n = this.crown.geometry.attributes.aA.count;
    if (!small && r > .037 * W && this.K.length < n && !near(this.K, .30)) { { const n = this.low ? 5 : 8, o = Math.random(); this.K.push({ x, z, t: 0, d: .22 + r * 1.6, k: r * rnd(1.15, 1.6), g: Array.from({ length: n }, (_, i) => [(o + (i + rnd(-.32, .32)) / n) % 1, rnd(.45, 1.5), rnd(.10, .19)]) }); } if (r > .043 * W && this.J.length < 2 && !near(this.J, .8)) this.J.push({ x, z, t: -rnd(.12, .22), k: r, h: rnd(.7, 1.6), seed: Math.random() }); }
    for (let i = 0, m = small ? 1 : Math.round((this.low ? 3 : 6) * Math.min(1.6, r / .035)); i < m; i++) this.fleck(x, this.floor, z, r); if (!small && r > .03) this.onDrop?.(x, r);
  }
  fleck(x, y, z, r, up = 1, out = 1) { const b = this.bits[this.bi = (this.bi + 1) % this.bits.length], a = rnd(0, 6.28), v = rnd(.25, .95) * out; Object.assign(b, { x: x + Math.cos(a) * r, y, z: z + Math.sin(a) * r, t: 0, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: rnd(1.1, 2.6) * up, r: rnd(.006, .017) }); }
  /** `at(d)` puts d.w where the place it hangs from is now. */
  update(dt, at) {
    const W = this.wide, fl = this.floor, M = this.M, Q = this.Q; let streams = this.D.filter((d) => d.s === 'run'); this.rush = Math.max(0, (this.rush || 0) - dt);
    for (const d of this.D) {
      at(d); d.t += dt; const R = (.026 + .030 * d.k) * W;
      if (d.s === 'swell') { const a = Math.min(1, d.t / d.d); d.L = (d.hold > 1 ? .035 : .058) + .10 * a * a + d.l0 * (1 - a); d.r = R * (.42 + .58 * a); d.th = R * .34; d.flow = a; if (d.t >= d.d) { d.s = 'sag'; d.t = 0; d.l1 = d.L; d.max = Math.min((d.w.y - d.land) * .55, rnd(.22, .62) + .55 * d.k * Math.random()); } }
      else if (d.s === 'sag') { const q = d.gush ? 7.5 : 3.1; d.L = d.l1 + .055 * (Math.exp(q * d.t) - 1); d.v = .055 * q * Math.exp(q * d.t); d.r = R * (1 + .15 * Math.min(1, d.t)); d.th = R * Math.max(.16, .34 - .16 * d.L); d.flow = 1; if (d.L >= d.max) {
        const run = d.may && streams.length < (this.rush ? 3 : 2) && streams.every((o) => Math.abs(Math.abs(o.w.x) - Math.abs(d.w.x)) > .45 && Math.abs(o.w.x - d.w.x) > .6) && Math.random() < .85; if (run) { d.s = 'run'; streams.push(d); d.t = 0; d.life = rnd(2.2, 5.5); d.full = false; d.cut = streams.length > 1 && streams[0].cut > .5 ? rnd(.30, .44) : rnd(.50, .66); } else this.tear(d, R); d.gush = false; } }
      else if (d.s === 'run') { // it runs: a rope at the lip with beads sliding down it. The lowest bead is its end: behind it the neck thins to nothing, it falls on as a drop with all it has, and the point left above springs back until the next bead pushes it down
        const H = (d.w.y - d.land) * (d.cut + .012 * Math.sin(d.t * 5.1 + d.seed * 9)), tH = Math.sqrt(2 * H / G), sd = d.seed * .999, now = this.U.uT.value, e = d.life - d.t; d.th = R * (.40 + .30 * Math.min(1, d.t * 1.5)) * Math.min(1, .30 + Math.max(0, e) * .7); d.flow = 1; const size = (n) => d.th * (.95 + 1.25 * fat(n, sd)) / Math.sqrt(1 + 2.4 * H); let rb = size(d.n || 0);
        const off = (r, s, v) => { if (this.F.length < 60) this.F.push({ fresh: true, x: d.w.x, z: d.w.z, yt: d.w.y - s + r * 3.6, yb: d.w.y - s - r * 1.1 - .012, vt: v * .97, vb: v, th: r * .55, r, land: d.land, pool: d.pool, in: false, seed: Math.random(), small: true }); d.end = s - r * 3.8; d.ago = 0; };
        if (!d.full) { d.v += G * dt; d.L += d.v * dt; d.r = R * 1.05; if (d.L >= H) { d.full = true; d.n = Math.ceil(BEAT(now - tH, sd) + sd - .25); off(R * .9, H, d.v); rb = size(d.n); } }
        if (d.full) { d.ago += dt; let tn = now - born(d.n, sd); while (tn >= tH) { off(rb, G * tn * tn / 2, G * tn); rb = size(++d.n); tn = now - born(d.n, sd); } const p = Math.max(0, Math.min(1, ((1 - (tH - tn) * BEAD) - .4) / .6)), lb = tn > 0 ? G * tn * tn / 2 + rb * (1.6 - .5 * p) + .012 : .05, free = d.end - .07 * (1 - Math.exp(-d.ago / .02)), x = Math.max(0, Math.min(1, (lb - free) / .10 + 1)); d.L = Math.max(lb, free); d.r = rb * (.22 + .78 * x); d.neck = p * p * (3 - 2 * p); }
        if (e <= 0) this.tear(d, R); }
      else { const a = Math.min(1, d.t / .45); d.L = Math.max(.03, .045 + (d.l1 - .045) * Math.exp(-a * 6)); d.r = R * (.14 + .28 * a * a); d.th = R * .20; d.flow = 1 - a; if (a >= 1) { d.s = 'swell'; d.t = 0; d.l0 = Math.max(0, d.L - (d.hold > 1 ? .035 : .058)); d.d = rnd(.9, 5.2) / (.55 + d.k); } }
    }
    // what has let go: the bead goes first, its tail is drawn in after it
    this.F = this.F.filter((f) => { if (f.fresh) f.fresh = false; else { f.vb += G * dt; f.vt += (G + 9 * Math.max(0, f.yt - f.yb - .09)) * dt; f.yb -= f.vb * dt; f.yt = Math.max(f.yb + .02, f.yt - f.vt * dt); } if (!f.in && f.yb <= f.land) { f.in = true; if (f.pool) this.splash(f.x, f.z, f.r, f.small); else for (let i = 0; i < (f.small ? 1 : 3); i++) this.fleck(f.x, f.land, f.z, f.r * .6, .6); if (!f.pool) this.onLand?.(f.x, f.land); } if (f.in && !f.pool) f.yb = Math.max(f.yb, f.land); return f.yt > f.land + (f.pool ? 0 : .03); });
    for (const d of this.D) put(d.s === 'run' ? Q : M, d.w.x, d.w.y, d.w.z, d.w.y - d.L, d.th, d.r, d.hold, d.seed * .999 + (d.s === 'run' && d.full ? Math.floor(99 * d.neck) : 0)); for (const f of this.F) put(M, f.x, f.yt, f.z, f.yb, f.th, f.r, 0, f.seed);
    this.J = this.J.filter((j) => { j.t += dt; const a = j.t / (.24 + j.k * 1.2); if (j.t > 0 && a < 1) { const h = j.k * 2.3 * j.h * (a < .4 ? 1 - (1 - a / .4) ** 2 : 1 - ((a - .4) / .6) ** 2); put(M, j.x, fl - .012, j.z, fl + h + .01, j.k * .42, j.k * (a < .5 ? .52 : .30), 3, j.seed); if (a > .5 && !j.off) { j.off = true; Object.assign(this.bits[this.bi = (this.bi + 1) % this.bits.length], { x: j.x + h * (((j.seed * 7.31) % 1) - .5) * .42, y: fl + h, z: j.z, t: 0, vx: 0, vz: 0, vy: .55, r: j.k * .42 }); } } return a < 1; });
    for (const k of this.K) { const a = (k.t + dt) / k.d, up = a < .34 ? (a / .34) ** .55 : Math.max(0, 1 - (a - .34) / .66) ** 1.4, R = k.k * (.62 + 1.2 * Math.sqrt(a)); const go = 1 - Math.max(0, Math.min(1, (a - .55) / .35)); if (a < .9) for (const [g, h, r] of k.g) put(M, k.x + Math.cos(g * 6.2832) * R, fl - .01, k.z + Math.sin(g * 6.2832) * R, fl + .008 + k.k * 1.35 * h * up, k.k * .10 * go, k.k * r * go, 4, g); } done(M); done(Q);
    const C = this.crown.geometry.attributes.aA; this.K = this.K.filter((k) => { k.t += dt; if (!k.off && k.t > k.d * .3) { k.off = true; for (let i = 0; i < (this.low ? 3 : 6); i++) this.fleck(k.x, fl + k.k * .9, k.z, k.k * 1.35, .55, 1.1); } return k.t < k.d; }); this.K.forEach((k, i) => C.setXYZW(i, k.x, k.z, k.t / k.d, k.k)); this.crown.geometry.instanceCount = this.K.length; C.needsUpdate = true; this.crown.visible = this.K.length > 0;
    // Pack only airborne flecks into the instance buffer. A zero-size
    // sphere would still run the vertex shader for every reserved slot.
    const m = this.m4 ||= new THREE.Matrix4();
    let count = 0;
    for (const b of this.bits) {
      b.t += dt;
      if (b.t >= 2) continue;
      const x = b.x + b.vx * b.t, z = b.z + b.vz * b.t;
      const y = b.y + b.vy * b.t - G * .5 * b.t * b.t;
      if (y <= fl) {
        if (b.t > .05) { this.waves?.hit(x, z, .06, b.r * 1.2); b.t = 9; }
        continue;
      }
      const r = b.r * W;
      this.spray.setMatrixAt(count++, m.makeScale(r, r * 1.25, r).setPosition(x, y, z));
    }
    this.spray.count = count;
    this.spray.visible = count > 0;
    if (count) this.spray.instanceMatrix.needsUpdate = true;
    this.waves?.step(dt);
  }
  /** The thread breaks. One owner to a drop: what falls takes the bead as it is, size and speed; what stays is a bare thread that snaps up and only then grows a new one. */
  tear(d, R) { const y = d.w.y, long = d.s === 'run', cut = long ? .08 : d.L * .30; if (long) for (let i = 0, n = 5 + Math.floor(Math.random() * 3); i < n && this.F.length < 60; i++) { const s = d.L * (i + rnd(.25, .95)) / n, r = R * rnd(.14, .32), v = Math.sqrt(2 * G * s); this.F.push({ fresh: true, x: d.w.x, z: d.w.z, yt: y - s + r * rnd(2, 6), yb: y - s - r, vt: v * .96, vb: v, th: r * .5, r, land: d.land, pool: d.pool, in: false, seed: Math.random(), small: true }); }      // a rope that runs dry falls apart into beads
    else if (this.F.length < 60) this.F.push({ fresh: true, x: d.w.x, z: d.w.z, yt: y - cut - d.L * .12, yb: y - d.L, vt: d.v * .4, vb: d.v, th: d.th * .8, r: d.r, land: d.land, pool: d.pool, in: false, seed: d.seed, small: false }); d.s = 'back'; d.t = 0; d.l1 = d.L = cut; d.v = 0; d.r = R * .14; d.th = R * .20; }
  dispose() { this.waves?.dispose(); }
}
