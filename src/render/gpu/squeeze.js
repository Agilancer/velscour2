// Pictures of models lie on the card in a quarter of the room (WebGPU, name `squeeze`). In the files they stay WebP, which is smaller than anything a card can read; here, while a model loads, the card itself
// makes the smaller sizes of each picture (in light, not in numbers, where it is a colour) and packs all of them, four by four pixels into sixteen bytes:
//   BC7, its mode 6     desktops: one line through the colours of a block, sixteen places on it
//   ASTC 4x4            phones: one line, eight places; no alpha, so what is cut out by its alpha is left as it is
// Creases (normal maps) only need two numbers, and those have nothing to do with each other: BC5 gives each its own line of eight steps; ASTC keeps them in light and alpha, and each block takes what fits it better: one line of eight steps, or two of four.
// The third is worked out while drawing. Neither format there: null, and glb.js goes on as ever. The WebP is kept (it is small) and not the unpacked picture: a card that was lost gets everything anew from it (`again`, App.mind).
// Whoever draws with a renderer of their own (the title, the photos of things) must ask loadGLB for `plain` pictures: these belong to one card.
import * as T from 'three/webgpu';
import { GPU } from '../gpu.js';
import { UploadWindow } from './uploads.js';

const SHRINK = `@group(0) @binding(0) var src: texture_2d<f32>; @group(0) @binding(1) var dst: texture_storage_2d<rgba8unorm, write>; @group(0) @binding(2) var<uniform> U: vec4u;
fn lin(c: vec3f) -> vec3f { return select(c / 12.92, pow((c + .055) / 1.055, vec3f(2.4)), c > vec3f(.04045)); } fn enc(c: vec3f) -> vec3f { return select(c * 12.92, 1.055 * pow(max(c, vec3f(1e-9)), vec3f(1. / 2.4)) - .055, c > vec3f(.0031308)); }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) { let s = textureDimensions(dst); if (any(id.xy >= s)) { return; } let m = textureDimensions(src) - 1u; var c = vec4f(0.);
  for (var i = 0u; i < 4u; i++) { var q = textureLoad(src, min(id.xy * 2u + vec2u(i & 1u, i >> 1u), m), 0); if (U.z == 1u) { q = vec4f(lin(q.rgb), q.a); } c += q * .25; } if (U.z == 1u) { c = vec4f(enc(c.rgb), c.a); } textureStore(dst, id.xy, c); }`;

/** What both have in common: the sixteen pixels of a block, the line that runs best through them, and its two ends moved once more to where they lie best. ends(a, b): the ends as this format can write them; pick(p): the places on the line. */
const PACK = (n, own, take = '') => `@group(0) @binding(0) var src: texture_2d<f32>; @group(0) @binding(1) var<storage, read_write> O: array<vec4u>; @group(0) @binding(2) var<uniform> U: vec4u;      // U: where it begins, blocks to a row
var<private> P: array<vec4f, 16>; var<private> K: array<u32, 16>; var<private> A: vec4f; var<private> B: vec4f; var<private> R: vec4u; const N = ${n}u;
fn put(at: u32, v: u32) { R[at >> 5u] |= v << (at & 31u); }
${own}
fn place() -> f32 { var L: array<vec4f, ${n}>; for (var j = 0u; j < N; j++) { L[j] = mix(A, B, W[j] / 64.); } let d = B - A; let q = max(dot(d, d), 1e-6); var all = 0.;
  for (var i = 0u; i < 16u; i++) { let g = i32(clamp(dot(P[i] - A, d) / q, 0., 1.) * f32(N - 1u) + .5); var best = 1e9; for (var j = max(0, g - 1); j <= min(i32(N) - 1, g + 1); j++) { let e = P[i] - L[j]; let s = dot(e, e); if (s < best) { best = s; K[i] = u32(j); } } all += best; } return all; }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) { let s = textureDimensions(src); let n = (s + 3u) / 4u; if (any(id.xy >= n)) { return; }
  var mean = vec4f(0.); for (var i = 0u; i < 16u; i++) { P[i] = textureLoad(src, min(id.xy * 4u + vec2u(i & 3u, i >> 2u), s - 1u), 0) * 255.; ${take || (n === 8 ? 'P[i].a = 255.;' : '')} mean += P[i] / 16.; }
  var C = mat4x4f(); for (var i = 0u; i < 16u; i++) { let d = P[i] - mean; C += mat4x4f(d * d.x, d * d.y, d * d.z, d * d.w); } var v = vec4f(1., 1.1, .9, .5); { var m = 0.; for (var j = 0; j < 4; j++) { if (C[j][j] > m) { m = C[j][j]; v = C[j]; } } } for (var k = 0; k < 6; k++) { let w = C * v; let l = length(w); if (l < 1e-5) { break; } v = w / l; } v /= max(length(v), 1e-6);
  var lo = 1e9; var hi = -1e9; for (var i = 0u; i < 16u; i++) { let t = dot(P[i] - mean, v); lo = min(lo, t); hi = max(hi, t); } if (lo > hi - 1e-3) { lo = 0.; hi = 0.; }
  ends(mean + v * lo, mean + v * hi); var err = place(); var a0 = A; var b0 = B; var k0 = K;
  for (var turn = 0; turn < 3; turn++) { var aa = 0.; var ab = 0.; var bb = 0.; var x = vec4f(0.); var y = vec4f(0.); for (var i = 0u; i < 16u; i++) { let t = W[K[i]] / 64.; let u = 1. - t; aa += u * u; ab += u * t; bb += t * t; x += P[i] * u; y += P[i] * t; }
    let det = aa * bb - ab * ab; if (det < 1e-4) { break; } ends((x * bb - y * ab) / det, (y * aa - x * ab) / det); let e = place(); if (e >= err) { break; } err = e; a0 = A; b0 = B; k0 = K; }
  A = a0; B = b0; K = k0; write(err); O[U.x + id.y * U.y + id.x] = R; }`;

const BC7 = PACK(16, `var<private> W: array<f32, 16> = array<f32, 16>(0., 4., 9., 13., 17., 21., 26., 30., 34., 38., 43., 47., 51., 55., 60., 64.);
fn end(c: vec4f) -> vec4f { let e = clamp(c, vec4f(0.), vec4f(255.)); let p0 = clamp(round(e / 2.), vec4f(0.), vec4f(127.)) * 2.; let p1 = clamp(round((e - 1.) / 2.), vec4f(0.), vec4f(127.)) * 2. + 1.; let d0 = p0 - e; let d1 = p1 - e; return select(p0, p1, dot(d1, d1) <= dot(d0, d0)); }      // seven bits a colour, and one more that all four share
fn ends(a: vec4f, b: vec4f) { A = end(a); B = end(b); }
fn write(err: f32) { if (K[0] > 7u) { let t = A; A = B; B = t; for (var i = 0u; i < 16u; i++) { K[i] = 15u - K[i]; } } let a = vec4u(A + .5); let b = vec4u(B + .5); R = vec4u(64u, 0u, 0u, 0u); var at = 7u;
  for (var j = 0u; j < 4u; j++) { for (var q = 0u; q < 2u; q++) { let v = select(a[j], b[j], q == 1u) >> 1u; put(at, v); if ((at & 31u) > 25u) { R[(at >> 5u) + 1u] |= v >> (32u - (at & 31u)); } at += 7u; } }
  put(63u, a.x & 1u); put(64u, b.x & 1u); put(65u, K[0]); for (var i = 1u; i < 16u; i++) { put(64u + i * 4u, K[i]); } }`);

const ASTC = PACK(8, `var<private> W: array<f32, 8> = array<f32, 8>(0., 9., 18., 27., 37., 46., 55., 64.);
fn ends(a: vec4f, b: vec4f) { A = round(clamp(a, vec4f(0.), vec4f(255.))); B = round(clamp(b, vec4f(0.), vec4f(255.))); }
fn write(err: f32) { if (A.x + A.y + A.z > B.x + B.y + B.z) { let t = A; A = B; B = t; for (var i = 0u; i < 16u; i++) { K[i] = 7u - K[i]; } } let a = vec4u(A + .5); let b = vec4u(B + .5); R = vec4u(0x53u | (8u << 13u), 0u, 0u, 0u); var at = 17u;      // the brighter end comes second, or the card reads it as another thing; 0x53: four by four places of eight steps
  for (var j = 0u; j < 3u; j++) { for (var q = 0u; q < 2u; q++) { let v = select(a[j], b[j], q == 1u); put(at, v); if ((at & 31u) > 24u) { R[(at >> 5u) + 1u] |= v >> (32u - (at & 31u)); } at += 8u; } }
  for (var i = 0u; i < 16u; i++) { for (var k = 0u; k < 3u; k++) { put(127u - i * 3u - k, (K[i] >> k) & 1u); } } }`);      // the places are written from the far end, backwards

/** One number of the sixteen pixels on its own line of n steps; E: its two ends, G: the places. */
const FIT = (n) => `var<private> E: array<f32, 4>; var<private> G: array<u32, 32>;
fn lay(c: u32, a: f32, b: f32) -> f32 { var s = 0.; for (var i = 0u; i < 16u; i++) { let g = select(round((Q(i, c) - a) / (b - a) * ${n - 1}.), 0., abs(b - a) < .5); let k = clamp(g, 0., ${n - 1}.); let e = Q(i, c) - mix(a, b, k / ${n - 1}.); s += e * e; G[c * 16u + i] = u32(k); } return s; }
fn fit(c: u32) -> f32 { var lo = 255.; var hi = 0.; for (var i = 0u; i < 16u; i++) { lo = min(lo, Q(i, c)); hi = max(hi, Q(i, c)); } lo = floor(lo); hi = ceil(hi); var a = lo; var b = hi; var s = lay(c, a, b);
  for (var turn = 0; turn < 4; turn++) { var aa = 0.; var ab = 0.; var bb = 0.; var x = 0.; var y = 0.; for (var i = 0u; i < 16u; i++) { let t = f32(G[c * 16u + i]) / ${n - 1}.; let u = 1. - t; aa += u * u; ab += u * t; bb += t * t; x += Q(i, c) * u; y += Q(i, c) * t; }
    let det = aa * bb - ab * ab; if (det < 1e-4) { break; } let na = round(clamp((x * bb - y * ab) / det, 0., 255.)); let nb = round(clamp((y * aa - x * ab) / det, 0., 255.)); if (na > nb) { break; } let e = lay(c, na, nb); if (e >= s) { break; } s = e; a = na; b = nb; }
  s = lay(c, a, b); E[c * 2u] = a; E[c * 2u + 1u] = b; return s; }`;
const BC5 = `@group(0) @binding(0) var src: texture_2d<f32>; @group(0) @binding(1) var<storage, read_write> O: array<vec4u>; @group(0) @binding(2) var<uniform> U: vec4u; var<private> P: array<vec2f, 16>;
fn Q(i: u32, c: u32) -> f32 { return P[i][c]; }
${FIT(8)}
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) { let s = textureDimensions(src); let n = (s + 3u) / 4u; if (any(id.xy >= n)) { return; } for (var i = 0u; i < 16u; i++) { P[i] = textureLoad(src, min(id.xy * 4u + vec2u(i & 3u, i >> 2u), s - 1u), 0).xy * 255.; } var R = vec4u(0u);
  for (var c = 0u; c < 2u; c++) { fit(c); let a = u32(E[c * 2u] + .5); let b = u32(E[c * 2u + 1u] + .5); R[c * 2u] = b | (a << 8u); if (a == b) { continue; } for (var i = 0u; i < 16u; i++) { let g = 7u - G[c * 16u + i]; let k = select(select(g + 1u, 1u, g == 7u), 0u, g == 0u); let at = 16u + i * 3u; let w = c * 2u + (at >> 5u); R[w] |= k << (at & 31u); if ((at & 31u) > 29u) { R[w + 1u] |= k >> (32u - (at & 31u)); } } }      // the greater end first: eight steps
  O[U.x + id.y * U.y + id.x] = R; }`;
const LEAN = PACK(8, `var<private> W: array<f32, 8> = array<f32, 8>(0., 9., 18., 27., 37., 46., 55., 64.);
fn ends(a: vec4f, b: vec4f) { A = round(clamp(a, vec4f(0.), vec4f(255.))); B = round(clamp(b, vec4f(0.), vec4f(255.))); }
fn Q(i: u32, c: u32) -> f32 { return P[i][c * 3u]; }
${FIT(4)}
fn four(v: vec4f) { let e = vec4u(v + .5); R[0] |= (4u << 13u) | (e.x << 17u) | (e.y << 25u); R[1] |= (e.y >> 7u) | (e.z << 1u) | (e.w << 9u); }
fn write(err: f32) { R = vec4u(0u); let two = fit(0u) + fit(1u); if (two < err) { R[0] = 0x442u; four(vec4f(E[0], E[1], E[2], E[3])); put(62u, 1u); put(63u, 1u); for (var i = 0u; i < 32u; i++) { let k = G[(i & 1u) * 16u + (i >> 1u)]; put(127u - i * 2u, k & 1u); put(126u - i * 2u, k >> 1u); } return; }
  R[0] = 0x53u; four(vec4f(A.x, B.x, A.w, B.w)); for (var i = 0u; i < 16u; i++) { for (var k = 0u; k < 3u; k++) { put(127u - i * 3u - k, (K[i] >> k) & 1u); } } }`, 'P[i] = vec4f(P[i].x, 0., 0., P[i].y);');

let on = null; const live = new Set();
/** What this card can read. as: 'astc' or 'bc7' asks for one of them in particular (tools/tests/squeeze.js: packing needs no card that can read it). */
export function kit(as) {
  const D = GPU.R.backend.device; if (!as && on?.D === D) return on; const f = as || (D.features.has('texture-compression-bc') ? 'bc7' : D.features.has('texture-compression-astc') ? 'astc' : null); if (!f) return (on = { D, as: null });
  const pipe = (code, label) => D.createComputePipeline({ label, layout: 'auto', compute: { module: D.createShaderModule({ code, label }), entryPoint: 'main' } }); const k = { D, as: f, format: f === 'bc7' ? 'bc7-rgba-unorm' : 'astc-4x4-unorm', lean: f === 'bc7' ? 'bc5-rg-unorm' : 'astc-4x4-unorm', crease: pipe(f === 'bc7' ? BC5 : LEAN, 'squeeze creases'), shrink: pipe(SHRINK, 'smaller sizes'), pack: pipe(f === 'bc7' ? BC7 : ASTC, 'squeeze') }; return as ? k : (on = k);
}
const layouts = new WeakMap();
/** The packed picture and all its smaller sizes, in one buffer; keep: hand the buffer out instead of a texture (tests). */
export function pack(im, srgb, k = kit(), keep = false, crease = false) {
  const { D } = k, w = im.width, h = im.height, n = Math.floor(Math.log2(Math.max(w, h))) + 1, UT = GPUTextureUsage, UB = GPUBufferUsage, size = (i) => [Math.max(1, w >> i), Math.max(1, h >> i)], src = D.createTexture({ label: 'unpacked', size: [w, h], format: 'rgba8unorm', mipLevelCount: n, usage: UT.TEXTURE_BINDING | UT.STORAGE_BINDING | UT.COPY_DST | UT.RENDER_ATTACHMENT });
  D.queue.copyExternalImageToTexture({ source: im }, { texture: src }, [w, h]); const at = [], views = [], view = (i) => (views[i] ||= src.createView({ baseMipLevel: i, mipLevelCount: 1 })); let sum = 0; for (let i = 0; i < n; i++) { const [a, b] = size(i), x = Math.ceil(a / 4), y = Math.ceil(b / 4), row = Math.ceil(x / 16) * 16; at.push({ o: sum, x, y, row }); sum += row * y; }
  const out = D.createBuffer({ label: 'squeezed', size: sum * 16, usage: UB.STORAGE | UB.COPY_SRC }), uni = D.createBuffer({ size: n * 256, usage: UB.UNIFORM | UB.COPY_DST }), u = new Uint32Array(n * 64); at.forEach((m, i) => u.set([m.o, m.row, srgb ? 1 : 0, 0], i * 64)); D.queue.writeBuffer(uni, 0, u);
  const E = D.createCommandEncoder({ label: 'squeeze' }), C = E.beginComputePass(), run = (p, i, a, b, x, y) => { if (!layouts.has(p)) layouts.set(p, p.getBindGroupLayout(0)); C.setPipeline(p); C.setBindGroup(0, D.createBindGroup({ layout: layouts.get(p), entries: [{ binding: 0, resource: a }, { binding: 1, resource: b }, { binding: 2, resource: { buffer: uni, offset: i * 256, size: 16 } }] })); C.dispatchWorkgroups(Math.ceil(x / 8), Math.ceil(y / 8)); };
  for (let i = 1; i < n; i++) run(k.shrink, i, view(i - 1), view(i), ...size(i)); for (let i = 0; i < n; i++) run(crease ? k.crease : k.pack, i, view(i), { buffer: out }, at[i].x, at[i].y); C.end();
  const tex = keep ? null : D.createTexture({ label: 'squeezed', size: [w, h], format: crease ? k.lean : k.format + (srgb ? '-srgb' : ''), mipLevelCount: n, usage: UT.TEXTURE_BINDING | UT.COPY_DST }); if (tex) at.forEach((m, i) => E.copyBufferToTexture({ buffer: out, offset: m.o * 16, bytesPerRow: m.row * 16, rowsPerImage: m.y }, { texture: tex, mipLevel: i }, [m.x * 4, m.y * 4]));
  D.queue.submit([E.finish()]); src.destroy(); uni.destroy(); if (keep) return { out, at, bytes: sum * 16 }; out.destroy(); return tex;
}
/** Where the two numbers of a crease lie. RGFormat: in red and green, and three works the third one out; ga: in light and alpha (Relief in surface.js). Never RGFormat for those: three then drops the alpha before it looks there, and everything is lit from below. */
export function order(t, ga) { t.ga = ga; t.format = ga ? T.RGBA_ASTC_4x4_Format : T.RGFormat; }
function upload(im, srgb, k, crease) {
  const window = k.uploads ||= new UploadWindow(k.D.queue);
  return window.submit(im.width * im.height, () => {
    if (GPU.R.backend.device !== k.D) throw new Error('device changed while packing textures');
    return pack(im, srgb, k, false, crease);
  });
}
/** The picture `im` (it is closed here) as a texture three can use, or null when it must stay as it is. make: how to come by it once more. cut: its alpha cuts holes. */
export async function squeeze(im, srgb, aniso, make, cut, crease) {
  if (!GPU.has('squeeze') || (im.width | im.height) & 3) return null; const k = kit(); if (!k.as || (cut && k.as === 'astc')) return null;
  const { width, height } = im; let t;
  try { t = new T.ExternalTexture(await upload(im, srgb, k, crease)); } finally { im.close(); }
  t.image = { width, height, close() {} }; t.flipY = false; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.generateMipmaps = false; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = aniso || 1; if (crease) order(t, k.as === 'astc'); t.needsUpdate = true;
  const one = { t, srgb, make, crease, as: k.as }; live.add(one); t.addEventListener('dispose', () => { live.delete(one); t.sourceTexture?.destroy(); t.sourceTexture = null; }); return t;
}
/** After a lost card: everything once more, on the new one. */
export async function again() {
  const L = [...live]; if (!L.length) return; const k = kit();
  // Alpha cutouts and the channels used for normals depend on the old format. A different adapter needs a clean load.
  if (L.some((o) => o.as !== k.as)) throw new Error('texture compression changed on the new device');
  const one = async () => {
    while (L.length) {
      const o = L.pop(); if (!live.has(o)) continue;
      const im = await o.make();
      try {
        if (live.has(o)) {
          const texture = await upload(im, o.srgb, k, o.crease);
          if (live.has(o)) { o.t.sourceTexture = texture; o.t.needsUpdate = true; } else texture.destroy();
        }
      } finally { im.close(); }
    }
  };
  await Promise.all([one(), one(), one(), one()]);
}
export const squeezed = () => live;
