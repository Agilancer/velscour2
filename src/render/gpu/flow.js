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
import { wgslFn, storageTexture, instancedArray, uniform, texture, globalId } from 'three/tsl';
import { LIB, upOf, node, tex, BLANK } from './lib.js';
import { WORLD } from '../surface.js';
import { UP } from '../lift.js';

const SPAN = 64, REST = 22, STEP = 1 / 60;
const AT = wgslFn('fn cellAt(x: i32, y: i32, n: i32) -> i32 { return ((y + n) & (n - 1)) * n + ((x + n) & (n - 1)); }');                         // the map is a globe, its side a power of two
const HOME = wgslFn(`fn homeOf(x: i32, y: i32, n: i32, mid: vec2f) -> vec2f { let p = (vec2f(f32(x), f32(n - 1 - y)) + .5) / f32(n) * ${SPAN}.; return mid + fract((p - mid) / ${SPAN}. + .5) * ${SPAN}. - ${SPAN / 2}.; }`);      // where in the world

/** The floor's own relief at a point: which of its three grounds lies there is reckoned as in build.js, groundMaterial. */
const BED = wgslFn(`fn bed(id: vec3u, S: ptr<storage, array<vec2u>, read_write>, H: ptr<storage, array<f32>, read_write>, J: ptr<storage, array<atomic<u32>>, read_write>, out: texture_storage_2d<rgba8unorm, write>, n: i32, tile: vec2i, mid: vec2f,
  tA: texture_2d<f32>, tA_s: sampler, tB: texture_2d<f32>, tB_s: sampler, tI: texture_2d<f32>, tI_s: sampler, tArea: texture_2d<f32>, tArea_s: sampler, tNoise: texture_2d<f32>, tNoise_s: sampler, tUp: texture_2d<f32>, tUp_s: sampler, uArea: vec4f, uS: vec4f, uUp: vec4f) -> void {
  let side = n / 4; if (i32(id.x) >= side || i32(id.y) >= side) { return; } let x = tile.x * side + i32(id.x); let y = n - (tile.y + 1) * side + i32(id.y); let i = cellAt(x, y, n); let p = homeOf(x, y, n, mid);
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
  s.y = clamp((s.y * was + came * max(s.y, .8 * ss(0., .02, came)) + add) / max(was + came + add, 1e-4), 0., 1.) * exp(-dt / 38.); s.x = now;
  let grain = textureLoad(tNoise, vec2i(p.x * 5, p.y * 5) & vec2i(255), 0).g * .6 + textureLoad(tNoise, vec2i(p.x * 2 + 77, p.y * 2 + 31) & vec2i(255), 0).r * .4;      // what stands is there by itself; where it only ran through stays a film with bare stone in it
  coat = max(coat, cover(min(now, .24)) * mix(.42, 1.08, ss(.36, .66, grain))); S[i] = vec2u(pack2x16float(s), pack2x16float(vec2f(coat, 0.)));
  var sum = 4. * now; for (var y = -1; y < 2; y++) { for (var x = -1; x < 2; x++) { if (x != 0 || y != 0) { sum += unpack2x16float(S[cellAt(p.x + x, p.y + y, n)].x).x * f32(3 - abs(x) - abs(y)); } } }      // the skin of a liquid is smooth whatever lies under it
  let deep = sum / 16.; textureStore(out, vec2i(p.x & (n - 1), p.y & (n - 1)), vec4f(max(coat, cover(deep)), s.y, min(1., deep * .25), 1.)); }`, [...LIB, AT, COVER]);

/** Every few seconds all of the map dries a little, also where nobody looks. */
const DRY = wgslFn(`fn dry(id: vec3u, S: ptr<storage, array<vec2u>, read_write>, out: texture_storage_2d<rgba8unorm, write>, n: i32, k: f32) -> void { let i = i32(id.y) * n + i32(id.x); if (S[i].x == 0u && S[i].y == 0u) { return; } var s = unpack2x16float(S[i].x); let coat = unpack2x16float(S[i].y).x; s.y *= k; S[i].x = pack2x16float(s); textureStore(out, id.xy, vec4f(max(coat, cover(s.x)), s.y, min(1., s.x * .25), 1.)); }`, [COVER]);

export class Flow {
  constructor(R, rt) {
    const n = this.n = rt.width, w = this.w = n * 28 / SPAN; this.R = R; this.awake = 0; this.late = 0; this.old = 0; const t = this.tex = new T.StorageTexture(n, n); t.generateMipmaps = false; t.mipmapsAutoUpdate = false; t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = t.magFilter = T.LinearFilter; t.isRenderTargetTexture = false;
    const S = instancedArray(n * n, 'uvec2'), H = instancedArray(n * n, 'float'), F = instancedArray(w * w, 'vec4'), J = this.J = instancedArray(n * n, 'uint').toAtomic(), out = storageTexture(t).toWriteOnly(), id = globalId, N = uniform(n, 'int'), W = uniform(w, 'int');
    this.o = uniform(new T.Vector2(), 'ivec2'); this.dt = uniform(STEP); this.fresh = uniform(0); this.tile = uniform(new T.Vector2(), 'ivec2'); this.mid = uniform(new T.Vector2()); this.k = uniform(1); this.bed = { tA: { value: BLANK }, tB: { value: BLANK }, tI: { value: BLANK }, uS: { value: new T.Vector4(1, 1, 1, 0) } };
    const B = this.bed; this.enter = BED({ id, S, H, J, out, n: N, tile: this.tile, mid: this.mid, ...tex('tA', B.tA), ...tex('tB', B.tB), ...tex('tI', B.tI), ...tex('tArea', WORLD.tArea), ...tex('tNoise', WORLD.tNoise), ...tex('tUp', UP.tUp), uArea: node(WORLD.uArea), uS: node(B.uS), uUp: node(UP.uUp) }).computeKernel([8, 8]);
    this.push = PUSH({ id, S, H, F, n: N, w: W, o: this.o }).computeKernel([8, 8]); this.move = MOVE({ id, S, F, J, spilt: texture(rt.texture), tNoise: node(WORLD.tNoise), out, n: N, w: W, o: this.o, dt: this.dt, fresh: this.fresh }).computeKernel([8, 8]); this.dry = DRY({ id, S, out, n: N, k: this.k }).computeKernel([8, 8]);
  }
  /** The floor of a land: its pictures and how large they lie (build.js); nothing: smooth ground. The map is begun afresh with the next step. */
  wear(maps, scale) { const B = this.bed; B.tA.value = maps?.[0] || BLANK; B.tB.value = maps?.[2] || BLANK; B.tI.value = maps?.[4] || BLANK; B.uS.value.set(...(scale || [1, 1, 1]), maps ? 1 : 0); }
  /** A sixteenth of the map now shows another piece of the world. a, b: which; tx, tz: the middle of what is held, in tiles. */
  begin(a, b, tx, tz) { this.tile.value.set(a, b); this.mid.value.set(tx * 16, tz * 16); const g = this.n / 32; this.R.compute(this.enter, [g, g, 1]); }
  /** spilt: gore.js has drawn new blood into its picture. */
  update(dt, cx, cz, spilt) {
    const { R, n, w } = this, g = Math.ceil(w / 8); if (spilt) this.awake = REST; this.old += dt; if (this.old > 2.5) { if (!(this.awake > 0)) { this.k.value = Math.exp(-this.old / 38); R.compute(this.dry, [n / 8, n / 8, 1]); } this.old = 0; }
    if (!(this.awake > 0)) return; this.awake -= dt; this.late = Math.min(this.late + dt, STEP * 3); this.o.value.set(Math.round(cx / SPAN * n - w / 2), Math.round(n - cz / SPAN * n - w / 2)); this.o.value.x = ((this.o.value.x % n) + n) % n; this.o.value.y = ((this.o.value.y % n) + n) % n; this.fresh.value = spilt ? 1 : 0;
    const times = Math.max(spilt ? 1 : 0, Math.floor(this.late / STEP)); for (let i = 0; i < times; i++) { R.compute([this.push, this.move], [g, g, 1]); this.fresh.value = 0; } this.late = Math.max(0, this.late - times * STEP);
  }
  /** Drops are about to fall on it: it has to be awake to take them. */
  stir() { this.awake = REST; }
}
