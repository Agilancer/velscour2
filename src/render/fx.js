// Effects. Four kinds, each a single draw call however many there are:
//   Particles   sprites from assets/tex/fx.webp: fire, smoke, sparks, blood, feathers, runes. Simulated here, drawn as instanced quads.
//   Marks       flat shapes on the ground or in the air, drawn by formula: magic circles, shock rings, slashes, frost, pools, warnings.
//   Beams       ribbons between two points that always face the camera: beams, lightning, chains, pillars of light.
//   Trails      the streak behind a moving blade.
// Colours are linear light and may be far above 1: the bloom takes care of the rest. `add` 1 glows, 0 covers.
import * as THREE from 'three';
import { WORLD } from './surface.js';
import { UP, UPGLSL, LIFT } from './lift.js';
import { GPU } from './gpu.js';

export const T = { glow: 0, smoke: 1, spark: 4, ember: 5, drop: 6, gob: 7, ring: 10, flare: 11, feather: 12, leaf: 13, splinter: 14, ice: 15, rune: 16, skull: 20, flame: 21, note: 25, bubble: 26, bat: 27, crow: 28, petal: 29, coin: 30, cross: 31, swirl: 32, mote: 33, zap: 34, claw: 36, eye: 37, ash: 38, orb: 39, spirit: 56, wing: 57, sweep: 58 };
export const M = { circle: 0, ring: 1, holy: 2, frost: 3, fire: 4, pool: 5, pit: 6, warn: 7, cone: 8, line: 9, select: 10, crack: 11, blob: 12, slash: 13, spin: 14, burst: 15, web: 16, star: 17, gore: 18, thorn: 19 };
export const B = { beam: 0, bolt: 1, chain: 2, pillar: 3, thread: 4, blood: 5 };
const V = new THREE.Vector3(), R = Math.random, rnd = (a, b) => a + R() * (b - a);
export const premul = { transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation };
/** Whatever burns between the eye and the hero is thinned where it would hide them: a fire may be as tall as a house, but one always sees who stands in it. */
export const thin = (mat, k = .74) => { if (mat.isNodeMaterial) return mat;      /* its twin was told so itself (thin: k) */ mat.uniforms.uSeen = WORLD.uSeen; const f = mat.fragmentShader, i = f.lastIndexOf('}'); mat.fragmentShader = f.slice(0, i).replace('void main(){', 'uniform vec4 uSeen; float seen(){ vec2 d = (gl_FragCoord.xy - uSeen.xy) / uSeen.z; return 1. - ' + k.toFixed(2) + ' * smoothstep(1.3, .5, length(d * vec2(1.12, .86))) * smoothstep(.2, 1., uSeen.w - 1. / gl_FragCoord.w); }\nvoid main(){') + ' gl_FragColor *= seen(); }'; return mat; };
/** A square, many times over; cut: into how many pieces along each side (what lies on the ground has to bend over stairs). */
export const quadGeo = (attrs, cap, cut = 1) => { const g = new THREE.InstancedBufferGeometry(), out = {}, P = [], I = [], w = cut + 1; for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) P.push(i / cut * 2 - 1, j / cut * 2 - 1, 0); for (let j = 0; j < cut; j++) for (let i = 0; i < cut; i++) { const k = j * w + i; I.push(k, k + 1, k + w + 1, k, k + w + 1, k + w); } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3)); g.setIndex(I); let n = 0; for (const k in attrs) n += attrs[k]; const buf = new THREE.InstancedInterleavedBuffer(new Float32Array(n * cap), n); buf.setUsage(THREE.DynamicDrawUsage); let o = 0; for (const k in attrs) { g.setAttribute(k, new THREE.InterleavedBufferAttribute(buf, attrs[k], o)); o += attrs[k]; } g.instanceCount = 0; return { g, buf, n }; };
// Upload only the live prefix, in components. Several simulation steps may pass before the next draw.
export function sendRange(buf, count) { if (!count) return; buf.clearUpdateRanges(); buf.addUpdateRange(0, count); buf.needsUpdate = true; }
export const send = (q, n) => { q.g.instanceCount = n; sendRange(q.buf, n * q.n); };
export const LIT = 'uniform highp sampler2D tGrid, tLights; uniform vec4 uGrid; vec3 lamp(vec3 w){ vec3 s = vec3(0.); vec2 c = (w.xz - uGrid.xy) / uGrid.w; if (c.x < 0. || c.y < 0. || c.x >= uGrid.z || c.y >= uGrid.z) return s; vec4 q = floor(texelFetch(tGrid, ivec2(c), 0) * 255. + .5); for (int j = 0; j < 4; j++) { int i = int(q[j]); if (i == 0) break; vec4 a = texelFetch(tLights, ivec2(i - 1, 0), 0), b = texelFetch(tLights, ivec2(i - 1, 1), 0); vec3 d = a.xyz - w; float r2 = dot(d, d), k = max(0., 1. - r2 * a.w * a.w); s += b.rgb * k * k / (1. + r2 * b.w); } return s * .16; }';

// Stable compaction matters for premultiplied layers. Avoid allocating four
// new arrays and closures per frame. Arcs expire at zero, owned marks do not.
export function ageEffects(list, dt, kind) {
  const arcs = kind === 'arc', marks = kind === 'mark', delayed = arcs || kind === 'sigil';
  let w = 0;
  for (let i = 0; i < list.length; i++) {
    const k = list[i];
    k.t += dt;
    if (delayed && k.wait) {
      if (k.t < k.wait) { list[w++] = k; continue; }
      k.t -= k.wait; k.wait = 0;
    }
    if ((marks && k.gone) || ((arcs || k.life) && k.t >= k.life)) continue;
    list[w++] = k;
  }
  list.length = w;
}

// ------------------------------------------------------------------------------------------------ particles
export class Particles {
  constructor(tex, cap = 3000) {
    this.atlas = tex; this.cap = cap; this.n = 0; this.P = new Float32Array(cap * 24); this.q = quadGeo({ a: 4, b: 4, c: 4, d: 4 }, cap + 192); this.onLand = null; this.floor = () => 0;
    const U = { ...UP, t: { value: tex }, tGrid: WORLD.tGrid, tLights: WORLD.tLights, uGrid: WORLD.uGrid, uAmb: { value: new THREE.Color(.05, .06, .09) }, uHero: WORLD.uHero };
    this.mat = GPU.on ? GPU.shade({ name: 'particles', uniforms: U, attrs: { a: 'vec4', b: 'vec4', c: 'vec4', d: 'vec4' }, thin: .6, ...premul,
      vert: `let p = a.xyz; var v = viewMatrix * vec4f(p.x, p.y + UPAT(p.xz), p.z, 1.); let o = position.xy; let vel = (viewMatrix * vec4f(b.xyz, 0.)).xyz; let len = length(vel.xy); let s = sin(b.w); let k = cos(b.w);
        if (d.y > 0. && len > .01) { let ax = vel.xy / len; let ay = vec2f(ax.y, -ax.x); v = vec4f(v.xy + (ay * o.x + ax * o.y * (1. + len * d.y)) * a.w, v.zw); } else { v = vec4f(v.xy + vec2f(o.x * k - o.y * s, o.x * s + o.y * k) * a.w, v.zw); }
        v.z += min(.6, a.w * .5); gl_Position = projectionMatrix * v; let t = floor(d.x + .5); var col = c; if (!(c.r > 3. * c.g && c.r > 3. * c.b)) { col.a *= mix(.5, 1., smoothstep(.45, 1.15, distance(v.xy, (viewMatrix * vec4f(uHero.x, uHero.y + 1. + UPAT(uHero.xz), uHero.z, 1.)).xy))); }
        if (d.w > 0.) { col = vec4f(col.rgb * mix(vec3f(1.), lamp(tGrid, tLights, uGrid, p) + uAmb, d.w), col.a); }
        v1 = vec4f((vec2f(t % 8., floor(t / 8.)) + vec2f(o.x * .5 + .5, .5 - o.y * .5)) / 8., d.z, 0.); v2 = col;`,
      frag: 'let ink = T(t, v1.xy).rgb * v2.a; let m = max(ink.r, max(ink.g, ink.b)); if (m < .004) { discard; } gl_FragColor = vec4f(v2.rgb * select(ink, ink * ink, v1.z < 0.), min(1., m * (1. - v1.z)));' })
      : new THREE.ShaderMaterial({ uniforms: U, ...premul,
      vertexShader: `attribute vec4 a, b, c, d; varying vec2 u; varying vec4 col; varying float ad; ${LIT} ${UPGLSL} uniform vec3 uAmb, uHero;
        void main(){ vec3 p = a.xyz; vec4 v = viewMatrix * vec4(p.x, p.y + upAt(p.xz), p.z, 1.); vec2 o = position.xy; vec3 vel = (viewMatrix * vec4(b.xyz, 0.)).xyz; float len = length(vel.xy); vec2 ax = vec2(0., 1.), ay; float s = sin(b.w), k = cos(b.w); 
          if (d.y > 0. && len > .01) { ax = vel.xy / len; ay = vec2(ax.y, -ax.x); v.xy += (ay * o.x + ax * o.y * (1. + len * d.y)) * a.w; } else v.xy += vec2(o.x * k - o.y * s, o.x * s + o.y * k) * a.w;
          v.z += min(.6, a.w * .5); gl_Position = projectionMatrix * v; float t = floor(d.x + .5); u = (vec2(mod(t, 8.), floor(t / 8.)) + vec2(o.x * .5 + .5, .5 - o.y * .5)) / 8.; col = c; ad = d.z; if (!(c.r > 3. * c.g && c.r > 3. * c.b)) col.a *= mix(.5, 1., smoothstep(.45, 1.15, distance(v.xy, (viewMatrix * vec4(uHero.x, uHero.y + 1. + upAt(uHero.xz), uHero.z, 1.)).xy)));      /* a quiet circle round the hero: sparks, dust and glow at half strength before and about his body; blood stays blood */
          if (d.w > 0.) col.rgb *= mix(vec3(1.), lamp(p) + uAmb, d.w); }`,
      fragmentShader: 'uniform sampler2D t; varying vec2 u; varying vec4 col; varying float ad; void main(){ vec3 ink = texture2D(t, u).rgb * col.a; float m = max(ink.r, max(ink.g, ink.b)); if (m < .004) discard; gl_FragColor = vec4(col.rgb * (ad < 0. ? ink * ink : ink), min(1., m * (1. - ad))); }' });
    this.mesh = new THREE.Mesh(this.q.g, thin(this.mat, .6)); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20;
  }
  /** o: x y z, vx vy vz, s size (radius, m), s1 size at the end, c colour, a strength, life, t tile, add, g gravity, d drag, rot, spin, st stretch, lit, land: what to do on the ground (0 die, 1 stay, 2 splat, 3 bounce), up: swirl */
  one(o) {
    if (this.n >= this.cap) { if (o.weak) return; this.n--; const P = this.P, i = (R() * this.n | 0) * 24, j = this.n * 24; for (let k = 0; k < 24; k++) P[i + k] = P[j + k]; }
    const i = this.n++ * 24, P = this.P, c = o.c || [1, 1, 1]; P[i] = o.x; P[i + 1] = o.y; P[i + 2] = o.z; P[i + 3] = o.vx || 0; P[i + 4] = o.vy || 0; P[i + 5] = o.vz || 0; P[i + 6] = o.s ?? .1; P[i + 7] = o.s1 ?? P[i + 6]; P[i + 8] = c[0]; P[i + 9] = c[1]; P[i + 10] = c[2]; P[i + 11] = o.a ?? 1; P[i + 12] = 0; P[i + 13] = o.life ?? 1; P[i + 14] = o.t ?? 0; P[i + 15] = o.add ?? 1; P[i + 16] = o.g ?? 0; P[i + 17] = o.d ?? 0; P[i + 18] = o.rot ?? R() * 6.28; P[i + 19] = o.spin ?? 0; P[i + 20] = o.st ?? 0; P[i + 21] = o.lit ?? 0; P[i + 22] = o.land ?? 0; P[i + 23] = o.fade ?? .12;
  }
  /** Many at once. o.n of them; ranges as [from, to]; o.r how far round the point; o.v speed; o.dir [x,y,z] with o.cone 0..1 */
  burst(x, y, z, o) {
    if (o.weak && this.n >= this.cap) return;
    this.swarm?.echo(x, y, z, o, T);
    const p = (v, d) => (v === undefined ? d : Array.isArray(v) ? rnd(v[0], v[1]) : v), n = o.n * (o.exact ? 1 : Particles.amount), q = { ...o }; // one() copies the numbers straight into P
    for (let k = 0; k < n; k++) {
      if (o.weak && this.n >= this.cap) break;
      if (n - k < 1 && R() > n - k) break; let dx = rnd(-1, 1), dy = rnd(-1, 1), dz = rnd(-1, 1); const l = Math.hypot(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l; if (o.dir) { const w = o.cone ?? .35; dx = o.dir[0] + dx * w; dy = o.dir[1] + dy * w; dz = o.dir[2] + dz * w; } else if (o.up) dy = Math.abs(dy) * o.up; const v = p(o.v, 1), r = p(o.r, 0), a = R() * 6.28, C = o.cs ? o.cs[R() * o.cs.length | 0] : o.c;
      q.x = x + (o.flat ? Math.cos(a) * r : dx * r); q.y = y + (o.flat ? p(o.h, 0) : Math.max(-y + .03, dy * r)); q.z = z + (o.flat ? Math.sin(a) * r : dz * r);
      q.vx = dx * v + (o.vx || 0); q.vy = dy * v + p(o.vy, 0); q.vz = dz * v + (o.vz || 0); q.s = p(o.s, .1); q.s1 = o.s1 === undefined ? undefined : p(o.s1); q.life = p(o.life, 1); q.t = Array.isArray(o.t) ? o.t[R() * o.t.length | 0] : o.t; q.c = C; q.spin = o.spin ? rnd(-o.spin, o.spin) : 0; q.a = p(o.a, 1); this.one(q);
    }
  }
  // Live attachments share the particle draw, but wind, free-particle eviction
  // and ground collisions must never displace them. Rebuilt after simulation.
  // Coverage above one keeps the painted shadows opaque on bright floors.
  // A negative add value also linearises their colour in both shaders.
  stamp(tile, x, y, z, radius, spin, gain, colour, cover = 0) {
    const a = this.q.buf.array, j = this.count * this.q.n;
    if (j >= a.length || gain < .01) return;
    a[j] = x; a[j + 1] = y; a[j + 2] = z; a[j + 3] = radius;
    a[j + 4] = a[j + 5] = a[j + 6] = 0; a[j + 7] = spin;
    a[j + 8] = colour[0] * gain; a[j + 9] = colour[1] * gain; a[j + 10] = colour[2] * gain; a[j + 11] = 1;
    a[j + 12] = tile; a[j + 13] = 0; a[j + 14] = 1 - cover * Math.min(1, gain); a[j + 15] = 0;
    this.count++;
  }
  update(dt) {
    const P = this.P, out = this.q.buf.array, W = (this.wind || 0) * dt; let j = 0;                       // wind: on a train everything loose goes back along it
    for (let k = 0; k < this.n; k++) {
      const i = k * 24; P[i + 12] += dt; const life = P[i + 13], t = P[i + 12] / life;
      if (t >= 1) { this.n--; const l = this.n * 24; if (l !== i) for (let c = 0; c < 24; c++) P[i + c] = P[l + c]; k--; continue; }
      const dr = P[i + 17] ? Math.exp(-P[i + 17] * dt) : 1, land = P[i + 22]; P[i + 3] = P[i + 3] * dr + (W && P[i + 16] < 8 ? W : 0); P[i + 4] = P[i + 4] * dr - P[i + 16] * dt; P[i + 5] *= dr; P[i] += P[i + 3] * dt; P[i + 1] += P[i + 4] * dt; P[i + 2] += P[i + 5] * dt; P[i + 18] += P[i + 19] * dt;
      if (land && P[i + 1] < .03 && P[i + 4] < 0) { const fl = this.floor(P[i], P[i + 2]); if (P[i + 1] < fl + .03) { if (land === 2) { if (this.onLand) this.onLand(P[i], P[i + 2], P[i + 3], P[i + 5], P[i + 6]); P[i + 12] = life; } else if (land === 3) { P[i + 1] = fl + .03; P[i + 4] *= -.38; P[i + 3] *= .6; P[i + 5] *= .6; P[i + 19] *= .5; } else { P[i + 1] = fl + .03; P[i + 3] = P[i + 4] = P[i + 5] = P[i + 16] = 0; P[i + 19] = 0; P[i + 20] = 0; } } }
      const f = P[i + 23], al = P[i + 11] * (t < f ? t / f : 1 - ((t - f) / (1 - f)) ** 2), e = 1 - (1 - t) ** 2;
      out[j++] = P[i]; out[j++] = P[i + 1]; out[j++] = P[i + 2]; out[j++] = P[i + 6] + (P[i + 7] - P[i + 6]) * e; out[j++] = P[i + 3]; out[j++] = P[i + 4]; out[j++] = P[i + 5]; out[j++] = P[i + 18]; out[j++] = P[i + 8]; out[j++] = P[i + 9]; out[j++] = P[i + 10]; out[j++] = al; out[j++] = P[i + 14]; out[j++] = P[i + 20]; out[j++] = P[i + 15]; out[j++] = P[i + 21];
    }
    this.count = this.n; this.attach?.(this);
    send(this.q, this.count); this.swarm?.update(dt, this.wind || 0);
  }
}
Particles.amount = 1;

// ------------------------------------------------------------------------------------------------ marks
const MARK_FS = /* glsl */`precision highp float; uniform sampler2D tNoise; uniform float uTime, uFill; varying vec2 u; varying vec4 c; varying vec4 m; varying vec2 sz; varying vec3 lit;
#define PI 3.14159265
float n(vec2 p){ return texture2D(tNoise, p).r; } float line(float d, float w){ return smoothstep(w, 0., abs(d)); } 
void main(){ float r = length(u), a = atan(u.y, u.x), T = floor(m.x + .5), t = m.y, sd = m.w, ad = m.z; float k = 0., cov = -1.; vec3 col = c.rgb; float A = c.a; vec2 w = u * sz; float edge = smoothstep(1., .97, r);
  if (T < .5) { /* the Nailed Eye, the mark of Velscour: a crown of briar, seven nails, and the slit eye they hold open. It turns its face to whoever plays */
    vec2 p = vec2(u.x - u.y, -u.x - u.y) * .7071; float o = smoothstep(.10, .30, t), b = a + uTime * .08 + sd, h = r - .84, v = .026 * sin(b * 11.), ap = smoothstep(0., .14, t) * 1.02;
    k = line(h - v, .024) + line(h + v, .024) + pow(max(0., 1. - abs(h) * 5.), 3.) * .22;
    { float z = b / (2. * PI) * 26., id = floor(z), y = (fract(z) - .5) * 2. * PI / 26. * r, g = h * (mod(id, 2.) < 1. ? 1. : -1.) / (.10 + .035 * sin(id * 5.)), W = .021 * (1. - g); k += smoothstep(W + .007, W - .004, abs(y - g * g * .05)) * smoothstep(-.12, .06, g) * step(g, 1.) * .9; }
    { float s7 = 2. * PI / 7., an = (floor((atan(p.y, p.x) - PI * .5) / s7 + .5)) * s7 + PI * .5; vec2 d = vec2(cos(an), sin(an)); float l = dot(p, d) - (1. - o) * .16, q = abs(dot(p, vec2(-d.y, d.x))), e = 1. / length(d / vec2(.535, .345)), f = clamp((l - e) / (.70 - e), 0., 1.), W = .004 + .021 * f;
      k += smoothstep(W + .008, W - .003, q) * step(e, l) * step(l, .70) * (.55 + .55 * f) + smoothstep(.066, .054, q) * smoothstep(.024, .012, abs(l - .715)) * 1.1; }
    { float w1 = max(0., 1. - p.x * p.x / .25), L = .30 * w1 * (.06 + .94 * o), y = abs(p.y), in_ = smoothstep(.0, .02, L - y), ri = length(p), i_ = smoothstep(.215, .20, ri), an = atan(p.y, p.x), pu = abs(p.x) / max(.004, .062 * (1. - p.y * p.y / .036));
      k += line(y - L, .022 + .012 * w1) * step(abs(p.x), .5) * 1.25 + line(p.y - L - .055 * w1, .010) * step(abs(p.x), .43) * .6;
      float fib = n(vec2(an * 1.9 + sd, ri * .35)), vein = smoothstep(.07, 0., abs(n(p * .85 + sd) - .5)) * smoothstep(.2, .46, ri);
      k += in_ * (i_ * smoothstep(.85, 1.15, pu) * (.30 + 1.1 * smoothstep(.35, .75, fib) * smoothstep(.03, .2, ri)) + line(ri - .205, .016) * 1.1 + (1. - i_) * (.10 + .55 * vein)); }
    for (int i = 0; i < 3; i++) { float f = float(i) - 1., x = f * .115 + .02, L = .30 * (1. - x * x / .25), len = (.10 + .20 * (1. - abs(f)) + .04 * f) * smoothstep(.24, .75, t), y = -p.y - L, q = abs(p.x - x - .006 * sin(y * 40.)); k += smoothstep(.013, .003, q) * step(0., y) * step(y, len) * .9 + smoothstep(.024, .012, length(vec2(p.x - x, (y - len) * .62))) * step(.02, len) * 1.1; }
    k *= step(r, ap) * edge; }
  else if (T < 1.5) { float q = r - (1. - (1. - t) * (1. - t)) * .93, f = n(vec2(a * .9 + sd, r * .35)), g = n(vec2(a * 2.7 - sd, r * .9 - t * .5)); k = smoothstep(.028, 0., abs(q)) * (.5 + 1.3 * f) + smoothstep(.10 + .42 * f * f, 0., -q) * step(q, 0.) * smoothstep(.38, .78, g) * 1.1; k *= (1. - t) * smoothstep(1.02, .97, r); }
  else if (T < 2.5) { float cr = abs(n(w * .16 + sd) - .5) * 2.; float v = smoothstep(.13, .0, cr) + smoothstep(.35, 0., cr) * .25; float sweep = .75 + .25 * sin(r * 9. - uTime * 3.); k = (v * 1.1 + .13 + line(r - .95, .03) + line(r - .88, .01)) * sweep; vec2 q = abs(u); k += (step(min(q.x, q.y), .035) * step(max(q.x, q.y), .5) * .7) * (.7 + .3 * sin(uTime * 2.)); k *= edge; }
  else if (T < 3.5) { float f = n(w * .22 + sd), g = abs(n(w * .55 + sd * 2.) - .5); float e = smoothstep(1., .55, r + (f - .5) * .7) * smoothstep(1., .90, r); k = e * (.30 + .9 * smoothstep(.09, .0, g) + .4 * f); cov = e * .55; }
  else if (T < 4.5) { float f = n(w * .16 + vec2(sd, -uTime * .16)), g = n(w * .34 - vec2(uTime * .10, sd)); float h = smoothstep(.36, .9, f * .7 + g * .55 + (1. - r) * .35 - .08); k = h * smoothstep(1., .7, r); col *= mix(vec3(1., .35, .12), vec3(1.2, 1.1, .8), h * h); cov = k * .5; }
  else if (T < 5.5) { float f = n(w * .17 + sd); float e = smoothstep(.98, .90, r + (f - .5) * .5) * smoothstep(1., .93, r); float b = 0.; for (int i = 0; i < 3; i++) { vec2 g = w * (1.2 + float(i) * .7) + float(i) * 3.3; vec2 id = floor(g), q = fract(g) - .5; float h = fract(sin(dot(id, vec2(12.9, 78.2)) + sd) * 43758.5), ph = fract(uTime * (.5 + h) + h); b += line(length(q) - ph * .4, .05) * (1. - ph) * step(.35, h); } k = e * (.35 + .4 * f + b * 1.2) + line(r + (f - .5) * .5 - .92, .05) * smoothstep(1., .93, r) * .7; cov = e * .72; }
  else if (T < 6.5) { float s = a + (1. - r) * 5. + uTime * 1.4; float f = n(vec2(s * .32, r * .8 - uTime * .2)); k = (smoothstep(.45, .9, f) * r * 1.2 + line(r - .94, .03)) * edge; cov = smoothstep(1., .6, r) * .8; }
  else if (T < 7.5) { float g = step(r, t); k = ((.16 + .5 * g * smoothstep(.0, 1., r / max(.01, t)) * .7) * uFill + line(r - .97, .03) * (2.4 - uFill) + line(r - t, .03)) * edge * (.8 + .2 * sin(uTime * 18.)); cov = .12 * edge; col = mix(col, vec3(1.95, 1.87, 1.74), line(r - .975, .022)); }
  else if (T < 8.5) { float an = abs(atan(u.x, u.y)), W = ad < 0. ? 1. : .62; float in_ = step(an, W) * edge; k = in_ * ((.14 + .45 * step(r, t) * r) * uFill + (line(r - .97, .03) + line(an - W, .03) * step(.05, r)) * (2. - uFill) + line(r - t, .03)) ; ad = 1.; col = mix(col, vec3(1.95, 1.87, 1.74), in_ * max(line(r - .975, .022), line(an - W, .018 / max(.2, r)) * step(.05, r))); }
  else if (T < 9.5) { vec2 q = abs(u); k = ((.14 + .5 * step(u.y * .5 + .5, t) * .7) * uFill + (step(.93, q.x) + step(.98, q.y)) * .9 * (2. - uFill)) * (.8 + .2 * sin(uTime * 18.)); col = mix(col, vec3(1.95, 1.87, 1.74), max(step(.95, q.x), step(.985, q.y))); }
  else if (T < 10.5) { k = line(r - .86, .05) * (.55 + .45 * step(.0, sin(a * 4. + uTime * 2.))) + pow(max(0., 1. - abs(r - .86) * 4.), 2.) * .2; }
  else if (T < 11.5) { float f = n(vec2(a * .55 + sd, r * .22)), g = abs(fract(a / (2. * PI) * 9. + (n(vec2(r * .5, sd)) - .5) * 1.6) - .5); float cr = smoothstep(.10 * (1.1 - r), 0., g) * step(r, .35 + f * .75); float gl = 1. - smoothstep(.1, .9, t); k = cr * gl * 1.6; cov = max(cr, smoothstep(.5, .0, r) * .5) * (1. - t * .8); }
  else if (T < 12.5) { cov = smoothstep(1., .1, r); cov *= cov; k = 0.; }
  else if (T < 13.5) { /* a slash: a crescent sweeping along +x..; t runs the sweep */ float s = (a + PI) / (2. * PI), hd = mix(.92, .08, clamp(t * 1.9, 0., 1.)); float tail = smoothstep(hd + .55, hd, s) * step(hd, s) * step(.08, s) * step(s, .92); float th = .30 * tail * (.25 + .75 * sin(clamp((s - .08) / .84, 0., 1.) * PI)); float rr = r - .92; float body = smoothstep(-th - .02, -th * .1, rr) * smoothstep(.05, .0, rr); float str = n(vec2(r * 3.1, s * .55 + sd)); k = body * tail * (.6 + 1.5 * smoothstep(.45, .8, str)) + smoothstep(.035, 0., abs(rr)) * tail * 2.; k *= 1. - smoothstep(.45, 1., t); }
  else if (T < 14.5) { float s = fract(a / (2. * PI) * 3. + uTime * 2.6 + r * .35); k = pow(s, 3.) * smoothstep(.45, .85, r) * edge * 1.5 + line(r - .95, .03) * .5; }
  else if (T < 15.5) { float f = n(vec2(a * 1.6 + sd, .3)), g = n(vec2(a * 5. + sd, .7)); float h2 = n(vec2(a * 11. + sd, .1)), L = (.30 + .75 * f * f + .25 * g) * smoothstep(0., .22, t); k = smoothstep(L, L * .15, r) * smoothstep(.40, .74, g * .7 + h2 * .45) * (1. - t) * 1.7 + smoothstep(.34, 0., r) * smoothstep(.2, .8, n(w * .3 + sd) + .35 * (1. - t)) * (1. - t) * (1. - t) * 1.2; }
  else if (T < 16.5) { float s = fract(a / (2. * PI) * 8.) - .5, q = r * 5. - abs(s) * 1.2; k = (line(s, .03 / max(.1, r)) + line(fract(q) - .5, .07)) * edge * step(.05, r); }
  else if (T < 17.5) { float s = uTime * .4 + sd; vec2 p = u * mat2(cos(s), -sin(s), sin(s), cos(s)); float h = 9.; for (int i = 0; i < 5; i++) { float b = float(i) * 2.513274 + 1.5708, e = b + 2.513274; vec2 A1 = vec2(cos(b), sin(b)) * .93, B1 = vec2(cos(e), sin(e)) * .93, q = p - A1, d = B1 - A1; h = min(h, length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.))); } k = smoothstep(.03, 0., h) + smoothstep(.14, 0., h) * .2 + line(r - .95, .025); k *= edge; }
  else if (T < 18.5) { /* something wet, thrown down: torn lobes, a dark heart, light on its rim and in its bubbles */ vec2 q = vec2(cos(a), sin(a)); float f = n(q * .13 + sd), g = n(q * .46 + sd * 1.7), L = (.40 + .34 * smoothstep(.25, .75, f) + .34 * smoothstep(.55, .8, g)) * smoothstep(-.12, .12, t), b = smoothstep(L, L - .05, r), h = n(w * .22 + sd), d = L - r;
    k = b * (.16 + .30 * smoothstep(.35, .75, h)) + smoothstep(.09, .02, abs(d - .05)) * (.10 + 1.0 * f * f) + b * smoothstep(.030, .008, abs(h - .62)) * smoothstep(.06, .16, d) * .9; for (int i = 0; i < 5; i++) { float z = float(i) * 1.2566 + sd * 3.; vec2 o = vec2(cos(z), sin(z)) * (.80 + .12 * sin(z * 5.)); float l = length(u - o); k += smoothstep(.055, .03, l) * .8 * smoothstep(.0, .2, t); b = max(b, smoothstep(.07, .04, l)); } cov = b * .85; }
  else if (T < 19.5) { /* briars: seven canes that bend as they grow, barbs on both sides */ float y = (a + r * 1.5 + .22 * sin(r * 9. + sd)) / (2. * PI) * 7. + sd, s = (fract(y) - .5) * 2. * PI / 7. * r, v = fract(r * 6.5 + floor(mod(y, 7.)) * .37), up = smoothstep(0., .12, t) * (.80 + .17 * sin(floor(mod(y, 7.)) * 2.4)), q = abs(s), wd = .030 * (1.1 - r) + .006, barb = (1. - v) * .085 * step(v, .55) * step(.12, r);
    float cn = smoothstep(wd + .014, wd, q), ba = smoothstep(barb + .012, barb, q) * step(.01, barb); k = (cn * .9 + ba * 1.15) * step(r, up); cov = max(cn, ba) * step(r, up) * .9; k += smoothstep(.5, 0., r) * .10; }
  if (cov < 0.) cov = k * (1. - ad); else cov *= (1. - ad * .5); if (k < .003 && cov < .003) discard; float mc = max(col.r, max(col.g, col.b)) + 1e-4; col = pow(col / mc, vec3(1. + 1.3 * (1. - smoothstep(.1, 1.3, k)))) * mc; gl_FragColor = vec4(col * k * A, clamp(cov * A, 0., 1.)); }`;

// The twin of MARK_FS. Under WebGPU a picture may not be read with its own choice of mip inside an `if` that differs from pixel to pixel, so n() reads the noise at its full size (lod0).
const lod0 = (s) => s.replace(/\bn\(/g, 'n1v(tNoise, tNoise_s, ');
const FX_HEAD = 'const PI = 3.14159265; fn line(d: f32, w: f32) -> f32 { return ss(w, 0., abs(d)); }';
const MARK_WG = lod0(/* wgsl */`let u = v1.xy; let sz = v1.zw; let c = v2; let m = v3;
  let r = length(u); let a = atan2(u.y, u.x); let T = floor(m.x + .5); let t = m.y; let sd = m.w; var ad = m.z; var k = 0.; var cov = -1.; var col = c.rgb; let A = c.a; let w = u * sz; let edge = ss(1., .97, r);
  if (T < .5) {
    let p = vec2f(u.x - u.y, -u.x - u.y) * .7071; let o = ss(.10, .30, t); let b = a + uTime * .08 + sd; let h = r - .84; let v = .026 * sin(b * 11.); let ap = ss(0., .14, t) * 1.02;
    k = line(h - v, .024) + line(h + v, .024) + pow(max(0., 1. - abs(h) * 5.), 3.) * .22;
    { let z = b / (2. * PI) * 26.; let id = floor(z); let y = (fract(z) - .5) * 2. * PI / 26. * r; let g = h * select(-1., 1., id - 2. * floor(id / 2.) < 1.) / (.10 + .035 * sin(id * 5.)); let W = .021 * (1. - g); k += ss(W + .007, W - .004, abs(y - g * g * .05)) * ss(-.12, .06, g) * step(g, 1.) * .9; }
    { let s7 = 2. * PI / 7.; let an = (floor((atan2(p.y, p.x) - PI * .5) / s7 + .5)) * s7 + PI * .5; let d = vec2f(cos(an), sin(an)); let l = dot(p, d) - (1. - o) * .16; let q = abs(dot(p, vec2f(-d.y, d.x))); let e = 1. / length(d / vec2f(.535, .345)); let f = clamp((l - e) / (.70 - e), 0., 1.); let W = .004 + .021 * f;
      k += ss(W + .008, W - .003, q) * step(e, l) * step(l, .70) * (.55 + .55 * f) + ss(.066, .054, q) * ss(.024, .012, abs(l - .715)) * 1.1; }
    { let w1 = max(0., 1. - p.x * p.x / .25); let L = .30 * w1 * (.06 + .94 * o); let y = abs(p.y); let in_ = ss(.0, .02, L - y); let ri = length(p); let i_ = ss(.215, .20, ri); let an = atan2(p.y, p.x); let pu = abs(p.x) / max(.004, .062 * (1. - p.y * p.y / .036));
      k += line(y - L, .022 + .012 * w1) * step(abs(p.x), .5) * 1.25 + line(p.y - L - .055 * w1, .010) * step(abs(p.x), .43) * .6;
      let fib = n(vec2f(an * 1.9 + sd, ri * .35)); let vein = ss(.07, 0., abs(n(p * .85 + sd) - .5)) * ss(.2, .46, ri);
      k += in_ * (i_ * ss(.85, 1.15, pu) * (.30 + 1.1 * ss(.35, .75, fib) * ss(.03, .2, ri)) + line(ri - .205, .016) * 1.1 + (1. - i_) * (.10 + .55 * vein)); }
    for (var i = 0; i < 3; i++) { let f = f32(i) - 1.; let x = f * .115 + .02; let L = .30 * (1. - x * x / .25); let len = (.10 + .20 * (1. - abs(f)) + .04 * f) * ss(.24, .75, t); let y = -p.y - L; let q = abs(p.x - x - .006 * sin(y * 40.)); k += ss(.013, .003, q) * step(0., y) * step(y, len) * .9 + ss(.024, .012, length(vec2f(p.x - x, (y - len) * .62))) * step(.02, len) * 1.1; }
    k *= step(r, ap) * edge; }
  else if (T < 1.5) { let q = r - (1. - (1. - t) * (1. - t)) * .93; let f = n(vec2f(a * .9 + sd, r * .35)); let g = n(vec2f(a * 2.7 - sd, r * .9 - t * .5)); k = ss(.028, 0., abs(q)) * (.5 + 1.3 * f) + ss(.10 + .42 * f * f, 0., -q) * step(q, 0.) * ss(.38, .78, g) * 1.1; k *= (1. - t) * ss(1.02, .97, r); }
  else if (T < 2.5) { let cr = abs(n(w * .16 + sd) - .5) * 2.; let v = ss(.13, .0, cr) + ss(.35, 0., cr) * .25; let sweep = .75 + .25 * sin(r * 9. - uTime * 3.); k = (v * 1.1 + .13 + line(r - .95, .03) + line(r - .88, .01)) * sweep; let q = abs(u); k += (step(min(q.x, q.y), .035) * step(max(q.x, q.y), .5) * .7) * (.7 + .3 * sin(uTime * 2.)); k *= edge; }
  else if (T < 3.5) { let f = n(w * .22 + sd); let g = abs(n(w * .55 + sd * 2.) - .5); let e = ss(1., .55, r + (f - .5) * .7) * ss(1., .90, r); k = e * (.30 + .9 * ss(.09, .0, g) + .4 * f); cov = e * .55; }
  else if (T < 4.5) { let f = n(w * .16 + vec2f(sd, -uTime * .16)); let g = n(w * .34 - vec2f(uTime * .10, sd)); let h = ss(.36, .9, f * .7 + g * .55 + (1. - r) * .35 - .08); k = h * ss(1., .7, r); col *= mix(vec3f(1., .35, .12), vec3f(1.2, 1.1, .8), h * h); cov = k * .5; }
  else if (T < 5.5) { let f = n(w * .17 + sd); let e = ss(.98, .90, r + (f - .5) * .5) * ss(1., .93, r); var b = 0.; for (var i = 0; i < 3; i++) { let g = w * (1.2 + f32(i) * .7) + f32(i) * 3.3; let id = floor(g); let q = fract(g) - .5; let h = fract(sin(dot(id, vec2f(12.9, 78.2)) + sd) * 43758.5); let ph = fract(uTime * (.5 + h) + h); b += line(length(q) - ph * .4, .05) * (1. - ph) * step(.35, h); } k = e * (.35 + .4 * f + b * 1.2) + line(r + (f - .5) * .5 - .92, .05) * ss(1., .93, r) * .7; cov = e * .72; }
  else if (T < 6.5) { let s = a + (1. - r) * 5. + uTime * 1.4; let f = n(vec2f(s * .32, r * .8 - uTime * .2)); k = (ss(.45, .9, f) * r * 1.2 + line(r - .94, .03)) * edge; cov = ss(1., .6, r) * .8; }
  else if (T < 7.5) { let g = step(r, t); k = ((.16 + .5 * g * ss(.0, 1., r / max(.01, t)) * .7) * uFill + line(r - .97, .03) * (2.4 - uFill) + line(r - t, .03)) * edge * (.8 + .2 * sin(uTime * 18.)); cov = .12 * edge; col = mix(col, vec3f(1.95, 1.87, 1.74), line(r - .975, .022)); }
  else if (T < 8.5) { let an = abs(atan2(u.x, u.y)); let W = select(.62, 1., ad < 0.); let in_ = step(an, W) * edge; k = in_ * ((.14 + .45 * step(r, t) * r) * uFill + (line(r - .97, .03) + line(an - W, .03) * step(.05, r)) * (2. - uFill) + line(r - t, .03)); ad = 1.; col = mix(col, vec3f(1.95, 1.87, 1.74), in_ * max(line(r - .975, .022), line(an - W, .018 / max(.2, r)) * step(.05, r))); }
  else if (T < 9.5) { let q = abs(u); k = ((.14 + .5 * step(u.y * .5 + .5, t) * .7) * uFill + (step(.93, q.x) + step(.98, q.y)) * .9 * (2. - uFill)) * (.8 + .2 * sin(uTime * 18.)); col = mix(col, vec3f(1.95, 1.87, 1.74), max(step(.95, q.x), step(.985, q.y))); }
  else if (T < 10.5) { k = line(r - .86, .05) * (.55 + .45 * step(.0, sin(a * 4. + uTime * 2.))) + pow(max(0., 1. - abs(r - .86) * 4.), 2.) * .2; }
  else if (T < 11.5) { let f = n(vec2f(a * .55 + sd, r * .22)); let g = abs(fract(a / (2. * PI) * 9. + (n(vec2f(r * .5, sd)) - .5) * 1.6) - .5); let cr = ss(.10 * (1.1 - r), 0., g) * step(r, .35 + f * .75); let gl = 1. - ss(.1, .9, t); k = cr * gl * 1.6; cov = max(cr, ss(.5, .0, r) * .5) * (1. - t * .8); }
  else if (T < 12.5) { cov = ss(1., .1, r); cov *= cov; k = 0.; }
  else if (T < 13.5) { let s = (a + PI) / (2. * PI); let hd = mix(.92, .08, clamp(t * 1.9, 0., 1.)); let tail = ss(hd + .55, hd, s) * step(hd, s) * step(.08, s) * step(s, .92); let th = .30 * tail * (.25 + .75 * sin(clamp((s - .08) / .84, 0., 1.) * PI)); let rr = r - .92; let body = ss(-th - .02, -th * .1, rr) * ss(.05, .0, rr); let str = n(vec2f(r * 3.1, s * .55 + sd)); k = body * tail * (.6 + 1.5 * ss(.45, .8, str)) + ss(.035, 0., abs(rr)) * tail * 2.; k *= 1. - ss(.45, 1., t); }
  else if (T < 14.5) { let s = fract(a / (2. * PI) * 3. + uTime * 2.6 + r * .35); k = pow(s, 3.) * ss(.45, .85, r) * edge * 1.5 + line(r - .95, .03) * .5; }
  else if (T < 15.5) { let f = n(vec2f(a * 1.6 + sd, .3)); let g = n(vec2f(a * 5. + sd, .7)); let h2 = n(vec2f(a * 11. + sd, .1)); let L = (.30 + .75 * f * f + .25 * g) * ss(0., .22, t); k = ss(L, L * .15, r) * ss(.40, .74, g * .7 + h2 * .45) * (1. - t) * 1.7 + ss(.34, 0., r) * ss(.2, .8, n(w * .3 + sd) + .35 * (1. - t)) * (1. - t) * (1. - t) * 1.2; }
  else if (T < 16.5) { let s = fract(a / (2. * PI) * 8.) - .5; let q = r * 5. - abs(s) * 1.2; k = (line(s, .03 / max(.1, r)) + line(fract(q) - .5, .07)) * edge * step(.05, r); }
  else if (T < 17.5) { let s = uTime * .4 + sd; let p = u * mat2x2f(cos(s), -sin(s), sin(s), cos(s)); var h = 9.; for (var i = 0; i < 5; i++) { let b = f32(i) * 2.513274 + 1.5708; let e = b + 2.513274; let A1 = vec2f(cos(b), sin(b)) * .93; let B1 = vec2f(cos(e), sin(e)) * .93; let q = p - A1; let d = B1 - A1; h = min(h, length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.))); } k = ss(.03, 0., h) + ss(.14, 0., h) * .2 + line(r - .95, .025); k *= edge; }
  else if (T < 18.5) { /* something wet, thrown down: torn lobes, a dark heart, light on its rim and in its bubbles */ let q = vec2f(cos(a), sin(a)); let f = n(q * .13 + sd); let g = n(q * .46 + sd * 1.7); let L = (.40 + .34 * ss(.25, .75, f) + .34 * ss(.55, .8, g)) * ss(-.12, .12, t); var b = ss(L, L - .05, r); let h = n(w * .22 + sd); let d = L - r;
    k = b * (.16 + .30 * ss(.35, .75, h)) + ss(.09, .02, abs(d - .05)) * (.10 + 1.0 * f * f) + b * ss(.030, .008, abs(h - .62)) * ss(.06, .16, d) * .9; for (var i = 0; i < 5; i++) { let z = f32(i) * 1.2566 + sd * 3.; let o = vec2f(cos(z), sin(z)) * (.80 + .12 * sin(z * 5.)); let l = length(u - o); k += ss(.055, .03, l) * .8 * ss(.0, .2, t); b = max(b, ss(.07, .04, l)); } cov = b * .85; }
  else if (T < 19.5) { /* briars: seven canes that bend as they grow, barbs on both sides */ let y = (a + r * 1.5 + .22 * sin(r * 9. + sd)) / (2. * PI) * 7. + sd; let s = (fract(y) - .5) * 2. * PI / 7. * r; let v = fract(r * 6.5 + floor((y - 7. * floor(y / 7.))) * .37); let up = ss(0., .12, t) * (.80 + .17 * sin(floor((y - 7. * floor(y / 7.))) * 2.4)); let q = abs(s); let wd = .030 * (1.1 - r) + .006; let barb = (1. - v) * .085 * step(v, .55) * step(.12, r);
    let cn = ss(wd + .014, wd, q); let ba = ss(barb + .012, barb, q) * step(.01, barb); k = (cn * .9 + ba * 1.15) * step(r, up); cov = max(cn, ba) * step(r, up) * .9; k += ss(.5, 0., r) * .10; }
  if (cov < 0.) { cov = k * (1. - ad); } else { cov *= (1. - ad * .5); } if (k < .003 && cov < .003) { discard; } let mc = max(col.r, max(col.g, col.b)) + 1e-4; col = pow(col / mc, vec3f(1. + 1.3 * (1. - ss(.1, 1.3, k)))) * mc; gl_FragColor = vec4f(col * k * A, clamp(cov * A, 0., 1.));`);

export class Marks {
  constructor(cap = 220) {
    this.all = []; this.cap = cap; this.q = quadGeo({ a: 3, x: 3, y: 3, col: 4, m: 4 }, cap, 8); const U = { ...UP, tNoise: WORLD.tNoise, uTime: WORLD.uTime, uFill: WORLD.uFill }, is = { ...premul, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 };
    this.mat = GPU.on ? GPU.shade({ name: 'marks', uniforms: U, attrs: { a: 'vec3', x: 'vec3', y: 'vec3', col: 'vec4', m: 'vec4' }, head: FX_HEAD, ...is,
      vert: 'let sz = vec2f(length(x), length(y)); var w = a + x * position.x + y * position.y; let h = upOf(tUp, tUp_s, uUp, select(a.xz, w.xz, abs(x.y) + abs(y.y) < .02 * (sz.x + sz.y))); w.y += h.x + h.w; gl_Position = projectionMatrix * viewMatrix * vec4f(w, 1.); v1 = vec4f(position.xy, sz); v2 = col; v3 = m;', frag: MARK_WG })
      : new THREE.ShaderMaterial({ uniforms: U, ...is,
      vertexShader: UPGLSL + 'attribute vec3 a, x, y; attribute vec4 col, m; varying vec2 u; varying vec4 c; varying vec4 vm; varying vec2 sz; void main(){ u = position.xy; c = col; vm = m; sz = vec2(length(x), length(y)); vec3 w = a + x * position.x + y * position.y; vec4 h = upOf(abs(x.y) + abs(y.y) < .02 * (sz.x + sz.y) ? w.xz : a.xz); w.y += h.x + h.w; gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }'.replaceAll('vm', 'm_').replace('m_ = m;', 'm_ = m;'), fragmentShader: MARK_FS.replace('varying vec4 m;', 'varying vec4 m_;').replace('void main(){', 'void main(){ vec4 m = m_;').replace('varying vec3 lit;', '') });
    this.mesh = new THREE.Mesh(this.q.g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 10;
    // what is wider than eight metres (a tide, a long lane) is cut three times as finely where there are stairs, or it would sink into them between two cuts; it lies under the rest
    this.wide = quadGeo({ a: 3, x: 3, y: 3, col: 4, m: 4 }, 40, 24); const w = this.broad = new THREE.Mesh(this.wide.g, this.mat); w.frustumCulled = false; w.renderOrder = 9.9; w.visible = false; this.mesh.add(w);
  }
  /** o: type, x, y, z, r radius (or w, l half sizes), yaw, tilt, roll, c colour, a strength, life (0: until removed), grow: size at the end, add. Its clock `p` runs 0..1 unless given. */
  add(o) { const k = { type: 0, y: .04, yaw: 0, tilt: 0, roll: 0, c: [1, 1, 1], a: 1, life: 1, t: 0, add: 1, seed: R() * 10, fin: .08, fout: .35, ...o }; if (this.all.length >= this.cap) this.all.shift(); this.all.push(k); return k; }
  remove(k, fade = .25) { if (k && !k.dead) { k.life = k.t + fade; k.fout = 1; k.dead = true; k.t0 = k.t; } }
  update(dt) {
    const A0 = this.q.buf.array, A1 = this.wide.buf.array; let j0 = 0, n = 0, j1 = 0, n1 = 0; ageEffects(this.all, dt, 'mark'); if (this.all.length > 1) this.all.sort((a, b) => a.add - b.add);
    for (const k of this.all) {
      const f = k.life ? k.t / k.life : 0, g = k.grow ? 1 + (k.grow - 1) * (1 - (1 - f) ** 2) : 1, rx = (k.w ?? k.r) * g, ry = (k.l ?? k.r) * g, cy = Math.cos(k.yaw), sy = Math.sin(k.yaw), ct = Math.cos(k.tilt), sn = Math.sin(k.tilt), cr = Math.cos(k.roll), sr = Math.sin(k.roll);
      // flat on the ground: x runs to the right of its facing, y forwards; tilt lifts the front edge, roll the side
      let al = k.a * Math.min(1, k.fin ? k.t / k.fin : 1); if (k.life) { const e = 1 - f; if (e < k.fout) al *= e / k.fout; } if (k.follow) { k.x = k.follow.x; k.z = k.follow.z; }
      const far = LIFT.on && n1 < 40 && Math.max(rx, ry) > 4, A = far ? A1 : A0; let j = far ? j1 : j0;
      A[j++] = k.x; A[j++] = k.y; A[j++] = k.z; A[j++] = (cy * cr + sy * sn * sr) * rx; A[j++] = sr * ct * rx; A[j++] = (cy * sn * sr - sy * cr) * rx; A[j++] = sy * ct * ry; A[j++] = sn * ry; A[j++] = cy * ct * ry; A[j++] = k.c[0]; A[j++] = k.c[1]; A[j++] = k.c[2]; A[j++] = al; A[j++] = k.type; A[j++] = k.p ?? (k.life ? f : Math.min(1, k.t)); A[j++] = k.add; A[j++] = k.seed; if (far) { j1 = j; n1++; } else { j0 = j; n++; }
    }
    send(this.q, n); this.broad.visible = n1 > 0; send(this.wide, n1);
  }
  clear() { this.all.length = 0; }
}

// ------------------------------------------------------------------------------------------------ beams
export class Beams {
  constructor(cap = 160) {
    this.all = []; this.cap = cap; this.q = quadGeo({ a: 4, b: 4, col: 4, m: 4 }, cap); const U = { ...UP, tNoise: WORLD.tNoise, uTime: WORLD.uTime };
    this.mat = GPU.on ? GPU.shade({ name: 'beams', uniforms: U, attrs: { a: 'vec4', b: 'vec4', col: 'vec4', m: 'vec4' }, thin: .74, ...premul, side: THREE.DoubleSide,
      vert: 'var A = a.xyz; var B = b.xyz; A.y += UPAT(A.xz); B.y += UPAT(B.xz); let p = mix(A, B, position.y * .5 + .5); let d = normalize(B - A + 1e-5); let e = normalize(cameraPosition - p); let s = normalize(cross(d, e)); let w = mix(a.w, b.w, position.y * .5 + .5); v1 = vec4f(position.xy, length(B - A), w); v2 = col; v3 = m; gl_Position = projectionMatrix * viewMatrix * vec4f(p + s * position.x * w, 1.);',
      frag: lod0(`let u = v1.xy; let L = v1.z; let wide = v1.w; let c = v2; let k = v3;
        let T = floor(k.x + .5); let y = u.y * .5 + .5; let x = abs(u.x); let s = k.w; var v = 0.; var h = 0.; let y1 = y * L; let ends = ss(0., .04, y) * ss(1., .96, y);
          if (T < .5) { let f = n(vec2f(u.x * .16 + s, y1 * .09 - uTime * 1.3)); let g = n(vec2f(u.x * .4 - s, y1 * .21 - uTime * 2.1)); let w = .42 + .5 * f; v = ss(w, 0., x) * (.45 + .9 * g); h = ss(.22, .05, x) * 1.7; v *= ends; h *= ends; }
          else if (T < 1.5) { let st = floor(uTime * 24. + s * 9.); var a1 = (n(vec2f(y1 * .11, st * .137 + s)) - .5) * 1.7 + (n(vec2f(y1 * .47, st * .219 + s)) - .5) * .7; a1 *= ss(0., .12, y) * ss(1., .88, y); let d = abs(u.x - a1); let a2 = (n(vec2f(y1 * .13 + 3., st * .31 + s)) - .5) * 1.9; let d2 = abs(u.x - a2); h = ss(.07, .01, d) * 2.2; v = ss(.45, 0., d) * .55 + ss(.05, .0, d2) * .5 * step(.3, fract(st * .37)); }
          else if (T < 2.5) { let q = fract(y1 * 1.7); v = (step(abs(length(vec2f(u.x * 1.1, (q - .5) * 2.4)) - .75), .22)) * 1.; h = 0.; }
          else if (T < 3.5) { let f = n(vec2f(u.x * .25 + s, y1 * .04 - uTime * .5)); let g = n(vec2f(u.x * .9 + s, .3)); v = ss(1., 0., x) * (.35 + .6 * f) * (.5 + .9 * g); h = ss(.4, 0., x) * .8; let up = ss(1., .25, y) * ss(0., .5, y1 / max(.01, wide * .7) - 1. + sqrt(max(0., 1. - x * x))); v *= up; h *= up; }
          else if (T < 4.5) { v = ss(1., 0., x); h = ss(.35, 0., x); let d = ss(.0, .2, y); v *= d; h *= d; }
          else { let f = n(vec2f(y1 * .16 - uTime * .9, s)); let d = abs(u.x - (f - .5) * 1.3); v = ss(.30 + .2 * f, .05, d) * ends; h = ss(.12, 0., d) * .35; }
          let A = c.a; if (v + h < .004) { discard; } let col = c.rgb * v + mix(c.rgb, vec3f(1.) * max(c.r, max(c.g, c.b)), .7) * h; gl_FragColor = vec4f(col * A, clamp((v + h) * A * (1. - k.z), 0., 1.));`) })
      : new THREE.ShaderMaterial({ uniforms: U, ...premul, side: THREE.DoubleSide,
      vertexShader: UPGLSL + 'attribute vec4 a, b, col, m; varying vec2 u; varying vec4 c, k; varying float L, wide; void main(){ vec3 A = a.xyz, B = b.xyz; A.y += upAt(A.xz); B.y += upAt(B.xz); vec3 p = mix(A, B, position.y * .5 + .5), d = normalize(B - A + 1e-5), e = normalize(cameraPosition - p), s = normalize(cross(d, e)); float w = mix(a.w, b.w, position.y * .5 + .5); u = position.xy; wide = w; L = length(B - A); c = col; k = m; gl_Position = projectionMatrix * viewMatrix * vec4(p + s * position.x * w, 1.); }',
      fragmentShader: `precision highp float; uniform sampler2D tNoise; uniform float uTime; varying vec2 u; varying vec4 c, k; varying float L, wide; float n(vec2 p){ return texture2D(tNoise, p).r; }
        void main(){ float T = floor(k.x + .5), y = u.y * .5 + .5, x = abs(u.x), s = k.w, v = 0., h = 0.; float y1 = y * L; float ends = smoothstep(0., .04, y) * smoothstep(1., .96, y);
          if (T < .5) { float f = n(vec2(u.x * .16 + s, y1 * .09 - uTime * 1.3)), g = n(vec2(u.x * .4 - s, y1 * .21 - uTime * 2.1)); float w = .42 + .5 * f; v = smoothstep(w, 0., x) * (.45 + .9 * g); h = smoothstep(.22, .05, x) * 1.7; v *= ends; h *= ends; }
          else if (T < 1.5) { float st = floor(uTime * 24. + s * 9.); float a1 = (n(vec2(y1 * .11, st * .137 + s)) - .5) * 1.7 + (n(vec2(y1 * .47, st * .219 + s)) - .5) * .7; a1 *= smoothstep(0., .12, y) * smoothstep(1., .88, y); float d = abs(u.x - a1), a2 = (n(vec2(y1 * .13 + 3., st * .31 + s)) - .5) * 1.9, d2 = abs(u.x - a2); h = smoothstep(.07, .01, d) * 2.2; v = smoothstep(.45, 0., d) * .55 + smoothstep(.05, .0, d2) * .5 * step(.3, fract(st * .37)); }
          else if (T < 2.5) { float q = fract(y1 * 1.7); v = (step(abs(length(vec2(u.x * 1.1, (q - .5) * 2.4)) - .75), .22)) * 1.; h = 0.; }
          else if (T < 3.5) { float f = n(vec2(u.x * .25 + s, y1 * .04 - uTime * .5)), g = n(vec2(u.x * .9 + s, .3)); v = smoothstep(1., 0., x) * (.35 + .6 * f) * (.5 + .9 * g); h = smoothstep(.4, 0., x) * .8; float up = smoothstep(1., .25, y) * smoothstep(0., .5, y1 / max(.01, wide * .7) - 1. + sqrt(max(0., 1. - x * x))); v *= up; h *= up; }
          else if (T < 4.5) { v = smoothstep(1., 0., x); h = smoothstep(.35, 0., x); float d = smoothstep(.0, .2, y) ; v *= d; h *= d; }
          else { float f = n(vec2(y1 * .16 - uTime * .9, s)); float d = abs(u.x - (f - .5) * 1.3); v = smoothstep(.30 + .2 * f, .05, d) * ends; h = smoothstep(.12, 0., d) * .35; }
          float A = c.a; if (v + h < .004) discard; vec3 col = c.rgb * v + mix(c.rgb, vec3(1.) * max(c.r, max(c.g, c.b)), .7) * h; gl_FragColor = vec4(col * A, clamp((v + h) * A * (1. - k.z), 0., 1.)); }` });
    this.mesh = new THREE.Mesh(this.q.g, thin(this.mat)); this.mesh.frustumCulled = false; this.mesh.renderOrder = 22;
  }
  /** o: type, a [x,y,z], b [x,y,z], w half width (w2 at the far end), c, k strength, life, add */
  add(o) { const k = { type: 0, w: .15, c: [1, 1, 1], k: 1, life: .3, t: 0, add: 1, seed: R() * 10, fin: 0, ...o }; if (this.all.length >= this.cap) this.all.shift(); this.all.push(k); return k; }
  remove(k, fade = .15) { if (k) { k.life = k.t + fade; k.fade = fade; } }
  update(dt) {
    const A = this.q.buf.array; let j = 0, n = 0; ageEffects(this.all, dt, 'beam');
    for (const k of this.all) { let e = k.k * (k.fin ? Math.min(1, k.t / k.fin) : 1); if (k.life) e *= k.fade ? Math.min(1, (k.life - k.t) / k.fade) : (1 - k.t / k.life) ** (k.pow ?? .8); const g = k.thin ? 1 - k.t / k.life * k.thin : 1; A[j++] = k.a[0]; A[j++] = k.a[1]; A[j++] = k.a[2]; A[j++] = k.w * g; A[j++] = k.b[0]; A[j++] = k.b[1]; A[j++] = k.b[2]; A[j++] = (k.w2 ?? k.w) * g; A[j++] = k.c[0]; A[j++] = k.c[1]; A[j++] = k.c[2]; A[j++] = e; A[j++] = k.type; A[j++] = k.t; A[j++] = k.add; A[j++] = k.seed; n++; } send(this.q, n);
  }
  clear() { this.all.length = 0; }
}

// ------------------------------------------------------------------------------------------------ trails
const SEG = 40;
export class Trails {
  constructor(cap = 14) {
    this.cap = cap; this.all = []; const n = cap * SEG * 2, g = this.g = new THREE.BufferGeometry(); this.p = new THREE.BufferAttribute(new Float32Array(n * 3), 3); this.c = new THREE.BufferAttribute(new Float32Array(n * 4), 4); this.u = new THREE.BufferAttribute(new Float32Array(n * 2), 2); for (const a of [this.p, this.c, this.u]) a.setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.p); g.setAttribute('col', this.c); g.setAttribute('uv', this.u);
    const I = []; for (let k = 0; k < cap; k++) for (let i = 0; i < SEG - 1; i++) { const a = (k * SEG + i) * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setIndex(I);
    const U = { tNoise: WORLD.tNoise, uTime: WORLD.uTime };
    this.mesh = new THREE.Mesh(g, GPU.on ? GPU.shade({ name: 'trails', uniforms: U, attrs: { col: 'vec4', uv: 'vec2' }, ...premul, side: THREE.DoubleSide, vert: 'v1 = col; v2 = vec4f(uv, 0., 0.); gl_Position = projectionMatrix * viewMatrix * vec4f(position, 1.);',
      frag: 'let c = v1; let u = v2.xy; let s = T(tNoise, vec2f(u.x * .35 - uTime * .4, u.y * 1.3)).r;      /* read before the discard: WGSL wants it so */ if (c.a < .003) { discard; } let k = ss(0., .35, u.y) * (.35 + 1.1 * ss(.35, .75, s)) + ss(.12, 0., abs(u.y - .94)) * 1.5; let a = c.a * (1. - u.x) * k; gl_FragColor = vec4f(c.rgb * a, a * .15);' })
      : new THREE.ShaderMaterial({ uniforms: U, ...premul, side: THREE.DoubleSide, vertexShader: 'attribute vec4 col; varying vec4 c; varying vec2 u; void main(){ c = col; u = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
      fragmentShader: 'uniform sampler2D tNoise; uniform float uTime; varying vec4 c; varying vec2 u; void main(){ if (c.a < .003) discard; float s = texture2D(tNoise, vec2(u.x * .35 - uTime * .4, u.y * 1.3)).r; float k = smoothstep(0., .35, u.y) * (.35 + 1.1 * smoothstep(.35, .75, s)) + smoothstep(.12, 0., abs(u.y - .94)) * 1.5; float a = c.a * (1. - u.x) * k; gl_FragColor = vec4(c.rgb * a, a * .15); }' })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 21;
  }
  start(c, keep = .16) { const t = { c, keep, pts: [], open: true, a: 1 }; if (this.all.length >= this.cap) this.all.shift(); this.all.push(t); return t; }
  /** A new place of the blade. Between two places the hilt goes straight and the blade turns, so a slow phone still draws a round cut. */
  push(t, a, b, dt = 1 / 60) {
    const up = LIFT.at(a.x, a.z), o = t.pts[0], q = [a.x, a.y + up, a.z, b.x, b.y + up, b.z, 0]; if (o) { const ax = o[3] - o[0], ay = o[4] - o[1], az = o[5] - o[2], bx = b.x - a.x, by = b.y - a.y, bz = b.z - a.z, la = Math.hypot(ax, ay, az) || 1, lb = Math.hypot(bx, by, bz) || 1, th = Math.acos(Math.max(-1, Math.min(1, (ax * bx + ay * by + az * bz) / la / lb))), n = Math.min(9, Math.ceil(th / .16)); if (th < 2.9) for (let i = 1; i < n; i++) { const u = i / n, s = Math.sin(th) || 1, A = Math.sin((1 - u) * th) / s / la, B = Math.sin(u * th) / s / lb, l = la + (lb - la) * u, x = o[0] + (a.x - o[0]) * u, y = o[1] + (a.y + up - o[1]) * u, z = o[2] + (a.z - o[2]) * u; t.pts.unshift([x, y, z, x + (ax * A + bx * B) * l, y + (ay * A + by * B) * l, z + (az * A + bz * B) * l, dt * (1 - u)]); } }
    t.pts.unshift(q); while (t.pts.length > SEG) t.pts.pop();
  }
  update(dt) {
    const L = this.all; let w = 0, n = 0, last = 0;
    for (const t of L) {
      const pts = t.pts; for (const p of pts) p[6] += dt; while (pts.length && pts[pts.length - 1][6] > t.keep) pts.pop();
      if (t.open || pts.length) L[w++] = t; if (pts.length < 2) continue;
      // The index has a fixed stride per blade. Collapse unused triangles onto the last edge.
      for (let i = 0; i < SEG; i++) {
        const p = pts[Math.min(i, pts.length - 1)], o = (n * SEG + i) * 2, e = p[6] / t.keep, a = i < pts.length ? t.a : 0;
        this.p.setXYZ(o, p[0], p[1], p[2]); this.p.setXYZ(o + 1, p[3], p[4], p[5]);
        for (let s = 0; s < 2; s++) { this.c.setXYZW(o + s, t.c[0], t.c[1], t.c[2], a); this.u.setXY(o + s, e, s); }
      }
      last = pts.length; n++;
    }
    L.length = w; const vertices = n ? ((n - 1) * SEG + last) * 2 : 0;
    sendRange(this.p, vertices * 3); sendRange(this.c, vertices * 4); sendRange(this.u, vertices * 2);
    this.g.setDrawRange(0, (vertices / 2 - n) * 6); this.mesh.visible = n > 0;
  }
}
