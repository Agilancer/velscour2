// The card chooses which props it draws (WebGPU only; `?off=cull` leaves it out). The copies of every herd of a land (world/build.js) lie on the card once, in `all`. Before each
// picture one small program goes through them, a herd to each worker, by the rules of Sight.sees and Sight.casts (render/sight.js), and lays those that are seen, and after them those
// that only throw a shadow into the picture, one behind the other into `out`: the points read them from there as they read any instance. How many there are it writes into `args`, which
// the draws take their number from (drawIndexedIndirect). So nothing about a herd changes for three from one picture to the next, and its draws are recorded once, in bundles.
// What costs time on the processor was not the choosing but three's work for every draw: bundles alone do not save it, for three goes through whatever has nodes again each time. `Calm`
// is what tells it not to; then everything that changes with the picture must stand in the uniforms all share (`renderGroup`, surface.js), never in those of one thing.
// Nothing is read from storage while points are drawn (many phones allow that nowhere): `out` is an ordinary vertex buffer by then.
import * as T from 'three/webgpu';
import { WORLD } from '../surface.js';
import { UP } from '../lift.js';

/** Metres round a copy that count as the copy: it swings, breathes and shakes beyond its box, and the shadows of a lazy moon are one picture old. */
export const EDGE = .8;
const COPY = 24, OUT = 20, BUNCH = 10;      // numbers for one copy: as it lies there, as it is drawn; herds in one bundle: when another arrives, only its own bundle is recorded again
const CODE = /* wgsl */`struct Eye { P: array<vec4f, 6>, D: vec4f, at: vec4f }      /* D.w: how far; at: x, z, metres of grace, is there an eye at all */
struct Copy { a: vec4f, b: vec4f, c: vec4f, ext: vec4f, up: vec4f, ball: vec4f }      /* up.w: how much further than the rest it is drawn; ball.w below nought: it is gone */
struct Seen { a: vec4f, b: vec4f, c: vec4f, ext: vec4f, up: vec4f }
@group(0) @binding(0) var<uniform> eye: Eye; @group(0) @binding(1) var<storage, read> all: array<Copy>; @group(0) @binding(2) var<storage, read> lots: array<vec4u>; @group(0) @binding(3) var<storage, read_write> outs: array<Seen>; @group(0) @binding(4) var<storage, read_write> args: array<u32>;
fn near(i: u32) -> bool { let b = all[i].ball; if (b.w < 0.) { return false; } let d = vec2f(all[i].a.w, all[i].c.w) - eye.at.xy; let r = eye.D.w + all[i].up.w; return dot(d, d) <= r * r; }
fn sees(b: vec4f, up: f32) -> bool { if (eye.at.w < .5) { return true; } for (var k = 0; k < 6; k++) { if (dot(eye.P[k].xyz, vec3f(b.x, b.y + up, b.z)) + eye.P[k].w < -(b.w + eye.at.z)) { return false; } } return true; }
fn casts(b: vec4f, up: f32) -> bool { let r = b.w + eye.at.z; let k = min(9., max(0., b.y + r) / max(.2, eye.D.y)); let p = vec3f(b.x, b.y + up, b.z); let q = p - eye.D.xyz * k; for (var i = 0; i < 6; i++) { let P = eye.P[i]; if (max(dot(P.xyz, p), dot(P.xyz, q)) + P.w < -r) { return false; } } return true; }
fn put(to: u32, i: u32) { let c = all[i]; outs[to] = Seen(c.a, c.b, c.c, c.ext, vec4f(c.up.xyz, f32(i))); }
@compute @workgroup_size(1) fn main(@builtin(global_invocation_id) g: vec3u) { let L = lots[g.x]; var n = 0u;
  for (var i = L.x; i < L.x + L.y; i++) { if (near(i) && sees(all[i].ball, all[i].up.x)) { put(L.x + n, i); n++; } } args[g.x * 10u + 1u] = n;
  if (L.z == 0u) { for (var i = L.x; i < L.x + L.y; i++) { if (near(i) && !sees(all[i].ball, all[i].up.x) && casts(all[i].ball, all[i].up.x)) { put(L.x + n, i); n++; } } } args[g.x * 10u + 6u] = n; }`;

/** Three looks at whatever has nodes again for every picture. A herd stays as it was recorded: only the uniforms all things share are brought up to date, and each set of them (one for each kind of material) once, by the first herd that uses it. */
const FRESH = new WeakMap(), SETS = new WeakMap(), NONE = 0, SHARED = 1;      // three's RenderObjectRefreshType
class Calm extends T.NodeMaterialObserver {
  constructor(builder) { super(builder); this.hasNode = false; }
  needsRefresh(o, frame) {
    this.renderId = frame.renderId; const r = super.needsRefresh(o, frame); if (r !== NONE) return r; let L = SETS.get(o); if (!L) SETS.set(o, L = o.getBindings().flatMap((g) => g.bindings).filter((q) => q.groupNode?.shared));
    let due = false; for (const q of L) if (FRESH.get(q) !== frame.renderId) { FRESH.set(q, frame.renderId); due = true; } return due ? SHARED : NONE;
  }
}
{ const was = T.NodeMaterial.prototype.setupObserver; T.NodeMaterial.prototype.setupObserver = function (b) { return b.object.isCalm ? new Calm(b) : was.call(this, b); }; }      // on the prototype, for the moon draws with a material of three's own

/** three keeps the bundles of a picture back until everything else is drawn, and then the props stand before the sparks, the beams and the marks on the ground. Ours come first, as all that is solid does; after them the card has forgotten what was set, and three must know it. */
const first = (R) => { if (R.bundlesFirst) return; R.bundlesFirst = true; const was = R._renderBundles; R._renderBundles = function (...q) { was.apply(this, q); const c = this.backend.get(this._currentRenderContext); if (!c.renderBundles.length) return; c.currentPass.executeBundles(c.renderBundles); c.renderBundles = []; c.currentSets = { attributes: {}, bindingGroups: [], pipeline: null, index: null }; }; };

const PIPES = new WeakMap(), B = globalThis.GPUBufferUsage; let said = false;
export class Cull {
  /** n: copies there may be in this land; m: herds. Resolves to nothing (and says why, once) where the card cannot do it. */
  static make(stage, group, n, m) {
    const d = stage.R.backend.device, L = d.limits, most = Math.min(L.maxStorageBufferBindingSize, L.maxBufferSize), why = !d.features.has('indirect-first-instance') ? 'no indirect-first-instance' : L.maxStorageBuffersPerShaderStage < 4 ? 'too few storage buffers' : n * COPY * 4 > most ? 'too many copies' : m > L.maxComputeWorkgroupsPerDimension ? 'too many herds' : '';
    if (why && !said) { said = true; console.info('WebGPU: props are chosen by the processor: ' + why); } return why || !n ? null : new Cull(stage, group, n, m);
  }
  constructor(stage, group, n, m) {
    first(stage.R); this.stage = stage; this.group = group; this.most = n; this.m = m; this.herds = []; this.bunches = []; this.n = 0; this.turn = 0; this.A = new Float32Array(n * COPY); this.I = new Float32Array(32); this.T = new Float32Array(COPY); this.args = new Uint32Array(m * 10); this.lots = new Uint32Array(m * 4);
    this.seen = new T.InstancedInterleavedBuffer(new Float32Array(OUT), OUT); this.draws = new T.IndirectStorageBufferAttribute(new Uint32Array(5), 5); this.lay();
  }
  /** What lies on the card. Once more when that card is gone and there is another (App.mind): all of it is known here too. */
  lay() {
    const { stage, most: n, m } = this, d = this.d = stage.R.backend.device, buf = (label, size, usage) => d.createBuffer({ label, size, usage: usage | B.COPY_DST | B.COPY_SRC }); this.bAll = buf('herds', n * COPY * 4, B.STORAGE); this.bOut = buf('herds seen', n * OUT * 4, B.STORAGE | B.VERTEX); this.bLots = buf('herds lots', m * 16, B.STORAGE); this.bArgs = buf('herds draws', m * 40, B.STORAGE | B.INDIRECT); this.bEye = buf('herds eye', 128, B.UNIFORM);
    let pipe = PIPES.get(d); if (!pipe) PIPES.set(d, pipe = d.createComputePipeline({ label: 'cull', layout: 'auto', compute: { module: d.createShaderModule({ code: CODE }), entryPoint: 'main' } })); this.pipe = pipe;
    this.bind = d.createBindGroup({ layout: pipe.getBindGroupLayout(0), entries: [this.bEye, this.bAll, this.bLots, this.bOut, this.bArgs].map((buffer, binding) => ({ binding, resource: { buffer } })) });
    stage.R.backend.get(this.seen).buffer = this.bOut; stage.R.backend.get(this.draws).buffer = this.bArgs;      // three finds a buffer there already and makes none
    if (this.n) { d.queue.writeBuffer(this.bAll, 0, this.A, 0, this.n * COPY); d.queue.writeBuffer(this.bLots, 0, this.lots); d.queue.writeBuffer(this.bArgs, 0, this.args); } this.was = null; for (const b of this.bunches) b.needsUpdate = true;
  }
  /** A herd comes in: h.list has its matrices and balls. Its geometry gets what each copy brings along, and its draws their numbers. */
  take(h) {
    const k = h.nth = this.herds.push(h) - 1, base = this.n, g = h.geo; this.n += h.list.length; if (this.n > this.most) throw new Error('more props than the land said'); h.list.forEach((p, i) => { p.nth = base + i; this.write(p, this.A, p.nth * COPY); });
    if (h.list.length) this.d.queue.writeBuffer(this.bAll, base * COPY * 4, this.A, base * COPY, h.list.length * COPY); this.lots.set([base, h.list.length, h.deep ? 1 : 0, 0], k * 4); this.d.queue.writeBuffer(this.bLots, k * 16, this.lots, k * 4, 4);
    const at = (size, from) => new T.InterleavedBufferAttribute(this.seen, size, from); g.setAttribute('i0', at(4, 0)); g.setAttribute('i1', at(4, 4)); g.setAttribute('i2', at(4, 8)); g.setAttribute('ext', at(4, 12)); g.setAttribute('up', at(3, 16)); g.setIndirect(this.draws, k * 40);
    this.args.set([h.lod[1], 0, h.lod[0], 0, base, h.low[1], 0, h.low[0], 0, base], k * 10); this.d.queue.writeBuffer(this.bArgs, k * 40, this.args, k * 10, 10);
    const M = h.mesh; M.isCalm = true; M.onBeforeShadow = () => { g.indirectOffset = k * 40 + 20; }; M.onAfterShadow = () => { g.indirectOffset = k * 40; };
  }
  /** Its programs are built: it is drawn from now on. */
  show(h) { let b = this.bunches.at(-1); if (!b || b.children.length >= BUNCH) { b = new T.BundleGroup(); this.bunches.push(b); this.group.add(b); } h.mesh.visible = true; b.add(h.mesh); b.needsUpdate = true; }
  /** Another piece of its index: finer or coarser. */
  level(h) { const o = h.nth * 10; this.args[o] = h.lod[1]; this.args[o + 2] = h.lod[0]; this.d.queue.writeBuffer(this.bArgs, o * 4, this.args, o, 1); this.d.queue.writeBuffer(this.bArgs, o * 4 + 8, this.args, o + 2, 1); }
  write(p, A, o) { const m = p.mat, b = p.ball; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) A[o + r * 4 + c] = m[c * 4 + r]; A[o + 12] = (p.cut ?? 99) / (p.sy || 1); A[o + 13] = p.seed ??= Math.random(); A[o + 14] = p.tint ?? 1; A[o + 15] = p.hit || 0; A[o + 16] = p.up; A[o + 17] = p.lean ? p.lean[0] : 0; A[o + 18] = p.lean ? p.lean[1] : 0; A[o + 19] = p.far || 0; A[o + 20] = b[0] + m[12] - (p.x0 ??= m[12]); A[o + 21] = b[1]; A[o + 22] = b[2]; A[o + 23] = p.gone ? -1 : b[3]; }      // x0: a car that is left behind takes what stands on it along (live/train.js), and its ball with it
  /** One copy may have changed (struck, cut open, gone, moved): it is sent if it has. */
  put(p) { const { T: t, A } = this, o = p.nth * COPY; this.write(p, t, 0); for (let i = 0; i < COPY; i++) if (t[i] !== A[o + i]) { A.set(t, o); this.d.queue.writeBuffer(this.bAll, o * 4, A, o, COPY); return; } }
  sync(h) { for (const p of h.list) this.put(p); }
  all() { for (const h of this.herds) this.sync(h); }
  /** Before every picture. R: how far things are drawn round x, z. */
  look(x, z, R) {
    if (!this.herds.length) return; const { I, d } = this, S = this.stage.sight, s = this.stage.S; this.sync(this.herds[this.turn = (this.turn + 1) % this.herds.length]);      // one herd a picture is looked through, for whoever changed something and told nobody
    I.set(S.P); I[24] = S.D.x; I[25] = S.D.y; I[26] = S.D.z; I[27] = R; I[28] = x; I[29] = z; I[30] = EDGE; I[31] = S.on ? 1 : 0; d.queue.writeBuffer(this.bEye, 0, I);
    const e = d.createCommandEncoder(), p = e.beginComputePass(); p.setPipeline(this.pipe); p.setBindGroup(0, this.bind); p.dispatchWorkgroups(this.herds.length); p.end(); d.queue.submit([e.finish()]);
    const now = [s.environment, s.environmentIntensity, WORLD.tGore.value, WORLD.tNoise.value, WORLD.tGrid.value, WORLD.tLights.value, UP.tUp.value]; if (!this.was || now.some((v, i) => v !== this.was[i])) { this.was = now; for (const b of this.bunches) b.needsUpdate = true; }      // a bundle remembers the pictures it was recorded with
  }
  dispose() { for (const b of this.bunches) b.removeFromParent(); for (const b of [this.bAll, this.bOut, this.bLots, this.bArgs, this.bEye]) b.destroy(); }
}
