// Blood that runs. gore.js says where it is spilt; here it is a liquid with a depth, moved by the card many times a second (only WebGPU can: GPU.has('flow')).
// It goes down slopes and stairs (render/lift.js), into the joints of whatever floor the land has (the same pictures the floor is painted from), fills what is hollow,
// runs over, and gets slower as it dries until it stands. Where it has been a coat of it stays. surface.js reads the outcome as it reads the stamped map: red how
// much, green how fresh, and beside that blue, how deep.
//   S   for each point of the map: liquid (1 = a full pool of the stamped kind), how fresh | the coat it left, -
//   H   how high the floor lies there, in the same measure: made once when a piece of the map is entered
//   F   what goes from each point of the window round the hero to its four neighbours in this step
//   J   what drops have fallen on it since the last step (swarm.js), in 4096ths
// The rows of all of them are counted as in a rendered picture, from the top.
import * as T from 'three/webgpu';
import { wgslFn, storageTexture, instancedArray, uniform, uniformArray, texture, globalId } from 'three/tsl';
import { LIB, upOf, node, tex, BLANK } from './lib.js';
import { WORLD } from '../surface.js';
import { UP } from '../lift.js';
import { webkit } from '../gpu.js';

const SPAN = 64, REST = 22, STEP = 1 / 60;
const AT = wgslFn('fn cellAt(x: i32, y: i32, n: i32) -> i32 { return ((y + n) & (n - 1)) * n + ((x + n) & (n - 1)); }');                         // the map is a globe, its side a power of two
const HOME = wgslFn(`fn homeOf(x: i32, y: i32, n: i32, mid: vec2f) -> vec2f { let p = (vec2f(f32(x), f32(n - 1 - y)) + .5) / f32(n) * ${SPAN}.; return mid + fract((p - mid) / ${SPAN}. + .5) * ${SPAN}. - ${SPAN / 2}.; }`);      // where in the world

/** The floor's own relief at a point: which of its three grounds lies there is reckoned as in build.js, groundMaterial. */
const BED = wgslFn(`fn bed(id: vec3u, S: ptr<storage, array<vec2u>, read_write>, H: ptr<storage, array<f32>, read_write>, J: ptr<storage, array<atomic<u32>>, read_write>, out: texture_storage_2d<rgba8unorm, write>, n: i32, tiles: array<vec4f, 16>,
  tA: texture_2d<f32>, tA_s: sampler, tB: texture_2d<f32>, tB_s: sampler, tI: texture_2d<f32>, tI_s: sampler, tArea: texture_2d<f32>, tArea_s: sampler, tNoise: texture_2d<f32>, tNoise_s: sampler, tUp: texture_2d<f32>, tUp_s: sampler, uArea: vec4f, uS: vec4f, uUp: vec4f) -> void {
  let tile = vec2i(tiles[id.z].xy); let mid = tiles[id.z].zw; let side = n / 4; if (i32(id.x) >= side || i32(id.y) >= side) { return; } let x = tile.x * side + i32(id.x); let y = n - (tile.y + 1) * side + i32(id.y); let i = cellAt(x, y, n); let p = homeOf(x, y, n, mid);
  var h = textureSampleLevel(tNoise, tNoise_s, p * .11, 0.).r * .9 + textureSampleLevel(tNoise, tNoise_s, p * .47, 0.).r * .35;                  // no floor is flat
  if (uS.w > 0.) { let ar = textureSampleLevel(tArea, tArea_s, p * uArea.xy, 0.); let lod = log2(f32(textureDimensions(tA).x) / uS.x / (f32(n) / 64.)) + 1.;      // as coarse as the map itself, or every grain of the stone stands out of the blood
    let a = textureSampleLevel(tA, tA_s, p / uS.x, lod).a; let b = textureSampleLevel(tB, tB_s, p / uS.y, lod).a; let c = textureSampleLevel(tI, tI_s, p / uS.z, lod).a;
    let kc = ss(.35, .65, ar.b * 1.2 - .1 + (c - a) * .35); let kb = ss(.42, .62, ar.g * 1.25 - .12 + (b - mix(a, c, kc)) * .45); h += mix(mix(a, c, kc), b, kb) * 1.5; }
  h += upOf(tUp, tUp_s, uUp, p).x * 80.; H[i] = h; S[i] = vec2u(0u); atomicStore(&J[i], 0u); textureStore(out, vec2i(x, y), vec4f(0.)); }`, [...LIB, upOf, AT, HOME]);

/** How red a depth of it looks: a thin film is there already, a deep pool hides everything. */
const COVER = wgslFn('fn cover(d: f32) -> f32 { return 1. - exp(-d * 3.1); }');

/** How much goes where. Thin blood clings to the stone; what stands higher than its neighbour pushes; the older it is the less it moves. */
const PUSH = wgslFn(`fn push(id: vec3u, S: ptr<storage, array<vec2u>, read_write>, H: ptr<storage, array<f32>, read_write>, F: ptr<storage, array<vec4f>, read_write>, n: i32, w: i32, o: vec2i) -> void {
  let l = vec2i(id.xy); if (l.x >= w || l.y >= w) { return; } let k = l.y * w + l.x; let p = o + l; let i = cellAt(p.x, p.y, n); let s = unpack2x16float(S[i].x); F[k] = vec4f(0.); if (s.x < .02) { return; }
  let q = array<i32, 4>(cellAt(p.x + 1, p.y, n), cellAt(p.x - 1, p.y, n), cellAt(p.x, p.y + 1, n), cellAt(p.x, p.y - 1, n)); let top = H[i] + s.x; var d = vec4f(0.);
  for (var j = 0; j < 4; j++) { d[j] = max(0., top - H[q[j]] - unpack2x16float(S[q[j]].x).x); }
  if (l.x == w - 1) { d.x = 0.; } if (l.x == 0) { d.y = 0.; } if (l.y == w - 1) { d.z = 0.; } if (l.y == 0) { d.w = 0.; }
  let steep = max(max(d.x, d.y), max(d.z, d.w)); let free = max(0., s.x - mix(.17, .05, ss(.4, 2.4, steep))); let runny = ss(.12, .75, s.y); let sum = d.x + d.y + d.z + d.w; if (free <= 0. || sum <= 0.) { return; }
  F[k] = d / sum * min(free * .55, sum * .11) * runny; }`, [...LIB, AT]);

/** What came, what went, what fell on it; what it leaves behind; and the picture everybody reads. */
const MOVE = wgslFn(`fn move_(id: vec3u, S: ptr<storage, array<vec2u>, read_write>, F: ptr<storage, array<vec4f>, read_write>, J: ptr<storage, array<atomic<u32>>, read_write>, spilt: texture_2d<f32>, tNoise: texture_2d<f32>, out: texture_storage_2d<rgba8unorm, write>, n: i32, w: i32, o: vec2i, dt: f32, fresh: f32) -> void {
  let l = vec2i(id.xy); if (l.x >= w || l.y >= w) { return; } let k = l.y * w + l.x; let p = o + l; let i = cellAt(p.x, p.y, n); var s = unpack2x16float(S[i].x); var coat = unpack2x16float(S[i].y).x;
  let went = dot(F[k], vec4f(1.)); var came = 0.; if (l.x > 0) { came += F[k - 1].x; } if (l.x < w - 1) { came += F[k + 1].y; } if (l.y > 0) { came += F[k - w].z; } if (l.y < w - 1) { came += F[k + w].w; }
  var add = f32(atomicExchange(&J[i], 0u)) / 4096.; if (fresh > 0.) { add += textureLoad(spilt, vec2i(p.x & (n - 1), p.y & (n - 1)), 0).r * 1.4; }
  let was = max(0., s.x - went); let now = min(4., was + came + add); if (now + coat < .004) { if (S[i].x != 0u) { S[i] = vec2u(0u); textureStore(out, vec2i(p.x & (n - 1), p.y & (n - 1)), vec4f(0.)); } return; }
  s.y = clamp((s.y * was + came * max(s.y, .8 * ss(0., .02, came)) + add) / max(was + came + add, 1e-4), 0., 1.) * exp(-dt * mix(.075, .018, ss(.05, .6, now)));      // thin blood dries first: a pool from its rim inward
  s.x = now;
  let grain = textureLoad(tNoise, vec2i(p.x * 5, p.y * 5) & vec2i(255), 0).g * .6 + textureLoad(tNoise, vec2i(p.x * 2 + 77, p.y * 2 + 31) & vec2i(255), 0).r * .4;      // what stands is there by itself; where it only ran through stays a film with bare stone in it
  coat = max(coat, cover(min(now, .24)) * mix(.42, 1.08, ss(.36, .66, grain))); S[i] = vec2u(pack2x16float(s), pack2x16float(vec2f(coat, 0.)));
  var sum = 4. * now; for (var y = -1; y < 2; y++) { for (var x = -1; x < 2; x++) { if (x != 0 || y != 0) { sum += unpack2x16float(S[cellAt(p.x + x, p.y + y, n)].x).x * f32(3 - abs(x) - abs(y)); } } }      // the skin of a liquid is smooth whatever lies under it
  let deep = sum / 16.; textureStore(out, vec2i(p.x & (n - 1), p.y & (n - 1)), vec4f(max(coat, cover(deep)), s.y, min(1., deep * .25), 1.)); }`, [...LIB, AT, COVER]);

/** Every few seconds all of the map dries a little, also where nobody looks. */
const DRY = wgslFn(`fn dry(id: vec3u, S: ptr<storage, array<vec2u>, read_write>, out: texture_storage_2d<rgba8unorm, write>, n: i32, k: f32) -> void { let i = i32(id.y) * n + i32(id.x); if (S[i].x == 0u && S[i].y == 0u) { return; } var s = unpack2x16float(S[i].x); let coat = unpack2x16float(S[i].y).x; s.y *= k; S[i].x = pack2x16float(s); textureStore(out, id.xy, vec4f(max(coat, cover(s.x)), s.y, min(1., s.x * .25), 1.)); }`, [COVER]);

/** Whoever wades through it carries it on. Each foot has a place of its own (W) for what sticks to its sole: it takes some where it treads and leaves some of what it has, less with every step.
    Q: x, z, yaw, which foot | half its length, half its width, what it brings, how much a wet one leaves. A body that is dragged is a very broad foot that treads all the time. */
const SOLE = wgslFn(`fn sole(id: vec3u, S: ptr<storage, array<vec2u>, read_write>, W: ptr<storage, array<f32>, read_write>, Q: ptr<storage, array<vec4f>, read_write>, n: i32, many: u32) -> void { if (id.x >= many) { return; } let t = Q[id.x * 2u]; let m = Q[id.x * 2u + 1u]; let c = cos(t.z); let s = sin(t.z); var wet = 0.;
  for (var i = 0; i < 25; i++) { let q = vec2f(f32(i % 5) - 2., f32(i / 5) - 2.) * .45 * m.yx; let p = t.xy + vec2f(q.x * c + q.y * s, q.y * c - q.x * s); let v = unpack2x16float(S[cellAt(i32(floor(fract(p.x / ${SPAN}.) * f32(n))), i32(floor((1. - fract(p.y / ${SPAN}.)) * f32(n))), n)].x); wet += v.x * ss(.15, .5, v.y); }
  let k = u32(t.w); let had = W[k]; W[k] = max(had * .87, min(1., wet / 25. * 3.2)); Q[id.x * 2u + 1u].z = had; }`, [...LIB, AT]);
const TREAD = wgslFn(`fn tread(id: vec3u, S: ptr<storage, array<vec2u>, read_write>, J: ptr<storage, array<atomic<u32>>, read_write>, Q: ptr<storage, array<vec4f>, read_write>, n: i32, many: u32) -> void { if (id.z >= many) { return; } let t = Q[id.z * 2u]; let m = Q[id.z * 2u + 1u]; let side = ${SPAN}. / f32(n); let far = i32(ceil(length(m.xy) / side)); let l = vec2i(id.xy) - far; if (l.x > far || l.y > far) { return; }
  let at = vec2i(floor(vec2f(fract(t.x / ${SPAN}.), 1. - fract(t.y / ${SPAN}.)) * f32(n))) + l; let i = cellAt(at.x, at.y, n); let d = vec2f(f32(l.x), -f32(l.y)) * side; let c = cos(t.z); let s = sin(t.z); let q = vec2f(d.x * c - d.y * s, d.y * c + d.x * s) / m.yx;
  var r = length(q); if (m.y < .16) { r = min(length((q - vec2f(0., .34)) / vec2f(1., .62)), length((q + vec2f(0., .62)) / vec2f(.74, .36))); } if (r > 1.) { return; }                // ball and heel of a boot; a body is one oval
  var v = unpack2x16float(S[i].x); if (v.x > .22) { v.x *= mix(.45, .9, r); S[i].x = pack2x16float(v); } else if (m.z > .03) { atomicAdd(&J[i], u32(m.z * m.w * ss(1., .7, r) * 4096.)); } }`, [...LIB, AT]);

export class Flow {
  constructor(R, rt) {
    const n = this.n = rt.width, w = this.w = n * 28 / SPAN; this.R = R; this.one = webkit() || !!globalThis.matchMedia?.('(pointer: coarse)').matches;      /* see update */ this.awake = 0; this.late = 0; this.old = 0; const t = this.tex = new T.StorageTexture(n, n); t.generateMipmaps = false; t.mipmapsAutoUpdate = false; t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = t.magFilter = T.LinearFilter; t.isRenderTargetTexture = false;
    const S = instancedArray(n * n, 'uvec2'), H = instancedArray(n * n, 'float'), F = instancedArray(w * w, 'vec4'), J = this.J = instancedArray(n * n, 'uint').toAtomic(), out = storageTexture(t).toWriteOnly(), id = globalId, N = uniform(n, 'int'), W = uniform(w, 'int');
    this.o = uniform(new T.Vector2(), 'ivec2'); this.dt = uniform(STEP); this.fresh = uniform(0); this.tiles = Array.from({ length: 16 }, () => new T.Vector4()); this.pending = 0; this.k = uniform(1); this.bed = { tA: { value: BLANK }, tB: { value: BLANK }, tI: { value: BLANK }, uS: { value: new T.Vector4(1, 1, 1, 0) } };
    const B = this.bed; this.enter = BED({ id, S, H, J, out, n: N, tiles: uniformArray(this.tiles), ...tex('tA', B.tA), ...tex('tB', B.tB), ...tex('tI', B.tI), ...tex('tArea', WORLD.tArea), ...tex('tNoise', WORLD.tNoise), ...tex('tUp', UP.tUp), uArea: node(WORLD.uArea), uS: node(B.uS), uUp: node(UP.uUp) }).computeKernel([8, 8]);
    this.push = PUSH({ id, S, H, F, n: N, w: W, o: this.o }).computeKernel([8, 8]); this.move = MOVE({ id, S, F, J, spilt: texture(rt.texture), tNoise: node(WORLD.tNoise), out, n: N, w: W, o: this.o, dt: this.dt, fresh: this.fresh }).computeKernel([8, 8]); this.dry = DRY({ id, S, out, n: N, k: this.k }).computeKernel([8, 8]);
    this.treads = this.reach = 0; const Q = this.Q = instancedArray(96, 'vec4'), soles = instancedArray(512, 'float'), many = this.many = uniform(0, 'uint'); this.sole = SOLE({ id, S, W: soles, Q, n: N, many }).computeKernel([8]); this.tread = TREAD({ id, S, J, Q, n: N, many }).computeKernel([8, 8, 1]); this.kernels = [this.enter, this.push, this.move, this.dry, this.sole, this.tread];
  }
  /** The floor of a land: its pictures and how large they lie (build.js); nothing: smooth ground. The map is begun afresh with the next step. */
  wear(maps, scale) { const B = this.bed; B.tA.value = maps?.[0] || BLANK; B.tB.value = maps?.[2] || BLANK; B.tI.value = maps?.[4] || BLANK; B.uS.value.set(...(scale || [1, 1, 1]), maps ? 1 : 0); }
  /** A sixteenth of the map now shows another piece of the world. a, b: which; tx, tz: the middle of what is held, in tiles. */
  begin(a, b, tx, tz) { this.tiles[this.pending++].set(a, b, tx * 16, tz * 16); }
  /** spilt: gore.js has drawn new blood into its picture. */
  update(dt, cx, cz, spilt) {
    const { R, n, w } = this, g = Math.ceil(w / 8);
    // The 4 by 4 window visits each tile at most once. Use a Z slice per changed tile, even when the liquid sleeps.
    // one: every R.compute is a command buffer of its own, and WebKit joins none of them (webkit.org/b/311598: one a picture is what it asks for). There all of a step goes out together, and a late picture
    // is given one step of the liquid, never three: three more submissions for a picture that is late already make the next one later. Elsewhere each goes as it did.
    const one = this.one, run = [], go = (nodes, size) => { if (!one) return size ? R.compute(nodes.length > 1 ? nodes : nodes[0], size) : R.compute(nodes); for (const c of nodes) { if (size) c.dispatchSize = size; run.push(c); } }, out = () => { if (run.length) R.compute(run); };
    if (this.pending) { go([this.enter], [n / 32, n / 32, this.pending]); this.pending = 0; }
    if (spilt) this.awake = REST; this.old += dt; if (this.old > 2.5) { if (!(this.awake > 0)) { this.k.value = Math.exp(-this.old / 38); go([this.dry], [n / 8, n / 8, 1]); } this.old = 0; }
    if (!(this.awake > 0)) return out(); this.awake -= Math.min(dt, STEP * 6); this.late = Math.min(this.late + dt, STEP * 3); this.o.value.set(Math.round(cx / SPAN * n - w / 2), Math.round(n - cz / SPAN * n - w / 2)); this.o.value.x = ((this.o.value.x % n) + n) % n; this.o.value.y = ((this.o.value.y % n) + n) % n; this.fresh.value = spilt ? 1 : 0;
    if (this.treads) { this.many.value = this.treads; this.Q.value.addUpdateRange(0, this.treads * 8); this.Q.value.needsUpdate = true; const r = Math.ceil((2 * Math.ceil(this.reach / SPAN * n) + 1) / 8); this.sole.dispatchSize = [Math.ceil(this.treads / 8), 1, 1]; this.tread.dispatchSize = [r, r, this.treads]; go([this.sole, this.tread]); this.treads = this.reach = 0; }
    const due = Math.max(spilt ? 1 : 0, Math.floor(this.late / STEP)), times = one ? Math.min(1, due) : due; for (let i = 0; i < times; i++) { go([this.push, this.move], [g, g, 1]); if (!one) this.fresh.value = 0; } this.late = one ? (times ? Math.min(this.late - STEP, STEP) : this.late) : Math.max(0, this.late - times * STEP); if (one) this.late = Math.max(0, this.late); out();
  }
  /** A foot comes down: where, which way it points, whose (a number of its own below 512), half its length and width in metres, how much it leaves when it is wet. */
  foot(x, z, yaw, who, l = .19, w = .082, leaves = 1) { if (!(this.awake > 0) || this.treads >= 48) return; this.Q.value.array.set([x, z, yaw, who, l, w, 0, leaves], this.treads++ * 8); this.reach = Math.max(this.reach, Math.hypot(l, w)); }
  /** Drops are about to fall on it: it has to be awake to take them. */
  stir() { this.awake = REST; }
}
