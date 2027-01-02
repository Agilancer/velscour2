// What breaks, and how. Every thing of data/brittle.js goes into real pieces of itself: the model is cut once, when a land needs it (live/cut.js, on another core), and after that a break costs
// one place in a list. All pieces of one model are one geometry and one draw; where each of them is stands in a small texture (two texels a piece: place and size, turn), which the card reads.
//   go      it breaks: which way, how hard, from where. The things that stood on it come down          struck   a blow of the fight or of a skill touched it: does it break, or only shake?
//   tap     a finger: always, at once, wherever it stands in the picture, also in a fight               drag     a finger that is drawn over several
//   step    how a piece falls: weight, bounce, slide, tumbling, walls, the edge of the floor, other pieces under it; it comes to lie on a flat side and is then asleep and costs nothing
// The hero alone breaks little (`struck`, `urge`): it is there for the hands. What is in things is rolled by data/goods.js; what comes out flies into the bag by itself (live/purse.js).
import * as THREE from 'three';
import { surface, WORLD } from '../render/surface.js';
import { SPLAT } from '../render/gore.js';
import { T, M } from '../render/fx.js';
import { EL } from '../data/elements.js';
import { BRITTLE, MATTER, SIZE, wayOf } from '../data/brittle.js';
import { spoils } from '../data/goods.js';
import { cut, plain } from './cut.js';
import { Purse } from './purse.js';
import { Lesson } from './lesson.js';
import { Rims } from './rims.js';
import { GPU } from '../render/gpu.js';

const R = Math.random, rnd = (a, b) => a + (b - a) * R(), clamp = (v, a, b) => (v < a ? a : v > b ? b : v), pick = (l) => l[(R() * l.length) | 0], WIDE = 128, CELL = .3;
/** What a device may have lying about: pieces, triangles in the picture, broken things of one kind. */
const ROOM = { low: [384, 34e3, 9], mid: [704, 64e3, 14], high: [1536, 220e3, 24] };
/** What runs out of a thing: a stain on the floor, and drops. */
/** The powder kegs of the trains (live/train.js) go their own way, but a finger finds them like everything else. */
const KEG = ['wood', 0, .42, .95, { big: true }], kin = (p) => BRITTLE[p.m] || KEG;
const SPILL = { wine: [.10, .006, .016], oil: [.010, .008, .006], ink: [.006, .007, .014], slime: [.05, .10, .025], water: [.030, .036, .042], potion: [.09, .035, .12] };

// ------------------------------------------------------------------------------------------- the saw
const DONE = new Map(), waits = new Map(); let hand, turns = 0;
/** The pieces of a model, once. The work is done by a worker; where there is none, by the game itself in a moment left over. */
function saw(name, model, chore) {
  if (DONE.has(name)) return DONE.get(name); const how = wayOf(name), own = (P) => (P.C = null, new Promise((ok) => chore(() => ok(P.C = cut(model, how))))), P = { C: null }; DONE.set(name, P);
  if (hand === undefined) try { hand = new Worker(new URL('./cutter.js', import.meta.url), { type: 'module' }); hand.onmessage = (e) => { const w = waits.get(e.data.id); waits.delete(e.data.id); w?.(e.data.C || null); }; hand.onerror = () => { hand = null; const L = [...waits.values()]; waits.clear(); for (const w of L) w(null); }; } catch { hand = null; }
  P.done = hand ? new Promise((ok) => { const id = ++turns, S = plain(model), bits = []; for (const k in S.geo.attributes) { const a = S.geo.attributes[k]; a.array = a.array.slice(); bits.push(a.array.buffer); } S.geo.index.array = S.geo.index.array.slice(); bits.push(S.geo.index.array.buffer); waits.set(id, (C) => (C ? ok(P.C = C) : own(P).then(ok))); hand.postMessage({ id, M: S, how }, bits); }) : own(P); return P;
}

// ------------------------------------------------------------------------------------------- how it is drawn
const BIT = `attribute vec4 ext, pcs; uniform highp sampler2D tBits; varying vec3 vBit; vec4 bA, bQ; vec3 spun(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void bit() { int i = int(ext.x + pcs.x + .5) * 2; ivec2 p = ivec2(i % ${WIDE}, i / ${WIDE}); bA = texelFetch(tBits, p, 0); bQ = texelFetch(tBits, p + ivec2(1, 0), 0); }`;
// The twin of BIT, for WebGPU: the two texels of a piece are read point by point, and the place, the normal and the tangent are turned in one go (the shadow pass takes the same place: three hands it gpu.pos).
let readBit, spinBit;
const bitW = (t, own) => { const tBits = GPU.node(own), ext = t.attribute('ext', 'vec4'), pcs = t.vec4(t.attribute('pcs', 'uvec4')), bit = readBit ||= t.wgslFn(`fn bitOf(tBits: texture_2d<f32>, ext: vec4f, pcs: vec4f, k: i32) -> vec4f { let i = i32(ext.x + pcs.x + .5) * 2; return textureLoad(tBits, vec2i(i % ${WIDE} + k, i / ${WIDE}), 0); }`), spun = spinBit ||= t.wgslFn('fn spun(q: vec4f, v: vec3f) -> vec3f { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }'); return { ext, pcs, spun, bA: bit({ tBits, ext, pcs, k: t.int(0) }), bQ: bit({ tBits, ext, pcs, k: t.int(1) }) }; };
function skin(name, model, own) {
  const X = model.tex, K = MATTER[BRITTLE[name][0]]; return surface(new THREE.MeshStandardMaterial({ map: X.base, normalMap: X.normal, roughnessMap: X.orm, metalnessMap: X.orm, aoMap: X.orm, metalness: 1, roughness: 1, side: THREE.DoubleSide }), { gore: true, up: 'bA.xz', key: 'wreck', uniforms: { ...(GPU.on ? {} : { tBits: own }), uRaw: { value: new THREE.Vector4(...K.raw, K.grain > 1.4 ? 1 : 0) }, uRawR: { value: K.shine || .9 } }, vertHead: BIT, vert: 'transformed = bA.xyz + spun(bQ, position * bA.w); vP = position; vBit = vec3(pcs.y, pcs.z / 255., ext.y + pcs.x * .37);',
    patch: (s) => { s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', 'bit(); vec3 objectNormal = spun(bQ, normal);\n#ifdef USE_TANGENT\nvec3 objectTangent = spun(bQ, tangent.xyz);\n#endif'); }, head: 'varying vec3 vBit; uniform vec4 uRaw; uniform float uRawR; float gRaw;',
    map: `#include <map_fragment>
      { gRaw = gl_FrontFacing ? step(.5, vBit.x) : 1.; float l = dot(diffuseColor.rgb, vec3(.30, .55, .15)), k = mix(n1(vP.xy * 1.9 + vP.z * 1.3 + vBit.z) * .6 + n1(vP.zy * 7.3 + vBit.z) * .4, n1(vec2(vP.x * .55 + vBit.z, (vP.y + vP.z * .7) * 5.)) * .55 + n1(vec2(vP.x * 1.7, (vP.z + vP.y * .6) * 17. + vBit.z)) * .45, uRaw.w); diffuseColor.rgb = mix(diffuseColor.rgb, uRaw.rgb * (.30 + 1.35 * k) * (.72 + .5 * smoothstep(.0, .16, l)), gRaw) * mix(.55, 1., vBit.y); }`,
    rough: '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, uRawR, gRaw);', metal: '#include <metalnessmap_fragment>\nmetalnessFactor *= 1. - gRaw * .85;',
    gpu: { head: 'var<private> gRaw: f32;', up: (t) => bitW(t, own).bA.xz, vary: { vBit: (t) => { const { ext, pcs } = bitW(t, own); return Object.assign(t.varying(t.vec3(pcs.y, pcs.z.div(255), ext.y.add(pcs.x.mul(.37))), 'vBit'), { wgsl: 'vec3f' }); } },      // the twin of what stands above, for WebGPU (render/gpu/surface.js says how)
      pos: (t) => t.Fn(() => { const { spun, bA, bQ } = bitW(t, own), a = bA.toVar('bA'), q = bQ.toVar('bQ'); t.normalLocal.assign(spun({ q, v: t.normalLocal })); t.tangentLocal.assign(spun({ q, v: t.tangentLocal })); return a.xyz.add(spun({ q, v: t.positionGeometry.mul(a.w) })); })(),
      map: '{ gRaw = 1.; if (front) { gRaw = step(.5, vBit.x); } let l = dot(diffuse, vec3f(.30, .55, .15)); let k = mix(N(vP.xy * 1.9 + vP.z * 1.3 + vBit.z) * .6 + N(vP.zy * 7.3 + vBit.z) * .4, N(vec2f(vP.x * .55 + vBit.z, (vP.y + vP.z * .7) * 5.)) * .55 + N(vec2f(vP.x * 1.7, (vP.z + vP.y * .6) * 17. + vBit.z)) * .45, uRaw.w); diffuse = mix(diffuse, uRaw.rgb * (.30 + 1.35 * k) * (.72 + .5 * ss(.0, .16, l)), gRaw) * mix(.55, 1., vBit.y); }',
      rough: 'r = mix(r, uRawR, gRaw);', metal: 'm *= 1. - gRaw * .85;' } });
}
const shade = (own) => { const m = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide }); m.onBeforeCompile = (s) => { s.uniforms.tBits = own; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${BIT}`).replace('#include <begin_vertex>', 'bit(); vec3 transformed = bA.xyz + spun(bQ, position * bA.w);'); }; m.customProgramCacheKey = () => 'wreckshade'; return m; };

/** All that lies about of one model. */
class Kind {
  constructor(W, name, model, C) {
    this.name = name; this.C = C; this.on = 0; this.most = W.room[2]; const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(C.position, 3)); g.setAttribute('normal', new THREE.BufferAttribute(C.normal, 3, true)); g.setAttribute('tangent', new THREE.BufferAttribute(C.tangent, 4, true)); g.setAttribute('uv', new THREE.BufferAttribute(C.uv, 2)); g.setAttribute('pcs', new THREE.BufferAttribute(C.pcs, 4)); g.setIndex(new THREE.BufferAttribute(C.index, 1)); this.ext = new THREE.InstancedBufferAttribute(new Float32Array(this.most * 4), 4); this.ext.setUsage(THREE.DynamicDrawUsage); g.setAttribute('ext', this.ext);
    const m = this.mesh = new THREE.InstancedMesh(g, skin(name, model, W.own), this.most), I = new THREE.Matrix4(); for (let i = 0; i < this.most; i++) m.setMatrixAt(i, I); m.count = 0; m.visible = false; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.customDepthMaterial = W.shade; W.G.stage.S.add(m); this.warm = false; m.visible = true; m.count = 1; W.G.stage.ready(m).then(() => { this.warm = true; }); m.visible = false; m.count = 0; m.onBeforeRender = (r, sc) => { m.count = sc?.overrideMaterial?.isShadowPassMaterial ? this.cast : this.shown; };      /* under WebGPU three calls onBeforeRender in the shadow pass too, after onBeforeShadow and with the shadow's material laid over the scene: it must not take the count back */ m.onBeforeShadow = () => { m.count = this.cast; }; this.shown = this.cast = 0;
  }
  drop() { this.mesh.removeFromParent(); this.mesh.dispose(); this.mesh.material.dispose(); this.geo.dispose(); }
}

export class Wreck {
  constructor(G) {
    this.G = G; const Q = G.stage.Q.name; this.room = ROOM[Q] || ROOM.mid; const n = this.room[0], H = Math.ceil(n * 2 / WIDE); this.D = new Float32Array(WIDE * H * 4); this.tex = new THREE.DataTexture(this.D, WIDE, H, THREE.RGBAFormat, THREE.FloatType); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.tex.needsUpdate = true; this.own = { value: this.tex }; this.shade = GPU.on ? undefined : shade(this.own); this.kinds = new Map(); this.heaps = []; this.used = new Uint8Array(n); this.tris = 0; this.piles = new Map(); this.purse = new Purse(this); this.lesson = new Lesson(this); this.rims = new Rims(this); this.row = 0; this.rowT = 0; this.want = []; this.all = []; this.stat = { tap: 0, hero: 0, urge: 0, foe: 0, shook: 0 };
  }
  // ------------------------------------------------------------------------------------------- a place begins and ends
  begin() {
    const G = this.G, A = G.A, h = A.start, near = (p) => Math.hypot(p.x - h.x, p.z - h.z); this.live = true; this.all = (A.breaks || []).filter((p) => BRITTLE[p.m] || p.keg); const L = new Map(); for (const p of this.all) { if (p.keg) continue; const d = near(p); if (!(L.get(p.m) < d)) L.set(p.m, d); } this.want = [...L].sort((a, b) => a[1] - b[1]).map((q) => q[0]); this.urgeT = rnd(9, 16); this.sight = () => this.show(); G.stage.sight.jobs.add(this.sight); this.fetch();
  }
  /** Cuts what this land will need, the nearest first, one after the other. */
  async fetch() { const B = this.G.build; while (this.want.length && this.G.build === B && this.live) { const i = this.want.findIndex((n) => B.models[n]); if (i < 0) { await new Promise((ok) => setTimeout(ok, 400)); continue; } const n = this.want.splice(i, 1)[0], P = saw(n, B.models[n], (f) => this.G.chores.push(f)); if (!P.C) await P.done; if (this.G.build !== B || !this.live) return; await new Promise((ok) => this.G.chores.push(() => { this.kind(n); ok(); })); } }
  kind(n) { let K = this.kinds.get(n); if (K) return K; const m = this.G.build?.models[n], P = DONE.get(n); if (!m || !P?.C) return null; K = new Kind(this, n, m, P.C); this.kinds.set(n, K); return K; }
  kinOf(p) { return kin(p); }
  clear() { this.lesson.clear(); this.rims.clear(); DONE.clear(); this.live = false; this.purse.clear(); if (this.sight) this.G.stage.sight.jobs.delete(this.sight); this.sight = null; for (const K of this.kinds.values()) K.drop(); this.kinds.clear(); this.heaps.length = 0; this.used.fill(0); this.tris = 0; this.piles.clear(); this.all = []; this.want = []; this.row = 0; }
  // ------------------------------------------------------------------------------------------- it breaks
  /** how: { x, z which way it is struck, k how hard (1 usual), at [x y z] where, by: 'tap' | 'hero' | 'foe' | 'blast' | 'fall' }. */
  go(p, how = {}) {
    if (p.gone) return false; const G = this.G, S = BRITTLE[p.m], by = how.by || 'blast'; if (p.keg) { p.gone = true; G.train?.smashed(p); return true; } if (!S) return false; const [mt, , r, hi, o] = S, K = MATTER[mt], s = (p.s || 1) * (SIZE[p.m] || 1), y = p.y || 0, H = hi * (p.s || 1), k = how.k ?? 1, l = Math.hypot(how.x || 0, how.z || 0) || 1, dx = (how.x || 0) / l, dz = (how.z || 0) / l; p.gone = true; p.brokenAt = G.t; G.build?.refresh(p); G.vigil.emit('smash', p); this.stat[by] = (this.stat[by] || 0) + 1;
    this.put(p, K, s, { ...how, dx, dz, k }); this.air(p, K, o, y, H, r, dx, dz, k, by); this.dark(p); if (p.solid) this.free(p);
    if (o.bang) this.bang(p, o.bang, H); const it = spoils(p.m, G.rnd, { find: G.loot.find, lvl: G.lvl }); if (G.town) it.gear = it.gem = null; this.give(p, it, y + Math.min(1.2, H * .6), how.batch); if (it.life) this.life(p, it.life, H);
    for (const q of this.all) if (!q.gone && q.on === p) G.after(rnd(.04, .13), () => this.go(q, { x: dx, z: dz, k: .7, by: 'fall' })); for (const h of this.heaps) if (h.seat === p) { h.seat = null; this.rouse(h); } return true;
  }
  /** Its pieces: a place in the list for each, and the push it gets. Those nearest to the blow get most of it. */
  put(p, K, s, how) {
    const T3 = this.kind(p.m); if (!T3) { if (this.live && this.G.build?.models[p.m]) saw(p.m, this.G.build.models[p.m], (f) => this.G.chores.push(f)); return null; } const C = T3.C, n = C.pieces.length; while (this.tris + C.tris > this.room[1] || T3.on >= this.most(T3)) if (!this.sink(T3.on >= this.most(T3) ? T3 : null, true)) break; let base = this.find(n); while (base < 0) { if (!this.sink(null, true)) return null; base = this.find(n); }
    if (!p.mat) p.mat = new THREE.Matrix4().compose(new THREE.Vector3(p.x, p.y || 0, p.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(p.rx || 0, p.yaw || 0, p.rz || 0, 'YXZ')), new THREE.Vector3(s, s, s)).toArray(); const m = new THREE.Matrix4().fromArray(p.mat), at = new THREE.Vector3(), q0 = new THREE.Quaternion(), sc = new THREE.Vector3(), q = new THREE.Quaternion(), v = new THREE.Vector3(); m.decompose(at, q0, sc);
    const h = { K: T3, C, M: K, n, base, s, x: p.x, z: p.z, r: 1.5, P: new Float32Array(n * 3), Q: new Float32Array(n * 4), V: new Float32Array(n * 3), W: new Float32Array(n * 3), S: new Float32Array(n), t: 0, up: n, tint: p.tint ?? 1, seed: p.seed ?? 0, seat: p.on && !p.on.gone ? p.on : null, ledge: p.y || 0, end: 0 }, H = BRITTLE[p.m][3] * (p.s || 1), mean = C.was / n, f = how.at || [p.x - how.dx * .5, (p.y || 0) + H * .6, p.z - how.dz * .5], push = how.k * 3.1 / K.heavy ** .7, big = Math.min(1.5, H);
    for (let i = 0; i < n; i++) { const c = C.pieces[i], a = i * 3, b = i * 4; v.fromArray(c.c).applyMatrix4(m); q.fromArray(c.q).premultiply(q0); h.P[a] = v.x; h.P[a + 1] = v.y; h.P[a + 2] = v.z; h.Q[b] = q.x; h.Q[b + 1] = q.y; h.Q[b + 2] = q.z; h.Q[b + 3] = q.w; const ox = v.x - p.x, oz = v.z - p.z, ol = Math.hypot(ox, oz) || 1, light = clamp(Math.sqrt(mean / c.area), .75, 1.7), near = Math.exp(-Math.hypot(v.x - f[0], v.y - f[1], v.z - f[2]) * .9), out = K.burst * rnd(.55, 1.35) * light * (.5 + .5 * how.k), go = push * (.25 + 1.1 * near) * light * rnd(.7, 1.2), lift = clamp((v.y - (p.y || 0)) / (H || 1), 0, 1);
      h.V[a] = ox / ol * out + how.dx * go; h.V[a + 2] = oz / ol * out + how.dz * go; h.V[a + 1] = (rnd(.3, 1.5) + lift * big * rnd(.5, 1.6) + near * 1.4) * light ** .5 * Math.sqrt(how.k) / K.heavy ** .5; for (let d = 0; d < 3; d++) h.W[a + d] = rnd(-1, 1) * K.tumble * light * (.45 + .55 * near); this.write(h, i); }
    for (let i = 0; i < n; i++) this.used[base + i] = 1; this.heaps.push(h); T3.on++; this.tris += C.tris; this.stir = true; return h;
  }
  most(K) { return K.most; }
  find(n) { const U = this.used; let run = 0; for (let i = 0; i < U.length; i++) { run = U[i] ? 0 : run + 1; if (run === n) return i - n + 1; } return -1; }
  write(h, i) { const o = (h.base + i) * 8, D = this.D, a = i * 3, b = i * 4; D[o] = h.P[a]; D[o + 1] = h.P[a + 1]; D[o + 2] = h.P[a + 2]; D[o + 3] = h.S[i] === 2 ? 0 : h.s; D[o + 4] = h.Q[b]; D[o + 5] = h.Q[b + 1]; D[o + 6] = h.Q[b + 2]; D[o + 7] = h.Q[b + 3]; }
  /** Room for more: the oldest goes, one that nobody sees if there is one. now: at once, otherwise it sinks into the floor. */
  sink(K, now) { const st = this.G.stage; let b = null, v = -1; for (const h of this.heaps) { if (K && h.K !== K) continue; if (!now && h.end) continue; const w = h.t + (st.sight.sees(h.x, .4, h.z, h.r) ? 0 : 1000); if (w > v) { v = w; b = h; } } if (!b) return false; if (now) this.away(b); else b.end = .001; return true; }
  away(h) { const i = this.heaps.indexOf(h); if (i < 0) return; this.heaps.splice(i, 1); for (let k = 0; k < h.n; k++) { this.used[h.base + k] = 0; this.flat(h, k); } h.K.on--; this.tris -= h.C.tris; }
  // ------------------------------------------------------------------------------------------- how it falls
  ground(x, z) { const A = this.G.A; if (A.ground) return A.ground(x, z); const i = Math.floor(x / 4), j = Math.floor(z / 4); return A.open ? A.land(i, j) : A.floor(i, j); }
  cell(x, z) { return Math.floor(x / CELL) * 65536 + Math.floor(z / CELL); }
  flat(h, i) { if (h.S[i] !== 1) return; const c = this.cell(h.P[i * 3], h.P[i * 3 + 2]); this.piles.delete(c); }
  rouse(h) { for (let i = 0; i < h.n; i++) if (h.S[i] === 1) { this.flat(h, i); h.S[i] = 0; h.up++; } }
  step(h, dt) {
    const { P, Q, V, W, S, C, M: K, s } = h, G = this.G, mu = K.rub / 10, seat = h.seat, under = seat && BRITTLE[seat.m], top = !seat || seat.gone ? 0 : under ? under[3] * (seat.s || 1) + (seat.y || 0) - .02 : h.ledge, sr = !seat ? 0 : under ? under[2] * (seat.s || 1) * .85 : .4; h.t += dt; let up = 0, far = .6;
    for (let i = 0; i < h.n; i++) {
      if (S[i] > 0) { if (S[i] === 1) far = Math.max(far, Math.hypot(P[i * 3] - h.x, P[i * 3 + 2] - h.z) + .4); continue; } up++; const a = i * 3, b = i * 4, e = C.pieces[i].half, e0 = e[0] * s, e1 = e[1] * s, e2 = e[2] * s, drag = Math.exp(-(K.flutter || .25) * dt); V[a + 1] -= 15.5 * dt; V[a] *= drag; V[a + 1] *= K.flutter ? drag : 1; V[a + 2] *= drag; let x = P[a] + V[a] * dt, y = P[a + 1] + V[a + 1] * dt, z = P[a + 2] + V[a + 2] * dt;
      if (y < 2.6 && y > -.1 && G.solidAt(x, z)) { const bx = G.solidAt(x, P[a + 2]), bz = G.solidAt(P[a], z); if (bx || !bz) { V[a] *= -.32; x = P[a]; } if (bz || !bx) { V[a + 2] *= -.32; z = P[a + 2]; } W[a] *= .7; W[a + 1] *= .7; W[a + 2] *= .7; }
      // it turns
      let qx = Q[b], qy = Q[b + 1], qz = Q[b + 2], qw = Q[b + 3]; const wx = W[a] * dt * .5, wy = W[a + 1] * dt * .5, wz = W[a + 2] * dt * .5, nx = qx + wx * qw + wy * qz - wz * qy, ny = qy + wy * qw + wz * qx - wx * qz, nz = qz + wz * qw + wx * qy - wy * qx, nw = qw - wx * qx - wy * qy - wz * qz, il = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz + nw * nw); qx = nx * il; qy = ny * il; qz = nz * il; qw = nw * il;
      // its box: the three axes as they stand now, and how far down the lowest corner reaches
      const X0 = 1 - 2 * (qy * qy + qz * qz), X1 = 2 * (qx * qy + qw * qz), X2 = 2 * (qx * qz - qw * qy), Y0 = 2 * (qx * qy - qw * qz), Y1 = 1 - 2 * (qx * qx + qz * qz), Y2 = 2 * (qy * qz + qw * qx), Z0 = 2 * (qx * qz + qw * qy), Z1 = 2 * (qy * qz - qw * qx), Z2 = 1 - 2 * (qx * qx + qy * qy), low = Math.abs(X1) * e0 + Math.abs(Y1) * e1 + Math.abs(Z1) * e2;
      let floor = -99; if (y - low < .5 || top) { if (top && Math.hypot(x - seat.x, z - seat.z) < sr && y > top - .1) floor = top; else if (y > -.3 && this.ground(x, z)) floor = this.piles.get(this.cell(x, z)) || 0; }
      if (y - low < floor) {
        y += Math.min(.12, floor - (y - low)); const cx = -clamp(X1 * 7, -1, 1) * e0, cy = -clamp(Y1 * 7, -1, 1) * e1, cz = -clamp(Z1 * 7, -1, 1) * e2, rx = X0 * cx + Y0 * cy + Z0 * cz, ry = X1 * cx + Y1 * cy + Z1 * cz, rz = X2 * cx + Y2 * cy + Z2 * cz, k2 = (e0 * e0 + e1 * e1 + e2 * e2) * .3 + 2e-4, ux = V[a] + W[a + 1] * rz - W[a + 2] * ry, uy = V[a + 1] + W[a + 2] * rx - W[a] * rz, uz = V[a + 2] + W[a] * ry - W[a + 1] * rx;
        if (uy < 0) { const j = -(1 + (uy < -1.1 ? K.hop : 0)) * uy / (1 + (rx * rx + rz * rz) / k2); V[a + 1] += j; W[a] -= rz * j / k2; W[a + 2] += rx * j / k2; const ut = Math.hypot(ux, uz); if (ut > 1e-4) { const g = Math.min(mu * j, ut / (1 + ry * ry / k2)), fx = -ux / ut * g, fz = -uz / ut * g; V[a] += fx; V[a + 2] += fz; W[a] += ry * fz / k2; W[a + 1] += (rz * fx - rx * fz) / k2; W[a + 2] -= ry * fx / k2; } if (uy < -2.4 && !h.rang && h.t > .12) { h.rang = 1; } }
        const roll = Math.exp(-(1.6 + K.rub * .5) * dt), slow = Math.exp(-K.rub * .22 * dt); W[a] *= roll; W[a + 1] *= roll; W[a + 2] *= roll; V[a] *= slow; V[a + 2] *= slow; const wl = Math.hypot(W[a], W[a + 1], W[a + 2]); if (wl > 26) { const f = 26 / wl; W[a] *= f; W[a + 1] *= f; W[a + 2] *= f; }
        if (V[a] * V[a] + V[a + 1] * V[a + 1] + V[a + 2] * V[a + 2] < .10 && wl < 1.4) {
          const lie = Math.abs(Z1), end = Math.abs(X1) > .5 && e0 > e1 * 1.25, thin = e2 < e1 * .72, calm = h.t > 5 || (!end && (lie > .975 || !thin)); if (!calm) { const g = dt * 26; if (end) { const l = Math.hypot(X0, X2) || 1, c = l < .06 ? Math.cos(i * 2.4) : X0 / l, d = l < .06 ? Math.sin(i * 2.4) : X2 / l, w = X1 > 0 ? 1 : -1; W[a] += d * g * w; W[a + 2] -= c * g * w; } else { const w = Z1 >= 0 ? -g : g; W[a] += Z2 * w; W[a + 2] -= Z0 * w; if (lie < .1) { W[a] += rnd(-1, 1) * dt * 30; W[a + 2] += rnd(-1, 1) * dt * 30; } } }      // it stands on its end or on an edge: over it goes, on to its flat side
          else if (wl < .5 || h.t > 5) { S[i] = 1; up--; V[a] = V[a + 1] = V[a + 2] = W[a] = W[a + 1] = W[a + 2] = 0; if (floor >= 0 && floor < .3 && !top) { const c = this.cell(x, z), t = Math.min(.3, floor + Math.min(low, .16) * .8); if (t > (this.piles.get(c) || 0)) this.piles.set(c, t); } }
        }
      } else if (y < -14) { S[i] = 2; up--; }
      if (h.t > 9 && S[i] === 0 && y > -.2) { S[i] = 1; up--; } P[a] = x; P[a + 1] = y; P[a + 2] = z; Q[b] = qx; Q[b + 1] = qy; Q[b + 2] = qz; Q[b + 3] = qw; far = Math.max(far, y > -3 ? Math.hypot(x - h.x, z - h.z) + .4 : 0); this.write(h, i);
    } h.up = up; h.r = Math.min(9, far);
  }
  /** Whoever walks through what lies there pushes it aside. */
  kick(u, w) { const sp = Math.hypot(u.vx || 0, u.vz || 0); if (sp < 1.2 || u.alt > .3) return; const ux = u.vx / sp, uz = u.vz / sp, r = u.r * .8 + .16; for (const h of this.heaps) { if (h.end || h.t < .7 || Math.abs(h.x - u.x) > h.r + r || Math.abs(h.z - u.z) > h.r + r) continue; for (let i = 0; i < h.n; i++) { if (h.S[i] !== 1) continue; const a = i * 3, x = h.P[a] - u.x, z = h.P[a + 2] - u.z, d = Math.hypot(x, z); if (d > r || h.P[a + 1] > .7 || x * ux + z * uz < -.05) continue; const m = clamp(.055 / (h.C.pieces[i].area * h.s * h.s * h.M.heavy), .25, 1.5) * w; if (m * sp < .8) continue; this.flat(h, i); h.S[i] = 0; h.up++; h.V[a] = (ux * .8 + x / (d || 1) * .5) * sp * .55 * m; h.V[a + 2] = (uz * .8 + z / (d || 1) * .5) * sp * .55 * m; h.V[a + 1] = rnd(.5, 1.5) * m; for (let k = 0; k < 3; k++) h.W[a + k] = rnd(-6, 6) * m; h.t = Math.min(h.t, 1.5); if (R() < .3) this.G.sound('brk_' + (h.M.snd.slice(4) === 'cloth' ? 'cloth' : 'bit'), u.x, u.z, .12, rnd(.8, 1.3)); } } }
  /** What an explosion does to what lies there already. */
  blow(x, z, r, k = 1) { for (const h of this.heaps) { if (h.end || Math.hypot(h.x - x, h.z - z) > r + h.r) continue; for (let i = 0; i < h.n; i++) { if (h.S[i] === 2) continue; const a = i * 3, X = h.P[a] - x, Z = h.P[a + 2] - z, d = Math.hypot(X, Z); if (d > r) continue; const f = (1 - d / r) * 6 * k / h.M.heavy ** .5; this.flat(h, i); if (h.S[i] === 1) h.up++; h.S[i] = 0; h.V[a] += X / (d || 1) * f * rnd(.5, 1); h.V[a + 2] += Z / (d || 1) * f * rnd(.5, 1); h.V[a + 1] += f * rnd(.4, .8); for (let q = 0; q < 3; q++) h.W[a + q] += rnd(-8, 8); } h.t = Math.min(h.t, 1); } }
  // ------------------------------------------------------------------------------------------- what else happens when it goes
  /** Dust, bits and drops. The pieces are the picture: the dust lies low and thin and never hides them. */
  air(p, K, o, y, H, r, dx, dz, k, by) {
    const G = this.G, F = G.fx.p, X = p.x, Z = p.z, tone = by === 'tap' ? 1 + Math.min(.55, Math.max(0, this.row - 1) * .035) : rnd(.92, 1.08), puff = (c, n, a, s) => F.burst(X, y + H * .25, Z, { n, flat: true, r: [r * .3, r * 1.1], h: [0, H * .5], v: [.3, 1.1], vx: dx * .8, vz: dz * .8, vy: [.1, .5], s: [.16, .28], s1: s, c, a, life: [.45, .95], t: [1, 2, 3], add: 0, d: 2.2, spin: .8, lit: 1, weak: true }); puff(K.dust, 5 + r * 4, .26, r * .9 + .3);
    const bits = ([n, c, s, t], q) => { if (t === 'chunk') t = 'splinter'; const spark = t === 'spark'; F.burst(X, y + H * .45, Z, { n: n * q, dir: [dx * .7, .55, dz * .7], cone: 1.1, r: r * .6, v: [1.4, 4.6], s: [s * .5, s], c, life: spark ? [.2, .5] : [.7, 1.5], t: T[t], add: spark ? 1 : 0, g: spark ? 7 : t === 'leaf' ? 2.6 : 11, d: t === 'leaf' ? 2.2 : 0, land: spark ? 3 : t === 'leaf' ? 1 : 3, spin: 9, lit: spark ? 0 : 1, st: spark ? .05 : 0 }); }; bits(K.chips, 1); G.sound(K.snd, X, Z, .62 * clamp(.7 + r * .35, .7, 1.15), tone * (o.big ? .84 : 1)); if (o.mix) { const N = MATTER[o.mix]; bits(N.chips, .6); G.after(.03, () => G.sound(N.snd, X, Z, .4, tone)); } if (o.big) { G.sound('slam', X, Z, .22, .8); G.stage.quake(.10, X, Z); }
    const liquid = (c, n) => F.burst(X, y + H * .5, Z, { n, up: 1, v: [.8, 3.2], vx: dx, vz: dz, vy: [.5, 2], r: r * .5, s: [.03, .08], c, life: [.5, 1.1], t: T.drop, add: 0, g: 12, st: .06, lit: 1, land: 0 });
    if (o.spill === 'blood' || K === MATTER.flesh || o.mix === 'flesh') { const n = o.spill === 'blood' ? 3 : 1; for (let i = 0; i < n; i++) G.stage.gore.splat(X + rnd(-.4, .4), Z + rnd(-.4, .4), rnd(1.1, 1.9), rnd(1.1, 1.9), undefined, i ? SPLAT.burst + (R() * 3 | 0) : SPLAT.pool + (R() * 3 | 0), .8); liquid([.36, .013, .010], 14); G.sound('squelch', X, Z, .4); }
    if (SPILL[o.spill]) { const c = SPILL[o.spill]; G.fx.m.add({ type: M.pool, x: X + dx * .3, z: Z + dz * .3, r: r * rnd(1.3, 1.7), c, a: .85, life: 26, add: 0 }); liquid(c.map((v) => v * 3), 20); }
  }
  /** The lamp that hung on it goes out. */
  dark(p) { const B = this.G.build, L = this.G.stage.lights; if (!B) return; for (const l of B.lights) if (l.prop === p && !l.gone) { l.gone = true; L.remove(l); this.G.fx.p.burst(l.x, l.y, l.z, { n: 5, v: [.1, .4], vy: [.4, 1], s: .12, s1: .4, c: [.05, .048, .045], a: .4, life: [.8, 1.4], t: [1, 2, 3], add: 0, lit: 1 }); } }
  /** Where it stood one can walk now, and shoot. */
  free(p) {
    const G = this.G, n = G.nav, A = G.A, bare = A.bare; if (!bare) return; const rad = p.solid + 1, x0 = Math.floor((p.x - rad) / .5), x1 = Math.ceil((p.x + rad) / .5), z0 = Math.floor((p.z - rad) / .5), z1 = Math.ceil((p.z + rad) / .5), near = A.props.filter((q) => q !== p && !q.gone && q.solid && Math.hypot(q.x - p.x, q.z - p.z) < q.solid + rad), L = []; for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { const i = z * n.w + x; if (x < 0 || z < 0 || x >= n.w || z >= n.h || n.g[i] || !bare[i]) continue; const X = (x + .5) * .5, Z = (z + .5) * .5; if (Math.hypot(X - p.x, Z - p.z) > p.solid + .4 || near.some((q) => Math.hypot(X - q.x, Z - q.z) < q.solid)) continue; L.push(i); }
    for (let go = true; go;) { go = false; for (let k = L.length - 1; k >= 0; k--) { const i = L[k]; if (n.g[i - 1] || n.g[i + 1] || n.g[i - n.w] || n.g[i + n.w]) { n.g[i] = 1; G.solid[i] = 0; L.splice(k, 1); go = true; } } } for (const i of L) G.solid[i] = 0; for (let z = z0 - 2; z <= z1 + 2; z++) for (let x = x0 - 2; x <= x1 + 2; x++) { const i = z * n.w + x; if (i >= 0 && i < n.g.length) n.wide[i] = n.g[i] && n.g[i - 2] && n.g[i + 2] && n.g[i - 2 * n.w] && n.g[i + 2 * n.w] ? 1 : 0; } this.opened = (this.opened || 0) + 1;
  }
  /** Oil, powder and hot coals: it hurts whoever stands there, and the next thing goes too. */
  bang(p, [kind, k], H) { const G = this.G, r = kind === 'fire' ? 2.8 : 1.7; G.after(kind === 'fire' ? .09 : .02, () => { if (!this.live) return; const h = G.hero, d = h.o ? h.hit(h.basicK()) : [6, 12]; if (kind === 'fire') { G.vfx.boom(p.x, p.z, r, 'fire', 1.1); G.stage.quake(.4, p.x, p.z); this.blow(p.x, p.z, r + .8, 1.2); } else G.fx.p.burst(p.x, H * .6, p.z, { n: 26, up: 1, v: [1, 3.6], s: [.04, .10], c: [6, 1.7, .3], life: [.7, 1.8], t: T.ember, g: 7, land: 3 }); G.striking = true; for (const u of G.foes.slice()) if (G.hitable(u) && Math.hypot(u.x - p.x, u.z - p.z) < r + u.r) G.hurt(u, { c: h, el: 'fire', d: d.map((v) => v * (kind === 'fire' ? 2.4 : .9) * k), m: { burn: 1 }, proc: true }, u.x - p.x, u.z - p.z); G.striking = false; for (const q of this.all) if (!q.gone && q !== p && Math.hypot(q.x - p.x, q.z - p.z) < r * .8) G.after(rnd(.03, .16), () => this.go(q, { x: q.x - p.x, z: q.z - p.z, k: 1.4, by: 'blast' })); }); }
  /** What had made its home in there. */
  life(p, kind, H) {
    const F = this.G.fx.p, x = p.x, z = p.z, swarm = (n, c, s, sec, v) => { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28); F.one({ x: x + rnd(-.2, .2), y: H * rnd(.3, .8), z: z + rnd(-.2, .2), vx: Math.cos(a) * rnd(.3, v), vy: rnd(.5, 1.8), vz: Math.sin(a) * rnd(.3, v), s: rnd(s * .7, s), c, a: 1, life: rnd(sec * .5, sec), t: T.mote, add: 0, g: -.2, d: .5, spin: 4, lit: 1 }); } };
    if (kind === 'flies') { swarm(20, [.012, .012, .014], .030, 2.6, 1.6); this.G.sound('brk_flies', x, z, .5); } else if (kind === 'bees') { swarm(30, [.42, .24, .04], .034, 3, 2.4); this.G.sound('brk_flies', x, z, .8, .8); const G = this.G; for (const u of G.foes.slice()) if (G.hitable(u) && Math.hypot(u.x - x, u.z - z) < 4) G.dot(u, G.hero, 'poison', G.hero.hit(G.hero.basicK())[1] * .8, 4); }
    else if (kind === 'ash') F.burst(x, .3, z, { n: 9, flat: true, r: .3, h: [0, .4], v: [.2, .8], vy: [.4, 1.1], s: .2, s1: [.6, .9], c: [.055, .053, .052], a: .34, life: [1, 1.8], t: [1, 2, 3], add: 0, d: 1.4, lit: 1, spin: .5 }); else if (kind === 'spores') { F.burst(x, .5, z, { n: 26, r: .4, v: [.2, .9], vy: [.2, 1], s: [.02, .05], c: [.5, 1.3, .35], a: .9, life: [1.4, 3], t: T.mote, d: 1.1 }); } else if (kind === 'bones') { F.burst(x, .4, z, { n: 12, up: 1, v: [.8, 3], s: [.04, .09], c: MATTER.bone.chips[1], life: [1, 2], t: T.splinter, add: 0, g: 12, land: 3, spin: 8, lit: 1 }); this.G.sound('brk_bone', x, z, .3, 1.3); } else this.G.vigil.vermin.burrow?.(kind, x, z);
  }
  give(p, it, y, batch) {
    const G = this.G, fly = (reward) => this.purse.fly(reward, p.x, y, p.z, batch);
    if (it.gold) fly({ gold: G.loot.coins(it.gold, it.gold * 2.2, G.lvl) });
    if (it.flask && G.hero.save.flasks < 9) fly({ flask: 1 });
    for (const [id, n] of it.goods || []) fly({ goods: id, n });
    if (it.gem) fly({ gem: it.gem });
    if (it.gear) fly({ gear: it.gear.min });
  }
  // ------------------------------------------------------------------------------------------- blows
  /** Something struck it. By hand everything breaks that a blow touches; the hero alone breaks one in four, decided once for each thing, and with the others it stays at a shake. */
  struck(p, c, x, z) {
    if (p.gone) return; const G = this.G; if (p.keg) return this.go(p); const h = G.hero, dx = p.x - (x ?? p.x), dz = p.z - (z ?? p.z), mine = !!c && (c === h || c.ally || c.team === 0), heavy = !!c && c.team === 1 && (c.F?.heavy || c.F?.boss); if (c && c.team === 1 && !heavy) return; if (mine && h.save.auto && this.meant !== p && (p.luck ??= R()) > .25) return this.shake(p); this.go(p, { x: dx, z: dz, k: heavy ? 1.7 : 1.1, by: this.meant === p ? 'urge' : mine ? 'hero' : heavy ? 'foe' : 'blast' });
  }
  shake(p) { const t = WORLD.uTime.value; if (p.hit && t - p.hit < 1.1 && t > p.hit) return; p.hit = t || .001; this.stat.shook++; this.G.build.refresh(p); const [mt, , r, h] = BRITTLE[p.m] || ['wood', 0, .4, .8], K = MATTER[mt]; this.G.fx.p.burst(p.x, (p.y || 0) + h * .5, p.z, { n: 2, r, v: [.3, 1.2], s: [.02, .05], c: K.chips[1].map((v) => Math.min(v, .5)), life: [.4, .8], t: T.splinter, add: 0, g: 11, land: 3, lit: 1 }); if (this.G.t - (this.bitT || 0) > .3) { this.bitT = this.G.t; this.G.sound('brk_bit', p.x, p.z, .18, rnd(.7, .9)); } }
  // ------------------------------------------------------------------------------------------- a finger
  /** How far beside a thing a tap is still meant for it, in pixels from its edge: a thumb covers what it aims at, a mouse does not. A sweep goes over many, and has to tell them apart. */
  get wide() { return this.G.hud?.app?.hands?.by === 'keys' ? 24 : 42; }
  /** The thing whose picture lies under the finger, or next to it: of several the one nearest the finger, then the one nearest the eye. */
  under(px, py, reach = this.wide) {
    const G = this.G, st = G.stage, h = G.hero, A = this._a ||= {}, B = this._b ||= {}; let best = null, v = 1e9; for (const p of this.all) { if (p.gone || Math.abs(p.x - h.x) > 24 || Math.abs(p.z - h.z) > 24) continue; const [, , r, hi] = kin(p), s = p.s || 1, y = p.y || 0; st.screen(p.x, y, p.z, A); if (A.off && Math.abs(A.x - px) > 200) continue; if (p.rz) st.screen(p.x - Math.cos(p.yaw || 0) * hi * s, y, p.z + Math.sin(p.yaw || 0) * hi * s, B); /* it lies on its side */ else st.screen(p.x, y + hi * s, p.z, B); st.screen(p.x + .7071 * r * s, y, p.z - .7071 * r * s, this._c ||= {}); const w0 = Math.abs(this._c.x - A.x), w = w0 + (p.rz ? Math.abs(A.x - B.x) / 2 : 0), cx = (A.x + B.x) / 2, y0 = Math.min(A.y, B.y) - (p.rz ? w0 * .6 : 0), y1 = Math.max(A.y, B.y) + w0 * .6, ex = Math.max(0, Math.abs(px - cx) - w), ey = Math.max(0, y0 - py, py - y1), d = Math.hypot(ex, ey), m = Math.hypot(px - cx, py - (y0 + y1) / 2); if (d > reach) continue; const q = d * 3 - (p.x + p.z + y * 1.2) * 2.2 + Math.min(40, m) * .35; if (q < v) { v = q; best = p; this._d = m; } } return best;
  }
  /** A finger comes down. An enemy right under it is meant sooner than the jar beside him. */
  tap(px, py, reach) { if (!this.live || !this.G.live) return false; const p = this.under(px, py, reach), st = this.G.stage, A = this._a; if (!p) return false; for (const f of this.G.foes) { if (f.asleep || f.dead) continue; st.screen(f.x, .9 * (f.scale || 1), f.z, A); if (!A.off && Math.hypot(A.x - px, A.y - py) < Math.min(40, this._d * .8)) return false; } this.poke(p, px, py); this.lx = px; this.ly = py; this.dragging = true; return true; }
  drag(px, py) { if (!this.live || !this.dragging || this.lx === undefined) return false; const n = Math.min(10, Math.ceil(Math.hypot(px - this.lx, py - this.ly) / 18)); let any = false; for (let i = 1; i <= n; i++) { const p = this.under(this.lx + (px - this.lx) * i / n, this.ly + (py - this.ly) * i / n, this.wide * .62); if (p) { this.poke(p, px, py); any = true; } } this.lx = px; this.ly = py; return any; }
  drop() { this.dragging = false; this.lx = undefined; }
  /** Broken by hand: towards the eye, a shove of the picture, a note higher with every one that follows quickly, and from five on it is counted. */
  poke(p, px, py) {
    const G = this.G, st = G.stage, big = kin(p)[4].big, batch = G.loot.tap(); this.row = this.rowT > 0 ? this.row + 1 : 1; this.rowT = 1.5; const a = Math.PI / 4 + rnd(-.9, .9); this.go(p, { x: Math.sin(a), z: Math.cos(a), k: big ? 1.15 : .85, by: 'tap', batch }); st.punch = Math.max(st.punch || 0, big ? .5 : .26); st.quake(big ? .17 : .09); G.vigil.s.told.smash = 2; G.vigil.madness.feed('smash', big ? 2 : 1); const n = this.row, V = G.vigil; if (n > 2) V.emit('rampage', n); this.lesson.did(n); const H = kin(p)[3]; if (n >= 5) G.float(p.x, Math.min(2.2, H + .5), p.z, String(n), n >= 25 ? '#ff9a5a' : n >= 10 ? '#ffd76a' : '#e8dcc4', 15 + Math.min(12, n * .5)); if (n === 10 || n === 25 || (n > 25 && n % 25 === 0)) this.thanks(p, n, batch);
  }
  thanks(p, n, batch) { const G = this.G, big = n >= 25; G.banner(big ? 'Nothing left to stand on' : 'Ten in a row', big ? '#ff9a5a' : '#ffd98a', big ? 1 : .7); G.sound('chime', p.x, p.z, .5, big ? .8 : 1); for (let i = 0; i < (big ? 5 : 3); i++) this.purse.fly({ gold: G.loot.coins(3, 7, G.lvl) }, p.x + rnd(-.4, .4), .8, p.z + rnd(-.4, .4), batch); if (big) this.purse.fly({ gem: 1 }, p.x, 1, p.z, batch); }
  // ------------------------------------------------------------------------------------------- the hero alone
  /** Now and then, when nobody is about and one stands near the way, the hero cannot resist either. Rarely: it is there for the hands. */
  urge(h, dt) {
    const G = this.G; if (G.town || G.siege) return null; if (!this.eyed) { if ((this.urgeT -= dt) > 0) return null; const b = this.all.find((p) => !p.gone && !p.on && !p.keg && !BRITTLE[p.m][4].bang && Math.hypot(p.x - h.x, p.z - h.z) < 4 && G.nav.clear(h.x, h.z, h.x + (p.x - h.x) * .5, h.z + (p.z - h.z) * .5)); if (!b) return null; this.eyed = b; this.eyedT = 0; }
    const b = this.eyed, d = Math.hypot(b.x - h.x, b.z - h.z), done = () => { this.eyed = null; this.urgeT = rnd(15, 25); return null; }; if (b.gone || d > 5.5 || (this.eyedT += dt) > 3) return done(); if (d < 1.2 + BRITTLE[b.m][2]) { h.face(b.x, b.z); if (h.busy <= 0) { const k = h.basicK(); this.meant = b; if (h.use(k, b.x, b.z, null)) { G.after(.34, () => { if (!b.gone) { this.meant = b; this.struck(b, h, h.x, h.z); } this.meant = null; }); return done(); } this.meant = null; } return { x: 0, z: 0 }; } return h.toward(b);
  }
  // ------------------------------------------------------------------------------------------- every frame
  update(dt) {
    if (!this.live) return; const G = this.G, h = G.hero; this.rowT -= dt; if (this.rowT <= 0) this.row = 0; let moved = !!this.stir; this.stir = false; for (let k = this.heaps.length - 1; k >= 0; k--) { const q = this.heaps[k]; if (q.up > 0) { this.step(q, dt); moved = true; } else q.t += dt; if (q.end) { q.end += dt; for (let i = 0; i < q.n; i++) { q.P[i * 3 + 1] -= dt * .4 * q.end; this.write(q, i); } moved = true; if (q.end > 1.5) this.away(q); } } if (moved) this.tex.needsUpdate = true;
    if (h && !h.dead) this.kick(h, 1); for (const f of G.foes) if ((f.F?.heavy || f.F?.boss || f.champion) && !f.asleep && !f.dead) this.kick(f, 1.4); if (this.tris > this.room[1] * .86 && !this.heaps.some((q) => q.end)) this.sink(null); this.purse.update(dt);
    if (this.live) this.lesson.update(dt);
    if (this.live && G.live && !G.town && !this.told && (this.tellT = (this.tellT || 0) + dt) > .5) { this.tellT = 0; if ((G.vigil.s.told.smash || 0) < 2 && !this.lesson.next && !(G.vigil.s.told.broke > 0) && G.t > 9 && !G.foes.some((f) => !f.asleep && f.dist(h) < 12) && this.all.some((p) => !p.gone && Math.hypot(p.x - h.x, p.z - h.z) < 6)) G.vigil.hint('smash', 'Jars, crates, saints: tap one and it breaks'); }
  }
  /** Which of them the eye sees, and which only throw a shadow into the picture. */
  show() { const Z = this.G.stage.sight; for (const K of this.kinds.values()) { K.shown = K.cast = 0; if (!K.on) { K.mesh.visible = false; continue; } const E = K.ext.array, put = (h) => { const o = K.cast * 4; E[o] = h.base; E[o + 1] = h.seed; E[o + 2] = h.tint; K.cast++; }; let n = 0; for (const h of this.heaps) if (h.K === K && Z.sees(h.x, .5, h.z, h.r + .6)) { put(h); n++; } for (const h of this.heaps) if (h.K === K && !Z.sees(h.x, .5, h.z, h.r + .6) && Z.casts(h.x, .5, h.z, h.r + .6)) put(h); K.shown = n; K.mesh.count = K.cast; K.mesh.visible = K.warm && K.cast > 0; if (K.cast) { K.ext.clearUpdateRanges(); K.ext.addUpdateRange(0, K.cast * 4); K.ext.needsUpdate = true; } } }
}
