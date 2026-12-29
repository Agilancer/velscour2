// Lamps that throw shadows (WebGPU). The few that do most to the picture round the hero each get five pictures of what stands round them (to the four sides and down: over a lamp
// there is nothing worth asking after), all of them layers of ONE depth picture, `CAST.map`, because a phone lets a shader read sixteen pictures and the floor is near that already.
//   who       `choose`: the brightest near the hero. The last place (where there is more than one) is for what is quick, a spell's flash or a lamp that moves; the others for lamps that stand.
//             Whoever has a place keeps it unless another is clearly better, and a shadow comes and goes in a third of a second; a flash has its own from the first picture on.
//   when      what stands still (`still`: walls, pillars, furniture) is drawn once into a second set of layers. In each picture a few faces, those with somebody in them, are taken from there
//             and get the living drawn over them; a face in which nobody moves is not touched at all.
//   how       not with three: a render pass of its own for every face would cost the script more than everything else together. Here one buffer has the matrices of all that is
//             drawn, one the bones, and three small programs (things, skins) draw them, coarse shapes (`low`) where there are any, straight from the buffers three has sent to the card.
//   where     in the flat world (render/lift.js), like every light and shadow: no height of the ground is added, neither here nor where it is read.
// Only with `cluster`: a lamp's row there says which shadow is its own, and the two pictures of the old grid beside this one are one too many for some floors (17 of 16).
// Not in it: pieces of broken things and gibs (their places are in pictures, not in matrices), leaves cut out by alpha (their cards throw a full shadow), a swaying thing's sway.
import * as T from 'three/webgpu';
import { texture, samplerComparison, uniformArray, renderGroup, wgslFn } from 'three/tsl';
import { LIB } from './lib.js';

// lamps, points across a face, faces drawn anew in one picture, tries for how far off the thing is that is in the way, tries for the shadow's edge
const SIZE = { low: [1, 256, 3, 0, 4], mid: [2, 320, 5, 4, 6], high: [4, 512, 12, 5, 12] }, PHONE = { high: [3, 384, 8, 5, 8] }, NF = 5, NEAR = .24, WIDE = 1.09;      // WIDE: a face sees a little past its own edge, for the soft rim
const AX = [[[1, 0, 0], [0, 0, 1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [1, 0, 0], [0, 1, 0]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]]];      // where it looks, across, up
export const CAST = { on: false, deep: .55, n: 0, map: null, comp: null, at: null, cut: null, seen: null };

const SRC = (skin) => `struct Face { eye: vec4f, u: vec4f, v: vec4f, a: vec4f } struct One { m: mat4x4f, x: vec4f }
@group(0) @binding(0) var<uniform> F: Face; @group(0) @binding(1) var<storage, read> ones: array<One>; @group(0) @binding(2) var<storage, read> bones: array<mat4x4f>;
@vertex fn main(@builtin(instance_index) i: u32, @location(0) p: vec4f${skin ? ', @location(1) j: vec4u, @location(2) w: vec4f' : ''}) -> @builtin(position) vec4f {
  ${skin ? 'let b = u32(ones[i].x.y); let q = vec4f(p.xyz, 1.); let at = (bones[b + j.x] * q * w.x + bones[b + j.y] * q * w.y + bones[b + j.z] * q * w.z + bones[b + j.w] * q * w.w).xyz;' : 'let at = (ones[i].m * vec4f(p.x, min(p.y, ones[i].x.x), p.z, 1.)).xyz;'}
  let d = at - F.eye.xyz; let m = dot(d, F.a.xyz); let f = F.eye.w; let n = F.a.w; return vec4f(dot(d, F.u.xyz) * F.u.w, dot(d, F.v.xyz) * F.v.w, f / (f - n) * (m - n), m); }`;

/** How much of a lamp's light reaches a point: 1 all of it. E: where the lamp was when its shadows were drawn, and its reach; o: its first layer; k: how strong the shadow is. */
const CUT = (size, near, taps) => { const V = Array.from({ length: taps }, (_, i) => { const r = Math.sqrt((i + .5) / taps), a = i * 2.39996; return `vec2f(${(r * Math.cos(a)).toFixed(4)}, ${(r * Math.sin(a)).toFixed(4)})`; });
  return wgslFn(`fn lampCut(t: texture_depth_2d_array, s: sampler_comparison, E: vec4f, o: i32, k: f32, w: vec3f, n: vec3f) -> f32 {
  let d0 = w - E.xyz; let a0 = abs(d0); let tx = ${(2 * WIDE / size).toFixed(6)} * max(a0.x, max(a0.y, a0.z)); let nl = dot(n, d0) / max(.01, length(d0));
  let d = d0 + n * (.02 + tx * (1. + 1.6 * (1. - abs(nl)))); let a = abs(d); var m = a.x; var q = d.zy; var f = 0;
  if (a.y >= a.x && a.y >= a.z) { if (d.y > 0.) { return 1.; } m = a.y; q = d.xz; f = 4; } else if (a.x >= a.z) { if (d.x < 0.) { f = 1; } } else { m = a.z; q = d.xy; f = select(3, 2, d.z > 0.); }
  let kk = k * ss(1., .6, d.y / max(a.x, a.z)); if (m < ${(NEAR * 1.3).toFixed(3)} || kk <= 0.) { return 1.; }
  let uv = .5 + vec2f(q.x, -q.y) * ${(.5 / WIDE).toFixed(5)} / m; let L = o + f; let n0 = ${NEAR}; let z = E.w / (E.w - n0) * (1. - n0 / (m - .015 - tx * .5)); var r = ${near ? '0.' : `mix(1.2, 3.6, m / E.w) / ${size}.`};
${near ? `  var P = array<vec2f, 5>(vec2f(-.7, -.3), vec2f(.3, -.7), vec2f(.7, .3), vec2f(-.3, .7), vec2f(0.)); var mb = 0.; var c = 0.;
  for (var i = 0; i < ${near}; i++) { let y = textureLoad(t, clamp(vec2i((uv + P[i] * .018) * ${size}.), vec2i(0), vec2i(${size - 1})), L, 0); if (y < z) { mb += n0 * E.w / (E.w - y * (E.w - n0)); c += 1.; } }
  r = 1. / ${size}.; if (c > 0.) { mb /= c; r = clamp(.11 * (m - mb) / mb / (${(2 * WIDE).toFixed(3)} * m), r, .018); }` : ''}
  var V = array<vec2f, ${taps}>(${V.join(', ')}); var sum = 0.; for (var i = 0; i < ${taps}; i++) { sum += textureSampleCompareLevel(t, s, uv + V[i] * r, L, z); } return 1. - kk * (1. - sum / ${taps}.); }`, LIB); };

/** For the mist (shafts.js): is a point, given from the lamp, in its light? One question, no soft rim. */
const SEEN = () => wgslFn(`fn lampSeen(t: texture_depth_2d_array, s: sampler_comparison, E: vec4f, o: i32, d: vec3f) -> f32 { let a = abs(d); var m = a.x; var q = d.zy; var f = 0;
  if (a.y >= a.x && a.y >= a.z) { if (d.y > 0.) { return 1.; } m = a.y; q = d.xz; f = 4; } else if (a.x >= a.z) { if (d.x < 0.) { f = 1; } } else { m = a.z; q = d.xy; f = select(3, 2, d.z > 0.); }
  if (m < ${NEAR} || m > E.w) { return 1.; } return textureSampleCompareLevel(t, s, .5 + vec2f(q.x, -q.y) * ${(.5 / WIDE).toFixed(5)} / m, o + f, E.w / (E.w - ${NEAR}) * (1. - ${NEAR} / m)); }`);

const V = new T.Vector3(), S = new T.Sphere(), M = new T.Matrix4();
/** Does a ball (from the lamp's place) reach into what this face sees? */
const meets = (f, x, y, z, r) => { const [A, U, W] = AX[f], m = x * A[0] + y * A[1] + z * A[2]; if (m < -r) return false; const s = m * WIDE + r * 1.48; return Math.abs(x * U[0] + y * U[1] + z * U[2]) <= s && Math.abs(x * W[0] + y * W[1] + z * W[2]) <= s; };

export class Cast {
  constructor(stage) {
    this.st = stage; const R = stage.R, [n, size, some, near, taps] = (stage.phone && PHONE[stage.Q.name]) || SIZE[stage.Q.name] || SIZE.mid; Object.assign(this, { R, n, size, some, frame: 0, things: [], herds: [], pipes: new Map(), arena: new Float32Array(20 * 512), used: 0, bones: new Float32Array(16 * 512), boned: 0, cost: { faces: 0, draws: 0, still: 0 } });
    const mk = () => { const t = new T.DepthTexture(size, size, T.UnsignedShortType, undefined, T.ClampToEdgeWrapping, T.ClampToEdgeWrapping, T.LinearFilter, T.LinearFilter, 1, T.DepthFormat, n * NF); t.compareFunction = T.LessEqualCompare; t.isArrayTexture = true; t.name = 'lamps'; return t; };
    this.live = mk(); this.faces = new Float32Array(64 * n * NF); this.born();
    this.at = Array.from({ length: n }, () => new T.Vector4(0, -99, 0, 1)); const map = texture(this.live); Object.assign(CAST, { on: true, n, size, map, comp: samplerComparison(map), at: uniformArray(this.at).setGroup(renderGroup),      /* props are recorded in bundles (cull.js): what changes must be in what all share */ cut: CUT(size, near, taps), seen: SEEN() });
  }
  /** What lies on the card, and nothing in it yet; once more when there is another card (App.mind). */
  born() {
    const { R, n, size } = this; this.dev = R.backend.device; this.pipes = new Map(); this.oneB = this.boneB = this.bind = null; for (const l of this.st.lights.all) l.slot = 0; R.initTexture(this.live); this.liveT = R.backend.get(this.live).texture; this.stillT = this.dev.createTexture({ size: [size, size, n * NF], format: 'depth16unorm', usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC, label: 'lamps, what stands' });
    const view = (t) => Array.from({ length: n * NF }, (_, i) => t.createView({ dimension: '2d', baseArrayLayer: i, arrayLayerCount: 1 })); this.liveV = view(this.liveT); this.stillV = view(this.stillT);
    this.slots = Array.from({ length: n }, (_, i) => ({ i, l: null, k: 0, x: 0, y: 0, z: 0, far: 1, fresh: true, stale: 0, late: new Array(NF).fill(0), had: new Array(NF).fill(false), props: [], still: [] }));
    const D = this.dev; this.lay = D.createBindGroupLayout({ entries: [{ binding: 0, visibility: 1, buffer: { type: 'uniform', hasDynamicOffset: true, minBindingSize: 64 } }, { binding: 1, visibility: 1, buffer: { type: 'read-only-storage' } }, { binding: 2, visibility: 1, buffer: { type: 'read-only-storage' } }] }); this.play = D.createPipelineLayout({ bindGroupLayouts: [this.lay] });
    this.faceB = D.createBuffer({ size: this.faces.byteLength, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST }); this.mods = [SRC(false), SRC(true)].map((code) => D.createShaderModule({ code, label: 'lamps' }));
  }
  /** Everything solid in the scene that throws a shadow, once in a while. */
  look() {
    const things = this.things = [], herds = this.herds = [], S0 = this.st.S, go = (o, root) => { if (o.isMesh && o.castShadow) { if (o.userData.herd) herds.push(o.userData.herd); else if (!o.isInstancedMesh && o.geometry.attributes.position) { const e = o.userData.lamp ||= { o, m: new Float32Array(16), same: 0 }; e.root = root; things.push(e); const a = e.m, b = o.matrixWorld.elements; let moved = false; for (let i = 0; i < 16; i++) if (Math.abs(a[i] - b[i]) > 1e-3) { moved = true; a[i] = b[i]; } e.same = moved || o.isSkinnedMesh || root !== o && root.isBone ? 0 : e.same + 1; e.stands = e.same > 3 && !o.isSkinnedMesh && this.seen(o); } } for (const c of o.children) go(c, root); };
    for (const c of S0.children) go(c, c);
    // A detached caster is absent from things, so comparing only the entries
    // still in the scene leaves its old shadow baked into the static layer.
    this.herdCount = herds.reduce((n, h) => n + h.list.length, 0);
    this.changed = things.some(e => e.stands !== !!e.stood);
  }
  ball(o) { const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); S.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); if (o.isSkinnedMesh) S.radius *= 1.35; return S; }
  seen(o) { for (let p = o; p; p = p.parent) { if (!p.visible) return false; if (p === this.st.S) return true; } return false; }
  /** Who has a place, and how much of a shadow is there yet. */
  choose(dt) {
    const { slots, n } = this, near = this.st.lights.near, all = this.st.lights.all, { x: cx, z: cz } = this.st.at, quick = (l) => l.life || l.moved > 0, has = new Set();
    for (const l of near) { const d = Math.abs(l.x - (l.wasX ?? l.x)) + Math.abs(l.y - (l.wasY ?? l.y)) + Math.abs(l.z - (l.wasZ ?? l.z)); l.moved = d > .004 ? .6 : Math.max(0, (l.moved || 0) - dt); l.wasX = l.x; l.wasY = l.y; l.wasZ = l.z; }
    const worth = (l) => { const p = (l.life ? l.now : Math.min(l.p, 60)) * Math.max(...l.c), D = Math.hypot(l.x - cx, l.z - cz); return l.cast === false || p < 6 || l.r < 3.4 || D > l.r + 6 || l.y < .2 || l.y > 7 ? 0 : p * l.r / (3 + Math.max(0, D - 1.5)) ** 1.6; };
    for (const s of slots) if (s.l && (!all.has(s.l) || !(s.l.now > .4))) { s.l.slot = 0; s.l = null; s.k = 0; }
    for (const s of slots) if (s.l) has.add(s.l);
    for (const s of slots) {
      const fast = n > 1 && s.i === n - 1; let best = null, b = 0; for (const l of near) { if (has.has(l) || (n > 1 && !!quick(l) !== fast)) continue; const w = worth(l); if (w > b) { b = w; best = l; } }
      if (s.l) { const mine = worth(s.l) * (n > 1 && !!quick(s.l) !== fast ? .3 : 1.7), out = mine <= 0 || b > mine; s.k = Math.max(0, Math.min(1, s.k + (out ? -dt / (fast ? .12 : .3) : s.fresh ? 0 : dt / .35))); if (!out || s.k > 0) continue; has.delete(s.l); s.l.slot = 0; s.l = null; }
      if (best) { s.l = best; has.add(best); s.fresh = true; s.k = best.life && best.t < .15 ? 1 : 0; }
    }
  }
  /** What stands round the lamp of a place: written down once, and again when something of it is gone. */
  stand(s) {
    const l = s.l, far = s.far; s.props.length = s.still.length = 0; s.miss = false; const { x, y, z } = s;
    for (const h of this.herds) { const [lo, hi] = h.box, small = Math.hypot(hi[0] - lo[0], hi[2] - lo[2]) < 2.2; for (const p of h.list) { const b = p.ball; if (p.gone || p === l.prop || !b) continue; const X = b[0] - x, Y = b[1] - y, Z = b[2] - z, q = far + b[3]; if (X * X + Y * Y + Z * Z > q * q) continue;
      if (small) { M.fromArray(p.mat).invert(); V.set(x, y, z).applyMatrix4(M); const e = .34; if (V.x > lo[0] - e && V.x < hi[0] + e && V.z > lo[2] - e && V.z < hi[2] + e && V.y > lo[1] - .2 && V.y < hi[1] + .6) continue; }      // what carries the flame does not stand in its light
      s.props.push({ h, p }); } }
    for (const e of this.things) if (e.stands) {
      // It may disappear and return between the two scene scans. Treat it
      // as live until the next scan promotes it to the static layer again.
      if (!e.o.castShadow || !this.seen(e.o)) { e.stands = e.stood = false; continue; }
      const b = this.ball(e.o);
      if (b.center.distanceTo(V.set(x, y, z)) < far + b.radius) s.still.push(e.o);
    }
    s.of = this.herdCount;
  }
  gone(s) {
    if (this.looked && (s.miss || this.herdCount !== s.of || this.changed)) return true;
    for (const q of s.props) if (q.p.gone) return true;
    for (const o of s.still) if (!o.castShadow || !this.seen(o)) return true;
    return false;
  }
  room(k) { if ((this.used + k) * 20 > this.arena.length) { const a = new Float32Array(Math.max(this.arena.length * 2, (this.used + k) * 20)); a.set(this.arena); this.arena = a; } const at = this.used; this.used += k; return at; }
  buf(a) { return a && this.R.backend.get(a.isInterleavedBufferAttribute ? a.data : a).buffer; }
  /** How to draw one thing, or nothing when it is not on the card yet. */
  draw(o, geo, range, first, n) {
    const A = geo.attributes, P = A.position, skin = !!o?.isSkinnedMesh, L = skin ? [P, A.skinIndex, A.skinWeight] : [P], B = L.map((a) => this.buf(a)), I = geo.index, IB = I && this.buf(I); if (B.some((b) => !b) || (I && !IB)) return null; const u = this.R.backend.attributeUtils;
    const lay = L.map((a, i) => { const w = a.isInterleavedBufferAttribute, by = a.array.BYTES_PER_ELEMENT; return { arrayStride: w ? a.data.stride * by : Math.ceil(a.itemSize * by / 4) * 4, attributes: [{ shaderLocation: i, offset: w ? a.offset * by : 0, format: u._getVertexFormat(a) }] }; }), key = lay.map((q) => q.arrayStride + q.attributes[0].format + q.attributes[0].offset).join() + skin; let p = this.pipes.get(key);
    if (!p) this.pipes.set(key, p = this.dev.createRenderPipeline({ layout: this.play, vertex: { module: this.mods[+skin], entryPoint: 'main', buffers: lay }, primitive: { topology: 'triangle-list', cullMode: 'none' }, depthStencil: { format: 'depth16unorm', depthWriteEnabled: true, depthCompare: 'less', depthBias: 2, depthBiasSlopeScale: 1.6 } }));
    const [a, c] = range || [geo.drawRange.start, geo.drawRange.count], most = I ? I.count : P.count; return { p, B, IB, f: I && (I.array.BYTES_PER_ELEMENT === 4 ? 'uint32' : 'uint16'), a, c: Math.min(c, most - a), first, n };
  }
  put(P, L) { let p = null; for (const d of L) { if (d.p !== p) P.setPipeline(p = d.p); d.B.forEach((b, i) => P.setVertexBuffer(i, b)); if (d.IB) { P.setIndexBuffer(d.IB, d.f); P.drawIndexed(d.c, d.n, d.a, 0, d.first); } else P.draw(d.c, d.n, d.a, d.first); this.cost.draws++; } }
  // Armour pieces can share a skeleton. Upload its palette once for all
  // pieces, faces and lamps in this frame. Offset zero is a valid palette.
  palette(skeleton) {
    const offsets = this.offsets ||= new Map();
    const old = offsets.get(skeleton);
    if (old !== undefined) return old;
    skeleton.update();
    const data = skeleton.boneMatrices, first = this.boned, end = first * 16 + data.length;
    if (end > this.bones.length) {
      const next = new Float32Array(Math.max(this.bones.length * 2, end));
      next.set(this.bones); this.bones = next;
    }
    this.bones.set(data, first * 16); this.boned = end / 16;
    offsets.set(skeleton, first); return first;
  }
  /** Before a picture is drawn, and before the lamps are sorted (they are told here whose shadow is theirs). */
  run(dt, batch) {
    const { slots, cost } = this, st = this.st; this.frame++; cost.faces = cost.draws = cost.still = 0; this.used = this.boned = 0; if (this.frame % 14 === 1) { this.look(); this.looked = true; } this.choose(dt);
    const jobs = [], skins = this.skins ||= new Map(), D = this.dev;
    for (const s of slots) {
      const l = s.l; if (!l) continue; const moved = Math.abs(l.x - s.x) + Math.abs(l.y - s.y) + Math.abs(l.z - s.z) > .03 || s.far !== l.r; let dirty = s.fresh || moved; if (moved || s.fresh) { s.x = l.x; s.y = l.y; s.z = l.z; s.far = l.r; } if (!dirty && this.gone(s)) dirty = true;
      if (dirty) this.stand(s); const live = []; for (const e of this.things) { if (e.stands || !e.o.castShadow) continue; const o = e.o, w = o.matrixWorld.elements, dx = w[12] - s.x, dz = w[14] - s.z; if (dx * dx + dz * dz > (s.far + 3) ** 2) continue; const q = e.root.matrixWorld.elements; if (Math.hypot(q[12] - s.x, q[14] - s.z) < .55 && s.y < 2.8) continue; if (!this.seen(o)) continue; const b = this.ball(o), x = b.center.x - s.x, y = b.center.y - s.y, z = b.center.z - s.z, r = b.radius; if (x * x + y * y + z * z < (s.far + r) ** 2) live.push({ o, x, y, z, r }); }
      for (let f = 0; f < NF; f++) { const L = live.filter((q) => meets(f, q.x, q.y, q.z, q.r)); if (!dirty && !L.length && !s.had[f]) continue; jobs.push({ s, f, L, dirty, w: dirty ? 1e3 : ++s.late[f] + (L.length ? .5 : 0) }); }
    }
    if (this.looked) { for (const e of this.things) e.stood = e.stands; this.looked = false; } jobs.sort((a, b) => b.w - a.w); let left = this.some; const todo = [];
    for (const j of jobs) { if (!j.dirty && left <= 0) break; left--; const { s, f } = j, o = (s.i * NF + f) * 64, [A, U, W] = AX[f], k = 1 / WIDE;
      // Only a new or rebuilt face can have a different lamp projection.
      if (j.dirty) this.faces.set([s.x, s.y, s.z, s.far, ...U, k, ...W, k, ...A, NEAR], o);
      s.late[f] = 0; s.had[f] = j.L.length > 0;
      if (j.dirty) { j.S = []; const by = new Map(); for (const q of s.props) { const b = q.p.ball; if (meets(f, b[0] - s.x, b[1] - s.y, b[2] - s.z, b[3])) { let v = by.get(q.h); if (!v) by.set(q.h, v = []); v.push(q.p); } } for (const [h, v] of by) { const at = this.room(v.length), d = this.draw(null, h.geo, s.l.moved > 0 ? h.low : h.lod, at, v.length)      /* as fine as it is seen: a wall drawn coarsely stands before itself, and its own torch no longer lights it */; if (!d) { s.miss = true; this.used = at; continue; } v.forEach((p, i) => { const o = (at + i) * 20; this.arena.set(p.mat, o); this.arena[o + 16] = (p.cut ?? 99) / (p.sy || 1); }); j.S.push(d); }
        for (const m of s.still) { const b = this.ball(m); if (!meets(f, b.center.x - s.x, b.center.y - s.y, b.center.z - s.z, b.radius)) continue; const at = this.room(1), d = this.draw(m, m.geometry, m.geometry.lod, at, 1); if (!d) { s.miss = true; continue; } this.arena.set(m.matrixWorld.elements, at * 20); this.arena[at * 20 + 16] = 99; j.S.push(d); } }
      j.D = []; for (const q of j.L) { const m = q.o; let d = skins.get(m); if (d === undefined) { const at = this.room(1); d = this.draw(m, m.geometry, m.geometry.low, at, 1); skins.set(m, d); if (d) { this.arena.set(m.matrixWorld.elements, at * 20); this.arena[at * 20 + 16] = 99; if (m.isSkinnedMesh) this.arena[at * 20 + 17] = this.palette(m.skeleton); } } if (d) j.D.push(d); } todo.push(j);
    }
    this.offsets?.clear(); skins.clear();
    if (todo.length) {
      const E = batch ? batch.commands() : D.createCommandEncoder();
      const send = (n, a, len) => { let b = this[n]; if (!b || b.size < a.byteLength) { b?.destroy(); b = this[n] = D.createBuffer({ size: a.byteLength, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST, label: n }); this.bind = null; } if (len) D.queue.writeBuffer(b, 0, a, 0, len); return b; }; send('oneB', this.arena, this.used * 20); send('boneB', this.bones, this.boned * 16); if (todo.some(j => j.dirty)) D.queue.writeBuffer(this.faceB, 0, this.faces); this.bind ||= D.createBindGroup({ layout: this.lay, entries: [{ binding: 0, resource: { buffer: this.faceB, size: 64 } }, { binding: 1, resource: { buffer: this.oneB } }, { binding: 2, resource: { buffer: this.boneB } }] });
      const pass = (view, clear, i, L) => { const P = E.beginRenderPass({ label: 'lamp face', colorAttachments: [], depthStencilAttachment: { view, depthClearValue: 1, depthLoadOp: clear ? 'clear' : 'load', depthStoreOp: 'store' } }); P.setBindGroup(0, this.bind, [i * 256]); this.put(P, L); P.end(); };
      for (const j of todo) { const i = j.s.i * NF + j.f; if (j.dirty) { pass(this.stillV[i], true, i, j.S); cost.still++; } E.copyTextureToTexture({ texture: this.stillT, origin: [0, 0, i] }, { texture: this.liveT, origin: [0, 0, i] }, [this.size, this.size, 1]); if (j.D.length) pass(this.liveV[i], false, i, j.D); cost.faces++; }
      if (!batch) D.queue.submit([E.finish()]);
    }
    for (const s of slots) { const l = s.l; if (l) { s.fresh = false; l.slot = s.i + 1; l.shade = s.k; this.at[s.i].set(s.x, s.y, s.z, s.far); } }
  }
}
