// Loads the Forge's models (tools/forge/): one mesh, one skeleton of translation-only bones, WebP textures.
// Small on purpose: it reads exactly what the Forge writes, so the game needs no loader library. The geometry is packed (tools/forge/glb.py, core/unpack.js); a plain GLB is read just as well.
import * as THREE from 'three';
import { GPU } from '../render/gpu.js';
import { NAME, arrays, inflate } from './unpack.js';

const TYPES = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };
const cache = new Map(), permanent = new Set();

// A town can ask for over a hundred models at once. Bound the entire read, including
// the original bitmap and its smaller copy, rather than just limiting HTTP requests.
const queue = [];
let reading = 0;
function scheduled(job) {
  return new Promise((resolve, reject) => {
    const start = () => {
      reading++;
      job().then(resolve, reject).finally(() => { reading--; queue.shift()?.(); });
    };
    if (reading < 5) start(); else queue.push(start);
  });
}
let relief, snips;                                                                    // assets/models/relief.json (tools/forge/relief.py): whose creases are drawn the other way up

/** WebGPU takes a single number for each point only as 32 bits: a byte of shade (`ao`) becomes a float there, with the same meaning. */
const wide = (a) => { if (!GPU.on || a.itemSize !== 1 || a.array.BYTES_PER_ELEMENT === 4) return a; const k = a.normalized ? 1 / (2 ** (8 * a.array.BYTES_PER_ELEMENT) - 1) : 1; return new THREE.BufferAttribute(Float32Array.from(a.array, (v) => v * k), 1); };
export async function bitmap(blob, max) {
  const im = await createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  if (!max || Math.max(im.width, im.height) <= max) return im;
  const scale = max / Math.max(im.width, im.height);
  const width = Math.max(1, Math.round(im.width * scale)), height = Math.max(1, Math.round(im.height * scale));
  const opts = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
  try {
    // Some decoders accept resize options but still return the original dimensions.
    const sized = await createImageBitmap(im, { ...opts, resizeWidth: width, resizeHeight: height, resizeQuality: 'high' }).catch(() => null);
    if (sized?.width === width && sized.height === height) return sized;
    if (sized && sized !== im) sized.close();
    const c = document.createElement('canvas'); c.width = width; c.height = height;
    try {
      const ctx = c.getContext('2d');
      if (!ctx) throw new Error('Cannot allocate a canvas for the texture');
      ctx.drawImage(im, 0, 0, width, height);
      return await createImageBitmap(c, opts);
    } finally { c.width = c.height = 0; }
  } finally { im.close(); }
}

/** WebGL2 kept every picture twice: unpacked in the page's memory, and once more (with its smaller sizes) on the card. In Herrington Hollow on a phone that was 313 MiB beside 303 MB, and the page was thrown away
 *  (the owner, 30 December 2026: a white screen and a reload before leaving the town, sooner when the phone was turned). So a picture is let go as soon as it lies on the card. What is kept is how to come by it once
 *  more (`make`: the WebP as it lay in the file, which is small), for a context that was lost: `relit`. on: the stage that draws with WebGL2 says so (render/stage.js); whoever draws with a renderer of their own
 *  (tools, the title, the photos) keeps pictures as they were. late: loaded, not yet on the card; gone: on the card, let go here. Under WebGPU gpu/squeeze.js does the same in its own way. */
export const PICTURES = { on: false, late: [], gone: new Set(), shut: false, owed: new Set() };      // shut: the card is not to be touched now (stage.close), and what is read is let go at once; owed: what waits for the card because of that
/** `t` gives its picture up once the card has it. make: () => Promise of the same picture again. */
export function lean(t, make) {
  if (!PICTURES.on || !make) return t;
  t.remake = make; const go = t.onUpdate = () => { const im = t.image; if (t.shut || !im || im.held || typeof im.close !== 'function') return; t.image = { width: im.width, height: im.height, held: true, close() {} }; im.close(); PICTURES.gone.add(t); };
  t.addEventListener('dispose', () => { t.shut = true; PICTURES.gone.delete(t); PICTURES.owed.delete(t); });      // forget(): the model is gone, and so is its file
  if (PICTURES.shut) { go(); PICTURES.owed.add(t); } else PICTURES.late.push(t);
  return t;
}
/** A few of the pictures nobody has looked at yet go to the card, so that they need not all go in the one frame in which they come into sight (a phone turned on its side showed sixty props more: 77 MB in one picture). */
export function feed(R, n = 2) {
  const L = PICTURES.late; let i = 0;
  while (L.length && i < n) { const t = L.shift(); if (t.shut || t.image?.held || !(t.image?.width > 0)) continue; R.initTexture(t); i++; }
  return i;
}
/** After a lost context: every picture that was let go is read again from its file, four at a time, and handed to `put` (which lays it on the new card, whereupon it is let go again). alive: false stops it, the context is gone once more. */
export async function relit(put, alive = () => true, from = PICTURES.gone) {      // from: PICTURES.owed, for what came while the card was shut
  const P = PICTURES, L = [...from];
  const one = async () => {
    while (L.length && alive()) {
      const t = L.pop(); if (!P.gone.has(t)) continue;
      const im = await t.remake().catch(() => null); if (!im) continue;
      if (!P.gone.has(t) || !alive()) { im.close?.(); continue; }
      P.gone.delete(t); P.owed.delete(t); t.image = im; put(t);
    }
  };
  await Promise.all([one(), one(), one(), one()]);
}

function texture(im, srgb, aniso, make) {
  const t = new THREE.Texture(im);
  t.flipY = false; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = aniso || 1; t.needsUpdate = true;
  return lean(t, make);
}
/** How a picture of a model is come by, now and after a lost card. Made out here and not inside `read`: whatever is made in there holds on to the whole file for as long as it lives (its corners, packed, and all its pictures). */
const painter = (blob, max, face) => (face ? async () => finer(await bitmap(blob, max), await face) : () => bitmap(blob, max));
const faced = (folded, g, A) => Promise.resolve(folded).then((R) => (w, h) => faceOf(g, A, R, w, h), () => null);

/** soft: only the paint is as fine as maxTex says; creases at half of it and what shines at a third, whatever the size (the people of a town on a phone: live/folk.js). */
/** maxTex: textures larger than this are shrunk while loading (phones). There the creases of things (crease: 2) and what shines (always) are kept at half that: on a phone nobody can tell, and it is a third of all the memory on the card. own: a copy nobody else holds, to be thrown away after use (ui/photo.js). */
export function loadGLB(url, { maxTex = 0, aniso = 4, crease = 1, own = false, persistent = false, prop = false, plain = false, soft = false } = {}) {
  const start = () => scheduled(() => read(url, maxTex, aniso, crease, prop, plain || own, soft));      // plain: for a renderer of one's own (gpu/squeeze.js)
  if (own) return start();
  if (persistent) permanent.add(url);
  if (!cache.has(url)) { const p = start(); cache.set(url, p); p.catch(() => cache.get(url) === p && cache.delete(url)); }          // a line that broke is tried again, not remembered
  return cache.get(url);
}

/** Let go of a model that nobody wears any more: its pictures and its corners leave the card. Whoever wants it again fetches it again. */
export function forget(url) {
  const p = cache.get(url); if (!p) return; cache.delete(url);
  p.then((g) => { for (const t of Object.values(g.tex)) if (t.isTexture) { t.dispose(); t.image?.close?.(); } for (const q of [g.geo, ...Object.values(g.geos || {}), ...Object.values(g.cuts || {})]) { q.dispose(); if (q.twist && q.twist !== q) q.twist.dispose(); } }).catch(() => {});
}

// ---- the packed geometry is unfolded by one or two helpers on other cores; where there are none, here
const waits = new Map(); let hands, turns = 0;
function helpers() {
  if (hands) return hands; hands = []; const lost = (h) => { hands = hands.filter((o) => o !== h); for (const [id, w] of waits) if (w.h === h) { waits.delete(id); w.ok(null); } };
  try { for (let i = 0, n = navigator.hardwareConcurrency > 4 ? 2 : 1; i < n; i++) { const h = new Worker(new URL('./unpacker.js', import.meta.url), { type: 'module' }); h.busy = 0; h.onmessage = (e) => { const w = waits.get(e.data.id); waits.delete(e.data.id); h.busy--; w?.ok(e.data.R || null); }; h.onerror = () => lost(h); hands.push(h); } } catch { /* then here */ }
  return hands;
}
async function unfold(H, z, n, skin) {
  const h = helpers().reduce((a, b) => (a && a.busy <= b.busy ? a : b), null); let R = null; if (h) { h.busy++; R = await new Promise((ok) => { const id = ++turns, copy = z.slice(); waits.set(id, { ok, h }); h.postMessage({ id, H, z: copy, n, skin }, [copy.buffer]); }); }
  return R || arrays(H, await inflate(z), n, skin);
}

// One game per page. The hall shares props with the land and can still be building
// when travel begins. Its fixed set and the hero's current equipment stay alive.
export function releaseLand(models) {
  const keep = new Set(models.map((m) => m.url));
  for (const url of cache.keys()) if (!permanent.has(url) && !keep.has(url)) forget(url);
}

/** The paint of everybody who has bones is gone over once while it is read: lifted a little out of the dark and drawn sharper, the face most. The owner, 29 December 2026: the game goes close to faces in conversations and they lacked detail ("sharpen the texture more than anything", "on ALL characters"), and everybody looked too dark in the game. lift: the curve of the lightness (1 leaves it, less is lighter in the dark and middle tones, white stays white); colour: how much colour is kept as it lightens; sharp: how much crisper everywhere; face: how much more on what the head shows in front. Eased back from .84 the same evening, when the owner found the characters washed out: the curve takes the depth out of dark cloth, and light belongs to the lamps. No file is changed; `?paint=0` in the address shows them as they lie on the disk. */
export const FINE = { lift: .92, colour: 1.05, sharp: .40, face: .75, on: !/[?&]paint=0/.test(globalThis.location?.search || '') };
/** Which dots of the sheet belong to a face: every triangle that hangs on the head and lies in its front half. -> one byte a dot, or null where nothing can be told. */
function faceOf(g, A, R, w, h) {
  const J = g.skins?.[0]?.joints, hd = J ? J.findIndex((j) => g.nodes[j].name === 'head') : -1, P = R?.POSITION, U = R?.TEXCOORD_0, B = R?.JOINTS_0, K = R?.WEIGHTS_0, I = R?.indices; if (hd < 0 || !P || !U || !B || !K || !I) return null;
  const n = P.length / 3, on = new Uint8Array(n), ua = g.accessors[A.TEXCOORD_0], us = ua.normalized ? 1 / (2 ** (8 * U.BYTES_PER_ELEMENT) - 1) : 1; let z = 0, y0 = 1e9, y1 = -1e9, c = 0;
  for (let i = 0; i < n; i++) { let own = 0, all = 0; for (let k = 0; k < 4; k++) { const v = K[i * 4 + k]; all += v; if (B[i * 4 + k] === hd) own += v; } if (own > .6 * all && all > 0) { on[i] = 1; z += P[i * 3 + 2]; y0 = Math.min(y0, P[i * 3 + 1]); y1 = Math.max(y1, P[i * 3 + 1]); c++; } } if (c < 30) return null; z /= c;
  for (let i = 0; i < n; i++) if (on[i] && (P[i * 3 + 2] < z || P[i * 3 + 1] > y0 + (y1 - y0) * .93)) on[i] = 0;          // the back of the head and the crown are hair
  const M = new Uint8Array(w * h); let any = 0;
  for (let t = 0; t < I.length; t += 3) { const a = I[t], b = I[t + 1], d = I[t + 2]; if (!on[a] || !on[b] || !on[d]) continue; const xs = [U[a * 2], U[b * 2], U[d * 2]].map((v) => (v * us % 1 + 1) % 1 * w), ys = [U[a * 2 + 1], U[b * 2 + 1], U[d * 2 + 1]].map((v) => (v * us % 1 + 1) % 1 * h), x0 = Math.max(0, Math.floor(Math.min(...xs)) - 1), x1 = Math.min(w - 1, Math.ceil(Math.max(...xs)) + 1), u0 = Math.max(0, Math.floor(Math.min(...ys)) - 1), u1 = Math.min(h - 1, Math.ceil(Math.max(...ys)) + 1); if ((x1 - x0) * (u1 - u0) > w * h / 16) continue;          // a triangle that spans a seam of the sheet
    for (let y = u0; y <= u1; y++) M.fill(1, y * w + x0, y * w + x1 + 1); any++; }
  return any ? M : null;
}
async function finer(im, face) {
  if (!FINE.on || typeof OffscreenCanvas === 'undefined' || !(im.width >= 64)) return im;
  try {
    const w = im.width, h = im.height, cv = new OffscreenCanvas(w, h), x = cv.getContext('2d', { willReadFrequently: true }); if (!x) return im; x.drawImage(im, 0, 0);
    const D = x.getImageData(0, 0, w, h), d = D.data; cv.width = cv.height = 0;      /* a canvas counts against what a phone allows all canvases together until the collector has been; sixty people are sixty of them */
    const s = new Uint8ClampedArray(d); for (let i = 3; i < s.length; i += 4) if (s[i] < 255) return im;          // paint with holes cut into it keeps its edges as they are
    const L = new Uint8ClampedArray(256), M = face && face(w, h), k0 = FINE.sharp, k1 = FINE.face, col = FINE.colour; for (let v = 0; v < 256; v++) L[v] = Math.round(255 * (v / 255) ** FINE.lift);
    for (let y = 0; y < h; y++) { const up = (y ? y - 1 : y) * w, dn = (y < h - 1 ? y + 1 : y) * w, row = y * w; for (let q = 0; q < w; q++) { const i = (row + q) * 4, l = (row + (q ? q - 1 : q)) * 4, r = (row + (q < w - 1 ? q + 1 : q)) * 4, u = (up + q) * 4, n = (dn + q) * 4, k = k0 + (M && M[row + q] ? k1 : 0);
        let R0 = s[i] + k * (s[i] - (s[l] + s[r] + s[u] + s[n]) * .25), G0 = s[i + 1] + k * (s[i + 1] - (s[l + 1] + s[r + 1] + s[u + 1] + s[n + 1]) * .25), B0 = s[i + 2] + k * (s[i + 2] - (s[l + 2] + s[r + 2] + s[u + 2] + s[n + 2]) * .25);
        R0 = R0 < 0 ? 0 : R0 > 255 ? 255 : R0; G0 = G0 < 0 ? 0 : G0 > 255 ? 255 : G0; B0 = B0 < 0 ? 0 : B0 > 255 ? 255 : B0; const y0 = .299 * R0 + .587 * G0 + .114 * B0, g1 = y0 > 1 ? L[y0 | 0] / y0 : 1, m = (c) => y0 * g1 + (c - y0) * g1 * col;          // lighter by its lightness, so that a colour stays the colour it was
        d[i] = m(R0); d[i + 1] = m(G0); d[i + 2] = m(B0); } }
    const out = await createImageBitmap(D, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); im.close?.(); return out;
  } catch { return im; }
}

async function read(url, maxTex, aniso, crease, prop, plain, soft) {
  const at = url.lastIndexOf('/') + 1; relief ||= fetch(`${url.slice(0, at)}relief.json`).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  snips ||= fetch(`${url.slice(0, at)}snips.json`).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));       // whose sleeve was baked on to his hip: the scraps between the two are left out (tools/tests/webs.mjs snip=1)
  const [res, flips, cuts] = await Promise.all([fetch(url), relief, snips]);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const buf = await res.arrayBuffer(), dv = new DataView(buf), n = dv.getUint32(12, true);
  const g = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, n))), bin = 20 + n + 8;
  const view = (i) => { const v = g.bufferViews[i]; return [bin + (v.byteOffset || 0), v.byteLength, v.byteStride]; };
  const prim = g.meshes[0].primitives[0], geo = new THREE.BufferGeometry(), A = prim.attributes, H = g.extensions?.[NAME], box = g.accessors[A.POSITION], m = g.materials[0], tex = {};
  const thing = g.skins && g.nodes[g.skins[0].joints[0]].name === 'grip', stiff = thing && !g.nodes[0].extras?.moves;          // a weapon has a skeleton of its own (tools/forge/bones.py); where nothing of it moves, nobody needs to unfold who hangs on what: all of it hangs on the grip
  // Keep large structures sharp. Small props occupy only a few dozen phone pixels.
  if (prop && maxTex <= 512 && Math.max(...box.max.map((v, i) => v - box.min[i])) < 2.5) maxTex = Math.min(maxTex, 256);
  const few = maxTex && maxTex <= 512, cap = soft && maxTex ? { base: maxTex, normal: Math.round(maxTex / 2), orm: Math.round(maxTex / 3), emissive: Math.round(maxTex / 3) } : { base: maxTex, normal: few ? maxTex / crease : maxTex, orm: few ? maxTex / 2 : maxTex, emissive: maxTex / 2 };
  const ti = { base: m.pbrMetallicRoughness.baseColorTexture, normal: m.normalTexture, orm: m.occlusionTexture, emissive: m.emissiveTexture };
  const folded = H ? unfold(H, new Uint8Array(buf, ...view(H.bufferView)), box.count, 'JOINTS_0' in A && !stiff) : null, face = faced(folded, g, A);          // the face is found in the corners, so the paint of a figure waits for them
  const [unfolded, ...results] = await Promise.allSettled([folded, ...Object.keys(ti).filter((k) => ti[k]).map(async (k) => {
    const im = g.images[g.textures[ti[k].index].extensions.EXT_texture_webp.source], [o, len] = view(im.bufferView);
    const blob = new Blob([new Uint8Array(buf, o, len)], { type: im.mimeType }), make = painter(blob, cap[k], k === 'base' && g.skins && !thing ? face : null), pic = await make(), srgb = k === 'base' || k === 'emissive';
    tex[k] = (!plain && GPU.on && await GPU.squeeze(pic, srgb, aniso, make, m.alphaMode === 'MASK' && k === 'base', k === 'normal')) || texture(pic, srgb, aniso, plain ? null : make);
  })]);
  const failed = [unfolded, ...results].find((r) => r.status === 'rejected');
  if (failed) {
    for (const t of Object.values(tex)) { t.dispose(); t.image.close(); }
    throw failed.reason;
  }
  const R = unfolded.value;
  // Detached attribute arrays let the compressed images in the GLB go after decode.
  const attr = (i, name) => {
    const a = g.accessors[i]; if (R) return new THREE.BufferAttribute(R[name], SIZE[a.type], !!a.normalized);
    const T = TYPES[a.componentType], k = SIZE[a.type], [o, len, stride] = view(a.bufferView);
    if (stride && stride !== k * T.BYTES_PER_ELEMENT) {           // padded attributes are packed tight
      const src = new T(buf, o, len / T.BYTES_PER_ELEMENT), s = stride / T.BYTES_PER_ELEMENT, out = new T(a.count * k);
      for (let j = 0; j < a.count; j++) for (let c = 0; c < k; c++) out[j * k + c] = src[j * s + c];
      return new THREE.BufferAttribute(out, k, !!a.normalized);
    }
    return new THREE.BufferAttribute(new T(buf, o, a.count * k).slice(), k, !!a.normalized);
  };
  const NAMES = { POSITION: 'position', NORMAL: 'normal', TANGENT: 'tangent', TEXCOORD_0: 'uv', JOINTS_0: 'skinIndex', WEIGHTS_0: 'skinWeight', _REGION: 'region', _SLOT: 'slot', _AO: 'ao' };
  for (const k in A) if (!stiff || !/^(JOINTS|WEIGHTS)_0$/.test(k)) geo.setAttribute(NAMES[k], wide(attr(A[k], k)));
  const turn = flips[url.slice(at, -4)]; if (turn && turn[0] === buf.byteLength && geo.attributes.tangent) { const t = geo.attributes.tangent.array, f = (a, n) => { for (let i = a * 4 + 3, e = (a + n) * 4; i < e; i += 4) t[i] = -t[i]; }; if (turn.length < 2) f(0, t.length / 4); else for (let i = 1; i < turn.length; i += 2) f(turn[i], turn[i + 1]); }
  geo.setIndex(attr(prim.indices, 'indices'));
  const cut = cuts[url.slice(at, -4)]; if (cut && cut[0] === buf.byteLength) { const I = geo.index.array, S = new Set(), key = (a, b, c) => (a < b && a < c ? a * 4294967296 + b * 65536 + c : b < c ? b * 4294967296 + c * 65536 + a : c * 4294967296 + a * 65536 + b); for (let i = 1; i < cut.length; i += 3) S.add(key(cut[i], cut[i + 1], cut[i + 2])); for (let i = 0; i < I.length; i += 3) if (S.has(key(I[i], I[i + 1], I[i + 2]))) I[i + 1] = I[i + 2] = I[i]; }
  geo.boundingBox = new THREE.Box3(new THREE.Vector3(...box.min), new THREE.Vector3(...box.max)); geo.boundingSphere = geo.boundingBox.getBoundingSphere(new THREE.Sphere());
  const bones = [], points = {}, extras = g.nodes[0].extras || {}; let joints = null, marks = null;
  if (thing) {          // not `bones`: a weapon is drawn as the plain thing it is, wherever it lies. joints: every one with its place in the model; marks: grip, tip, butt, grip2 by name
    const J = g.skins[0].joints, up = new Map(); g.nodes.forEach((nd, i) => (nd.children || []).forEach((c) => up.set(c, i))); marks = {};
    const turn = g.nodes[J[0]].rotation, place = (n) => { const at = new THREE.Vector3(...g.nodes[n].translation); if (n !== J[0]) { if (turn) at.applyQuaternion(new THREE.Quaternion(...turn)); at.add(place(up.get(n))); } return at; };
    joints = J.map((n) => ({ name: g.nodes[n].name, parent: J.indexOf(up.get(n)), at: place(n).toArray() })); for (const q of joints) if (/^(grip2?|tip|butt)$/.test(q.name)) marks[q.name] = q.at; if (turn) marks.turn = turn;
  } else if (g.skins) {
    const J = g.skins[0].joints, at = new Map(J.map((j, i) => [j, i])), parent = new Map();
    g.nodes.forEach((nd, i) => (nd.children || []).forEach((c) => parent.set(c, i)));
    for (const j of J) bones.push({ name: g.nodes[j].name, parent: at.has(parent.get(j)) ? at.get(parent.get(j)) : -1, pos: g.nodes[j].translation });
    g.nodes.forEach((nd, i) => { if (nd.name && nd.name[0] === '@') points[nd.name.slice(1)] = { bone: at.get(parent.get(i)), pos: nd.translation }; });
  }
  if (extras.cuts) ankles(bones, geo, extras.whole || [0, geo.index.count]);          // a suit of a hero
  return { url, geo, bones, points, ...(thing && { joints, marks, moves: extras.moves || null }), tex, extras, cutout: m.alphaMode === 'MASK', open: /\*$/.test(g.asset?.generator || ''), height: extras.height || 1.8 };
}

/** Bones where the leg is. The figures stood with their boots side by side, but their ankles were laid in up to 13 cm one before the other: whoever stepped evenly with his bones showed one long step and one short one, and whoever stepped evenly with his boots sank with every other step (round 28 of the critics; tools/tests/limp.mjs). Half the difference comes out of each ankle, half of that out of each knee. What both ankles have in common is how a foot is made, and stays. */
function ankles(bones, geo, [from, many]) {
  const at = [], Z = [[], []], P = geo.attributes.position, J = geo.attributes.skinIndex, K = geo.attributes.skinWeight; bones.forEach((b, i) => { at[i] = b.pos[2] + (b.parent >= 0 ? at[b.parent] : 0); }); const n = Object.fromEntries(bones.map((b, i) => [b.name, i])), side = bones.map((b) => (/^(foot|toe)[LR]$/.test(b.name) ? 'LR'.indexOf(b.name.slice(-1)) : -1)); if (n.footL === undefined || n.footR === undefined || n.shinL === undefined || n.shinR === undefined) return;
  for (const v of new Set(geo.index.array.subarray(from, from + many))) { let best = 0, j = 0; for (let c = 0; c < 4; c++) { const k = K.getComponent(v, c); if (k > best) { best = k; j = J.getComponent(v, c); } } if (side[j] >= 0) Z[side[j]].push(P.getZ(v)); } if (Z[0].length < 8 || Z[1].length < 8) return;
  const [l, r] = Z.map((z, q) => { z.sort((x, y) => x - y); return (z[Math.floor(z.length * .03)] + z[Math.floor(z.length * .97)]) / 2 - at[n['foot' + 'LR'[q]]]; }), half = (l - r) / 4; for (const [s, k] of [['L', half], ['R', -half]]) for (const b of ['shin', 'foot']) { const B = bones[n[b + s]]; B.pos = [B.pos[0], B.pos[1], B.pos[2] + k]; }
}

/** A posable copy: a SkinnedMesh sharing the geometry, with its own bones. */
export function instance(model, material) {
  if (!model.bones.length) { const mesh = new THREE.Mesh(model.geo, material); return { root: mesh, mesh, bones: [], byName: {}, points: {} }; }
  const bones = model.bones.map((b) => { const o = new THREE.Bone(); o.name = b.name; o.position.fromArray(b.pos); return o; });
  const root = new THREE.Group();
  model.bones.forEach((b, i) => (b.parent < 0 ? root : bones[b.parent]).add(bones[i]));
  const points = {};
  for (const k in model.points) { const p = new THREE.Object3D(); p.position.fromArray(model.points[k].pos); bones[model.points[k].bone].add(p); points[k] = p; }
  if (!model.inverses) { root.updateMatrixWorld(true); model.inverses = bones.map((b) => b.matrixWorld.clone().invert()); }
  const mesh = new THREE.SkinnedMesh(model.geo, material);
  mesh.bind(new THREE.Skeleton(bones, model.inverses), new THREE.Matrix4());
  root.add(mesh); mesh.frustumCulled = false;
  return { root, mesh, bones, byName: Object.fromEntries(bones.map((b) => [b.name, b])), points };
}
